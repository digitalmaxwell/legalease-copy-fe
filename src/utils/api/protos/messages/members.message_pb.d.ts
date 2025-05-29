import * as jspb from 'google-protobuf'



export class ListByPreferenceRequest extends jspb.Message {
  getPrefType(): PreferenceTypes;
  setPrefType(value: PreferenceTypes): ListByPreferenceRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListByPreferenceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ListByPreferenceRequest): ListByPreferenceRequest.AsObject;
  static serializeBinaryToWriter(message: ListByPreferenceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListByPreferenceRequest;
  static deserializeBinaryFromReader(message: ListByPreferenceRequest, reader: jspb.BinaryReader): ListByPreferenceRequest;
}

export namespace ListByPreferenceRequest {
  export type AsObject = {
    prefType: PreferenceTypes,
  }
}

export class ListByPreferenceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ListByPreferenceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ListByPreferenceResponse): ListByPreferenceResponse.AsObject;
  static serializeBinaryToWriter(message: ListByPreferenceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ListByPreferenceResponse;
  static deserializeBinaryFromReader(message: ListByPreferenceResponse, reader: jspb.BinaryReader): ListByPreferenceResponse;
}

export namespace ListByPreferenceResponse {
  export type AsObject = {
  }
}

export class GeneratePreferenceTokenRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): GeneratePreferenceTokenRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GeneratePreferenceTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GeneratePreferenceTokenRequest): GeneratePreferenceTokenRequest.AsObject;
  static serializeBinaryToWriter(message: GeneratePreferenceTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GeneratePreferenceTokenRequest;
  static deserializeBinaryFromReader(message: GeneratePreferenceTokenRequest, reader: jspb.BinaryReader): GeneratePreferenceTokenRequest;
}

export namespace GeneratePreferenceTokenRequest {
  export type AsObject = {
    memberId: number,
  }
}

export class GeneratePreferenceTokenResponse extends jspb.Message {
  getToken(): string;
  setToken(value: string): GeneratePreferenceTokenResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GeneratePreferenceTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GeneratePreferenceTokenResponse): GeneratePreferenceTokenResponse.AsObject;
  static serializeBinaryToWriter(message: GeneratePreferenceTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GeneratePreferenceTokenResponse;
  static deserializeBinaryFromReader(message: GeneratePreferenceTokenResponse, reader: jspb.BinaryReader): GeneratePreferenceTokenResponse;
}

export namespace GeneratePreferenceTokenResponse {
  export type AsObject = {
    token: string,
  }
}

export class Preference extends jspb.Message {
  getPrefType(): PreferenceTypes;
  setPrefType(value: PreferenceTypes): Preference;

  getValue(): boolean;
  setValue(value: boolean): Preference;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Preference.AsObject;
  static toObject(includeInstance: boolean, msg: Preference): Preference.AsObject;
  static serializeBinaryToWriter(message: Preference, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Preference;
  static deserializeBinaryFromReader(message: Preference, reader: jspb.BinaryReader): Preference;
}

export namespace Preference {
  export type AsObject = {
    prefType: PreferenceTypes,
    value: boolean,
  }
}

export class MemberLgPolicyId extends jspb.Message {
  getLgPolicyId(): number;
  setLgPolicyId(value: number): MemberLgPolicyId;

  getAssignedPlanId(): number;
  setAssignedPlanId(value: number): MemberLgPolicyId;

  getEffectiveDate(): number;
  setEffectiveDate(value: number): MemberLgPolicyId;

  getCancellationDate(): number;
  setCancellationDate(value: number): MemberLgPolicyId;
  hasCancellationDate(): boolean;
  clearCancellationDate(): MemberLgPolicyId;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MemberLgPolicyId.AsObject;
  static toObject(includeInstance: boolean, msg: MemberLgPolicyId): MemberLgPolicyId.AsObject;
  static serializeBinaryToWriter(message: MemberLgPolicyId, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MemberLgPolicyId;
  static deserializeBinaryFromReader(message: MemberLgPolicyId, reader: jspb.BinaryReader): MemberLgPolicyId;
}

export namespace MemberLgPolicyId {
  export type AsObject = {
    lgPolicyId: number,
    assignedPlanId: number,
    effectiveDate: number,
    cancellationDate?: number,
  }

