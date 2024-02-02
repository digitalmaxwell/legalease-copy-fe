import { FunctionComponent, ReactElement, useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { ClaimsCookies } from "./utils/types";
import { convertUnixTimestampToLocalDate } from "./utils/helpers";

interface PrivateRouteProps { }

/**
 * Handles validating users are authenticated to protect private routes
 */
const PrivateRoute: FunctionComponent<PrivateRouteProps> = (props: PrivateRouteProps): ReactElement => {
    // State

    // Hooks
    const { getCookies, handleJwtRefresh } = useAuth();
    const cookies: ClaimsCookies | undefined = getCookies();

    /**
     * Utility function to determine whether we should redirect back to the login page
     * Possible cases include manual routing without authn or an expired refresh token
     * @returns True or False
     */
    const shouldLoginAgain = (): boolean => {
        // If cookies just aren't set
        if (!cookies) return true;
        if (!cookies.user) return true;
        if (!cookies.refreshToken) return true;
        if (!cookies.jwtToken) return true;
        // If refresh token has expired
        if (convertUnixTimestampToLocalDate(cookies.refreshToken.expires) < new Date()) return true;

        return false;
    };

    /**
     * Utility function to determine whether we should refresh the JWT Token
     * Possible case is when the JWT Token is expired
     * @returns 
     */
    const shouldRefreshJwt = (): boolean => {
        if (cookies) {
            return convertUnixTimestampToLocalDate(cookies.jwtToken.expires) < new Date();
        }

        return true;
    };

    /**
     * Handles determining whether the user has valid authn
     * @returns 
     */
    const isAuthenticated = (): ReactElement => {
        try {
            if (shouldLoginAgain()) {
                return (<Navigate to={"/login"} />);
            } else if (shouldRefreshJwt()) {
                // Refresh the JWT, it'll run in the background
                handleJwtRefresh();
                return <Outlet context={{ user: cookies?.user }} />
            }  else return <Outlet context={{ user: cookies?.user }} />
        } catch(err) {
            console.error(err);
            return <Navigate to={"/error"} />;
        }
    };

    return isAuthenticated();
};

export default PrivateRoute;
