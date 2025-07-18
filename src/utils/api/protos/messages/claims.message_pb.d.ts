import * as jspb from 'google-protobuf'

import * as messages_file_message_pb from '../messages/file.message_pb'; // proto import: "messages/file.message.proto"
import * as messages_core_message_pb from '../messages/core.message_pb'; // proto import: "messages/core.message.proto"


export class BillingFlat extends jspb.Message {
  getStandardRate(): messages_core_message_pb.Decimal | undefined;
  setStandardRate(value?: messages_core_message_pb.Decimal): BillingFlat;
  hasStandardRate(): boolean;
  clearStandardRate(): BillingFlat;

  getDiscountedRate(): messages_core_message_pb.Decimal | undefined;
  setDiscountedRate(value?: messages_core_message_pb.Decimal): BillingFlat;
  hasDiscountedRate(): boolean;
  clearDiscountedRate(): BillingFlat;

  getTotalAmount(): messages_core_message_pb.Decimal | undefined;
  setTotalAmount(value?: messages_core_message_pb.Decimal): BillingFlat;
  hasTotalAmount(): boolean;
  clearTotalAmount(): BillingFlat;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingFlat.AsObject;
  static toObject(includeInstance: boolean, msg: BillingFlat): BillingFlat.AsObject;
  static serializeBinaryToWriter(message: BillingFlat, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingFlat;
  static deserializeBinaryFromReader(message: BillingFlat, reader: jspb.BinaryReader): BillingFlat;
}

export namespace BillingFlat {
  export type AsObject = {
    standardRate?: messages_core_message_pb.Decimal.AsObject,
    discountedRate?: messages_core_message_pb.Decimal.AsObject,
    totalAmount?: messages_core_message_pb.Decimal.AsObject,
  }

  export enum StandardRateCase { 
    _STANDARD_RATE_NOT_SET = 0,
    STANDARD_RATE = 1,
  }
}

export class BillingHourly extends jspb.Message {
  getProvidertype(): BillingProviderType;
  setProvidertype(value: BillingProviderType): BillingHourly;

  getStandardRate(): messages_core_message_pb.Decimal | undefined;
  setStandardRate(value?: messages_core_message_pb.Decimal): BillingHourly;
  hasStandardRate(): boolean;
  clearStandardRate(): BillingHourly;

  getDiscountedRate(): messages_core_message_pb.Decimal | undefined;
  setDiscountedRate(value?: messages_core_message_pb.Decimal): BillingHourly;
  hasDiscountedRate(): boolean;
  clearDiscountedRate(): BillingHourly;

  getHours(): messages_core_message_pb.Decimal | undefined;
  setHours(value?: messages_core_message_pb.Decimal): BillingHourly;
  hasHours(): boolean;
  clearHours(): BillingHourly;

  getTotalAmount(): messages_core_message_pb.Decimal | undefined;
  setTotalAmount(value?: messages_core_message_pb.Decimal): BillingHourly;
  hasTotalAmount(): boolean;
  clearTotalAmount(): BillingHourly;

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
    standardRate?: messages_core_message_pb.Decimal.AsObject,
    discountedRate?: messages_core_message_pb.Decimal.AsObject,
    hours?: messages_core_message_pb.Decimal.AsObject,
    totalAmount?: messages_core_message_pb.Decimal.AsObject,
  }

  export enum StandardRateCase { 
    _STANDARD_RATE_NOT_SET = 0,
    STANDARD_RATE = 2,
  }
}

export class BillingFlatHigh extends jspb.Message {
  getStandardRate(): messages_core_message_pb.Decimal | undefined;
  setStandardRate(value?: messages_core_message_pb.Decimal): BillingFlatHigh;
  hasStandardRate(): boolean;
  clearStandardRate(): BillingFlatHigh;

  getDiscountedRate(): messages_core_message_pb.Decimal | undefined;
  setDiscountedRate(value?: messages_core_message_pb.Decimal): BillingFlatHigh;
  hasDiscountedRate(): boolean;
  clearDiscountedRate(): BillingFlatHigh;

  getTotalAmount(): messages_core_message_pb.Decimal | undefined;
  setTotalAmount(value?: messages_core_message_pb.Decimal): BillingFlatHigh;
  hasTotalAmount(): boolean;
  clearTotalAmount(): BillingFlatHigh;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): BillingFlatHigh.AsObject;
  static toObject(includeInstance: boolean, msg: BillingFlatHigh): BillingFlatHigh.AsObject;
  static serializeBinaryToWriter(message: BillingFlatHigh, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): BillingFlatHigh;
  static deserializeBinaryFromReader(message: BillingFlatHigh, reader: jspb.BinaryReader): BillingFlatHigh;
}

export namespace BillingFlatHigh {
  export type AsObject = {
    standardRate?: messages_core_message_pb.Decimal.AsObject,
    discountedRate?: messages_core_message_pb.Decimal.AsObject,
    totalAmount?: messages_core_message_pb.Decimal.AsObject,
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

  getFlatHigh(): BillingFlatHigh | undefined;
  setFlatHigh(value?: BillingFlatHigh): Billing;
  hasFlatHigh(): boolean;
  clearFlatHigh(): Billing;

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
    flatHigh?: BillingFlatHigh.AsObject,
  }

  export enum BillingCase { 
    BILLING_NOT_SET = 0,
    FLAT = 4,
    HOURLY = 5,
    FLAT_HIGH = 6,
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

  getIsDeleted(): boolean;
  setIsDeleted(value: boolean): ClaimsDocument;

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
    isDeleted: boolean,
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

  getRecipientAge(): number;
  setRecipientAge(value: number): ClaimsService;
  hasRecipientAge(): boolean;
  clearRecipientAge(): ClaimsService;

  getFinalDisposition(): boolean;
  setFinalDisposition(value: boolean): ClaimsService;
  hasFinalDisposition(): boolean;
  clearFinalDisposition(): ClaimsService;

  getConsultationCompleted(): boolean;
  setConsultationCompleted(value: boolean): ClaimsService;
  hasConsultationCompleted(): boolean;
  clearConsultationCompleted(): ClaimsService;

  getOfficeWorkCompleted(): boolean;
  setOfficeWorkCompleted(value: boolean): ClaimsService;
  hasOfficeWorkCompleted(): boolean;
  clearOfficeWorkCompleted(): ClaimsService;

  getNegotiationCorrespondenceCompleted(): boolean;
  setNegotiationCorrespondenceCompleted(value: boolean): ClaimsService;
  hasNegotiationCorrespondenceCompleted(): boolean;
  clearNegotiationCorrespondenceCompleted(): ClaimsService;

  getLawsuitCaseFiledRespondedCompleted(): boolean;
  setLawsuitCaseFiledRespondedCompleted(value: boolean): ClaimsService;
  hasLawsuitCaseFiledRespondedCompleted(): boolean;
  clearLawsuitCaseFiledRespondedCompleted(): ClaimsService;

  getCourtAppearanceCompleted(): boolean;
  setCourtAppearanceCompleted(value: boolean): ClaimsService;
  hasCourtAppearanceCompleted(): boolean;
  clearCourtAppearanceCompleted(): ClaimsService;

  getCaseFullyCompleted(): boolean;
  setCaseFullyCompleted(value: boolean): ClaimsService;
  hasCaseFullyCompleted(): boolean;
  clearCaseFullyCompleted(): ClaimsService;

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
    recipientAge?: number,
    finalDisposition?: boolean,
    consultationCompleted?: boolean,
    officeWorkCompleted?: boolean,
    negotiationCorrespondenceCompleted?: boolean,
    lawsuitCaseFiledRespondedCompleted?: boolean,
    courtAppearanceCompleted?: boolean,
    caseFullyCompleted?: boolean,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }

  export enum RecipientAgeCase { 
    _RECIPIENT_AGE_NOT_SET = 0,
    RECIPIENT_AGE = 6,
  }

  export enum FinalDispositionCase { 
    _FINAL_DISPOSITION_NOT_SET = 0,
    FINAL_DISPOSITION = 7,
  }

  export enum ConsultationCompletedCase { 
    _CONSULTATION_COMPLETED_NOT_SET = 0,
    CONSULTATION_COMPLETED = 8,
  }

  export enum OfficeWorkCompletedCase { 
    _OFFICE_WORK_COMPLETED_NOT_SET = 0,
    OFFICE_WORK_COMPLETED = 9,
  }

  export enum NegotiationCorrespondenceCompletedCase { 
    _NEGOTIATION_CORRESPONDENCE_COMPLETED_NOT_SET = 0,
    NEGOTIATION_CORRESPONDENCE_COMPLETED = 10,
  }

  export enum LawsuitCaseFiledRespondedCompletedCase { 
    _LAWSUIT_CASE_FILED_RESPONDED_COMPLETED_NOT_SET = 0,
    LAWSUIT_CASE_FILED_RESPONDED_COMPLETED = 11,
  }

  export enum CourtAppearanceCompletedCase { 
    _COURT_APPEARANCE_COMPLETED_NOT_SET = 0,
    COURT_APPEARANCE_COMPLETED = 12,
  }

