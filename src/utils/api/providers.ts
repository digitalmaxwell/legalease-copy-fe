// Base Client
import { RpcError } from "grpc-web";
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	ProvidersGetRequest,
	ProvidersGetResponse,
	ProvidersSearchRequest,
	ProvidersSearchResponse
} from "./protos/messages/providers.message_pb";

export const getProvider = async (attyId: number): Promise<ProvidersGetResponse> => {
	const token: string = getApiToken();

	const request: ProvidersGetRequest = new ProvidersGetRequest();
	request.setAttyid(attyId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.getProvider(request, {})
		.then((response: ProvidersGetResponse) => response)
		.catch((err: RpcError) => {
			console.error(err);
			throw err;
		});
};

export const searchProviders = async (term: string): Promise<ProvidersSearchResponse> => {
	const token: string = getApiToken();

	const request: ProvidersSearchRequest = new ProvidersSearchRequest();
	request.setTerm(term);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.searchProviders(request, {})
		.then((response: ProvidersSearchResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
