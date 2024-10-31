import { FunctionComponent, ReactElement, useEffect, useRef, useState } from "react";
import {
	Box,
	StepIcon,
	StepIndicator,
	StepNumber,
	StepSeparator,
	StepStatus,
	Stepper,
	useSteps
} from "@chakra-ui/react";
import { cloneDeep, merge } from "lodash";
import { RpcError } from "grpc-web";

// Components
import LayoutWrapper from "../../shared/layout";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";

// Sub Components
import BasicInfo from "./steps/BasicInfo";
import Services from "./steps/Services";
import Billing from "./steps/Billing";
import AssociateDocs from "./steps/AssociateDocs";
import Confirmation from "./steps/Confirmation";

// Utils
import { Claim, LegalBenefit } from "../../utils/types";
import {
	convertBffClaimToLocalClaim,
	convertBffLegalBenefitToLocalLegalBenefit,
	initEmptyClaim
} from "../../utils/helpers";
import { getClaim, postAssociateDocs, upsertClaim } from "../../utils/api/claims";
import { getLegalBenefitById } from "../../utils/api/benefits";

// Protos
import {
	Claim as BffClaim,
	ClaimsAssociateDocsResponse,
	ClaimsGetClaimResponse,
	DocumentCategory,
	UpsertClaimResponse
} from "../../utils/api/protos/messages/claims.message_pb";
import {
	LegalBenefit as BffLegalBenefit,
	GetLegalBenefitByIdResponse
} from "../../utils/api/protos/messages/benefits.message_pb";

// Hooks
import useClaimsToast from "../../hooks/useToast";

import { SpecialStep, StepInfoWrapper, StepInfoTitle, StepInfoDescription } from "./NewClaim.styles";
import { useParams } from "react-router-dom";

// @TODO: This needs to expand to accept a Draft claim
interface NewClaimProps {}

/**
 * Defined Steps mapper for the Chakra Stepper
 * For more information, see: https://v2.chakra-ui.com/docs/components/stepper
 */
const steps = [
	{ label: "Claim Information", description: "Basic Claim-related Information" },
	{ label: "Services", description: "Services Performed for the Claim" },
	{ label: "Billing", description: "Billing Specific to each Service" },
	{ label: "Documents", description: "Associate Documents to Services" },
	{ label: "Confirmation", description: "Confirm Claim Details" }
];

/**
 * Page responsible for processing a new Claim object
 * Subsequent "steps" are handled as child components
 * @param props typeof: NewClaimProps
 * @returns ReactElement
 */
