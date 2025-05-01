import { render, actWrap } from "../../../utils/test-utils";
import Billing from "./Billing";

describe("Claim‑intake snapshots", () => {
	it("Billing step renders correctly", async () => {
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
