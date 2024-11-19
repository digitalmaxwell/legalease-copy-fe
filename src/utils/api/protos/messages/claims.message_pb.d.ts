import * as jspb from 'google-protobuf'

import * as messages_file_message_pb from '../messages/file.message_pb';
import * as google_type_decimal_pb from '../google/type/decimal_pb';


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
  getId(): number;
  setId(value: number): Billing;
  hasId(): boolean;
  clearId(): Billing;

  getClaimId(): number;
  setClaimId(value: number): Billing;

  getServiceId(): number;
  setServiceId(value: number): Billing;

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
    id?: number,
    claimId: number,
    serviceId: number,
    flat?: BillingFlat.AsObject,
    hourly?: BillingHourly.AsObject,
  }

  export enum BillingCase { 
    BILLING_NOT_SET = 0,
    FLAT = 4,
    HOURLY = 5,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }
}

export class ClaimsDocument extends jspb.Message {
  getFile(): messages_file_message_pb.FileIdentifier | undefined;
  setFile(value?: messages_file_message_pb.FileIdentifier): ClaimsDocument;
  hasFile(): boolean;
  clearFile(): ClaimsDocument;

  getCategory(): DocumentCategory;
  setCategory(value: DocumentCategory): ClaimsDocument;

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
    category: DocumentCategory,
  }
}

export class ClaimsService extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsService;
  hasId(): boolean;
  clearId(): ClaimsService;

  getClaimId(): number;
  setClaimId(value: number): ClaimsService;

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
    id?: number,
    claimId: number,
    legalBenefitId: number,
    serviceProvidedFor: MemberType,
    billingList: Array<Billing.AsObject>,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }
}

export class ClaimPerson extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimPerson;

  getName(): string;
  setName(value: string): ClaimPerson;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimPerson.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimPerson): ClaimPerson.AsObject;
  static serializeBinaryToWriter(message: ClaimPerson, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimPerson;
  static deserializeBinaryFromReader(message: ClaimPerson, reader: jspb.BinaryReader): ClaimPerson;
}

export namespace ClaimPerson {
  export type AsObject = {
    id: number,
    name: string,
  }
}

export class Claim extends jspb.Message {
  getId(): number;
  setId(value: number): Claim;
  hasId(): boolean;
  clearId(): Claim;

  getCaseId(): number;
  setCaseId(value: number): Claim;

  getAtty(): ClaimPerson | undefined;
  setAtty(value?: ClaimPerson): Claim;
  hasAtty(): boolean;
  clearAtty(): Claim;

  getMember(): ClaimPerson | undefined;
  setMember(value?: ClaimPerson): Claim;
  hasMember(): boolean;
  clearMember(): Claim;

  getDateOfInitialConsultation(): number;
  setDateOfInitialConsultation(value: number): Claim;

  getFinalDateOfService(): number;
  setFinalDateOfService(value: number): Claim;

  getAssignedAnalystId(): number;
  setAssignedAnalystId(value: number): Claim;
  hasAssignedAnalystId(): boolean;
  clearAssignedAnalystId(): Claim;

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

  getClaimAndNonCoveredItemsTotal(): google_type_decimal_pb.Decimal | undefined;
  setClaimAndNonCoveredItemsTotal(value?: google_type_decimal_pb.Decimal): Claim;
  hasClaimAndNonCoveredItemsTotal(): boolean;
  clearClaimAndNonCoveredItemsTotal(): Claim;

  getMarketValueTotal(): google_type_decimal_pb.Decimal | undefined;
  setMarketValueTotal(value?: google_type_decimal_pb.Decimal): Claim;
  hasMarketValueTotal(): boolean;
  clearMarketValueTotal(): Claim;

  getDueInDays(): number;
  setDueInDays(value: number): Claim;
  hasDueInDays(): boolean;
  clearDueInDays(): Claim;

  getStatus(): string;
  setStatus(value: string): Claim;
  hasStatus(): boolean;
  clearStatus(): Claim;

  getCancelReason(): string;
  setCancelReason(value: string): Claim;
  hasCancelReason(): boolean;
  clearCancelReason(): Claim;

