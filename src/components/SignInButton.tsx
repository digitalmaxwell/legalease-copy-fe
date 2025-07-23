import { Button } from "@chakra-ui/react";
import { useMsal } from "@azure/msal-react";
import { InteractionStatus } from "@azure/msal-browser";
import microsoftLogo from "../assets/images/microfot-icon.png";
import logo from "../assets/images/logo.png";

export function SignInButton() {
	const { instance, inProgress } = useMsal();

	console.log("SignInButton: inProgress", inProgress);
	console.log("SignInButton: instance", instance);

	const handleSignIn = () => {
		// Only proceed if no interaction is in progress
		if (inProgress !== InteractionStatus.None) {
			console.log("SignInButton: Interaction in progress, cannot start login");
			return;
		}

		instance
			.loginRedirect({
				scopes: ["openid", "profile", "email"],
				redirectStartPage: window.location.href
			})
			.catch((error) => {
				console.error("SignInButton: Login redirect failed:", error);
			});
	};

	const isDisabled = inProgress !== InteractionStatus.None;

	return (
		<Button
			onClick={handleSignIn}
			colorScheme="blue"
			variant="outline"
			minW={200}
			mt={3}
			isDisabled={isDisabled}
			isLoading={inProgress === InteractionStatus.Login}
			display="flex"
			alignItems="center">
			<img src={microsoftLogo} alt="Microsoft logo" style={{ width: 20, height: 20, marginRight: 8 }} />
			{inProgress === InteractionStatus.Login ? "Signing in..." : "Log in with Microsoft"}
		</Button>
	);
}
