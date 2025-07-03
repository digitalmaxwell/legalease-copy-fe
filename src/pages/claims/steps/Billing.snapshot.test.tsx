import { IAuth } from "../../../hooks/useAuth";
import { render, actWrap } from "../../../utils/test-utils";
import Billing from "./Billing";
import { User } from "../../../utils/types";

describe("Claim‑intake snapshots", () => {
	it("Billing step renders correctly", async () => {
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
				<Billing currentStep={1} handleStepClick={jest.fn()} handleStepPrevious={jest.fn()} />
			);
			fragment = asFragment();
		});

		expect(fragment).toMatchSnapshot();
	});
});
