import { Box, Button, Select, Textarea } from "@chakra-ui/react";
import { FunctionComponent, useState } from "react";
import { NoteTypeName } from "../../../utils/api/protos/messages/claims.message_pb";

interface NoteInputProps {
	noteType: NoteTypeName;
	setNoteType: (value: NoteTypeName) => void;
	newNote: string;
	setNewNote: (value: string) => void;
	handleAddNote: () => Promise<void>;
}

const NoteInput: FunctionComponent<NoteInputProps> = ({
	noteType,
	setNoteType,
	newNote,
	setNewNote,
	handleAddNote
}) => {
	const [isLoading, setIsLoading] = useState(false);

	return (
		<Box marginBottom="24px">
			{/* Dropdown and Post Button */}
			<Box display="flex" justifyContent="space-between" marginBottom="8px">
				<Select
					value={noteType}
					size="sm"
					width="170px"
					border="1px solid"
					borderColor="white"
					borderRadius="4px"
					onChange={(e) => setNoteType(Number(e.target.value) as NoteTypeName)} // Cast string to NoteTypeName
				>
					<option value={NoteTypeName.NOTE_TYPE_GENERAL}>General</option>
					<option value={NoteTypeName.NOTE_TYPE_CASE_REVIEW}>Case Review</option>
					<option value={NoteTypeName.NOTE_TYPE_FOLLOW_UP}>Follow Up</option>
					<option value={NoteTypeName.NOTE_TYPE_OTHER}>Other</option>
				</Select>
				<Button
					size="sm"
					onClick={() => {
						setIsLoading(true);
						handleAddNote().finally(() => setIsLoading(false));
					}}
					isDisabled={newNote == null || newNote === ""}
					isLoading={isLoading}
					colorScheme="orange">
					Post
				</Button>
			</Box>

			{/* Input Field */}
			<Textarea
				value={newNote}
				onChange={(e) => setNewNote(e.target.value)}
				placeholder="Add a note..."
				width="100%"
				height="48px"
				padding="8px"
				border="1px solid"
				borderColor="white"
				borderRadius="4px"
			/>
		</Box>
	);
};

export default NoteInput;
