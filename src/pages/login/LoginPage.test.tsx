import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Router from "../../Router";
import * as authApi from "../../utils/api/auth";
import { LoginResponse, RefreshToken, User } from "../../utils/api/protos/messages/auth.message_pb";
import { ChakraProvider } from "@chakra-ui/react";
import { RpcError } from "grpc-web";
import { JwtToken } from "../../utils/types";
import sign from "jwt-encode";
import exp from "constants";
import { UserRole } from "../../utils/consts";

describe("<LoginPage /> tests", () => {
	// Suppress console errors and info logs
	jest.spyOn(console, "error").mockImplementation(() => jest.fn());
	jest.spyOn(console, "info").mockImplementation(() => jest.fn());

	/**
	 * Utility function to generate a unix timestamp some date in the future
	 * @param days How many days in the future
	 * @returns Unix Timestamp
	 */
	const getDateByOffset = (days: number): number => {
		const now = new Date();
		const inSevenDays = new Date(new Date(now).setDate(now.getDate() + days));
		return inSevenDays.getTime();
	};

	/**
	 * Helper function to generate a jest spy for the login API call
	 * @param usernameValue Valid username to check for
	 * @param passwordValue Valid password to check for
	 * @returns Jest spyOn instance
	 */
	const getLoginSpy = (usernameValue: string, passwordValue: string, useValidJwt: boolean) => {
		const loginSpy = jest.spyOn(authApi, "login");
		loginSpy.mockImplementation(async (username: string, password: string): Promise<LoginResponse | never> => {
			if (username === usernameValue && password === passwordValue) {
				const expiry = getDateByOffset(7);
				const refToken: RefreshToken = new RefreshToken();
				refToken.setExpires(expiry);
				refToken.setIssuedAt(5);
				refToken.setToken("dummy-refresh-token");

				const dummyUser: User = new User();
				dummyUser.setEmail("email");
				dummyUser.setId(5);
				dummyUser.setName("name");
				dummyUser.setRole(UserRole.Admin);
				dummyUser.setUsername("username");

				const retValue: LoginResponse = new LoginResponse();
				retValue.setJwt(useValidJwt ? generateValidJwt() : "dummy-jwt");
				retValue.setRefreshToken(refToken);
				retValue.setUser(dummyUser);

				return retValue;
			} else {
				throw new RpcError(
					2,
					JSON.stringify({ error_code: "invalid_credentials", error_message: "Invalid username or password" }),
					{}
				);
			}
		});

		return loginSpy;
	};

	/**
	 * Utility function to generate a valid JWT String
	 * @returns JWT Token
	 */
	const generateValidJwt = (): string => {
		const secretKey: string = "coolsecrethere";
		const validJwtObject: JwtToken = {
			email: "test@test.com",
			exp: getDateByOffset(7),
			iat: getDateByOffset(0),
			iss: "authentication",
			sub: "user",
			token: "something"
		};

		return sign(validJwtObject, secretKey);
	};

	beforeEach(() => {
		// Clear cookies before each test
		document.cookie.split(";").forEach(function (c) {
			document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
		});
	});

	test("user can login", async () => {
		// Arrange
		const usernameValue: string = "user";
		const passwordValue: string = "test";
		const loginSpy = getLoginSpy(usernameValue, passwordValue, true);
		render(
			<ChakraProvider>
				<Router />
			</ChakraProvider>
		);

		// Act
		const usernameTestId: string = "username-input";
		const usernameInput = screen.getByTestId(usernameTestId);
		fireEvent.change(usernameInput, { target: { value: usernameValue } });

		const passwordTestId: string = "password-input";
		const passwordInput = screen.getByTestId(passwordTestId);
		fireEvent.change(passwordInput, { target: { value: passwordValue } });

		const submitBtnTestId: string = "submit-login";
		const submitBtn = screen.getByTestId(submitBtnTestId);
		fireEvent.click(submitBtn);

		// Assert
		expect(loginSpy).toHaveBeenCalled();

		await waitFor(() => {
			expect(screen.getByTestId("index-wrapper")).not.toBeNull();
		});
	});

	test("incorrect login provides error", async () => {
		// Arrange
		const usernameValue: string = "user";
		const passwordValue: string = "test";
		const errorMessage = "Username or password is incorrect, please try again";

		// Mock the login_ad function to return a parsed error message
		jest.spyOn(authApi, "login_ad").mockRejectedValue(errorMessage);

		const { container } = render(
			<ChakraProvider>
				<Router />
			</ChakraProvider>
		);

		// Act
		const usernameTestId: string = "username-input";
		const usernameInput = screen.getByTestId(usernameTestId);
		const badUsernameValue: string = "bogus";
		fireEvent.change(usernameInput, { target: { value: badUsernameValue } });

		const passwordTestId: string = "password-input";
		const passwordInput = screen.getByTestId(passwordTestId);
		const badPasswordValue: string = "user";
		fireEvent.change(passwordInput, { target: { value: badPasswordValue } });

		const submitBtnTestId: string = "submit-login";
		const submitBtn = screen.getByTestId(submitBtnTestId);
		fireEvent.click(submitBtn);

		// Assert
		await waitFor(() => {
			// Verify the error toast is displayed
			const errorToast = screen.getByText(errorMessage);
			expect(errorToast).not.toBeNull();
		});

		// Ensure the submit button is still visible (i.e., the form is not stuck in a loading state)
		const newSubmitBtn = screen.getByTestId(submitBtnTestId);
		expect(newSubmitBtn).not.toBeNull();
		console.log(newSubmitBtn);
	});
});
