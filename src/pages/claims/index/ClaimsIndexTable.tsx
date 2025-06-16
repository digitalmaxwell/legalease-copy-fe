import { Button, MenuItem, MenuList } from "@chakra-ui/react";
import { FunctionComponent, ReactElement } from "react";
import { useNavigate } from "react-router-dom";

// Components
import DataTable from "../../../shared/DataTable/DataTable";

// Utils
import { RouterPathMapping } from "../../../Router";
import { getOldestClaimForAnalyst } from "../../../utils/api/claims";
import { ClaimStatus } from "../../../utils/consts";
import { DataTableColumn, KVP, PaginatedApiResponse, SortDirection } from "../../../utils/types";

// Hooks
import useClaimsToast from "../../../hooks/useToast";
import { IParams } from "../../../shared/DataTable/hooks/useSearchParams";
import { Claim, GetOldestClaimForAnalystResponse } from "../../../utils/api/protos/messages/claims.message_pb";

interface ClaimsIndexTableProps {
	claimsData: PaginatedApiResponse;
	columns: Array<DataTableColumn>;
	searchParams: URLSearchParams;
	defaultParams?: Partial<IParams>;

	handleFetchClaims: (cacheKey: string) => void;
	handleManualRefetchTrigger: () => void;
	handleToggleLoading: (isPageLoading: boolean) => void;
}

const defaultClaimsParams: Partial<IParams> = {
	sortDirection: SortDirection.Desc,
	sortField: "createdAt"
};

const ClaimsIndexTable: FunctionComponent<ClaimsIndexTableProps> = (props: ClaimsIndexTableProps): ReactElement => {
	const {
		claimsData,
		columns,
		searchParams,
		defaultParams,
		handleFetchClaims,
		handleManualRefetchTrigger,
		handleToggleLoading
	} = props;
	const toast = useClaimsToast();
	const navigate = useNavigate();

	const handleAssignToAnalyst = async (): Promise<void> => {
		handleToggleLoading(true);

		await getOldestClaimForAnalyst()
			.then((response: GetOldestClaimForAnalystResponse) => {
				const assignedClaim: Claim | undefined = response.getClaim();
				if (assignedClaim) {
					const assignedClaimId: number = assignedClaim.getId();
					toast(undefined, `You have been assigned Claim #${assignedClaimId}`, "success");
				} else {
					console.error("Successfully assigned Analyst to Claim but did not receive response!");
					toast("error", "There was a problem assigning a Claim", "error");
				}
				handleManualRefetchTrigger();
			})
			.catch((err) => {
				console.error(err);
				toast("Error", err, "error");
			})
			.finally(() => {
				handleToggleLoading(false);
			});
	};

	const getCustomHeader = (): ReactElement => {
		return (
			<>
				<Button
					marginRight={4}
					size="sm"
					onClick={() => navigate(RouterPathMapping.ClaimCreate)}
					colorScheme="orange"
					padding={2}>
					Add Claim
				</Button>
				<Button marginRight={4} size="sm" onClick={() => handleAssignToAnalyst()} colorScheme="orange" padding={2}>
					Take a Claim
				</Button>
			</>
		);
	};

	const getCustomSelectedActions = (): ReactElement => <></>;

	const getCustomActionMenuActions = (claimsRow: KVP): ReactElement | undefined => {
		const claimsStatus = claimsRow["status"] as ClaimStatus;
		if (claimsStatus === ClaimStatus.Draft)
			return (
				<MenuList>
					<MenuItem onClick={() => navigate(`/claim/${claimsRow["id"]}/detail`)}>View</MenuItem>
					{claimsRow["status"] === ClaimStatus.Draft && (
						<MenuItem onClick={() => navigate(`/claim/${claimsRow["id"]}/intake`)}>Resume</MenuItem>
					)}
				</MenuList>
			);
	};

	return (
		<>
			<DataTable
				data={claimsData}
				columns={columns}
				refetchTrigger={handleFetchClaims}
				customHeaderActions={getCustomHeader()}
				customSelectedActions={getCustomSelectedActions}
				customActionsMenuContents={getCustomActionMenuActions}
				defaultParams={defaultParams || defaultClaimsParams}
				existingParams={searchParams}
				shouldUpdateUrl={true}
			/>
		</>
	);
};

export default ClaimsIndexTable;
