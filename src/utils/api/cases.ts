// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	CaseSearchRequest,
	CaseSearchResponse,
	GetCaseRequest,
	GetCaseResponse,
	GetCasesForAttorneyRequest,
	GetCasesForAttorneyResponse,
	Case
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
			throw err;
		});
};

/**
 * Fetches cases for a specific attorney by ID
 * @param attorneyId The ID of the attorney to fetch cases for
 * @param params Optional pagination, sorting, and filtering parameters
 * @returns Array of Case objects
 */
export const getAttorneyCases = async (
	attorneyId: number,
	params?: {
		page?: number;
		limit?: number;
		sortField?: string;
		sortDirection?: string;
		filters?: Record<string, string>;
	}
): Promise<Array<Case>> => {
	const token: string = getApiToken();

	const request: GetCasesForAttorneyRequest = new GetCasesForAttorneyRequest();
	request.setAttorneyId(attorneyId);

	// Note: The backend API needs to be updated to support pagination, sorting, and filtering
	// Once that's done, we'll update this function to pass those parameters

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	try {
		const response: GetCasesForAttorneyResponse = await client.getAttorneyCases(request, {});
		const cases = response.getCasesList();

		return cases;
	} catch (err: unknown) {
		throw err;
	}
};
