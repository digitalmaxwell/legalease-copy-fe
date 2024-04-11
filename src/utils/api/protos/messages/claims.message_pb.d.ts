import * as jspb from 'google-protobuf'

import * as messages_file_message_pb from '../messages/file.message_pb';
import * as google_type_decimal_pb from '../google/type/decimal_pb';


export class LegalBenefit extends jspb.Message {
  getId(): number;
  setId(value: number): LegalBenefit;

  getMatterBillingCode(): string;
  setMatterBillingCode(value: string): LegalBenefit;

  getMatterTitle(): string;
  setMatterTitle(value: string): LegalBenefit;

  getMatterBenefitDescription(): string;
  setMatterBenefitDescription(value: string): LegalBenefit;

  getHourlyRate(): google_type_decimal_pb.Decimal | undefined;
  setHourlyRate(value?: google_type_decimal_pb.Decimal): LegalBenefit;
  hasHourlyRate(): boolean;
  clearHourlyRate(): LegalBenefit;

  getTotalHours(): google_type_decimal_pb.Decimal | undefined;
  setTotalHours(value?: google_type_decimal_pb.Decimal): LegalBenefit;
  hasTotalHours(): boolean;
  clearTotalHours(): LegalBenefit;

  getTotalAmount(): google_type_decimal_pb.Decimal | undefined;
  setTotalAmount(value?: google_type_decimal_pb.Decimal): LegalBenefit;
  hasTotalAmount(): boolean;
  clearTotalAmount(): LegalBenefit;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LegalBenefit.AsObject;
  static toObject(includeInstance: boolean, msg: LegalBenefit): LegalBenefit.AsObject;
  static serializeBinaryToWriter(message: LegalBenefit, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LegalBenefit;
  static deserializeBinaryFromReader(message: LegalBenefit, reader: jspb.BinaryReader): LegalBenefit;
}

export namespace LegalBenefit {
  export type AsObject = {
    id: number,
    matterBillingCode: string,
    matterTitle: string,
    matterBenefitDescription: string,
    hourlyRate?: google_type_decimal_pb.Decimal.AsObject,
    totalHours?: google_type_decimal_pb.Decimal.AsObject,
    totalAmount?: google_type_decimal_pb.Decimal.AsObject,
  }
}

export class BillingFlat extends jspb.Message {
  getStandardRate(): google_type_decimal_pb.Decimal | undefined;
  setStandardRate(value?: google_type_decimal_pb.Decimal): BillingFlat;
  hasStandardRate(): boolean;
  clearStandardRate(): BillingFlat;

  getDiscountedRate(): google_type_decimal_pb.Decimal | undefined;
  setDiscountedRate(value?: google_type_decimal_pb.Decimal): BillingFlat;
  hasDiscountedRate(): boolean;
  clearDiscountedRate(): BillingFlat;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingFlat.AsObject;
  static toObject(includeInstance: boolean, msg: BillingFlat): BillingFlat.AsObject;
  static serializeBinaryToWriter(message: BillingFlat, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingFlat;
  static deserializeBinaryFromReader(message: BillingFlat, reader: jspb.BinaryReader): BillingFlat;
}

export namespace BillingFlat {
  export type AsObject = {
    standardRate?: google_type_decimal_pb.Decimal.AsObject,
    discountedRate?: google_type_decimal_pb.Decimal.AsObject,
  }
}

export class BillingHourly extends jspb.Message {
  getProvidertype(): BillingProviderType;
  setProvidertype(value: BillingProviderType): BillingHourly;

  getStandardRate(): google_type_decimal_pb.Decimal | undefined;
  setStandardRate(value?: google_type_decimal_pb.Decimal): BillingHourly;
  hasStandardRate(): boolean;
  clearStandardRate(): BillingHourly;

  getDiscountedRate(): google_type_decimal_pb.Decimal | undefined;
  setDiscountedRate(value?: google_type_decimal_pb.Decimal): BillingHourly;
  hasDiscountedRate(): boolean;
  clearDiscountedRate(): BillingHourly;

