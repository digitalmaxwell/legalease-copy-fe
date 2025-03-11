import * as jspb from 'google-protobuf'

import * as messages_core_message_pb from '../messages/core.message_pb';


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

