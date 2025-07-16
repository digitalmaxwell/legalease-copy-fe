import {
	Box,
	BoxProps,
	Button,
	Circle,
	Grid,
	GridItem,
	HStack,
	IconButton,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	useDisclosure
} from "@chakra-ui/react";
import { StatusCode } from "grpc-web";
import { RefObject, useCallback, useContext, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FaPencilAlt, FaTimes, FaUndo } from "react-icons/fa";

// Components
import { DocLink } from "../../pages/claims/NewClaim.styles";
import { SecondaryButton } from "../../shared/Button/index.styles";
import FileOperationProgress, { FileOperationItem } from "../FileOperationProgress";
import LoadingSpinner from "../LoadingSpinner/LoadingSpinner";

// Hooks
import useClaimsToast from "../../hooks/useToast";

// Utils
import { debounce, handleDocClick } from "../../utils/helpers";

// Providers
import { ClaimContext, ClaimContextType } from "../../context-providers/claims-provider";
import { DocumentCategory as DocumentCategoryRPC } from "../../utils/api/protos/messages/claims.message_pb";

// Types
import { ClaimStatus, DocumentCategory } from "../../utils/consts";
import { Claim, ClaimDocument } from "../../utils/types";

interface DataCardDisplayDocsProps {
	/** A manually provided claim just used for display */
	claim?: Claim;
	style?: BoxProps;
	showEditButton?: boolean;
	useExternalEditButton?: boolean;
	buttonRef?: RefObject<HTMLButtonElement>;
	isPermanentDeleteEnabled?: boolean;
}

// Helper function to safely use context
const useSafeClaimContext = (): ClaimContextType => {
	const context = useContext(ClaimContext);
	if (!context) {
		throw new Error("useSafeClaimContext must be used within a ClaimProvider");
	}
	return context;
};

// Helper function to check if the claim status allows document modifications
const isClaimEditable = (status: ClaimStatus): boolean => {
	// Allow document modifications in Draft status and all review statuses
	return (
		status === ClaimStatus.Draft ||
		status === ClaimStatus.InReview ||
		status === ClaimStatus.PendingVerification ||
		status === ClaimStatus.PendingProvider ||
		status === ClaimStatus.PendingInternalReview
	);
};

