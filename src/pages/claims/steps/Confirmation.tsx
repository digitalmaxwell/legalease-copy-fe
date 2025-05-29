/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box, VStack } from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useEffect, useMemo } from "react";
import { generatePath, useLocation, Location, useNavigate } from "react-router-dom";

// Components
import { RouterPathMapping } from "../../../Router";
import SectionHeader from "../../../shared/DataCardHeader";
import DataCardDisplay from "../../../shared/DataDisplay/DataDisplay";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

// Context
import { useClaim } from "../../../context-providers/claims-provider";

// Hooks
import { useAuth } from "../../../hooks/useAuth";
import useClaimsToast from "../../../hooks/useToast";

// Utils
import { BillingType, DocumentCategory, EnvKeys, UserRole, footerStyles } from "../../../utils/consts";
import { createExternalLinkFromEnv, transformClaimToDisplayStatementData } from "../../../utils/helpers";

interface ConfirmationProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleClaimSubmit: () => Promise<void>;
	handleEditStep: (index: number) => void;
}

const Confirmation: FunctionComponent<ConfirmationProps> = (props: ConfirmationProps): ReactElement => {
	const { handleStepPrevious, handleClaimSubmit, handleEditStep } = props;
	const { claim, claimCase, handleFetchCase, getServiceLabel, localBenefits } = useClaim();
	const toast = useClaimsToast();
	const navigate = useNavigate();
	const { hasRole } = useAuth();
	const { state } = useLocation() as Location<{ from: string }>;

	const handleSubmitting = async (): Promise<void> => {
		handleClaimSubmit().then(() => {
			toast("Success", "Successfully submitted!", "success");
			const claimsDetail = generatePath(
				hasRole([UserRole.Provider]) ? RouterPathMapping.Attorney_ClaimDetail : RouterPathMapping.ClaimDetail,
				{ id: claim.claimId?.toString() ?? null }
			);
			navigate(claimsDetail, { state: state });
		});
	};

	const dateFormatted = (date: any) => {
		const d = new Date(date);
		return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
	};

	// Helper function to get legal benefit by ID
	const getLegalBenefit = (id: number) => {
		return localBenefits.find((benefitItem) => benefitItem.id === id);
	};

	// Determine if there are any High Fixed Value services using the same logic as billing step
	const hasHighFixedValueServices = useMemo(() => {
		return claim.claimServices.some((service) => {
			const benefit = service.legalBenefitId ? getLegalBenefit(service.legalBenefitId) : undefined;
			return benefit?.billingType === BillingType.FixedHighValue;
		});
	}, [claim.claimServices, localBenefits]);

	useEffect(() => {
		if (!claimCase && claim && claim.caseId) {
			handleFetchCase(claim.caseId);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claimCase, claim]);

	// Transform claim data and add High Fixed Value service detection
	const displayStatementData = useMemo(() => {
		const baseData = transformClaimToDisplayStatementData(claim, getServiceLabel);
		return {
			...baseData,
			data: {
				...baseData.data,
				hasHighFixedValueServices: hasHighFixedValueServices
			}
		};
	}, [claim, getServiceLabel, hasHighFixedValueServices]);

	return (
		<>
			<VStack width="100%" spacing={5} alignItems="flex-start">
				<Box width="100%">
					<SectionHeader title="Claim Information" onEdit={() => handleEditStep(0)} />
					<DataCardDisplay
						data={[
							{
								title: "PASS Case",
								value: `#${claimCase?.getCaseid()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.PassUrl, claimCase?.getCaseid() || "")
							},
							{
								title: "LAMP Case",
								value: `#${claimCase?.getLampcaseid()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.LampCaseUrl, claimCase?.getLampcaseid() || "")
							},
							{
								title: "Member",
								value: `${claim.member?.getName()} #${claim.member?.getId()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.MemberPassUrl, claim.member?.getId() || "")
							},
							{
								title: "Attorney",
								value: `${claim.atty?.getName()} #${claim.atty?.getId()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.LampAttorneyUrl, claim.atty?.getId() || "")
							},
							{ title: "Date of Initial Consultation", value: dateFormatted(claim.dateOfInitialConsultation) },
							{ title: "Final Date of Service", value: dateFormatted(claim.finalDateOfService) }
						]}
					/>
				</Box>

				<Box width="100%">
					<SectionHeader title="Services & Billing" onEdit={() => handleEditStep(1)} />
					<DataCardDisplayStatement data={displayStatementData} />
				</Box>

				<Box width="100%" mb={5}>
					<SectionHeader title="Documents" onEdit={() => handleEditStep(3)} />
					<DataCardDisplayDocs isPermanentDeleteEnabled={true} />
				</Box>
			</VStack>
			<StickyFooter normalStyles={footerStyles} stickyStyles={footerStyles}>
				<StepperFooter
					hasPreviousStep={true}
					hasNextStep={false}
					isNextDisabled={false}
					isSubmit={true}
					onSubmit={() => handleSubmitting()}
					onPrevious={() => handleStepPrevious()}
				/>
			</StickyFooter>
		</>
	);
};

export default Confirmation;
