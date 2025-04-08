import { Box, Text, BoxProps } from "@chakra-ui/react";
import ClaimHyperlink from "../DetailElement/Elements/ClaimHyperlink";
import { FunctionComponent, ReactElement } from "react";

export interface DataItem {
	title: string;
	isurl?: boolean;
	url?: string;
	value: string;
	childElements?: ReactElement;
}

interface DataCardDisplayProps {
	data: DataItem[];
	leftSideRows?: number;
	rightSideRows?: number;
	style?: BoxProps;
}

const DataCardDisplay: FunctionComponent<DataCardDisplayProps> = (props: DataCardDisplayProps): ReactElement => {
	const { data, leftSideRows = 4, rightSideRows = 2, style = {} } = props;
	return (
		<Box bg="offWhite" borderRadius="5px" px={4} py={2} {...style}>
			<Box display="grid" gridTemplateColumns="1fr 1fr" gap="16px">
				{/* Left Column */}
				<Box>
					{data.slice(0, leftSideRows).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text color="gray.800" fontSize="16px" fontWeight="600" lineHeight="1.5">
								{item.title}:
							</Text>
							{item.isurl && item.url ? (
								<ClaimHyperlink linkHref={item.url} linkText={item.value} />
							) : (
								<Text color="gray.800" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
									{item.value} {item.childElements}
								</Text>
							)}
						</Box>
					))}
				</Box>

				{/* Right Column */}
				<Box>
					{data.slice(leftSideRows, data.length).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text
								textAlign="left"
								color="gray.800"
								fontSize="16px"
								fontWeight="600"
								lineHeight="1.5"
								minWidth="120px">
								{item.title}:
							</Text>
							<Text color="gray.800" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
								{item.value} {item.childElements}
							</Text>
						</Box>
					))}
				</Box>
			</Box>
		</Box>
	);
};

export default DataCardDisplay;