const DataCardDisplayDocs = ({
	claim,
	style = { alignItems: "flex-start", textAlign: "left" },
	showEditButton = false,
	useExternalEditButton = false,
	buttonRef,
	isPermanentDeleteEnabled = false
}: DataCardDisplayDocsProps) => {
	const { isOpen, onOpen, onClose } = useDisclosure();
	const claimContext = useSafeClaimContext();

	// Enhanced state for tracking file downloads and uploads with better progress management
	const [downloadOperations, setDownloadOperations] = useState<FileOperationItem[]>([]);
	const [uploadOperations, setUploadOperations] = useState<FileOperationItem[]>([]);

	// Extract documents directly from the claim context
	const documents = useMemo(() => {
		const claimDocuments = claim?.documents ?? claimContext?.claim?.documents;
		if (!claimDocuments) {
			return {
				invoices: [],
				supportingDocuments: [],
				claimForms: [],
				additionalDocuments: []
			};
		}

		// Extract and categorize documents from the claim data
		const invoices = claimDocuments
			.filter((doc) => doc.category === DocumentCategory.Invoices)
			.map((doc) => ({
				fileId: doc.file?.fileId || "",
				fileName: doc.file?.fileName || "",
				isDeleted: doc.isDeleted
			}));

		const supportingDocuments = claimDocuments
			.filter((doc) => doc.category === DocumentCategory.SupportingDocuments)
			.map((doc) => ({
				fileId: doc.file?.fileId || "",
				fileName: doc.file?.fileName || "",
				isDeleted: doc.isDeleted
			}));

		const claimForms = claimDocuments
			.filter((doc) => doc.category === DocumentCategory.ClaimForms)
			.map((doc) => ({
				fileId: doc.file?.fileId || "",
				fileName: doc.file?.fileName || "",
				isDeleted: doc.isDeleted
			}));

		const additionalDocuments = claimDocuments
			.filter((doc) => doc.category === DocumentCategory.ProofOfFullTimeSchoolEnrollment)
			.map((doc) => ({
				fileId: doc.file?.fileId || "",
				fileName: doc.file?.fileName || "",
				isDeleted: doc.isDeleted
			}));

		return {
			invoices,
			supportingDocuments,
			claimForms,
			additionalDocuments
		};
	}, [claim, claimContext.claim?.documents]);

	const { invoices, supportingDocuments, claimForms, additionalDocuments } = documents;

	// Wrap pendingDeletions in useMemo to avoid dependency warnings
	const pendingDeletions = useMemo(() => {
		return claimContext?.pendingDeletions || new Set<string>();
	}, [claimContext?.pendingDeletions]);

	const toast = useClaimsToast();

	// Determine if the claim is editable based on its status
	const editable = claimContext?.claim?.status ? isClaimEditable(claimContext.claim.status) : false;

	// Enhanced document upload handler with progress tracking
	const handleDocumentUpload = useCallback(
		async (acceptedFiles: Array<File>, category: DocumentCategoryRPC, categoryName: string) => {
			if (!claimContext?.handleDocumentAssociation || !claimContext?.claim?.claimId) {
				toast("Error", "Document upload is not available in this context", "error");
				return;
			}

			// Check if claim is editable based on status
			if (!isClaimEditable(claimContext.claim.status)) {
				toast(
					"Error",
					`Documents can only be uploaded to claims in "Draft" or Review statuses. This claim is in "${claimContext.claim.status}" status.`,
					"error"
				);
				return;
			}

			if (acceptedFiles.length === 0) {
				return;
			}

			claimContext.setIsLoading(true);

			// Create initial upload operations for all files
			const newOperations: FileOperationItem[] = acceptedFiles.map((file) => ({
				id: `${file.name}-${Date.now()}-${Math.random()}`,
				fileName: file.name,
				progress: 0,
				status: "queued"
			}));

			setUploadOperations((prev) => [...prev, ...newOperations]);

			// Process each file - use for...of loop instead of forEach to properly handle async operations
			for (let index = 0; index < acceptedFiles.length; index++) {
				const file = acceptedFiles[index];
				const operationId = newOperations[index].id;
				// Capture the category in a local variable to ensure it's preserved
				const fileCategory = category;

				try {
					// Update status to processing
					setUploadOperations((prev) =>
						prev.map((op) => (op.id === operationId ? { ...op, status: "processing" as const } : op))
					);

					// Log the category being uploaded for debugging
					console.log(`[DataDisplayDocs] Uploading file "${file.name}" with category:`, fileCategory);

					// Upload the file and track progress
					await claimContext.handleDocumentAssociation(null, file, fileCategory, (progress: number) => {
						setUploadOperations((prev) => prev.map((op) => (op.id === operationId ? { ...op, progress } : op)));
					});

					// Log after successful upload
					console.log(`[DataDisplayDocs] Successfully uploaded file "${file.name}" with category:`, fileCategory);

					// Mark as completed
					setUploadOperations((prev) =>
						prev.map((op) => (op.id === operationId ? { ...op, status: "completed" as const, progress: 100 } : op))
					);

					// Remove completed operation after a delay
					setTimeout(() => {
						setUploadOperations((prev) => prev.filter((op) => op.id !== operationId));
					}, 3000);

					// Refresh the claim data to ensure UI is up to date
					if (claimContext?.claim?.claimId) {
						claimContext.handleFetchClaim(claimContext.claim.claimId).catch((err) => {
							console.error("Error refreshing claim after document upload:", err);
						});
					}
				} catch (error) {
					console.error("Error uploading file:", error);
					const errorMessage = error instanceof Error ? error.message : "Upload failed";

					// Mark as failed
					setUploadOperations((prev) =>
						prev.map((op) => (op.id === operationId ? { ...op, status: "failed" as const, error: errorMessage } : op))
					);

					toast("Error", `Failed to upload ${file.name}: ${errorMessage}`, "error");
				}
			}

			// Check if all uploads are complete
			setTimeout(() => {
				setUploadOperations((prev) => {
					const remaining = prev.filter((op) => op.status === "processing" || op.status === "queued");
					if (remaining.length === 0) {
						claimContext.setIsLoading(false);
					}
					return prev;
				});
			}, 1000);
		},
		[claimContext, toast]
	);

	// Specific handlers for each document type
	const handleInvoicesUpload = useCallback(
		(acceptedFiles: Array<File>) => {
			return handleDocumentUpload(acceptedFiles, DocumentCategoryRPC.INVOICES, "invoice");
		},
		[handleDocumentUpload]
	);

	const handleSupportingDocsUpload = useCallback(
		(acceptedFiles: Array<File>) => {
			return handleDocumentUpload(acceptedFiles, DocumentCategoryRPC.SUPPORTING_DOCUMENTS, "supporting document");
		},
		[handleDocumentUpload]
	);

	const handleClaimFormsUpload = useCallback(
		(acceptedFiles: Array<File>) => {
			// Use numeric value 3 directly since DocumentCategoryRPC.CLAIM_FORMS has a syntax error in protobuf
			return handleDocumentUpload(acceptedFiles, 3 as DocumentCategoryRPC, "claim form");
		},
		[handleDocumentUpload]
	);

	const handleAdditionalDocsUpload = useCallback(
		(acceptedFiles: Array<File>) => {
			return handleDocumentUpload(
				acceptedFiles,
				DocumentCategoryRPC.PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT,
				"proof of full-time school enrollment"
			);
		},
		[handleDocumentUpload]
	);

	const {
		getRootProps: getRootPropsInvoices,
		getInputProps: getInputPropsInvoices,
		isDragActive: isDragActiveInvoices,
		open: openInvoices
	} = useDropzone({
		onDrop: handleInvoicesUpload,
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
		onDrop: handleSupportingDocsUpload,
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
		onDrop: handleClaimFormsUpload,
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
		onDrop: handleAdditionalDocsUpload,
		multiple: true,
		noClick: true,
		noKeyboard: true
	});

	// Enhanced download handler with progress tracking and loading screen
	const handleEnhancedDocClick = useCallback(
		async (fileId: string, fileName: string) => {
			// Prevent multiple downloads
			if (claimContext.isLoading) return;

			claimContext.setIsLoading(true);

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
				claimContext.setIsLoading(false);
			}
		},
		[toast, claimContext]
	);

	// Raw handler function with useCallback
	const handleDeleteDocClickRaw = useCallback(
		async (fileId: string, isDeleted: boolean | undefined, isPermanent: boolean = false) => {
			// Make sure context is available
			if (!claimContext) {
				console.error("Claims context not available for document deletion");
				toast("Error", "Unable to access claim data", "error");
				return;
			}

			// Check if claim exists and has valid data
			if (!claimContext.claim?.claimId) {
				console.error("No claim ID available for document deletion");
				toast("Error", "Claim data is not available", "error");
				return;
			}

			// Check if the operation is already in progress
			if (pendingDeletions.has(fileId)) {
				toast("Info", "Operation already in progress. Please wait.", "info");
				return;
			}

			// Find the document in the claim data
			const document = claimContext.claim.documents.find((doc: ClaimDocument) => doc.file?.fileId === fileId);
			if (!document) {
				console.error(`Document with ID ${fileId} not found in claim data`);
				toast("Error", "Document not found in claim data", "error");
				return;
			}

			// Use claim ID from context
			const claimId = claimContext.claim.claimId;

			// Determine the operation type and create a unique toast ID
			const operationType = document.isDeleted ? "recover" : isPermanent ? "permanently delete" : "delete";

			// Create a more unique toast ID by adding a timestamp and random component
			// This ensures that even rapid operations on the same file won't create duplicate keys
			const uniqueTimestamp = Date.now();
			const randomComponent = Math.random().toString(36).substring(2, 8);
			const loadingToastId = `doc-${operationType}-${fileId}-${uniqueTimestamp}-${randomComponent}-loading`;

			// Get the category name for display
			const categoryName = document.category || "Unknown";

			// Show a loading notification with category instead of filename
			toast(
				"Processing",
				`${operationType === "recover" ? "Recovering" : isPermanent ? "Permanently deleting" : "Deleting"} file in ${categoryName}...`,
				"loading",
				30000,
				loadingToastId
			);

			try {
				// Call the appropriate function based on document.isDeleted status and isPermanent flag
				let result;
				if (document.isDeleted) {
					result = await claimContext.handleRecoverDocument(claimId, fileId);
				} else if (isPermanent) {
					result = await claimContext.handlePermanentlyRemoveDocument(claimId, fileId);
				} else {
					result = await claimContext.handleRemoveDocument(claimId, fileId);
				}

				// Handle the response
				if (result.success) {
					// First close the loading toast
					if (toast) {
						toast("", "", "loading", 1, loadingToastId);
					}

					// Use a separate toast ID for the success message to ensure it's not dismissed with the loading toast
					// Adding the same unique components to ensure no key collisions
					const successToastId = `doc-${operationType}-${fileId}-${uniqueTimestamp}-${randomComponent}-success`;

					// Show success message
					toast(
						"Success",
						`File ${operationType === "recover" ? "recovered" : isPermanent ? "permanently deleted" : "deleted"} successfully`,
						"success",
						3000,
						successToastId
					);

					// Refresh claim data to ensure UI is up to date
					if (claimContext && claimContext.claim?.claimId) {
						setTimeout(() => {
							claimContext.handleFetchClaim(claimContext.claim.claimId!).catch((err) => {
								console.error("Error refreshing claim after document operation:", err);
							});
						}, 500);
					}
				} else {
					// Operation failed with an error
					console.error("Error in document operation:", result.error);

					// Create a user-friendly error message based on the error code
					let errorTitle = "Error";
					let errorMessage = result.error?.message || "Unable to process document";
					let errorDuration = 5000;

					// Handle specific error codes with friendly messages
					if (result.error?.code === StatusCode.PERMISSION_DENIED) {
						errorTitle = "Permission Denied";
						errorMessage = "You don't have permission to modify this document.";
						errorDuration = 8000;
					} else if (result.error?.code === StatusCode.UNAUTHENTICATED) {
						errorTitle = "Session Expired";
						errorMessage = "Your session has expired. Please refresh the page and log in again.";
						errorDuration = 8000;
					} else if (result.error?.code === StatusCode.NOT_FOUND) {
						errorMessage = "The document could not be found.";
					} else if (result.error?.code === StatusCode.FAILED_PRECONDITION) {
						errorMessage = "This document cannot be modified in its current state.";
					}

					// First close the loading toast
					if (toast) {
						toast("", "", "loading", 1, loadingToastId);
					}

					// Use a separate toast ID for the error message with unique components
					const errorToastId = `doc-${operationType}-${fileId}-${uniqueTimestamp}-${randomComponent}-error`;

					// Show the error toast
					toast(errorTitle, errorMessage, "error", errorDuration, errorToastId);
				}
			} catch (error) {
				// This should rarely happen since document operations already handle errors
				console.error("Unexpected error in document action:", error);

				// First close the loading toast
				if (toast) {
					toast("", "", "loading", 1, loadingToastId);
				}

				// Use a separate toast ID for the error message with unique components
				const errorToastId = `doc-${operationType}-${fileId}-${uniqueTimestamp}-${randomComponent}-error`;

				toast("Error", "An unexpected error occurred. Please try again.", "error", 5000, errorToastId);
			}
		},
		[claimContext, pendingDeletions, toast]
	);

	// Create a debounced version of the handler with additional checks
	const handleDeleteDocClick = useMemo(
		() =>
			debounce((fileId: string, isDeleted: boolean | undefined, isPermanent: boolean = false) => {
				// Prevent clicks from queuing up while an operation is in progress
				if (pendingDeletions.has(fileId)) {
					return;
				}
				handleDeleteDocClickRaw(fileId, isDeleted, isPermanent);
			}, 300),
		[handleDeleteDocClickRaw, pendingDeletions]
	);

	// Document buttons with permission check
	const DocumentButtons = useCallback(
		({ fileId, isDeleted, category }: { fileId: string; isDeleted?: boolean; category: string }) => {
			const deleteLabel = isDeleted ? "Recover document" : "Delete document";
			const isPending = pendingDeletions.has(fileId);

			// Use isPermanentDeleteEnabled prop instead of checking claim status
			const isPermanentDelete = isPermanentDeleteEnabled && !isDeleted;

			// Determine if this is the last non-deleted document in a category
			const isLastInCategory = () => {
				let categoryDocs: Array<{ fileId: string; fileName: string; isDeleted?: boolean }> = [];

				if (category === "Invoices") categoryDocs = invoices;
				else if (category === "SupportingDocuments") categoryDocs = supportingDocuments;
				else if (category === "ClaimForms") categoryDocs = claimForms;
				else if (category === "AdditionalDocuments") categoryDocs = additionalDocuments;

				return categoryDocs.filter((doc) => !doc.isDeleted).length <= 1 && !isDeleted;
			};

			// Don't allow deleting the last document in Invoices, SupportingDocuments, or ClaimForms categories
			const isLastRequired =
				(category === "Invoices" || category === "SupportingDocuments" || category === "ClaimForms") &&
				isLastInCategory();

			// Get appropriate message based on category
			const getCategoryMessage = () => {
				if (category === "Invoices") return "Cannot delete the last invoice document";
				if (category === "SupportingDocuments") return "Cannot delete the last supporting document";
				return "Cannot delete the last document";
			};

			// Prevent action if the document is the only non-deleted document in its protected category
			if (isLastRequired) {
				return (
					<IconButton
						icon={
							<Circle size="18px" bg="gray.300" color="white">
								<FaTimes size="12px" />
							</Circle>
						}
						aria-label={deleteLabel}
						size="xs"
						variant="unstyled"
						opacity={0.5}
						title={getCategoryMessage()}
						isDisabled={true}
					/>
				);
			}

			return (
				<IconButton
					icon={
						isDeleted ? (
							<Circle size="18px" bg="orange.500" color="white">
								<FaUndo size="10px" />
							</Circle>
						) : (
							<Circle size="18px" bg="gray.500" color="white">
								<FaTimes size="12px" />
							</Circle>
						)
					}
					aria-label={deleteLabel}
					size="xs"
					variant="unstyled"
					onClick={() => handleDeleteDocClick(fileId, isDeleted, isPermanentDelete)}
					isLoading={isPending}
					title={isDeleted ? "Recover document" : isPermanentDelete ? "Permanently delete document" : "Delete document"}
				/>
			);
		},
		[
			invoices,
			supportingDocuments,
			claimForms,
			additionalDocuments,
			pendingDeletions,
			handleDeleteDocClick,
			claimContext,
			isPermanentDeleteEnabled
		]
	);

	return (
		<>
			{/* Loading Screens */}
			{claimContext.isLoading && <LoadingSpinner />}

			{/* Enhanced Download Progress Display - Shows when modal is closed */}
			{!isOpen && <FileOperationProgress operations={downloadOperations} operationType="download" />}

			<Box bg="offWhite" borderRadius="5px" px={4} py={2} textAlign="left" {...style}>
				<HStack justifyContent="space-between" mb={2} width="100%">
					{/* Only show edit button if claim is in Draft status */}
					{showEditButton && !useExternalEditButton && editable && (
						<IconButton
							aria-label="Edit Documents"
							icon={<FaPencilAlt />}
							size="sm"
							onClick={onOpen}
							colorScheme="blue"
							variant="ghost"
						/>
					)}

					{useExternalEditButton && editable && (
						<IconButton
							ref={buttonRef}
							aria-label="Edit Documents"
							icon={<FaPencilAlt />}
							size="sm"
							onClick={onOpen}
							colorScheme="blue"
							variant="ghost"
							display="none"
						/>
					)}
				</HStack>

				<Grid templateColumns="repeat(2, 1fr)" gap="20px">
					{/* Invoices Section */}
					{invoices.filter((doc) => !doc.isDeleted).length > 0 && (
						<GridItem>
							<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px" textAlign="left" width="100%">
								Invoices
							</Text>
							{invoices
								.filter((doc) => !doc.isDeleted)
								.map((doc) => (
									<HStack key={doc.fileId} alignItems="center" mb={1} justifyContent="flex-start" width="100%">
										<DocLink onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}>{doc.fileName}</DocLink>
									</HStack>
								))}
						</GridItem>
					)}

					{/* Supporting Documents Section */}
					{supportingDocuments.filter((doc) => !doc.isDeleted).length > 0 && (
						<GridItem>
							<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px" textAlign="left" width="100%">
								Supporting Documents
							</Text>
							{supportingDocuments
								.filter((doc) => !doc.isDeleted)
								.map((doc) => (
									<HStack key={doc.fileId} alignItems="center" mb={1} justifyContent="flex-start" width="100%">
										<DocLink onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}>{doc.fileName}</DocLink>
									</HStack>
								))}
						</GridItem>
					)}

					{/* Claim Forms Section */}
					{claimForms.filter((doc) => !doc.isDeleted).length > 0 && (
						<GridItem>
							<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px" textAlign="left" width="100%">
								Claim Forms
							</Text>
							{claimForms
								.filter((doc) => !doc.isDeleted)
								.map((doc) => (
									<HStack key={doc.fileId} alignItems="center" mb={1} justifyContent="flex-start" width="100%">
										<DocLink onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}>{doc.fileName}</DocLink>
									</HStack>
								))}
						</GridItem>
					)}

					{/* Additional Documents Section */}
					{additionalDocuments.filter((doc) => !doc.isDeleted).length > 0 && (
						<GridItem gridColumn="span 2">
							<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px" textAlign="left" width="100%">
								Proof of Full-Time School Enrollment
							</Text>
							{additionalDocuments
								.filter((doc) => !doc.isDeleted)
								.map((doc) => (
									<HStack key={doc.fileId} alignItems="center" mb={1} justifyContent="flex-start" width="100%">
										<DocLink onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}>{doc.fileName}</DocLink>
									</HStack>
								))}
						</GridItem>
					)}
				</Grid>
			</Box>

			{/* Edit Documents Modal */}
			<Modal isOpen={isOpen} onClose={onClose} size="xl">
				<ModalOverlay />
				<ModalContent>
					<ModalHeader>Edit Documents</ModalHeader>
					<ModalCloseButton />
					<ModalBody pb={6}>
						{/* Enhanced Download Progress Display */}
						<FileOperationProgress operations={downloadOperations} operationType="download" />

						{/* Enhanced Upload Progress Display */}
						<FileOperationProgress operations={uploadOperations} operationType="upload" />

						{/* INVOICES SECTION */}
						<Box mb={6}>
							<Text fontWeight="600" fontSize="lg" mb={2}>
								Invoices
							</Text>

							{/* Invoice Upload Area with Existing Invoices */}
							<Box
								p={4}
								borderWidth="1px"
								borderRadius="md"
								borderStyle="dashed"
								borderColor="gray.300"
								bg="gray.50"
								{...getRootPropsInvoices()}>
								<input {...getInputPropsInvoices()} />

								{/* Existing Invoices */}
								{invoices.length > 0 && (
									<Box mb={4}>
										{invoices.map((doc) => (
											<HStack key={doc.fileId} alignItems="center" mb={1} width="100%">
												<DocLink
													onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}
													style={doc.isDeleted ? { color: "gray" } : {}}>
													{doc.fileName}
												</DocLink>
												{editable && (
													<DocumentButtons fileId={doc.fileId} isDeleted={doc.isDeleted} category="Invoices" />
												)}
											</HStack>
										))}
									</Box>
								)}

								<HStack>
									<SecondaryButton
										colorScheme="blackAlpha"
										size="sm"
										onClick={(e) => {
											e.stopPropagation();
											openInvoices();
										}}
										isDisabled={!editable}>
										Upload Files
									</SecondaryButton>
									<Text color={isDragActiveInvoices ? "orange.600" : "gray"}>or drag & drop</Text>
								</HStack>
							</Box>
						</Box>

						{/* SUPPORTING DOCUMENTS SECTION */}
						<Box mb={6}>
							<Text fontWeight="600" fontSize="lg" mb={2}>
								Supporting Documents
							</Text>

							{/* Supporting Documents Upload Area with Existing Documents */}
							<Box
								p={4}
								borderWidth="1px"
								borderRadius="md"
								borderStyle="dashed"
								borderColor="gray.300"
								bg="gray.50"
								{...getRootPropsSupportingDocuments()}>
								<input {...getInputPropsSupportingDocuments()} />

								{/* Existing Supporting Documents */}
								{supportingDocuments.length > 0 && (
									<Box mb={4}>
										{supportingDocuments.map((doc) => (
											<HStack key={doc.fileId} alignItems="center" mb={1} width="100%">
												<DocLink
													onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}
													style={doc.isDeleted ? { color: "gray" } : {}}>
													{doc.fileName}
												</DocLink>
												{editable && (
													<DocumentButtons
														fileId={doc.fileId}
														isDeleted={doc.isDeleted}
														category="SupportingDocuments"
													/>
												)}
											</HStack>
										))}
									</Box>
								)}

								<HStack>
									<SecondaryButton
										colorScheme="blackAlpha"
										size="sm"
										onClick={(e) => {
											e.stopPropagation();
											openSupportingDocuments();
										}}
										isDisabled={!editable}>
										Upload Files
									</SecondaryButton>
									<Text color={isDragActiveSupportingDocuments ? "orange.600" : "gray"}>or drag & drop</Text>
								</HStack>
							</Box>
						</Box>

						{/* CLAIM FORMS SECTION */}
						<Box mb={6}>
							<Text fontWeight="600" fontSize="lg" mb={2}>
								Claim Forms
							</Text>

							{/* Claim Forms Upload Area with Existing Documents */}
							<Box
								p={4}
								borderWidth="1px"
								borderRadius="md"
								borderStyle="dashed"
								borderColor="gray.300"
								bg="gray.50"
								{...getRootPropsClaimForms()}>
								<input {...getInputPropsClaimForms()} />

								{/* Existing Claim Forms */}
								{claimForms.length > 0 && (
									<Box mb={4}>
										{claimForms.map((doc) => (
											<HStack key={doc.fileId} alignItems="center" mb={1} width="100%">
												<DocLink
													onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}
													style={doc.isDeleted ? { color: "gray" } : {}}>
													{doc.fileName}
												</DocLink>
												{editable && (
													<DocumentButtons fileId={doc.fileId} isDeleted={doc.isDeleted} category="ClaimForms" />
												)}
											</HStack>
										))}
									</Box>
								)}

								<HStack>
									<SecondaryButton
										colorScheme="blackAlpha"
										size="sm"
										onClick={(e) => {
											e.stopPropagation();
											openClaimForms();
										}}
										isDisabled={!editable}>
										Upload Files
									</SecondaryButton>
									<Text color={isDragActiveClaimForms ? "orange.600" : "gray"}>or drag & drop</Text>
								</HStack>
							</Box>
						</Box>

						{/* PROOF OF FULL-TIME SCHOOL ENROLLMENT SECTION */}
						<Box mb={6}>
							<Text fontWeight="600" fontSize="lg" mb={2}>
								Proof of Full-Time School Enrollment
							</Text>

							{/* Proof of Full-Time School Enrollment Upload Area with Existing Documents */}
							<Box
								p={4}
								borderWidth="1px"
								borderRadius="md"
								borderStyle="dashed"
								borderColor="gray.300"
								bg="gray.50"
								{...getRootPropsProofOfFullTimeSchool()}>
								<input {...getInputPropsProofOfFullTimeSchool()} />

								{/* Existing Proof of Full-Time School Enrollment Documents */}
								{additionalDocuments.length > 0 && (
									<Box mb={4}>
										{additionalDocuments.map((doc) => (
											<HStack key={doc.fileId} alignItems="center" mb={1} width="100%">
												<DocLink
													onClick={() => handleEnhancedDocClick(doc.fileId, doc.fileName)}
													style={doc.isDeleted ? { color: "gray" } : {}}>
													{doc.fileName}
												</DocLink>
												{editable && (
													<DocumentButtons
														fileId={doc.fileId}
														isDeleted={doc.isDeleted}
														category="AdditionalDocuments"
													/>
												)}
											</HStack>
										))}
									</Box>
								)}

								<HStack>
									<SecondaryButton
										colorScheme="blackAlpha"
										size="sm"
										onClick={(e) => {
											e.stopPropagation();
											openProofOfFullTimeSchool();
										}}
										isDisabled={!editable}>
										Upload Files
									</SecondaryButton>
									<Text color={isDragActiveProofOfFullTimeSchool ? "orange.600" : "gray"}>or drag & drop</Text>
								</HStack>
							</Box>
						</Box>

						<HStack justifyContent="flex-end" mt={4}>
							<Button onClick={onClose} colorScheme="orange">
								Done
							</Button>
						</HStack>
					</ModalBody>
				</ModalContent>
			</Modal>
		</>
	);
};

export default DataCardDisplayDocs;
