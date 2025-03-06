import * as jspb from 'google-protobuf'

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

  getRaterMaxRate(): google_type_decimal_pb.Decimal | undefined;
  setRaterMaxRate(value?: google_type_decimal_pb.Decimal): LegalBenefit;
  hasRaterMaxRate(): boolean;
  clearRaterMaxRate(): LegalBenefit;

  getMatterLimitations(): string;
  setMatterLimitations(value: string): LegalBenefit;

  getPaidInFull(): boolean;
  setPaidInFull(value: boolean): LegalBenefit;

  getCoversEligibleParents(): boolean;
  setCoversEligibleParents(value: boolean): LegalBenefit;

  getUsesPerYear(): number;
  setUsesPerYear(value: number): LegalBenefit;
  hasUsesPerYear(): boolean;
  clearUsesPerYear(): LegalBenefit;

  getMatterSpecialInstructions(): string;
  setMatterSpecialInstructions(value: string): LegalBenefit;

  getProviderInstructions(): string;
  setProviderInstructions(value: string): LegalBenefit;
  hasProviderInstructions(): boolean;
  clearProviderInstructions(): LegalBenefit;

  getBenefitsGroupingId(): number;
  setBenefitsGroupingId(value: number): LegalBenefit;
  hasBenefitsGroupingId(): boolean;
  clearBenefitsGroupingId(): LegalBenefit;

  getBenefitsGroupingTitle(): string;
  setBenefitsGroupingTitle(value: string): LegalBenefit;
  hasBenefitsGroupingTitle(): boolean;
  clearBenefitsGroupingTitle(): LegalBenefit;

  getPrimarymember(): boolean;
  setPrimarymember(value: boolean): LegalBenefit;

  getSpouse(): boolean;
  setSpouse(value: boolean): LegalBenefit;

  getDomesticpartner(): boolean;
  setDomesticpartner(value: boolean): LegalBenefit;

  getDependantchild(): boolean;
  setDependantchild(value: boolean): LegalBenefit;

  getElderparent(): boolean;
  setElderparent(value: boolean): LegalBenefit;

  getUsesPerYearDefinition(): UsesPerYearDefinition;
  setUsesPerYearDefinition(value: UsesPerYearDefinition): LegalBenefit;
  hasUsesPerYearDefinition(): boolean;
  clearUsesPerYearDefinition(): LegalBenefit;

  getBillingtype(): BillingTypeEnum;
  setBillingtype(value: BillingTypeEnum): LegalBenefit;
  hasBillingtype(): boolean;
  clearBillingtype(): LegalBenefit;

  getLgpolicyid(): number;
  setLgpolicyid(value: number): LegalBenefit;
  hasLgpolicyid(): boolean;
  clearLgpolicyid(): LegalBenefit;

  getIsestateplanning(): boolean;
  setIsestateplanning(value: boolean): LegalBenefit;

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
    raterMaxRate?: google_type_decimal_pb.Decimal.AsObject,
    matterLimitations: string,
    paidInFull: boolean,
    coversEligibleParents: boolean,
    usesPerYear?: number,
    matterSpecialInstructions: string,
    providerInstructions?: string,
    benefitsGroupingId?: number,
    benefitsGroupingTitle?: string,
    primarymember: boolean,
    spouse: boolean,
    domesticpartner: boolean,
    dependantchild: boolean,
    elderparent: boolean,
    usesPerYearDefinition?: UsesPerYearDefinition,
    billingtype?: BillingTypeEnum,
    lgpolicyid?: number,
    isestateplanning: boolean,
  }

  export enum RaterMaxRateCase { 
    _RATER_MAX_RATE_NOT_SET = 0,
    RATER_MAX_RATE = 8,
  }

  export enum UsesPerYearCase { 
    _USES_PER_YEAR_NOT_SET = 0,
    USES_PER_YEAR = 12,
  }

  export enum ProviderInstructionsCase { 
    _PROVIDER_INSTRUCTIONS_NOT_SET = 0,
    PROVIDER_INSTRUCTIONS = 14,
  }

  export enum BenefitsGroupingIdCase { 
    _BENEFITS_GROUPING_ID_NOT_SET = 0,
    BENEFITS_GROUPING_ID = 15,
  }

  export enum BenefitsGroupingTitleCase { 
    _BENEFITS_GROUPING_TITLE_NOT_SET = 0,
    BENEFITS_GROUPING_TITLE = 16,
  }

  export enum UsesPerYearDefinitionCase { 
    _USES_PER_YEAR_DEFINITION_NOT_SET = 0,
    USES_PER_YEAR_DEFINITION = 22,
  }

  export enum BillingtypeCase { 
    _BILLINGTYPE_NOT_SET = 0,
    BILLINGTYPE = 23,
  }

  export enum LgpolicyidCase { 
    _LGPOLICYID_NOT_SET = 0,
    LGPOLICYID = 24,
  }
}

