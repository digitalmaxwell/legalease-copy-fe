// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	CaseSearchRequest,
	CaseSearchResponse,
	GetCaseRequest,
	GetCaseResponse
} from "./protos/messages/cases.message_pb";

export const searchMatchedCases = async (term: string, attyId?: number): Promise<CaseSearchResponse> => {
	const token: string = getApiToken();

	const request: CaseSearchRequest = new CaseSearchRequest();
	request.setTerm(term);
	if (attyId) request.setAttyid(attyId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.searchMatchedCases(request, {})
		.then((response: CaseSearchResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const getCase = async (caseId: number): Promise<GetCaseResponse> => {
	const token: string = getApiToken();

	const request: GetCaseRequest = new GetCaseRequest();
	request.setCaseId(caseId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.getCase(request, {})
		.then((response: GetCaseResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
