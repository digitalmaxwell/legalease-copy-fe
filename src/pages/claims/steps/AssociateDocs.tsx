import { FunctionComponent, ReactElement, useCallback } from "react";
import { SecondaryButton } from "../../../shared/Button/index.styles";
import { ClaimDocument, Claim } from "../../../utils/types";
import { Box, HStack, IconButton, Stack, Text, Tooltip } from "@chakra-ui/react";
import { useDropzone } from "react-dropzone";
import { ClaimServiceProvidedFor } from "../../../utils/consts";
import { documentCategoryTypeToLocal } from "../../../utils/helpers";
import { TiDelete } from "react-icons/ti";
import useClaimsToast from "../../../hooks/useToast";
import { DocumentCategory } from "../../../utils/api/protos/messages/claims.message_pb";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import { cloneDeep } from "lodash";
import { MdInfoOutline } from "react-icons/md";
import { downloadDoc } from "../../../utils/api/files";

interface AssociateDocsProps {
	/**
	 * Copy of master Claims data object
	 */
	claimsData: Claim;

	/**
	 * Delegate to handle logic when User clicks the "Next" button or when
	 * Claims data need to be persisted
	 * @param updatedClaim Working copy of Claims data
	 * @returns void
	 */
	handleClaimUpdate: (updatedClaim: Claim) => void;

	handleDocAssociation: (bytes: Uint8Array, newFile: File, category: DocumentCategory) => void;

	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
}

const AssociateDocs: FunctionComponent<AssociateDocsProps> = (props: AssociateDocsProps): ReactElement => {
	const { claimsData, handleDocAssociation, handleClaimUpdate, handleStepPrevious } = props;
	const showProofOfSchool = claimsData.claimServices.find(
		(s) => s.serviceProvidedFor === ClaimServiceProvidedFor.DependentChild
	);
	const toast = useClaimsToast();

	const useOnDrop = (category: DocumentCategory) => {
		return useCallback((acceptedFiles: Array<File>) => {
			// We are using single select so the array should only ever have one result
			if (acceptedFiles.length === 1) {
				const result = acceptedFiles[0];
				const reader = new FileReader();
				reader.onload = (event) => {
					const buffer = reader.result;
					if (buffer) {
						const newbuffer = buffer as ArrayBuffer;
						const bytes = new Uint8Array(newbuffer);
						// console.log(bytes);

						handleDocAssociation(bytes, result, category);
						console.log("after handleDocAssociation");
					} else {
						toast("Error", "An error was encountered when trying to read the file", "error");
					}
				};

				reader.readAsArrayBuffer(result);
			} else {
				toast("Error", "An error was encountered when parsing upload files", "error");
			}
		}, []);
	};

	const {
		getRootProps: getRootPropsInvoices,
		getInputProps: getInputPropsInvoices,
		isDragActive: isDragActiveInvoices,
		open: openInvoices
	} = useDropzone({
		onDrop: useOnDrop(DocumentCategory.INVOICES),
		multiple: false,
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
		multiple: false,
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
		multiple: false,
		noClick: true,
		noKeyboard: true
	});

	// const handleRemoveDocument = (documentId: string) => {
	// 	console.log(documentId);
	// };

	const handleNextClick = (): void => {
		const workingCopyClone: Claim = cloneDeep(claimsData);
		handleClaimUpdate(workingCopyClone);
	};

	const isNextDisabled = (): boolean => {
		let checkCategories = [DocumentCategory.INVOICES, DocumentCategory.SUPPORTING_DOCUMENTS];
		if (showProofOfSchool) {
			checkCategories.push(DocumentCategory.PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT);
		}
		const categoriesFilled = checkCategories.map((category) => {
			return claimsData.documents.find((doc) => doc.category === documentCategoryTypeToLocal(category));
		});
		return categoriesFilled.length !== checkCategories.length;
	};

	const handleDocClick = async (file_id: string) => {
		try {
			const doc = await downloadDoc(file_id);
			const file = doc.getFile();
			if (file) {
				const mimeType = file.getMimeType();
				const data = file.getContent();
				const blob = new Blob([data], { type: mimeType });
				const fileURL = window.URL.createObjectURL(blob);
				let tab = window.open();
				if (tab) {
					tab.location.href = fileURL;
				}
			} else {
				console.error("Attempted to open an uploaded file but no file was found");
				toast("Error", "Unable to upload file, please try again later", "error");
			}
		} catch (e) {
			console.error(e);
			toast("Error", "Unable to upload file, please try again later", "error");
		}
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
											<Text
												textDecoration={"underline"}
												fontSize={"14px"}
												lineHeight={"17px"}
												color={"#C05621"}
												onClick={() => handleDocClick(doc.file.fileId)}>
												{doc.file.fileName}
												<IconButton
													aria-label="Remove Document"
													// onClick={() => handleRemoveDocument(doc.file.fileId)}
													icon={<TiDelete />}
												/>
											</Text>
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
			<Stack padding={6} rowGap={10}>
				<div>
					<Text as="span" fontSize="16" fontWeight={"700"} lineHeight={10}>
						Invoices *
					</Text>
					<Box
						{...getRootPropsInvoices()}
						backgroundColor="#f5f5f5"
						color="#b4b4b4"
						padding="16px"
						borderColor="#b4b4b4"
						borderWidth="1px"
						borderRadius="5px"
						borderStyle="dashed"
						display="flex">
						<Stack rowGap={4}>
							{renderDocuments(claimsData.documents, DocumentCategory.INVOICES)}
							<input {...getInputPropsInvoices()} />
							<HStack>
								<SecondaryButton size={"xs"} onClick={openInvoices}>
									Upload Files
								</SecondaryButton>
								<p color={isDragActiveInvoices ? "red" : "#696969"}>or drag & drop</p>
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
						backgroundColor="#f5f5f5"
						color="#b4b4b4"
						padding="16px"
						borderColor="#b4b4b4"
						borderWidth="1px"
						borderRadius="5px"
						borderStyle="dashed"
						display="flex">
						<Stack>
							{renderDocuments(claimsData.documents, DocumentCategory.SUPPORTING_DOCUMENTS)}
							<input {...getInputPropsSupportingDocuments()} />
							<HStack>
								<SecondaryButton size={"xs"} onClick={openSupportingDocuments}>
									Upload Files
								</SecondaryButton>
								<p color={isDragActiveSupportingDocuments ? "red" : "#696969"}>or drag & drop</p>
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
							backgroundColor="#f5f5f5"
							color="#b4b4b4"
							padding="16px"
							borderColor="#b4b4b4"
							borderWidth="1px"
							borderRadius="5px"
							borderStyle="dashed"
							display="flex">
							<Stack>
								{renderDocuments(claimsData.documents, DocumentCategory.PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT)}
								<input {...getInputPropsProofOfFullTimeSchool()} />
								<HStack>
									<SecondaryButton size={"xs"} onClick={openProofOfFullTimeSchool}>
										Upload Files
									</SecondaryButton>
									<p color={isDragActiveProofOfFullTimeSchool ? "red" : "#696969"}>or drag & drop</p>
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
