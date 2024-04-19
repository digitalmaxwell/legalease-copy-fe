import { dateToInt64UTC } from "../helpers";
import { Claim } from "../types";
import { getBffRequest } from "./base/api";
import { ClaimsControllerServiceClient } from "./protos/ClaimsServiceClientPb";
import { Claim as BffClaim, UpsertClaimRequest, UpsertClaimResponse } from "./protos/messages/claims.message_pb";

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
