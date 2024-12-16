import React, { FunctionComponent } from "react";

interface NoteInputProps {
	noteType: string;
	setNoteType: (value: string) => void;
	newNote: string;
	setNewNote: (value: string) => void;
	handleAddNote: () => void;
}

const NoteInput: FunctionComponent<NoteInputProps> = ({
	noteType,
	setNoteType,
	newNote,
	setNewNote,
	handleAddNote
}) => {
	return (
		<div style={{ marginBottom: "24px" }}>
			{/* Dropdown and Post Button */}
			<div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
				<select
					value={noteType}
					onChange={(e) => setNoteType(e.target.value)}
					style={{
						width: "120px",
						padding: "8px",
						border: "1px solid #ccc",
						borderRadius: "4px"
					}}>
					<option value="General">General</option>
					<option value="CaseReview">Case Review</option>
					<option value="FollowUp">Follow Up</option>
					<option value="Other">Other</option>
				</select>
				<button
					onClick={handleAddNote}
					style={{
						backgroundColor: "#ff6600",
						color: "#fff",
						border: "none",
						padding: "8px 16px",
						cursor: "pointer",
						borderRadius: "4px"
					}}>
					Post
				</button>
			</div>

			{/* Input Field */}
			<textarea
				value={newNote}
				onChange={(e) => setNewNote(e.target.value)}
				placeholder="Add a note..."
				style={{
					width: "100%",
					height: "48px",
					padding: "8px",
					border: "1px solid #ccc",
					borderRadius: "4px"
				}}
			/>
		</div>
	);
};

export default NoteInput;
