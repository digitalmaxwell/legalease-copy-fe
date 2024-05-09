import { getBffRequest } from "./base/api";

// Types
import { Claim } from "../types";

// Helpers
import { dateToInt64UTC, getJwtCookie } from "../helpers";

// Hooks
import { IParams } from "../../shared/DataTable/hooks/useSearchParams";

// Protos
import {
	Claim as BffClaim,
	ClaimsListRequest,
	ClaimsListResponse,
	UpsertClaimRequest,
	UpsertClaimResponse
} from "./protos/messages/claims.message_pb";
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";

/**
 * Handles the ClaimsBFF:upsert_claim endpoint
 * @param claim Claim object
 * @returns UpsertClaimResponse
 */
export const upsertClaim = async (claim: Claim): Promise<UpsertClaimResponse> => {
	const token = getJwtCookie();
	if (!token) {
		throw new Error("unauthenticated");
	}

	const request: UpsertClaimRequest = new UpsertClaimRequest();
	const bffClaim: BffClaim = new BffClaim();

	if (claim.claimId) bffClaim.setId(claim.claimId);
	if (claim.attyId) bffClaim.setAttyId(claim.attyId);
	if (claim.memberId) bffClaim.setMemberId(claim.memberId);
	bffClaim.setFinalDateOfService(dateToInt64UTC(claim.finalDateOfService));
	bffClaim.setDateOfInitialConsultation(dateToInt64UTC(claim.dateOfInitialConsultation));

	request.setClaim(bffClaim);

	const client: ClaimsBFFControllerClient = getBffRequest(token, true);
	return client
		.upsertClaim(request, {})
		.then((response: UpsertClaimResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const getClaimsList = async (
	cacheKeyObject: IParams,
	assignedAnalystId?: number
): Promise<ClaimsListResponse> => {
	const token = getJwtCookie();
	if (!token) {
		throw new Error("unauthenticated");
	}

	const request: ClaimsListRequest = new ClaimsListRequest();
	request.setPage(cacheKeyObject.page);
	request.setLimit(cacheKeyObject.limit);
	if (cacheKeyObject.sortField) request.setSortField(cacheKeyObject.sortField);
	if (cacheKeyObject.sortDirection) request.setSortDir(cacheKeyObject.sortDirection);
	if (cacheKeyObject.searchField) request.setSearchField(cacheKeyObject.searchField);
	if (cacheKeyObject.searchString) request.setSearchString(cacheKeyObject.searchString);
	if (assignedAnalystId) request.setAsignedAnalystId(assignedAnalystId);

	const client: ClaimsBFFControllerClient = getBffRequest(token, true);
	return client
		.list(request, {})
		.then((response: ClaimsListResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
