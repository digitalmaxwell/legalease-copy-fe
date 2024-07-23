import { FunctionComponent, ReactElement, useState } from "react";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../../shared/layout";
import DataCard from "../../../shared/DataCard/DataCard";
import { emptyFunc, footerStyles } from "../../../utils/consts";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import { Claim, ClaimDocument, ClaimService } from "../../../utils/types";
import { Box, HStack } from "@chakra-ui/react";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

interface ConfirmationProps {
	newClaim: Claim;

	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleClaimSubmit: () => void;
}

const Confirmation: FunctionComponent<ConfirmationProps> = (props: ConfirmationProps): ReactElement => {
	const { newClaim, handleStepPrevious, handleClaimSubmit } = props;

	return (
		<>
			<HStack width="100%" alignItems="baseline">
				<Box width="48%" paddingRight="5px">
					<DataCard
						editHandler={(isEnabled: boolean) => {}}
						header="Basic Information"
						isEditMode={false}
						isFormValid={() => true}
						onEditConfirm={() => emptyFunc()}
						isEditable={false}>
						{(areContentsEditable: boolean) => (
							<>
								<DetailRow label="Attorney">
									<DetailField type="string" isEdit={false} displayValue={newClaim.attyId?.toString() ?? ""} />
								</DetailRow>
								<DetailRow label="Member / Case">
									<DetailField
										type="string"
										isEdit={false}
										displayValue={newClaim.memberId?.toString() ?? newClaim.caseId?.toString() ?? ""}
									/>
								</DetailRow>
								<DetailRow label="Date of Initial Consultation">
									<DetailField
										type="string"
										isEdit={false}
										displayValue={newClaim.dateOfInitialConsultation.toString()}
									/>
								</DetailRow>
								<DetailRow label="Final Date of Service">
									<DetailField type="string" isEdit={false} displayValue={newClaim.finalDateOfService.toString()} />
								</DetailRow>
							</>
						)}
					</DataCard>
				</Box>
				<Box width="48%">
					<DataCard
						editHandler={(isEnabled: boolean) => {}}
						header="Services"
						isEditMode={false}
						isFormValid={() => true}
						onEditConfirm={() => emptyFunc()}
						isEditable={false}>
						{(areContentsEditable: boolean) => (
							<>
								{newClaim.claimServices.map((svc: ClaimService) => (
									<>
										<DetailRow label={`Legal Benefit: ${svc.legalBenefit.legalBenefitId}`}>
											<DetailField type="string" isEdit={false} displayValue={svc.serviceProvidedFor} />
										</DetailRow>
										<Box marginLeft="5%">
											<DetailRow label={`Documents: ${svc.documents.length}`}>
												<ul>
													{svc.documents.map((document: ClaimDocument) => (
														<li>{document.file.fileName}</li>
													))}
												</ul>
											</DetailRow>
										</Box>
									</>
								))}
							</>
						)}
					</DataCard>
				</Box>
			</HStack>
			<HStack width="100%" alignItems="baseline">
				<Box width="48%">
					<DataCard
						editHandler={(isEnabled: boolean) => {}}
						header="Billing"
						isEditMode={false}
						isFormValid={() => true}
						onEditConfirm={() => emptyFunc()}
						isEditable={false}>
						{(areContentsEditable: boolean) => <>Soon&trade;</>}
					</DataCard>
				</Box>
			</HStack>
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