  export enum CaseFullyCompletedCase { 
    _CASE_FULLY_COMPLETED_NOT_SET = 0,
    CASE_FULLY_COMPLETED = 13,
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

  getAssignedAnalyst(): ClaimPerson | undefined;
  setAssignedAnalyst(value?: ClaimPerson): Claim;
  hasAssignedAnalyst(): boolean;
  clearAssignedAnalyst(): Claim;

  getServicesList(): Array<ClaimsService>;
  setServicesList(value: Array<ClaimsService>): Claim;
  clearServicesList(): Claim;
  addServices(value?: ClaimsService, index?: number): ClaimsService;

  getBillingNonCoveredFees(): messages_core_message_pb.Decimal | undefined;
  setBillingNonCoveredFees(value?: messages_core_message_pb.Decimal): Claim;
  hasBillingNonCoveredFees(): boolean;
  clearBillingNonCoveredFees(): Claim;

  getBillingNonCoveredServicesHours(): messages_core_message_pb.Decimal | undefined;
  setBillingNonCoveredServicesHours(value?: messages_core_message_pb.Decimal): Claim;
  hasBillingNonCoveredServicesHours(): boolean;
  clearBillingNonCoveredServicesHours(): Claim;

  getMarketValueTotal(): messages_core_message_pb.Decimal | undefined;
  setMarketValueTotal(value?: messages_core_message_pb.Decimal): Claim;
  hasMarketValueTotal(): boolean;
  clearMarketValueTotal(): Claim;

  getDueDate(): number;
  setDueDate(value: number): Claim;
  hasDueDate(): boolean;
  clearDueDate(): Claim;

  getStatus(): ClaimsStatus;
  setStatus(value: ClaimsStatus): Claim;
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

  getPassGroupId(): string;
  setPassGroupId(value: string): Claim;
  hasPassGroupId(): boolean;
  clearPassGroupId(): Claim;

  getChecklistItemsList(): Array<Checklist>;
  setChecklistItemsList(value: Array<Checklist>): Claim;
  clearChecklistItemsList(): Claim;
  addChecklistItems(value?: Checklist, index?: number): Checklist;

  getChecklistComplete(): boolean;
  setChecklistComplete(value: boolean): Claim;

  getSubmittedAt(): number;
  setSubmittedAt(value: number): Claim;
  hasSubmittedAt(): boolean;
  clearSubmittedAt(): Claim;

  getSubmittedByUserId(): number;
  setSubmittedByUserId(value: number): Claim;
  hasSubmittedByUserId(): boolean;
  clearSubmittedByUserId(): Claim;

  getCreatedByUserId(): number;
  setCreatedByUserId(value: number): Claim;
  hasCreatedByUserId(): boolean;
  clearCreatedByUserId(): Claim;

  getCreatedAt(): number;
  setCreatedAt(value: number): Claim;

  getUpdatedAt(): number;
  setUpdatedAt(value: number): Claim;

  getLampCaseId(): number;
  setLampCaseId(value: number): Claim;
  hasLampCaseId(): boolean;
  clearLampCaseId(): Claim;

  getApprovedAt(): number;
  setApprovedAt(value: number): Claim;
  hasApprovedAt(): boolean;
  clearApprovedAt(): Claim;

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
    assignedAnalyst?: ClaimPerson.AsObject,
    servicesList: Array<ClaimsService.AsObject>,
    billingNonCoveredFees?: messages_core_message_pb.Decimal.AsObject,
    billingNonCoveredServicesHours?: messages_core_message_pb.Decimal.AsObject,
    marketValueTotal?: messages_core_message_pb.Decimal.AsObject,
    dueDate?: number,
    status?: ClaimsStatus,
    cancelReason?: string,
    denyReason?: string,
    documentsList: Array<ClaimsDocument.AsObject>,
    passGroupId?: string,
    checklistItemsList: Array<Checklist.AsObject>,
    checklistComplete: boolean,
    submittedAt?: number,
    submittedByUserId?: number,
    createdByUserId?: number,
    createdAt: number,
    updatedAt: number,
    lampCaseId?: number,
    approvedAt?: number,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }

  export enum BillingNonCoveredFeesCase { 
    _BILLING_NON_COVERED_FEES_NOT_SET = 0,
    BILLING_NON_COVERED_FEES = 9,
  }

  export enum BillingNonCoveredServicesHoursCase { 
    _BILLING_NON_COVERED_SERVICES_HOURS_NOT_SET = 0,
    BILLING_NON_COVERED_SERVICES_HOURS = 10,
  }

  export enum MarketValueTotalCase { 
    _MARKET_VALUE_TOTAL_NOT_SET = 0,
    MARKET_VALUE_TOTAL = 11,
  }

  export enum DueDateCase { 
    _DUE_DATE_NOT_SET = 0,
    DUE_DATE = 12,
  }

  export enum StatusCase { 
    _STATUS_NOT_SET = 0,
    STATUS = 13,
  }

  export enum CancelReasonCase { 
    _CANCEL_REASON_NOT_SET = 0,
    CANCEL_REASON = 14,
  }

  export enum DenyReasonCase { 
    _DENY_REASON_NOT_SET = 0,
    DENY_REASON = 15,
  }

  export enum PassGroupIdCase { 
    _PASS_GROUP_ID_NOT_SET = 0,
    PASS_GROUP_ID = 17,
  }

  export enum SubmittedAtCase { 
    _SUBMITTED_AT_NOT_SET = 0,
    SUBMITTED_AT = 20,
  }

  export enum SubmittedByUserIdCase { 
    _SUBMITTED_BY_USER_ID_NOT_SET = 0,
    SUBMITTED_BY_USER_ID = 21,
  }

  export enum CreatedByUserIdCase { 
    _CREATED_BY_USER_ID_NOT_SET = 0,
    CREATED_BY_USER_ID = 22,
  }

  export enum LampCaseIdCase { 
    _LAMP_CASE_ID_NOT_SET = 0,
    LAMP_CASE_ID = 25,
  }

  export enum ApprovedAtCase { 
    _APPROVED_AT_NOT_SET = 0,
    APPROVED_AT = 26,
  }
}

export class CaseClaimDetail extends jspb.Message {
  getId(): number;
  setId(value: number): CaseClaimDetail;

  getServiceList(): Array<string>;
  setServiceList(value: Array<string>): CaseClaimDetail;
  clearServiceList(): CaseClaimDetail;
  addService(value: string, index?: number): CaseClaimDetail;

  getTotalAmount(): messages_core_message_pb.Decimal | undefined;
  setTotalAmount(value?: messages_core_message_pb.Decimal): CaseClaimDetail;
  hasTotalAmount(): boolean;
  clearTotalAmount(): CaseClaimDetail;

  getSubmittedAt(): number;
  setSubmittedAt(value: number): CaseClaimDetail;
  hasSubmittedAt(): boolean;
  clearSubmittedAt(): CaseClaimDetail;

  getStatus(): ClaimsStatus;
  setStatus(value: ClaimsStatus): CaseClaimDetail;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CaseClaimDetail.AsObject;
  static toObject(includeInstance: boolean, msg: CaseClaimDetail): CaseClaimDetail.AsObject;
  static serializeBinaryToWriter(message: CaseClaimDetail, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CaseClaimDetail;
  static deserializeBinaryFromReader(message: CaseClaimDetail, reader: jspb.BinaryReader): CaseClaimDetail;
}

export namespace CaseClaimDetail {
  export type AsObject = {
    id: number,
    serviceList: Array<string>,
    totalAmount?: messages_core_message_pb.Decimal.AsObject,
    submittedAt?: number,
    status: ClaimsStatus,
  }

  export enum SubmittedAtCase { 
    _SUBMITTED_AT_NOT_SET = 0,
    SUBMITTED_AT = 4,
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

  getAttyId(): number;
  setAttyId(value: number): ClaimsListRequest;
  hasAttyId(): boolean;
  clearAttyId(): ClaimsListRequest;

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
    attyId?: number,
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

  export enum AttyIdCase { 
    _ATTY_ID_NOT_SET = 0,
    ATTY_ID = 8,
  }
}

export class ClaimsListResponse extends jspb.Message {
  getClaimList(): Array<Claim>;
  setClaimList(value: Array<Claim>): ClaimsListResponse;
  clearClaimList(): ClaimsListResponse;
  addClaim(value?: Claim, index?: number): Claim;

  getPaginationResponse(): messages_core_message_pb.PaginationResponse | undefined;
  setPaginationResponse(value?: messages_core_message_pb.PaginationResponse): ClaimsListResponse;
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
    paginationResponse?: messages_core_message_pb.PaginationResponse.AsObject,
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

export class ClaimsInReviewRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsInReviewRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsInReviewRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsInReviewRequest): ClaimsInReviewRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsInReviewRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsInReviewRequest;
  static deserializeBinaryFromReader(message: ClaimsInReviewRequest, reader: jspb.BinaryReader): ClaimsInReviewRequest;
}

export namespace ClaimsInReviewRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsInReviewResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsInReviewResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsInReviewResponse): ClaimsInReviewResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsInReviewResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsInReviewResponse;
  static deserializeBinaryFromReader(message: ClaimsInReviewResponse, reader: jspb.BinaryReader): ClaimsInReviewResponse;
}

