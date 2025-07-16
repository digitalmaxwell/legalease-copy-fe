/* eslint-disable @typescript-eslint/no-explicit-any */
import { RpcError } from "grpc-web";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

// Hooks
import useClaimsToast from "../hooks/useToast";

// Protos
import { Case } from "../utils/api/protos/messages/cases.message_pb";
import {
	Activity,
	ActivityType,
	ChecklistType,
	ClaimPerson,
	ClaimsDueDates,
	NoteTypeName
} from "../utils/api/protos/messages/claims.message_pb";

// Types
import { Claim, ClaimService, LegalBenefit, NotesActivitiesDisplay, User } from "../utils/types";

// Utils
import { getCase } from "../utils/api/cases";
import {
	assignAnalyst,
	getActivityList,
	getActivityTypesList,
	getAnalystList,
	getClaim,
	getNotesByClaim,
	createNote,
	postApproveClaim,
	postCancelClaim,
	postDenyClaim,
	postUncancelClaim,
	upsertClaim,
	postQueueClaimForPayment,
	postClosePaidClaim,
	postCloseNotPaidClaim,
	upsertChecklistItem,
	postPendingProviderClaim,
	postPendingVerificationClaim,
	postPendingInternalReviewClaim,
	postInReviewClaim,
	getIsPremiumPaid,
	postUpdateClaimsDueDates,
	getPinnedNotesByClaim,
	pinNote,
	unpinNote
} from "../utils/api/claims";
import {
	convertBffClaimToLocalClaim,
	convertBffLegalBenefitToLocalLegalBenefit,
	dateToInt64UTC
} from "../utils/helpers";
import { getLegalBenefitById } from "../utils/api/benefits";
import {
	getServiceLabelFn,
	handleError,
	updateBenefitsUtil,
	handleFetchCaseUtil,
	handleClaimUpsertUtil
} from "../utils/provider/claims-provider-util";
import { useAuth } from "../hooks/useAuth";
import { ClaimServiceProvidedFor, UserRole } from "../utils/consts";

export type ClaimDetailsContextType = {
	claim: Claim | undefined;
	claimCase: Case | undefined;
	analysts: ClaimPerson[] | undefined;
	activities: Activity[] | undefined;
	notes: NotesActivitiesDisplay[];
	pinnedNotes: NotesActivitiesDisplay[];
	activityTypes: ActivityType[] | undefined;
	isLoading: boolean;
	hasMoreActivities: boolean;
	hasMoreNotes: boolean;
	isPremiumPaid: boolean | undefined;
	handleFetchClaim: (claimId: number) => Promise<void>;
	handleApproveClaim: () => Promise<void>;
	handleDenyClaim: (denyReason: string) => Promise<void>;
	handleInReview: () => Promise<void>;
	handleCancelClaim: (cancelReason: string) => Promise<void>;
	handleUncancelClaim: () => Promise<void>;
	handleQueueClaimForPayment: () => Promise<void>;
	handleClosePaidClaim: () => Promise<void>;
	handleCloseNotPaidClaim: () => Promise<void>;
	handlePendingProvider: () => Promise<void>;
	handlePendingVerification: () => Promise<void>;
	handlePendingInternalReview: () => Promise<void>;
	handleClaimUpsert: (updatedClaim: Claim) => Promise<void>;
	handleFetchActivities: () => Promise<void>;
	handleLoadMoreActivities: () => void;
	handleAssignAnalyst: (analystId: number) => Promise<void>;
	handleUpsertChecklistItem: (
		id: number | undefined,
		label: string,
		checklistType: ChecklistType,
		value: boolean
	) => Promise<void>;
	handleFetchNotes: (claimId: number) => Promise<void>;
	handleFetchPinnedNotes: (claimId: number) => Promise<void>;
	handleCreateNote: (claimId: number, note: string, noteTypeName: NoteTypeName) => Promise<void>;
	handleLoadMoreNotes: () => void;
	handlePinNote: (noteId: number) => Promise<void>;
	handleUnpinNote: (noteId: number) => Promise<void>;
	handleIsPremiumPaid: () => Promise<void>;
	getServiceLabel: (claimService: any) => string;
	handleUpdateClaimDueDate: (newDate: Date) => Promise<void>;
};

