import { render, actWrap } from "../../../utils/test-utils";
import Services from "./Services";

describe("Claim‑intake snapshots", () => {
	it("Services step renders correctly", async () => {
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
