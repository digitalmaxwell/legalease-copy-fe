/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
	Modal,
	ModalOverlay,
	ModalContent,
	ModalHeader,
	ModalBody,
	ModalFooter,
	Button,
	Box,
	Text,
	VStack
} from "@chakra-ui/react";

function formatFieldName(field: string): string {
	return field
		.replace(/\._\d+/g, "") // Remove array index markers like _0, _1
		.replace(/_/g, " ") // Replace underscores with spaces
		.replace(/\./g, " ") // Replace dots with spaces
		.replace(/\b\w/g, (char) => char.toUpperCase()); // Capitalize first letter of each word
}

function simplifyDiff(diff: any, path = ""): any[] {
	if (!diff || typeof diff !== "object") return [];

	return Object.entries(diff).flatMap(([key, value]) => {
		if (key === "_t") return []; // Ignore metadata

		const fullPath = path ? `${path}.${key}` : key;
		const formattedField = formatFieldName(fullPath);

		// Handle modified values
		if (Array.isArray(value) && value.length === 2) {
			return [{ type: "modified", field: formattedField, oldValue: value[0], newValue: value[1] }];
		}

		// Handle removed values
		if (Array.isArray(value) && value.length === 3 && value[2] === 0) {
			if (typeof value[0] === "object" && value[0].file?.file_name) {
				// If removed item is a file, show only the file name
				return [{ type: "removed", field: formattedField, oldValue: `File: ${value[0].file.file_name}` }];
			}
			return [{ type: "removed", field: formattedField, oldValue: value[0] }];
		}

		if (typeof value === "object") {
			return simplifyDiff(value, fullPath);
		}

		return [];
	});
}

const DiffModal = ({ isOpen, onClose, diff }: { isOpen: boolean; onClose: () => void; diff: any }) => {
	// If the diff is a string, display it as a note
	if (typeof diff === "string") {
		return (
			<Modal isOpen={isOpen} onClose={onClose} size="md">
				<ModalOverlay />
				<ModalContent>
					<ModalHeader>Note Added</ModalHeader>
					<ModalBody>
						<Box bg="yellow.100" p="4" borderRadius="md">
							<Text fontSize="md" fontStyle="italic">
								"{diff}"
							</Text>
						</Box>
					</ModalBody>
					<ModalFooter>
						<Button onClick={onClose}>Close</Button>
					</ModalFooter>
				</ModalContent>
			</Modal>
		);
	}

	// If the diff is an object, process it normally
	const formattedDiff = simplifyDiff(diff);
	return (
		<Modal isOpen={isOpen} onClose={onClose} size="xl">
			<ModalOverlay />
			<ModalContent>
				<ModalHeader>Changes Detected</ModalHeader>
				<ModalBody>
					<Box maxHeight="400px" overflowY="auto" bg="gray.100" p="4" borderRadius="md">
						{formattedDiff.length > 0 ? (
							<VStack align="start" spacing={3}>
								{formattedDiff.map((change, index) => (
									<Box key={index} p={2} borderRadius="md" bg={change.type === "removed" ? "red.100" : "green.100"}>
										<Text fontWeight="bold">{change.field}</Text>
										{change.type === "modified" && (
											<>
												<Text color="red.500">Old: {JSON.stringify(change.oldValue)}</Text>
												<Text color="green.500">New: {JSON.stringify(change.newValue)}</Text>
											</>
										)}
										{change.type === "removed" && (
											<Text color="red.500">Removed: {JSON.stringify(change.oldValue)}</Text>
										)}
									</Box>
								))}
							</VStack>
						) : (
							<Text>No changes detected.</Text>
						)}
					</Box>
				</ModalBody>
				<ModalFooter>
					<Button onClick={onClose}>Close</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default DiffModal;
