import { FunctionComponent, ReactElement, useState } from "react";
import {
	Box,
	Step,
	StepDescription,
	StepIcon,
	StepIndicator,
	StepNumber,
	StepSeparator,
	StepStatus,
	StepTitle,
	Stepper,
	useSteps
} from "@chakra-ui/react";
import { cloneDeep, merge } from "lodash";
import { RpcError } from "grpc-web";

// Components
import LayoutWrapper from "../../shared/layout";
import BasicInfo from "./steps/BasicInfo";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";

// Utils
import { Claim } from "../../utils/types";
import { convertBffClaimToLocalClaim, initEmptyClaim } from "../../utils/helpers";
import { upsertClaim } from "../../utils/api/claims";

// Protos
import { Claim as BffClaim, UpsertClaimResponse } from "../../utils/api/protos/messages/claims.message_pb";

// Hooks
import useClaimsToast from "../../hooks/useToast";
import Services from "./steps/Services";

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

	// Hooks
	const { activeStep, setActiveStep } = useSteps({
		index: 0,
		count: steps.length
	});
	const toast = useClaimsToast();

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
	 * Delegate function to handle updating the Claim between steps
	 * @param updatedClaim The current state of the claim
	 */
	const handleStepClaimUpdate = async (updatedClaim: Claim): Promise<void> => {
		await handleClaimUpsert(updatedClaim);
	};

	return isLoading ? (
		<LoadingSpinner />
	) : (
		<>
			<LayoutWrapper>
				<Box data-testid="new-claim-wrapper" padding="10px">
					<Box data-testid="new-claim-stepper-wrapper" borderBottom="black 1px solid">
						<Stepper index={activeStep} colorScheme="orange" margin="3px">
							{steps.map((step, index) => (
								<Step key={index} onClick={() => handleStepClick(index)} aria-label={step.label}>
									<StepIndicator>
										<StepStatus complete={<StepIcon />} incomplete={<StepNumber />} active={<StepNumber />} />
									</StepIndicator>
									<Box flexShrink={0}>
										<StepTitle>{step.label}</StepTitle>
										<StepDescription>{step.description}</StepDescription>
									</Box>
									<StepSeparator />
								</Step>
							))}
						</Stepper>
					</Box>
					<Box data-testid="new-claim-content-wrapper" margin="5px">
						{activeStep === 0 && (
							<BasicInfo claimsData={cloneDeep(newClaim)} handleClaimUpdate={handleStepClaimUpdate} />
						)}
						{activeStep === 1 && (
							<Services
								claimsData={cloneDeep(newClaim)}
								handleStepPrevious={handlePreviousClick}
								handleClaimUpdate={handleStepClaimUpdate}
							/>
						)}
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default NewClaim;
