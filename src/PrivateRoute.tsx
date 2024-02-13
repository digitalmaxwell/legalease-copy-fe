import { FunctionComponent, ReactElement, useCallback, useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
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
	const { getCookies, handleJwtRefresh } = useAuth();
	const cookies: ClaimsCookies | undefined = getCookies();
	const toast = useClaimsToast();
	const navigate = useNavigate();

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
		if (convertUnixTimestampToLocalDate(cookies.refreshToken.expires) < utcNow()) return true;

		return false;
	}, [cookies]);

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

	useEffect(() => {
		// Handles refreshing the JWT/Refresh Tokens
		const refreshWrapper = async () => {
			try {
				setIsLoading(true);
				await handleJwtRefresh();
			} catch (err) {
				toast("Error", (err as RpcError).message, "error");
			} finally {
				setIsLoading(false);
			}
		};

		if (shouldLoginAgain()) {
			navigate("/login");
		} else if (shouldRefreshJwt()) {
			refreshWrapper();
		}
	}, [handleJwtRefresh, toast, shouldRefreshJwt, setIsLoading, navigate, shouldLoginAgain]);

	/**
	 * Handles determining whether the user has valid authn
	 * @returns
	 */
	const isAuthenticated = (): ReactElement => {
		if (isLoading) {
			return <LoadingSpinner />;
		} else return <Outlet context={{ user: cookies?.user }} />;
	};

	return isAuthenticated();
};

export default PrivateRoute;
