// Base Client
import { getJwtCookie } from "../helpers";
import { getAuthRequest, getBffRequest } from "./base/api";
import { AuthServiceClient } from "./protos/AuthServiceClientPb";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	AuthRequest,
	AuthResponse,
	LoginRequest,
	LoginResponse,
	RefreshTokenRequest,
	RefreshTokenResponse
} from "./protos/messages/auth.message_pb";

/**
 * Handles the AuthService::me endpoint
 * @param token JWT Token string
 * @returns AuthResponse object or void
 */
export const getCurrentUser = async (): Promise<AuthResponse | never> => {
	const token = getJwtCookie();
	if (!token) {
		throw new Error("unauthenticated");
	}
	const request: AuthRequest = new AuthRequest();
	request.setJwt(token);

	const client: AuthServiceClient = getAuthRequest(token, true);
	return client
		.me(request, {})
		.then((response: AuthResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

/**
 * Handles the AuthService::login endpoint
 * @param username User entered Username string
 * @param password User entered Password string
 * @returns LoginResponse object
 */
export const login = async (username: string, password: string): Promise<LoginResponse | never> => {
	const request: LoginRequest = new LoginRequest();
	request.setUsernameOrEmail(username);
	request.setPassword(password);

	const client: ClaimsBFFControllerClient = getBffRequest("", true);
	return client
		.login(request, null)
		.then((response: LoginResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

/**
 * Handles the AuthService::login_ad endpoint
 * @param username User entered Username string
 * @param password User entered Password string
 * @returns LoginResponse object
 */
export const login_ad = async (username: string, password: string): Promise<LoginResponse | never> => {
	const request: LoginRequest = new LoginRequest();
	request.setUsernameOrEmail(username);
	request.setPassword(password);

	const client: ClaimsBFFControllerClient = getBffRequest("", true);
	return client
		.loginAD(request, null)
		.then((response: LoginResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

/**
 * Handles the AuthService::refresh_token endpoint
 * @param userId ID of the current User
 * @param token Refresh Token string
 * @returns RefreshTokenResponse object or void
 */
export const refreshToken = async (userId: number, token: string): Promise<RefreshTokenResponse | never> => {
	const request: RefreshTokenRequest = new RefreshTokenRequest();
	request.setToken(token);
	request.setUserId(userId);

	const client: AuthServiceClient = getAuthRequest("", true);
	return client
		.refreshToken(request, null)
		.then((response: RefreshTokenResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
