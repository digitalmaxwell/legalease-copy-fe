import { Box, Text, Link, Grid, GridItem } from "@chakra-ui/react";
import { FileIdentifier } from "../../utils/types";
import { handleDocClick } from "../../utils/helpers";
import useClaimsToast from "../../hooks/useToast";
import { DocLink } from "../../pages/claims/NewClaim.styles";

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
						{invoices.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)}>{doc.fileName}</DocLink>
						))}
					</GridItem>
				)}

				{/* Supporting Documents Section */}
				{supportingDocuments.length > 0 && (
					<GridItem>
						<Text fontWeight="600" color="#404040" fontSize="16px" mb="8px">
							Supporting Documents
						</Text>
						{supportingDocuments.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)}>{doc.fileName}</DocLink>
						))}
					</GridItem>
				)}

				{/* Additional Documents Section */}
				{additionalDocuments.length > 0 && (
					<GridItem colSpan={2}>
						<Text fontWeight="600" color="#404040" fontSize="16px" mb="8px">
							Proof of Full-Time School Enrollment
						</Text>
						{additionalDocuments.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)}>{doc.fileName}</DocLink>
						))}
					</GridItem>
				)}
			</Grid>
		</Box>
	);
};

export default DataCardDisplayDocs;
