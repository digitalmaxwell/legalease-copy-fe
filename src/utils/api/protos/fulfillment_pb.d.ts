import * as jspb from 'google-protobuf'



export class RenderPolicyRequest extends jspb.Message {
  getPlanid(): number;
  setPlanid(value: number): RenderPolicyRequest;

  getFirstname(): string;
  setFirstname(value: string): RenderPolicyRequest;

  getLastname(): string;
  setLastname(value: string): RenderPolicyRequest;

  getAddress1(): string;
  setAddress1(value: string): RenderPolicyRequest;

  getAddress2(): string;
  setAddress2(value: string): RenderPolicyRequest;

  getCity(): string;
  setCity(value: string): RenderPolicyRequest;

  getState(): string;
  setState(value: string): RenderPolicyRequest;

  getZipcode(): string;
  setZipcode(value: string): RenderPolicyRequest;

  getLapidnumber(): string;
  setLapidnumber(value: string): RenderPolicyRequest;

  getStartdate(): string;
  setStartdate(value: string): RenderPolicyRequest;

  getCsid(): string;
  setCsid(value: string): RenderPolicyRequest;
  hasCsid(): boolean;
  clearCsid(): RenderPolicyRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RenderPolicyRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RenderPolicyRequest): RenderPolicyRequest.AsObject;
  static serializeBinaryToWriter(message: RenderPolicyRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RenderPolicyRequest;
  static deserializeBinaryFromReader(message: RenderPolicyRequest, reader: jspb.BinaryReader): RenderPolicyRequest;
}

export namespace RenderPolicyRequest {
  export type AsObject = {
    planid: number,
    firstname: string,
    lastname: string,
    address1: string,
    address2: string,
    city: string,
    state: string,
    zipcode: string,
    lapidnumber: string,
    startdate: string,
    csid?: string,
  }

  export enum CsidCase { 
    _CSID_NOT_SET = 0,
    CSID = 11,
  }
}

export class RenderPolicyResponse extends jspb.Message {
  getFileandpath(): string;
  setFileandpath(value: string): RenderPolicyResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RenderPolicyResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RenderPolicyResponse): RenderPolicyResponse.AsObject;
  static serializeBinaryToWriter(message: RenderPolicyResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RenderPolicyResponse;
  static deserializeBinaryFromReader(message: RenderPolicyResponse, reader: jspb.BinaryReader): RenderPolicyResponse;
}

export namespace RenderPolicyResponse {
  export type AsObject = {
    fileandpath: string,
  }
}

