import * as jspb from 'google-protobuf'



export class Provider extends jspb.Message {
  getAttyid(): number;
  setAttyid(value: number): Provider;

  getNamefirst(): string;
  setNamefirst(value: string): Provider;

  getNamelast(): string;
  setNamelast(value: string): Provider;

  getEmail(): string;
  setEmail(value: string): Provider;

  getCity(): string;
  setCity(value: string): Provider;

  getState(): string;
  setState(value: string): Provider;

  getZip(): string;
  setZip(value: string): Provider;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Provider.AsObject;
  static toObject(includeInstance: boolean, msg: Provider): Provider.AsObject;
  static serializeBinaryToWriter(message: Provider, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Provider;
  static deserializeBinaryFromReader(message: Provider, reader: jspb.BinaryReader): Provider;
}

export namespace Provider {
  export type AsObject = {
    attyid: number,
    namefirst: string,
    namelast: string,
    email: string,
    city: string,
    state: string,
    zip: string,
  }
}

export class ProvidersSearchRequest extends jspb.Message {
  getTerm(): string;
  setTerm(value: string): ProvidersSearchRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProvidersSearchRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ProvidersSearchRequest): ProvidersSearchRequest.AsObject;
  static serializeBinaryToWriter(message: ProvidersSearchRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProvidersSearchRequest;
  static deserializeBinaryFromReader(message: ProvidersSearchRequest, reader: jspb.BinaryReader): ProvidersSearchRequest;
}

export namespace ProvidersSearchRequest {
  export type AsObject = {
    term: string,
  }
}

export class ProvidersSearchResponse extends jspb.Message {
  getProvidersList(): Array<Provider>;
  setProvidersList(value: Array<Provider>): ProvidersSearchResponse;
  clearProvidersList(): ProvidersSearchResponse;
  addProviders(value?: Provider, index?: number): Provider;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProvidersSearchResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ProvidersSearchResponse): ProvidersSearchResponse.AsObject;
  static serializeBinaryToWriter(message: ProvidersSearchResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProvidersSearchResponse;
  static deserializeBinaryFromReader(message: ProvidersSearchResponse, reader: jspb.BinaryReader): ProvidersSearchResponse;
}

export namespace ProvidersSearchResponse {
  export type AsObject = {
    providersList: Array<Provider.AsObject>,
  }
}

export class ProvidersGetRequest extends jspb.Message {
  getAttyid(): number;
  setAttyid(value: number): ProvidersGetRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProvidersGetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ProvidersGetRequest): ProvidersGetRequest.AsObject;
  static serializeBinaryToWriter(message: ProvidersGetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProvidersGetRequest;
  static deserializeBinaryFromReader(message: ProvidersGetRequest, reader: jspb.BinaryReader): ProvidersGetRequest;
}

export namespace ProvidersGetRequest {
  export type AsObject = {
    attyid: number,
  }
}

export class ProvidersGetResponse extends jspb.Message {
  getProvider(): Provider | undefined;
  setProvider(value?: Provider): ProvidersGetResponse;
  hasProvider(): boolean;
  clearProvider(): ProvidersGetResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ProvidersGetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ProvidersGetResponse): ProvidersGetResponse.AsObject;
  static serializeBinaryToWriter(message: ProvidersGetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ProvidersGetResponse;
  static deserializeBinaryFromReader(message: ProvidersGetResponse, reader: jspb.BinaryReader): ProvidersGetResponse;
}

export namespace ProvidersGetResponse {
  export type AsObject = {
    provider?: Provider.AsObject,
  }
}

