import { FunctionComponent, ReactElement, useCallback } from "react";
import { SecondaryButton } from "../../../shared/Button/index.styles";
import { DocLink } from "../NewClaim.styles";
import { ClaimDocument } from "../../../utils/types";
import { Box, HStack, IconButton, Stack, Text, Tooltip } from "@chakra-ui/react";
import { useDropzone } from "react-dropzone";
import { ClaimServiceProvidedFor } from "../../../utils/consts";
import { documentCategoryTypeToLocal, handleDocClick } from "../../../utils/helpers";
import { TiDelete } from "react-icons/ti";
import useClaimsToast from "../../../hooks/useToast";
import { DocumentCategory } from "../../../utils/api/protos/messages/claims.message_pb";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import { MdInfoOutline } from "react-icons/md";

// Context
import { useClaim } from "../../../context-providers/claims-provider";

interface AssociateDocsProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleStepClick: (index: number) => void;
	currentStep: number;
}

const AssociateDocs: FunctionComponent<AssociateDocsProps> = (props: AssociateDocsProps): ReactElement => {
	const { handleStepPrevious, handleStepClick, currentStep } = props;

	const { claim, handleDocumentAssociation, handleDocumentDisassociation, handlePermanentlyRemoveDocument } =
		useClaim();

	const showProofOfSchool = claim.claimServices.find(
		(s) => s.serviceProvidedFor === ClaimServiceProvidedFor.DependentChild
	);
	const toast = useClaimsToast();

	// Function to permanently remove a document in the claims intake flow
	const handlePermanentDocumentRemoval = (fileId: string) => {
		if (claim.claimId) {
			handlePermanentlyRemoveDocument(claim.claimId, fileId);
		} else {
			toast("Error", "Claim ID is missing", "error");
		}
	};

	const useOnDrop = (category: DocumentCategory) => {
		return useCallback((acceptedFiles: Array<File>) => {
			acceptedFiles.forEach((file: File) => {
				const result = file;
				const reader = new FileReader();
				reader.onload = (event) => {
					const buffer = reader.result;
					if (buffer) {
						const newbuffer = buffer as ArrayBuffer;
						const bytes = new Uint8Array(newbuffer);

						handleDocumentAssociation(bytes, result, category);
					} else {
						toast("Error", "An error was encountered when trying to read the file", "error");
					}
				};

				reader.readAsArrayBuffer(result);
			});
		}, []);
	};

	const {
		getRootProps: getRootPropsInvoices,
		getInputProps: getInputPropsInvoices,
		isDragActive: isDragActiveInvoices,
		open: openInvoices
	} = useDropzone({
		onDrop: useOnDrop(DocumentCategory.INVOICES),
		multiple: true,
		noClick: true,
		noKeyboard: true
	});

	const {
		getRootProps: getRootPropsSupportingDocuments,
		getInputProps: getInputPropsSupportingDocuments,
		isDragActive: isDragActiveSupportingDocuments,
		open: openSupportingDocuments
	} = useDropzone({
		onDrop: useOnDrop(DocumentCategory.SUPPORTING_DOCUMENTS),
		multiple: true,
		noClick: true,
		noKeyboard: true
	});

	const {
		getRootProps: getRootPropsProofOfFullTimeSchool,
		getInputProps: getInputPropsProofOfFullTimeSchool,
		isDragActive: isDragActiveProofOfFullTimeSchool,
		open: openProofOfFullTimeSchool
	} = useDropzone({
		onDrop: useOnDrop(DocumentCategory.PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT),
		multiple: true,
		noClick: true,
		noKeyboard: true
	});

	const handleNextClick = async () => {
		handleStepClick(currentStep + 1);
	};

	const isNextDisabled = (): boolean => {
		let checkCategories = [DocumentCategory.INVOICES, DocumentCategory.SUPPORTING_DOCUMENTS];
		const categoriesFilled = checkCategories.filter((category) => {
			return claim.documents.find((doc) => doc.category === documentCategoryTypeToLocal(category));
		});
		return categoriesFilled.length !== checkCategories.length;
	};

	const renderDocuments = (documents: Array<ClaimDocument>, category: DocumentCategory): ReactElement => {
		return (
			<Stack>
				<Box key={`document-wrapper`} maxWidth="100%" width="100%">
					<ul style={{ listStyle: "none" }}>
						{documents.map((doc: ClaimDocument) => {
							const localCategory = documentCategoryTypeToLocal(category);
							if (doc.category === localCategory) {
								return (
									<Box key={`document-${doc.file.fileId}`} maxWidth="100%" width="100%" display="flex">
										<li>
											<DocLink onClick={() => handleDocClick(doc.file.fileId, toast)}>{doc.file.fileName}</DocLink>
											<IconButton
												colorScheme="blackAlpha"
												variant="ghost"
												verticalAlign="bottom"
												size="xs"
												ml={1}
												fontSize="1.5rem"
												aria-label="Remove Document"
												onClick={() => handlePermanentDocumentRemoval(doc.file.fileId)}
												icon={<TiDelete />}
												title="Permanently delete document"
											/>
										</li>
									</Box>
								);
							}
						})}
					</ul>
				</Box>
			</Stack>
		);
	};

	return (
		<>
			<Stack pb={8} rowGap={5}>
				<div>
					<Text as="span" fontSize="16" fontWeight={"700"} lineHeight={10}>
						Invoices *
					</Text>
					<Box
						{...getRootPropsInvoices()}
						backgroundColor={isDragActiveInvoices ? "gray.900" : "offWhite"}
						color="gray.1700"
						padding="16px"
						borderColor={isDragActiveInvoices ? "gray.800" : "gray.400"}
						borderWidth="1px"
						borderRadius="5px"
						borderStyle="dashed"
						display="flex">
						<Stack rowGap={4}>
							{renderDocuments(claim.documents, DocumentCategory.INVOICES)}
							<input {...getInputPropsInvoices()} />
							<HStack>
								<SecondaryButton colorScheme="blackAlpha" size={"sm"} onClick={openInvoices}>
									Upload Files
								</SecondaryButton>
								<Text color={isDragActiveInvoices ? "orange.600" : "gray"}>or drag & drop</Text>
							</HStack>
						</Stack>
					</Box>
				</div>
				<div>
					<Text as="span" fontSize="16" fontWeight={"700"} lineHeight={10}>
						Supporting Documents *
					</Text>
					<Box
						{...getRootPropsSupportingDocuments()}
						backgroundColor={isDragActiveSupportingDocuments ? "gray.900" : "offWhite"}
						color="gray.1700"
						padding="16px"
						borderColor={isDragActiveSupportingDocuments ? "gray.800" : "gray.400"}
						borderWidth="1px"
						borderRadius="5px"
						borderStyle="dashed"
						display="flex">
						<Stack rowGap={4}>
							{renderDocuments(claim.documents, DocumentCategory.SUPPORTING_DOCUMENTS)}
							<input {...getInputPropsSupportingDocuments()} />
							<HStack>
								<SecondaryButton colorScheme="blackAlpha" size={"sm"} onClick={openSupportingDocuments}>
									Upload Files
								</SecondaryButton>
								<Text color={isDragActiveSupportingDocuments ? "orange.600" : "gray"}>or drag & drop</Text>
							</HStack>
						</Stack>
					</Box>
				</div>
				{showProofOfSchool && (
					<div>
						<Text as="span" fontSize="16" fontWeight={"700"} lineHeight={10}>
							Proof of Full-Time School Enrollment
						</Text>
						<Tooltip
							label="If services were provided for a dependent child, their age is required. Proof of Enrollment as a full-time student MAY be required per the member's policy."
							placement="bottom">
							<span>
								<MdInfoOutline
									style={{ display: "inline-block", fontSize: "16px", verticalAlign: "middle", marginLeft: "8px" }}
								/>
							</span>
						</Tooltip>
						<Box
							{...getRootPropsProofOfFullTimeSchool()}
							backgroundColor={isDragActiveProofOfFullTimeSchool ? "gray.900" : "offWhite"}
							color="gray.1700"
							padding="16px"
							borderColor={isDragActiveProofOfFullTimeSchool ? "gray.800" : "gray.400"}
							borderWidth="1px"
							borderRadius="5px"
							borderStyle="dashed"
							display="flex">
							<Stack rowGap={4}>
								{renderDocuments(claim.documents, DocumentCategory.PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT)}
								<input {...getInputPropsProofOfFullTimeSchool()} />
								<HStack>
									<SecondaryButton colorScheme="blackAlpha" size={"sm"} onClick={openProofOfFullTimeSchool}>
										Upload Files
									</SecondaryButton>
									<Text color={isDragActiveProofOfFullTimeSchool ? "orange.600" : "gray"}>or drag & drop</Text>
								</HStack>
							</Stack>
						</Box>
					</div>
				)}
			</Stack>
			<StepperFooter
				hasPreviousStep={true}
				hasNextStep={true}
				isNextDisabled={isNextDisabled()}
				isSubmit={false}
				onNext={() => handleNextClick()}
				onPrevious={() => handleStepPrevious()}
			/>
		</>
	);
};

export default AssociateDocs;