export namespace ClaimsInReviewResponse {
  export type AsObject = {
  }
}

export class ClaimsQueueForPaymentRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsQueueForPaymentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsQueueForPaymentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsQueueForPaymentRequest): ClaimsQueueForPaymentRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsQueueForPaymentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsQueueForPaymentRequest;
  static deserializeBinaryFromReader(message: ClaimsQueueForPaymentRequest, reader: jspb.BinaryReader): ClaimsQueueForPaymentRequest;
}

export namespace ClaimsQueueForPaymentRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsQueueForPaymentResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsQueueForPaymentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsQueueForPaymentResponse): ClaimsQueueForPaymentResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsQueueForPaymentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsQueueForPaymentResponse;
  static deserializeBinaryFromReader(message: ClaimsQueueForPaymentResponse, reader: jspb.BinaryReader): ClaimsQueueForPaymentResponse;
}

export namespace ClaimsQueueForPaymentResponse {
  export type AsObject = {
  }
}

export class ClaimsClosePaidRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsClosePaidRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsClosePaidRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsClosePaidRequest): ClaimsClosePaidRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsClosePaidRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsClosePaidRequest;
  static deserializeBinaryFromReader(message: ClaimsClosePaidRequest, reader: jspb.BinaryReader): ClaimsClosePaidRequest;
}

export namespace ClaimsClosePaidRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsClosePaidResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsClosePaidResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsClosePaidResponse): ClaimsClosePaidResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsClosePaidResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsClosePaidResponse;
  static deserializeBinaryFromReader(message: ClaimsClosePaidResponse, reader: jspb.BinaryReader): ClaimsClosePaidResponse;
}

export namespace ClaimsClosePaidResponse {
  export type AsObject = {
  }
}

export class ClaimsCloseNotPaidRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsCloseNotPaidRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCloseNotPaidRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCloseNotPaidRequest): ClaimsCloseNotPaidRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsCloseNotPaidRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCloseNotPaidRequest;
  static deserializeBinaryFromReader(message: ClaimsCloseNotPaidRequest, reader: jspb.BinaryReader): ClaimsCloseNotPaidRequest;
}

export namespace ClaimsCloseNotPaidRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsCloseNotPaidResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsCloseNotPaidResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsCloseNotPaidResponse): ClaimsCloseNotPaidResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsCloseNotPaidResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsCloseNotPaidResponse;
  static deserializeBinaryFromReader(message: ClaimsCloseNotPaidResponse, reader: jspb.BinaryReader): ClaimsCloseNotPaidResponse;
}

export namespace ClaimsCloseNotPaidResponse {
  export type AsObject = {
  }
}

export class ClaimsPendingProviderRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsPendingProviderRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingProviderRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingProviderRequest): ClaimsPendingProviderRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingProviderRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingProviderRequest;
  static deserializeBinaryFromReader(message: ClaimsPendingProviderRequest, reader: jspb.BinaryReader): ClaimsPendingProviderRequest;
}

export namespace ClaimsPendingProviderRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsPendingProviderResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingProviderResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingProviderResponse): ClaimsPendingProviderResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingProviderResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingProviderResponse;
  static deserializeBinaryFromReader(message: ClaimsPendingProviderResponse, reader: jspb.BinaryReader): ClaimsPendingProviderResponse;
}

export namespace ClaimsPendingProviderResponse {
  export type AsObject = {
  }
}

export class ClaimsPendingVerificationRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsPendingVerificationRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingVerificationRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingVerificationRequest): ClaimsPendingVerificationRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingVerificationRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingVerificationRequest;
  static deserializeBinaryFromReader(message: ClaimsPendingVerificationRequest, reader: jspb.BinaryReader): ClaimsPendingVerificationRequest;
}

export namespace ClaimsPendingVerificationRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsPendingVerificationResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingVerificationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingVerificationResponse): ClaimsPendingVerificationResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingVerificationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingVerificationResponse;
  static deserializeBinaryFromReader(message: ClaimsPendingVerificationResponse, reader: jspb.BinaryReader): ClaimsPendingVerificationResponse;
}

export namespace ClaimsPendingVerificationResponse {
  export type AsObject = {
  }
}

export class ClaimsPendingInternalReviewRequest extends jspb.Message {
  getId(): number;
  setId(value: number): ClaimsPendingInternalReviewRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingInternalReviewRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingInternalReviewRequest): ClaimsPendingInternalReviewRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingInternalReviewRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingInternalReviewRequest;
  static deserializeBinaryFromReader(message: ClaimsPendingInternalReviewRequest, reader: jspb.BinaryReader): ClaimsPendingInternalReviewRequest;
}

export namespace ClaimsPendingInternalReviewRequest {
  export type AsObject = {
    id: number,
  }
}

export class ClaimsPendingInternalReviewResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsPendingInternalReviewResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsPendingInternalReviewResponse): ClaimsPendingInternalReviewResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsPendingInternalReviewResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsPendingInternalReviewResponse;
  static deserializeBinaryFromReader(message: ClaimsPendingInternalReviewResponse, reader: jspb.BinaryReader): ClaimsPendingInternalReviewResponse;
}

export namespace ClaimsPendingInternalReviewResponse {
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

export class RecoverAssociatedDocumentRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): RecoverAssociatedDocumentRequest;

  getFileId(): string;
  setFileId(value: string): RecoverAssociatedDocumentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RecoverAssociatedDocumentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RecoverAssociatedDocumentRequest): RecoverAssociatedDocumentRequest.AsObject;
  static serializeBinaryToWriter(message: RecoverAssociatedDocumentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RecoverAssociatedDocumentRequest;
  static deserializeBinaryFromReader(message: RecoverAssociatedDocumentRequest, reader: jspb.BinaryReader): RecoverAssociatedDocumentRequest;
}

export namespace RecoverAssociatedDocumentRequest {
  export type AsObject = {
    claimId: number,
    fileId: string,
  }
}

export class RecoverAssociatedDocumentResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RecoverAssociatedDocumentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RecoverAssociatedDocumentResponse): RecoverAssociatedDocumentResponse.AsObject;
  static serializeBinaryToWriter(message: RecoverAssociatedDocumentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RecoverAssociatedDocumentResponse;
  static deserializeBinaryFromReader(message: RecoverAssociatedDocumentResponse, reader: jspb.BinaryReader): RecoverAssociatedDocumentResponse;
}

export namespace RecoverAssociatedDocumentResponse {
  export type AsObject = {
  }
}

export class PermanentlyRemoveAssociatedDocumentRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): PermanentlyRemoveAssociatedDocumentRequest;

  getFileId(): string;
  setFileId(value: string): PermanentlyRemoveAssociatedDocumentRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PermanentlyRemoveAssociatedDocumentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PermanentlyRemoveAssociatedDocumentRequest): PermanentlyRemoveAssociatedDocumentRequest.AsObject;
  static serializeBinaryToWriter(message: PermanentlyRemoveAssociatedDocumentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PermanentlyRemoveAssociatedDocumentRequest;
  static deserializeBinaryFromReader(message: PermanentlyRemoveAssociatedDocumentRequest, reader: jspb.BinaryReader): PermanentlyRemoveAssociatedDocumentRequest;
}

export namespace PermanentlyRemoveAssociatedDocumentRequest {
  export type AsObject = {
    claimId: number,
    fileId: string,
  }
}

export class PermanentlyRemoveAssociatedDocumentResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PermanentlyRemoveAssociatedDocumentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PermanentlyRemoveAssociatedDocumentResponse): PermanentlyRemoveAssociatedDocumentResponse.AsObject;
  static serializeBinaryToWriter(message: PermanentlyRemoveAssociatedDocumentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PermanentlyRemoveAssociatedDocumentResponse;
  static deserializeBinaryFromReader(message: PermanentlyRemoveAssociatedDocumentResponse, reader: jspb.BinaryReader): PermanentlyRemoveAssociatedDocumentResponse;
}

export namespace PermanentlyRemoveAssociatedDocumentResponse {
  export type AsObject = {
  }
}

export class ClaimsAssociateDocsChunkMetadata extends jspb.Message {
  getId(): string;
  setId(value: string): ClaimsAssociateDocsChunkMetadata;
  hasId(): boolean;
  clearId(): ClaimsAssociateDocsChunkMetadata;

  getClaimId(): number;
  setClaimId(value: number): ClaimsAssociateDocsChunkMetadata;

  getFileName(): string;
  setFileName(value: string): ClaimsAssociateDocsChunkMetadata;

  getMimeType(): string;
  setMimeType(value: string): ClaimsAssociateDocsChunkMetadata;

