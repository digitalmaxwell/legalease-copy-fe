import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// Components
import NotesAndActivities from "../NotesActivityTile";
import NoteInput from "./AddNotesInput";

// Protos
import { NoteTypeName } from "../../utils/api/protos/messages/claims.message_pb";

// Providers
import { useClaimDetails } from "../../context-providers/claims-details-provider";
import useClaimsToast from "../../hooks/useToast";

const NoteDetails: FunctionComponent = (): ReactElement => {
	const { id } = useParams();

	const { notes, handleFetchNotes, handleCreateNote, handleFetchActivities } = useClaimDetails();
	const [newNote, setNewNote] = useState<string>("");
	const [noteType, setNoteType] = useState<NoteTypeName>(NoteTypeName.NOTE_TYPE_GENERAL);
	const toast = useClaimsToast();

	useEffect(() => {
		handleFetchNotes(Number(id));
	}, [id]); // Add claimId as dependency

	// Handle adding a new note and refetching activities
	const handleAddNote = async () => {
		try {
			await handleCreateNote(Number(id), newNote, noteType).finally(() => handleFetchActivities());
			setNewNote("");
		} catch (e) {
			console.log(e);
			toast("Error", "Unable to create Note", "error");
		}
	};

	return (
		<div style={{ padding: "20px", width: "600px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
			{/* Input Section */}
			<div style={{ marginBottom: "24px" }}>
				{/* Input Section */}
				<NoteInput
					noteType={noteType}
					setNoteType={setNoteType}
					newNote={newNote}
					setNewNote={setNewNote}
					handleAddNote={handleAddNote}
				/>
			</div>

			{/* Notes List */}
			<div>
				<NotesAndActivities data={notes} noDataMessage="No notes available" />
			</div>
		</div>
	);
};

export default NoteDetails;