  export enum CancellationDateCase { 
    _CANCELLATION_DATE_NOT_SET = 0,
    CANCELLATION_DATE = 4,
  }
}

export class MemberAssignedPlans extends jspb.Message {
  getId(): number;
  setId(value: number): MemberAssignedPlans;

  getMemberId(): number;
  setMemberId(value: number): MemberAssignedPlans;

  getPassGroupId(): string;
  setPassGroupId(value: string): MemberAssignedPlans;

  getAssignedPlanId(): number;
  setAssignedPlanId(value: number): MemberAssignedPlans;

  getEffectiveDate(): number;
  setEffectiveDate(value: number): MemberAssignedPlans;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): MemberAssignedPlans.AsObject;
  static toObject(includeInstance: boolean, msg: MemberAssignedPlans): MemberAssignedPlans.AsObject;
  static serializeBinaryToWriter(message: MemberAssignedPlans, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): MemberAssignedPlans;
  static deserializeBinaryFromReader(message: MemberAssignedPlans, reader: jspb.BinaryReader): MemberAssignedPlans;
}

export namespace MemberAssignedPlans {
  export type AsObject = {
    id: number,
    memberId: number,
    passGroupId: string,
    assignedPlanId: number,
    effectiveDate: number,
  }
}

export class PreferenceRequest extends jspb.Message {
  getJwt(): string;
  setJwt(value: string): PreferenceRequest;
  hasJwt(): boolean;
  clearJwt(): PreferenceRequest;

  getPrefsList(): Array<Preference>;
  setPrefsList(value: Array<Preference>): PreferenceRequest;
  clearPrefsList(): PreferenceRequest;
  addPrefs(value?: Preference, index?: number): Preference;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PreferenceRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PreferenceRequest): PreferenceRequest.AsObject;
  static serializeBinaryToWriter(message: PreferenceRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PreferenceRequest;
  static deserializeBinaryFromReader(message: PreferenceRequest, reader: jspb.BinaryReader): PreferenceRequest;
}

export namespace PreferenceRequest {
  export type AsObject = {
    jwt?: string,
    prefsList: Array<Preference.AsObject>,
  }

  export enum JwtCase { 
    _JWT_NOT_SET = 0,
    JWT = 1,
  }
}

export class PreferenceResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PreferenceResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PreferenceResponse): PreferenceResponse.AsObject;
  static serializeBinaryToWriter(message: PreferenceResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PreferenceResponse;
  static deserializeBinaryFromReader(message: PreferenceResponse, reader: jspb.BinaryReader): PreferenceResponse;
}

export namespace PreferenceResponse {
  export type AsObject = {
  }
}

export class PreferenceByTokenRequest extends jspb.Message {
  getToken(): string;
  setToken(value: string): PreferenceByTokenRequest;

  getEmail(): string;
  setEmail(value: string): PreferenceByTokenRequest;

  getPrefsList(): Array<Preference>;
  setPrefsList(value: Array<Preference>): PreferenceByTokenRequest;
  clearPrefsList(): PreferenceByTokenRequest;
  addPrefs(value?: Preference, index?: number): Preference;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PreferenceByTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PreferenceByTokenRequest): PreferenceByTokenRequest.AsObject;
  static serializeBinaryToWriter(message: PreferenceByTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PreferenceByTokenRequest;
  static deserializeBinaryFromReader(message: PreferenceByTokenRequest, reader: jspb.BinaryReader): PreferenceByTokenRequest;
}

export namespace PreferenceByTokenRequest {
  export type AsObject = {
    token: string,
    email: string,
    prefsList: Array<Preference.AsObject>,
  }
}

