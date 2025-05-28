import Cookies from "universal-cookie";
import { jwtDecode } from "jwt-decode";
import { RpcError } from "grpc-web";

// Utils
import { ClaimsCookies, JwtToken, RefreshToken, User } from "../utils/types";
import {
	AuthResponse,
	LoginResponse,
	User as MonoUser,
	RefreshTokenResponse
} from "../utils/api/protos/messages/auth.message_pb";
import { RefreshToken as MonoRefreshToken } from "../utils/api/protos/messages/auth.message_pb";
import { EnvKeys, UserRole } from "../utils/consts";
import { getCurrentUser, refreshToken } from "../utils/api/auth";
import { getEnvValue } from "../utils/helpers";

export interface IAuth {
	/**
	 * Utility function to return the currently logged in user
	 * @returns User object or undefined if it doesn't exist
	 */
	getUser: () => User | undefined;

	/**
	 * Utility function to handle a fresh login.
	 * Will update User, JWT, and Refresh Tokens
	 * @param authResponse MonoRepo API Response object for brevity
	 */
	setUser: (authResponse: LoginResponse) => void;

	/**
	 * Utility function to return if the user has one of these roles
	 * @param roles List of UserRoles to check
	 * @returns boolean
	 */
	hasRole: (roles: UserRole[]) => boolean;

	/**
	 * Utility function to return all Cookies
	 * @returns ClaimsCookie object
	 */
	getCookies: () => ClaimsCookies | undefined;

	/**
	 * Utility function to remove all Cookies
	 */
	removeCookies: () => void;

	/**
	 * Async utility function to handle refreshing the JWT Token.
	 * Will update the JWT and Refresh Tokens. Also refetches the User object
	 */
	handleJwtRefresh: () => Promise<void>;
}

/**
 * Claims Hook to handle Authentication.
 * Handles setting, getting, removing, and updates to User object, JWT, and Refresh Tokens
 */
