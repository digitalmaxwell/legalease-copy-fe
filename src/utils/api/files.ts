// Base Client
import { getApiToken } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import { DownloadFileRequest, DownloadFileResponse } from "./protos/messages/file.message_pb";

export const downloadDoc = async (file_id: string): Promise<DownloadFileResponse> => {
	const token: string = getApiToken();

	const request: DownloadFileRequest = new DownloadFileRequest();
	request.setFileId(file_id);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.downloadDoc(request, {})
		.then((response: DownloadFileResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