export class PreferenceByTokenResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PreferenceByTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PreferenceByTokenResponse): PreferenceByTokenResponse.AsObject;
  static serializeBinaryToWriter(message: PreferenceByTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PreferenceByTokenResponse;
  static deserializeBinaryFromReader(message: PreferenceByTokenResponse, reader: jspb.BinaryReader): PreferenceByTokenResponse;
}

export namespace PreferenceByTokenResponse {
  export type AsObject = {
  }
}

export class RegeneratePreferenceTokenRequest extends jspb.Message {
  getToken(): string;
  setToken(value: string): RegeneratePreferenceTokenRequest;

  getEmail(): string;
  setEmail(value: string): RegeneratePreferenceTokenRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RegeneratePreferenceTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RegeneratePreferenceTokenRequest): RegeneratePreferenceTokenRequest.AsObject;
  static serializeBinaryToWriter(message: RegeneratePreferenceTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RegeneratePreferenceTokenRequest;
  static deserializeBinaryFromReader(message: RegeneratePreferenceTokenRequest, reader: jspb.BinaryReader): RegeneratePreferenceTokenRequest;
}

export namespace RegeneratePreferenceTokenRequest {
  export type AsObject = {
    token: string,
    email: string,
  }
}

export class RegeneratePreferenceTokenResponse extends jspb.Message {
  getToken(): string;
  setToken(value: string): RegeneratePreferenceTokenResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RegeneratePreferenceTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RegeneratePreferenceTokenResponse): RegeneratePreferenceTokenResponse.AsObject;
  static serializeBinaryToWriter(message: RegeneratePreferenceTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RegeneratePreferenceTokenResponse;
  static deserializeBinaryFromReader(message: RegeneratePreferenceTokenResponse, reader: jspb.BinaryReader): RegeneratePreferenceTokenResponse;
}

export namespace RegeneratePreferenceTokenResponse {
  export type AsObject = {
    token: string,
  }
}

export class GetAssignedPlanIdByMemberIdRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): GetAssignedPlanIdByMemberIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssignedPlanIdByMemberIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssignedPlanIdByMemberIdRequest): GetAssignedPlanIdByMemberIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetAssignedPlanIdByMemberIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssignedPlanIdByMemberIdRequest;
  static deserializeBinaryFromReader(message: GetAssignedPlanIdByMemberIdRequest, reader: jspb.BinaryReader): GetAssignedPlanIdByMemberIdRequest;
}

export namespace GetAssignedPlanIdByMemberIdRequest {
  export type AsObject = {
    memberId: number,
  }
}

export class GetAssignedPlanIdByMemberIdResponse extends jspb.Message {
  getAssignedPlanId(): string;
  setAssignedPlanId(value: string): GetAssignedPlanIdByMemberIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetAssignedPlanIdByMemberIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetAssignedPlanIdByMemberIdResponse): GetAssignedPlanIdByMemberIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetAssignedPlanIdByMemberIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetAssignedPlanIdByMemberIdResponse;
  static deserializeBinaryFromReader(message: GetAssignedPlanIdByMemberIdResponse, reader: jspb.BinaryReader): GetAssignedPlanIdByMemberIdResponse;
}

export namespace GetAssignedPlanIdByMemberIdResponse {
  export type AsObject = {
    assignedPlanId: string,
  }
}

export class VerifyAssignedPlanIdByMemberIdRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): VerifyAssignedPlanIdByMemberIdRequest;

  getAssignedPlanId(): string;
  setAssignedPlanId(value: string): VerifyAssignedPlanIdByMemberIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): VerifyAssignedPlanIdByMemberIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: VerifyAssignedPlanIdByMemberIdRequest): VerifyAssignedPlanIdByMemberIdRequest.AsObject;
  static serializeBinaryToWriter(message: VerifyAssignedPlanIdByMemberIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): VerifyAssignedPlanIdByMemberIdRequest;
  static deserializeBinaryFromReader(message: VerifyAssignedPlanIdByMemberIdRequest, reader: jspb.BinaryReader): VerifyAssignedPlanIdByMemberIdRequest;
}

