import { Box, Flex, Text, Divider, VStack, Table, Thead, Tbody, Tr, Th, Td, BoxProps } from "@chakra-ui/react";
import { DisplayCardStatementProps } from "../../utils/types";

interface DataCardDisplayStatementProps {
	data?: DisplayCardStatementProps;
	style?: BoxProps;
}

const DataCardDisplayStatement = ({
	data,
	style = {} // Default styles here
}: DataCardDisplayStatementProps) => {
	const isFlat = data?.data?.billingItems?.[0]?.hours === "N/A";
	return (
		<Box bg="offWhite" borderRadius="5px" flexShrink="0" {...style}>
			<Flex direction="column" gap="8px" py={2}>
				{/* Main Itemized Table Section */}
				<Table variant="unstyled" size="sm">
					<Thead>
						<Tr>
							<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
								Service
							</Th>
							<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
								Recipient
							</Th>
							{!isFlat && (
								<>
									<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
										Provider Type
									</Th>
									<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
										Hours
									</Th>
								</>
							)}
							<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
								Network Rate
							</Th>
							<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
								Standard Rate
							</Th>
							{!isFlat && (
								<Th color="gray.800" fontSize="16px" fontWeight="600" textTransform="none">
									Total
								</Th>
							)}
						</Tr>
					</Thead>
					<Tbody>
						{data &&
							data.data.billingItems.map((item, index) => (
								<Tr key={index}>
									<Td color="gray.800" fontSize="16px" fontWeight="400">
										{item.service}
									</Td>
									<Td color="gray.800" fontSize="16px" fontWeight="400">
										{item.recipient}
									</Td>
									{!isFlat && (
										<>
											<Td color="gray.800" fontSize="16px" fontWeight="400">
												{item.providerType}
											</Td>
											<Td color="gray.800" fontSize="16px" fontWeight="400">
												{item.hours}
											</Td>
										</>
									)}
									<Td color="gray.800" fontSize="16px" fontWeight="400">
										${item.networkRate}
									</Td>
									<Td color="gray.800" fontSize="16px" fontWeight="400">
										${item.standardRate}
									</Td>
									{!isFlat && (
										<Td color="gray.800" fontSize="16px" fontWeight="400">
											${item.totalAmount}
										</Td>
									)}
								</Tr>
							))}
					</Tbody>
				</Table>

				{/* Divider Line */}
				<Divider width="auto" borderWidth="1px" borderColor="gray.300" height="0px" flexShrink="0" mx={4} my="0" />

				{/* Summary Section with Two Columns */}
				<Flex justify="space-between">
					{/* Left Column */}
					<VStack align="flex-start" spacing="4px" width="50%" marginRight="56px" marginLeft="20px">
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Other Non-Covered Charges:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.otherNonCoveredFees}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Non-Covered Services/Hours Shown on Invoice:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.otherNonCoveredHours}
							</Text>
						</Flex>
					</VStack>

					{/* Right Column */}
					<VStack align="flex-start" spacing="4px" width="50%" paddingRight="20px">
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Total Hours:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								{data?.data.summary.totalHours}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Total Network Cost:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.totalNetworkCost}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Total Standard Cost:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.totalStandardCost}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Claim + Non-Covered Items:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.claimAndNonCoveredItems}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="gray.800" fontSize="16px">
								Market Value:
							</Text>
							<Text fontWeight="400" color="gray.800" fontSize="16px">
								${data?.data.summary.marketValue}
							</Text>
						</Flex>
					</VStack>
				</Flex>
			</Flex>
		</Box>
	);
};

export default DataCardDisplayStatement;
