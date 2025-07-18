import * as jspb from 'google-protobuf'

import * as messages_core_message_pb from '../messages/core.message_pb'; // proto import: "messages/core.message.proto"


export class PaymentsVendor extends jspb.Message {
  getId(): number;
  setId(value: number): PaymentsVendor;

  getCompanyName(): string;
  setCompanyName(value: string): PaymentsVendor;

  getLegalName(): string;
  setLegalName(value: string): PaymentsVendor;

  getEntityTitle(): string;
  setEntityTitle(value: string): PaymentsVendor;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsVendor.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsVendor): PaymentsVendor.AsObject;
  static serializeBinaryToWriter(message: PaymentsVendor, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsVendor;
  static deserializeBinaryFromReader(message: PaymentsVendor, reader: jspb.BinaryReader): PaymentsVendor;
}

export namespace PaymentsVendor {
  export type AsObject = {
    id: number,
    companyName: string,
    legalName: string,
    entityTitle: string,
  }
}

export class PaymentsBill extends jspb.Message {
  getId(): number;
  setId(value: number): PaymentsBill;

  getCaseId(): number;
  setCaseId(value: number): PaymentsBill;
  hasCaseId(): boolean;
  clearCaseId(): PaymentsBill;

  getStatus(): PaymentsBillStatus;
  setStatus(value: PaymentsBillStatus): PaymentsBill;
  hasStatus(): boolean;
  clearStatus(): PaymentsBill;

  getTotal(): messages_core_message_pb.Decimal | undefined;
  setTotal(value?: messages_core_message_pb.Decimal): PaymentsBill;
  hasTotal(): boolean;
  clearTotal(): PaymentsBill;

  getMemo(): string;
  setMemo(value: string): PaymentsBill;
  hasMemo(): boolean;
  clearMemo(): PaymentsBill;

  getCreatedAt(): number;
  setCreatedAt(value: number): PaymentsBill;
  hasCreatedAt(): boolean;
  clearCreatedAt(): PaymentsBill;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsBill.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsBill): PaymentsBill.AsObject;
  static serializeBinaryToWriter(message: PaymentsBill, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsBill;
  static deserializeBinaryFromReader(message: PaymentsBill, reader: jspb.BinaryReader): PaymentsBill;
}

export namespace PaymentsBill {
  export type AsObject = {
    id: number,
    caseId?: number,
    status?: PaymentsBillStatus,
    total?: messages_core_message_pb.Decimal.AsObject,
    memo?: string,
    createdAt?: number,
  }

  export enum CaseIdCase { 
    _CASE_ID_NOT_SET = 0,
    CASE_ID = 2,
  }

  export enum StatusCase { 
    _STATUS_NOT_SET = 0,
    STATUS = 3,
  }

  export enum TotalCase { 
    _TOTAL_NOT_SET = 0,
    TOTAL = 4,
  }

  export enum MemoCase { 
    _MEMO_NOT_SET = 0,
    MEMO = 5,
  }

  export enum CreatedAtCase { 
    _CREATED_AT_NOT_SET = 0,
    CREATED_AT = 6,
  }
}

export class PaymentsGetVendorRequest extends jspb.Message {
  getId(): number;
  setId(value: number): PaymentsGetVendorRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetVendorRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetVendorRequest): PaymentsGetVendorRequest.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetVendorRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetVendorRequest;
  static deserializeBinaryFromReader(message: PaymentsGetVendorRequest, reader: jspb.BinaryReader): PaymentsGetVendorRequest;
}

export namespace PaymentsGetVendorRequest {
  export type AsObject = {
    id: number,
  }
}

export class PaymentsGetVendorResponse extends jspb.Message {
  getVendor(): PaymentsVendor | undefined;
  setVendor(value?: PaymentsVendor): PaymentsGetVendorResponse;
  hasVendor(): boolean;
  clearVendor(): PaymentsGetVendorResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetVendorResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetVendorResponse): PaymentsGetVendorResponse.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetVendorResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetVendorResponse;
  static deserializeBinaryFromReader(message: PaymentsGetVendorResponse, reader: jspb.BinaryReader): PaymentsGetVendorResponse;
}

export namespace PaymentsGetVendorResponse {
  export type AsObject = {
    vendor?: PaymentsVendor.AsObject,
  }
}

export class PaymentsGetBillsForCaseRequest extends jspb.Message {
  getId(): number;
  setId(value: number): PaymentsGetBillsForCaseRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetBillsForCaseRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetBillsForCaseRequest): PaymentsGetBillsForCaseRequest.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetBillsForCaseRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetBillsForCaseRequest;
  static deserializeBinaryFromReader(message: PaymentsGetBillsForCaseRequest, reader: jspb.BinaryReader): PaymentsGetBillsForCaseRequest;
}

export namespace PaymentsGetBillsForCaseRequest {
  export type AsObject = {
    id: number,
  }
}

export class PaymentsGetBillsForCaseResponse extends jspb.Message {
  getBillList(): Array<PaymentsBill>;
  setBillList(value: Array<PaymentsBill>): PaymentsGetBillsForCaseResponse;
  clearBillList(): PaymentsGetBillsForCaseResponse;
  addBill(value?: PaymentsBill, index?: number): PaymentsBill;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetBillsForCaseResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetBillsForCaseResponse): PaymentsGetBillsForCaseResponse.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetBillsForCaseResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetBillsForCaseResponse;
  static deserializeBinaryFromReader(message: PaymentsGetBillsForCaseResponse, reader: jspb.BinaryReader): PaymentsGetBillsForCaseResponse;
}

export namespace PaymentsGetBillsForCaseResponse {
  export type AsObject = {
    billList: Array<PaymentsBill.AsObject>,
  }
}

export enum PaymentsBillStatus { 
  PAYMENTS_STATUS_OPEN = 0,
  PAYMENTS_STATUS_PAID_IN_FULL = 1,
  PAYMENTS_STATUS_CANCELLED = 2,
  PAYMENTS_STATUS_REJECTED = 3,
}
