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
	CertificateHolder,
	Spouse,
	Dependent
}

export enum ClaimServiceBillingType {
	Flat,
	Hourly
}