const NewClaim: FunctionComponent<NewClaimProps> = (props: NewClaimProps): ReactElement => {
	// State
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [newClaim, setNewClaim] = useState<Claim>(initEmptyClaim());
	const [benefits, setBenefits] = useState<LegalBenefit[]>([]);
	const [lgPolicyId, setLgPolicyId] = useState<number>();

	// Hooks
	const { id } = useParams();
	const { activeStep, setActiveStep } = useSteps({
		index: -1,
		count: steps.length
	});
	const toast = useClaimsToast();
	const isFirstPass = useRef(true);

	// when `newClaim` changes, if we have services; load legalBenefits.
	useEffect(() => {
		if (newClaim.claimId && newClaim.claimServices.length > 0) {
			const workingBenefits = cloneDeep(benefits);
			newClaim.claimServices.forEach((svc) => {
				// check if we have benefit, if not -- load
				const svcBenefit: LegalBenefit | undefined = workingBenefits.find(
					(benefitItem: LegalBenefit) => benefitItem.id === svc.legalBenefitId
				);
				if (!svcBenefit) {
					setIsLoading(true);
					getLegalBenefitById(svc.legalBenefitId)
						.then((result: GetLegalBenefitByIdResponse) => {
							const benefit: BffLegalBenefit | undefined = result.getBenefit();
							if (benefit) {
								workingBenefits.push(convertBffLegalBenefitToLocalLegalBenefit(benefit));
							}
						})
						.catch((err) => {
							console.error(`There was a problem fetching the LegalBenefit: ${svc.legalBenefitId}\n`, err);
							toast("Error", "There was a problem loading benefit data.", "error");
						})
						.finally(() => {
							setIsLoading(false);
						});
				}
			});
			setBenefits(workingBenefits);
		}
	}, [newClaim]);

	const handleFetchClaim = async (claimId: number): Promise<void> => {
		setIsLoading(true);

		return getClaim(claimId)
			.then((result: ClaimsGetClaimResponse) => {
				const responseClaim: BffClaim | undefined = result.getClaim();
				if (responseClaim) setNewClaim(convertBffClaimToLocalClaim(responseClaim));
			})
			.catch((err) => {
				console.error("There was a problem fetching the Claim\n", err);
				toast("Error", "There was a problem processing the Claim", "error");
			})
			.finally(() => setIsLoading(false));
	};

	/**
	 * Handles upserting the partial Claim via the BFF
	 * Ideally should be called between steps
	 * @param updatedClaim The current state of the claim
	 */
	const handleClaimUpsert = async (updatedClaim: Claim): Promise<void> => {
		setIsLoading(true);

		// Make upsert request to BFF
		upsertClaim(updatedClaim)
			.then((response: UpsertClaimResponse) => {
				// Update local copy with returned value
				const responseClaim: BffClaim | undefined = response.getClaim();
				// @TODO: if undefined, throw.
				if (responseClaim) setNewClaim(convertBffClaimToLocalClaim(responseClaim));
				handleStepClick(activeStep + 1);
			})
			.catch((err) => {
				// If bad call, merge anyway to persist local changes
				setNewClaim(merge(newClaim, updatedClaim));
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => setIsLoading(false));
	};

	const handleDocumentAssociation = async (
		bytes: Uint8Array,
		newFile: File,
		category: DocumentCategory
	): Promise<void> => {
		setIsLoading(true);

		if (newClaim.claimId) {
			postAssociateDocs(newClaim.claimId, bytes, newFile, category)
				.then(async (response: ClaimsAssociateDocsResponse) => {
					console.log(response);
					await handleFetchClaim(newClaim.claimId!);
				})
				.catch((err) => {
					console.log(err);
				})
				.finally(() => {
					setIsLoading(false);
				});
		} else {
			console.error("Attempting to Associate Documents for Claim with no ID");
			toast("Error", "Claim ID has not been set", "error");
			setIsLoading(false);
		}
	};

	/**
	 * Handles what to do when the user clicks an individual step in the Stepper header
	 * @param index The chosen step index
	 */
	const handleStepClick = (index: number): void => {
		// if (index <= activeStep && index !== activeStep) setActiveStep(index);

		// @DEBUG!!
		setActiveStep(index);
	};

	/**
	 * Handles what to do when the user clicks the Previous button
	 * @returns void
	 */
	const handlePreviousClick = (): void => handleStepClick(activeStep - 1);

	/**
	 * Navigate user to edit a specific step
	 */
	const handleEditStep = (index: number): void => {
		setActiveStep(index);
	};

	/**
	 * Delegate function to handle updating the Claim between steps
	 * @param updatedClaim The current state of the claim
	 */
	const handleStepClaimUpdate = async (updatedClaim: Claim): Promise<void> => {
		await handleClaimUpsert(updatedClaim);
	};

	const handleSubmitClaim = (): void => {
		// Do something
		console.log("submitted");
	};

	useEffect(() => {
		const existingClaimsCheck = async () => {
			isFirstPass.current = false;
			if (id)
				await handleFetchClaim(parseInt(id)).finally(() => {
					setActiveStep(0);
				});
		};

		if (id && !newClaim.claimId?.toString()) {
			if (isFirstPass.current) {
				existingClaimsCheck();
			}
		} else {
			if (activeStep < 0) setActiveStep(0);
		}

		existingClaimsCheck();
	}, []);

	return (
		<>
			{isLoading && <LoadingSpinner />}
			<LayoutWrapper>
				<Box data-testid="new-claim-wrapper" padding="10px">
					<Box data-testid="new-claim-stepper-wrapper" borderBottom="black 1px solid">
						<Stepper index={activeStep} colorScheme="orange" margin="3px" flexWrap="wrap">
							{steps.map((step, index) => (
								<SpecialStep
									key={index}
									onClick={() => handleStepClick(index)}
									aria-label={step.label}
									className="step">
									<StepIndicator>
										<StepStatus complete={<StepIcon />} incomplete={<StepNumber />} active={<StepNumber />} />
									</StepIndicator>
									<StepInfoWrapper>
										<StepInfoTitle>{step.label}</StepInfoTitle>
										<StepInfoDescription>{step.description}</StepInfoDescription>
									</StepInfoWrapper>
									<StepSeparator />
								</SpecialStep>
							))}
						</Stepper>
					</Box>
					<Box data-testid="new-claim-content-wrapper" margin="5px">
						{activeStep === 0 && (
							<BasicInfo
								claimsData={cloneDeep(newClaim)}
								handleClaimUpdate={handleStepClaimUpdate}
								handleSetLgPolicyId={setLgPolicyId}
							/>
						)}
						{activeStep === 1 && (
							<Services
								claimsData={cloneDeep(newClaim)}
								lgPolicyId={lgPolicyId}
								handleStepPrevious={handlePreviousClick}
								handleClaimUpdate={handleStepClaimUpdate}
							/>
						)}
						{activeStep === 2 && (
							<Billing
								claimsData={cloneDeep(newClaim)}
								benefitsData={cloneDeep(benefits)}
								handleStepPrevious={handlePreviousClick}
								handleClaimUpdate={handleStepClaimUpdate}
							/>
						)}
						{activeStep === 3 && (
							<AssociateDocs
								claimsData={cloneDeep(newClaim)}
								handleClaimUpdate={handleStepClaimUpdate}
								handleStepPrevious={handlePreviousClick}
								handleDocAssociation={handleDocumentAssociation}
							/>
						)}
						{activeStep === 4 && (
							<Confirmation
								newClaim={newClaim}
								handleStepPrevious={handlePreviousClick}
								handleClaimSubmit={handleSubmitClaim}
								handleEditStep={handleEditStep}
							/>
						)}
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default NewClaim;
