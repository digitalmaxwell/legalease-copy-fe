import * as jspb from 'google-protobuf'



export class Note extends jspb.Message {
  getId(): number;
  setId(value: number): Note;

  getClaimId(): number;
  setClaimId(value: number): Note;

  getNote(): string;
  setNote(value: string): Note;

  getNoteType(): NoteType | undefined;
  setNoteType(value?: NoteType): Note;
  hasNoteType(): boolean;
  clearNoteType(): Note;

  getPriority(): number;
  setPriority(value: number): Note;

  getCreatedAt(): number;
  setCreatedAt(value: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): Note.AsObject;
  static toObject(includeInstance: boolean, msg: Note): Note.AsObject;
  static serializeBinaryToWriter(message: Note, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): Note;
  static deserializeBinaryFromReader(message: Note, reader: jspb.BinaryReader): Note;
}

export namespace Note {
  export type AsObject = {
    id: number,
    claimId: number,
    note: string,
    noteType?: NoteType.AsObject,
    priority: number,
    createdAt: number,
  }
}

export class NoteType extends jspb.Message {
  getName(): string;
  setName(value: string): NoteType;

  getLabel(): string;
  setLabel(value: string): NoteType;

  getColor(): string;
  setColor(value: string): NoteType;

  getEnabled(): boolean;
  setEnabled(value: boolean): NoteType;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): NoteType.AsObject;
  static toObject(includeInstance: boolean, msg: NoteType): NoteType.AsObject;
  static serializeBinaryToWriter(message: NoteType, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): NoteType;
  static deserializeBinaryFromReader(message: NoteType, reader: jspb.BinaryReader): NoteType;
}

export namespace NoteType {
  export type AsObject = {
    name: string,
    label: string,
    color: string,
    enabled: boolean,
  }
}

export class CreateNoteRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): CreateNoteRequest;

  getNote(): string;
  setNote(value: string): CreateNoteRequest;

  getNoteType(): NoteType | undefined;
  setNoteType(value?: NoteType): CreateNoteRequest;
  hasNoteType(): boolean;
  clearNoteType(): CreateNoteRequest;

  getPriority(): number;
  setPriority(value: number): CreateNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateNoteRequest): CreateNoteRequest.AsObject;
  static serializeBinaryToWriter(message: CreateNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateNoteRequest;
  static deserializeBinaryFromReader(message: CreateNoteRequest, reader: jspb.BinaryReader): CreateNoteRequest;
}

export namespace CreateNoteRequest {
  export type AsObject = {
    claimId: number,
    note: string,
    noteType?: NoteType.AsObject,
    priority: number,
  }
}

export class CreateNoteResponse extends jspb.Message {
  getNote(): Note | undefined;
  setNote(value?: Note): CreateNoteResponse;
  hasNote(): boolean;
  clearNote(): CreateNoteResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateNoteResponse): CreateNoteResponse.AsObject;
  static serializeBinaryToWriter(message: CreateNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateNoteResponse;
  static deserializeBinaryFromReader(message: CreateNoteResponse, reader: jspb.BinaryReader): CreateNoteResponse;
}

export namespace CreateNoteResponse {
  export type AsObject = {
    note?: Note.AsObject,
  }
}

export class DeleteNoteRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): DeleteNoteRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteNoteRequest.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteNoteRequest): DeleteNoteRequest.AsObject;
  static serializeBinaryToWriter(message: DeleteNoteRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteNoteRequest;
  static deserializeBinaryFromReader(message: DeleteNoteRequest, reader: jspb.BinaryReader): DeleteNoteRequest;
}

export namespace DeleteNoteRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class DeleteNoteResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): DeleteNoteResponse.AsObject;
  static toObject(includeInstance: boolean, msg: DeleteNoteResponse): DeleteNoteResponse.AsObject;
  static serializeBinaryToWriter(message: DeleteNoteResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): DeleteNoteResponse;
  static deserializeBinaryFromReader(message: DeleteNoteResponse, reader: jspb.BinaryReader): DeleteNoteResponse;
}

export namespace DeleteNoteResponse {
  export type AsObject = {
  }
}

export class GetNoteByIdRequest extends jspb.Message {
  getNoteId(): number;
  setNoteId(value: number): GetNoteByIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNoteByIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNoteByIdRequest): GetNoteByIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetNoteByIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNoteByIdRequest;
  static deserializeBinaryFromReader(message: GetNoteByIdRequest, reader: jspb.BinaryReader): GetNoteByIdRequest;
}

export namespace GetNoteByIdRequest {
  export type AsObject = {
    noteId: number,
  }
}

export class GetNoteByIdResponse extends jspb.Message {
  getNote(): Note | undefined;
  setNote(value?: Note): GetNoteByIdResponse;
  hasNote(): boolean;
  clearNote(): GetNoteByIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNoteByIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNoteByIdResponse): GetNoteByIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetNoteByIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNoteByIdResponse;
  static deserializeBinaryFromReader(message: GetNoteByIdResponse, reader: jspb.BinaryReader): GetNoteByIdResponse;
}

export namespace GetNoteByIdResponse {
  export type AsObject = {
    note?: Note.AsObject,
  }
}

export class GetNotesByClaimRequest extends jspb.Message {
  getClaimId(): number;
  setClaimId(value: number): GetNotesByClaimRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByClaimRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByClaimRequest): GetNotesByClaimRequest.AsObject;
  static serializeBinaryToWriter(message: GetNotesByClaimRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByClaimRequest;
  static deserializeBinaryFromReader(message: GetNotesByClaimRequest, reader: jspb.BinaryReader): GetNotesByClaimRequest;
}

export namespace GetNotesByClaimRequest {
  export type AsObject = {
    claimId: number,
  }
}

export class GetNotesByClaimResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetNotesByClaimResponse;
  clearNotesList(): GetNotesByClaimResponse;
  addNotes(value?: Note, index?: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByClaimResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByClaimResponse): GetNotesByClaimResponse.AsObject;
  static serializeBinaryToWriter(message: GetNotesByClaimResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByClaimResponse;
  static deserializeBinaryFromReader(message: GetNotesByClaimResponse, reader: jspb.BinaryReader): GetNotesByClaimResponse;
}

export namespace GetNotesByClaimResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
  }
}

export class GetNotesByUserRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): GetNotesByUserRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByUserRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByUserRequest): GetNotesByUserRequest.AsObject;
  static serializeBinaryToWriter(message: GetNotesByUserRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByUserRequest;
  static deserializeBinaryFromReader(message: GetNotesByUserRequest, reader: jspb.BinaryReader): GetNotesByUserRequest;
}

export namespace GetNotesByUserRequest {
  export type AsObject = {
    userId: number,
  }
}

export class GetNotesByUserResponse extends jspb.Message {
  getNotesList(): Array<Note>;
  setNotesList(value: Array<Note>): GetNotesByUserResponse;
  clearNotesList(): GetNotesByUserResponse;
  addNotes(value?: Note, index?: number): Note;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetNotesByUserResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetNotesByUserResponse): GetNotesByUserResponse.AsObject;
  static serializeBinaryToWriter(message: GetNotesByUserResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetNotesByUserResponse;
  static deserializeBinaryFromReader(message: GetNotesByUserResponse, reader: jspb.BinaryReader): GetNotesByUserResponse;
}

export namespace GetNotesByUserResponse {
  export type AsObject = {
    notesList: Array<Note.AsObject>,
  }
}