export namespace VerifyAssignedPlanIdByMemberIdRequest {
  export type AsObject = {
    memberId: number,
    assignedPlanId: string,
  }
}

export class VerifyAssignedPlanIdByMemberIdResponse extends jspb.Message {
  getValid(): boolean;
  setValid(value: boolean): VerifyAssignedPlanIdByMemberIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): VerifyAssignedPlanIdByMemberIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: VerifyAssignedPlanIdByMemberIdResponse): VerifyAssignedPlanIdByMemberIdResponse.AsObject;
  static serializeBinaryToWriter(message: VerifyAssignedPlanIdByMemberIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): VerifyAssignedPlanIdByMemberIdResponse;
  static deserializeBinaryFromReader(message: VerifyAssignedPlanIdByMemberIdResponse, reader: jspb.BinaryReader): VerifyAssignedPlanIdByMemberIdResponse;
}

export namespace VerifyAssignedPlanIdByMemberIdResponse {
  export type AsObject = {
    valid: boolean,
  }
}

export class GetPolicyIdByMemberIdRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): GetPolicyIdByMemberIdRequest;

  getDateOfInitialConsultation(): number;
  setDateOfInitialConsultation(value: number): GetPolicyIdByMemberIdRequest;

  getFinalDateOfService(): number;
  setFinalDateOfService(value: number): GetPolicyIdByMemberIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetPolicyIdByMemberIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetPolicyIdByMemberIdRequest): GetPolicyIdByMemberIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetPolicyIdByMemberIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetPolicyIdByMemberIdRequest;
  static deserializeBinaryFromReader(message: GetPolicyIdByMemberIdRequest, reader: jspb.BinaryReader): GetPolicyIdByMemberIdRequest;
}

export namespace GetPolicyIdByMemberIdRequest {
  export type AsObject = {
    memberId: number,
    dateOfInitialConsultation: number,
    finalDateOfService: number,
  }
}

export class GetPolicyIdByMemberIdResponse extends jspb.Message {
  getLgPolicyId(): number;
  setLgPolicyId(value: number): GetPolicyIdByMemberIdResponse;

  getAssignedPlanId(): number;
  setAssignedPlanId(value: number): GetPolicyIdByMemberIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetPolicyIdByMemberIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetPolicyIdByMemberIdResponse): GetPolicyIdByMemberIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetPolicyIdByMemberIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetPolicyIdByMemberIdResponse;
  static deserializeBinaryFromReader(message: GetPolicyIdByMemberIdResponse, reader: jspb.BinaryReader): GetPolicyIdByMemberIdResponse;
}

export namespace GetPolicyIdByMemberIdResponse {
  export type AsObject = {
    lgPolicyId: number,
    assignedPlanId: number,
  }
}

export class GetCorePolicyIdByMemberIdRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): GetCorePolicyIdByMemberIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCorePolicyIdByMemberIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetCorePolicyIdByMemberIdRequest): GetCorePolicyIdByMemberIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetCorePolicyIdByMemberIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCorePolicyIdByMemberIdRequest;
  static deserializeBinaryFromReader(message: GetCorePolicyIdByMemberIdRequest, reader: jspb.BinaryReader): GetCorePolicyIdByMemberIdRequest;
}

export namespace GetCorePolicyIdByMemberIdRequest {
  export type AsObject = {
    memberId: number,
  }
}

export class GetCorePolicyIdByMemberIdResponse extends jspb.Message {
  getMemberLgPolicyIdsList(): Array<MemberLgPolicyId>;
  setMemberLgPolicyIdsList(value: Array<MemberLgPolicyId>): GetCorePolicyIdByMemberIdResponse;
  clearMemberLgPolicyIdsList(): GetCorePolicyIdByMemberIdResponse;
  addMemberLgPolicyIds(value?: MemberLgPolicyId, index?: number): MemberLgPolicyId;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCorePolicyIdByMemberIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetCorePolicyIdByMemberIdResponse): GetCorePolicyIdByMemberIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetCorePolicyIdByMemberIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCorePolicyIdByMemberIdResponse;
  static deserializeBinaryFromReader(message: GetCorePolicyIdByMemberIdResponse, reader: jspb.BinaryReader): GetCorePolicyIdByMemberIdResponse;
}

