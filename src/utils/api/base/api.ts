import { AuthServiceClient } from "../protos/AuthServiceClientPb";
import { ClaimsBFFControllerClient } from "../protos/Claims-bffServiceClientPb";

/**
 * Internal, static class to hold the Envoy URL
 * Mainly used so this property isn't publicly accessible
 */
class grpcBase {
	private static readonly _envoyUrl: string = "http://localhost:8000";
	private constructor() {}

	public static get getEnvoyUrl() {
		return this._envoyUrl;
	}

	// For sanity
	private set setEnvoyUrl(s: string) {}
}

/**
 * Handles setting metadata/headers for authentication
 */
class AuthInterceptor {
	token: string;

	/**
	 * @param token JWT Token string
	 */
	constructor(token: string) {
		this.token = token;
	}

	intercept(request: any, invoker: any) {
		const metadata = request.getMetadata();
		metadata.authorization = this.token;
		return invoker(request);
	}
}

/**
 * Utility function to generate an Auth Client
 * @param token JWT Token string
 * @param isLogin Denotes whether this is being used for a Login request, will not set auth headers if so
 * @returns AuthServiceClient object
 */
export const getAuthRequest = (token: string, isLogin: boolean): AuthServiceClient => {
	const clientOptions = isLogin
		? undefined
		: {
				unaryInterceptors: [new AuthInterceptor(token)],
				streamInterceptors: [new AuthInterceptor(token)]
			};
	return new AuthServiceClient(grpcBase.getEnvoyUrl, null, clientOptions);
};

export const getAuthRequestBff = (token: string, isLogin: boolean): ClaimsBFFControllerClient => {
	const clientOptions = isLogin
		? undefined
		: {
				unaryInterceptors: [new AuthInterceptor(token)],
				streamInterceptors: [new AuthInterceptor(token)]
			};
	return new ClaimsBFFControllerClient(grpcBase.getEnvoyUrl, null, clientOptions);
};
