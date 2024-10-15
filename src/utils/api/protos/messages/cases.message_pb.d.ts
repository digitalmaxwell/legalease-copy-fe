import * as jspb from 'google-protobuf'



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

