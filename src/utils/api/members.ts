// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import { GetPolicyIdByMemberIdRequest, GetPolicyIdByMemberIdResponse } from "./protos/messages/members.message_pb";

export const getPolicyIdByMemberId = async (memberId: number): Promise<GetPolicyIdByMemberIdResponse> => {
	const token: string = getApiToken();

	const request: GetPolicyIdByMemberIdRequest = new GetPolicyIdByMemberIdRequest();
	request.setMemberId(memberId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	try {
		return await client.getPolicyIdByMemberId(request, {});
	} catch (err) {
		console.error(err);
		throw err;
	}
};
