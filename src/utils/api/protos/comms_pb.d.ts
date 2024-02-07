import * as jspb from 'google-protobuf'



export class HtmlEmailRequest extends jspb.Message {
  getFrom(): EmailAddress | undefined;
  setFrom(value?: EmailAddress): HtmlEmailRequest;
  hasFrom(): boolean;
  clearFrom(): HtmlEmailRequest;

  getToList(): Array<EmailAddress>;
  setToList(value: Array<EmailAddress>): HtmlEmailRequest;
  clearToList(): HtmlEmailRequest;
  addTo(value?: EmailAddress, index?: number): EmailAddress;

  getSubject(): string;
  setSubject(value: string): HtmlEmailRequest;

  getHtmlBody(): string;
  setHtmlBody(value: string): HtmlEmailRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): HtmlEmailRequest.AsObject;
  static toObject(includeInstance: boolean, msg: HtmlEmailRequest): HtmlEmailRequest.AsObject;
  static serializeBinaryToWriter(message: HtmlEmailRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): HtmlEmailRequest;
  static deserializeBinaryFromReader(message: HtmlEmailRequest, reader: jspb.BinaryReader): HtmlEmailRequest;
}

export namespace HtmlEmailRequest {
  export type AsObject = {
    from?: EmailAddress.AsObject,
    toList: Array<EmailAddress.AsObject>,
    subject: string,
    htmlBody: string,
  }
}

export class HtmlEmailResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): HtmlEmailResponse.AsObject;
  static toObject(includeInstance: boolean, msg: HtmlEmailResponse): HtmlEmailResponse.AsObject;
  static serializeBinaryToWriter(message: HtmlEmailResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): HtmlEmailResponse;
  static deserializeBinaryFromReader(message: HtmlEmailResponse, reader: jspb.BinaryReader): HtmlEmailResponse;
}

export namespace HtmlEmailResponse {
  export type AsObject = {
  }
}

export class TemplateEmailRequest extends jspb.Message {
  getFrom(): EmailAddress | undefined;
  setFrom(value?: EmailAddress): TemplateEmailRequest;
  hasFrom(): boolean;
  clearFrom(): TemplateEmailRequest;

  getToList(): Array<EmailAddress>;
  setToList(value: Array<EmailAddress>): TemplateEmailRequest;
  clearToList(): TemplateEmailRequest;
  addTo(value?: EmailAddress, index?: number): EmailAddress;

  getSubject(): string;
  setSubject(value: string): TemplateEmailRequest;

  getTemplate(): string;
  setTemplate(value: string): TemplateEmailRequest;

  getTemplateVarsList(): Array<TemplateVars>;
  setTemplateVarsList(value: Array<TemplateVars>): TemplateEmailRequest;
  clearTemplateVarsList(): TemplateEmailRequest;
  addTemplateVars(value?: TemplateVars, index?: number): TemplateVars;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TemplateEmailRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TemplateEmailRequest): TemplateEmailRequest.AsObject;
  static serializeBinaryToWriter(message: TemplateEmailRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TemplateEmailRequest;
  static deserializeBinaryFromReader(message: TemplateEmailRequest, reader: jspb.BinaryReader): TemplateEmailRequest;
}

export namespace TemplateEmailRequest {
  export type AsObject = {
    from?: EmailAddress.AsObject,
    toList: Array<EmailAddress.AsObject>,
    subject: string,
    template: string,
    templateVarsList: Array<TemplateVars.AsObject>,
  }
}

export class TemplateEmailResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TemplateEmailResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TemplateEmailResponse): TemplateEmailResponse.AsObject;
  static serializeBinaryToWriter(message: TemplateEmailResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TemplateEmailResponse;
  static deserializeBinaryFromReader(message: TemplateEmailResponse, reader: jspb.BinaryReader): TemplateEmailResponse;
}

export namespace TemplateEmailResponse {
  export type AsObject = {
  }
}

export class EmailAttachment extends jspb.Message {
  getFileName(): string;
  setFileName(value: string): EmailAttachment;

  getMimeType(): string;
  setMimeType(value: string): EmailAttachment;

