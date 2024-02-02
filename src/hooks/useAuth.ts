import { useCookies } from "react-cookie"
import { jwtDecode } from "jwt-decode";
import { RpcError } from "grpc-web";

// Utils
import { ClaimsCookies, JwtToken, RefreshToken, User } from "../utils/types";
import { AuthResponse, LoginResponse, User as MonoUser, RefreshTokenResponse } from "../utils/api/protos/auth_pb";
import { RefreshToken as MonoRefreshToken } from "../utils/api/protos/auth_pb";
import { EnvKeys } from "../utils/consts";
import { getCurrentUser, refreshToken } from "../utils/api/auth";

// Hooks
import useClaimsToast from "./useToast";

interface IAuth {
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
 * Helper function to pull values from ENV
 * @param key The ENV Key to pull
 * @returns Corresponding value or empty string
 */
const getEnvValue = (key: EnvKeys): string => {
    switch(key) {
        case EnvKeys.JwtCookieKey:
            return process.env.REACT_APP_JWT_COOKIE_KEY ?? "";
        case EnvKeys.RefreshCookieKey:
            return process.env.REACT_APP_REFRESH_COOKIE_KEY ?? "";
        case EnvKeys.UserCookieKey:
            return process.env.REACT_APP_USER_COOKIE_KEY ?? "";
        default: return "";
    }
};

/**
 * Claims Hook to handle Authentication.
 * Handles setting, getting, removing, and updates to User object, JWT, and Refresh Tokens
 */
export const useAuth = (): IAuth => {
    // Properties
    const cookieKeys: Array<string> = Object.values(EnvKeys)
        .map((k: string | EnvKeys) => getEnvValue(k as EnvKeys))
        .filter((k: string) => k.length !== 0);

    // Hooks
    const toast = useClaimsToast();
    const [ cookies, setCookie, removeCookie ] = useCookies(cookieKeys);
    
    /**
     * Utility function to return the JWT Token Cookie
     * @returns JwtToken object
     */
    const getJwtTokenCookie = (): JwtToken => {
        const foundJwtCookie: JwtToken = cookies[getEnvValue(EnvKeys.JwtCookieKey)];
        return foundJwtCookie;
    }

    /**
     * Utility function to set the JWT Token Cookie
     * Handles decoding the JWT into an object
     * @param value JWT Token string
     */
    const setJwtTokenCookie = (value: string): void => {
        // Decode the token so we can get some useful information from it
        const decodedJwtToken: JwtToken = jwtDecode(value, { header: false });
        decodedJwtToken.token = value;
        setCookie(getEnvValue(EnvKeys.JwtCookieKey), decodedJwtToken);
    }

    /**
     * Utility function to return the Refresh Token Cookie
     * @returns RefreshToken object
     */
    const getRefreshTokenCookie = (): RefreshToken => {
        const foundRefreshCookie: RefreshToken = cookies[getEnvValue(EnvKeys.RefreshCookieKey)];
        return foundRefreshCookie;
    }

    /**
     * Utility function to set the Refresh Token Cookie
     * @param value RefreshToken object
     */
    const setRefreshTokenCookie = (value: RefreshToken): void => {
        setCookie(getEnvValue(EnvKeys.RefreshCookieKey), value);
    }

    /**
     * Utility function to return the User object Cookie
     * @returns User object
     */
    const getUserCookie = (): User => {
        const foundUser: User = cookies[getEnvValue(EnvKeys.UserCookieKey)];
        return foundUser;
    }

    /**
     * Utility function to set the User object Cookie
     * @param value User object
     */
    const setUserCookie = (value: User): void => {
        setCookie(getEnvValue(EnvKeys.UserCookieKey), value);
    }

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
    }

    /**
     * Handles fetching the User object from the MonoRepo API
     * @param jwtToken JWT Token String
     */
    const handleUserFetch = async (jwtToken: string): Promise<void> => {
        toast("Refreshing User...", undefined, "info", 2000);
        try {
            const response: AuthResponse | void = await getCurrentUser(jwtToken);
            if (response) {
                const foundUser: MonoUser | undefined = response.getUser();
                if (foundUser) {
                    const newUser: User = convertMonoUserToClaimsUser(foundUser);
                    setUserCookie(newUser);
                }
            }
        } catch(err) {
            toast("Error", (err as RpcError).message, "error");
        }
    }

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
    }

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
            username: monoUser.getUsername()
        };

        return newUser;
    }

    ///
    /// PUBLIC
    ///

    /**
     * Handles refreshing the JWT Token. Also updates the RefreshToken returned from the MonoRepo
     * Will also update the User cookie
     */
    const handleJwtRefresh = async (): Promise<void> => {
        toast("Refreshing Tokens...", undefined, "info", 2000);
        const foundUser: User | undefined = getUser();
        const foundRefreshToken: RefreshToken = getRefreshTokenCookie();

        if (foundUser) {
            try {
                const response: RefreshTokenResponse | void = await refreshToken(foundUser.id, foundRefreshToken.token);
                
                if (response) {
                    const returnedRefreshToken: MonoRefreshToken | undefined = response.getRefreshToken();
                    if (returnedRefreshToken) {
                        const newRefreshToken: RefreshToken = convertMonoRefreshTokenToClaimsToken(returnedRefreshToken);
                        setJwtTokenCookie(response.getJwt());
                        setRefreshTokenCookie(newRefreshToken);

                        await handleUserFetch(response.getJwt());
                    }
                }
            } catch(err) {
                toast("Error", (err as RpcError).message, "error");
            }
        }
    }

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
    }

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
    }

    /**
     * Utility function to remove all Cookies
     */
    const removeCookies = (): void => {
        cookieKeys.forEach((key: string) => removeCookie(key));
    }

    return {
        getUser, setUser,
        getCookies, removeCookies,
        handleJwtRefresh
    };
};
