import { Box, Text, Link, BoxProps } from "@chakra-ui/react";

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
		<Box bg="#F5F5F5" borderRadius="5px" px={4} py={2} {...style}>
			<Box display="grid" gridTemplateColumns="1fr 1fr" gap="16px">
				{/* Left Column (Attorney and Member/Case) */}
				<Box>
					{data.slice(0, 2).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text color="#404040" fontSize="16px" fontWeight="600" lineHeight="1.5">
								{item.title}:
							</Text>
							{item.isurl ? (
								<Link
									href={item.url}
									isExternal
									color="#404040"
									fontSize="16px"
									fontWeight="400"
									lineHeight="1.5"
									ml="4px">
									{item.value}
								</Link>
							) : (
								<Text color="#404040" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
									{item.value}
								</Text>
							)}
						</Box>
					))}
				</Box>

				{/* Right Column (Dates) */}
				<Box>
					{data.slice(2, 4).map((item: DataItem, index: number) => (
						<Box key={index} mb="4px" display="flex">
							<Text color="#404040" fontSize="16px" fontWeight="600" lineHeight="1.5" minWidth="120px">
								{item.title}:
							</Text>
							<Text color="#404040" fontSize="16px" fontWeight="400" lineHeight="1.5" ml="4px">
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
