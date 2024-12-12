import { Box, HStack, Heading, Text, VStack } from "@chakra-ui/react";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Utils
import { convertUnixTimestampToLocalDate } from "../../../utils/helpers";

export default function ActivityPane() {
	const { activities, handleFetchActivities } = useClaimDetails();
	return (
		<VStack
			height="100%"
			width="400px"
			bg="white"
			gap="0"
			display={"flex"}
			boxShadow="2px 5px 7px 3px rgb(0 0 0 / 5%)"
			zIndex="1">
			<Box width="100%" py="5px" backgroundColor="#818181">
				<Heading width="100%" size="sm" color="white" textAlign="center">
					Activity
				</Heading>
			</Box>
			<Box overflowY="auto" pb="4" pt="2" px="2" mb="10px">
				{activities &&
					activities.map((activity, index) => (
						<>
							<Box
								padding="6px 8px"
								key={index}
								borderRadius="5px"
								mt={1}
								mb={4}
								backgroundColor="#F5F5F5"
								whiteSpace="pre-line">
								<HStack alignItems="flex-start">
									<Box flex="1">
										<Text fontSize="12px">{activity.getUserName() ?? "Claim System"} &nbsp;</Text>
										<Text fontSize="12px" mb="1">
											{convertUnixTimestampToLocalDate(activity.getCreatedAt()).toLocaleString()}
										</Text>
									</Box>
									<Text
										fontSize="xs"
										px="4px"
										py="1px"
										mt="2px"
										backgroundColor={activity.getActivityType()?.getColor() ?? "lightgray"}
										borderRadius="4px"
										textTransform="none">
										{activity.getActivityType()?.getLabel()}
									</Text>
								</HStack>
								<Text opacity="100%" fontStyle="italic">
									{activity.getActivityMessage()}
								</Text>
							</Box>
						</>
					))}
			</Box>
		</VStack>
	);
}
