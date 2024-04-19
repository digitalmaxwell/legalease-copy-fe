import { FunctionComponent, ReactElement, useState } from "react";
import LayoutWrapper from "../../shared/layout";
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
import { Claim } from "../../utils/types";
import { convertBffClaimToLocalClaim, initEmptyClaim } from "../../utils/helpers";
import BasicInfo from "./steps/BasicInfo";
import { cloneDeep, merge } from "lodash";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import { upsertClaim } from "../../utils/api/claims";
import { Claim as BffClaim, UpsertClaimResponse } from "../../utils/api/protos/messages/claims.message_pb";
import useClaimsToast from "../../hooks/useToast";

interface NewClaimProps {}

const steps = [
	{ label: "Claim Information", description: "Basic Claim-related Information" },
	{ label: "Services", description: "Services Performed for the Claim" },
	{ label: "Billing", description: "Billing Specific to each Service" },
	{ label: "Documents", description: "Associate Documents to Services" },
	{ label: "Confirmation", description: "Confirm Claim Details" }
];

const NewClaim: FunctionComponent<NewClaimProps> = (props: NewClaimProps): ReactElement => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [newClaim, setNewClaim] = useState<Claim>(initEmptyClaim());
	const { activeStep, setActiveStep } = useSteps({
		index: 0,
		count: steps.length
	});

	// Hooks
	const toast = useClaimsToast();

	const handleClaimUpsert = async (updatedClaim: Claim): Promise<void> => {
		setIsLoading(true);

		// Make upsert request to BFF
		upsertClaim("", updatedClaim)
			.then((response: UpsertClaimResponse) => {
				// Update local copy with returned value
				const responseClaim: BffClaim | undefined = response.getClaim();
				if (responseClaim) setNewClaim(convertBffClaimToLocalClaim(responseClaim));
				handleStepClick(activeStep + 1);
			})
			.catch((err) => {
				// If bad call, merge anyway to persist local changes
				setNewClaim(merge(newClaim, updatedClaim));
				toast("Error", err.toString(), "error", 5000);
			})
			.finally(() => setIsLoading(false));
	};

	const handleStepClick = (index: number): void => {
		// if (index <= activeStep && index !== activeStep) setActiveStep(index);

		// @DEBUG!!
		setActiveStep(index);
	};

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
						{activeStep === 1 && <>Hello1!!</>}
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default NewClaim;
