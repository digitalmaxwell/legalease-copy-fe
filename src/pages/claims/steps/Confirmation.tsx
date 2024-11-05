import { FunctionComponent, ReactElement } from "react";
import { footerStyles } from "../../../utils/consts";
import { Claim, ClaimDocument, FileIdentifier } from "../../../utils/types";
import { Box, VStack } from "@chakra-ui/react";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import DataCardDisplay from "../../../shared/DataDisplay";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import SectionHeader from "../../../shared/DataCardHeader";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import { transformClaimToDisplayStatementData } from "../../../utils/helpers";

// Context
import { useClaim } from "../../../context-providers/claims-provider";

interface ConfirmationProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleClaimSubmit: () => void;
	handleEditStep: (index: number) => void;
}

const categorizeDocuments = (documents: ClaimDocument[]) => {
	return documents.reduce(
		(acc, doc) => {
			const documentItem: FileIdentifier = {
				fileId: doc.file.fileId,
				fileName: doc.file.fileName
			};

			if (!acc[doc.category]) acc[doc.category] = [];
			acc[doc.category].push(documentItem);

			return acc;
		},
		{} as Record<string, FileIdentifier[]>
	);
};

const Confirmation: FunctionComponent<ConfirmationProps> = (props: ConfirmationProps): ReactElement => {
	const { handleStepPrevious, handleClaimSubmit, handleEditStep } = props;

	const { newClaim } = useClaim();

	const dateFormatted = (date: any) => {
		const d = new Date(date);
		return `${d.getMonth() + 1}/${d.getDate()}/${d.getFullYear()}`;
	};

	const categorizedDocs = categorizeDocuments(newClaim.documents);

	return (
		<>
			<VStack width="100%" spacing={5} alignItems="flex-start">
				<Box width="100%">
					<SectionHeader title="Claim Information" onEdit={() => handleEditStep(0)} />
					<DataCardDisplay
						isStatement={false}
						data={[
							{ title: "Attorney", value: newClaim.attyId?.toString() ?? "" },
							{ title: "Date of Initial Consultation", value: dateFormatted(newClaim.dateOfInitialConsultation) },
							{ title: "Member / Case", value: newClaim.memberId?.toString() ?? newClaim.caseId?.toString() ?? "" },
							{ title: "Final Date of Service", value: dateFormatted(newClaim.finalDateOfService) }
						]}
					/>
				</Box>

				<Box width="100%">
					<SectionHeader title="Services & Billing" onEdit={() => handleEditStep(1)} />
					<DataCardDisplayStatement data={transformClaimToDisplayStatementData(newClaim).data} />
				</Box>

				<Box width="100%">
					<SectionHeader title="Documents" onEdit={() => handleEditStep(3)} />
					<DataCardDisplayDocs
						invoices={categorizedDocs.Invoices || []}
						supportingDocuments={categorizedDocs.SupportingDocuments || []}
						additionalDocuments={categorizedDocs.additionalDocuments || []}
					/>
				</Box>
			</VStack>
			<StickyFooter normalStyles={footerStyles} stickyStyles={footerStyles}>
				<StepperFooter
					hasPreviousStep={true}
					hasNextStep={false}
					isNextDisabled={false}
					isSubmit={true}
					onNext={() => handleClaimSubmit()}
					onPrevious={() => handleStepPrevious()}
				/>
			</StickyFooter>
		</>
	);
};

export default Confirmation;
