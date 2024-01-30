import { useCookies } from "react-cookie"
import { User } from "../utils/types";
import { LoginResponse, User as MonoUser } from "../utils/api/protos/auth_pb";
import { RefreshToken } from "../utils/api/protos/auth_pb";
import { createContext, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

interface IAuth {
    getUser: () => User | undefined;
    setUser: (authResponse: LoginResponse) => void;
    removeCookies: () => void;
}

interface ClaimsCookies {
    user: User;
    jwtToken: string;
    refreshToken: RefreshToken;
}

export const useAuth = (): IAuth => {
    const cookieKey: string = process.env.REACT_APP_COOKIE_KEY ?? "";
    const [ cookies, setCookie, removeCookie ] = useCookies([cookieKey]);
    // const [currentUser, setCurrentUser] = useState<User | undefined>();
    

    // const getJwtTokenCookie = (): string => {
    //     const foundJwtCookie: string = cookies[cookieKey];
    //     return foundJwtCookie;
    // }

    // const getRefreshTokenCookie = (): RefreshToken => {
    //     const foundRefreshCookie: RefreshToken = cookies[refreshCookieKey];
    //     return foundRefreshCookie;
    // }

    const getCookies = (): ClaimsCookies | undefined => {
        const foundCookies: ClaimsCookies = cookies[cookieKey];
        return foundCookies;
    }

    const removeCookies = (): void => {
        removeCookie(cookieKey);
        // removeCookie(refreshCookieKey);
    }

    const setCookies = (user: User, jwtToken: string, refreshToken: RefreshToken): void => {
        // setCookie(cookieKey, jwtToken);
        // setCookie(refreshCookieKey, refreshToken);
        setCookie(cookieKey, { user, jwtToken, refreshToken });
    }

    const setUser = (authResponse: LoginResponse): void => {
        const responseUser: MonoUser | undefined = authResponse.getUser();
        const responseRefreshToken: RefreshToken | undefined = authResponse.getRefreshToken();

        if (responseUser && responseRefreshToken) {
            const newUser: User = {
                email: responseUser.getEmail(),
                id: responseUser.getId(),
                name: responseUser.getName(),
                username: responseUser.getUsername()
            };
            // setCurrentUser(newUser);
            // setCookies(authResponse.getJwt(), responseRefreshToken);
            setCookies(newUser, authResponse.getJwt(), responseRefreshToken);
        }        
    };

    const getUser = (): User | undefined => {
        const foundCookies: ClaimsCookies | undefined = getCookies();

        if (foundCookies) {
            return foundCookies.user;
        }
    }
    // const userContext = createContext({ user: currentUser, updateUser: setUser});

    return { getUser, setUser, removeCookies };
};