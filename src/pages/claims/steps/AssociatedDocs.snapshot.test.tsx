import { render, actWrap } from "../../../utils/test-utils";
import AssociateDocs from "./AssociateDocs";

describe("Claim‑intake snapshots", () => {
	it("AssociateDocs step renders correctly", async () => {
		let fragment;

		await actWrap(async () => {
			const { asFragment } = render(
				<AssociateDocs currentStep={3} handleStepClick={jest.fn()} handleStepPrevious={jest.fn()} />
			);
			fragment = asFragment();
		});

		expect(fragment).toMatchSnapshot();
	});
});
