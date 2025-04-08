import * as jspb from 'google-protobuf'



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

  getStatus(): string;
  setStatus(value: string): PaymentsBill;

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
    status: string,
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

export class PaymentsGetBillForCaseRequest extends jspb.Message {
  getId(): number;
  setId(value: number): PaymentsGetBillForCaseRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetBillForCaseRequest.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetBillForCaseRequest): PaymentsGetBillForCaseRequest.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetBillForCaseRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetBillForCaseRequest;
  static deserializeBinaryFromReader(message: PaymentsGetBillForCaseRequest, reader: jspb.BinaryReader): PaymentsGetBillForCaseRequest;
}

export namespace PaymentsGetBillForCaseRequest {
  export type AsObject = {
    id: number,
  }
}

export class PaymentsGetBillForCaseResponse extends jspb.Message {
  getBill(): PaymentsBill | undefined;
  setBill(value?: PaymentsBill): PaymentsGetBillForCaseResponse;
  hasBill(): boolean;
  clearBill(): PaymentsGetBillForCaseResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaymentsGetBillForCaseResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaymentsGetBillForCaseResponse): PaymentsGetBillForCaseResponse.AsObject;
  static serializeBinaryToWriter(message: PaymentsGetBillForCaseResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaymentsGetBillForCaseResponse;
  static deserializeBinaryFromReader(message: PaymentsGetBillForCaseResponse, reader: jspb.BinaryReader): PaymentsGetBillForCaseResponse;
}

export namespace PaymentsGetBillForCaseResponse {
  export type AsObject = {
    bill?: PaymentsBill.AsObject,
  }
}

