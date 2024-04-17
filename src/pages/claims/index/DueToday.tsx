import { FunctionComponent, ReactElement } from "react";
import { PaginatedApiResponse, DataTableColumn, SortDirection } from "../../../utils/types";
import DataTable from "../../../shared/DataTable/DataTable";
import { IParams } from "../../../shared/DataTable/hooks/useSearchParams";
import { Button } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

interface DueTodayProps {
	claimsData: PaginatedApiResponse;
	columns: Array<DataTableColumn>;
	searchParams: URLSearchParams;

	handleFetchClaims: (cacheKey: string) => void;
}

const defaultClaimsParans: Partial<IParams> = {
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

	return (
		<DataTable
			data={claimsData}
			columns={columns}
			// exportHandler={attorneyIndexExport}
			refetchTrigger={handleFetchClaims}
			customHeaderActions={getCustomHeader()}
			customSelectedActions={getCustomSelectedActions}
			defaultParams={defaultClaimsParans}
			existingParams={searchParams}
			shouldUpdateUrl={true}
		/>
	);
};

export default DueToday;