  getCategory(): DocumentCategory;
  setCategory(value: DocumentCategory): ClaimsAssociateDocsChunkMetadata;

  getTotalSize(): number;
  setTotalSize(value: number): ClaimsAssociateDocsChunkMetadata;
  hasTotalSize(): boolean;
  clearTotalSize(): ClaimsAssociateDocsChunkMetadata;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsChunkMetadata.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsChunkMetadata): ClaimsAssociateDocsChunkMetadata.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsChunkMetadata, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsChunkMetadata;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsChunkMetadata, reader: jspb.BinaryReader): ClaimsAssociateDocsChunkMetadata;
}

export namespace ClaimsAssociateDocsChunkMetadata {
  export type AsObject = {
    id?: string,
    claimId: number,
    fileName: string,
    mimeType: string,
    category: DocumentCategory,
    totalSize?: number,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }

  export enum TotalSizeCase { 
    _TOTAL_SIZE_NOT_SET = 0,
    TOTAL_SIZE = 6,
  }
}

export class ClaimsAssociateDocsChunkRequest extends jspb.Message {
  getMetadata(): ClaimsAssociateDocsChunkMetadata | undefined;
  setMetadata(value?: ClaimsAssociateDocsChunkMetadata): ClaimsAssociateDocsChunkRequest;
  hasMetadata(): boolean;
  clearMetadata(): ClaimsAssociateDocsChunkRequest;

  getChunkData(): Uint8Array | string;
  getChunkData_asU8(): Uint8Array;
  getChunkData_asB64(): string;
  setChunkData(value: Uint8Array | string): ClaimsAssociateDocsChunkRequest;

  getSequenceNumber(): number;
  setSequenceNumber(value: number): ClaimsAssociateDocsChunkRequest;

  getIsLastChunk(): boolean;
  setIsLastChunk(value: boolean): ClaimsAssociateDocsChunkRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsChunkRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsChunkRequest): ClaimsAssociateDocsChunkRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsChunkRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsChunkRequest;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsChunkRequest, reader: jspb.BinaryReader): ClaimsAssociateDocsChunkRequest;
}

export namespace ClaimsAssociateDocsChunkRequest {
  export type AsObject = {
    metadata?: ClaimsAssociateDocsChunkMetadata.AsObject,
    chunkData: Uint8Array | string,
    sequenceNumber: number,
    isLastChunk: boolean,
  }
}

export class ClaimsAssociateDocsChunkResponse extends jspb.Message {
  getId(): string;
  setId(value: string): ClaimsAssociateDocsChunkResponse;

  getFileId(): string;
  setFileId(value: string): ClaimsAssociateDocsChunkResponse;
  hasFileId(): boolean;
  clearFileId(): ClaimsAssociateDocsChunkResponse;

  getBytesReceived(): number;
  setBytesReceived(value: number): ClaimsAssociateDocsChunkResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssociateDocsChunkResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssociateDocsChunkResponse): ClaimsAssociateDocsChunkResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssociateDocsChunkResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssociateDocsChunkResponse;
  static deserializeBinaryFromReader(message: ClaimsAssociateDocsChunkResponse, reader: jspb.BinaryReader): ClaimsAssociateDocsChunkResponse;
}

export namespace ClaimsAssociateDocsChunkResponse {
  export type AsObject = {
    id: string,
    fileId?: string,
    bytesReceived: number,
  }

  export enum FileIdCase { 
    _FILE_ID_NOT_SET = 0,
    FILE_ID = 2,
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

export class Note extends jspb.Message {
  getId(): number;
  setId(value: number): Note;

  getClaimId(): number;
  setClaimId(value: number): Note;

  getUserId(): number;
  setUserId(value: number): Note;

  getUserName(): string;
  setUserName(value: string): Note;

  getUserRole(): string;
  setUserRole(value: string): Note;

  getNote(): string;
  setNote(value: string): Note;

  getNoteType(): NoteType | undefined;
  setNoteType(value?: NoteType): Note;
  hasNoteType(): boolean;
  clearNoteType(): Note;

  getIsPinned(): boolean;
  setIsPinned(value: boolean): Note;

  getCreatedAt(): number;
  setCreatedAt(value: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Note.AsObject;
  static toObject(includeInstance: boolean, msg: Note): Note.AsObject;
  static serializeBinaryToWriter(message: Note, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Note;
  static deserializeBinaryFromReader(message: Note, reader: jspb.BinaryReader): Note;
}

export namespace Note {
  export type AsObject = {
    id: number,
    claimId: number,
    userId: number,
    userName: string,
    userRole: string,
    note: string,
    noteType?: NoteType.AsObject,
    isPinned: boolean,
    createdAt: number,
  }
}

export class NoteType extends jspb.Message {
  getName(): string;
  setName(value: string): NoteType;

  getLabel(): string;
  setLabel(value: string): NoteType;

  getColor(): string;
  setColor(value: string): NoteType;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): NoteType.AsObject;
  static toObject(includeInstance: boolean, msg: NoteType): NoteType.AsObject;
  static serializeBinaryToWriter(message: NoteType, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): NoteType;
  static deserializeBinaryFromReader(message: NoteType, reader: jspb.BinaryReader): NoteType;
}

export namespace NoteType {
  export type AsObject = {
    name: string,
    label: string,
    color: string,
  }
}

export class CreateNoteRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): CreateNoteRequest;

  getNote(): string;
  setNote(value: string): CreateNoteRequest;

  getNoteType(): NoteTypeName;
  setNoteType(value: NoteTypeName): CreateNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateNoteRequest): CreateNoteRequest.AsObject;
  static serializeBinaryToWriter(message: CreateNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateNoteRequest;
  static deserializeBinaryFromReader(message: CreateNoteRequest, reader: jspb.BinaryReader): CreateNoteRequest;
}

export namespace CreateNoteRequest {
  export type AsObject = {
    claimId: number,
    note: string,
    noteType: NoteTypeName,
  }
}

export class CreateNoteResponse extends jspb.Message {
  getNote(): Note | undefined;
  setNote(value?: Note): CreateNoteResponse;
  hasNote(): boolean;
  clearNote(): CreateNoteResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateNoteResponse): CreateNoteResponse.AsObject;
  static serializeBinaryToWriter(message: CreateNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateNoteResponse;
  static deserializeBinaryFromReader(message: CreateNoteResponse, reader: jspb.BinaryReader): CreateNoteResponse;
}

export namespace CreateNoteResponse {
  export type AsObject = {
    note?: Note.AsObject,
  }
}

export class DeleteNoteRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): DeleteNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteNoteRequest): DeleteNoteRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteNoteRequest;
  static deserializeBinaryFromReader(message: DeleteNoteRequest, reader: jspb.BinaryReader): DeleteNoteRequest;
}

export namespace DeleteNoteRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class DeleteNoteResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteNoteResponse): DeleteNoteResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteNoteResponse;
  static deserializeBinaryFromReader(message: DeleteNoteResponse, reader: jspb.BinaryReader): DeleteNoteResponse;
}

export namespace DeleteNoteResponse {
  export type AsObject = {
  }
}

export class GetNoteByIdRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): GetNoteByIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNoteByIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNoteByIdRequest): GetNoteByIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetNoteByIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNoteByIdRequest;
  static deserializeBinaryFromReader(message: GetNoteByIdRequest, reader: jspb.BinaryReader): GetNoteByIdRequest;
}

export namespace GetNoteByIdRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class GetNoteByIdResponse extends jspb.Message {
  getNote(): Note | undefined;
  setNote(value?: Note): GetNoteByIdResponse;
  hasNote(): boolean;
  clearNote(): GetNoteByIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNoteByIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNoteByIdResponse): GetNoteByIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetNoteByIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNoteByIdResponse;
  static deserializeBinaryFromReader(message: GetNoteByIdResponse, reader: jspb.BinaryReader): GetNoteByIdResponse;
}

export namespace GetNoteByIdResponse {
  export type AsObject = {
    note?: Note.AsObject,
  }
}

export class GetNotesByIdRequest extends jspb.Message {
  getNoteIdsList(): Array<number>;
  setNoteIdsList(value: Array<number>): GetNotesByIdRequest;
  clearNoteIdsList(): GetNotesByIdRequest;
  addNoteIds(value: number, index?: number): GetNotesByIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByIdRequest): GetNotesByIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetNotesByIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByIdRequest;
  static deserializeBinaryFromReader(message: GetNotesByIdRequest, reader: jspb.BinaryReader): GetNotesByIdRequest;
}

export namespace GetNotesByIdRequest {
  export type AsObject = {
    noteIdsList: Array<number>,
  }
}

export class GetNotesByIdResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetNotesByIdResponse;
  clearNotesList(): GetNotesByIdResponse;
  addNotes(value?: Note, index?: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByIdResponse): GetNotesByIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetNotesByIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByIdResponse;
  static deserializeBinaryFromReader(message: GetNotesByIdResponse, reader: jspb.BinaryReader): GetNotesByIdResponse;
}

