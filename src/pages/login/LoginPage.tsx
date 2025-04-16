import { Button, Flex, FormControl, Heading, HStack, Input, Link } from "@chakra-ui/react";
import React, { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Components
import { MainPageCard } from "../../shared/layout/index.styles";

// Images
import logo from "../../assets/images/logo.png";

// Utils
import { RouterPathMapping } from "../../Router";
import { login, login_ad } from "../../utils/api/auth";
import { LoginResponse } from "../../utils/api/protos/messages/auth.message_pb";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";
import { UserRole } from "../../utils/consts";
import ClaimHyperlink from "../../shared/DetailElement/Elements/ClaimHyperlink";

interface LoginPageProps {}

const LoginPage: FunctionComponent<LoginPageProps> = (props: LoginPageProps): ReactElement => {
	// State
	const [username, setUsername] = useState<string>("");
	const [password, setPassword] = useState<string>("");
	const [isLoading, setIsLoading] = useState<boolean>(false);

	// Hooks
	const navigate = useNavigate();
	const { getUser, setUser } = useAuth();
	const user = getUser();
	const toast = useClaimsToast();

	/**
	 * Handles updating username/password state variables
	 * @param event Input Changed Event
	 * @param delegate The React State Update function
	 */
	const handleFieldUpdate = (
		event: React.ChangeEvent<HTMLInputElement>,
		delegate: React.Dispatch<React.SetStateAction<string>>
	): void => {
		delegate(event.target.value);
	};

	/**
	 * Handles submitting the login form when the Enter key is pressed
	 * @param event The Key Down Event
	 */
	const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
		if (event.key.toLowerCase() === "enter") handleLogin();
	};

	/**
	 * Handles the login process. Will catch errors and display error toast messages
	 */
	const handleLogin = async (): Promise<void> => {
		setIsLoading(true);

		let response: LoginResponse;
		let error = null;
		// First, try the internal user login
		try {
			response = await login(username, password);
			setUser(response);
		} catch (err) {
			console.error("Internal login failed: " + err);
			// Second, try the AD user login if first login failed
			try {
				response = await login_ad(username, password);
				setUser(response);
			} catch (err) {
				error = err;
			}
		}
		if (error) {
			console.error("AD login failed: " + error);
			toast(undefined, "Username or password is incorrect, please try again", "error");
		}
		setIsLoading(false);
	};

	/**
	 * Hook responsible for navigating away from the page when a User object is found
	 * Will also reroute if manually navigated to, so this page is only available for
	 * unauthenticated users
	 */
	useEffect(() => {
		if (user) {
			if (user.role?.split(",").includes(UserRole.Provider)) {
				navigate(RouterPathMapping.AttorneyCases);
			} else {
				navigate(RouterPathMapping.Root);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [user]);

	return (
		<Flex flexDirection={"column"} justifyContent="center" alignItems={"center"} p={7} w="100%">
			<img src={logo} alt={"logo"} />
			<MainPageCard mt={6}>
				<Heading mb={"5"} textAlign="center" color="secondary">
					Sign In
				</Heading>
				<Flex flexDirection={"column"} alignItems="center">
					<FormControl maxW={400}>
						<Input
							variant="mainInput"
							type="text"
							id="username"
							data-testid="username-input"
							placeholder="Username"
							value={username}
							disabled={isLoading}
							onKeyDown={(e) => handleInputKeyDown(e)}
							onChange={(e) => handleFieldUpdate(e, setUsername)}
						/>
					</FormControl>
					<FormControl maxW={400} my={3}>
						<Input
							variant="mainInput"
							id="password"
							data-testid="password-input"
							type="Password"
							placeholder="Password"
							value={password}
							disabled={isLoading}
							onKeyDown={(e) => handleInputKeyDown(e)}
							onChange={(e) => handleFieldUpdate(e, setPassword)}
						/>
					</FormControl>
					<Button
						type="submit"
						data-testid="submit-login"
						colorScheme="orange"
						minW={200}
						mt={5}
						isLoading={isLoading}
						onClick={() => handleLogin()}>
						Login
					</Button>
					<HStack>
						<ClaimHyperlink
							isExternal={false}
							linkHref={RouterPathMapping.ForgotPassword}
							linkText="Forgot Password?"
						/>
					</HStack>
				</Flex>
			</MainPageCard>
		</Flex>
	);
};

export default LoginPage;
