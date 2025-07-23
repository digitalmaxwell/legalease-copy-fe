import { useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { loginWithAzureToken } from "../utils/api/auth";
import { useAuth } from "./useAuth";
import useClaimsToast from "./useToast";
import { UserRole } from "../utils/consts";
import { RouterPathMapping } from "../Router";

export function useAzureLogin() {
	const { instance, accounts } = useMsal();
	const navigate = useNavigate();
	const location = useLocation();
	const { setUser, getUser } = useAuth();
	const toast = useClaimsToast();
	const hasProcessedAuth = useRef(false);

	useEffect(() => {
		// Do nothing if on /auth/callback
		if (location.pathname === "/auth/callback") {
			return;
		}

		// Prevent infinite loops by checking if we've already processed authentication
		if (hasProcessedAuth.current) {
			console.log("useAzureLogin: Authentication already processed, skipping...");
			return;
		}

		// Check if user is already authenticated via traditional login
		const existingUser = getUser();
		if (existingUser) {
			console.log("useAzureLogin: User already authenticated via traditional login, skipping Azure auth...");
			return;
		}

		const handleAuthentication = async () => {
			try {
				// Get the active account (set by AuthRedirect component)
				const account = accounts[0] ?? instance.getActiveAccount();

				if (!account) {
					console.log("No authenticated account found - user needs to sign in");
					return;
				}

				// Mark as processed to prevent infinite loops
				hasProcessedAuth.current = true;

				// Try to get a token silently
				const tokenResponse = await instance.acquireTokenSilent({
					account,
					scopes: ["openid", "profile", "email"]
				});
				// Call our API with the Azure token
				const response = await loginWithAzureToken(tokenResponse.idToken);
				setUser(response);

				// Navigate to appropriate page
				const lastVisitedPage = localStorage.getItem("lastVisitedPage");
				let destination;

				if (
					lastVisitedPage &&
					lastVisitedPage !== "/login" &&
					!lastVisitedPage.includes("login") &&
					lastVisitedPage !== "/index"
				) {
					destination = lastVisitedPage;
					localStorage.removeItem("lastVisitedPage");
				} else {
					// Default navigation based on role
					destination = response.getUser()?.getRole()?.split(",").includes(UserRole.Provider)
						? RouterPathMapping.AttorneyCases
						: RouterPathMapping.ClaimsIndexDefault;
				}

				console.log("Navigating to:", destination);
				navigate(destination, { replace: true });
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
			} catch (error: any) {
				console.error("Azure authentication failed:", error);

				// Reset the flag on error so user can try again
				hasProcessedAuth.current = false;

				// If it's an interaction required error, don't show toast (user just needs to sign in)
				if (error?.name !== "InteractionRequiredAuthError") {
					toast(undefined, "Microsoft sign-in failed. Please try again.", "error");
				}
			}
		};

		handleAuthentication();
	}, [instance, accounts, navigate, setUser, toast, getUser, location.pathname]);
}
