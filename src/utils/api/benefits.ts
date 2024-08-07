// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	ListLegalBenefitsRequest,
	ListLegalBenefitsResponse,
	GetRecipientOptionsForBenefitRequest,
	GetRecipientOptionsForBenefitResponse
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

export const getRecipientOptionsForBenefit = async (
	lgPolicyId: number,
	matterBillingCode: string
): Promise<GetRecipientOptionsForBenefitResponse> => {
	const token: string = getApiToken();

	const request: GetRecipientOptionsForBenefitRequest = new GetRecipientOptionsForBenefitRequest();
	request.setLgpolicyid(lgPolicyId);
	request.setMatterbillingcode(matterBillingCode);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	try {
		return await client.getRecipientOptionsForBenefit(request, {});
	} catch (err) {
		console.error(err);
		throw err;
	}
};
