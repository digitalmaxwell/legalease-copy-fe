import { FunctionComponent, ReactElement, useState } from "react";
import LayoutWrapper from "../../shared/layout";
import { Box, Tab, TabList, TabPanel, TabPanels, Tabs } from "@chakra-ui/react";
import useIndex from "../../hooks/useIndex";
import { useNavigate, useSearchParams } from "react-router-dom";
import DataTable from "../../shared/DataTable/DataTable";
import { Claim, DataTableColumn, PaginatedApiResponse, SortDirection } from "../../utils/types";
import LinkableTableCell from "../../shared/DataTable/shared/LinkableTableCell";
import { ClaimState, dummyPaginatedApiResponse } from "../../utils/consts";
import { IParams } from "../../shared/DataTable/hooks/useSearchParams";
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import DueToday from "./index/DueToday";
import { isEmpty } from "lodash";

interface ClaimsPageProps {}

enum ClaimsTabs {
	DueToday,
	ComingUp
}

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

	const handleChangedTab = (index: number): void => {
		setActiveTab(index);
		navigate(`/claims/${getTabLabel(index)}?${getTabCacheKey(index)}`);
	};

	const handleFetchClaimsData = (cacheKey: string): void => {
		if (!isEmpty(cacheKey)) {
			setIsLoading(true);
			if (cacheKey !== localCacheKey) setLocalCacheKey(cacheKey);
			// @TODO: Make networkcall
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