  getDenyReason(): string;
  setDenyReason(value: string): Claim;
  hasDenyReason(): boolean;
  clearDenyReason(): Claim;

  getDocumentsList(): Array<ClaimsDocument>;
  setDocumentsList(value: Array<ClaimsDocument>): Claim;
  clearDocumentsList(): Claim;
  addDocuments(value?: ClaimsDocument, index?: number): ClaimsDocument;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Claim.AsObject;
  static toObject(includeInstance: boolean, msg: Claim): Claim.AsObject;
  static serializeBinaryToWriter(message: Claim, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Claim;
  static deserializeBinaryFromReader(message: Claim, reader: jspb.BinaryReader): Claim;
}

export namespace Claim {
  export type AsObject = {
    id?: number,
    caseId: number,
    atty?: ClaimPerson.AsObject,
    member?: ClaimPerson.AsObject,
    dateOfInitialConsultation: number,
    finalDateOfService: number,
    assignedAnalystId?: number,
    servicesList: Array<ClaimsService.AsObject>,
    billingNonCoveredFees?: google_type_decimal_pb.Decimal.AsObject,
    billingNonCoveredServicesHours?: google_type_decimal_pb.Decimal.AsObject,
    claimAndNonCoveredItemsTotal?: google_type_decimal_pb.Decimal.AsObject,
    marketValueTotal?: google_type_decimal_pb.Decimal.AsObject,
    dueInDays?: number,
    status?: string,
    cancelReason?: string,
    denyReason?: string,
    documentsList: Array<ClaimsDocument.AsObject>,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }

  export enum AssignedAnalystIdCase { 
    _ASSIGNED_ANALYST_ID_NOT_SET = 0,
    ASSIGNED_ANALYST_ID = 7,
  }

  export enum BillingNonCoveredFeesCase { 
    _BILLING_NON_COVERED_FEES_NOT_SET = 0,
    BILLING_NON_COVERED_FEES = 9,
  }

  export enum BillingNonCoveredServicesHoursCase { 
    _BILLING_NON_COVERED_SERVICES_HOURS_NOT_SET = 0,
    BILLING_NON_COVERED_SERVICES_HOURS = 10,
  }

  export enum ClaimAndNonCoveredItemsTotalCase { 
    _CLAIM_AND_NON_COVERED_ITEMS_TOTAL_NOT_SET = 0,
    CLAIM_AND_NON_COVERED_ITEMS_TOTAL = 11,
  }

  export enum MarketValueTotalCase { 
    _MARKET_VALUE_TOTAL_NOT_SET = 0,
    MARKET_VALUE_TOTAL = 12,
  }

  export enum DueInDaysCase { 
    _DUE_IN_DAYS_NOT_SET = 0,
    DUE_IN_DAYS = 13,
  }

  export enum StatusCase { 
    _STATUS_NOT_SET = 0,
    STATUS = 14,
  }

  export enum CancelReasonCase { 
    _CANCEL_REASON_NOT_SET = 0,
    CANCEL_REASON = 15,
  }

  export enum DenyReasonCase { 
    _DENY_REASON_NOT_SET = 0,
    DENY_REASON = 16,
  }
}

export class UpsertClaimRequest extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): UpsertClaimRequest;
  hasClaim(): boolean;
  clearClaim(): UpsertClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertClaimRequest): UpsertClaimRequest.AsObject;
  static serializeBinaryToWriter(message: UpsertClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertClaimRequest;
  static deserializeBinaryFromReader(message: UpsertClaimRequest, reader: jspb.BinaryReader): UpsertClaimRequest;
}

export namespace UpsertClaimRequest {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
}

export class UpsertClaimResponse extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): UpsertClaimResponse;
  hasClaim(): boolean;
  clearClaim(): UpsertClaimResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertClaimResponse): UpsertClaimResponse.AsObject;
  static serializeBinaryToWriter(message: UpsertClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertClaimResponse;
  static deserializeBinaryFromReader(message: UpsertClaimResponse, reader: jspb.BinaryReader): UpsertClaimResponse;
}

export namespace UpsertClaimResponse {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
}