export const useAuth = (): IAuth => {
	// Properties
	const cookieKeys: Array<string> = Object.values(EnvKeys)
		.map((k: string | EnvKeys) => getEnvValue(k as EnvKeys))
		.filter((k: string) => k.length !== 0);

	/**
	 * Utility function to return the JWT Token Cookie
	 * @returns JwtToken object
	 */
	const getJwtTokenCookie = (): JwtToken => {
		const cookies = new Cookies(null, { path: "/" });
		const foundJwtCookie: JwtToken = cookies.get(getEnvValue(EnvKeys.JwtCookieKey));
		return foundJwtCookie;
	};

	/**
	 * Utility function to set the JWT Token Cookie
	 * Handles decoding the JWT into an object
	 * @param value JWT Token string
	 */
	const setJwtTokenCookie = (value: string): void => {
		const cookies = new Cookies(null, { path: "/" });
		// Decode the token so we can get some useful information from it
		const decodedJwtToken: JwtToken = jwtDecode(value, { header: false });
		decodedJwtToken.token = value;
		cookies.set(getEnvValue(EnvKeys.JwtCookieKey), decodedJwtToken);
	};

	/**
	 * Utility function to remove the JWT Token Cookie
	 */
	const unsetJwtTokenCookie = (): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookies.remove(getEnvValue(EnvKeys.JwtCookieKey));
	};

	/**
	 * Utility function to return the Refresh Token Cookie
	 * @returns RefreshToken object
	 */
	const getRefreshTokenCookie = (): RefreshToken => {
		const cookies = new Cookies(null, { path: "/" });
		const foundRefreshCookie: RefreshToken = cookies.get(getEnvValue(EnvKeys.RefreshCookieKey));
		return foundRefreshCookie;
	};

	/**
	 * Utility function to set the Refresh Token Cookie
	 * @param value RefreshToken object
	 */
	const setRefreshTokenCookie = (value: RefreshToken): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookies.set(getEnvValue(EnvKeys.RefreshCookieKey), value);
	};

	/**
	 * Utility function to remove the Refresh Token Cookie
	 */
	const unsetRefreshTokenCookie = (): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookies.remove(getEnvValue(EnvKeys.RefreshCookieKey));
	};

	/**
	 * Utility function to return the User object Cookie
	 * @returns User object
	 */
	const getUserCookie = (): User => {
		const cookies = new Cookies(null, { path: "/" });
		const foundUser: User = cookies.get(getEnvValue(EnvKeys.UserCookieKey));
		return foundUser;
	};

	/**
	 * Utility function to set the User object Cookie
	 * @param value User object
	 */
	const setUserCookie = (value: User): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookies.set(getEnvValue(EnvKeys.UserCookieKey), value);
	};

	/**
	 * Utility function to remove the User Cookie
	 */
	const unsetUserCookie = (): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookies.remove(getEnvValue(EnvKeys.UserCookieKey));
	};

	/**
	 * Utility function to set the User object, JWT Token, and Refresh Token Cookie
	 * @param user User object
	 * @param jwtToken JWT Token string
	 * @param refreshToken RefreshToken object
	 */
	const setCookies = (user: User, jwtToken: string, refreshToken: RefreshToken): void => {
		setJwtTokenCookie(jwtToken);
		setRefreshTokenCookie(refreshToken);
		setUserCookie(user);
	};

	/**
	 * Handles fetching the User object from the MonoRepo API
	 * @param jwtToken JWT Token String
	 */
	const handleUserFetch = async (jwtToken: string): Promise<void> => {
		console.info("Refreshing User...");
		try {
			const response: AuthResponse = await getCurrentUser();
			const foundUser: MonoUser | undefined = response.getUser();
			if (foundUser) {
				const newUser: User = convertMonoUserToClaimsUser(foundUser);
				setUserCookie(newUser);
			}
		} catch (err) {
			console.error((err as RpcError).message);
			throw err;
		}
	};

	///
	/// HELPERS
	///

	/**
	 * Helper function to convert the MonoRepo Refresh Token into the Claims variant
	 * @param monoToken The RefreshToken object returned from the MonoRepo
	 * @returns Claims RefreshToken object
	 */
	const convertMonoRefreshTokenToClaimsToken = (monoToken: MonoRefreshToken): RefreshToken => {
		const newRefreshToken: RefreshToken = {
			expires: monoToken.getExpires(),
			issuedAt: monoToken.getIssuedAt(),
			token: monoToken.getToken()
		};

		return newRefreshToken;
	};

	/**
	 * Helper function to convert the MonoRepo User object into the Claims variant
	 * @param monoUser The User object returned from the MonoRepo
	 * @returns Claims User object
	 */
	const convertMonoUserToClaimsUser = (monoUser: MonoUser): User => {
		const newUser: User = {
			email: monoUser.getEmail(),
			id: monoUser.getId(),
			name: monoUser.getName(),
			username: monoUser.getUsername(),
			role: monoUser.getRole(),
			externalId: monoUser.getExternalId()
		};

		return newUser;
	};

	///
	/// PUBLIC
	///

	/**
	 * Handles refreshing the JWT Token. Also updates the RefreshToken returned from the MonoRepo
	 * Will also update the User cookie
	 */
	const handleJwtRefresh = async (): Promise<void> => {
		console.info("Refreshing tokens...");
		const foundUser: User | undefined = getUser();
		const foundRefreshToken: RefreshToken = getRefreshTokenCookie();

		if (foundUser) {
			try {
				const response: RefreshTokenResponse = await refreshToken(foundUser.id, foundRefreshToken.token);

				const returnedRefreshToken: MonoRefreshToken | undefined = response.getRefreshToken();
				if (returnedRefreshToken) {
					const newRefreshToken: RefreshToken = convertMonoRefreshTokenToClaimsToken(returnedRefreshToken);
					setJwtTokenCookie(response.getJwt());
					setRefreshTokenCookie(newRefreshToken);

					await handleUserFetch(response.getJwt());
				}
			} catch (err) {
				if (err instanceof RpcError) {
					console.error((err as RpcError).message);
				}
				removeCookies();
				throw err;
			}
		}
	};

	/**
	 * Handles processing the LoginResponse from the MonoRepo, updating the
	 * User, JWT, and Refresh Token Cookies
	 * @param authResponse LoginResponse returned from MonoRepo
	 */
	const setUser = (authResponse: LoginResponse): void => {
		const responseUser: MonoUser | undefined = authResponse.getUser();
		const responseRefreshToken: MonoRefreshToken | undefined = authResponse.getRefreshToken();

		if (responseUser && responseRefreshToken) {
			const newUser: User = convertMonoUserToClaimsUser(responseUser);
			const newRefreshToken: RefreshToken = convertMonoRefreshTokenToClaimsToken(responseRefreshToken);

			setCookies(newUser, authResponse.getJwt(), newRefreshToken);
		}
	};

	/**
	 * Utility function to return the User Cookie object
	 * @returns User object or Undefined
	 */
	const getUser = (): User | undefined => {
		const foundCookies: ClaimsCookies | undefined = getCookies();

		if (foundCookies) {
			return foundCookies.user;
		}
	};

	/**
	 * Utility function to return all Cookies
	 * @returns ClaimsCookies object or Undefined
	 */
	const getCookies = (): ClaimsCookies | undefined => {
		const foundCookies: ClaimsCookies = {
			jwtToken: getJwtTokenCookie(),
			refreshToken: getRefreshTokenCookie(),
			user: getUserCookie()
		};
		return foundCookies;
	};

	/**
	 * Utility function to return if the user has one of these roles
	 * @param roles List of UserRoles to check
	 * @returns boolean
	 */
	const hasRole = (roles: UserRole[]): boolean => {
		const user = getUser();
		return user?.role?.split(",").some((role) => roles.includes(role as UserRole)) || false;
	};

	/**
	 * Utility function to remove all Cookies
	 */
	const removeCookies = (): void => {
		const cookies = new Cookies(null, { path: "/" });
		cookieKeys.forEach((key: string) => cookies.remove(key));
	};

	return {
		getUser,
		setUser,
		hasRole,
		getCookies,
		removeCookies,
		handleJwtRefresh
	};
};
