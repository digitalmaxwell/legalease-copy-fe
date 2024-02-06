import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { RpcError } from "grpc-web";

// Hooks
import { useAuth } from "./hooks/useAuth";

// Utils
import { ClaimsCookies } from "./utils/types";
import { convertUnixTimestampToLocalDate } from "./utils/helpers";

// Components
import LoadingSpinner from "./shared/LoadingSpinner/LoadingSpinner";
import useClaimsToast from "./hooks/useToast";

interface PrivateRouteProps {}

/**
 * Handles validating users are authenticated to protect private routes
 */
const PrivateRoute: FunctionComponent<PrivateRouteProps> = (props: PrivateRouteProps): ReactElement => {
	// State
	const [isLoading, setIsLoading] = useState<boolean>(false);

	// Hooks
	const { getCookies, handleJwtRefresh } = useAuth();
	const cookies: ClaimsCookies | undefined = getCookies();
	const toast = useClaimsToast();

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
		if (isLoading) {
			return <LoadingSpinner />;
		} else if (shouldLoginAgain()) {
			return <Navigate to={"/login"} />;
		} else if (shouldRefreshJwt()) {
			if (!isLoading) setIsLoading(true);
			return <LoadingSpinner />;
		} else return <Outlet context={{ user: cookies?.user }} />;
	};

	useEffect(() => {
		// Handles refreshing the JWT/Refresh Tokens
		if (isLoading) {
			const refreshWrapper = async () => {
				try {
					await handleJwtRefresh();
				} catch (err) {
					toast("Error", (err as RpcError).message, "error");
				} finally {
					setIsLoading(false);
				}
			};
			refreshWrapper();
		}
		// Don't enable this rule, adding the dependency will cause
		// a double fire that refreshes the token twice. Bad stuff
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isLoading]);

	return isAuthenticated();
};

export default PrivateRoute;
