import { FunctionComponent, ReactElement, useCallback, useState } from "react";
import { SecondaryButton } from "../../../shared/Button/index.styles";
import { DocLink } from "../NewClaim.styles";
import { ClaimDocument } from "../../../utils/types";
import { Box, HStack, IconButton, Stack, Text, Tooltip, Alert, AlertIcon, Progress } from "@chakra-ui/react";
import { useDropzone } from "react-dropzone";
import { ClaimServiceProvidedFor } from "../../../utils/consts";
import { documentCategoryTypeToLocal, handleDocClick } from "../../../utils/helpers";
import { TiDelete } from "react-icons/ti";
import useClaimsToast from "../../../hooks/useToast";
import { DocumentCategory } from "../../../utils/api/protos/messages/claims.message_pb";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import { MdInfoOutline } from "react-icons/md";
import { createCoreFile } from "../../../utils/api/files";
import FileOperationProgress, { FileOperationItem } from "../../../shared/FileOperationProgress";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";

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

	const {
		claim,
		handleDocumentAssociation,
		handleDocumentDisassociation,
		handlePermanentlyRemoveDocument,
		setIsLoading,
		isLoading
	} = useClaim();

	// Enhanced state for tracking file uploads and downloads with better progress management
	const [uploadOperations, setUploadOperations] = useState<FileOperationItem[]>([]);
	const [downloadOperations, setDownloadOperations] = useState<FileOperationItem[]>([]);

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

	// Enhanced download handler with progress tracking and loading screen
	const handleEnhancedDocClick = useCallback(
		async (fileId: string, fileName: string) => {
			// Prevent multiple downloads
			if (isLoading) return;

			setIsLoading(true);

			// Create a download operation entry
			const operationId = `${fileId}-${Date.now()}-${Math.random()}`;
			const newOperation: FileOperationItem = {
				id: operationId,
				fileName,
				progress: 0,
				status: "processing"
			};

			setDownloadOperations((prev) => [...prev, newOperation]);

			try {
				// Call handleDocClick with progress callback
				await handleDocClick(
					fileId,
					toast,
					true, // openNewTab
					undefined, // downloadFileName
					(progress: number) => {
						// Update progress
						setDownloadOperations((prev) => prev.map((op) => (op.id === operationId ? { ...op, progress } : op)));
					}
				);

				// Mark as completed
				setDownloadOperations((prev) =>
					prev.map((op) => (op.id === operationId ? { ...op, status: "completed" as const, progress: 100 } : op))
				);

				// Remove completed operation after a delay
				setTimeout(() => {
					setDownloadOperations((prev) => prev.filter((op) => op.id !== operationId));
				}, 3000);
			} catch (error) {
				console.error("Error downloading file:", error);
				const errorMessage = error instanceof Error ? error.message : "Download failed";

				// Mark as failed
				setDownloadOperations((prev) =>
					prev.map((op) => (op.id === operationId ? { ...op, status: "failed" as const, error: errorMessage } : op))
				);
			} finally {
				setIsLoading(false);
			}
		},
		[toast, setIsLoading]
	);

	const useOnDrop = (category: DocumentCategory) => {
		return useCallback(
			(acceptedFiles: Array<File>) => {
				if (acceptedFiles.length === 0) return;

				setIsLoading(true);

				// Create initial upload operations for all files
				const newOperations: FileOperationItem[] = acceptedFiles.map((file) => ({
					id: `${file.name}-${Date.now()}-${Math.random()}`,
					fileName: file.name,
					progress: 0,
					status: "queued"
				}));

				setUploadOperations((prev) => [...prev, ...newOperations]);

				// Process each file
				acceptedFiles.forEach(async (file: File, index: number) => {
					const operationId = newOperations[index].id;

					try {
						// Update status to processing
						setUploadOperations((prev) =>
							prev.map((op) => (op.id === operationId ? { ...op, status: "processing" as const } : op))
						);

						// Log the category being uploaded for debugging
						console.log(`[AssociateDocs] Uploading file "${file.name}" with category:`, category);

						// Upload the file and track progress
						await handleDocumentAssociation(null, file, category, (progress: number) => {
							setUploadOperations((prev) => prev.map((op) => (op.id === operationId ? { ...op, progress } : op)));
						});

						// Log after successful upload
						console.log(`[AssociateDocs] Successfully uploaded file "${file.name}" with category:`, category);

						// Mark as completed
						setUploadOperations((prev) =>
							prev.map((op) => (op.id === operationId ? { ...op, status: "completed" as const, progress: 100 } : op))
						);

						// Remove completed operation after a delay
						setTimeout(() => {
							setUploadOperations((prev) => prev.filter((op) => op.id !== operationId));
						}, 3000);
					} catch (error) {
						console.error("Error uploading file:", error);
						const errorMessage = error instanceof Error ? error.message : "Upload failed";

						// Mark as failed
						setUploadOperations((prev) =>
							prev.map((op) => (op.id === operationId ? { ...op, status: "failed" as const, error: errorMessage } : op))
						);

						toast("Error", `Failed to upload ${file.name}: ${errorMessage}`, "error");
					}
				});

				// Check if all uploads are complete
				setTimeout(() => {
					setUploadOperations((prev) => {
						const remaining = prev.filter((op) => op.status === "processing" || op.status === "queued");
						if (remaining.length === 0) {
							setIsLoading(false);
						}
						return prev;
					});
				}, 1000);
			},
			[handleDocumentAssociation, toast]
		);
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
		getRootProps: getRootPropsClaimForms,
		getInputProps: getInputPropsClaimForms,
		isDragActive: isDragActiveClaimForms,
		open: openClaimForms
	} = useDropzone({
		onDrop: useOnDrop(3 as DocumentCategory), // Use numeric value 3 directly since DocumentCategory.CLAIM_FORMS has a syntax error in protobuf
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
		let checkCategories = [
			DocumentCategory.INVOICES,
			DocumentCategory.SUPPORTING_DOCUMENTS,
			DocumentCategory.CLAIM_FORMS
		];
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
											<DocLink onClick={() => handleEnhancedDocClick(doc.file.fileId, doc.file.fileName)}>
												{doc.file.fileName}
											</DocLink>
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
			{/* Loading Screens */}
			{isLoading && <LoadingSpinner />}

			{/* Enhanced Upload Progress Display */}
			<FileOperationProgress operations={uploadOperations} operationType="upload" />

			{/* Enhanced Download Progress Display */}
			<FileOperationProgress operations={downloadOperations} operationType="download" />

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
						<Stack rowGap={4} width="100%">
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
						<Stack rowGap={4} width="100%">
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
				<div>
					<Text as="span" fontSize="16" fontWeight={"700"} lineHeight={10}>
						Claim Forms *
					</Text>
					<Box
						{...getRootPropsClaimForms()}
						backgroundColor={isDragActiveClaimForms ? "gray.900" : "offWhite"}
						color="gray.1700"
						padding="16px"
						borderColor={isDragActiveClaimForms ? "gray.800" : "gray.400"}
						borderWidth="1px"
						borderRadius="5px"
						borderStyle="dashed"
						display="flex">
						<Stack rowGap={4} width="100%">
							{renderDocuments(claim.documents, DocumentCategory.CLAIM_FORMS)}
							<input {...getInputPropsClaimForms()} />
							<HStack>
								<SecondaryButton colorScheme="blackAlpha" size={"sm"} onClick={openClaimForms}>
									Upload Files
								</SecondaryButton>
								<Text color={isDragActiveClaimForms ? "orange.600" : "gray"}>or drag & drop</Text>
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
							<Stack rowGap={4} width="100%">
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
