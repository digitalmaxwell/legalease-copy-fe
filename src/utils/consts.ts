import { PaginatedApiResponse, PaginationResponse } from "./types";

/**
 * Defines what keys are present in the API
 * Use this so we don't have magic strings all over the shop
 */
export enum EnvKeys {
	JwtCookieKey,
	RefreshCookieKey,
	UserCookieKey,
	LampAttorneyUrl,
	PassUrl,
	LampCaseUrl,
	MemberPassUrl,
	NetworkRate,
	AzureClientId,
	AzureTenantId
}

/**
 * Quite literally an empty function. Avoids eslint no-empty-function problems
 * @returns undefined
 */
export const emptyFunc = () => undefined;

export const dummyPaginatedApiResponse: PaginatedApiResponse = {
	data: [],
	meta: {} as PaginationResponse
};

export enum ClaimStatus {
	Draft = "Draft",
	Submitted = "Submitted",
	InReview = "In Review",
	Approved = "Approved",
	Denied = "Denied",
	Archived = "Archived",
	Cancelled = "Cancelled",
	ClosedNotPaid = "Closed - Not Paid",
	ClosedPaid = "Closed - Paid",
	QueuedForPayment = "Queued For Payment",
	PendingProvider = "Pending Provider",
	PendingVerification = "Pending Verification",
	PendingInternalReview = "Pending Internal Review"
}

export enum ChecklistStatus {
	Eligibility = "Eligibility",
	Invoice = "Invoice",
	SupportingDocuments = "SupportingDocuments",
	Confirmed = "Confirmed"
}

export enum ClaimServiceProvidedFor {
	PrimaryMember = "Primary Member",
	Spouse = "Spouse",
	DomesticPartner = "Domestic Partner",
	DependentChild = "Dependent Child",
	ElderParent = "Elder Parent",
	Other = "Other"
}

export enum BillingType {
	EstatePlanning = "EstatePlanning",
	FixedHighValue = "FixedHighValue",
	FixedLowValue = "FixedLowValue",
	Hourly = "Hourly",
	HourlyOrFixed = "HourlyOrFixed"
}

export enum UsesPerYearDefinition {
	Total = "Total",
	PerCoveredPerson = "PerCoveredPerson"
}

export enum DocumentCategory {
	Invoices = "Invoices",
	SupportingDocuments = "SupportingDocuments",
	ClaimForms = "ClaimForms",
	ProofOfFullTimeSchoolEnrollment = "ProofOfFullTimeSchoolEnrollment"
}

export enum UserRole {
	Admin = "Admin",
	ClaimsAdministrator = "ClaimsAdministrator",
	ClaimsAnalyst = "ClaimsAnalyst",
	ClaimsManager = "ClaimsManager",
	Developer = "Developer",
	Member = "Member",
	MembersServices = "MembersServices",
	Provider = "Provider",
	ProvidersServices = "ProvidersServices",
	Payments = "Payments"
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

export const claimsRoles: Array<string> = [
	UserRole.ClaimsAnalyst,
	UserRole.ClaimsManager,
	UserRole.ClaimsAdministrator
];
