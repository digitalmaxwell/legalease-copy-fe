import { FunctionComponent, ReactElement, useState } from "react";
import { Box, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { isEmpty } from "lodash";
import { RpcError } from "grpc-web";

// Components
import LayoutWrapper from "../../shared/layout";
import LinkableTableCell from "../../shared/DataTable/shared/LinkableTableCell";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import DueToday from "./index/DueToday";

// Hooks
import useIndex from "../../hooks/useIndex";
import { getCacheKeyObject } from "../../shared/DataTable/hooks/useSearchParams";
import useClaimsToast from "../../hooks/useToast";

// Utils
import { DataTableColumn, PaginatedApiResponse } from "../../utils/types";
import { dummyPaginatedApiResponse } from "../../utils/consts";
import { getClaimsList } from "../../utils/api/claims";

// Protos
import { ClaimsListResponse } from "../../utils/api/protos/messages/claims.message_pb";

interface ClaimsPageProps {}

/**
 * Define tabs on the page
 */
enum ClaimsTabs {
	DueToday,
	ComingUp
}

/**
 * Define columns to show in the DataTable
 */
const columns: Array<DataTableColumn> = [
	{
		header: "Id",
		id: "id",
		filterable: true,
		minWidth: "10ch",
		isHidden: false,
		isSelectable: true,
		linkable: true,
		isSortable: true,
		valueMap: (claimId: number) => <LinkableTableCell To={`/claim/${claimId}`} Contents={claimId} />
	},
	{
		header: "Case ID",
		id: "caseId",
		filterable: true,
		minWidth: "20ch",
		isHidden: false,
		isSortable: true
	}
];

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
	const [claimsData, setClaimsData] = useState<PaginatedApiResponse>(dummyPaginatedApiResponse);
	const [localCacheKey, setLocalCacheKey] = useState<string>("");

	// Hooks
	const { activeTab, setActiveTab, getTabLabel, getTabCacheKey } = useIndex({
		tabEnum: ClaimsTabs,
		tabCacheKeys: [localCacheKey, localCacheKey]
	});
	const [searchParams] = useSearchParams();
	const navigate = useNavigate();
	const toast = useClaimsToast();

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
			if (cacheKey !== localCacheKey) setLocalCacheKey(cacheKey);
			// getClaimsList("test-token", getCacheKeyObject(cacheKey))
			// 	.then((response: ClaimsListResponse) => {
			// 		// Do nothing
			// 		// @TODO: The BFF/Core need to be updated to return PaginatedApiResponse
			// 		// Doesn't need to be exact 1:1 with LAMP but needs to return pagination
			// 		// metadata!
			// 	})
			// 	.catch((err) => {
			// 		toast("Error", (err as RpcError).message, "error");
			// 	});
			setIsLoading(false);
		}
	};

	return (
		<>
			{isLoading ? (
				<LoadingSpinner />
			) : (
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
								<TabList marginLeft="15px" position="relative">
									<Tab
										borderTopWidth="0px"
										backgroundColor="#d5d5d5"
										fontWeight="bold"
										fontSize="19px"
										_selected={{ bg: "white" }}>
										Due Today
									</Tab>
									<Tab
										borderTopWidth="0px"
										backgroundColor="#d5d5d5"
										fontWeight="bold"
										fontSize="19px"
										marginLeft="4px"
										_selected={{ bg: "white" }}>
										Due Later
									</Tab>
								</TabList>
							</Box>
							<TabPanels>
								<TabPanel pt="0">
									{activeTab === ClaimsTabs.DueToday && (
										<>
											<DueToday
												claimsData={claimsData}
												columns={columns}
												searchParams={searchParams}
												handleFetchClaims={handleFetchClaimsData}
											/>
										</>
									)}
								</TabPanel>
								<TabPanel pt="0">{activeTab === ClaimsTabs.ComingUp && <>Hello Inactive!</>}</TabPanel>
							</TabPanels>
						</Tabs>
					</Box>
				</LayoutWrapper>
			)}
		</>
	);
};

export default ClaimsPage;
