import { FunctionComponent, ReactElement, useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { Box, Spinner } from "@chakra-ui/react";
import InfiniteScroll from "react-infinite-scroll-component";

// Components
import NotesTile from "../NotesTile";
import NoteInput from "./AddNotesInput";

// Protos
import { NoteTypeName } from "../../utils/api/protos/messages/claims.message_pb";

// Providers
import { useClaimDetails } from "../../context-providers/claims-details-provider";
import useClaimsToast from "../../hooks/useToast";

const NoteDetails: FunctionComponent = (): ReactElement => {
	const { id } = useParams();
	const {
		notes,
		pinnedNotes,
		handleCreateNote,
		handleFetchPinnedNotes,
		handleFetchActivities,
		hasMoreNotes,
		handleLoadMoreNotes,
		handlePinNote,
		handleUnpinNote
	} = useClaimDetails();
	const [newNote, setNewNote] = useState<string>("");
	const [noteType, setNoteType] = useState<NoteTypeName>(NoteTypeName.NOTE_TYPE_GENERAL);
	const [isLoading, setIsLoading] = useState(false);
	const toast = useClaimsToast();

	useEffect(() => {
		handleFetchPinnedNotes(Number(id));
	}, []);

	// Handle adding a new note and refetching activities
	const handleAddNote = async () => {
		if (!newNote.trim()) {
			toast("Error", "Note cannot be empty", "error");
			return;
		}
		try {
			await handleCreateNote(Number(id), newNote, noteType);
			await handleFetchActivities();
			setNewNote("");
			toast("Success", "Note added successfully", "success");
		} catch (e) {
			console.error(e);
			toast("Error", "Unable to create note", "error");
		}
	};

	return (
		<div style={{ margin: "0 auto", fontFamily: "Arial, sans-serif" }}>
			{/* Input Section */}
			<div style={{ marginBottom: "24px" }}>
				<NoteInput
					noteType={noteType}
					setNoteType={setNoteType}
					newNote={newNote}
					setNewNote={setNewNote}
					handleAddNote={handleAddNote}
				/>
			</div>

			{pinnedNotes?.length > 0 && (
				<NotesTile
					isPinned={true}
					data={pinnedNotes}
					noDataMessage=""
					handlePinNote={handlePinNote}
					handleUnpinNote={handleUnpinNote}
				/>
			)}

			{/* Notes List */}
			{isLoading ? (
				<Box display="flex" justifyContent="center" py={2}>
					<Spinner size="sm" color="orange.500" />
				</Box>
			) : (
				<InfiniteScroll
					dataLength={notes.length}
					next={handleLoadMoreNotes}
					hasMore={hasMoreNotes}
					loader={
						<Box display="flex" justifyContent="center" py={2}>
							<Spinner size="sm" color="orange.500" />
						</Box>
					}
					scrollableTarget="pageBody">
					<NotesTile
						isPinned={false}
						data={notes}
						noDataMessage="No notes available"
						handlePinNote={handlePinNote}
						handleUnpinNote={handleUnpinNote}
					/>
				</InfiniteScroll>
			)}
		</div>
	);
};

export default NoteDetails;
