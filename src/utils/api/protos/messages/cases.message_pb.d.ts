import * as jspb from 'google-protobuf'

import * as messages_core_message_pb from '../messages/core.message_pb'; // proto import: "messages/core.message.proto"


export class Case extends jspb.Message {
  getCaseid(): number;
  setCaseid(value: number): Case;

  getLampcaseid(): number;
  setLampcaseid(value: number): Case;
  hasLampcaseid(): boolean;
  clearLampcaseid(): Case;

  getMemberid(): number;
  setMemberid(value: number): Case;

  getAttyid(): number;
  setAttyid(value: number): Case;

  getProvidername(): string;
  setProvidername(value: string): Case;

  getProvideremail(): string;
  setProvideremail(value: string): Case;

  getProvidercity(): string;
  setProvidercity(value: string): Case;

  getProviderstate(): string;
  setProviderstate(value: string): Case;

  getProviderzip(): string;
  setProviderzip(value: string): Case;

  getClientnamefirst(): string;
  setClientnamefirst(value: string): Case;

  getClientnamelast(): string;
  setClientnamelast(value: string): Case;

  getClientgroupid(): string;
  setClientgroupid(value: string): Case;

  getClientemailaddress(): string;
  setClientemailaddress(value: string): Case;

  getIntakedate(): number;
  setIntakedate(value: number): Case;

  getReferralaccepteddate(): number;
  setReferralaccepteddate(value: number): Case;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Case.AsObject;
  static toObject(includeInstance: boolean, msg: Case): Case.AsObject;
  static serializeBinaryToWriter(message: Case, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Case;
  static deserializeBinaryFromReader(message: Case, reader: jspb.BinaryReader): Case;
}

export namespace Case {
  export type AsObject = {
    caseid: number,
    lampcaseid?: number,
    memberid: number,
    attyid: number,
    providername: string,
    provideremail: string,
    providercity: string,
    providerstate: string,
    providerzip: string,
    clientnamefirst: string,
    clientnamelast: string,
    clientgroupid: string,
    clientemailaddress: string,
    intakedate: number,
    referralaccepteddate: number,
  }

  export enum LampcaseidCase { 
    _LAMPCASEID_NOT_SET = 0,
    LAMPCASEID = 2,
  }
}

export class LampCase extends jspb.Message {
  getId(): number;
  setId(value: number): LampCase;

  getLegalmattercounty(): string;
  setLegalmattercounty(value: string): LampCase;

  getAreaoflaw(): string;
  setAreaoflaw(value: string): LampCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LampCase.AsObject;
  static toObject(includeInstance: boolean, msg: LampCase): LampCase.AsObject;
  static serializeBinaryToWriter(message: LampCase, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LampCase;
  static deserializeBinaryFromReader(message: LampCase, reader: jspb.BinaryReader): LampCase;
}

export namespace LampCase {
  export type AsObject = {
    id: number,
    legalmattercounty: string,
    areaoflaw: string,
  }
}

export class ClaimsLampCase extends jspb.Message {
  getCaseid(): number;
  setCaseid(value: number): ClaimsLampCase;

  getLampcaseid(): number;
  setLampcaseid(value: number): ClaimsLampCase;
  hasLampcaseid(): boolean;
  clearLampcaseid(): ClaimsLampCase;

  getMemberid(): number;
  setMemberid(value: number): ClaimsLampCase;

  getAttyid(): number;
  setAttyid(value: number): ClaimsLampCase;

  getProvidername(): string;
  setProvidername(value: string): ClaimsLampCase;

  getProvideremail(): string;
  setProvideremail(value: string): ClaimsLampCase;

  getProvidercity(): string;
  setProvidercity(value: string): ClaimsLampCase;

  getProviderstate(): string;
  setProviderstate(value: string): ClaimsLampCase;

  getProviderzip(): string;
  setProviderzip(value: string): ClaimsLampCase;

  getClientnamefirst(): string;
  setClientnamefirst(value: string): ClaimsLampCase;

  getClientnamelast(): string;
  setClientnamelast(value: string): ClaimsLampCase;

  getClientgroupid(): string;
  setClientgroupid(value: string): ClaimsLampCase;

  getClientemailaddress(): string;
  setClientemailaddress(value: string): ClaimsLampCase;

  getIntakedate(): number;
  setIntakedate(value: number): ClaimsLampCase;

  getReferralaccepteddate(): number;
  setReferralaccepteddate(value: number): ClaimsLampCase;

  getLegalmattercounty(): string;
  setLegalmattercounty(value: string): ClaimsLampCase;

  getAreaoflaw(): string;
  setAreaoflaw(value: string): ClaimsLampCase;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ClaimsLampCase.AsObject;
  static toObject(includeInstance: boolean, msg: ClaimsLampCase): ClaimsLampCase.AsObject;
  static serializeBinaryToWriter(message: ClaimsLampCase, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ClaimsLampCase;
  static deserializeBinaryFromReader(message: ClaimsLampCase, reader: jspb.BinaryReader): ClaimsLampCase;
}

export namespace ClaimsLampCase {
  export type AsObject = {
    caseid: number,
    lampcaseid?: number,
    memberid: number,
    attyid: number,
    providername: string,
    provideremail: string,
    providercity: string,
    providerstate: string,
    providerzip: string,
    clientnamefirst: string,
    clientnamelast: string,
    clientgroupid: string,
    clientemailaddress: string,
    intakedate: number,
    referralaccepteddate: number,
    legalmattercounty: string,
    areaoflaw: string,
  }

