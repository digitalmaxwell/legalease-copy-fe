import { render, actWrap } from "../../../utils/test-utils";
import Confirmation from "./Confirmation";

describe("Claim‑intake snapshots", () => {
	it("Confirmation step renders correctly", async () => {
		let fragment;

		await actWrap(async () => {
			const { asFragment } = render(
				<Confirmation handleStepPrevious={jest.fn()} handleClaimSubmit={jest.fn()} handleEditStep={jest.fn()} />
			);
			fragment = asFragment();
		});

		expect(fragment).toMatchSnapshot();
	});
});