export class UpsertServiceRequest extends jspb.Message {
  getClaimsService(): ClaimsService | undefined;
  setClaimsService(value?: ClaimsService): UpsertServiceRequest;
  hasClaimsService(): boolean;
  clearClaimsService(): UpsertServiceRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertServiceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertServiceRequest): UpsertServiceRequest.AsObject;
  static serializeBinaryToWriter(message: UpsertServiceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertServiceRequest;
  static deserializeBinaryFromReader(message: UpsertServiceRequest, reader: jspb.BinaryReader): UpsertServiceRequest;
}

export namespace UpsertServiceRequest {
  export type AsObject = {
    claimsService?: ClaimsService.AsObject,
  }
}

export class UpsertServiceResponse extends jspb.Message {
  getClaimsService(): ClaimsService | undefined;
  setClaimsService(value?: ClaimsService): UpsertServiceResponse;
  hasClaimsService(): boolean;
  clearClaimsService(): UpsertServiceResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertServiceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertServiceResponse): UpsertServiceResponse.AsObject;
  static serializeBinaryToWriter(message: UpsertServiceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertServiceResponse;
  static deserializeBinaryFromReader(message: UpsertServiceResponse, reader: jspb.BinaryReader): UpsertServiceResponse;
}

export namespace UpsertServiceResponse {
  export type AsObject = {
    claimsService?: ClaimsService.AsObject,
  }
}

export class DeleteServiceRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): DeleteServiceRequest;

  getClaimServiceId(): number;
  setClaimServiceId(value: number): DeleteServiceRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteServiceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteServiceRequest): DeleteServiceRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteServiceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteServiceRequest;
  static deserializeBinaryFromReader(message: DeleteServiceRequest, reader: jspb.BinaryReader): DeleteServiceRequest;
}

export namespace DeleteServiceRequest {
  export type AsObject = {
    claimId: number,
    claimServiceId: number,
  }
}

export class DeleteServiceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteServiceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteServiceResponse): DeleteServiceResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteServiceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteServiceResponse;
  static deserializeBinaryFromReader(message: DeleteServiceResponse, reader: jspb.BinaryReader): DeleteServiceResponse;
}

export namespace DeleteServiceResponse {
  export type AsObject = {
  }
}

export class UpsertBillingRequest extends jspb.Message {
  getBilling(): Billing | undefined;
  setBilling(value?: Billing): UpsertBillingRequest;
  hasBilling(): boolean;
  clearBilling(): UpsertBillingRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertBillingRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertBillingRequest): UpsertBillingRequest.AsObject;
  static serializeBinaryToWriter(message: UpsertBillingRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertBillingRequest;
  static deserializeBinaryFromReader(message: UpsertBillingRequest, reader: jspb.BinaryReader): UpsertBillingRequest;
}

export namespace UpsertBillingRequest {
  export type AsObject = {
    billing?: Billing.AsObject,
  }
}

export class UpsertBillingResponse extends jspb.Message {
  getBilling(): Billing | undefined;
  setBilling(value?: Billing): UpsertBillingResponse;
  hasBilling(): boolean;
  clearBilling(): UpsertBillingResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertBillingResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertBillingResponse): UpsertBillingResponse.AsObject;
  static serializeBinaryToWriter(message: UpsertBillingResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertBillingResponse;
  static deserializeBinaryFromReader(message: UpsertBillingResponse, reader: jspb.BinaryReader): UpsertBillingResponse;
}

export namespace UpsertBillingResponse {
  export type AsObject = {
    billing?: Billing.AsObject,
  }
}

export class DeleteBillingRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): DeleteBillingRequest;

  getBillingId(): number;
  setBillingId(value: number): DeleteBillingRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteBillingRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteBillingRequest): DeleteBillingRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteBillingRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteBillingRequest;
  static deserializeBinaryFromReader(message: DeleteBillingRequest, reader: jspb.BinaryReader): DeleteBillingRequest;
}

export namespace DeleteBillingRequest {
  export type AsObject = {
    claimId: number,
    billingId: number,
  }
}

