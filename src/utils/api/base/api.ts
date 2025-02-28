/* eslint-disable @typescript-eslint/no-explicit-any */
import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";
import { RpcError } from "grpc-web";

import { AuthServiceClient } from "../protos/AuthServiceClientPb";
import { ClaimsBFFControllerClient } from "../protos/Claims-bffServiceClientPb";

import { JwtToken, RefreshToken, User } from "../../types";
import { EnvKeys } from "../../consts";
import { getEnvValue } from "../../helpers";
import { refreshToken } from "../../api/auth";

import { RefreshTokenResponse } from "../../api/protos/messages/auth.message_pb";
import { RefreshToken as MonoRefreshToken } from "../../api/protos/messages/auth.message_pb";

/**
 * Internal, static class to hold the Envoy URL
 * Mainly used so this property isn't publicly accessible
 */
class grpcBase {
	private static readonly _envoyUrl: string = process.env.REACT_APP_ENVOY_URL ?? "";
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
		return invoker(request)
			.then((response: any) => response)
			.catch(async (e: RpcError) => {
				if (e.code === 16) {
					const cookies = new Cookies(null, { path: "/" });
					// get current cookie data
					const foundUser: User = cookies.get(getEnvValue(EnvKeys.UserCookieKey));
					const foundRefreshToken: RefreshToken = cookies.get(getEnvValue(EnvKeys.RefreshCookieKey));

					const cookieKeys: Array<string> = Object.values(EnvKeys)
						.map((k: string | EnvKeys) => getEnvValue(k as EnvKeys))
						.filter((k: string) => k.length !== 0);

					try {
						if (!foundUser || !foundRefreshToken) {
							throw new Error("User or Refresh Token not found.");
						}

						// refresh token for user
						const response: RefreshTokenResponse = await refreshToken(foundUser.id, foundRefreshToken.token);
						const returnedRefreshToken: MonoRefreshToken | undefined = response.getRefreshToken();
						if (!returnedRefreshToken) {
							throw new Error("Didn't get new refresh token back");
						}

						const newRefreshToken: RefreshToken = {
							expires: returnedRefreshToken.getExpires(),
							issuedAt: returnedRefreshToken.getIssuedAt(),
							token: returnedRefreshToken.getToken()
						};

						const newToken = response.getJwt();

						// save new tokens in cookies
						const decodedJwtToken: JwtToken = jwtDecode(newToken, { header: false });
						decodedJwtToken.token = newToken;
						cookies.set(getEnvValue(EnvKeys.JwtCookieKey), decodedJwtToken);
						cookies.set(getEnvValue(EnvKeys.RefreshCookieKey), newRefreshToken);

						// retry the failed request
						metadata.authorization = newToken;
						return invoker(request);
					} catch (err) {
						console.error(err);

						// remove cookies
						cookieKeys.forEach((k) => {
							cookies.remove(k);
						});

						// refirect to login page
						window.location.replace("/login");
						throw err;
					}
				} else {
					// eslint-disable-next-line no-throw-literal
					throw e as RpcError;
				}
			});
	}
}

/**
 * Utility function to generate an Auth Client
 * @param token JWT Token string
 * @param isLogin Denotes whether this is being used for a Login request, will not set auth headers if so
 * @returns AuthServiceClient object
 */
export const getAuthRequest = (token?: string): AuthServiceClient => {
	const clientOptions = token
		? {
				unaryInterceptors: [new AuthInterceptor(token)],
				streamInterceptors: [new AuthInterceptor(token)]
			}
		: undefined;
	return new AuthServiceClient(grpcBase.getEnvoyUrl, null, clientOptions);
};

export const getBffRequest = (token?: string): ClaimsBFFControllerClient => {
	const clientOptions = token
		? {
				unaryInterceptors: [new AuthInterceptor(token)],
				streamInterceptors: [new AuthInterceptor(token)]
			}
		: undefined;
	return new ClaimsBFFControllerClient(grpcBase.getEnvoyUrl, null, clientOptions);
};
