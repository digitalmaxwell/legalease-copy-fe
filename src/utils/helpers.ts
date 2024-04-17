import { ClaimState } from "./consts";
import { Claim } from "./types";

/**
 * Helper function to convert a unix timestamp to the local datetime
 * @param timestamp Unix timestamp
 * @returns Date object in local time
 */
export const convertUnixTimestampToLocalDate = (timestamp: number): Date => {
	const utcDate: Date = new Date(timestamp * 1000);
	const localDate: Date = new Date(`${utcDate.toString()} UTC`);

	return localDate;
};

export const utcNow = (): Date => new Date(`${new Date().toString()} UTC`);

export const initEmptyClaim = (): Claim => {
	const newClaim: Claim = {
		caseId: -1,
		attyId: -1,
		memberId: -1,
		dateOfInitialConsultation: new Date(),
		finalDateOfService: new Date(),
		assignedAnalyst: 0,
		claimServices: [],
		billingAdditionalFees: 0,
		billingtotal: 0,
		state: ClaimState.Draft,
		dueInDays: 0
	};

	return newClaim;
};
