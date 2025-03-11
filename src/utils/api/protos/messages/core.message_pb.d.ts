import * as jspb from 'google-protobuf'



export class Decimal extends jspb.Message {
  getValue(): string;
  setValue(value: string): Decimal;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Decimal.AsObject;
  static toObject(includeInstance: boolean, msg: Decimal): Decimal.AsObject;
  static serializeBinaryToWriter(message: Decimal, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Decimal;
  static deserializeBinaryFromReader(message: Decimal, reader: jspb.BinaryReader): Decimal;
}

export namespace Decimal {
  export type AsObject = {
    value: string,
  }
}

export class PaginationResponse extends jspb.Message {
  getTotal(): number;
  setTotal(value: number): PaginationResponse;

  getLimit(): number;
  setLimit(value: number): PaginationResponse;

  getCurrentPage(): number;
  setCurrentPage(value: number): PaginationResponse;

  getFirstPage(): number;
  setFirstPage(value: number): PaginationResponse;

  getLastPage(): number;
  setLastPage(value: number): PaginationResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): PaginationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: PaginationResponse): PaginationResponse.AsObject;
  static serializeBinaryToWriter(message: PaginationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): PaginationResponse;
  static deserializeBinaryFromReader(message: PaginationResponse, reader: jspb.BinaryReader): PaginationResponse;
}

export namespace PaginationResponse {
  export type AsObject = {
    total: number,
    limit: number,
    currentPage: number,
    firstPage: number,
    lastPage: number,
  }
}