export namespace GetNotesByIdResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
  }
}

export class GetNotesByClaimRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): GetNotesByClaimRequest;

  getPage(): number;
  setPage(value: number): GetNotesByClaimRequest;

  getLimit(): number;
  setLimit(value: number): GetNotesByClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByClaimRequest): GetNotesByClaimRequest.AsObject;
  static serializeBinaryToWriter(message: GetNotesByClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByClaimRequest;
  static deserializeBinaryFromReader(message: GetNotesByClaimRequest, reader: jspb.BinaryReader): GetNotesByClaimRequest;
}

export namespace GetNotesByClaimRequest {
  export type AsObject = {
    claimId: number,
    page: number,
    limit: number,
  }
}

export class GetNotesByClaimResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetNotesByClaimResponse;
  clearNotesList(): GetNotesByClaimResponse;
  addNotes(value?: Note, index?: number): Note;

  getPaginationResponse(): messages_core_message_pb.PaginationResponse | undefined;
  setPaginationResponse(value?: messages_core_message_pb.PaginationResponse): GetNotesByClaimResponse;
  hasPaginationResponse(): boolean;
  clearPaginationResponse(): GetNotesByClaimResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByClaimResponse): GetNotesByClaimResponse.AsObject;
  static serializeBinaryToWriter(message: GetNotesByClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByClaimResponse;
  static deserializeBinaryFromReader(message: GetNotesByClaimResponse, reader: jspb.BinaryReader): GetNotesByClaimResponse;
}

export namespace GetNotesByClaimResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
    paginationResponse?: messages_core_message_pb.PaginationResponse.AsObject,
  }
}

export class GetPinnedNotesByClaimRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): GetPinnedNotesByClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetPinnedNotesByClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetPinnedNotesByClaimRequest): GetPinnedNotesByClaimRequest.AsObject;
  static serializeBinaryToWriter(message: GetPinnedNotesByClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetPinnedNotesByClaimRequest;
  static deserializeBinaryFromReader(message: GetPinnedNotesByClaimRequest, reader: jspb.BinaryReader): GetPinnedNotesByClaimRequest;
}

export namespace GetPinnedNotesByClaimRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class GetPinnedNotesByClaimResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetPinnedNotesByClaimResponse;
  clearNotesList(): GetPinnedNotesByClaimResponse;
  addNotes(value?: Note, index?: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetPinnedNotesByClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetPinnedNotesByClaimResponse): GetPinnedNotesByClaimResponse.AsObject;
  static serializeBinaryToWriter(message: GetPinnedNotesByClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetPinnedNotesByClaimResponse;
  static deserializeBinaryFromReader(message: GetPinnedNotesByClaimResponse, reader: jspb.BinaryReader): GetPinnedNotesByClaimResponse;
}

export namespace GetPinnedNotesByClaimResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
  }
}

export class GetNotesByUserRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): GetNotesByUserRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByUserRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByUserRequest): GetNotesByUserRequest.AsObject;
  static serializeBinaryToWriter(message: GetNotesByUserRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByUserRequest;
  static deserializeBinaryFromReader(message: GetNotesByUserRequest, reader: jspb.BinaryReader): GetNotesByUserRequest;
}

export namespace GetNotesByUserRequest {
  export type AsObject = {
    userId: number,
  }
}

export class GetNotesByUserResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetNotesByUserResponse;
  clearNotesList(): GetNotesByUserResponse;
  addNotes(value?: Note, index?: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByUserResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByUserResponse): GetNotesByUserResponse.AsObject;
  static serializeBinaryToWriter(message: GetNotesByUserResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByUserResponse;
  static deserializeBinaryFromReader(message: GetNotesByUserResponse, reader: jspb.BinaryReader): GetNotesByUserResponse;
}

export namespace GetNotesByUserResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
  }
}

export class PinNoteRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): PinNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PinNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PinNoteRequest): PinNoteRequest.AsObject;
  static serializeBinaryToWriter(message: PinNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PinNoteRequest;
  static deserializeBinaryFromReader(message: PinNoteRequest, reader: jspb.BinaryReader): PinNoteRequest;
}

export namespace PinNoteRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class PinNoteResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PinNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PinNoteResponse): PinNoteResponse.AsObject;
  static serializeBinaryToWriter(message: PinNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PinNoteResponse;
  static deserializeBinaryFromReader(message: PinNoteResponse, reader: jspb.BinaryReader): PinNoteResponse;
}

export namespace PinNoteResponse {
  export type AsObject = {
  }
}

export class UnpinNoteRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): UnpinNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UnpinNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UnpinNoteRequest): UnpinNoteRequest.AsObject;
  static serializeBinaryToWriter(message: UnpinNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UnpinNoteRequest;
  static deserializeBinaryFromReader(message: UnpinNoteRequest, reader: jspb.BinaryReader): UnpinNoteRequest;
}

export namespace UnpinNoteRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class UnpinNoteResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UnpinNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UnpinNoteResponse): UnpinNoteResponse.AsObject;
  static serializeBinaryToWriter(message: UnpinNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UnpinNoteResponse;
  static deserializeBinaryFromReader(message: UnpinNoteResponse, reader: jspb.BinaryReader): UnpinNoteResponse;
}

export namespace UnpinNoteResponse {
  export type AsObject = {
  }
}

export class Activity extends jspb.Message {
  getId(): number;
  setId(value: number): Activity;
  hasId(): boolean;
  clearId(): Activity;

  getClaimId(): number;
  setClaimId(value: number): Activity;

  getUserId(): number;
  setUserId(value: number): Activity;
  hasUserId(): boolean;
  clearUserId(): Activity;

  getUserName(): string;
  setUserName(value: string): Activity;
  hasUserName(): boolean;
  clearUserName(): Activity;

  getUserRole(): string;
  setUserRole(value: string): Activity;
  hasUserRole(): boolean;
  clearUserRole(): Activity;

  getActivityType(): ActivityType | undefined;
  setActivityType(value?: ActivityType): Activity;
  hasActivityType(): boolean;
  clearActivityType(): Activity;

  getActivityMessage(): string;
  setActivityMessage(value: string): Activity;

  getActivityLog(): string;
  setActivityLog(value: string): Activity;

  getCreatedAt(): number;
  setCreatedAt(value: number): Activity;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Activity.AsObject;
  static toObject(includeInstance: boolean, msg: Activity): Activity.AsObject;
  static serializeBinaryToWriter(message: Activity, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Activity;
  static deserializeBinaryFromReader(message: Activity, reader: jspb.BinaryReader): Activity;
}

export namespace Activity {
  export type AsObject = {
    id?: number,
    claimId: number,
    userId?: number,
    userName?: string,
    userRole?: string,
    activityType?: ActivityType.AsObject,
    activityMessage: string,
    activityLog: string,
    createdAt: number,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }

  export enum UserIdCase { 
    _USER_ID_NOT_SET = 0,
    USER_ID = 3,
  }

  export enum UserNameCase { 
    _USER_NAME_NOT_SET = 0,
    USER_NAME = 4,
  }

  export enum UserRoleCase { 
    _USER_ROLE_NOT_SET = 0,
    USER_ROLE = 5,
  }
}

export class ActivityType extends jspb.Message {
  getId(): string;
  setId(value: string): ActivityType;

  getLabel(): string;
  setLabel(value: string): ActivityType;

  getColor(): string;
  setColor(value: string): ActivityType;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ActivityType.AsObject;
  static toObject(includeInstance: boolean, msg: ActivityType): ActivityType.AsObject;
  static serializeBinaryToWriter(message: ActivityType, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ActivityType;
  static deserializeBinaryFromReader(message: ActivityType, reader: jspb.BinaryReader): ActivityType;
}

export namespace ActivityType {
  export type AsObject = {
    id: string,
    label: string,
    color: string,
  }
}

export class CreateActivityRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): CreateActivityRequest;

  getUserId(): number;
  setUserId(value: number): CreateActivityRequest;
  hasUserId(): boolean;
  clearUserId(): CreateActivityRequest;

  getUserName(): string;
  setUserName(value: string): CreateActivityRequest;
  hasUserName(): boolean;
  clearUserName(): CreateActivityRequest;

  getUserRole(): string;
  setUserRole(value: string): CreateActivityRequest;
  hasUserRole(): boolean;
  clearUserRole(): CreateActivityRequest;

  getActivityType(): ActivityTypeName;
  setActivityType(value: ActivityTypeName): CreateActivityRequest;

  getActivityMessage(): string;
  setActivityMessage(value: string): CreateActivityRequest;

  getActivityLog(): string;
  setActivityLog(value: string): CreateActivityRequest;

  getCreatedAt(): number;
  setCreatedAt(value: number): CreateActivityRequest;
  hasCreatedAt(): boolean;
  clearCreatedAt(): CreateActivityRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateActivityRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateActivityRequest): CreateActivityRequest.AsObject;
  static serializeBinaryToWriter(message: CreateActivityRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateActivityRequest;
  static deserializeBinaryFromReader(message: CreateActivityRequest, reader: jspb.BinaryReader): CreateActivityRequest;
}