  getHours(): google_type_decimal_pb.Decimal | undefined;
  setHours(value?: google_type_decimal_pb.Decimal): BillingHourly;
  hasHours(): boolean;
  clearHours(): BillingHourly;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingHourly.AsObject;
  static toObject(includeInstance: boolean, msg: BillingHourly): BillingHourly.AsObject;
  static serializeBinaryToWriter(message: BillingHourly, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingHourly;
  static deserializeBinaryFromReader(message: BillingHourly, reader: jspb.BinaryReader): BillingHourly;
}

export namespace BillingHourly {
  export type AsObject = {
    providertype: BillingProviderType,
    standardRate?: google_type_decimal_pb.Decimal.AsObject,
    discountedRate?: google_type_decimal_pb.Decimal.AsObject,
    hours?: google_type_decimal_pb.Decimal.AsObject,
  }
}

export class Billing extends jspb.Message {
  getFlat(): BillingFlat | undefined;
  setFlat(value?: BillingFlat): Billing;
  hasFlat(): boolean;
  clearFlat(): Billing;

  getHourly(): BillingHourly | undefined;
  setHourly(value?: BillingHourly): Billing;
  hasHourly(): boolean;
  clearHourly(): Billing;

  getBillingCase(): Billing.BillingCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Billing.AsObject;
  static toObject(includeInstance: boolean, msg: Billing): Billing.AsObject;
  static serializeBinaryToWriter(message: Billing, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Billing;
  static deserializeBinaryFromReader(message: Billing, reader: jspb.BinaryReader): Billing;
}

export namespace Billing {
  export type AsObject = {
    flat?: BillingFlat.AsObject,
    hourly?: BillingHourly.AsObject,
  }

  export enum BillingCase { 
    BILLING_NOT_SET = 0,
    FLAT = 4,
    HOURLY = 5,
  }
}

export class ClaimsService extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsService;

  getLegalBenefitId(): number;
  setLegalBenefitId(value: number): ClaimsService;

  getServiceProvidedFor(): MemberType;
  setServiceProvidedFor(value: MemberType): ClaimsService;

  getBillingList(): Array<Billing>;
  setBillingList(value: Array<Billing>): ClaimsService;
  clearBillingList(): ClaimsService;
  addBilling(value?: Billing, index?: number): Billing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsService.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsService): ClaimsService.AsObject;
  static serializeBinaryToWriter(message: ClaimsService, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsService;
  static deserializeBinaryFromReader(message: ClaimsService, reader: jspb.BinaryReader): ClaimsService;
}

export namespace ClaimsService {
  export type AsObject = {
    id: number,
    legalBenefitId: number,
    serviceProvidedFor: MemberType,
    billingList: Array<Billing.AsObject>,
  }
}

export class ClaimsDocument extends jspb.Message {
  getFile(): messages_file_message_pb.FileIdentifier | undefined;
  setFile(value?: messages_file_message_pb.FileIdentifier): ClaimsDocument;
  hasFile(): boolean;
  clearFile(): ClaimsDocument;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsDocument.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsDocument): ClaimsDocument.AsObject;
  static serializeBinaryToWriter(message: ClaimsDocument, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsDocument;
  static deserializeBinaryFromReader(message: ClaimsDocument, reader: jspb.BinaryReader): ClaimsDocument;
}

export namespace ClaimsDocument {
  export type AsObject = {
    file?: messages_file_message_pb.FileIdentifier.AsObject,
  }
}

export class Claim extends jspb.Message {
  getId(): number;
  setId(value: number): Claim;

  getCaseId(): number;
  setCaseId(value: number): Claim;

  getAttyId(): number;
  setAttyId(value: number): Claim;

  getMemberId(): number;
  setMemberId(value: number): Claim;

  getDateOfInitialConsultation(): number;
  setDateOfInitialConsultation(value: number): Claim;

  getFinalDateOfService(): number;
  setFinalDateOfService(value: number): Claim;

  getAsignedAnalystId(): number;
  setAsignedAnalystId(value: number): Claim;
  hasAsignedAnalystId(): boolean;
  clearAsignedAnalystId(): Claim;

  getServicesList(): Array<ClaimsService>;
  setServicesList(value: Array<ClaimsService>): Claim;
  clearServicesList(): Claim;
  addServices(value?: ClaimsService, index?: number): ClaimsService;

  getBillingNonCoveredFees(): google_type_decimal_pb.Decimal | undefined;
  setBillingNonCoveredFees(value?: google_type_decimal_pb.Decimal): Claim;
  hasBillingNonCoveredFees(): boolean;
  clearBillingNonCoveredFees(): Claim;

  getBillingNonCoveredServicesHours(): google_type_decimal_pb.Decimal | undefined;
  setBillingNonCoveredServicesHours(value?: google_type_decimal_pb.Decimal): Claim;
  hasBillingNonCoveredServicesHours(): boolean;
  clearBillingNonCoveredServicesHours(): Claim;

