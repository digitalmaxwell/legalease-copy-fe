import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { DocumentCategory, EnvKeys, footerStyles } from "../../../utils/consts";
import { Box, VStack } from "@chakra-ui/react";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import DataCardDisplay from "../../../shared/DataDisplay";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import SectionHeader from "../../../shared/DataCardHeader";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import {
	categorizeDocuments,
	createExternalLinkFromEnv,
	transformClaimToDisplayStatementData
} from "../../../utils/helpers";

// Context
import { useClaim } from "../../../context-providers/claims-provider";
import { Case, GetCaseResponse } from "../../../utils/api/protos/messages/cases.message_pb";
import { getCase } from "../../../utils/api/cases";
import { RpcError } from "grpc-web";
import useClaimsToast from "../../../hooks/useToast";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import { useNavigate, generatePath } from "react-router-dom";
import { RouterPathMapping } from "../../../Router";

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
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [foundCase, setFoundCase] = useState<Case | undefined>();
	const { newClaim } = useClaim();
	const toast = useClaimsToast();
	const navigate = useNavigate();

	const handleFetchCase = async (caseId: number): Promise<void> => {
		setIsLoading(true);

		return getCase(caseId)
			.then((response: GetCaseResponse) => {
				const foundCase: Case | undefined = response.getCase();
				if (foundCase) setFoundCase(foundCase);
				else toast("Error", "Unable to fetch Case associated to this Claim", "error");
			})
			.catch((err: RpcError) => {
				console.error(err);
				toast("Error", (err as RpcError).message, "error");

				return undefined;
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	const handleSubmitting = async (): Promise<void> => {
		handleClaimSubmit().then(() => {
			toast("Success", "Successfully submitted!", "success");
			const claimsDetail = generatePath(RouterPathMapping.ClaimsDetail, { id: newClaim.claimId?.toString() ?? null });
			navigate(claimsDetail);
		});
	};

	const dateFormatted = (date: any) => {
		const d = new Date(date);
		return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
	};

	const categorizedDocs = categorizeDocuments(newClaim.documents);

	useEffect(() => {
		if (!foundCase && newClaim && newClaim.caseId) {
			setIsLoading(true);
			handleFetchCase(newClaim.caseId);
		}
	}, [foundCase, newClaim]);

	if (isLoading) return <LoadingSpinner />;

	return (
		<>
			<VStack width="100%" spacing={5} alignItems="flex-start">
				<Box width="100%">
					<SectionHeader title="Claim Information" onEdit={() => handleEditStep(0)} />
					<DataCardDisplay
						isStatement={false}
						data={[
							{
								title: "Attorney",
								value: `${newClaim.atty?.getName()} #${newClaim.atty?.getId()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.LampAttorneyUrl, newClaim.atty?.getId() || "")
							},
							{
								title: "Member",
								value: `${newClaim.member?.getName()} #${newClaim.member?.getId()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.MemberPassUrl, newClaim.member?.getId() || "")
							},
							{
								title: "PASS Case",
								value: `#${foundCase?.getCaseid()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.PassUrl, foundCase?.getCaseid() || "")
							},
							{
								title: "LAMP Case",
								value: `#${foundCase?.getLampcaseid()}`,
								isurl: true,
								url: createExternalLinkFromEnv(EnvKeys.LampCaseUrl, foundCase?.getLampcaseid() || "")
							},
							{ title: "Date of Initial Consultation", value: dateFormatted(newClaim.dateOfInitialConsultation) },
							{ title: "Final Date of Service", value: dateFormatted(newClaim.finalDateOfService) }
						]}
					/>
				</Box>

				<Box width="100%">
					<SectionHeader title="Services & Billing" onEdit={() => handleEditStep(1)} />
					<DataCardDisplayStatement data={transformClaimToDisplayStatementData(newClaim)} />
				</Box>

				<Box width="100%" mb={5}>
					<SectionHeader title="Documents" onEdit={() => handleEditStep(3)} />
					<DataCardDisplayDocs
						invoices={categorizedDocs[DocumentCategory.Invoices] || []}
						supportingDocuments={categorizedDocs[DocumentCategory.SupportingDocuments] || []}
						additionalDocuments={categorizedDocs[DocumentCategory.ProofOfFullTimeSchoolEnrollment] || []}
					/>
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
