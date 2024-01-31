import { FunctionComponent, ReactElement, useEffect } from "react";
import { useAuth } from "./hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { ClaimsCookies } from "./utils/types";
import { convertUnixTimestampToLocalDate } from "./utils/helpers";

interface PrivateRouteProps { }

const PrivateRoute: FunctionComponent<PrivateRouteProps> = (props: PrivateRouteProps): ReactElement => {
    const { getCookies, handleJwtRefresh } = useAuth();
    const cookies: ClaimsCookies | undefined = getCookies();

    const shouldLoginAgain = (): boolean => {
        // If cookies just aren't set
        if (!cookies) return true;
        if (!cookies.user) return true;
        if (!cookies.refreshToken) return true;
        if (!cookies.jwtToken) return true;
        // If refresh token has expired
        if (convertUnixTimestampToLocalDate(cookies.refreshToken.expires) < new Date()) return true;

        return false;
    }

    const shouldRefreshJwt = (): boolean => {
        if (cookies) {
            return convertUnixTimestampToLocalDate(cookies.jwtToken.expires) < new Date();
        }

        return true;
    }

    const isAuthenticated = (): ReactElement => {
        try {
            if (shouldLoginAgain()) {
                return (<Navigate to={"/login"} />);
            } else if (shouldRefreshJwt()) {
                handleJwtRefresh();
                return <Outlet context={{ user: cookies?.user }} />
            }  else return <Outlet context={{ user: cookies?.user }} />
        } catch(err) {
            console.error(err);
            return <Navigate to={"/error"} />;
        }
    }

    useEffect(() => {
        console.log("cookies changed...");
    }, [cookies]);

    return isAuthenticated();
};

export default PrivateRoute;