  export enum LampcaseidCase { 
    _LAMPCASEID_NOT_SET = 0,
    LAMPCASEID = 2,
  }
}

export class CaseListing extends jspb.Message {
  getCaseid(): number;
  setCaseid(value: number): CaseListing;

  getLampcaseid(): number;
  setLampcaseid(value: number): CaseListing;
  hasLampcaseid(): boolean;
  clearLampcaseid(): CaseListing;

  getMemberid(): number;
  setMemberid(value: number): CaseListing;

  getAttyid(): number;
  setAttyid(value: number): CaseListing;

  getProvidername(): string;
  setProvidername(value: string): CaseListing;

  getClientname(): string;
  setClientname(value: string): CaseListing;

  getClientstate(): string;
  setClientstate(value: string): CaseListing;

  getClientgroupid(): string;
  setClientgroupid(value: string): CaseListing;

  getIntakedate(): number;
  setIntakedate(value: number): CaseListing;

  getReferralaccepteddate(): number;
  setReferralaccepteddate(value: number): CaseListing;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CaseListing.AsObject;
  static toObject(includeInstance: boolean, msg: CaseListing): CaseListing.AsObject;
  static serializeBinaryToWriter(message: CaseListing, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CaseListing;
  static deserializeBinaryFromReader(message: CaseListing, reader: jspb.BinaryReader): CaseListing;
}

export namespace CaseListing {
  export type AsObject = {
    caseid: number,
    lampcaseid?: number,
    memberid: number,
    attyid: number,
    providername: string,
    clientname: string,
    clientstate: string,
    clientgroupid: string,
    intakedate: number,
    referralaccepteddate: number,
  }

  export enum LampcaseidCase { 
    _LAMPCASEID_NOT_SET = 0,
    LAMPCASEID = 2,
  }
}

export class CaseSearchRequest extends jspb.Message {
  getTerm(): string;
  setTerm(value: string): CaseSearchRequest;

  getAttyid(): number;
  setAttyid(value: number): CaseSearchRequest;
  hasAttyid(): boolean;
  clearAttyid(): CaseSearchRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CaseSearchRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CaseSearchRequest): CaseSearchRequest.AsObject;
  static serializeBinaryToWriter(message: CaseSearchRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CaseSearchRequest;
  static deserializeBinaryFromReader(message: CaseSearchRequest, reader: jspb.BinaryReader): CaseSearchRequest;
}

export namespace CaseSearchRequest {
  export type AsObject = {
    term: string,
    attyid?: number,
  }

