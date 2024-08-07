import { FunctionComponent, ReactElement, useCallback, useState } from "react";
import { ClaimDocument, ClaimService } from "../../../utils/types";
import { Box, HStack, IconButton, Radio, RadioGroup, Stack, VStack } from "@chakra-ui/react";
import { useDropzone } from "react-dropzone";
import { ClaimServiceProvidedFor, emptyFunc } from "../../../utils/consts";
import DataCard from "../../../shared/DataCard/DataCard";
import { MdDelete } from "react-icons/md";
import useClaimsToast from "../../../hooks/useToast";

interface AssociateDocsProps {
	services: Array<ClaimService>;

	handleDocAssociation: (serviceId: number, bytes: Uint8Array, newFile: File) => void;
}

const dummySvcList: Array<ClaimService> = [
	{
		claimId: 1,
		legalBenefit: {
			benefitTitle: "Some Cool Benefit",
			matterBillingCode: "987M"
		},
		serviceProvidedFor: ClaimServiceProvidedFor.DependentChild,
		serviceId: 111,
		documents: [
			{
				file: {
					fileId: "123",
					fileName: "dummy1.pdf"
				}
			}
		]
	},
	{
		claimId: 1,
		legalBenefit: {
			benefitTitle: "Some other Cool Benefit",
			matterBillingCode: "107M"
		},
		serviceProvidedFor: ClaimServiceProvidedFor.ElderParent,
		serviceId: 222,
		documents: [
			{
				file: {
					fileId: "456",
					fileName: "dummy1.pdf"
				}
			},
			{
				file: {
					fileId: "4564",
					fileName: "dummy2.pdf"
				}
			}
		]
	},
	{
		claimId: 1,
		legalBenefit: {
			benefitTitle: "Benefitzz",
			matterBillingCode: "190M"
		},
		serviceProvidedFor: ClaimServiceProvidedFor.Spouse,
		serviceId: 333,
		documents: [
			{
				file: {
					fileId: "123",
					fileName: "dummy1.pdf"
				}
			}
		]
	}
];

const AssociateDocs: FunctionComponent<AssociateDocsProps> = (props: AssociateDocsProps): ReactElement => {
	const { services, handleDocAssociation } = props;
	const [workingCopy, setWorkingCopy] = useState<Array<ClaimService>>(dummySvcList);
	const [currentSvc, setCurrentSvc] = useState<number>(workingCopy[0].serviceId || 0);
	const toast = useClaimsToast();
	const onDrop = useCallback((acceptedFiles: Array<File>) => {
		// We are using single select so the array should only ever have one result
		if (acceptedFiles.length === 1) {
			const result = acceptedFiles[0];
			const reader = new FileReader();
			reader.onload = (event) => {
				const buffer = reader.result;
				if (buffer) {
					const newbuffer = buffer as ArrayBuffer;
					const bytes = new Uint8Array(newbuffer);
					console.log(bytes);

					handleDocAssociation(currentSvc, bytes, result);
				} else {
					toast("Error", "An error was encountered when trying to read the file", "error");
				}
			};

			reader.readAsArrayBuffer(result);
		} else {
			toast("Error", "An error was encountered when parsing upload files", "error");
		}
	}, []);
	const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple: false });

	const handleRadioClick = (event: string) => {
		console.log(event);
	};

	// const handleRemoveDocument = (documentId: string) => {
	// 	console.log(documentId);
	// };

	const renderDocuments = (documents: Array<ClaimDocument>): ReactElement => {
		return (
			<HStack width="100%">
				<Box key={`document-wrapper`} maxWidth="100%" width="100%">
					<ul style={{ paddingLeft: "15%" }}>
						{documents.map((doc: ClaimDocument) => (
							<Box key={`document-${doc.file.fileId}`} maxWidth="100%" width="100%" display="flex">
								<Box maxWidth="90%" width="100%">
									<li>{doc.file.fileName}</li>
								</Box>
								<Box maxWidth="10%" width="100%">
									{/* <IconButton
										aria-label="Remove Document"
										onClick={() => handleRemoveDocument(doc.file.fileId)}
										icon={<MdDelete />}
									/> */}
								</Box>
							</Box>
						))}
					</ul>
				</Box>
			</HStack>
		);
	};

	const renderServices = (): ReactElement => {
		return (
			<>
				{workingCopy.map((svc: ClaimService) => (
					<Box key={`service-${svc.serviceId}`}>
						<HStack width="100%">
							<Box maxWidth="100%" width="100%">
								<Radio value={svc.serviceId?.toString()}>
									{svc.legalBenefit.benefitTitle} - {svc.serviceProvidedFor}
								</Radio>
							</Box>
						</HStack>
						{svc.documents.length > 0 && renderDocuments(svc.documents)}
					</Box>
				))}
			</>
		);
	};

	return (
		<>
			<HStack direction="row" width="100%" height="80vh" alignItems="baseline">
				<VStack maxW="40%" width="100%" alignItems="flex-start">
					<Stack direction="column" width="100%">
						<DataCard
							editHandler={(isEnabled: boolean) => {}}
							header="Added Services"
							isEditMode={false}
							isFormValid={() => true}
							onEditConfirm={() => emptyFunc()}
							isEditable={false}>
							{(areContentsEditable: boolean) => (
								<HStack width="100%">
									<RadioGroup onChange={(event) => handleRadioClick(event)} value={currentSvc.toString()} width="100%">
										{renderServices()}
									</RadioGroup>
								</HStack>
							)}
						</DataCard>
					</Stack>
				</VStack>
				<VStack maxW="60%" width="100%" height="100%">
					<Box
						{...getRootProps()}
						backgroundColor="antiquewhite"
						width="100%"
						paddingLeft="5%"
						paddingRight="5%"
						height="100%"
						borderColor="black"
						borderWidth="1px"
						borderRadius="5%"
						display="flex"
						justifyContent="center">
						<input {...getInputProps()} />
						{isDragActive ? (
							<p>Drop the files here ...</p>
						) : (
							<p>Drag 'n' drop some files here, or click to select files</p>
						)}
					</Box>
				</VStack>
			</HStack>
		</>
	);
};

export default AssociateDocs;
