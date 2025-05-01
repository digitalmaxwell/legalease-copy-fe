import { render, actWrap } from "../../../utils/test-utils";
import BasicInfo from "./BasicInfo";

describe("Claim‑intake snapshots", () => {
	it("BasicInfo step renders correctly", async () => {
		let fragment;

		await actWrap(async () => {
			const { asFragment } = render(<BasicInfo currentStep={0} handleStepClick={jest.fn()} isAttorney={false} />);
			fragment = asFragment();
		});

		expect(fragment).toMatchSnapshot();
	});
});
