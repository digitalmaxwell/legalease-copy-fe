import { Box, Text, Link, BoxProps } from "@chakra-ui/react";
import ClaimHyperlink from "../DetailElement/Elements/ClaimHyperlink";

interface DataItem {
	title: string;
	isurl?: boolean;
	url?: string;
	value: string;
}

interface DataCardDisplayProps {
	isStatement: boolean;
	data: DataItem[];
	style?: BoxProps;
}

const DataCardDisplay = ({ isStatement = false, data, style = {} }: DataCardDisplayProps) => {
	return (
		<Box bg="offWhite" borderRadius="5px" px={4} py={2} {...style}>
			<Box display="grid" gridTemplateColumns="1fr 1fr" gap="16px">
				{/* Left Column (Attorney, Member, PASS Case and LMAP Case]) */}
				<Box>
					{data.slice(0, 4).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text color="gray.800" fontSize="16px" fontWeight="600" lineHeight="1.5">
								{item.title}:
							</Text>
							{item.isurl && item.url ? (
								<ClaimHyperlink linkHref={item.url} linkText={item.value} />
							) : (
								<Text color="gray.800" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
									{item.value}
								</Text>
							)}
						</Box>
					))}
				</Box>

				{/* Right Column (Dates) */}
				<Box>
					{data.slice(4, 6).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text color="gray.800" fontSize="16px" fontWeight="600" lineHeight="1.5" minWidth="120px">
								{item.title}:
							</Text>
							<Text color="gray.800" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
								{item.value}
							</Text>
						</Box>
					))}
				</Box>
			</Box>
		</Box>
	);
};

export default DataCardDisplay;
