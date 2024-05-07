import { PaginatedApiResponse, PaginationResponse } from "./types";

/**
 * Defines what keys are present in the API
 * Use this so we don't have magic strings all over the shop
 */
export enum EnvKeys {
	JwtCookieKey,
	RefreshCookieKey,
	UserCookieKey
}

/**
 * Quite literally an empty function. Avoids eslint no-empty-function problems
 * @returns undefined
 */
export const emptyFunc = () => undefined;

export const dummyPaginatedApiResponse: PaginatedApiResponse = {
	data: [],
	meta: {} as PaginationResponse,
	hasMore: false,
	paginationLinks: []
};

export enum ClaimState {
	Draft,
	Substantiated,
	Submitted,
	InReview,
	Approved,
	Denied,
	QueuedAtBilling,
	Completed,
	Archived
}

export enum ClaimServiceProvidedFor {
	PrimaryMember = "Primary Member",
	Spouse = "Spouse",
	DomesticPartner = "Domestic Partner",
	DependentChild = "Dependent Child",
	ElderParent = "Elder Parent"
}

export enum ClaimServiceBillingType {
	Flat,
	Hourly
}

/**
 * Object to hold footer styles so we don't copy/paste the same thing 400 times
 */
export const footerStyles: React.CSSProperties = {
	width: "-webkit-fill-available",
	display: "flex",
	flexDirection: "row",
	justifyContent: "flex-start"
};
