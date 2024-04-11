import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import Router from "../../Router";
import * as authApi from "../../utils/api/auth";
import {
	LoginResponse,
	RefreshToken,
	RefreshTokenResponse,
	User
} from "../../utils/api/protos/messages/auth.message_pb";
import { ChakraProvider } from "@chakra-ui/react";
import { RpcError } from "grpc-web";
import { JwtToken } from "../../utils/types";
import sign from "jwt-encode";

describe("<LoginPage /> tests", () => {
	// We don't want to blow up the output with console chatter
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
		const expiry: number = inSevenDays.getTime();

		return expiry;
	};

	/**
	 * Helper function to generate a jest spy for the login API call
	 * @param usernameValue Valid username to check for
	 * @param passwordValue Valid password to check for
	 * @returns Jest spyOn instance
	 */
	const getLoginSpy = (usernameValue: string, passwordValue: string, useValidJwt: boolean) => {
		const loginSpy = jest.spyOn(authApi, "login_ad");
		loginSpy.mockImplementation(async (username: string, password: string): Promise<LoginResponse | never> => {
			if (username === usernameValue && password === passwordValue) {
				const expiry = getDateByOffset(7);
				const refToken: RefreshToken = new RefreshToken();
				refToken.setExpires(expiry);
				refToken.setIssuedAt(5);
				refToken.setToken(
					"XhvXElXPVo6Q9X8gzSaD6d8Ei3HmgLjQqUjtBuFpRkuCQ9HbMEA1UROrHhqhLSCNHL2bt92cGAfWOGvCaJScGO42p9TKjfx1qNP9RbusjACgldFYRdNTcHQtERCUqFDKPNyvaByCro8fNUEbLZ0IwoctTmq8By423MBRYR0xPqI2IzgkxVXKz1EjFNDnhKzYb29ghpWvRdAiKIHO5RAbm8Pse4vl0tgSZBW6fUMt4qUS3Ncgq9WlZ8whTZGMajQ7"
				);

				const dummyUser: User = new User();
				dummyUser.setEmail("email");
				dummyUser.setId(5);
				dummyUser.setName("name");
				dummyUser.setUsername("username");

				const retValue: LoginResponse = new LoginResponse();
				if (useValidJwt) {
					retValue.setJwt(generateValidJwt());
				} else {
					retValue.setJwt(
						"eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJhdXRoZW50aWNhdGlvbiIsInN1YiI6IjEiLCJpYXQiOjE3MDc0MzYzNDcsImV4cCI6MTcwNzQzOTk0NywiZW1haWwiOiJ0ZXN0QHRlc3QuY29tIn0.Ha9r1vIbSYah_jsQwSAPvCjeuhG0ulRyOg2e7VthvUs"
					);
				}
				retValue.setRefreshToken(refToken);
				retValue.setUser(dummyUser);

				return retValue;
			} else throw new RpcError(2, "error", {});
		});

		// We will not be handling dynamically generating valid JWT Tokens
		// Therefore we need to mock out the refresh call as well
		jest
			.spyOn(authApi, "refreshToken")
			.mockImplementation(async (userId: number, token: string): Promise<RefreshTokenResponse> => {
				return {} as RefreshTokenResponse;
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
		const loginSpy = getLoginSpy(usernameValue, passwordValue, true);
		render(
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
		expect(loginSpy).toHaveBeenCalled();

		const errorToast = await screen.findByText("Error");
		expect(errorToast).not.toBeNull();

		const newSubmitBtn = screen.getByTestId(submitBtnTestId);
		expect(newSubmitBtn).not.toBeNull();
	});
});