  getContent(): Uint8Array | string;
  getContent_asU8(): Uint8Array;
  getContent_asB64(): string;
  setContent(value: Uint8Array | string): EmailAttachment;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EmailAttachment.AsObject;
  static toObject(includeInstance: boolean, msg: EmailAttachment): EmailAttachment.AsObject;
  static serializeBinaryToWriter(message: EmailAttachment, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EmailAttachment;
  static deserializeBinaryFromReader(message: EmailAttachment, reader: jspb.BinaryReader): EmailAttachment;
}

export namespace EmailAttachment {
  export type AsObject = {
    fileName: string,
    mimeType: string,
    content: Uint8Array | string,
  }
}

export class TemplateEmailAttachmentRequest extends jspb.Message {
  getFrom(): EmailAddress | undefined;
  setFrom(value?: EmailAddress): TemplateEmailAttachmentRequest;
  hasFrom(): boolean;
  clearFrom(): TemplateEmailAttachmentRequest;

  getToList(): Array<EmailAddress>;
  setToList(value: Array<EmailAddress>): TemplateEmailAttachmentRequest;
  clearToList(): TemplateEmailAttachmentRequest;
  addTo(value?: EmailAddress, index?: number): EmailAddress;

  getSubject(): string;
  setSubject(value: string): TemplateEmailAttachmentRequest;

  getTemplate(): string;
  setTemplate(value: string): TemplateEmailAttachmentRequest;

  getTemplateVarsList(): Array<TemplateVars>;
  setTemplateVarsList(value: Array<TemplateVars>): TemplateEmailAttachmentRequest;
  clearTemplateVarsList(): TemplateEmailAttachmentRequest;
  addTemplateVars(value?: TemplateVars, index?: number): TemplateVars;

  getAttachmentsList(): Array<EmailAttachment>;
  setAttachmentsList(value: Array<EmailAttachment>): TemplateEmailAttachmentRequest;
  clearAttachmentsList(): TemplateEmailAttachmentRequest;
  addAttachments(value?: EmailAttachment, index?: number): EmailAttachment;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TemplateEmailAttachmentRequest.AsObject;
  static toObject(includeInstance: boolean, msg: TemplateEmailAttachmentRequest): TemplateEmailAttachmentRequest.AsObject;
  static serializeBinaryToWriter(message: TemplateEmailAttachmentRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TemplateEmailAttachmentRequest;
  static deserializeBinaryFromReader(message: TemplateEmailAttachmentRequest, reader: jspb.BinaryReader): TemplateEmailAttachmentRequest;
}

export namespace TemplateEmailAttachmentRequest {
  export type AsObject = {
    from?: EmailAddress.AsObject,
    toList: Array<EmailAddress.AsObject>,
    subject: string,
    template: string,
    templateVarsList: Array<TemplateVars.AsObject>,
    attachmentsList: Array<EmailAttachment.AsObject>,
  }
}

export class TemplateEmailAttachmentResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TemplateEmailAttachmentResponse.AsObject;
  static toObject(includeInstance: boolean, msg: TemplateEmailAttachmentResponse): TemplateEmailAttachmentResponse.AsObject;
  static serializeBinaryToWriter(message: TemplateEmailAttachmentResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TemplateEmailAttachmentResponse;
  static deserializeBinaryFromReader(message: TemplateEmailAttachmentResponse, reader: jspb.BinaryReader): TemplateEmailAttachmentResponse;
}

export namespace TemplateEmailAttachmentResponse {
  export type AsObject = {
  }
}

export class EmailAddress extends jspb.Message {
  getName(): string;
  setName(value: string): EmailAddress;
  hasName(): boolean;
  clearName(): EmailAddress;

  getAddress(): string;
  setAddress(value: string): EmailAddress;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): EmailAddress.AsObject;
  static toObject(includeInstance: boolean, msg: EmailAddress): EmailAddress.AsObject;
  static serializeBinaryToWriter(message: EmailAddress, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): EmailAddress;
  static deserializeBinaryFromReader(message: EmailAddress, reader: jspb.BinaryReader): EmailAddress;
}

export namespace EmailAddress {
  export type AsObject = {
    name?: string,
    address: string,
  }

  export enum NameCase { 
    _NAME_NOT_SET = 0,
    NAME = 1,
  }
}

export class TemplateVars extends jspb.Message {
  getKey(): string;
  setKey(value: string): TemplateVars;

  getValue(): string;
  setValue(value: string): TemplateVars;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): TemplateVars.AsObject;
  static toObject(includeInstance: boolean, msg: TemplateVars): TemplateVars.AsObject;
  static serializeBinaryToWriter(message: TemplateVars, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): TemplateVars;
  static deserializeBinaryFromReader(message: TemplateVars, reader: jspb.BinaryReader): TemplateVars;
}

export namespace TemplateVars {
  export type AsObject = {
    key: string,
    value: string,
  }
}

