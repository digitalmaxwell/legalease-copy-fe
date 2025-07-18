import { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../shared/LoadingSpinner/LoadingSpinner";

/**
 * Dedicated callback component that handles Azure AD authentication redirects.
 * This component should only be rendered at the /auth/callback route.
 */
export default function AuthRedirect() {
	const { instance } = useMsal();
	const navigate = useNavigate();

	useEffect(() => {
		const handleCallback = async () => {
			try {
				// Ensure MSAL is initialized before calling handleRedirectPromise
				await instance.initialize();

				const result = await instance.handleRedirectPromise();

				if (result?.account) {
					// Critical step: Set the active account
					instance.setActiveAccount(result.account);
				}

				// Navigate back to the main app
				navigate("/", { replace: true });
			} catch (error) {
				console.error("AuthRedirect: Error handling redirect", error);
				// Even on error, navigate back to avoid being stuck
				navigate("/", { replace: true });
			}
		};

		handleCallback();
	}, [instance, navigate]);

	return <LoadingSpinner />;
}
