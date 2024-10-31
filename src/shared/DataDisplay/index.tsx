import { Box, Flex, Text, Link } from "@chakra-ui/react";

interface DataItem {
	title: string;
	isurl?: boolean;
	url?: string;
	value: string;
}

const DataCardDisplay = ({ isStatement = false, data }: { isStatement: boolean; data: DataItem[] }) => {
	return (
		<Box width="85%" bg="#F5F5F5" borderRadius="5px" p="10px">
			<Flex wrap="wrap" justify="space-between">
				{data.map((item: DataItem, index: number) => (
					<Flex key={index} align="center" width="calc(50% - 10px)" mb="4px">
						<Text color="#404040" fontSize="16px" fontWeight="600" mr="8px" lineHeight="1.5">
							{item.title}:
						</Text>
						{item.isurl ? (
							<Link href={item.url} isExternal color="#404040" fontSize="16px" fontWeight="400" lineHeight="1.5">
								{item.value}
							</Link>
						) : (
							<Text color="#404040" fontSize="16px" fontWeight="400" lineHeight="1.5">
								{item.value}
							</Text>
						)}
					</Flex>
				))}
			</Flex>
		</Box>
	);
};

export default DataCardDisplay;