export class GetLegalBenefitByIdRequest extends jspb.Message {
  getId(): number;
  setId(value: number): GetLegalBenefitByIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetLegalBenefitByIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetLegalBenefitByIdRequest): GetLegalBenefitByIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetLegalBenefitByIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetLegalBenefitByIdRequest;
  static deserializeBinaryFromReader(message: GetLegalBenefitByIdRequest, reader: jspb.BinaryReader): GetLegalBenefitByIdRequest;
}

export namespace GetLegalBenefitByIdRequest {
  export type AsObject = {
    id: number,
  }
}

export class GetLegalBenefitByIdResponse extends jspb.Message {
  getBenefit(): LegalBenefit | undefined;
  setBenefit(value?: LegalBenefit): GetLegalBenefitByIdResponse;
  hasBenefit(): boolean;
  clearBenefit(): GetLegalBenefitByIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetLegalBenefitByIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetLegalBenefitByIdResponse): GetLegalBenefitByIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetLegalBenefitByIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetLegalBenefitByIdResponse;
  static deserializeBinaryFromReader(message: GetLegalBenefitByIdResponse, reader: jspb.BinaryReader): GetLegalBenefitByIdResponse;
}

export namespace GetLegalBenefitByIdResponse {
  export type AsObject = {
    benefit?: LegalBenefit.AsObject,
  }
}

export class ListLegalBenefitsRequest extends jspb.Message {
  getLgpolicyid(): number;
  setLgpolicyid(value: number): ListLegalBenefitsRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListLegalBenefitsRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListLegalBenefitsRequest): ListLegalBenefitsRequest.AsObject;
  static serializeBinaryToWriter(message: ListLegalBenefitsRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListLegalBenefitsRequest;
  static deserializeBinaryFromReader(message: ListLegalBenefitsRequest, reader: jspb.BinaryReader): ListLegalBenefitsRequest;
}

export namespace ListLegalBenefitsRequest {
  export type AsObject = {
    lgpolicyid: number,
  }
}

export class ListLegalBenefitsResponse extends jspb.Message {
  getBenefitsList(): Array<LegalBenefit>;
  setBenefitsList(value: Array<LegalBenefit>): ListLegalBenefitsResponse;
  clearBenefitsList(): ListLegalBenefitsResponse;
  addBenefits(value?: LegalBenefit, index?: number): LegalBenefit;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListLegalBenefitsResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListLegalBenefitsResponse): ListLegalBenefitsResponse.AsObject;
  static serializeBinaryToWriter(message: ListLegalBenefitsResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListLegalBenefitsResponse;
  static deserializeBinaryFromReader(message: ListLegalBenefitsResponse, reader: jspb.BinaryReader): ListLegalBenefitsResponse;
}

export namespace ListLegalBenefitsResponse {
  export type AsObject = {
    benefitsList: Array<LegalBenefit.AsObject>,
  }
}

export enum UsesPerYearDefinition { 
  TOTAL = 0,
  PER_COVERED_PERSON = 1,
}
export enum BillingTypeEnum { 
  ESTATE_PLANNING = 0,
  FIXED_HIGH_VALUE = 1,
  FIXED_LOW_VALUE = 2,
  HOURLY = 3,
  HOURLY_OR_FIXED = 4,
}