export namespace CreateActivityRequest {
  export type AsObject = {
    claimId: number,
    userId?: number,
    userName?: string,
    userRole?: string,
    activityType: ActivityTypeName,
    activityMessage: string,
    activityLog: string,
    createdAt?: number,
  }

  export enum UserIdCase { 
    _USER_ID_NOT_SET = 0,
    USER_ID = 2,
  }

  export enum UserNameCase { 
    _USER_NAME_NOT_SET = 0,
    USER_NAME = 3,
  }

  export enum UserRoleCase { 
    _USER_ROLE_NOT_SET = 0,
    USER_ROLE = 4,
  }

  export enum CreatedAtCase { 
    _CREATED_AT_NOT_SET = 0,
    CREATED_AT = 8,
  }
}

export class CreateActivityResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateActivityResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateActivityResponse): CreateActivityResponse.AsObject;
  static serializeBinaryToWriter(message: CreateActivityResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateActivityResponse;
  static deserializeBinaryFromReader(message: CreateActivityResponse, reader: jspb.BinaryReader): CreateActivityResponse;
}

export namespace CreateActivityResponse {
  export type AsObject = {
  }
}

export class GetActivityTypesRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetActivityTypesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetActivityTypesRequest): GetActivityTypesRequest.AsObject;
  static serializeBinaryToWriter(message: GetActivityTypesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetActivityTypesRequest;
  static deserializeBinaryFromReader(message: GetActivityTypesRequest, reader: jspb.BinaryReader): GetActivityTypesRequest;
}

export namespace GetActivityTypesRequest {
  export type AsObject = {
  }
}

export class GetActivityTypesResponse extends jspb.Message {
  getActivityTypesList(): Array<ActivityType>;
  setActivityTypesList(value: Array<ActivityType>): GetActivityTypesResponse;
  clearActivityTypesList(): GetActivityTypesResponse;
  addActivityTypes(value?: ActivityType, index?: number): ActivityType;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetActivityTypesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetActivityTypesResponse): GetActivityTypesResponse.AsObject;
  static serializeBinaryToWriter(message: GetActivityTypesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetActivityTypesResponse;
  static deserializeBinaryFromReader(message: GetActivityTypesResponse, reader: jspb.BinaryReader): GetActivityTypesResponse;
}

export namespace GetActivityTypesResponse {
  export type AsObject = {
    activityTypesList: Array<ActivityType.AsObject>,
  }
}

export class GetActivitiesByClaimIdRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): GetActivitiesByClaimIdRequest;

  getPage(): number;
  setPage(value: number): GetActivitiesByClaimIdRequest;

  getLimit(): number;
  setLimit(value: number): GetActivitiesByClaimIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetActivitiesByClaimIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetActivitiesByClaimIdRequest): GetActivitiesByClaimIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetActivitiesByClaimIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetActivitiesByClaimIdRequest;
  static deserializeBinaryFromReader(message: GetActivitiesByClaimIdRequest, reader: jspb.BinaryReader): GetActivitiesByClaimIdRequest;
}

export namespace GetActivitiesByClaimIdRequest {
  export type AsObject = {
    claimId: number,
    page: number,
    limit: number,
  }
}

export class GetActivitiesByClaimIdResponse extends jspb.Message {
  getActivitiesList(): Array<Activity>;
  setActivitiesList(value: Array<Activity>): GetActivitiesByClaimIdResponse;
  clearActivitiesList(): GetActivitiesByClaimIdResponse;
  addActivities(value?: Activity, index?: number): Activity;

  getPaginationResponse(): messages_core_message_pb.PaginationResponse | undefined;
  setPaginationResponse(value?: messages_core_message_pb.PaginationResponse): GetActivitiesByClaimIdResponse;
  hasPaginationResponse(): boolean;
  clearPaginationResponse(): GetActivitiesByClaimIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetActivitiesByClaimIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetActivitiesByClaimIdResponse): GetActivitiesByClaimIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetActivitiesByClaimIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetActivitiesByClaimIdResponse;
  static deserializeBinaryFromReader(message: GetActivitiesByClaimIdResponse, reader: jspb.BinaryReader): GetActivitiesByClaimIdResponse;
}

export namespace GetActivitiesByClaimIdResponse {
  export type AsObject = {
    activitiesList: Array<Activity.AsObject>,
    paginationResponse?: messages_core_message_pb.PaginationResponse.AsObject,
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

export class ClaimsSubmitRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): ClaimsSubmitRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsSubmitRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsSubmitRequest): ClaimsSubmitRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsSubmitRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsSubmitRequest;
  static deserializeBinaryFromReader(message: ClaimsSubmitRequest, reader: jspb.BinaryReader): ClaimsSubmitRequest;
}

export namespace ClaimsSubmitRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class ClaimsSubmitResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsSubmitResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsSubmitResponse): ClaimsSubmitResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsSubmitResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsSubmitResponse;
  static deserializeBinaryFromReader(message: ClaimsSubmitResponse, reader: jspb.BinaryReader): ClaimsSubmitResponse;
}

export namespace ClaimsSubmitResponse {
  export type AsObject = {
  }
}

export class ClaimsAssignAnalystRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): ClaimsAssignAnalystRequest;

  getAssignedAnalystId(): number;
  setAssignedAnalystId(value: number): ClaimsAssignAnalystRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssignAnalystRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssignAnalystRequest): ClaimsAssignAnalystRequest.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssignAnalystRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssignAnalystRequest;
  static deserializeBinaryFromReader(message: ClaimsAssignAnalystRequest, reader: jspb.BinaryReader): ClaimsAssignAnalystRequest;
}

export namespace ClaimsAssignAnalystRequest {
  export type AsObject = {
    claimId: number,
    assignedAnalystId: number,
  }
}

export class ClaimsAssignAnalystResponse extends jspb.Message {
  getAssignedAnalyst(): ClaimPerson | undefined;
  setAssignedAnalyst(value?: ClaimPerson): ClaimsAssignAnalystResponse;
  hasAssignedAnalyst(): boolean;
  clearAssignedAnalyst(): ClaimsAssignAnalystResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsAssignAnalystResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsAssignAnalystResponse): ClaimsAssignAnalystResponse.AsObject;
  static serializeBinaryToWriter(message: ClaimsAssignAnalystResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsAssignAnalystResponse;
  static deserializeBinaryFromReader(message: ClaimsAssignAnalystResponse, reader: jspb.BinaryReader): ClaimsAssignAnalystResponse;
}

export namespace ClaimsAssignAnalystResponse {
  export type AsObject = {
    assignedAnalyst?: ClaimPerson.AsObject,
  }
}

export class GetAnalystsRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAnalystsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAnalystsRequest): GetAnalystsRequest.AsObject;
  static serializeBinaryToWriter(message: GetAnalystsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAnalystsRequest;
  static deserializeBinaryFromReader(message: GetAnalystsRequest, reader: jspb.BinaryReader): GetAnalystsRequest;
}

export namespace GetAnalystsRequest {
  export type AsObject = {
  }
}

export class GetAnalystsResponse extends jspb.Message {
  getAnalystsList(): Array<ClaimPerson>;
  setAnalystsList(value: Array<ClaimPerson>): GetAnalystsResponse;
  clearAnalystsList(): GetAnalystsResponse;
  addAnalysts(value?: ClaimPerson, index?: number): ClaimPerson;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAnalystsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAnalystsResponse): GetAnalystsResponse.AsObject;
  static serializeBinaryToWriter(message: GetAnalystsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAnalystsResponse;
  static deserializeBinaryFromReader(message: GetAnalystsResponse, reader: jspb.BinaryReader): GetAnalystsResponse;
}

export namespace GetAnalystsResponse {
  export type AsObject = {
    analystsList: Array<ClaimPerson.AsObject>,
  }
}

export class ExportPaymentsToCsvRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ExportPaymentsToCsvRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ExportPaymentsToCsvRequest): ExportPaymentsToCsvRequest.AsObject;
  static serializeBinaryToWriter(message: ExportPaymentsToCsvRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ExportPaymentsToCsvRequest;
  static deserializeBinaryFromReader(message: ExportPaymentsToCsvRequest, reader: jspb.BinaryReader): ExportPaymentsToCsvRequest;
}

export namespace ExportPaymentsToCsvRequest {
  export type AsObject = {
  }
}

export class ExportPaymentsToCsvResponse extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): ExportPaymentsToCsvResponse;

  getFileName(): string;
  setFileName(value: string): ExportPaymentsToCsvResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ExportPaymentsToCsvResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ExportPaymentsToCsvResponse): ExportPaymentsToCsvResponse.AsObject;
  static serializeBinaryToWriter(message: ExportPaymentsToCsvResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ExportPaymentsToCsvResponse;
  static deserializeBinaryFromReader(message: ExportPaymentsToCsvResponse, reader: jspb.BinaryReader): ExportPaymentsToCsvResponse;
}

