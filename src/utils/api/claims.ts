import { dateToInt64UTC } from "../helpers";
import { Claim } from "../types";
import { getBffRequest } from "./base/api";
import { ClaimsControllerServiceClient } from "./protos/ClaimsServiceClientPb";
import {
	Claim as BffClaim,
	ClaimsListRequest,
	ClaimsListResponse,
	UpsertClaimRequest,
	UpsertClaimResponse
} from "./protos/messages/claims.message_pb";
import { IParams } from "../../shared/DataTable/hooks/useSearchParams";

export const upsertClaim = async (token: string, claim: Claim): Promise<UpsertClaimResponse> => {
	const request: UpsertClaimRequest = new UpsertClaimRequest();
	const bffClaim: BffClaim = new BffClaim();

	if (claim.attyId) bffClaim.setAttyId(claim.attyId);
	if (claim.memberId) bffClaim.setMemberId(claim.memberId);
	bffClaim.setFinalDateOfService(dateToInt64UTC(claim.finalDateOfService));
	bffClaim.setDateOfInitialConsultation(dateToInt64UTC(claim.dateOfInitialConsultation));

	request.setClaim(bffClaim);

	const client: ClaimsControllerServiceClient = getBffRequest(token, true);
	return client
		.upsertClaim(request, {})
		.then((response: UpsertClaimResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const getClaimsList = async (
	token: string,
	cacheKeyObject: IParams,
	assignedAnalystId?: number
): Promise<ClaimsListResponse> => {
	const request: ClaimsListRequest = new ClaimsListRequest();
	request.setPage(cacheKeyObject.page);
	request.setLimit(cacheKeyObject.limit);
	if (cacheKeyObject.sortField) request.setSortField(cacheKeyObject.sortField);
	if (cacheKeyObject.sortDirection) request.setSortDir(cacheKeyObject.sortDirection);
	if (cacheKeyObject.searchField) request.setSearchField(cacheKeyObject.searchField);
	if (cacheKeyObject.searchString) request.setSearchString(cacheKeyObject.searchString);
	if (assignedAnalystId) request.setAsignedAnalystId(assignedAnalystId);

	const client: ClaimsControllerServiceClient = getBffRequest(token, true);
	return client
		.list(request, {})
		.then((response: ClaimsListResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
