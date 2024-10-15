import { FunctionComponent, ReactElement } from "react";
import { Button, MenuItem, MenuList } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

// Components
import DataTable from "../../../shared/DataTable/DataTable";

// Utils
import { PaginatedApiResponse, DataTableColumn, SortDirection, KVP } from "../../../utils/types";

// Hooks
import { IParams } from "../../../shared/DataTable/hooks/useSearchParams";
import { ClaimStatus } from "../../../utils/consts";
import { getClaimStatusFromString } from "../../../utils/helpers";

interface DueTodayProps {
	claimsData: PaginatedApiResponse;
	columns: Array<DataTableColumn>;
	searchParams: URLSearchParams;

	handleFetchClaims: (cacheKey: string) => void;
}

const defaultClaimsParams: Partial<IParams> = {
	sortDirection: SortDirection.Asc,
	sortField: "id"
};

const DueToday: FunctionComponent<DueTodayProps> = (props: DueTodayProps): ReactElement => {
	const { claimsData, columns, searchParams, handleFetchClaims } = props;
	const navigate = useNavigate();

	const getCustomHeader = (): ReactElement => {
		return (
			<Button marginRight={4} size="sm" onClick={() => navigate("/claim/new")} colorScheme="orange" padding={2}>
				Add Claim
			</Button>
		);
	};

	const getCustomSelectedActions = (): ReactElement => <></>;

	const getCustomActionMenuActions = (claimsRow: KVP): ReactElement | undefined => {
		const claimsStatus: ClaimStatus = getClaimStatusFromString(claimsRow["status"].toString());
		if (claimsStatus === ClaimStatus.Draft)
			return (
				<MenuList>
					<MenuItem onClick={() => navigate(`/claim/${claimsRow["id"]}/detail`)}>View</MenuItem>
					<MenuItem onClick={() => navigate(`/claim/new/${claimsRow["id"]}`)}>Resume</MenuItem>
				</MenuList>
			);
	};

	return (
		<DataTable
			data={claimsData}
			columns={columns}
			// exportHandler={attorneyIndexExport}
			refetchTrigger={handleFetchClaims}
			customHeaderActions={getCustomHeader()}
			customSelectedActions={getCustomSelectedActions}
			customActionsMenuContents={getCustomActionMenuActions}
			defaultParams={defaultClaimsParams}
			existingParams={searchParams}
			shouldUpdateUrl={true}
			shouldShowActionsMenu={true}
		/>
	);
};

export default DueToday;
