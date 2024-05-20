import { ReactNode } from "react";
import { ClaimServiceBillingType, ClaimServiceProvidedFor, ClaimState } from "./consts";

export type KVP = {
	[key: string]: string | number;
};

export enum SortDirection {
	Asc = "asc",
	Desc = "desc"
}

export interface DataTableColumn {
	header: string;
	id: string;
	key?: string;
	/** Is this column filterable? */
	filterable: boolean;
	/** A set width for this column */
	width?: string;
	/** A min width for this column */
	minWidth?: string;
	/** A max width for this column */
	maxWidth?: string;
	/** Is this column hidden? */
	isHidden: boolean;
	/** Use this column for unique id selection? */
	isSelectable?: boolean;
	/** Automatically try to link this column? */
	linkable?: boolean;
	/** Is this column sortable? */
	isSortable: boolean;
	/** Is this column a date? */
	isDate?: boolean;
	/** Is this column a date with time? */
	isDateTime?: boolean;
	/** Expands the row for extra data */
	isExpandingRow?: boolean;
	/** Should this column text be truncated and not wrap? */
	truncate?: boolean;
	/** Should this column be given the entire row data? This is useful for the valueMap() function */
	allData?: boolean; // Give column all row data
	/** A custom value mapping function to return any custom html you want */
	valueMap?: (input: any) => ReactNode;
}

export interface PaginationResponse {
	total: number;
	perPage: number;
	current_page: number;
	last_page: number;
	first_page: number;
	first_page_url: string;
	last_page_url: string;
	next_page_url?: string;
	previous_page_url?: string;
}

export interface PaginationLinks {
	url: string;
	page: number;
	isActive: boolean;
}

export interface PaginatedApiResponse {
	data: { [key: string]: string | number }[];
	meta: PaginationResponse;
	hasMore: boolean;
	paginationLinks: PaginationLinks[];
	error?: string;
}

/**
 * Used for <DetailField type="chakra-select" />
 */
export interface ChakraSelectOption {
	label: string;
	value: string;
	// options?: figure this out later
}

/**
 * Used for <DetailField type="select" />
 */
export interface SelectOption {
	// Resolves down to:
	// [Value]: DisplayLabel
	[id: string]: string;
}

/**
 * Used for <DetailField type="chakra-select" />
 */
export interface GroupSelectOption {
	label: string;
	value: string;
	options: Array<ChakraSelectOption>;
}

export interface User {
	id: number;
	username: string;
	email: string;
	name: string;
}

export interface RefreshToken {
	expires: number;
	issuedAt: number;
	token: string;
}

export interface JwtToken {
	email: string;
	exp: number;
	iat: number;
	iss: string;
	sub: string;
	token: string;
}

export interface ClaimsCookies {
	user: User;
	jwtToken: JwtToken;
	refreshToken: RefreshToken;
}

export interface FileIdentifier {
	fileName: string;
	fileId: string;
}

export interface ClaimDocument {
	file: FileIdentifier;
}

export interface Claim {
	claimId?: number;
	caseId?: number;
	attyId?: number;
	memberId?: number;
	dateOfInitialConsultation: Date;
	finalDateOfService: Date;
	assignedAnalyst: number;
	claimServices: Array<ClaimService>;
	billingAdditionalFees: number;
	billingtotal: number;
	state: ClaimState;
	dueInDays: number;
}

export interface ClaimServiceBillingHourly {
	attorney: {
		rate: number;
		hours: number;
	};
	paralegal: {
		rate: number;
		hours: number;
	};
}

export interface ClaimService {
	serviceId?: number;
	claimId: number;
	legalBenefit: LegalBenefit;
	serviceProvidedFor: ClaimServiceProvidedFor;
	billing?: {
		type: ClaimServiceBillingType;
		flat: {
			rate: number;
			networkDiscount: number;
		};
		hourly: Array<ClaimServiceBillingHourly>;
	};
	documents: Array<ClaimDocument>;
}

// It seems that this won't be directly used but we'll abuse polymorphism on the specific
// legal benefit to apply the "oneOf" rule
export interface LegalBenefit {
	legalBenefitId: number;
}
