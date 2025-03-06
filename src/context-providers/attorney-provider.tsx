import React, { createContext, useContext, useState } from "react";
import { Case } from "../utils/api/protos/messages/cases.message_pb";
import { AttorneyClaimDetailListItem, SortDirection } from "../utils/types";
import { getClaimsList } from "../utils/api/claims";
import { IParams } from "../shared/DataTable/hooks/useSearchParams";
import { RpcError } from "grpc-web";
import { Claim as ApiClaim, ClaimsListResponse, ClaimPerson } from "../utils/api/protos/messages/claims.message_pb";
import { getClaimStatusFromBffStatus } from "../utils/helpers";
import { handleFetchCaseUtil } from "../utils/provider/claims-provider-util";
import useClaimsToast from "../hooks/useToast";
import { getCase } from "../utils/api/cases";

interface AttorneyContextType {
	isLoading: boolean;
	claimCase: Case | undefined;
	claimList: Array<AttorneyClaimDetailListItem>;
	handleFetchCase: (caseId: number) => Promise<void>;
	handleFetchClaimsData: (attyId: number) => Promise<void>;
}

interface AttorneyProviderProps {
	children: React.ReactNode;
}

const AttorneyConext = createContext<AttorneyContextType | undefined>(undefined);

export const AttorneyProvider: React.FC<AttorneyProviderProps> = ({ children }) => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [claimList, setClaimList] = useState<Array<AttorneyClaimDetailListItem>>([]);
	const [claimCase, setClaimCase] = useState<Case | undefined>();
	const toast = useClaimsToast();

	const handleFetchCase = async (caseId: number): Promise<void> => {
		setIsLoading(true);
		try {
			const fetchedCase = await handleFetchCaseUtil(caseId, getCase);
			if (fetchedCase) {
				setClaimCase(fetchedCase);
			} else {
				toast("Error", "Unable to fetch Case associated to this Claim", "error");
			}
		} catch (error) {
			console.error(error);
			toast("Error", (error as RpcError).message, "error");
			return undefined;
		} finally {
			setIsLoading(false);
		}
	};

	const handleFetchClaimsData = async (attyId: number): Promise<void> => {
		setIsLoading(true);
		// Attorneys won't need to paginate, therefore construct a dummy cache key
		let dummyCacheKey: IParams = {
			limit: 1000,
			model: {},
			page: 1,
			searchField: "attyId",
			searchString: attyId.toString(),
			sortDirection: SortDirection.Asc,
			sortField: "id"
		};

		getClaimsList(dummyCacheKey)
			.then((response: ClaimsListResponse) => {
				// Build response data
				const returnedClaimsData: Array<AttorneyClaimDetailListItem> = response
					.getClaimList()
					.map((claim: ApiClaim) => {
						const atty: ClaimPerson | undefined = claim.getAtty();
						const member: ClaimPerson | undefined = claim.getMember();
						if (atty && member) {
							const newClaim: AttorneyClaimDetailListItem = {
								id: claim.getId(),
								services: claim.getServicesList(),
								amount: claim.getMarketValueTotal(),
								submitted: claim.getSubmittedAt(),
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

				setClaimList(returnedClaimsData);
			})
			.catch((err) => {
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	return (
		<AttorneyConext.Provider
			value={{
				isLoading,
				claimList,
				claimCase,
				handleFetchCase,
				handleFetchClaimsData
			}}>
			{children}
		</AttorneyConext.Provider>
	);
};

export const useAttorneyProvider = () => {
	const context = useContext(AttorneyConext);
	if (!context) throw new Error("useAttorneyProvider must be used within a ClaimProvider");
	return context;
};