export class DeleteBillingResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteBillingResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteBillingResponse): DeleteBillingResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteBillingResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteBillingResponse;
  static deserializeBinaryFromReader(message: DeleteBillingResponse, reader: jspb.BinaryReader): DeleteBillingResponse;
}

export namespace DeleteBillingResponse {
  export type AsObject = {
  }
}

export class DeleteBillingsRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): DeleteBillingsRequest;

  getBillingIdsList(): Array<number>;
  setBillingIdsList(value: Array<number>): DeleteBillingsRequest;
  clearBillingIdsList(): DeleteBillingsRequest;
  addBillingIds(value: number, index?: number): DeleteBillingsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteBillingsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteBillingsRequest): DeleteBillingsRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteBillingsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteBillingsRequest;
  static deserializeBinaryFromReader(message: DeleteBillingsRequest, reader: jspb.BinaryReader): DeleteBillingsRequest;
}

export namespace DeleteBillingsRequest {
  export type AsObject = {
    claimId: number,
    billingIdsList: Array<number>,
  }
}

export class DeleteBillingsResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteBillingsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteBillingsResponse): DeleteBillingsResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteBillingsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteBillingsResponse;
  static deserializeBinaryFromReader(message: DeleteBillingsResponse, reader: jspb.BinaryReader): DeleteBillingsResponse;
}

export namespace DeleteBillingsResponse {
  export type AsObject = {
  }
}

export class ClaimsGetClaimRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsGetClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetClaimRequest): ClaimsGetClaimRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetClaimRequest;
  static deserializeBinaryFromReader(message: ClaimsGetClaimRequest, reader: jspb.BinaryReader): ClaimsGetClaimRequest;
}

export namespace ClaimsGetClaimRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsGetClaimResponse extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): ClaimsGetClaimResponse;
  hasClaim(): boolean;
  clearClaim(): ClaimsGetClaimResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetClaimResponse): ClaimsGetClaimResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetClaimResponse;
  static deserializeBinaryFromReader(message: ClaimsGetClaimResponse, reader: jspb.BinaryReader): ClaimsGetClaimResponse;
}

export namespace ClaimsGetClaimResponse {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
}

export class ClaimsGetServicesRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsGetServicesRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetServicesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetServicesRequest): ClaimsGetServicesRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetServicesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetServicesRequest;
  static deserializeBinaryFromReader(message: ClaimsGetServicesRequest, reader: jspb.BinaryReader): ClaimsGetServicesRequest;
}

export namespace ClaimsGetServicesRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsGetServicesResponse extends jspb.Message {
  getServicesList(): Array<ClaimsService>;
  setServicesList(value: Array<ClaimsService>): ClaimsGetServicesResponse;
  clearServicesList(): ClaimsGetServicesResponse;
  addServices(value?: ClaimsService, index?: number): ClaimsService;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetServicesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetServicesResponse): ClaimsGetServicesResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetServicesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetServicesResponse;
  static deserializeBinaryFromReader(message: ClaimsGetServicesResponse, reader: jspb.BinaryReader): ClaimsGetServicesResponse;
}

export namespace ClaimsGetServicesResponse {
  export type AsObject = {
    servicesList: Array<ClaimsService.AsObject>,
  }
}

export class ClaimsGetBillingRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): ClaimsGetBillingRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetBillingRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetBillingRequest): ClaimsGetBillingRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetBillingRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetBillingRequest;
  static deserializeBinaryFromReader(message: ClaimsGetBillingRequest, reader: jspb.BinaryReader): ClaimsGetBillingRequest;
}

export namespace ClaimsGetBillingRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class ClaimsGetBillingResponse extends jspb.Message {
  getBillingList(): Array<Billing>;
  setBillingList(value: Array<Billing>): ClaimsGetBillingResponse;
  clearBillingList(): ClaimsGetBillingResponse;
  addBilling(value?: Billing, index?: number): Billing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsGetBillingResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsGetBillingResponse): ClaimsGetBillingResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsGetBillingResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsGetBillingResponse;
  static deserializeBinaryFromReader(message: ClaimsGetBillingResponse, reader: jspb.BinaryReader): ClaimsGetBillingResponse;
}

