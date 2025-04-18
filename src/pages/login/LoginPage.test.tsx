import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ChakraProvider } from "@chakra-ui/react";
import LoginPage from "./LoginPage";
import { useAuth } from "../../hooks/useAuth";
import { BrowserRouter } from "react-router-dom";

// Mock the useAuth hook
jest.mock("../../hooks/useAuth");

// Mock matchMedia for Chakra UI
Object.defineProperty(window, "matchMedia", {
	writable: true,
	value: jest.fn().mockImplementation((query) => ({
		matches: false,
		media: query,
		onchange: null,
		addListener: jest.fn(),
		removeListener: jest.fn(),
		addEventListener: jest.fn(),
		removeEventListener: jest.fn(),
		dispatchEvent: jest.fn()
	}))
});

// Mock the router
const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
	...jest.requireActual("react-router-dom"),
	useNavigate: () => mockNavigate
}));

// Mock the toast function
jest.mock("../../hooks/useToast", () => ({
	__esModule: true,
	default: () => jest.fn()
}));

describe("<LoginPage /> tests", () => {
	const mockSetUser = jest.fn();

	beforeEach(() => {
		// Reset all mocks before each test
		jest.clearAllMocks();

		// Setup default mock implementations
		(useAuth as jest.Mock).mockReturnValue({
			getUser: jest.fn(),
			setUser: mockSetUser
		});
	});

	it("user can login", async () => {
		// Arrange
		const mockLoginResponse = {
			getUser: () => ({
				getId: () => 1,
				getEmail: () => "test@example.com",
				getName: () => "Test User",
				getUsername: () => "testuser",
				getRole: () => "Admin",
				getExternalId: () => "123"
			}),
			getJwt: () => "mock.jwt.token",
			getRefreshToken: () => ({
				getToken: () => "mock.refresh.token",
				getExpires: () => 3600,
				getIssuedAt: () => Date.now() / 1000
			})
		};

		// Mock both login functions
		const loginSpy = jest
			.spyOn(require("../../utils/api/auth"), "login")
			.mockRejectedValue(new Error("Internal login failed"));
		const loginAdSpy = jest.spyOn(require("../../utils/api/auth"), "login_ad").mockResolvedValue(mockLoginResponse);

		render(
			<ChakraProvider>
				<BrowserRouter>
					<LoginPage />
				</BrowserRouter>
			</ChakraProvider>
		);

		// Act
		const usernameInput = screen.getByTestId("username-input");
		const passwordInput = screen.getByTestId("password-input");
		const loginButton = screen.getByTestId("submit-login");

		// Update form fields and click login button
		fireEvent.change(usernameInput, { target: { value: "testuser" } });
		fireEvent.change(passwordInput, { target: { value: "password123" } });
		fireEvent.click(loginButton);

		// Assert
		await waitFor(() => {
			expect(loginSpy).toHaveBeenCalledWith("testuser", "password123");
		});
		await waitFor(() => {
			expect(loginAdSpy).toHaveBeenCalledWith("testuser", "password123");
		});
		await waitFor(() => {
			expect(mockSetUser).toHaveBeenCalledWith(mockLoginResponse);
		});
	});

	it("incorrect login provides error", async () => {
		// Arrange
		const mockError = new Error("Invalid credentials");
		const loginSpy = jest.spyOn(require("../../utils/api/auth"), "login").mockRejectedValue(mockError);
		const loginAdSpy = jest.spyOn(require("../../utils/api/auth"), "login_ad").mockRejectedValue(mockError);

		render(
			<ChakraProvider>
				<BrowserRouter>
					<LoginPage />
				</BrowserRouter>
			</ChakraProvider>
		);

		// Act
		const usernameInput = screen.getByTestId("username-input");
		const passwordInput = screen.getByTestId("password-input");
		const loginButton = screen.getByTestId("submit-login");

		// Update form fields and click login button
		fireEvent.change(usernameInput, { target: { value: "wronguser" } });
		fireEvent.change(passwordInput, { target: { value: "wrongpass" } });
		fireEvent.click(loginButton);

		// Assert
		await waitFor(() => {
			expect(loginSpy).toHaveBeenCalledWith("wronguser", "wrongpass");
		});
		await waitFor(() => {
			expect(loginAdSpy).toHaveBeenCalledWith("wronguser", "wrongpass");
		});
		await waitFor(() => {
			expect(mockSetUser).not.toHaveBeenCalled();
		});
	});
});
