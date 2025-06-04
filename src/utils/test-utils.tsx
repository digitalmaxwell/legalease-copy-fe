import { render, RenderOptions } from "@testing-library/react";
import { ReactElement } from "react";
import { ChakraProvider } from "@chakra-ui/react";
import { BrowserRouter } from "react-router-dom";
import { ClaimContext } from "../context-providers/claims-provider";
import { ClaimStatus } from "./consts";

// Stub‑out only what the component needs from the Claim context.
// You can expand this as you add more tests.
jest.mock("../context-providers/claims-provider", () => {
	// Import the actual ClaimContext
	const originalModule = jest.requireActual("../context-providers/claims-provider");

	return {
		// Return the actual ClaimContext with Provider/Consumer components
		ClaimContext: originalModule.ClaimContext,
		// Mock the hook to return mockClaimContextValue
		useClaim: () => mockClaimContextValue
	};
});

// Mock auth context
jest.mock("../hooks/useAuth", () => ({
	useAuth: () => ({
		hasRole: jest.fn().mockReturnValue(true),
		user: {}
	})
}));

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

// Create mock data for claim context
export const mockClaimContextValue = {
	claim: {
		claimId: 123,
		caseId: 456,
		member: {
			getId: jest.fn().mockReturnValue(789),
			getName: jest.fn().mockReturnValue("Test Member"),
			setId: jest.fn(),
			setName: jest.fn(),
			serializeBinary: jest.fn(),
			toObject: jest.fn(),
			getJsPbMessageId: jest.fn(),
			serializeBinaryExtensions: jest.fn(),
			readBinaryExtension: jest.fn(),
			toArray: jest.fn(),
			getExtension: jest.fn(),
			setExtension: jest.fn(),
			hasExtension: jest.fn(),
			clearExtension: jest.fn(),
			cloneMessage: jest.fn(),
			clone: jest.fn()
		},
		atty: {
			getId: jest.fn().mockReturnValue(12),
			getName: jest.fn().mockReturnValue("Test Attorney"),
			setId: jest.fn(),
			setName: jest.fn(),
			serializeBinary: jest.fn(),
			toObject: jest.fn(),
			getJsPbMessageId: jest.fn(),
			serializeBinaryExtensions: jest.fn(),
			readBinaryExtension: jest.fn(),
			toArray: jest.fn(),
			getExtension: jest.fn(),
			setExtension: jest.fn(),
			hasExtension: jest.fn(),
			clearExtension: jest.fn(),
			cloneMessage: jest.fn(),
			clone: jest.fn()
		},
		dateOfInitialConsultation: new Date("2023-01-01"),
		finalDateOfService: new Date("2023-02-01"),
		claimServices: [],
		documents: [],
		status: ClaimStatus.Draft
	},
	localClaim: {
		claimId: 123,
		caseId: 456,
		member: {
			getId: jest.fn().mockReturnValue(789),
			getName: jest.fn().mockReturnValue("Test Member"),
			setId: jest.fn(),
			setName: jest.fn(),
			serializeBinary: jest.fn(),
			toObject: jest.fn(),
			getJsPbMessageId: jest.fn(),
			serializeBinaryExtensions: jest.fn(),
			readBinaryExtension: jest.fn(),
			toArray: jest.fn(),
			getExtension: jest.fn(),
			setExtension: jest.fn(),
			hasExtension: jest.fn(),
			clearExtension: jest.fn(),
			cloneMessage: jest.fn(),
			clone: jest.fn()
		},
		atty: {
			getId: jest.fn().mockReturnValue(12),
			getName: jest.fn().mockReturnValue("Test Attorney"),
			setId: jest.fn(),
			setName: jest.fn(),
			serializeBinary: jest.fn(),
			toObject: jest.fn(),
			getJsPbMessageId: jest.fn(),
			serializeBinaryExtensions: jest.fn(),
			readBinaryExtension: jest.fn(),
			toArray: jest.fn(),
			getExtension: jest.fn(),
			setExtension: jest.fn(),
			hasExtension: jest.fn(),
			clearExtension: jest.fn(),
			cloneMessage: jest.fn(),
			clone: jest.fn()
		},
		dateOfInitialConsultation: new Date("2023-01-01"),
		finalDateOfService: new Date("2023-02-01"),
		claimServices: [],
		documents: [],
		status: ClaimStatus.Draft
	}, // Added mock Claim object to satisfy ClaimContextType
	benefits: [],
	localBenefits: [],
	benefitsList: [],
	isLoading: false,
	lgPolicyId: 123,
	claimCase: {
		getCaseid: jest.fn().mockReturnValue(456),
		setCaseid: jest.fn(),
		getLampcaseid: jest.fn().mockReturnValue(789),
		setLampcaseid: jest.fn(),
		hasLampcaseid: jest.fn().mockReturnValue(true),
		clearLampcaseid: jest.fn(),
		getMemberid: jest.fn().mockReturnValue(123),
		setMemberid: jest.fn(),
		getAttyid: jest.fn().mockReturnValue(456),
		setAttyid: jest.fn(),
		getProvidername: jest.fn().mockReturnValue("Provider Name"),
		setProvidername: jest.fn(),
		getProvideremail: jest.fn().mockReturnValue("provider@example.com"),
		setProvideremail: jest.fn(),
		getProvidercity: jest.fn().mockReturnValue("Provider City"),
		setProvidercity: jest.fn(),
		getProviderstate: jest.fn().mockReturnValue("Provider State"),
		setProviderstate: jest.fn(),
		getProviderzip: jest.fn().mockReturnValue("12345"),
		setProviderzip: jest.fn(),
		getClientnamefirst: jest.fn().mockReturnValue("John"),
		setClientnamefirst: jest.fn(),
		getClientnamelast: jest.fn().mockReturnValue("Doe"),
		setClientnamelast: jest.fn(),
		getClientgroupid: jest.fn().mockReturnValue("Group123"),
		setClientgroupid: jest.fn(),
		getClientemailaddress: jest.fn().mockReturnValue("client@example.com"),
		setClientemailaddress: jest.fn(),
		getIntakedate: jest.fn().mockReturnValue(Date.now()),
		setIntakedate: jest.fn(),
		getReferralaccepteddate: jest.fn().mockReturnValue(Date.now()),
		setReferralaccepteddate: jest.fn(),
		serializeBinary: jest.fn(),
		toObject: jest.fn(),
		getJsPbMessageId: jest.fn(),
		serializeBinaryExtensions: jest.fn(),
		readBinaryExtension: jest.fn(),
		toArray: jest.fn(),
		getExtension: jest.fn(),
		setExtension: jest.fn(),
		hasExtension: jest.fn(),
		clearExtension: jest.fn(),
		cloneMessage: jest.fn(),
		clone: jest.fn()
	},
	pendingDeletions: new Set<string>(),
	setIsLoading: jest.fn(),
	setLocalClaim: jest.fn(),
	setLgPolicyId: jest.fn(),
	handleClaimUpsert: jest.fn().mockResolvedValue(true),
	handleFetchClaim: jest.fn().mockResolvedValue({}),
	handleFetchCase: jest.fn().mockResolvedValue({
		getCaseid: jest.fn().mockReturnValue(456),
		getLampcaseid: jest.fn().mockReturnValue(789),
		getClientnamefirst: jest.fn().mockReturnValue("John"),
		getClientnamelast: jest.fn().mockReturnValue("Doe"),
		hasLampcaseid: jest.fn().mockReturnValue(true),
		getAttyid: jest.fn().mockReturnValue(123),
		getMemberid: jest.fn().mockReturnValue(456),
		serializeBinary: jest.fn(),
		toObject: jest.fn()
	}),
	handleDocumentAssociation: jest.fn().mockResolvedValue(undefined),
	handleDocumentDisassociation: jest.fn().mockResolvedValue(undefined),
	handleSubmitClaim: jest.fn().mockResolvedValue(undefined),
	handleServiceDelete: jest.fn().mockResolvedValue(undefined),
	handleRemoveDocument: jest.fn().mockResolvedValue({}),
	handleRecoverDocument: jest.fn().mockResolvedValue({}),
	handlePermanentlyRemoveDocument: jest.fn().mockResolvedValue({}),
	getServiceLabel: jest.fn().mockReturnValue("Test Service")
};

