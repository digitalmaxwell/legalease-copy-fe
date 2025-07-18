// Base Client
import { getApiToken, parseRpcError } from "../helpers";
import { getBffRequest } from "./base/api";

// Protos
import { ClaimsBFFControllerClient } from "./protos/Claims-bffServiceClientPb";
import {
	AuthRequest,
	AuthResponse,
	LoginRequest,
	LoginResponse,
	RefreshTokenRequest,
	RefreshTokenResponse,
	RequestPasswordResetRequest,
	RequestPasswordResetResponse,
	ResetPasswordRequest,
	ResetPasswordResponse,
	RevokeTokenRequest,
	RevokeTokenResponse
} from "./protos/messages/auth.message_pb";

/**
 * Handles the AuthService::me endpoint
 * @param token JWT Token string
 * @returns AuthResponse object or void
 */
export const getCurrentUser = async (): Promise<AuthResponse | never> => {
	const token: string = getApiToken();
	const request: AuthRequest = new AuthRequest();
	request.setJwt(token);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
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

	const client: ClaimsBFFControllerClient = getBffRequest();
	return client
		.login(request, null)
		.then((response: LoginResponse) => response)
		.catch((err) => {
			console.error(err);
			// throw err;
			throw parseRpcError(err.message).errorMessage;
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

	const client: ClaimsBFFControllerClient = getBffRequest();
	return client
		.loginAD(request, null)
		.then((response: LoginResponse) => {
			return response;
		})
		.catch((err) => {
			console.error(err);
			// throw err;
			throw parseRpcError(err.message).errorMessage;
		});
};

/**
 * Handles the AuthService::login_ad endpoint with Azure token in request body
 * @param azureToken Azure ID token from MSAL
 * @returns LoginResponse object
 */
export const loginWithAzureToken = async (azureToken: string): Promise<LoginResponse | never> => {
	console.log("Logging in with Azure token:", azureToken);
	const request: LoginRequest = new LoginRequest();
	request.setUsernameOrEmail("azure ad signin");
	request.setPassword("azure ad signin");
	request.setAzureToken(azureToken);

	const client: ClaimsBFFControllerClient = getBffRequest();

	return client
		.loginAD(request, null)
		.then((response: LoginResponse) => {
			return response;
		})
		.catch((err) => {
			console.error(err);
			throw parseRpcError(err.message).errorMessage;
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

	const client: ClaimsBFFControllerClient = getBffRequest();
	return client
		.refreshToken(request, null)
		.then((response: RefreshTokenResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const logout = async (userId: number, refreshToken: string): Promise<RevokeTokenResponse> => {
	const token: string = getApiToken();

	const request: RevokeTokenRequest = new RevokeTokenRequest();
	request.setToken(refreshToken);
	request.setUserId(userId);

	const client: ClaimsBFFControllerClient = getBffRequest(token);
	return client
		.revokeToken(request, {})
		.then((response: RevokeTokenResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const postRequestPasswordReset = async (email: string): Promise<RequestPasswordResetResponse> => {
	const request: RequestPasswordResetRequest = new RequestPasswordResetRequest();
	request.setEmail(email);

	const client: ClaimsBFFControllerClient = getBffRequest();
	return client
		.requestPasswordReset(request, null)
		.then((response: RequestPasswordResetResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};

export const postResetPassword = async (
	email: string,
	password: string,
	token: string
): Promise<ResetPasswordResponse> => {
	const request: ResetPasswordRequest = new ResetPasswordRequest();
	request.setEmail(email);
	request.setPassword(password);
	request.setToken(token);

	const client: ClaimsBFFControllerClient = getBffRequest();
	return client
		.resetPassword(request, null)
		.then((response: ResetPasswordResponse) => response)
		.catch((err) => {
			console.error(err);
			throw err;
		});
};