  getBillingTotal(): google_type_decimal_pb.Decimal | undefined;
  setBillingTotal(value?: google_type_decimal_pb.Decimal): Claim;
  hasBillingTotal(): boolean;
  clearBillingTotal(): Claim;

  getDocumentsList(): Array<ClaimsDocument>;
  setDocumentsList(value: Array<ClaimsDocument>): Claim;
  clearDocumentsList(): Claim;
  addDocuments(value?: ClaimsDocument, index?: number): ClaimsDocument;

  getDueInDays(): number;
  setDueInDays(value: number): Claim;

  getState(): ClaimsState;
  setState(value: ClaimsState): Claim;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Claim.AsObject;
  static toObject(includeInstance: boolean, msg: Claim): Claim.AsObject;
  static serializeBinaryToWriter(message: Claim, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Claim;
  static deserializeBinaryFromReader(message: Claim, reader: jspb.BinaryReader): Claim;
}

export namespace Claim {
  export type AsObject = {
    id: number,
    caseId: number,
    attyId: number,
    memberId: number,
    dateOfInitialConsultation: number,
    finalDateOfService: number,
    asignedAnalystId?: number,
    servicesList: Array<ClaimsService.AsObject>,
    billingNonCoveredFees?: google_type_decimal_pb.Decimal.AsObject,
    billingNonCoveredServicesHours?: google_type_decimal_pb.Decimal.AsObject,
    billingTotal?: google_type_decimal_pb.Decimal.AsObject,
    documentsList: Array<ClaimsDocument.AsObject>,
    dueInDays: number,
    state: ClaimsState,
  }

  export enum AsignedAnalystIdCase { 
    _ASIGNED_ANALYST_ID_NOT_SET = 0,
    ASIGNED_ANALYST_ID = 7,
  }

  export enum BillingNonCoveredFeesCase { 
    _BILLING_NON_COVERED_FEES_NOT_SET = 0,
    BILLING_NON_COVERED_FEES = 9,
  }

  export enum BillingNonCoveredServicesHoursCase { 
    _BILLING_NON_COVERED_SERVICES_HOURS_NOT_SET = 0,
    BILLING_NON_COVERED_SERVICES_HOURS = 10,
  }

  export enum BillingTotalCase { 
    _BILLING_TOTAL_NOT_SET = 0,
    BILLING_TOTAL = 11,
  }
}

export class ClaimsCreateRequest extends jspb.Message {
  getCaseId(): number;
  setCaseId(value: number): ClaimsCreateRequest;

  getAttyId(): number;
  setAttyId(value: number): ClaimsCreateRequest;

  getMemberId(): number;
  setMemberId(value: number): ClaimsCreateRequest;

  getDateOfInitialConsultation(): number;
  setDateOfInitialConsultation(value: number): ClaimsCreateRequest;

  getFinalDateOfService(): number;
  setFinalDateOfService(value: number): ClaimsCreateRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCreateRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCreateRequest): ClaimsCreateRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsCreateRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCreateRequest;
  static deserializeBinaryFromReader(message: ClaimsCreateRequest, reader: jspb.BinaryReader): ClaimsCreateRequest;
}

export namespace ClaimsCreateRequest {
  export type AsObject = {
    caseId: number,
    attyId: number,
    memberId: number,
    dateOfInitialConsultation: number,
    finalDateOfService: number,
  }
}

export class ClaimsCreateResponse extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): ClaimsCreateResponse;
  hasClaim(): boolean;
  clearClaim(): ClaimsCreateResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCreateResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCreateResponse): ClaimsCreateResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsCreateResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCreateResponse;
  static deserializeBinaryFromReader(message: ClaimsCreateResponse, reader: jspb.BinaryReader): ClaimsCreateResponse;
}

export namespace ClaimsCreateResponse {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
}

export class ClaimsAddServiceRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsAddServiceRequest;

  getLegalBenefitId(): number;
  setLegalBenefitId(value: number): ClaimsAddServiceRequest;

  getServiceProvidedFor(): MemberType;
  setServiceProvidedFor(value: MemberType): ClaimsAddServiceRequest;

  getBillingNonCoveredFees(): google_type_decimal_pb.Decimal | undefined;
  setBillingNonCoveredFees(value?: google_type_decimal_pb.Decimal): ClaimsAddServiceRequest;
  hasBillingNonCoveredFees(): boolean;
  clearBillingNonCoveredFees(): ClaimsAddServiceRequest;

  getBillingNonCoveredServicesHours(): google_type_decimal_pb.Decimal | undefined;
  setBillingNonCoveredServicesHours(value?: google_type_decimal_pb.Decimal): ClaimsAddServiceRequest;
  hasBillingNonCoveredServicesHours(): boolean;
  clearBillingNonCoveredServicesHours(): ClaimsAddServiceRequest;

  getBillingList(): Array<Billing>;
  setBillingList(value: Array<Billing>): ClaimsAddServiceRequest;
  clearBillingList(): ClaimsAddServiceRequest;
  addBilling(value?: Billing, index?: number): Billing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAddServiceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAddServiceRequest): ClaimsAddServiceRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsAddServiceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAddServiceRequest;
  static deserializeBinaryFromReader(message: ClaimsAddServiceRequest, reader: jspb.BinaryReader): ClaimsAddServiceRequest;
}

