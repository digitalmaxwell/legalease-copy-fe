// Base Client
import { getJwtCookie } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import { CaseSearchRequest, CaseSearchResponse } from "./protos/messages/cases.message_pb";

export const searchMatchedCases = async (term: string, attyId?: number): Promise<CaseSearchResponse> => {
	const token = getJwtCookie();
	if (!token) {
		throw new Error("unauthenticated");
	}

	const request: CaseSearchRequest = new CaseSearchRequest();
	request.setTerm(term);
	if (attyId) request.setAttyid(attyId);

	const client: ClaimsBFFControllerClient = getBffRequest(token, true);
	return client
		.searchMatchedCases(request, {})
		.then((response: CaseSearchResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
