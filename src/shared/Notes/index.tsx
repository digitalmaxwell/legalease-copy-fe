// getNotesByClaim

import React, { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { getNotesByClaim } from "../../utils/api/claims";
import NotesAndActivities from "../NotesActivityTile";
import { useNavigate, useParams } from "react-router-dom";

// Providers
import { useClaimDetails } from "../../context-providers/claims-details-provider";
import NoteInput from "./AddNotesInput";

const NoteDetails: FunctionComponent = (): ReactElement => {
	const { id } = useParams();

	const { isLoading, notes, handleFetchNotes } = useClaimDetails();
	const [newNote, setNewNote] = useState<string>("");
	const [noteType, setNoteType] = useState<string>("General");

	useEffect(() => {
		handleFetchNotes(id);
	}, [id]); // Add claimId as dependency

	// Handle adding a new note
	const handleAddNote = () => {
		//TODO IMPLEMENT
	};

	// Format timestamp to readable date
	const formatTimestamp = (timestamp: number) => {
		const date = new Date(timestamp * 1000);
		return date.toLocaleString();
	};

	return (
		<div style={{ padding: "20px", width: "600px", margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
			{/* Input Section */}
			<div style={{ marginBottom: "24px" }}>
				{/* Input Section */}
				{/* <NoteInput
					noteType={noteType}
					setNoteType={setNoteType}
					newNote={newNote}
					setNewNote={setNewNote}
					handleAddNote={handleAddNote}
				/> */}
			</div>

			{/* Notes List */}
			<div>
				<NotesAndActivities data={notes} noDataMessage="No notes available" />
			</div>
		</div>
	);
};

export default NoteDetails;