export namespace ClaimsAddServiceRequest {
  export type AsObject = {
    id: number,
    legalBenefitId: number,
    serviceProvidedFor: MemberType,
    billingNonCoveredFees?: google_type_decimal_pb.Decimal.AsObject,
    billingNonCoveredServicesHours?: google_type_decimal_pb.Decimal.AsObject,
    billingList: Array<Billing.AsObject>,
  }

  export enum BillingNonCoveredFeesCase { 
    _BILLING_NON_COVERED_FEES_NOT_SET = 0,
    BILLING_NON_COVERED_FEES = 4,
  }

  export enum BillingNonCoveredServicesHoursCase { 
    _BILLING_NON_COVERED_SERVICES_HOURS_NOT_SET = 0,
    BILLING_NON_COVERED_SERVICES_HOURS = 5,
  }
}

export class ClaimsAddServiceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAddServiceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAddServiceResponse): ClaimsAddServiceResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsAddServiceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAddServiceResponse;
  static deserializeBinaryFromReader(message: ClaimsAddServiceResponse, reader: jspb.BinaryReader): ClaimsAddServiceResponse;
}

export namespace ClaimsAddServiceResponse {
  export type AsObject = {
  }
}

export class ClaimsGetRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsGetRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetRequest): ClaimsGetRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetRequest;
  static deserializeBinaryFromReader(message: ClaimsGetRequest, reader: jspb.BinaryReader): ClaimsGetRequest;
}

export namespace ClaimsGetRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsGetResponse extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): ClaimsGetResponse;
  hasClaim(): boolean;
  clearClaim(): ClaimsGetResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetResponse): ClaimsGetResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetResponse;
  static deserializeBinaryFromReader(message: ClaimsGetResponse, reader: jspb.BinaryReader): ClaimsGetResponse;
}

export namespace ClaimsGetResponse {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
}

export class ClaimsPushDueDateRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsPushDueDateRequest;

  getDaysToPush(): number;
  setDaysToPush(value: number): ClaimsPushDueDateRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPushDueDateRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPushDueDateRequest): ClaimsPushDueDateRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsPushDueDateRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPushDueDateRequest;
  static deserializeBinaryFromReader(message: ClaimsPushDueDateRequest, reader: jspb.BinaryReader): ClaimsPushDueDateRequest;
}

export namespace ClaimsPushDueDateRequest {
  export type AsObject = {
    id: number,
    daysToPush: number,
  }
}

export class ClaimsPushDueDateResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPushDueDateResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPushDueDateResponse): ClaimsPushDueDateResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsPushDueDateResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPushDueDateResponse;
  static deserializeBinaryFromReader(message: ClaimsPushDueDateResponse, reader: jspb.BinaryReader): ClaimsPushDueDateResponse;
}

export namespace ClaimsPushDueDateResponse {
  export type AsObject = {
  }
}

export class ClaimsListRequest extends jspb.Message {
  getAsignedAnalystId(): number;
  setAsignedAnalystId(value: number): ClaimsListRequest;
  hasAsignedAnalystId(): boolean;
  clearAsignedAnalystId(): ClaimsListRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsListRequest): ClaimsListRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsListRequest;
  static deserializeBinaryFromReader(message: ClaimsListRequest, reader: jspb.BinaryReader): ClaimsListRequest;
}

export namespace ClaimsListRequest {
  export type AsObject = {
    asignedAnalystId?: number,
  }

  export enum AsignedAnalystIdCase { 
    _ASIGNED_ANALYST_ID_NOT_SET = 0,
    ASIGNED_ANALYST_ID = 1,
  }
}

