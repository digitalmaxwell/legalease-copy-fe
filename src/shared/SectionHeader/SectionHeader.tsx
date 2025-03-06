import { Box } from "@chakra-ui/react";
import React, { FunctionComponent, ReactElement } from "react";

interface SectionHeaderProps {
	title: string;
	marginBottom?: string | number; // Allows customization of bottom margin
	width?: string | number;
}

const SectionHeader: FunctionComponent<SectionHeaderProps> = (props: SectionHeaderProps): ReactElement => {
	const { title, marginBottom = "10px", width = "800px" } = props;
	return (
		<Box
			width={width}
			height="31px"
			backgroundColor="gray.500"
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