export namespace ExportPaymentsToCsvResponse {
  export type AsObject = {
    fileId: string,
    fileName: string,
  }
}

export class CreatePaymentExportRequest extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): CreatePaymentExportRequest;

  getClaimId(): number;
  setClaimId(value: number): CreatePaymentExportRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreatePaymentExportRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreatePaymentExportRequest): CreatePaymentExportRequest.AsObject;
  static serializeBinaryToWriter(message: CreatePaymentExportRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreatePaymentExportRequest;
  static deserializeBinaryFromReader(message: CreatePaymentExportRequest, reader: jspb.BinaryReader): CreatePaymentExportRequest;
}

export namespace CreatePaymentExportRequest {
  export type AsObject = {
    fileId: string,
    claimId: number,
  }
}

export class CreatePaymentExportResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreatePaymentExportResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreatePaymentExportResponse): CreatePaymentExportResponse.AsObject;
  static serializeBinaryToWriter(message: CreatePaymentExportResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreatePaymentExportResponse;
  static deserializeBinaryFromReader(message: CreatePaymentExportResponse, reader: jspb.BinaryReader): CreatePaymentExportResponse;
}

export namespace CreatePaymentExportResponse {
  export type AsObject = {
  }
}

export class PaymentExport extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): PaymentExport;

  getFileName(): string;
  setFileName(value: string): PaymentExport;

  getCreatedByUserId(): number;
  setCreatedByUserId(value: number): PaymentExport;

  getCreatedByUserName(): string;
  setCreatedByUserName(value: string): PaymentExport;

  getCreatedAt(): number;
  setCreatedAt(value: number): PaymentExport;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentExport.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentExport): PaymentExport.AsObject;
  static serializeBinaryToWriter(message: PaymentExport, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentExport;
  static deserializeBinaryFromReader(message: PaymentExport, reader: jspb.BinaryReader): PaymentExport;
}

export namespace PaymentExport {
  export type AsObject = {
    fileId: string,
    fileName: string,
    createdByUserId: number,
    createdByUserName: string,
    createdAt: number,
  }
}

export class PaymentExportListRequest extends jspb.Message {
  getPage(): number;
  setPage(value: number): PaymentExportListRequest;

  getLimit(): number;
  setLimit(value: number): PaymentExportListRequest;

  getSortField(): string;
  setSortField(value: string): PaymentExportListRequest;
  hasSortField(): boolean;
  clearSortField(): PaymentExportListRequest;

  getSortDir(): string;
  setSortDir(value: string): PaymentExportListRequest;
  hasSortDir(): boolean;
  clearSortDir(): PaymentExportListRequest;

  getSearchField(): string;
  setSearchField(value: string): PaymentExportListRequest;
  hasSearchField(): boolean;
  clearSearchField(): PaymentExportListRequest;

  getSearchString(): string;
  setSearchString(value: string): PaymentExportListRequest;
  hasSearchString(): boolean;
  clearSearchString(): PaymentExportListRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentExportListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentExportListRequest): PaymentExportListRequest.AsObject;
  static serializeBinaryToWriter(message: PaymentExportListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentExportListRequest;
  static deserializeBinaryFromReader(message: PaymentExportListRequest, reader: jspb.BinaryReader): PaymentExportListRequest;
}

export namespace PaymentExportListRequest {
  export type AsObject = {
    page: number,
    limit: number,
    sortField?: string,
    sortDir?: string,
    searchField?: string,
    searchString?: string,
  }

  export enum SortFieldCase { 
    _SORT_FIELD_NOT_SET = 0,
    SORT_FIELD = 3,
  }

  export enum SortDirCase { 
    _SORT_DIR_NOT_SET = 0,
    SORT_DIR = 4,
  }

  export enum SearchFieldCase { 
    _SEARCH_FIELD_NOT_SET = 0,
    SEARCH_FIELD = 5,
  }

  export enum SearchStringCase { 
    _SEARCH_STRING_NOT_SET = 0,
    SEARCH_STRING = 6,
  }
}

export class PaymentExportListResponse extends jspb.Message {
  getPaymentExportsList(): Array<PaymentExport>;
  setPaymentExportsList(value: Array<PaymentExport>): PaymentExportListResponse;
  clearPaymentExportsList(): PaymentExportListResponse;
  addPaymentExports(value?: PaymentExport, index?: number): PaymentExport;

  getPaginationResponse(): messages_core_message_pb.PaginationResponse | undefined;
  setPaginationResponse(value?: messages_core_message_pb.PaginationResponse): PaymentExportListResponse;
  hasPaginationResponse(): boolean;
  clearPaginationResponse(): PaymentExportListResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentExportListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentExportListResponse): PaymentExportListResponse.AsObject;
  static serializeBinaryToWriter(message: PaymentExportListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentExportListResponse;
  static deserializeBinaryFromReader(message: PaymentExportListResponse, reader: jspb.BinaryReader): PaymentExportListResponse;
}

export namespace PaymentExportListResponse {
  export type AsObject = {
    paymentExportsList: Array<PaymentExport.AsObject>,
    paginationResponse?: messages_core_message_pb.PaginationResponse.AsObject,
  }
}

export class GetApprovedCountForAnalystRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetApprovedCountForAnalystRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetApprovedCountForAnalystRequest): GetApprovedCountForAnalystRequest.AsObject;
  static serializeBinaryToWriter(message: GetApprovedCountForAnalystRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetApprovedCountForAnalystRequest;
  static deserializeBinaryFromReader(message: GetApprovedCountForAnalystRequest, reader: jspb.BinaryReader): GetApprovedCountForAnalystRequest;
}

export namespace GetApprovedCountForAnalystRequest {
  export type AsObject = {
  }
}

export class GetApprovedCountForAnalystResponse extends jspb.Message {
  getCount(): number;
  setCount(value: number): GetApprovedCountForAnalystResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetApprovedCountForAnalystResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetApprovedCountForAnalystResponse): GetApprovedCountForAnalystResponse.AsObject;
  static serializeBinaryToWriter(message: GetApprovedCountForAnalystResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetApprovedCountForAnalystResponse;
  static deserializeBinaryFromReader(message: GetApprovedCountForAnalystResponse, reader: jspb.BinaryReader): GetApprovedCountForAnalystResponse;
}

export namespace GetApprovedCountForAnalystResponse {
  export type AsObject = {
    count: number,
  }
}

export class Checklist extends jspb.Message {
  getId(): number;
  setId(value: number): Checklist;

  getClaimId(): number;
  setClaimId(value: number): Checklist;

  getLabel(): string;
  setLabel(value: string): Checklist;

  getChecklistType(): ChecklistType;
  setChecklistType(value: ChecklistType): Checklist;

  getValue(): boolean;
  setValue(value: boolean): Checklist;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Checklist.AsObject;
  static toObject(includeInstance: boolean, msg: Checklist): Checklist.AsObject;
  static serializeBinaryToWriter(message: Checklist, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Checklist;
  static deserializeBinaryFromReader(message: Checklist, reader: jspb.BinaryReader): Checklist;
}

export namespace Checklist {
  export type AsObject = {
    id: number,
    claimId: number,
    label: string,
    checklistType: ChecklistType,
    value: boolean,
  }
}

export class UpsertChecklistItemRequest extends jspb.Message {
  getId(): number;
  setId(value: number): UpsertChecklistItemRequest;
  hasId(): boolean;
  clearId(): UpsertChecklistItemRequest;

  getClaimId(): number;
  setClaimId(value: number): UpsertChecklistItemRequest;

  getLabel(): string;
  setLabel(value: string): UpsertChecklistItemRequest;

  getChecklistType(): ChecklistType;
  setChecklistType(value: ChecklistType): UpsertChecklistItemRequest;

  getValue(): boolean;
  setValue(value: boolean): UpsertChecklistItemRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertChecklistItemRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertChecklistItemRequest): UpsertChecklistItemRequest.AsObject;
  static serializeBinaryToWriter(message: UpsertChecklistItemRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertChecklistItemRequest;
  static deserializeBinaryFromReader(message: UpsertChecklistItemRequest, reader: jspb.BinaryReader): UpsertChecklistItemRequest;
}

export namespace UpsertChecklistItemRequest {
  export type AsObject = {
    id?: number,
    claimId: number,
    label: string,
    checklistType: ChecklistType,
    value: boolean,
  }

  export enum IdCase { 
    _ID_NOT_SET = 0,
    ID = 1,
  }
}

export class UpsertChecklistItemResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpsertChecklistItemResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpsertChecklistItemResponse): UpsertChecklistItemResponse.AsObject;
  static serializeBinaryToWriter(message: UpsertChecklistItemResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpsertChecklistItemResponse;
  static deserializeBinaryFromReader(message: UpsertChecklistItemResponse, reader: jspb.BinaryReader): UpsertChecklistItemResponse;
}

export namespace UpsertChecklistItemResponse {
  export type AsObject = {
  }
}

export class GetChecklistItemsByClaimIdRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): GetChecklistItemsByClaimIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetChecklistItemsByClaimIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetChecklistItemsByClaimIdRequest): GetChecklistItemsByClaimIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetChecklistItemsByClaimIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetChecklistItemsByClaimIdRequest;
  static deserializeBinaryFromReader(message: GetChecklistItemsByClaimIdRequest, reader: jspb.BinaryReader): GetChecklistItemsByClaimIdRequest;
}

export namespace GetChecklistItemsByClaimIdRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class GetChecklistItemsByClaimIdResponse extends jspb.Message {
  getChecklistItemsList(): Array<Checklist>;
  setChecklistItemsList(value: Array<Checklist>): GetChecklistItemsByClaimIdResponse;
  clearChecklistItemsList(): GetChecklistItemsByClaimIdResponse;
  addChecklistItems(value?: Checklist, index?: number): Checklist;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetChecklistItemsByClaimIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetChecklistItemsByClaimIdResponse): GetChecklistItemsByClaimIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetChecklistItemsByClaimIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetChecklistItemsByClaimIdResponse;
  static deserializeBinaryFromReader(message: GetChecklistItemsByClaimIdResponse, reader: jspb.BinaryReader): GetChecklistItemsByClaimIdResponse;
}

export namespace GetChecklistItemsByClaimIdResponse {
  export type AsObject = {
    checklistItemsList: Array<Checklist.AsObject>,
  }
}

export class GetChecklistTemplateRequest extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetChecklistTemplateRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetChecklistTemplateRequest): GetChecklistTemplateRequest.AsObject;
  static serializeBinaryToWriter(message: GetChecklistTemplateRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetChecklistTemplateRequest;
  static deserializeBinaryFromReader(message: GetChecklistTemplateRequest, reader: jspb.BinaryReader): GetChecklistTemplateRequest;
}

export namespace GetChecklistTemplateRequest {
  export type AsObject = {
  }
}

export class GetChecklistTemplateResponse extends jspb.Message {
  getChecklistItemsList(): Array<Checklist>;
  setChecklistItemsList(value: Array<Checklist>): GetChecklistTemplateResponse;
  clearChecklistItemsList(): GetChecklistTemplateResponse;
  addChecklistItems(value?: Checklist, index?: number): Checklist;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetChecklistTemplateResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetChecklistTemplateResponse): GetChecklistTemplateResponse.AsObject;
  static serializeBinaryToWriter(message: GetChecklistTemplateResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetChecklistTemplateResponse;
  static deserializeBinaryFromReader(message: GetChecklistTemplateResponse, reader: jspb.BinaryReader): GetChecklistTemplateResponse;
}

export namespace GetChecklistTemplateResponse {
  export type AsObject = {
    checklistItemsList: Array<Checklist.AsObject>,
  }
}

export class GetClaimDetailListingRequest extends jspb.Message {
  getCaseId(): number;
  setCaseId(value: number): GetClaimDetailListingRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetClaimDetailListingRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetClaimDetailListingRequest): GetClaimDetailListingRequest.AsObject;
  static serializeBinaryToWriter(message: GetClaimDetailListingRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetClaimDetailListingRequest;
  static deserializeBinaryFromReader(message: GetClaimDetailListingRequest, reader: jspb.BinaryReader): GetClaimDetailListingRequest;
}

export namespace GetClaimDetailListingRequest {
  export type AsObject = {
    caseId: number,
  }
}

export class GetClaimDetailListingResponse extends jspb.Message {
  getClaimsList(): Array<CaseClaimDetail>;
  setClaimsList(value: Array<CaseClaimDetail>): GetClaimDetailListingResponse;
  clearClaimsList(): GetClaimDetailListingResponse;
  addClaims(value?: CaseClaimDetail, index?: number): CaseClaimDetail;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetClaimDetailListingResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetClaimDetailListingResponse): GetClaimDetailListingResponse.AsObject;
  static serializeBinaryToWriter(message: GetClaimDetailListingResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetClaimDetailListingResponse;
  static deserializeBinaryFromReader(message: GetClaimDetailListingResponse, reader: jspb.BinaryReader): GetClaimDetailListingResponse;
}

export namespace GetClaimDetailListingResponse {
  export type AsObject = {
    claimsList: Array<CaseClaimDetail.AsObject>,
  }
}

export class ClaimsDueDates extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): ClaimsDueDates;

  getDueDate(): number;
  setDueDate(value: number): ClaimsDueDates;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsDueDates.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsDueDates): ClaimsDueDates.AsObject;
  static serializeBinaryToWriter(message: ClaimsDueDates, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsDueDates;
  static deserializeBinaryFromReader(message: ClaimsDueDates, reader: jspb.BinaryReader): ClaimsDueDates;
}

export namespace ClaimsDueDates {
  export type AsObject = {
    claimId: number,
    dueDate: number,
  }
}

export class UpdateClaimsDueDatesRequest extends jspb.Message {
  getClaimsDueDatesList(): Array<ClaimsDueDates>;
  setClaimsDueDatesList(value: Array<ClaimsDueDates>): UpdateClaimsDueDatesRequest;
  clearClaimsDueDatesList(): UpdateClaimsDueDatesRequest;
  addClaimsDueDates(value?: ClaimsDueDates, index?: number): ClaimsDueDates;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateClaimsDueDatesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateClaimsDueDatesRequest): UpdateClaimsDueDatesRequest.AsObject;
  static serializeBinaryToWriter(message: UpdateClaimsDueDatesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateClaimsDueDatesRequest;
  static deserializeBinaryFromReader(message: UpdateClaimsDueDatesRequest, reader: jspb.BinaryReader): UpdateClaimsDueDatesRequest;
}

export namespace UpdateClaimsDueDatesRequest {
  export type AsObject = {
    claimsDueDatesList: Array<ClaimsDueDates.AsObject>,
  }
}

export class UpdateClaimsDueDatesResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UpdateClaimsDueDatesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UpdateClaimsDueDatesResponse): UpdateClaimsDueDatesResponse.AsObject;
  static serializeBinaryToWriter(message: UpdateClaimsDueDatesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UpdateClaimsDueDatesResponse;
  static deserializeBinaryFromReader(message: UpdateClaimsDueDatesResponse, reader: jspb.BinaryReader): UpdateClaimsDueDatesResponse;
}

export namespace UpdateClaimsDueDatesResponse {
  export type AsObject = {
  }
}

export enum MemberType { 
  PRIMARY = 0,
  SPOUSE = 1,
  DOMESTIC_PARTNER = 2,
  DEPENDANT_CHILD = 3,
  ELDER_PARENT = 4,
  OTHER = 5,
}
export enum BillingProviderType { 
  ATTORNEY = 0,
  PARALEGAL = 1,
}
export enum DocumentCategory { 
  INVOICES = 0,
  SUPPORTING_DOCUMENTS = 1,
  PROOF_OF_FULL_TIME_SCHOOL_ENROLLMENT = 2,
  CLAIM_FORMS = 3,
}
export enum ClaimsStatus { 
  DRAFT = 0,
  SUBMITTED = 1,
  IN_REVIEW = 2,
  CANCELLED = 3,
  APPROVED = 4,
  DENIED = 5,
  QUEUED_FOR_PAYMENT = 6,
  CLOSED_NOT_PAID = 7,
  CLOSED_PAID = 8,
  ARCHIVED = 9,
  PENDING_PROVIDER = 10,
  PENDING_VERIFICATION = 11,
  PENDING_INTERNAL_REVIEW = 12,
}
export enum NoteTypeName { 
  NOTE_TYPE_GENERAL = 0,
  NOTE_TYPE_CASE_REVIEW = 1,
  NOTE_TYPE_FOLLOW_UP = 2,
  NOTE_TYPE_OTHER = 3,
}
export enum ActivityTypeName { 
  ASSIGNMENT = 0,
  BILLING = 1,
  CHECKLIST = 2,
  DOCUMENT = 3,
  GENERAL = 4,
  NOTE = 5,
  SERVICE = 6,
  STATUS = 7,
}
export enum ChecklistType { 
  ELIGIBILITY_ACTIVE = 0,
  ELIGIBILITY_SINGLE_OR_FAMILY = 1,
  ELIGIBILITY_ELIGIBLE = 2,
  ELIGIBILITY_DEPENDENT = 3,
  ELIGIBILITY_PREMIUMS = 4,
  ELIGIBILITY_PREVIOUS_PAYMENT = 5,
  INVOICES_REQUIREMENTS = 6,
  INVOICES_ELIGIBLE_DATES = 7,
  INVOICES_HOURS_BILLED = 8,
  INVOICES_NON_ALLOWABLE_CHARGES = 9,
  INVOICES_PLAN_MAXIMUM = 10,
  DOCS_SERVICES_FOR_ELIGIBLE = 11,
  DOCS_BEST_EVIDENCE_BACKUP = 12,
  DOCS_INVOICE_DATE_CHECK = 13,
}