export class ClaimsListResponse extends jspb.Message {
  getClaimList(): Array<Claim>;
  setClaimList(value: Array<Claim>): ClaimsListResponse;
  clearClaimList(): ClaimsListResponse;
  addClaim(value?: Claim, index?: number): Claim;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsListResponse): ClaimsListResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsListResponse;
  static deserializeBinaryFromReader(message: ClaimsListResponse, reader: jspb.BinaryReader): ClaimsListResponse;
}

export namespace ClaimsListResponse {
  export type AsObject = {
    claimList: Array<Claim.AsObject>,
  }
}

export class ClaimsSearchRequest extends jspb.Message {
  getTerm(): string;
  setTerm(value: string): ClaimsSearchRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsSearchRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsSearchRequest): ClaimsSearchRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsSearchRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsSearchRequest;
  static deserializeBinaryFromReader(message: ClaimsSearchRequest, reader: jspb.BinaryReader): ClaimsSearchRequest;
}

export namespace ClaimsSearchRequest {
  export type AsObject = {
    term: string,
  }
}

export class ClaimsSearchResponse extends jspb.Message {
  getClaimList(): Array<Claim>;
  setClaimList(value: Array<Claim>): ClaimsSearchResponse;
  clearClaimList(): ClaimsSearchResponse;
  addClaim(value?: Claim, index?: number): Claim;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsSearchResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsSearchResponse): ClaimsSearchResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsSearchResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsSearchResponse;
  static deserializeBinaryFromReader(message: ClaimsSearchResponse, reader: jspb.BinaryReader): ClaimsSearchResponse;
}

export namespace ClaimsSearchResponse {
  export type AsObject = {
    claimList: Array<Claim.AsObject>,
  }
}

export class ClaimsApproveRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsApproveRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsApproveRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsApproveRequest): ClaimsApproveRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsApproveRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsApproveRequest;
  static deserializeBinaryFromReader(message: ClaimsApproveRequest, reader: jspb.BinaryReader): ClaimsApproveRequest;
}

export namespace ClaimsApproveRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsApproveResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsApproveResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsApproveResponse): ClaimsApproveResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsApproveResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsApproveResponse;
  static deserializeBinaryFromReader(message: ClaimsApproveResponse, reader: jspb.BinaryReader): ClaimsApproveResponse;
}

export namespace ClaimsApproveResponse {
  export type AsObject = {
  }
}

export class ClaimsDenyRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsDenyRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsDenyRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsDenyRequest): ClaimsDenyRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsDenyRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsDenyRequest;
  static deserializeBinaryFromReader(message: ClaimsDenyRequest, reader: jspb.BinaryReader): ClaimsDenyRequest;
}

export namespace ClaimsDenyRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsDenyResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsDenyResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsDenyResponse): ClaimsDenyResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsDenyResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsDenyResponse;
  static deserializeBinaryFromReader(message: ClaimsDenyResponse, reader: jspb.BinaryReader): ClaimsDenyResponse;
}

export namespace ClaimsDenyResponse {
  export type AsObject = {
  }
}

export class ClaimsAssociateDocsRequest extends jspb.Message {
  getServiceId(): number;
  setServiceId(value: number): ClaimsAssociateDocsRequest;

  getFile(): messages_file_message_pb.File | undefined;
  setFile(value?: messages_file_message_pb.File): ClaimsAssociateDocsRequest;
  hasFile(): boolean;
  clearFile(): ClaimsAssociateDocsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsRequest): ClaimsAssociateDocsRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsRequest;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsRequest, reader: jspb.BinaryReader): ClaimsAssociateDocsRequest;
}

export namespace ClaimsAssociateDocsRequest {
  export type AsObject = {
    serviceId: number,
    file?: messages_file_message_pb.File.AsObject,
  }
}

export class ClaimsAssociateDocsResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsResponse): ClaimsAssociateDocsResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsResponse;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsResponse, reader: jspb.BinaryReader): ClaimsAssociateDocsResponse;
}

export namespace ClaimsAssociateDocsResponse {
  export type AsObject = {
  }
}

export enum ClaimsState { 
  DRAFT = 0,
  CREATED = 1,
  SUBSTANTIATED = 2,
  APPROVED = 3,
  DENIED = 4,
  QUEUED_AT_BILLING = 5,
  COMPLETED = 6,
  ARCHIVED = 7,
}
export enum MemberType { 
  PRIMARY = 0,
  SPOUSE = 1,
  DOMESTIC_PARTNER = 2,
  DEPENDANT_CHILD = 3,
  ELDER_PARENT = 4,
}
export enum BillingProviderType { 
  ATTORNEY = 0,
  PARALEGAL = 1,
}
