import {
	Badge,
	Box,
	Button,
	Heading,
	HStack,
	StepIcon,
	StepIndicator,
	StepNumber,
	Stepper,
	StepSeparator,
	StepStatus,
	useSteps
} from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useEffect, useRef } from "react";
import { HiChevronLeft } from "react-icons/hi";
import { useLocation, useNavigate, useParams } from "react-router-dom";

// Components
import LayoutWrapper from "../../shared/layout";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";

// Sub Components
import AssociateDocs from "./steps/AssociateDocs";
import BasicInfo from "./steps/BasicInfo";
import Billing from "./steps/Billing";
import Confirmation from "./steps/Confirmation";
import Services from "./steps/Services";

// Context
import { useClaim } from "../../context-providers/claims-provider";

// Styles
import { SpecialStep, StepInfoDescription, StepInfoTitle, StepInfoWrapper, StepPage } from "./NewClaim.styles";

/**
 * Defined Steps mapper for the Chakra Stepper
 * For more information, see: https://v2.chakra-ui.com/docs/components/stepper
 */
const steps = [
	{ label: "Claim Information", description: "Basic Claim-Related Information" },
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
	const navigate = useNavigate();
	const { state } = useLocation() as { state: { from: string } };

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
				<Box width="100%" height="100%">
					<Box mx={8}>
						<StepPage>
							<HStack borderBottom="2px solid" borderColor="chakra-border-color" pb="3">
								<Button leftIcon={<HiChevronLeft />} variant="ghost" onClick={() => navigate(state?.from ?? "/claims")}>
									Back
								</Button>
								<Heading fontSize={20} flex={1} textAlign={"center"} paddingRight="100px">
									New Claim {newClaim.claimId ? "#" + newClaim.claimId : ""}{" "}
									{newClaim.caseId ? "for Case #" + newClaim.caseId : ""}
									{newClaim.attyId ? (newClaim.caseId ? ", " : "for ") : ""}
									{newClaim.attyId ? "Attorney #" + newClaim.attyId : ""}
								</Heading>
								<Badge fontSize="sm" variant="outline" fontWeight={500} textTransform="none" borderRadius="4px" mr={3}>
									Draft
								</Badge>
							</HStack>
							<Box display="flex" flexDirection="row" justifyContent={"space-evenly"}>
								<Box data-testid="new-claim-wrapper" display="flex" padding="10px" flex={1}>
									<Box data-testid="new-claim-stepper-wrapper" mr={5}>
										<Stepper
											index={activeStep}
											orientation="vertical"
											colorScheme="orange"
											gap="2"
											m="3px"
											mr={10}
											flexWrap="wrap">
											{steps.map((step, index) => (
												<SpecialStep
													key={index}
													onClick={() => handleStepClick(index)}
													aria-label={step.label}
													className="step">
													<StepIndicator>
														<StepStatus complete={<StepIcon />} incomplete={<StepNumber />} active={<StepNumber />} />
													</StepIndicator>
													<StepInfoWrapper mt="4px">
														<StepInfoTitle>{step.label}</StepInfoTitle>
														{activeStep === index && <StepInfoDescription>{step.description}</StepInfoDescription>}
													</StepInfoWrapper>
													<StepSeparator />
												</SpecialStep>
											))}
										</Stepper>
									</Box>
									<Box data-testid="new-claim-content-wrapper" margin="5px" flex={1} display="flex" flexDir="column">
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
							</Box>
						</StepPage>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default NewClaim;