export namespace ClaimsGetBillingResponse {
  export type AsObject = {
    billingList: Array<Billing.AsObject>,
  }
}

export class PaginationResponse extends jspb.Message {
  getTotal(): number;
  setTotal(value: number): PaginationResponse;

  getLimit(): number;
  setLimit(value: number): PaginationResponse;

  getCurrentPage(): number;
  setCurrentPage(value: number): PaginationResponse;

  getFirstPage(): number;
  setFirstPage(value: number): PaginationResponse;

  getLastPage(): number;
  setLastPage(value: number): PaginationResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaginationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaginationResponse): PaginationResponse.AsObject;
  static serializeBinaryToWriter(message: PaginationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaginationResponse;
  static deserializeBinaryFromReader(message: PaginationResponse, reader: jspb.BinaryReader): PaginationResponse;
}

export namespace PaginationResponse {
  export type AsObject = {
    total: number,
    limit: number,
    currentPage: number,
    firstPage: number,
    lastPage: number,
  }
}

export class ClaimsListRequest extends jspb.Message {
  getAssignedAnalystId(): number;
  setAssignedAnalystId(value: number): ClaimsListRequest;
  hasAssignedAnalystId(): boolean;
  clearAssignedAnalystId(): ClaimsListRequest;

  getPage(): number;
  setPage(value: number): ClaimsListRequest;

  getLimit(): number;
  setLimit(value: number): ClaimsListRequest;

  getSortField(): string;
  setSortField(value: string): ClaimsListRequest;
  hasSortField(): boolean;
  clearSortField(): ClaimsListRequest;

  getSortDir(): string;
  setSortDir(value: string): ClaimsListRequest;
  hasSortDir(): boolean;
  clearSortDir(): ClaimsListRequest;

  getSearchField(): string;
  setSearchField(value: string): ClaimsListRequest;
  hasSearchField(): boolean;
  clearSearchField(): ClaimsListRequest;

  getSearchString(): string;
  setSearchString(value: string): ClaimsListRequest;
  hasSearchString(): boolean;
  clearSearchString(): ClaimsListRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsListRequest): ClaimsListRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsListRequest;
  static deserializeBinaryFromReader(message: ClaimsListRequest, reader: jspb.BinaryReader): ClaimsListRequest;
}

export namespace ClaimsListRequest {
  export type AsObject = {
    assignedAnalystId?: number,
    page: number,
    limit: number,
    sortField?: string,
    sortDir?: string,
    searchField?: string,
    searchString?: string,
  }

  export enum AssignedAnalystIdCase { 
    _ASSIGNED_ANALYST_ID_NOT_SET = 0,
    ASSIGNED_ANALYST_ID = 1,
  }

  export enum SortFieldCase { 
    _SORT_FIELD_NOT_SET = 0,
    SORT_FIELD = 4,
  }

  export enum SortDirCase { 
    _SORT_DIR_NOT_SET = 0,
    SORT_DIR = 5,
  }

  export enum SearchFieldCase { 
    _SEARCH_FIELD_NOT_SET = 0,
    SEARCH_FIELD = 6,
  }

  export enum SearchStringCase { 
    _SEARCH_STRING_NOT_SET = 0,
    SEARCH_STRING = 7,
  }
}

export class ClaimsListResponse extends jspb.Message {
  getClaimList(): Array<Claim>;
  setClaimList(value: Array<Claim>): ClaimsListResponse;
  clearClaimList(): ClaimsListResponse;
  addClaim(value?: Claim, index?: number): Claim;

  getPaginationResponse(): PaginationResponse | undefined;
  setPaginationResponse(value?: PaginationResponse): ClaimsListResponse;
  hasPaginationResponse(): boolean;
  clearPaginationResponse(): ClaimsListResponse;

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
    paginationResponse?: PaginationResponse.AsObject,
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

  getDenyReason(): string;
  setDenyReason(value: string): ClaimsDenyRequest;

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
    denyReason: string,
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
  getClaimId(): number;
  setClaimId(value: number): ClaimsAssociateDocsRequest;

  getFile(): messages_file_message_pb.File | undefined;
  setFile(value?: messages_file_message_pb.File): ClaimsAssociateDocsRequest;
  hasFile(): boolean;
  clearFile(): ClaimsAssociateDocsRequest;

