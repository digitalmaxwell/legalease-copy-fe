import * as jspb from 'google-protobuf'



export class File extends jspb.Message {
  getFileName(): string;
  setFileName(value: string): File;

  getMimeType(): string;
  setMimeType(value: string): File;

  getContent(): Uint8Array | string;
  getContent_asU8(): Uint8Array;
  getContent_asB64(): string;
  setContent(value: Uint8Array | string): File;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): File.AsObject;
  static toObject(includeInstance: boolean, msg: File): File.AsObject;
  static serializeBinaryToWriter(message: File, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): File;
  static deserializeBinaryFromReader(message: File, reader: jspb.BinaryReader): File;
}

export namespace File {
  export type AsObject = {
    fileName: string,
    mimeType: string,
    content: Uint8Array | string,
  }
}

export class FileIdentifier extends jspb.Message {
  getFileName(): string;
  setFileName(value: string): FileIdentifier;

  getFileId(): string;
  setFileId(value: string): FileIdentifier;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): FileIdentifier.AsObject;
  static toObject(includeInstance: boolean, msg: FileIdentifier): FileIdentifier.AsObject;
  static serializeBinaryToWriter(message: FileIdentifier, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): FileIdentifier;
  static deserializeBinaryFromReader(message: FileIdentifier, reader: jspb.BinaryReader): FileIdentifier;
}

export namespace FileIdentifier {
  export type AsObject = {
    fileName: string,
    fileId: string,
  }
}

export class UploadFileRequest extends jspb.Message {
  getFile(): File | undefined;
  setFile(value?: File): UploadFileRequest;
  hasFile(): boolean;
  clearFile(): UploadFileRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UploadFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: UploadFileRequest): UploadFileRequest.AsObject;
  static serializeBinaryToWriter(message: UploadFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UploadFileRequest;
  static deserializeBinaryFromReader(message: UploadFileRequest, reader: jspb.BinaryReader): UploadFileRequest;
}

export namespace UploadFileRequest {
  export type AsObject = {
    file?: File.AsObject,
  }
}

export class UploadFileResponse extends jspb.Message {
  getFileId(): FileIdentifier | undefined;
  setFileId(value?: FileIdentifier): UploadFileResponse;
  hasFileId(): boolean;
  clearFileId(): UploadFileResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): UploadFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: UploadFileResponse): UploadFileResponse.AsObject;
  static serializeBinaryToWriter(message: UploadFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): UploadFileResponse;
  static deserializeBinaryFromReader(message: UploadFileResponse, reader: jspb.BinaryReader): UploadFileResponse;
}

export namespace UploadFileResponse {
  export type AsObject = {
    fileId?: FileIdentifier.AsObject,
  }
}

export class DownloadFileRequest extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): DownloadFileRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DownloadFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DownloadFileRequest): DownloadFileRequest.AsObject;
  static serializeBinaryToWriter(message: DownloadFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DownloadFileRequest;
  static deserializeBinaryFromReader(message: DownloadFileRequest, reader: jspb.BinaryReader): DownloadFileRequest;
}

export namespace DownloadFileRequest {
  export type AsObject = {
    fileId: string,
  }
}

export class DownloadFileResponse extends jspb.Message {
  getFile(): File | undefined;
  setFile(value?: File): DownloadFileResponse;
  hasFile(): boolean;
  clearFile(): DownloadFileResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DownloadFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DownloadFileResponse): DownloadFileResponse.AsObject;
  static serializeBinaryToWriter(message: DownloadFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DownloadFileResponse;
  static deserializeBinaryFromReader(message: DownloadFileResponse, reader: jspb.BinaryReader): DownloadFileResponse;
}

export namespace DownloadFileResponse {
  export type AsObject = {
    file?: File.AsObject,
  }
}

export class RemoveFileRequest extends jspb.Message {
  getFileId(): string;
  setFileId(value: string): RemoveFileRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveFileRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveFileRequest): RemoveFileRequest.AsObject;
  static serializeBinaryToWriter(message: RemoveFileRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveFileRequest;
  static deserializeBinaryFromReader(message: RemoveFileRequest, reader: jspb.BinaryReader): RemoveFileRequest;
}

export namespace RemoveFileRequest {
  export type AsObject = {
    fileId: string,
  }
}

export class RemoveFileResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RemoveFileResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RemoveFileResponse): RemoveFileResponse.AsObject;
  static serializeBinaryToWriter(message: RemoveFileResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RemoveFileResponse;
  static deserializeBinaryFromReader(message: RemoveFileResponse, reader: jspb.BinaryReader): RemoveFileResponse;
}

export namespace RemoveFileResponse {
  export type AsObject = {
  }
}

