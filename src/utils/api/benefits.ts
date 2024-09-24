// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	ListLegalBenefitsRequest,
	ListLegalBenefitsResponse,
	GetLegalBenefitByIdRequest,
	GetLegalBenefitByIdResponse
} from "./protos/messages/benefits.message_pb";

export const listLegalBenefits = async (lgPolicyId: number): Promise<ListLegalBenefitsResponse> => {
	const token: string = getApiToken();

	const request: ListLegalBenefitsRequest = new ListLegalBenefitsRequest();
	request.setLgpolicyid(lgPolicyId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	try {
		return await client.listLegalBenefits(request, {});
	} catch (err) {
		console.error(err);
		throw err;
	}
};

export const getLegalBenefitById = async (legalBenefitId: number): Promise<GetLegalBenefitByIdResponse> => {
	const token: string = getApiToken();

	const request: GetLegalBenefitByIdRequest = new GetLegalBenefitByIdRequest();
	request.setId(legalBenefitId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	try {
		return await client.getLegalBenefitById(request, {});
	} catch (err) {
		console.error(err);
		throw err;
	}
};