  getCategory(): DocumentCategory;
  setCategory(value: DocumentCategory): ClaimsAssociateDocsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsRequest): ClaimsAssociateDocsRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsRequest;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsRequest, reader: jspb.BinaryReader): ClaimsAssociateDocsRequest;
}

export namespace ClaimsAssociateDocsRequest {
  export type AsObject = {
    claimId: number,
    file?: messages_file_message_pb.File.AsObject,
    category: DocumentCategory,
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

export class CoreClaimsAssociateDocsRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): CoreClaimsAssociateDocsRequest;

  getFile(): messages_file_message_pb.FileIdentifier | undefined;
  setFile(value?: messages_file_message_pb.FileIdentifier): CoreClaimsAssociateDocsRequest;
  hasFile(): boolean;
  clearFile(): CoreClaimsAssociateDocsRequest;

  getCategory(): DocumentCategory;
  setCategory(value: DocumentCategory): CoreClaimsAssociateDocsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CoreClaimsAssociateDocsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CoreClaimsAssociateDocsRequest): CoreClaimsAssociateDocsRequest.AsObject;
  static serializeBinaryToWriter(message: CoreClaimsAssociateDocsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CoreClaimsAssociateDocsRequest;
  static deserializeBinaryFromReader(message: CoreClaimsAssociateDocsRequest, reader: jspb.BinaryReader): CoreClaimsAssociateDocsRequest;
}

export namespace CoreClaimsAssociateDocsRequest {
  export type AsObject = {
    claimId: number,
    file?: messages_file_message_pb.FileIdentifier.AsObject,
    category: DocumentCategory,
  }
}

export class CoreClaimsAssociateDocsResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CoreClaimsAssociateDocsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CoreClaimsAssociateDocsResponse): CoreClaimsAssociateDocsResponse.AsObject;
  static serializeBinaryToWriter(message: CoreClaimsAssociateDocsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CoreClaimsAssociateDocsResponse;
  static deserializeBinaryFromReader(message: CoreClaimsAssociateDocsResponse, reader: jspb.BinaryReader): CoreClaimsAssociateDocsResponse;
}

export namespace CoreClaimsAssociateDocsResponse {
  export type AsObject = {
  }
}

export class RemoveAssociatedDocumentRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): RemoveAssociatedDocumentRequest;

  getFileId(): string;
  setFileId(value: string): RemoveAssociatedDocumentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveAssociatedDocumentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveAssociatedDocumentRequest): RemoveAssociatedDocumentRequest.AsObject;
  static serializeBinaryToWriter(message: RemoveAssociatedDocumentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveAssociatedDocumentRequest;
  static deserializeBinaryFromReader(message: RemoveAssociatedDocumentRequest, reader: jspb.BinaryReader): RemoveAssociatedDocumentRequest;
}

export namespace RemoveAssociatedDocumentRequest {
  export type AsObject = {
    claimId: number,
    fileId: string,
  }
}

export class RemoveAssociatedDocumentResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveAssociatedDocumentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveAssociatedDocumentResponse): RemoveAssociatedDocumentResponse.AsObject;
  static serializeBinaryToWriter(message: RemoveAssociatedDocumentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveAssociatedDocumentResponse;
  static deserializeBinaryFromReader(message: RemoveAssociatedDocumentResponse, reader: jspb.BinaryReader): RemoveAssociatedDocumentResponse;
}

export namespace RemoveAssociatedDocumentResponse {
  export type AsObject = {
  }
}

export class ClaimsCancelRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsCancelRequest;

  getReason(): string;
  setReason(value: string): ClaimsCancelRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCancelRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCancelRequest): ClaimsCancelRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsCancelRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCancelRequest;
  static deserializeBinaryFromReader(message: ClaimsCancelRequest, reader: jspb.BinaryReader): ClaimsCancelRequest;
}

export namespace ClaimsCancelRequest {
  export type AsObject = {
    id: number,
    reason: string,
  }
}