interface ClaimDetailsProviderProps {
	children: React.ReactNode;
}

const ClaimDetailsContext = createContext<ClaimDetailsContextType | undefined>(undefined);

export const ClaimDetailsProvider: React.FC<ClaimDetailsProviderProps> = ({ children }) => {
	const [claim, setClaim] = useState<Claim | undefined>();
	const [benefits, setBenefits] = useState<LegalBenefit[]>([]);
	const [claimCase, setCase] = useState<Case | undefined>();
	const [analysts, setAnalysts] = useState<ClaimPerson[] | undefined>();
	const [activities, setActivities] = useState<Activity[]>([]);
	const [notes, setNotes] = useState<NotesActivitiesDisplay[]>([]);
	const [pinnedNotes, setPinnedNotes] = useState<NotesActivitiesDisplay[]>([]);
	const [activityTypes, setActivityTypes] = useState<ActivityType[] | undefined>();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [hasMoreActivities, setHasMoreActivities] = useState<boolean>(true);
	const [currentActivityPage, setCurrentActivityPage] = useState<number>(1);
	const [hasMoreNotes, setHasMoreNotes] = useState<boolean>(true);
	const [currentNotePage, setCurrentNotePage] = useState<number>(1);
	const [isPremiumPaid, setIsPremiumPaid] = useState<boolean | undefined>(undefined);
	const ACTIVITIES_PER_PAGE = 10;
	const NOTES_PER_PAGE = 10;
	const toast = useClaimsToast();
	const { getUser } = useAuth();
	const user = getUser();
	const userRoles = (user?.role?.split(",") as UserRole[]) ?? [];
	const hasAdminAccess =
		userRoles.includes(UserRole.ClaimsAdministrator) ||
		userRoles.includes(UserRole.ClaimsAnalyst) ||
		userRoles.includes(UserRole.ClaimsManager) ||
		userRoles.includes(UserRole.Payments);

	// On mount, fetch initial data (analysts and activity types)
	useEffect(() => {
		if (hasAdminAccess) {
			handleFetchAnalysts();
			handleFetchActivityTypes();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Use shared updateBenefitsUtil to load legal benefits when the claim changes
	useEffect(() => {
		async function updateBenefitsInternal() {
			if (claim && claim.claimId && claim.claimServices.length > 0) {
				const updatedBenefits = await updateBenefitsUtil(claim, benefits, async (legalBenefitId: number) => {
					try {
						const result = await getLegalBenefitById(legalBenefitId);
						const bffBenefit = result.getBenefit();
						if (bffBenefit) {
							return convertBffLegalBenefitToLocalLegalBenefit(bffBenefit);
						}
					} catch (err) {
						console.error(`Error fetching benefit ${legalBenefitId}`, err);
						toast("Error", "Failed to load benefit data", "error");
					}
					return undefined;
				});
				setBenefits(updatedBenefits);
			}
		}
		updateBenefitsInternal();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claim]);

	// Fetch activities with pagination
	const handleFetchActivities = useCallback(
		async (page?: number) => {
			try {
				if (!claim?.claimId) return;

				const currentPage = page || currentActivityPage;
				const result = await getActivityList(claim.claimId, currentPage, ACTIVITIES_PER_PAGE);
				const activityList = result.getActivitiesList();
				const paginationResponse = result.getPaginationResponse();

				if (activityList) {
					// Sort activities by created_at in descending order (newest first)
					const sortedActivities = [...activityList].sort((a, b) => b.getCreatedAt() - a.getCreatedAt());

					// Update activities list
					if (currentPage === 1) {
						setActivities(sortedActivities);
					} else {
						setActivities((prev) => [...prev, ...sortedActivities]);
					}

					// Check if there are more pages
					let hasMore = false;
					if (paginationResponse) {
						const totalItems = paginationResponse.getTotal();
						const totalPages = Math.ceil(totalItems / ACTIVITIES_PER_PAGE);
						hasMore = currentPage < totalPages;
					} else {
						hasMore = sortedActivities.length === ACTIVITIES_PER_PAGE;
					}

					setHasMoreActivities(hasMore);
					if (hasMore) {
						setCurrentActivityPage(currentPage + 1);
					}
				}
			} catch (error) {
				handleError(toast, error as RpcError, "There was a problem fetching activities", "Error fetching activities");
			}
		},
		// eslint-disable-next-line react-hooks/exhaustive-deps
		[claim?.claimId, currentActivityPage]
	);

	// Reset activities when claim changes
	useEffect(() => {
		if (claim?.claimId) {
			const currentClaimId = activities[0]?.getClaimId();
			if (hasAdminAccess && (!activities.length || currentClaimId !== claim.claimId)) {
				setActivities([]);
				setCurrentActivityPage(1);
				setHasMoreActivities(true);
				handleFetchActivities(1);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claim?.claimId, handleFetchActivities]);

	// Shared getServiceLabel using the utility
	const getServiceLabel = (claimService: any): string => {
		if (!claimService?.serviceId) return "";
		return getServiceLabelFn(benefits, claimService);
	};

	const handleFetchClaim = async (claimId: number) => {
		setIsLoading(true);
		try {
			const result = await getClaim(claimId);
			const responseClaim = result.getClaim();
			if (responseClaim) {
				setClaim(convertBffClaimToLocalClaim(responseClaim));
				// Fetch the claim's case if not already
				if (claimCase == null) {
					await handleFetchCase(responseClaim.getCaseId());
				}
			}
		} catch (error) {
			handleError(toast, error as RpcError, "There was a problem processing the Claim", "Error fetching claim");
		} finally {
			setIsLoading(false);
		}
	};

	// Shared handleFetchCase using the utility
	const handleFetchCase = async (caseId: number): Promise<void> => {
		setIsLoading(true);
		try {
			const fetchedCase = await handleFetchCaseUtil(caseId, getCase);
			if (fetchedCase) {
				setCase(fetchedCase);
			} else {
				toast("Error", "Unable to fetch Case associated to this Claim", "error");
			}
		} catch (error) {
			console.error(error);
			toast("Error", (error as RpcError).message, "error");
		} finally {
			setIsLoading(false);
		}
	};

	// Shared handleClaimUpsert using the utility
	const handleClaimUpsert = async (updatedClaim: Claim) => {
		setIsLoading(true);
		try {
			const submittedClaim = await handleClaimUpsertUtil(updatedClaim, upsertClaim);
			if (submittedClaim) {
				setClaim(submittedClaim);
			}
		} catch (error: any) {
			console.error(error);
			toast("Error", error, "error");
		} finally {
			setIsLoading(false);
		}
	};

	// The remainder of the functions (assigning analysts, notes, etc.) remain as in your original provider.
	// For brevity, they are kept as-is below.

	const handleLoadMoreActivities = useCallback(async () => {
		if (!hasMoreActivities) return;
		await handleFetchActivities();
	}, [hasMoreActivities, handleFetchActivities]);

	const handleFetchAnalysts = async () => {
		setIsLoading(true);
		try {
			const result = await getAnalystList();
			const analystList = result.getAnalystsList();
			if (analystList) {
				setAnalysts(analystList.sort((a, b) => (a.getName() < b.getName() ? -1 : 1)));
			}
		} catch (error) {
			handleError(toast, error as RpcError, "There was a problem fetching analysts", "Error fetching analysts");
		} finally {
			setIsLoading(false);
		}
	};

	const handleFetchNotes = async (claimId: any) => {
		try {
			if (!claimId) {
				console.error("No claim ID provided to handleFetchNotes");
				return;
			}
			const response = await getNotesByClaim(claimId, 1, NOTES_PER_PAGE);
			const notesList = response.getNotesList();
			const paginationResponse = response.getPaginationResponse();

			const notesArray = notesList.map((note) => {
				const noteType = note.getNoteType();
				return {
					id: note.getId(),
					claimId: note.getClaimId(),
					userId: note.getUserId(),
					userName: note.getUserName(),
					userRole: note.getUserRole(),
					type: {
						noteType: noteType?.getName(),
						label: noteType?.getLabel(),
						color: noteType?.getColor()
					},
					message: note.getNote(),
					isPinned: note.getIsPinned(),
					createdAt: note.getCreatedAt()
				};
			});

			setNotes(notesArray);

			if (paginationResponse) {
				const totalItems = paginationResponse.getTotal();
				setHasMoreNotes(totalItems > NOTES_PER_PAGE);
				setCurrentNotePage(2);
			} else {
				setHasMoreNotes(notesArray.length === NOTES_PER_PAGE);
				setCurrentNotePage(2);
			}
		} catch (error) {
			handleError(toast, error as RpcError, "Unable to load notes. Please try again later.", "Error fetching notes");
			setNotes([]);
			setHasMoreNotes(false);
		}
	};

	const handleFetchPinnedNotes = async (claimId: any) => {
		try {
			if (!claimId) {
				console.error("No claim ID provided to handleFetchPinnedNotes");
				return;
			}
			const response = await getPinnedNotesByClaim(claimId);
			const notesList = response.getNotesList();

			const notesArray = notesList.map((note) => {
				const noteType = note.getNoteType();
				return {
					id: note.getId(),
					claimId: note.getClaimId(),
					userId: note.getUserId(),
					userName: note.getUserName(),
					userRole: note.getUserRole(),
					type: {
						noteType: noteType?.getName(),
						label: noteType?.getLabel(),
						color: noteType?.getColor()
					},
					message: note.getNote(),
					isPinned: note.getIsPinned(),
					createdAt: note.getCreatedAt()
				};
			});

			setPinnedNotes(notesArray);
		} catch (error) {
			handleError(
				toast,
				error as RpcError,
				"Unable to load pinned notes. Please try again later.",
				"Error fetching pinned notes"
			);
			setPinnedNotes([]);
		}
	};

	const handleCreateNote = async (claimId: any, note: string, noteTypeName: NoteTypeName) => {
		try {
			const response = await createNote(claimId, note, noteTypeName);
			const newNote = response.getNote();
			if (newNote) {
				const newNoteDisplay = {
					id: newNote.getId(),
					claimId: newNote.getClaimId(),
					userId: newNote.getUserId(),
					userName: newNote.getUserName(),
					userRole: newNote.getUserRole(),
					type: {
						noteType: newNote.getNoteType()?.getName(),
						label: newNote.getNoteType()?.getLabel(),
						color: newNote.getNoteType()?.getColor()
					},
					message: newNote.getNote(),
					createdAt: newNote.getCreatedAt()
				};

				setNotes([newNoteDisplay, ...notes]);
			}
		} catch (error) {
			console.error("Error creating note:", error);
		}
	};

	const handleFetchActivityTypes = async () => {
		try {
			const result = await getActivityTypesList();
			const activityTypesList = result.getActivityTypesList();
			if (activityTypesList) {
				setActivityTypes(activityTypesList);
			}
		} catch (error) {
			handleError(
				toast,
				error as RpcError,
				"There was a problem fetching activity types",
				"Error fetching activity types"
			);
		}
	};

	const handleApproveClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			const currentUser: User | undefined = getUser();
			if (claim && claim.claimId && currentUser) {
				const isMissingRecipientAge: boolean = claim.claimServices.some((svc: ClaimService) => {
					return svc.serviceProvidedFor === ClaimServiceProvidedFor.DependentChild && !svc.recipientAge;
				});
				if (!claim.checklistComplete) {
					const errorMessage = "Checklist is not complete.";
					console.error(errorMessage);
					toast("Error", errorMessage, "error");
					throw new Error(errorMessage);
				} else if (isMissingRecipientAge) {
					const errorMessage: string = "Missing Recipient Age.";
					console.error(errorMessage);
					toast("Error", errorMessage, "error");
					throw new Error(errorMessage);
				} else {
					await postApproveClaim(claim.claimId);
					await handleFetchClaim(claim.claimId);
					await handleFetchActivities();
					toast("Success", "Successfully Approved Claim", "success");
				}
			} else {
				console.error("Attempting to Approve a Claim that doesn't exist!");
				toast("Error", "Unable to Approve Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Approving the Claim\n", err);
			toast("Error", "There was a problem approving the Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleDenyClaim = async (denyReason: string): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postDenyClaim(claim.claimId, denyReason);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Denied Claim", "success");
			} else {
				console.error("Attempting to Deny a Claim that doesn't exist!");
				toast("Error", "Unable to Deny Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Denying the Claim\n", err);
			toast("Error", "There was a problem Denying the Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleInReview = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postInReviewClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully changed status to In Review", "success");
			} else {
				console.error("Attempting to change status to In Review for a Claim that doesn't exist!");
				toast("Error", "Unable to change status to In Review, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem changing status to In Review\n", err);
			toast("Error", "There was a problem changing status to In Review", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCancelClaim = async (cancelReason: string): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postCancelClaim(claim.claimId, cancelReason);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Cancelled Claim", "success");
			} else {
				console.error("Attempting to Cancel a Claim that doesn't exist!");
				toast("Error", "Unable to Cancel Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Cancelling the Claim\n", err);
			toast("Error", "There was a problem Cancelling the Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleUncancelClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postUncancelClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Uncancelled Claim", "success");
			} else {
				console.error("Attempting to Uncancel a Claim that doesn't exist!");
				toast("Error", "Unable to Uncancel Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Uncanceling the Claim\n", err);
			toast("Error", "There was a problem Uncanceling the Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleQueueClaimForPayment = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postQueueClaimForPayment(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Queued Claim For Payment", "success");
			} else {
				console.error("Attempting to Queue For Payment a Claim that doesn't exist!");
				toast("Error", "Unable to Queue Claim For Payment, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Queueing the Claim For Payment\n", err);
			toast("Error", "There was a problem Queueing the Claim For Payment", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleClosePaidClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postClosePaidClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Closed Paid Claim", "success");
			} else {
				console.error("Attempting to Close Paid Claim that doesn't exist!");
				toast("Error", "Unable to Close Paid Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Closing Paid Claim\n", err);
			toast("Error", "There was a problem Closing Paid Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCloseNotPaidClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postCloseNotPaidClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully Closed Not-Paid Claim", "success");
			} else {
				console.error("Attempting to Close Not-Paid Claim that doesn't exist!");
				toast("Error", "Unable to Close Not-Paid Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem Closing Not-Paid Claim\n", err);
			toast("Error", "There was a problem Closing Not-Paid Claim", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handlePendingProvider = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postPendingProviderClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully changed status to Pending Provider", "success");
			} else {
				console.error("Attempting to change status to Pending Provider for a Claim that doesn't exist!");
				toast("Error", "Unable to change status to Pending Provider, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem changing status to Pending Provider\n", err);
			toast("Error", "There was a problem changing status to Pending Provider", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handlePendingVerification = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postPendingVerificationClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully changed status to Pending Verification", "success");
			} else {
				console.error("Attempting to change status to Pending Verification for a Claim that doesn't exist!");
				toast("Error", "Unable to change status to Pending Verification, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem changing status to Pending Verification\n", err);
			toast("Error", "There was a problem changing status to Pending Verification", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handlePendingInternalReview = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				await postPendingInternalReviewClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
				await handleFetchActivities();
				toast("Success", "Successfully changed status to Pending Internal Review", "success");
			} else {
				console.error("Attempting to change status to Pending Internal Review for a Claim that doesn't exist!");
				toast("Error", "Unable to change status to Pending Internal Review, please contact Support", "error");
			}
		} catch (err) {
			console.error("There was a problem changing status to Pending Internal Review\n", err);
			toast("Error", "There was a problem changing status to Pending Internal Review", "error");
		} finally {
			setIsLoading(false);
		}
	};

	const handleUpsertChecklistItem = async (
		id: number | undefined,
		label: string,
		checklistType: ChecklistType,
		value: boolean
	) => {
		try {
			if (claim && claim.claimId) {
				await upsertChecklistItem(claim.claimId, id, label, checklistType, value);
				await handleFetchClaim(claim.claimId);
			}
		} catch (error) {
			handleError(toast, error as RpcError, "Failed to update claim checklist", "Error updating claim checklist");
		}
	};

	const handleAssignAnalyst = async (analystId: number) => {
		try {
			if (claim && claim.claimId) {
				const response = await assignAnalyst(claim.claimId, analystId);
				const assignedAnalyst = response.getAssignedAnalyst();
				toast("Success", "Successfully assigned analyst " + assignedAnalyst?.getName(), "success");
				await handleFetchClaim(claim.claimId);
			}
		} catch (error) {
			handleError(toast, error as RpcError, "Failed to assign analyst", "Error assigning analyst");
		}
	};

	const handleLoadMoreNotes = useCallback(async () => {
		if (!hasMoreNotes || !claim?.claimId) return;

		try {
			const response = await getNotesByClaim(claim.claimId, currentNotePage, NOTES_PER_PAGE);
			const notesList = response.getNotesList();
			const paginationResponse = response.getPaginationResponse();

			const notesArray = notesList.map((note) => {
				const noteType = note.getNoteType();
				return {
					id: note.getId(),
					claimId: note.getClaimId(),
					userId: note.getUserId(),
					userName: note.getUserName(),
					userRole: note.getUserRole(),
					type: {
						noteType: noteType?.getName(),
						label: noteType?.getLabel(),
						color: noteType?.getColor()
					},
					message: note.getNote(),
					isPinned: note.getIsPinned(),
					createdAt: note.getCreatedAt()
				};
			});

			if (notesArray.length > 0) {
				setNotes((prev) => [...prev, ...notesArray]);
			}

			if (paginationResponse) {
				const totalItems = paginationResponse.getTotal();
				const totalPages = Math.ceil(totalItems / NOTES_PER_PAGE);
				setHasMoreNotes(currentNotePage < totalPages);
				setCurrentNotePage((prev) => prev + 1);
			} else {
				setHasMoreNotes(notesArray.length === NOTES_PER_PAGE);
				if (notesArray.length === NOTES_PER_PAGE) {
					setCurrentNotePage((prev) => prev + 1);
				}
			}
		} catch (error) {
			console.error("Error loading more notes:", error);
			setHasMoreNotes(false);
		}
	}, [hasMoreNotes, claim?.claimId, currentNotePage]);

	const handlePinNote = async (noteId: number) => {
		try {
			// Update note pin
			await pinNote(noteId);
			toast("Success", "Successfully pinned note", "success");
			// If successful, find the note locally (this might actually fail)
			const updatedNote = notes.find((item) => item.id === noteId);
			// Try to update main list of notes
			setNotes(
				notes.map((note) => {
					if (note.id === noteId) {
						return { ...note, isPinned: true };
					} else {
						return note;
					}
				})
			);
			// Inject into the pinned notes list (if note was not found, removing pin should still work)
			if (updatedNote) {
				setPinnedNotes(pinnedNotes.concat({ ...updatedNote, isPinned: true }));
			}
			return;
		} catch (error) {
			handleError(toast, error as RpcError, "Failed to pin note", "Error pinning note");
		}
	};

	const handleUnpinNote = async (noteId: number) => {
		try {
			// Update note pin
			await unpinNote(noteId);
			toast("Success", "Successfully unpinned note", "success");
			// Try to update main list of notes
			setNotes(
				notes.map((note) => {
					if (note.id === noteId) {
						return { ...note, isPinned: false };
					} else {
						return note;
					}
				})
			);
			// Remove from the pinned notes list (if note was not found, removing pin should still work)
			setPinnedNotes(pinnedNotes.filter((note) => note.id !== noteId));
			return;
		} catch (error) {
			handleError(toast, error as RpcError, "Failed to unpin note", "Error unpinning note");
		}
	};

	const handleIsPremiumPaid = async (): Promise<void> => {
		try {
			if (claim && claim.claimId) {
				const response = await getIsPremiumPaid(claim.claimId);
				setIsPremiumPaid(response.getIsPremiumPaid());
			}
		} catch (err) {
			handleError(
				toast,
				err as RpcError,
				"Unable to determine if Premium is Paid",
				"Unable to determine if Premium is Paid"
			);
		}
	};

	const handleUpdateClaimDueDate = async (newDate: Date): Promise<void> => {
		setIsLoading(true);
		try {
			if (claim && claim.claimId) {
				const postRequest: Array<ClaimsDueDates> = [];
				const singleUpdate: ClaimsDueDates = new ClaimsDueDates();
				singleUpdate.setClaimId(claim.claimId);
				singleUpdate.setDueDate(dateToInt64UTC(newDate));
				postRequest.push(singleUpdate);
				await postUpdateClaimsDueDates(postRequest).then(() => {
					toast("Success", "Successfully updated Due Date", "success");
					if (claim && claim.claimId) handleFetchClaim(claim.claimId);
				});
			}
		} catch (err) {
			handleError(toast, err as RpcError, "Unable to update Due Date", "Unable to update Due Date");
		}
	};

	useEffect(() => {
		if (hasAdminAccess && claim?.claimId) {
			setNotes([]);
			setCurrentNotePage(1);
			setHasMoreNotes(true);
			handleFetchNotes(claim.claimId);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claim?.claimId]);

	return (
		<ClaimDetailsContext.Provider
			value={{
				claim,
				claimCase,
				analysts,
				activities,
				notes,
				pinnedNotes,
				activityTypes,
				isLoading,
				hasMoreActivities,
				hasMoreNotes,
				isPremiumPaid,
				handleFetchClaim,
				handleApproveClaim,
				handleDenyClaim,
				handleInReview,
				handleCancelClaim,
				handleUncancelClaim,
				handleQueueClaimForPayment,
				handleClosePaidClaim,
				handleCloseNotPaidClaim,
				handlePendingProvider,
				handlePendingVerification,
				handlePendingInternalReview,
				handleClaimUpsert,
				handleFetchActivities,
				handleLoadMoreActivities,
				handleAssignAnalyst,
				handleUpsertChecklistItem,
				handleFetchNotes,
				handleFetchPinnedNotes,
				handleCreateNote,
				handleLoadMoreNotes,
				handlePinNote,
				handleUnpinNote,
				getServiceLabel,
				handleIsPremiumPaid,
				handleUpdateClaimDueDate
			}}>
			{children}
		</ClaimDetailsContext.Provider>
	);
};

export const useClaimDetails = () => {
	const context = useContext(ClaimDetailsContext);
	if (!context) throw new Error("useClaimDetails must be used within a ClaimProvider");
	return context;
};
