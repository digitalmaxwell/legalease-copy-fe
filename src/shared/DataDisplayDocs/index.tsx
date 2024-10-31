import { Box, Flex, Text, Link, Grid, GridItem } from "@chakra-ui/react";
import { ClaimDocument, FileIdentifier } from "../../utils/types";
import { handleDocClick } from "../../utils/helpers";
import useClaimsToast from "../../hooks/useToast";

interface DataCardDisplayDocsProps {
	invoices: FileIdentifier[];
	supportingDocuments: FileIdentifier[];
	additionalDocuments: FileIdentifier[];
}

const DataCardDisplayDocs = ({ invoices, supportingDocuments, additionalDocuments }: DataCardDisplayDocsProps) => {
	const toast = useClaimsToast();
	return (
		<Box width="85%" bg="#F5F5F5" borderRadius="5px" p="20px">
			<Grid templateColumns="repeat(2, 1fr)" gap="20px">
				{/* Invoices Section */}
				{invoices.length > 0 && (
					<GridItem>
						<Text fontWeight="600" color="#404040" fontSize="16px" mb="8px">
							Invoices
						</Text>
						{invoices.map((doc, index) => (
							<Text
								textDecoration={"underline"}
								fontSize={"14px"}
								lineHeight={"17px"}
								color={"#C05621"}
								onClick={() => handleDocClick(doc.fileId, toast)}>
								{doc.fileName}
							</Text>
						))}
					</GridItem>
				)}

				{/* Supporting Documents Section */}
				{supportingDocuments.length > 0 && (
					<GridItem>
						<Text fontWeight="600" color="#404040" fontSize="16px" mb="8px">
							Supporting Documents
						</Text>
						{supportingDocuments.map((doc, index) => (
							<Text
								textDecoration={"underline"}
								fontSize={"14px"}
								lineHeight={"17px"}
								color={"#C05621"}
								onClick={() => handleDocClick(doc.fileId, toast)}>
								{doc.fileName}
							</Text>
						))}
					</GridItem>
				)}

				{/* Additional Documents Section */}
				{additionalDocuments.length > 0 && (
					<GridItem colSpan={2}>
						<Text fontWeight="600" color="#404040" fontSize="16px" mb="8px">
							Proof of Full-Time School Enrollment
						</Text>
						{additionalDocuments.map((doc, index) => (
							<Link
								onClick={() => handleDocClick(doc.fileId, toast)}
								key={index}
								href={doc.fileId}
								isExternal
								color="#C05621"
								fontFamily="Inter"
								fontSize="16px"
								fontStyle="normal"
								fontWeight="500"
								lineHeight="normal"
								textDecoration="underline"
								mb="4px"
								display="block">
								{doc.fileName}
							</Link>
						))}
					</GridItem>
				)}
			</Grid>
		</Box>
	);
};

export default DataCardDisplayDocs;