export namespace GetCorePolicyIdByMemberIdResponse {
  export type AsObject = {
    memberLgPolicyIdsList: Array<MemberLgPolicyId.AsObject>,
  }
}

export class GetCoreMemberAssignedPlansRequest extends jspb.Message {
  getMemberId(): number;
  setMemberId(value: number): GetCoreMemberAssignedPlansRequest;

  getInitialConsultationDate(): number;
  setInitialConsultationDate(value: number): GetCoreMemberAssignedPlansRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCoreMemberAssignedPlansRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetCoreMemberAssignedPlansRequest): GetCoreMemberAssignedPlansRequest.AsObject;
  static serializeBinaryToWriter(message: GetCoreMemberAssignedPlansRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCoreMemberAssignedPlansRequest;
  static deserializeBinaryFromReader(message: GetCoreMemberAssignedPlansRequest, reader: jspb.BinaryReader): GetCoreMemberAssignedPlansRequest;
}

export namespace GetCoreMemberAssignedPlansRequest {
  export type AsObject = {
    memberId: number,
    initialConsultationDate: number,
  }
}

export class GetCoreMemberAssignedPlansResponse extends jspb.Message {
  getAssignedPlansList(): Array<MemberAssignedPlans>;
  setAssignedPlansList(value: Array<MemberAssignedPlans>): GetCoreMemberAssignedPlansResponse;
  clearAssignedPlansList(): GetCoreMemberAssignedPlansResponse;
  addAssignedPlans(value?: MemberAssignedPlans, index?: number): MemberAssignedPlans;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCoreMemberAssignedPlansResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetCoreMemberAssignedPlansResponse): GetCoreMemberAssignedPlansResponse.AsObject;
  static serializeBinaryToWriter(message: GetCoreMemberAssignedPlansResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCoreMemberAssignedPlansResponse;
  static deserializeBinaryFromReader(message: GetCoreMemberAssignedPlansResponse, reader: jspb.BinaryReader): GetCoreMemberAssignedPlansResponse;
}

export namespace GetCoreMemberAssignedPlansResponse {
  export type AsObject = {
    assignedPlansList: Array<MemberAssignedPlans.AsObject>,
  }
}

export class IsPremiumPaidRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): IsPremiumPaidRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): IsPremiumPaidRequest.AsObject;
  static toObject(includeInstance: boolean, msg: IsPremiumPaidRequest): IsPremiumPaidRequest.AsObject;
  static serializeBinaryToWriter(message: IsPremiumPaidRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): IsPremiumPaidRequest;
  static deserializeBinaryFromReader(message: IsPremiumPaidRequest, reader: jspb.BinaryReader): IsPremiumPaidRequest;
}

export namespace IsPremiumPaidRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class IsPremiumPaidResponse extends jspb.Message {
  getIsPremiumPaid(): boolean;
  setIsPremiumPaid(value: boolean): IsPremiumPaidResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): IsPremiumPaidResponse.AsObject;
  static toObject(includeInstance: boolean, msg: IsPremiumPaidResponse): IsPremiumPaidResponse.AsObject;
  static serializeBinaryToWriter(message: IsPremiumPaidResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): IsPremiumPaidResponse;
  static deserializeBinaryFromReader(message: IsPremiumPaidResponse, reader: jspb.BinaryReader): IsPremiumPaidResponse;
}

export namespace IsPremiumPaidResponse {
  export type AsObject = {
    isPremiumPaid: boolean,
  }
}

export enum PreferenceTypes { 
  DIGITAL_FULFILLMENT = 0,
}
