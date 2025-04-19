import { FunctionComponent, ReactElement, useCallback, useEffect, useState } from "react";
import { Outlet, Navigate, useLocation, useNavigate } from "react-router-dom";
import { RpcError } from "grpc-web";

// Hooks
import { useAuth } from "./hooks/useAuth";

// Utils
import { ClaimsCookies } from "./utils/types";
import { convertUnixTimestampToLocalDate, utcNow } from "./utils/helpers";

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
	const { getCookies, handleJwtRefresh, removeCookies, setUser } = useAuth();
	const cookies: ClaimsCookies | undefined = getCookies();
	const toast = useClaimsToast();
	const location = useLocation();
	const navigate = useNavigate();

	// Check token expiration on navigation
	useEffect(() => {
		if (cookies?.refreshToken) {
			const refreshTokenExpires = convertUnixTimestampToLocalDate(cookies.refreshToken.expires);
			if (refreshTokenExpires < utcNow()) {
				removeCookies();
			}
		}
	}, [location, cookies?.refreshToken, removeCookies]);

	/**
	 * Utility function to determine whether we should redirect back to the login page
	 * Possible cases include manual routing without authn or an expired refresh token
	 * @returns True or False
	 */
	const shouldLoginAgain = useCallback((): boolean => {
		// If cookies just aren't set
		if (!cookies) return true;
		if (!cookies.user) return true;
		if (!cookies.refreshToken) return true;
		if (!cookies.jwtToken) return true;

		// If refresh token has expired
		const refreshTokenExpires = convertUnixTimestampToLocalDate(cookies.refreshToken.expires);
		if (refreshTokenExpires < utcNow()) return true;

		return false;
	}, [cookies]);

	const processLoginAgain = useCallback(() => {
		// Store the current URL to redirect back after login
		const currentPath = location.pathname + location.search;
		// Only store the path if it's not the login page and not the index page
		if (currentPath !== "/login" && currentPath !== "/index") {
			localStorage.setItem("lastVisitedPage", currentPath);
		}
		toast("Error", "Your session has expired. Please log in again.", "error", 4500, "session-expired", () => {
			removeCookies();
			setIsLoading(false);
			navigate("/login", { replace: true });
		});
	}, [location, removeCookies, toast, setIsLoading, navigate]);

	/**
	 * Utility function to determine whether we should refresh the JWT Token
	 * Possible case is when the JWT Token is expired
	 * @returns
	 */
	const shouldRefreshJwt = useCallback((): boolean => {
		if (cookies?.jwtToken?.exp) {
			const jwtExpirationDate = convertUnixTimestampToLocalDate(cookies.jwtToken.exp);
			return jwtExpirationDate < utcNow();
		}

		return true;
	}, [cookies]);

	// Check authentication status once on mount
	useEffect(() => {
		const checkAuth = async () => {
			setIsLoading(true);

			if (shouldRefreshJwt()) {
				try {
					await handleJwtRefresh();
				} catch (err) {
					toast("Error", (err as RpcError).message, "error");
				}
			}
			setIsLoading(false);
		};
		checkAuth();
	}, []);

	if (isLoading) {
		return <LoadingSpinner />;
	}
	if (shouldLoginAgain()) {
		processLoginAgain();
	}
	return <Outlet context={{ user: cookies?.user }} />;
};

export default PrivateRoute;
