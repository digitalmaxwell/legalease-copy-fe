import { Box, Button, Flex, Spinner, Text } from "@chakra-ui/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, generatePath, useNavigate } from "react-router-dom";
import { RouterPathMapping } from "../../Router";

// Layout
import LayoutWrapper from "../../shared/layout";

// API
import { getAttorneyCases } from "../../utils/api/cases";
import { Case } from "../../utils/api/protos/messages/cases.message_pb";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";
import { UserRole } from "../../utils/consts";

// Utils
import { IParams } from "../../shared/DataTable/hooks/useSearchParams";
import { convertUnixTimestampToLocalDate } from "../../utils/helpers";
import { DataTableColumn, KVP, PaginatedApiResponse, PaginationResponse, SortDirection } from "../../utils/types";

// Components
import DataTable from "../../shared/DataTable/DataTable";

/**
 * Page that displays cases for an attorney with sorting, filtering and pagination
 */
const AttorneyCasesPage: React.FC = () => {
	// State
	const [cases, setCases] = useState<Case[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(true); // Start with true to show loading initially
	const [error, setError] = useState<string | null>(null);
	const [dataFetched, setDataFetched] = useState<boolean>(false); // Track if we've tried to fetch data
	const fetchingRef = useRef<boolean>(false);
	const [cacheKey, setCacheKey] = useState<string>("");

	// Hooks
	const { getUser } = useAuth();
	const user = getUser();
	const toast = useClaimsToast();
	const navigate = useNavigate();

	// Default parameters for the DataTable
	const defaultCasesParams: Partial<IParams> = {
		sortDirection: SortDirection.Desc,
		sortField: "intake_date",
		page: 1,
		limit: 10,
		searchField: "",
		searchString: "",
		model: {}
	};

	// Helper function to format cases for the DataTable
	const formatCasesForTable = (casesList: Case[]): PaginatedApiResponse => {
		if (!casesList || !Array.isArray(casesList)) {
			return {
				data: [],
				meta: {
					total: 0,
					perPage: 10,
					current_page: 1,
					last_page: 1,
					first_page: 1
				}
			};
		}

		// Convert cases to the format expected by the DataTable
		const formattedData = casesList.map((caseItem, index) => {
			// Ensure we have a unique ID for each row - convert to string for consistency
			let idValue = caseItem.getCaseid();
			// If no ID from case, use index + 1
			if (!idValue && idValue !== 0) {
				idValue = index + 1;
			}
			// Convert to string for KVP consistency
			const id = String(idValue);

			// Get intake date if available, format as string
			let intakeDate = "N/A";
			if (caseItem.getIntakedate()) {
				try {
					intakeDate = convertUnixTimestampToLocalDate(caseItem.getIntakedate()).toLocaleDateString();
				} catch (err) {
					console.error(`[Cases] Error converting intake date for case ${id}:`, err);
				}
			}

			// Get referral accepted date if available, format as string
			let acceptedDate = "N/A";
			if (typeof caseItem.getReferralaccepteddate === "function") {
				try {
					const rawDate = caseItem.getReferralaccepteddate();
					if (rawDate && rawDate > 0) {
						acceptedDate = convertUnixTimestampToLocalDate(rawDate).toLocaleDateString();
					}
				} catch (err) {
					console.error(`[Cases] Error converting referral accepted date for case ${id}:`, err);
				}
			}

			// Format client name
			const firstName = caseItem.getClientnamefirst() || "";
			const lastName = caseItem.getClientnamelast() || "";
			const clientName = `${firstName} ${lastName}`.trim() || "N/A";

			// Format other data
			const clientEmail = caseItem.getClientemailaddress() || "N/A";
			const groupId = caseItem.getClientgroupid() || "N/A";
			const lampCaseId = caseItem.getLampcaseid ? caseItem.getLampcaseid() || "N/A" : "N/A";

			// Return formatted row that matches KVP type (string keys with string or number values)
			const formattedRow = {
				id: id,
				lamp_case_id: lampCaseId,
				client_name: clientName,
				client_email: clientEmail,
				group_id: groupId,
				intake_date: intakeDate,
				// area_of_law field is not currently in the data model
				// area_of_law: "", // Will need to be populated from backend when available
				state: caseItem.getProviderstate() || "",
				accepted_date: acceptedDate
			};

			return formattedRow;
		});

		// Create pagination metadata for the DataTable
		const paginationMeta: PaginationResponse = {
			total: casesList.length,
			perPage: 10,
			current_page: 1,
			last_page: Math.ceil(casesList.length / 10) || 1,
			first_page: 1
		};

		return {
			data: formattedData,
			meta: paginationMeta
		};
	};

	// Helper function to get attorney external ID from context or JWT token
	const getAttorneyExternalId = useCallback((): number | null => {
		// If we don't have a user, we can't get an ID
		if (!user) {
			return null;
		}

		// First check if external_id exists on the user object
		if (user.externalId) {
			const externalId = typeof user.externalId === "string" ? parseInt(user.externalId) : user.externalId;
			return externalId;
		}

		return null;
	}, [user]);

	// Refetch function for the DataTable
	const refetch = useCallback((newCacheKey: string) => {
		setCacheKey(newCacheKey);
	}, []);

	// Define fetch function outside useEffect for clarity
	const fetchCases = useCallback(async () => {
		// Safety check - don't fetch if already fetching
		if (fetchingRef.current) {
			return;
		}

		// Track that we're fetching
		fetchingRef.current = true;
		setIsLoading(true);
		setError(null);

		// Set a safety timeout to prevent infinite spinner
		const safetyTimeout = setTimeout(() => {
			if (isLoading) {
				setIsLoading(false);
				fetchingRef.current = false;
			}
		}, 10000); // 10 second safety

		try {
			// Get attorney external ID
			const attorneyId = getAttorneyExternalId();

			if (attorneyId === null) {
				setError("Could not determine your attorney ID. Please contact support.");
				setIsLoading(false);
				fetchingRef.current = false;
				clearTimeout(safetyTimeout);
				return;
			}

			const fetchedCases = await getAttorneyCases(attorneyId);

			// Set data fetched state
			setDataFetched(true);
			setIsLoading(false);
			setCases(fetchedCases);

			if (fetchedCases.length === 0) {
				toast("No Cases Found", `No cases were found for attorney ID: ${attorneyId}`, "info");
			}
		} catch (err: unknown) {
			// Handle errors safely with type checking
			const errorMessage = err instanceof Error ? err.message : "Unknown error";
			setError(errorMessage || "Failed to load cases");
			setDataFetched(true); // Mark as attempted
			toast("Error", "Failed to load cases: " + (errorMessage || "Unknown error"), "error");
		} finally {
			setIsLoading(false);
			fetchingRef.current = false;
			clearTimeout(safetyTimeout);
		}
	}, [getAttorneyExternalId, toast, isLoading]);

	useEffect(() => {
		// Don't fetch if we have no user or wrong role
		if (!user) {
			setIsLoading(false);
			return;
		}

		if (user.role !== UserRole.Provider) {
			setError("You do not have permission to view this page");
			setIsLoading(false);
			toast("Access Denied", "Only attorneys can view their cases", "error");
			return;
		}

		// Only fetch if we haven't already tried
		if (!dataFetched && !fetchingRef.current) {
			fetchCases();
		} else {
			// If we've already fetched data or are in the process, make sure loading state is correct
			if (!fetchingRef.current) {
				setIsLoading(false);
			}
		}

		// Cleanup function
		return () => {};
	}, [user, toast, dataFetched, fetchCases]);

	// Add the handleViewCase function here to access navigate and toast
	const handleViewCase = (caseId: string | number) => {
		const numericCaseId = typeof caseId === "string" ? parseInt(caseId, 10) : caseId;
		// Navigate to the case details page
		navigate(`/cases/${numericCaseId}`);
		toast("Case Navigation", `Navigating to case ${numericCaseId} details`, "info");
	};

	// Default columns for the DataTable, defined after handleViewCase
	const defaultColumns: Array<DataTableColumn> = [
		{
			header: "PASS Case ID",
			id: "id",
			filterable: false,
			width: "10ch",
			minWidth: "10ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "LAMP Case ID",
			id: "lamp_case_id",
			filterable: false,
			width: "10ch",
			minWidth: "10ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Member",
			id: "client_name",
			filterable: false,
			width: "20ch",
			minWidth: "20ch",
			truncate: true,
			isHidden: false,
			isSortable: false
		},
		{
			header: "Group",
			id: "group_id",
			filterable: false,
			width: "15ch",
			minWidth: "15ch",
			truncate: true,
			isHidden: false,
			isSortable: false
		},
		/* Area of Law column is commented out as it's not in the data model yet
		{
			header: "Area of Law",
			id: "area_of_law", 
			filterable: false,
			width: "18ch",
			minWidth: "18ch",
			truncate: true,
			isHidden: false,
			isSortable: false
		},
		*/
		{
			header: "State",
			id: "state",
			filterable: false,
			width: "8ch",
			minWidth: "8ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Submitted",
			id: "intake_date",
			filterable: false,
			width: "15ch",
			minWidth: "15ch",
			isHidden: false,
			isSortable: true,
			isDate: false
		},
		{
			header: "Accepted",
			id: "accepted_date",
			filterable: false,
			width: "15ch",
			minWidth: "15ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "", // Empty header text
			id: "actions",
			filterable: false,
			width: "12ch",
			minWidth: "12ch",
			maxWidth: "12ch",
			isHidden: false,
			isSortable: false,
			allData: true, // Pass all row data to valueMap
			valueMap: (row: KVP) => {
				// Check if row exists first
				if (!row) return <></>;

				// Get the ID, which should always be a string based on formatCasesForTable
				const caseId = row.id;

				// Don't render button if we don't have a valid caseId
				if (caseId === undefined || caseId === null) return <></>;

				return (
					<Button
						as={Link}
						to={generatePath(RouterPathMapping.Attorney_CaseDetail, { caseId: caseId.toString() })}
						marginRight={4}
						size="sm"
						minWidth="74px"
						colorScheme="orange"
						padding={2}>
						View
					</Button>
				);
			}
		}
	];

	// Render the content based on the current state
	const renderContent = () => {
		// Show loading spinner while loading
		if (isLoading) {
			return (
				<Flex justify="center" align="center" p={8}>
					<Spinner size="xl" color="orange.500" thickness="4px" />
				</Flex>
			);
		}

		// Show error state
		if (error) {
			return (
				<Box textAlign="center" p={6} bg="transparent" borderRadius="md">
					<Text color="red.500" fontSize="lg">
						{error}
					</Text>
				</Box>
			);
		}

		// Show empty state - only after loading has completed and we've tried to fetch data
		if (dataFetched && cases.length === 0) {
			const attorneyId = getAttorneyExternalId();
			return (
				<Box p={6} bg="transparent" borderRadius="md">
					<Text fontSize="lg">No cases found for your account.</Text>
					<Text fontSize="md" mt={2} color="gray.600">
						This may be because no cases have been assigned to your attorney ID.
					</Text>
					<Text fontSize="sm" mt={2} color="gray.500">
						User ID: {user?.id}, Role: {user?.role}
						{user?.email && `, Email: ${user.email}`}
						{attorneyId !== null && `, Attorney ID used: ${attorneyId}`}
					</Text>
				</Box>
			);
		}

		// Format cases for the DataTable
		const formattedCasesData = formatCasesForTable(cases);

		// Make sure we have valid data before renderingse the DataTable
		if (!formattedCasesData || !formattedCasesData.data || formattedCasesData.data.length === 0) {
			return (
				<Box p={6} bg="transparent" borderRadius="md">
					<Text fontSize="lg">No cases found for your account.</Text>
					<Text fontSize="md" mt={2} color="gray.600">
						Data is available but could not be formatted properly for display.
					</Text>
				</Box>
			);
		}

		// Show cases with DataTable
		return (
			<DataTable
				columns={defaultColumns}
				data={formattedCasesData}
				defaultParams={defaultCasesParams}
				refetchTrigger={refetch}
				shouldUpdateUrl={false}
				existingParams={new URLSearchParams(window.location.search)}
				shouldShowTableContainer={true}
				shouldShowActionsMenu={false}
				shouldShowFilterToggle={false}
				shouldShowSelection={false}
			/>
		);
	};

	// Main render
	return (
		<LayoutWrapper>
			<Box m="10">{renderContent()}</Box>
		</LayoutWrapper>
	);
};

export default AttorneyCasesPage;
