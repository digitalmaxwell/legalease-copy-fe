import { Box, Flex, Text, Divider, VStack, Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";
import { ClaimServiceBillingHourly, DisplayCardStatementProps } from "../../utils/types";

const DataCardDisplayStatement = ({ data }: DisplayCardStatementProps) => {
	return (
		<Box width="85%" bg="#F5F5F5" borderRadius="5px" flexShrink="0">
			<Flex direction="column" gap="8px">
				{/* Main Itemized Table Section */}
				<Table variant="unstyled" size="sm">
					<Thead>
						<Tr>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Service
							</Th>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Recipient
							</Th>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Provider Type
							</Th>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Hours
							</Th>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Network Rate
							</Th>
							<Th color="#404040" fontSize="16px" fontWeight="600" textTransform="none">
								Standard Rate
							</Th>
						</Tr>
					</Thead>
					<Tbody>
						{data.billingItems.map((item, index) => (
							<Tr key={index}>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.service}
								</Td>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.recipient}
								</Td>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.providerType}
								</Td>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.hours}
								</Td>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.networkRate}
								</Td>
								<Td color="#404040" fontSize="16px" fontWeight="400">
									{item.standardRate}
								</Td>
							</Tr>
						))}
					</Tbody>
				</Table>

				{/* Divider Line */}
				<Divider width="95%" borderWidth="2px" borderColor="#CDCDCD" height="0px" flexShrink="0" mx="auto" my="8px" />

				{/* Summary Section with Two Columns */}
				<Flex justify="space-between">
					{/* Left Column */}
					<VStack align="flex-start" spacing="4px" width="50%" marginRight="56px" marginLeft="20px">
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Other Non-Covered Charges:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.otherNonCoveredFees}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Non-Covered Services/Hours Shown on Invoice:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.otherNonCoveredHours}
							</Text>
						</Flex>
					</VStack>

					{/* Right Column */}
					<VStack align="flex-start" spacing="4px" width="50%" paddingRight="20px">
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Total Hours:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.totalHours}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Total Network Cost:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.totalNetworkCost}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Total Standard Cost:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.totalStandardCost}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Claim + Non-Covered Items:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.claimAndNonCoveredItems}
							</Text>
						</Flex>
						<Flex justify="space-between" width="100%">
							<Text fontWeight="600" color="#404040" fontSize="16px">
								Market Value:
							</Text>
							<Text fontWeight="400" color="#404040" fontSize="16px">
								{data.summary.marketValue}
							</Text>
						</Flex>
					</VStack>
				</Flex>
			</Flex>
		</Box>
	);
};

export default DataCardDisplayStatement;
