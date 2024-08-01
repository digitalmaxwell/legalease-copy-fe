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
}

export class RecipientOptions extends jspb.Message {
  getPrimarymember(): boolean;
  setPrimarymember(value: boolean): RecipientOptions;

  getSpouse(): boolean;
  setSpouse(value: boolean): RecipientOptions;

  getDomesticpartner(): boolean;
  setDomesticpartner(value: boolean): RecipientOptions;

  getDependantchild(): boolean;
  setDependantchild(value: boolean): RecipientOptions;

  getElderparent(): boolean;
  setElderparent(value: boolean): RecipientOptions;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RecipientOptions.AsObject;
  static toObject(includeInstance: boolean, msg: RecipientOptions): RecipientOptions.AsObject;
  static serializeBinaryToWriter(message: RecipientOptions, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RecipientOptions;
  static deserializeBinaryFromReader(message: RecipientOptions, reader: jspb.BinaryReader): RecipientOptions;
}

export namespace RecipientOptions {
  export type AsObject = {
    primarymember: boolean,
    spouse: boolean,
    domesticpartner: boolean,
    dependantchild: boolean,
    elderparent: boolean,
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

export class GetRecipientOptionsForBenefitRequest extends jspb.Message {
  getLgpolicyid(): number;
  setLgpolicyid(value: number): GetRecipientOptionsForBenefitRequest;

  getMatterbillingcode(): string;
  setMatterbillingcode(value: string): GetRecipientOptionsForBenefitRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetRecipientOptionsForBenefitRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetRecipientOptionsForBenefitRequest): GetRecipientOptionsForBenefitRequest.AsObject;
  static serializeBinaryToWriter(message: GetRecipientOptionsForBenefitRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetRecipientOptionsForBenefitRequest;
  static deserializeBinaryFromReader(message: GetRecipientOptionsForBenefitRequest, reader: jspb.BinaryReader): GetRecipientOptionsForBenefitRequest;
}

export namespace GetRecipientOptionsForBenefitRequest {
  export type AsObject = {
    lgpolicyid: number,
    matterbillingcode: string,
  }
}

export class GetRecipientOptionsForBenefitResponse extends jspb.Message {
  getOptions(): RecipientOptions | undefined;
  setOptions(value?: RecipientOptions): GetRecipientOptionsForBenefitResponse;
  hasOptions(): boolean;
  clearOptions(): GetRecipientOptionsForBenefitResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetRecipientOptionsForBenefitResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetRecipientOptionsForBenefitResponse): GetRecipientOptionsForBenefitResponse.AsObject;
  static serializeBinaryToWriter(message: GetRecipientOptionsForBenefitResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetRecipientOptionsForBenefitResponse;
  static deserializeBinaryFromReader(message: GetRecipientOptionsForBenefitResponse, reader: jspb.BinaryReader): GetRecipientOptionsForBenefitResponse;
}

export namespace GetRecipientOptionsForBenefitResponse {
  export type AsObject = {
    options?: RecipientOptions.AsObject,
  }
}