const AllProviders = ({ children }: { children: React.ReactNode }) => (
	<BrowserRouter>
		<ClaimContext.Provider value={mockClaimContextValue}>
			<ChakraProvider>{children}</ChakraProvider>
		</ClaimContext.Provider>
	</BrowserRouter>
);

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, "wrapper">) =>
	render(ui, { wrapper: AllProviders, ...options });

export * from "@testing-library/react";
export { customRender as render };

/**
 * A wrapper around React Testing Library's act function
 * to properly handle state updates in tests and avoid act warnings.
 * This should be used when testing any component that performs state updates.
 *
 * Usage:
 * await actWrap(() => {
 *   // code that causes state updates
 *   fireEvent.click(button);
 * });
 */
export const actWrap = async (callback: () => void | Promise<void>): Promise<void> => {
	// Using dynamic import to avoid issues with server-side rendering
	const { act } = await import("@testing-library/react");
	await act(async () => {
		await callback();
	});
};

// Mock token retrieval and provider API calls to prevent unauthenticated errors during tests
jest.mock("./helpers", () => {
	const originalModule = jest.requireActual("./helpers");
	return {
		__esModule: true,
		...originalModule,
		getApiToken: jest.fn(() => "test-token")
	};
});

jest.mock("./api/providers", () => {
	const providerMock = {
		getAttyid: () => 1,
		getNamefirst: () => "Test",
		getNamelast: () => "Attorney"
	};

	return {
		__esModule: true,
		getProvider: jest.fn().mockResolvedValue({
			getProvider: () => providerMock
		}),
		searchProviders: jest.fn().mockResolvedValue({
			getProvidersList: () => [providerMock]
		})
	};
});
