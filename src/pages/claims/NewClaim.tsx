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
import { initEmptyClaim } from "../../utils/helpers";
import BasicInfo from "./steps/BasicInfo";

interface NewClaimProps {}

const steps = [
	{ label: "Claim Information", description: "Basic Claim-related Information" },
	{ label: "Services", description: "Services Performed for the Claim" },
	{ label: "Billing", description: "Billing Specific to each Service" },
	{ label: "Documents", description: "Associate Documents to Services" },
	{ label: "Confirmation", description: "Confirm Claim Details" }
];

const NewClaim: FunctionComponent<NewClaimProps> = (props: NewClaimProps): ReactElement => {
	const [newClaim, setNewClaim] = useState<Claim>(initEmptyClaim());
	const { activeStep, setActiveStep } = useSteps({
		index: 0,
		count: steps.length
	});

	const handleStepClick = (index: number): void => {
		// if (index <= activeStep && index !== activeStep) setActiveStep(index);

		// @DEBUG!!
		setActiveStep(index);
	};

	return (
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
						{activeStep === 0 && <BasicInfo />}
						{activeStep === 1 && <>Hello1!!</>}
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default NewClaim;
