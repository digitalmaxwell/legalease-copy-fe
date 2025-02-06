import { Box } from "@chakra-ui/react";
import React, { FunctionComponent } from "react";

interface SectionHeaderProps {
	title: string;
	marginBottom?: string | number; // Allows customization of bottom margin
	width?: string | number;
}

const SectionHeader: FunctionComponent<SectionHeaderProps> = ({ title, marginBottom = "10px", width = "800px" }) => {
	return (
		<Box
			width={width}
			height="31px"
			backgroundColor="grays.1000"
			color="white"
			display="flex"
			alignItems="center"
			justifyContent="center"
			borderRadius="6px"
			fontWeight="bold"
			marginBottom={marginBottom}
			textAlign="center"
			lineHeight="31px">
			{title}
		</Box>
	);
};

export default SectionHeader;
