import { render, actWrap } from "../../../utils/test-utils";
import { IAuth } from "../../../hooks/useAuth";
import Services from "./Services";

describe("Claim‑intake snapshots", () => {
	it("Services step renders correctly", async () => {
		let returnValue: IAuth = {
			getUser: jest.fn(),
			setUser: jest.fn(),
			hasRole: jest.fn(),
			getCookies: jest.fn(),
			removeCookies: jest.fn(),
			handleJwtRefresh: jest.fn()
		};
		jest.spyOn(require("../../../hooks/useAuth"), "useAuth").mockImplementation(() => returnValue);
		let fragment;

		await actWrap(async () => {
			const { asFragment } = render(
				<Services currentStep={2} handleStepClick={jest.fn()} handleStepPrevious={jest.fn()} />
			);
			fragment = asFragment();
		});

		expect(fragment).toMatchSnapshot();
	});
});
