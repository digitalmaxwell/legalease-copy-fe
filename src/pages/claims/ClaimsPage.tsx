import { Box, Button, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { RpcError } from "grpc-web";
import { isEmpty } from "lodash";
import { FunctionComponent, ReactElement, useState } from "react";
import { Link, generatePath, useNavigate, useSearchParams } from "react-router-dom";

// Components
import LinkableTableCell from "../../shared/DataTable/shared/LinkableTableCell";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../shared/layout";
import ClaimsIndexTable from "./index/ClaimsIndexTable";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useIndex from "../../hooks/useIndex";
import useClaimsToast from "../../hooks/useToast";
import { getCacheKeyObject, IParams } from "../../shared/DataTable/hooks/useSearchParams";

// Utils
import { RouterPathMapping } from "../../Router";
import { getClaimsList } from "../../utils/api/claims";
import { ClaimStatus, UserRole, dummyPaginatedApiResponse } from "../../utils/consts";
import { convertUnixTimestampToLocalDate, getClaimStatusFromBffStatus } from "../../utils/helpers";
import {
	CustomColumnFilterType,
	DataTableColumn,
	KVP,
	PaginatedApiResponse,
	PaginationResponse,
	SortDirection
} from "../../utils/types";

// Protos
import {
	Claim as ApiClaim,
	ClaimPerson,
	ClaimsListResponse,
	ClaimsStatus
} from "../../utils/api/protos/messages/claims.message_pb";
import { PaginationResponse as ApiPaginationResponse } from "../../utils/api/protos/messages/core.message_pb";

interface ClaimsPageProps {}

/**
 * Define tabs on the page
 */
enum ClaimsTabs {
	Assigned,
	All
}

/**
 * Handles the Claims listing page
 * Shows different data depending on which tab is active
 * Each individual tab is rendered as a child component
 * @param props typeof: ClaimsPageProps
 * @returns ReactElement
 */
const ClaimsPage: FunctionComponent<ClaimsPageProps> = (props: ClaimsPageProps): ReactElement => {
	// State
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [allClaimsData, setAllClaimsData] = useState<PaginatedApiResponse>(dummyPaginatedApiResponse);
	const [assignedClaimsData, setAssignedClaimsData] = useState<PaginatedApiResponse>(dummyPaginatedApiResponse);
	const [allCacheKey, setAllCacheKey] = useState<string>("");
	const [assignedCacheKey, setAssignedCacheKey] = useState<string>("");
	const { getUser } = useAuth();
	const user = getUser();
	const userRoles = (user?.role?.split(",") as UserRole[]) ?? [];

	// Define default params for different tabs
	const assignedClaimsDefaultParams: Partial<IParams> = {
		sortDirection: SortDirection.Asc,
		sortField: "dueDate"
	};

	const allClaimsDefaultParams: Partial<IParams> = {
		sortDirection: SortDirection.Desc,
		sortField: "createdAt"
	};

	// Hooks
	const { activeTab, setActiveTab, getTabLabel, getTabCacheKey } = useIndex({
		tabEnum: ClaimsTabs,
		tabCacheKeys: [allCacheKey, assignedCacheKey]
	});
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const toast = useClaimsToast();

	/**
	 * Define columns to show in the DataTable
	 */
	const columns: Array<DataTableColumn> = [
		{
			header: "Id",
			id: "id",
			filterable: true,
			minWidth: "5ch",
			isHidden: false,
			isSelectable: true,
			linkable: true,
			isSortable: true,
			allData: true,
			valueMap: (claim: KVP) => <LinkableTableCell To={`/claim/${claim["id"]}/detail`} Contents={claim["id"]} />
		},
		{
			header: "PASS Case ID",
			id: "caseId",
			filterable: true,
			isHidden: false,
			isSortable: true,
			minWidth: "5ch"
		},
		{
			header: "LAMP Case ID",
			id: "lampCaseId",
			filterable: false,
			minWidth: "5ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Claims Analyst",
			id: "assignedAnalystName",
			filterable: true,
			minWidth: "14ch",
			isHidden: activeTab === ClaimsTabs.Assigned,
			isSortable: true
		},
		{
			header: "Attorney ID",
			id: "attyId",
			filterable: false,
			minWidth: "14ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Attorney Name",
			id: "attyName",
			filterable: false,
			minWidth: "14ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Member ID",
			id: "memberId",
			filterable: true,
			minWidth: "5ch",
			isHidden: false,
			isSortable: true
		},
		{
			header: "Member Name",
			id: "clientName",
			filterable: false,
			minWidth: "20ch",
			isHidden: false,
			isSortable: false
		},
		{
			header: "Status",
			id: "status",
			filterable: true,
			minWidth: "15ch",
			isHidden: false,
			isSortable: true,
			customFilter: {
				type: CustomColumnFilterType.Select,
				options: Object.entries(ClaimsStatus)
					.flatMap(([key, value]) => ({
						label: getClaimStatusFromBffStatus(value as ClaimsStatus),
						value: key.replaceAll("_", "").toLowerCase()
					}))
					.sort((a, b) => (a.label < b.label ? -1 : 1))
			}
		},
		{
			header: "Started",
			id: "createdAt",
			filterable: false,
			minWidth: "10ch",
			isHidden: false,
			isSortable: true,
			isDate: true
		},
		{
			header: "Last Updated",
			id: "updatedAt",
			filterable: false,
			minWidth: "10ch",
			isHidden: false,
			isSortable: true,
			isDate: true
		},
		{
			header: "Due",
			id: "dueDate",
			filterable: false,
			minWidth: "10ch",
			isHidden: false,
			isSortable: true,
			isDate: true
		},
		{
			header: "",
			id: "actions",
			filterable: false,
			minWidth: "10ch",
			isHidden: false,
			isSelectable: false,
			linkable: false,
			isSortable: false,
			allData: true,
			valueMap: (claim: KVP) =>
				claim["status"] === ClaimStatus.Draft ? (
					<Button
						as={Link}
						to={generatePath(RouterPathMapping.ClaimIntake, { id: claim["id"]?.toString() })}
						marginRight={4}
						size="sm"
						minWidth="74px"
						colorScheme="orange"
						padding={2}>
						Continue
					</Button>
				) : (
					<Button
						as={Link}
						to={generatePath(RouterPathMapping.ClaimDetail, { id: claim["id"]?.toString() })}
						marginRight={4}
						size="sm"
						minWidth="74px"
						colorScheme="orange"
						padding={2}>
						View
					</Button>
				)
		}
	];

	/**
	 * Handles switching between active tabs
	 * Note: Each tab has its own URL to allow for deep linking
	 * @param index The index of the chosen tab
	 */
	const handleChangedTab = (index: number): void => {
		setActiveTab(index);
		navigate(`/claims/${getTabLabel(index)}?${getTabCacheKey(index)}`);
	};

	/**
	 * Helper function to allow for child objects to trigger a fetch of Claims data
	 * with the active tab's cacheKey
	 * @param cacheKey The cacheKey of the currently active table
	 */
	const handleFetchClaimsData = (cacheKey: string): void => {
		if (!isEmpty(cacheKey)) {
			setIsLoading(true);
			if (activeTab === ClaimsTabs.Assigned && cacheKey !== assignedCacheKey) setAssignedCacheKey(cacheKey);
			else if (activeTab === ClaimsTabs.All && cacheKey !== allCacheKey) setAllCacheKey(cacheKey);

			const assignedAnalystId = activeTab === ClaimsTabs.Assigned ? user?.id : undefined;

			getClaimsList(getCacheKeyObject(cacheKey), assignedAnalystId)
				.then((response: ClaimsListResponse) => {
					// Build response data
					const returnedClaimsData: Array<{ [key: string]: string | number }> = response
						.getClaimList()
						.map((claim: ApiClaim) => {
							const atty: ClaimPerson | undefined = claim.getAtty();
							const member: ClaimPerson | undefined = claim.getMember();
							const assignedAnalyst: ClaimPerson | undefined = claim.getAssignedAnalyst();
							if (atty && member) {
								const newClaim: { [key: string]: string | number } = {
									id: claim.getId(),
									caseId: claim.getCaseId(),
									lampCaseId: claim.getLampCaseId(),
									attyId: atty.getId(),
									attyName: atty.getName(),
									assignedAnalystId: assignedAnalyst?.getId() ?? "N/A",
									assignedAnalystName: assignedAnalyst?.getName() ?? "",
									memberId: member.getId(),
									clientName: member.getName(),
									createdAt: convertUnixTimestampToLocalDate(claim.getCreatedAt()).toLocaleString(),
									updatedAt: convertUnixTimestampToLocalDate(claim.getUpdatedAt()).toLocaleString(),
									dueDate: claim.getDueDate()
										? convertUnixTimestampToLocalDate(claim.getDueDate()).toLocaleString()
										: "",
									status: getClaimStatusFromBffStatus(claim.getStatus())
								};

								return newClaim;
							} else {
								console.error(
									"Encountered a problem wherein a call to fetch the Claim was emitted but the Atty/Member was not found!"
								);
								toast("Error", "There was a problem fetching the Claim", "error");
								throw Error("attempted to process a claim with missing atty/member");
							}
						});
					const foundPaginationData: ApiPaginationResponse | undefined = response.getPaginationResponse();
					if (foundPaginationData) {
						const returnedPaginationData: PaginationResponse = {
							current_page: foundPaginationData.getCurrentPage(),
							first_page: foundPaginationData.getFirstPage(),
							last_page: foundPaginationData.getLastPage(),
							perPage: foundPaginationData.getLimit(),
							total: foundPaginationData.getTotal()
						};

						if (activeTab === ClaimsTabs.Assigned) {
							setAssignedClaimsData({
								data: returnedClaimsData,
								meta: returnedPaginationData
							});
						} else if (activeTab === ClaimsTabs.All) {
							setAllClaimsData({
								data: returnedClaimsData,
								meta: returnedPaginationData
							});
						}
					} else {
						toast("Error", "There was a problem deciphering the pagination metadata", "error");
						console.error("Attempting to parse pagination metadata that does not exist!!");
					}
				})
				.catch((err) => {
					toast("Error", (err as RpcError).message, "error");
				})
				.finally(() => {
					setIsLoading(false);
				});
		}
	};

	const toggleLoading = (isPageLoading: boolean): void => setIsLoading(isPageLoading);

	return (
		<>
			{isLoading && <LoadingSpinner />}
			<LayoutWrapper>
				<Box data-testid="claims-wrapper">
					<Tabs
						colorScheme="orange"
						variant="enclosed-colored"
						margin="20px 10px"
						isLazy={true}
						index={activeTab}
						onChange={(index: number) => handleChangedTab(index)}>
						<Box display="flex" borderColor="transparent" marginBottom="1px" marginLeft="1px">
							{(userRoles.includes(UserRole.ClaimsAnalyst) || userRoles.includes(UserRole.ClaimsManager)) && (
								<TabList marginLeft="15px" position="relative">
									<Tab
										borderTopWidth="0px"
										backgroundColor="gray.200"
										fontWeight="bold"
										fontSize="19px"
										_selected={{ bg: "white" }}>
										My Claims
									</Tab>
									<Tab
										borderTopWidth="0px"
										backgroundColor="gray.200"
										fontWeight="bold"
										fontSize="19px"
										marginLeft="4px"
										_selected={{ bg: "white" }}>
										All Claims
									</Tab>
									{/* Filler background tab */}
									<Tab
										position="absolute"
										backgroundColor="#e9e9e9"
										zIndex="-1"
										left="0"
										right="0"
										bottom="0"
										top="0"
										boxShadow="1px 2px 9px 1px gainsboro"></Tab>
								</TabList>
							)}
						</Box>
						<TabPanels>
							<TabPanel pt="0">
								{activeTab === ClaimsTabs.Assigned && (
									<ClaimsIndexTable
										claimsData={assignedClaimsData}
										columns={columns}
										searchParams={searchParams}
										handleFetchClaims={handleFetchClaimsData}
										handleManualRefetchTrigger={() => handleFetchClaimsData(assignedCacheKey)}
										handleToggleLoading={toggleLoading}
										defaultParams={assignedClaimsDefaultParams}
									/>
								)}
							</TabPanel>
							<TabPanel pt="0">
								{activeTab === ClaimsTabs.All && (
									<ClaimsIndexTable
										claimsData={allClaimsData}
										columns={columns}
										searchParams={searchParams}
										handleFetchClaims={handleFetchClaimsData}
										handleManualRefetchTrigger={() => handleFetchClaimsData(allCacheKey)}
										handleToggleLoading={toggleLoading}
										defaultParams={allClaimsDefaultParams}
									/>
								)}
							</TabPanel>
						</TabPanels>
					</Tabs>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default ClaimsPage;
