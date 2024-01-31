import { useCookies } from "react-cookie"
import { ClaimsCookies, JwtToken, RefreshToken, User } from "../utils/types";
import { AuthResponse, LoginResponse, User as MonoUser, RefreshTokenResponse } from "../utils/api/protos/auth_pb";
import { RefreshToken as MonoRefreshToken } from "../utils/api/protos/auth_pb";
import { EnvKeys } from "../utils/consts";
import { jwtDecode } from "jwt-decode";
import { getCurrentUser, refreshToken } from "../utils/api/auth";
import useClaimsToast from "./useToast";
import { RpcError } from "grpc-web";

interface IAuth {
    getUser: () => User | undefined;
    setUser: (authResponse: LoginResponse) => void;
    getCookies: () => ClaimsCookies | undefined;
    removeCookies: () => void;
    handleJwtRefresh: () => Promise<void>;
    DEBUG_expireJwt: () => void;
}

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
}

export const useAuth = (): IAuth => {
    const toast = useClaimsToast();

    const cookieKeys: Array<string> = Object.values(EnvKeys)
        .map((k: string | EnvKeys) => getEnvValue(k as EnvKeys))
        .filter((k: string) => k.length !== 0);
    const [ cookies, setCookie, removeCookie ] = useCookies(cookieKeys);
    

    const getJwtTokenCookie = (): JwtToken => {
        const foundJwtCookie: JwtToken = cookies[getEnvValue(EnvKeys.JwtCookieKey)];
        return foundJwtCookie;
    }

    const setJwtTokenCookie = (value: string): void => {
        const decodedJwtToken: JwtToken = jwtDecode(value, { header: false });
        decodedJwtToken.token = value;
        setCookie(getEnvValue(EnvKeys.JwtCookieKey), decodedJwtToken);
    }

    const getRefreshTokenCookie = (): RefreshToken => {
        const foundRefreshCookie: RefreshToken = cookies[getEnvValue(EnvKeys.RefreshCookieKey)];
        return foundRefreshCookie;
    }

    const setRefreshTokenCookie = (value: RefreshToken): void => {
        setCookie(getEnvValue(EnvKeys.RefreshCookieKey), value);
    }

    const getUserCookie = (): User => {
        const foundUser: User = cookies[getEnvValue(EnvKeys.UserCookieKey)];
        return foundUser;
    }

    const setUserCookie = (value: User): void => {
        setCookie(getEnvValue(EnvKeys.UserCookieKey), value);
    }

    const setCookies = (user: User, jwtToken: string, refreshToken: RefreshToken): void => {
        setJwtTokenCookie(jwtToken);
        setRefreshTokenCookie(refreshToken);
        setUserCookie(user);
    }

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

    const convertMonoRefreshTokenToClaimsToken = (monoToken: MonoRefreshToken): RefreshToken => {
        const newRefreshToken: RefreshToken = {
            expires: monoToken.getExpires(),
            issuedAt: monoToken.getIssuedAt(),
            token: monoToken.getToken()
        };

        return newRefreshToken;
    }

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

    const setUser = (authResponse: LoginResponse): void => {
        const responseUser: MonoUser | undefined = authResponse.getUser();
        const responseRefreshToken: MonoRefreshToken | undefined = authResponse.getRefreshToken();

        if (responseUser && responseRefreshToken) {
            const newUser: User = convertMonoUserToClaimsUser(responseUser);
            const newRefreshToken: RefreshToken = convertMonoRefreshTokenToClaimsToken(responseRefreshToken);
            
            setCookies(newUser, authResponse.getJwt(), newRefreshToken);
        }        
    };

    const getUser = (): User | undefined => {
        const foundCookies: ClaimsCookies | undefined = getCookies();

        if (foundCookies) {
            return foundCookies.user;
        }
    }

    const getCookies = (): ClaimsCookies | undefined => {
        const foundCookies: ClaimsCookies = {
            jwtToken: getJwtTokenCookie(),
            refreshToken: getRefreshTokenCookie(),
            user: getUserCookie()
        };
        return foundCookies;
    }

    const removeCookies = (): void => {
        cookieKeys.forEach((key: string) => removeCookie(key));
    }

    /// REMOVE THIS LATER
    const DEBUG_expireJwt = (): void => {
        const jwtToken = getJwtTokenCookie();
        jwtToken.expires = 5;
        setCookie(getEnvValue(EnvKeys.JwtCookieKey), jwtToken);

        const refreshToken = getRefreshTokenCookie();
        refreshToken.token = "5";
        setCookie(getEnvValue(EnvKeys.RefreshCookieKey), refreshToken);
    }

    return {
        getUser, setUser,
        getCookies, removeCookies,
        handleJwtRefresh,
        DEBUG_expireJwt
    };
};