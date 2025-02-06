import { Box, Text, Link, Grid, GridItem, BoxProps } from "@chakra-ui/react";
import { FileIdentifier } from "../../utils/types";
import { handleDocClick } from "../../utils/helpers";
import useClaimsToast from "../../hooks/useToast";
import { DocLink } from "../../pages/claims/NewClaim.styles";

interface DataCardDisplayDocsProps {
	invoices: FileIdentifier[];
	supportingDocuments: FileIdentifier[];
	additionalDocuments: FileIdentifier[];
	style?: BoxProps; // New style prop for custom styling
}

const DataCardDisplayDocs = ({
	invoices,
	supportingDocuments,
	additionalDocuments,
	style = { alignItems: "center" } // Default styles here
}: DataCardDisplayDocsProps) => {
	const toast = useClaimsToast();
	return (
		<Box bg="offWhite" borderRadius="5px" px={4} py={2} {...style}>
			{" "}
			{/* Apply custom style here */}
			<Grid templateColumns="repeat(2, 1fr)" gap="20px">
				{/* Invoices Section */}
				{invoices.length > 0 && (
					<GridItem>
						<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px">
							Invoices
						</Text>
						{invoices.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)} key={doc.fileId}>
								{doc.fileName}
							</DocLink>
						))}
					</GridItem>
				)}

				{/* Supporting Documents Section */}
				{supportingDocuments.length > 0 && (
					<GridItem>
						<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px">
							Supporting Documents
						</Text>
						{supportingDocuments.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)} key={doc.fileId}>
								{doc.fileName}
							</DocLink>
						))}
					</GridItem>
				)}

				{/* Additional Documents Section */}
				{additionalDocuments.length > 0 && (
					<GridItem colSpan={2}>
						<Text fontWeight="600" color="gray.800" fontSize="16px" mb="8px">
							Additional Documents
						</Text>
						{additionalDocuments.map((doc) => (
							<DocLink onClick={() => handleDocClick(doc.fileId, toast)} key={doc.fileId}>
								{doc.fileName}
							</DocLink>
						))}
					</GridItem>
				)}
			</Grid>
		</Box>
	);
};

export default DataCardDisplayDocs;
