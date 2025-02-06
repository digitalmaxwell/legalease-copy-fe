import React, { FunctionComponent } from "react";
import { Box, Flex, Text } from "@chakra-ui/react";
import { NotesActivitiesDisplay } from "../../utils/types";

// Types for reusable component pro

interface NotesAndActivitiesProps {
	data: NotesActivitiesDisplay[]; // Array of notes or activities
	noDataMessage: string; // Message to display when no data is available
}

const NotesAndActivities: FunctionComponent<NotesAndActivitiesProps> = ({ data, noDataMessage }) => {
	// Utility function to format timestamp
	const formatTimestamp = (timestamp: number): string => {
		const date = new Date(timestamp * 1000); // Assuming timestamp is in seconds
		return date.toLocaleString();
	};

	return (
		<Box overflowY="auto" pb="4" pt="2" px="2" mb="10px" width="100%">
			{/* Loop through data and render each item */}
			{data && data.length > 0 ? (
				data.map((item, index) => (
					<Box key={item.id || index} padding="10px" borderRadius="5px" mt={2} mb={4} backgroundColor="offWhite">
						{/* Header: Username and Time */}
						<Flex justifyContent="space-between" alignItems="flex-start" mb="8px">
							<Box>
								<Text fontSize="14px" fontStyle="italic" textAlign="left">
									{item.userName ?? "System"}, {formatTimestamp(item.createdAt)}
								</Text>
							</Box>
							{item.type && (
								<Text
									fontSize="12px"
									px="6px"
									py="2px"
									backgroundColor={item.type.color}
									borderRadius="4px"
									textAlign="center">
									{item.type.label}
								</Text>
							)}
						</Flex>

						{/* Message */}
						{item.message && (
							<Text fontSize="1rem" textAlign="left" whiteSpace="pre-line">
								{item.message}
							</Text>
						)}
					</Box>
				))
			) : (
				<Text fontSize="0.9rem" textAlign="center" mt="3">
					{noDataMessage}
				</Text>
			)}
		</Box>
	);
};

export default NotesAndActivities;