  export enum AttyidCase { 
    _ATTYID_NOT_SET = 0,
    ATTYID = 2,
  }
}

export class CaseSearchResponse extends jspb.Message {
  getCasesList(): Array<Case>;
  setCasesList(value: Array<Case>): CaseSearchResponse;
  clearCasesList(): CaseSearchResponse;
  addCases(value?: Case, index?: number): Case;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CaseSearchResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CaseSearchResponse): CaseSearchResponse.AsObject;
  static serializeBinaryToWriter(message: CaseSearchResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CaseSearchResponse;
  static deserializeBinaryFromReader(message: CaseSearchResponse, reader: jspb.BinaryReader): CaseSearchResponse;
}

export namespace CaseSearchResponse {
  export type AsObject = {
    casesList: Array<Case.AsObject>,
  }
}

export class GetCaseRequest extends jspb.Message {
  getCaseId(): number;
  setCaseId(value: number): GetCaseRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCaseRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetCaseRequest): GetCaseRequest.AsObject;
  static serializeBinaryToWriter(message: GetCaseRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCaseRequest;
  static deserializeBinaryFromReader(message: GetCaseRequest, reader: jspb.BinaryReader): GetCaseRequest;
}

export namespace GetCaseRequest {
  export type AsObject = {
    caseId: number,
  }
}

export class GetCaseResponse extends jspb.Message {
  getCase(): Case | undefined;
  setCase(value?: Case): GetCaseResponse;
  hasCase(): boolean;
  clearCase(): GetCaseResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetCaseResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetCaseResponse): GetCaseResponse.AsObject;
  static serializeBinaryToWriter(message: GetCaseResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetCaseResponse;
  static deserializeBinaryFromReader(message: GetCaseResponse, reader: jspb.BinaryReader): GetCaseResponse;
}

export namespace GetCaseResponse {
  export type AsObject = {
    pb_case?: Case.AsObject,
  }
}

export class GetLampCaseRequest extends jspb.Message {
  getCaseId(): number;
  setCaseId(value: number): GetLampCaseRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetLampCaseRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetLampCaseRequest): GetLampCaseRequest.AsObject;
  static serializeBinaryToWriter(message: GetLampCaseRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetLampCaseRequest;
  static deserializeBinaryFromReader(message: GetLampCaseRequest, reader: jspb.BinaryReader): GetLampCaseRequest;
}

export namespace GetLampCaseRequest {
  export type AsObject = {
    caseId: number,
  }
}

export class GetLampCaseResponse extends jspb.Message {
  getLampCase(): LampCase | undefined;
  setLampCase(value?: LampCase): GetLampCaseResponse;
  hasLampCase(): boolean;
  clearLampCase(): GetLampCaseResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetLampCaseResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetLampCaseResponse): GetLampCaseResponse.AsObject;
  static serializeBinaryToWriter(message: GetLampCaseResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetLampCaseResponse;
  static deserializeBinaryFromReader(message: GetLampCaseResponse, reader: jspb.BinaryReader): GetLampCaseResponse;
}

export namespace GetLampCaseResponse {
  export type AsObject = {
    lampCase?: LampCase.AsObject,
  }
}

export class GetClaimsLampCaseRequest extends jspb.Message {
  getCaseId(): number;
  setCaseId(value: number): GetClaimsLampCaseRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetClaimsLampCaseRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetClaimsLampCaseRequest): GetClaimsLampCaseRequest.AsObject;
  static serializeBinaryToWriter(message: GetClaimsLampCaseRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetClaimsLampCaseRequest;
  static deserializeBinaryFromReader(message: GetClaimsLampCaseRequest, reader: jspb.BinaryReader): GetClaimsLampCaseRequest;
}

export namespace GetClaimsLampCaseRequest {
  export type AsObject = {
    caseId: number,
  }
}

export class GetClaimsLampCaseResponse extends jspb.Message {
  getCase(): ClaimsLampCase | undefined;
  setCase(value?: ClaimsLampCase): GetClaimsLampCaseResponse;
  hasCase(): boolean;
  clearCase(): GetClaimsLampCaseResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetClaimsLampCaseResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetClaimsLampCaseResponse): GetClaimsLampCaseResponse.AsObject;
  static serializeBinaryToWriter(message: GetClaimsLampCaseResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetClaimsLampCaseResponse;
  static deserializeBinaryFromReader(message: GetClaimsLampCaseResponse, reader: jspb.BinaryReader): GetClaimsLampCaseResponse;
}

export namespace GetClaimsLampCaseResponse {
  export type AsObject = {
    pb_case?: ClaimsLampCase.AsObject,
  }
}

export class CasesListRequest extends jspb.Message {
  getPage(): number;
  setPage(value: number): CasesListRequest;

  getLimit(): number;
  setLimit(value: number): CasesListRequest;

  getSortField(): string;
  setSortField(value: string): CasesListRequest;
  hasSortField(): boolean;
  clearSortField(): CasesListRequest;

  getSortDir(): string;
  setSortDir(value: string): CasesListRequest;
  hasSortDir(): boolean;
  clearSortDir(): CasesListRequest;

  getSearchField(): string;
  setSearchField(value: string): CasesListRequest;
  hasSearchField(): boolean;
  clearSearchField(): CasesListRequest;

  getSearchString(): string;
  setSearchString(value: string): CasesListRequest;
  hasSearchString(): boolean;
  clearSearchString(): CasesListRequest;

  getAttyId(): number;
  setAttyId(value: number): CasesListRequest;
  hasAttyId(): boolean;
  clearAttyId(): CasesListRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CasesListRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CasesListRequest): CasesListRequest.AsObject;
  static serializeBinaryToWriter(message: CasesListRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CasesListRequest;
  static deserializeBinaryFromReader(message: CasesListRequest, reader: jspb.BinaryReader): CasesListRequest;
}

export namespace CasesListRequest {
  export type AsObject = {
    page: number,
    limit: number,
    sortField?: string,
    sortDir?: string,
    searchField?: string,
    searchString?: string,
    attyId?: number,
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

  export enum AttyIdCase { 
    _ATTY_ID_NOT_SET = 0,
    ATTY_ID = 7,
  }
}

export class CasesListResponse extends jspb.Message {
  getCasesList(): Array<CaseListing>;
  setCasesList(value: Array<CaseListing>): CasesListResponse;
  clearCasesList(): CasesListResponse;
  addCases(value?: CaseListing, index?: number): CaseListing;

  getPaginationResponse(): messages_core_message_pb.PaginationResponse | undefined;
  setPaginationResponse(value?: messages_core_message_pb.PaginationResponse): CasesListResponse;
  hasPaginationResponse(): boolean;
  clearPaginationResponse(): CasesListResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CasesListResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CasesListResponse): CasesListResponse.AsObject;
  static serializeBinaryToWriter(message: CasesListResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CasesListResponse;
  static deserializeBinaryFromReader(message: CasesListResponse, reader: jspb.BinaryReader): CasesListResponse;
}

export namespace CasesListResponse {
  export type AsObject = {
    casesList: Array<CaseListing.AsObject>,
    paginationResponse?: messages_core_message_pb.PaginationResponse.AsObject,
  }
}