export class ClaimsCancelResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCancelResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCancelResponse): ClaimsCancelResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsCancelResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCancelResponse;
  static deserializeBinaryFromReader(message: ClaimsCancelResponse, reader: jspb.BinaryReader): ClaimsCancelResponse;
}

export namespace ClaimsCancelResponse {
  export type AsObject = {
  }
}

export class UncancelClaimRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): UncancelClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UncancelClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UncancelClaimRequest): UncancelClaimRequest.AsObject;
  static serializeBinaryToWriter(message: UncancelClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UncancelClaimRequest;
  static deserializeBinaryFromReader(message: UncancelClaimRequest, reader: jspb.BinaryReader): UncancelClaimRequest;
}

export namespace UncancelClaimRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class UncancelClaimResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UncancelClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UncancelClaimResponse): UncancelClaimResponse.AsObject;
  static serializeBinaryToWriter(message: UncancelClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UncancelClaimResponse;
  static deserializeBinaryFromReader(message: UncancelClaimResponse, reader: jspb.BinaryReader): UncancelClaimResponse;
}

export namespace UncancelClaimResponse {
  export type AsObject = {
  }
}

export class CoreClaimsGetDocsRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): CoreClaimsGetDocsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CoreClaimsGetDocsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CoreClaimsGetDocsRequest): CoreClaimsGetDocsRequest.AsObject;
  static serializeBinaryToWriter(message: CoreClaimsGetDocsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CoreClaimsGetDocsRequest;
  static deserializeBinaryFromReader(message: CoreClaimsGetDocsRequest, reader: jspb.BinaryReader): CoreClaimsGetDocsRequest;
}

export namespace CoreClaimsGetDocsRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class CoreClaimsGetDocsResponse extends jspb.Message {
  getDocumentsList(): Array<ClaimsDocument>;
  setDocumentsList(value: Array<ClaimsDocument>): CoreClaimsGetDocsResponse;
  clearDocumentsList(): CoreClaimsGetDocsResponse;
  addDocuments(value?: ClaimsDocument, index?: number): ClaimsDocument;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CoreClaimsGetDocsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CoreClaimsGetDocsResponse): CoreClaimsGetDocsResponse.AsObject;
  static serializeBinaryToWriter(message: CoreClaimsGetDocsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CoreClaimsGetDocsResponse;
  static deserializeBinaryFromReader(message: CoreClaimsGetDocsResponse, reader: jspb.BinaryReader): CoreClaimsGetDocsResponse;
}

export namespace CoreClaimsGetDocsResponse {
  export type AsObject = {
    documentsList: Array<ClaimsDocument.AsObject>,
  }
}

export class GetOldestClaimForAnalystRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetOldestClaimForAnalystRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetOldestClaimForAnalystRequest): GetOldestClaimForAnalystRequest.AsObject;
  static serializeBinaryToWriter(message: GetOldestClaimForAnalystRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetOldestClaimForAnalystRequest;
  static deserializeBinaryFromReader(message: GetOldestClaimForAnalystRequest, reader: jspb.BinaryReader): GetOldestClaimForAnalystRequest;
}

export namespace GetOldestClaimForAnalystRequest {
  export type AsObject = {
  }
}

export class GetOldestClaimForAnalystResponse extends jspb.Message {
  getClaim(): Claim | undefined;
  setClaim(value?: Claim): GetOldestClaimForAnalystResponse;
  hasClaim(): boolean;
  clearClaim(): GetOldestClaimForAnalystResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetOldestClaimForAnalystResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetOldestClaimForAnalystResponse): GetOldestClaimForAnalystResponse.AsObject;
  static serializeBinaryToWriter(message: GetOldestClaimForAnalystResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetOldestClaimForAnalystResponse;
  static deserializeBinaryFromReader(message: GetOldestClaimForAnalystResponse, reader: jspb.BinaryReader): GetOldestClaimForAnalystResponse;
}

export namespace GetOldestClaimForAnalystResponse {
  export type AsObject = {
    claim?: Claim.AsObject,
  }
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
export enum DocumentCategory { 
  INVOICES = 0,
  SUPPORTING_DOCUMENTS = 1,
  PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT = 2,
}
