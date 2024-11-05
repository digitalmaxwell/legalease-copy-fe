import { FunctionComponent, ReactElement, useEffect, useRef } from "react";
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

// Protos

// Hooks

import { SpecialStep, StepInfoWrapper, StepInfoTitle, StepInfoDescription } from "./NewClaim.styles";
import { useParams } from "react-router-dom";

// Context
import { useClaim } from "../../context-providers/claims-provider";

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
 * NewClaim page responsible for processing a new Claim object.
 * Subsequent "steps" are handled as child components.
 */
const NewClaim: FunctionComponent = (): ReactElement => {
	const { isLoading, newClaim, handleFetchClaim } = useClaim();
	const { activeStep, setActiveStep } = useSteps({
		index: -1,
		count: steps.length
	});
	// Hooks
	const { id } = useParams();
	const isFirstPass = useRef(true);

	const handleStepClick = (index: number): void => setActiveStep(index);

	const handlePreviousClick = (): void => handleStepClick(activeStep - 1);

	const handleEditStep = (index: number): void => setActiveStep(index);

	const handleSubmitClaim = (): void => {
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
						{activeStep === 0 && <BasicInfo handleStepClick={handleStepClick} currentStep={activeStep} />}
						{activeStep === 1 && (
							<Services
								handleStepPrevious={handlePreviousClick}
								handleStepClick={handleStepClick}
								currentStep={activeStep}
							/>
						)}
						{activeStep === 2 && (
							<Billing
								handleStepPrevious={handlePreviousClick}
								handleStepClick={handleStepClick}
								currentStep={activeStep}
							/>
						)}
						{activeStep === 3 && (
							<AssociateDocs
								handleStepPrevious={handlePreviousClick}
								handleStepClick={handleStepClick}
								currentStep={activeStep}
							/>
						)}
						{activeStep === 4 && (
							<Confirmation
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
