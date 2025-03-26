import React, { createContext, useContext, useState } from "react";
import { ClaimsLampCase, GetClaimsLampCaseResponse } from "../utils/api/protos/messages/cases.message_pb";
import { getClaimDetailListing } from "../utils/api/claims";
import { RpcError } from "grpc-web";
import { CaseClaimDetail, GetClaimDetailListingResponse } from "../utils/api/protos/messages/claims.message_pb";
import useClaimsToast from "../hooks/useToast";
import { getLampCase } from "../utils/api/cases";

interface AttorneyContextType {
	isLoading: boolean;
	claimCase: ClaimsLampCase | undefined;
	claimList: Array<CaseClaimDetail>;
	handleFetchLampCase: (caseId: number) => Promise<void>;
	handleFetchClaimDetails: () => Promise<void>;
}

interface AttorneyProviderProps {
	children: React.ReactNode;
}

const AttorneyConext = createContext<AttorneyContextType | undefined>(undefined);

export const AttorneyProvider: React.FC<AttorneyProviderProps> = ({ children }) => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [claimList, setClaimList] = useState<Array<CaseClaimDetail>>([]);
	const [claimCase, setClaimCase] = useState<ClaimsLampCase | undefined>();
	const toast = useClaimsToast();

	const handleFetchLampCase = async (caseId: number): Promise<void> => {
		setIsLoading(true);

		getLampCase(caseId)
			.then((response: GetClaimsLampCaseResponse) => {
				setClaimCase(response.getCase());
			})
			.catch((err) => {
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	const handleFetchClaimDetails = async (): Promise<void> => {
		setIsLoading(true);

		if (claimCase) {
			getClaimDetailListing(claimCase.getCaseid())
				.then((response: GetClaimDetailListingResponse) => {
					setClaimList(response.getClaimsList());
				})
				.catch((err) => {
					toast("Error", (err as RpcError).message, "error");
				})
				.finally(() => {
					setIsLoading(false);
				});
		}
	};

	return (
		<AttorneyConext.Provider
			value={{
				isLoading,
				claimList,
				claimCase,
				handleFetchLampCase,
				handleFetchClaimDetails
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
