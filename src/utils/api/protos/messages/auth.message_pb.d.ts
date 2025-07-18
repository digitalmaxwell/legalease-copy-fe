import * as jspb from 'google-protobuf'



export class AuthRequest extends jspb.Message {
  getJwt(): string;
  setJwt(value: string): AuthRequest;
  hasJwt(): boolean;
  clearJwt(): AuthRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AuthRequest.AsObject;
  static toObject(includeInstance: boolean, msg: AuthRequest): AuthRequest.AsObject;
  static serializeBinaryToWriter(message: AuthRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AuthRequest;
  static deserializeBinaryFromReader(message: AuthRequest, reader: jspb.BinaryReader): AuthRequest;
}

export namespace AuthRequest {
  export type AsObject = {
    jwt?: string,
  }

  export enum JwtCase { 
    _JWT_NOT_SET = 0,
    JWT = 1,
  }
}

export class AuthResponse extends jspb.Message {
  getUser(): User | undefined;
  setUser(value?: User): AuthResponse;
  hasUser(): boolean;
  clearUser(): AuthResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): AuthResponse.AsObject;
  static toObject(includeInstance: boolean, msg: AuthResponse): AuthResponse.AsObject;
  static serializeBinaryToWriter(message: AuthResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): AuthResponse;
  static deserializeBinaryFromReader(message: AuthResponse, reader: jspb.BinaryReader): AuthResponse;
}

export namespace AuthResponse {
  export type AsObject = {
    user?: User.AsObject,
  }
}

export class LoginRequest extends jspb.Message {
  getUsernameOrEmail(): string;
  setUsernameOrEmail(value: string): LoginRequest;

  getPassword(): string;
  setPassword(value: string): LoginRequest;

  getAzureToken(): string;
  setAzureToken(value: string): LoginRequest;
  hasAzureToken(): boolean;
  clearAzureToken(): LoginRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LoginRequest.AsObject;
  static toObject(includeInstance: boolean, msg: LoginRequest): LoginRequest.AsObject;
  static serializeBinaryToWriter(message: LoginRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LoginRequest;
  static deserializeBinaryFromReader(message: LoginRequest, reader: jspb.BinaryReader): LoginRequest;
}

export namespace LoginRequest {
  export type AsObject = {
    usernameOrEmail: string,
    password: string,
    azureToken?: string,
  }

  export enum AzureTokenCase { 
    _AZURE_TOKEN_NOT_SET = 0,
    AZURE_TOKEN = 3,
  }
}

export class LoginResponse extends jspb.Message {
  getUser(): User | undefined;
  setUser(value?: User): LoginResponse;
  hasUser(): boolean;
  clearUser(): LoginResponse;

  getJwt(): string;
  setJwt(value: string): LoginResponse;

  getRefreshToken(): RefreshToken | undefined;
  setRefreshToken(value?: RefreshToken): LoginResponse;
  hasRefreshToken(): boolean;
  clearRefreshToken(): LoginResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): LoginResponse.AsObject;
  static toObject(includeInstance: boolean, msg: LoginResponse): LoginResponse.AsObject;
  static serializeBinaryToWriter(message: LoginResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): LoginResponse;
  static deserializeBinaryFromReader(message: LoginResponse, reader: jspb.BinaryReader): LoginResponse;
}

export namespace LoginResponse {
  export type AsObject = {
    user?: User.AsObject,
    jwt: string,
    refreshToken?: RefreshToken.AsObject,
  }
}

export class CreateUserRequest extends jspb.Message {
  getUsername(): string;
  setUsername(value: string): CreateUserRequest;

  getPassword(): string;
  setPassword(value: string): CreateUserRequest;

  getEmail(): string;
  setEmail(value: string): CreateUserRequest;

  getName(): string;
  setName(value: string): CreateUserRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateUserRequest.AsObject;
  static toObject(includeInstance: boolean, msg: CreateUserRequest): CreateUserRequest.AsObject;
  static serializeBinaryToWriter(message: CreateUserRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateUserRequest;
  static deserializeBinaryFromReader(message: CreateUserRequest, reader: jspb.BinaryReader): CreateUserRequest;
}

export namespace CreateUserRequest {
  export type AsObject = {
    username: string,
    password: string,
    email: string,
    name: string,
  }
}

export class CreateUserResponse extends jspb.Message {
  getUser(): User | undefined;
  setUser(value?: User): CreateUserResponse;
  hasUser(): boolean;
  clearUser(): CreateUserResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): CreateUserResponse.AsObject;
  static toObject(includeInstance: boolean, msg: CreateUserResponse): CreateUserResponse.AsObject;
  static serializeBinaryToWriter(message: CreateUserResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): CreateUserResponse;
  static deserializeBinaryFromReader(message: CreateUserResponse, reader: jspb.BinaryReader): CreateUserResponse;
}

export namespace CreateUserResponse {
  export type AsObject = {
    user?: User.AsObject,
  }
}

export class RefreshTokenRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): RefreshTokenRequest;

  getToken(): string;
  setToken(value: string): RefreshTokenRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RefreshTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RefreshTokenRequest): RefreshTokenRequest.AsObject;
  static serializeBinaryToWriter(message: RefreshTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RefreshTokenRequest;
  static deserializeBinaryFromReader(message: RefreshTokenRequest, reader: jspb.BinaryReader): RefreshTokenRequest;
}

export namespace RefreshTokenRequest {
  export type AsObject = {
    userId: number,
    token: string,
  }
}

export class RefreshTokenResponse extends jspb.Message {
  getJwt(): string;
  setJwt(value: string): RefreshTokenResponse;

  getRefreshToken(): RefreshToken | undefined;
  setRefreshToken(value?: RefreshToken): RefreshTokenResponse;
  hasRefreshToken(): boolean;
  clearRefreshToken(): RefreshTokenResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RefreshTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RefreshTokenResponse): RefreshTokenResponse.AsObject;
  static serializeBinaryToWriter(message: RefreshTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RefreshTokenResponse;
  static deserializeBinaryFromReader(message: RefreshTokenResponse, reader: jspb.BinaryReader): RefreshTokenResponse;
}

export namespace RefreshTokenResponse {
  export type AsObject = {
    jwt: string,
    refreshToken?: RefreshToken.AsObject,
  }
}

export class RevokeTokenRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): RevokeTokenRequest;

  getToken(): string;
  setToken(value: string): RevokeTokenRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RevokeTokenRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RevokeTokenRequest): RevokeTokenRequest.AsObject;
  static serializeBinaryToWriter(message: RevokeTokenRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RevokeTokenRequest;
  static deserializeBinaryFromReader(message: RevokeTokenRequest, reader: jspb.BinaryReader): RevokeTokenRequest;
}

export namespace RevokeTokenRequest {
  export type AsObject = {
    userId: number,
    token: string,
  }
}

export class RevokeTokenResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RevokeTokenResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RevokeTokenResponse): RevokeTokenResponse.AsObject;
  static serializeBinaryToWriter(message: RevokeTokenResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RevokeTokenResponse;
  static deserializeBinaryFromReader(message: RevokeTokenResponse, reader: jspb.BinaryReader): RevokeTokenResponse;
}

export namespace RevokeTokenResponse {
  export type AsObject = {
  }
}

export class ConfirmationRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): ConfirmationRequest;

  getConfirmationCode(): number;
  setConfirmationCode(value: number): ConfirmationRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ConfirmationRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ConfirmationRequest): ConfirmationRequest.AsObject;
  static serializeBinaryToWriter(message: ConfirmationRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ConfirmationRequest;
  static deserializeBinaryFromReader(message: ConfirmationRequest, reader: jspb.BinaryReader): ConfirmationRequest;
}

export namespace ConfirmationRequest {
  export type AsObject = {
    userId: number,
    confirmationCode: number,
  }
}

export class ConfirmationResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ConfirmationResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ConfirmationResponse): ConfirmationResponse.AsObject;
  static serializeBinaryToWriter(message: ConfirmationResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ConfirmationResponse;
  static deserializeBinaryFromReader(message: ConfirmationResponse, reader: jspb.BinaryReader): ConfirmationResponse;
}

export namespace ConfirmationResponse {
  export type AsObject = {
  }
}

export class ResendConfirmationCodeRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): ResendConfirmationCodeRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResendConfirmationCodeRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ResendConfirmationCodeRequest): ResendConfirmationCodeRequest.AsObject;
  static serializeBinaryToWriter(message: ResendConfirmationCodeRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResendConfirmationCodeRequest;
  static deserializeBinaryFromReader(message: ResendConfirmationCodeRequest, reader: jspb.BinaryReader): ResendConfirmationCodeRequest;
}

export namespace ResendConfirmationCodeRequest {
  export type AsObject = {
    userId: number,
  }
}

export class ResendConfirmationCodeResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResendConfirmationCodeResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ResendConfirmationCodeResponse): ResendConfirmationCodeResponse.AsObject;
  static serializeBinaryToWriter(message: ResendConfirmationCodeResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResendConfirmationCodeResponse;
  static deserializeBinaryFromReader(message: ResendConfirmationCodeResponse, reader: jspb.BinaryReader): ResendConfirmationCodeResponse;
}

export namespace ResendConfirmationCodeResponse {
  export type AsObject = {
  }
}

export class ChangePasswordRequest extends jspb.Message {
  getOldpasswd(): string;
  setOldpasswd(value: string): ChangePasswordRequest;

  getNewpasswd(): string;
  setNewpasswd(value: string): ChangePasswordRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ChangePasswordRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ChangePasswordRequest): ChangePasswordRequest.AsObject;
  static serializeBinaryToWriter(message: ChangePasswordRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ChangePasswordRequest;
  static deserializeBinaryFromReader(message: ChangePasswordRequest, reader: jspb.BinaryReader): ChangePasswordRequest;
}

export namespace ChangePasswordRequest {
  export type AsObject = {
    oldpasswd: string,
    newpasswd: string,
  }
}

export class ChangePasswordResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ChangePasswordResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ChangePasswordResponse): ChangePasswordResponse.AsObject;
  static serializeBinaryToWriter(message: ChangePasswordResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ChangePasswordResponse;
  static deserializeBinaryFromReader(message: ChangePasswordResponse, reader: jspb.BinaryReader): ChangePasswordResponse;
}

export namespace ChangePasswordResponse {
  export type AsObject = {
  }
}

export class GetUsersByRolesRequest extends jspb.Message {
  getRolesList(): Array<string>;
  setRolesList(value: Array<string>): GetUsersByRolesRequest;
  clearRolesList(): GetUsersByRolesRequest;
  addRoles(value: string, index?: number): GetUsersByRolesRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUsersByRolesRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetUsersByRolesRequest): GetUsersByRolesRequest.AsObject;
  static serializeBinaryToWriter(message: GetUsersByRolesRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUsersByRolesRequest;
  static deserializeBinaryFromReader(message: GetUsersByRolesRequest, reader: jspb.BinaryReader): GetUsersByRolesRequest;
}

export namespace GetUsersByRolesRequest {
  export type AsObject = {
    rolesList: Array<string>,
  }
}

export class GetUsersByRolesResponse extends jspb.Message {
  getUsersList(): Array<User>;
  setUsersList(value: Array<User>): GetUsersByRolesResponse;
  clearUsersList(): GetUsersByRolesResponse;
  addUsers(value?: User, index?: number): User;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUsersByRolesResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUsersByRolesResponse): GetUsersByRolesResponse.AsObject;
  static serializeBinaryToWriter(message: GetUsersByRolesResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUsersByRolesResponse;
  static deserializeBinaryFromReader(message: GetUsersByRolesResponse, reader: jspb.BinaryReader): GetUsersByRolesResponse;
}

export namespace GetUsersByRolesResponse {
  export type AsObject = {
    usersList: Array<User.AsObject>,
  }
}

export class User extends jspb.Message {
  getId(): number;
  setId(value: number): User;

  getUsername(): string;
  setUsername(value: string): User;

  getEmail(): string;
  setEmail(value: string): User;

  getName(): string;
  setName(value: string): User;

  getRole(): string;
  setRole(value: string): User;

  getExternalId(): string;
  setExternalId(value: string): User;
  hasExternalId(): boolean;
  clearExternalId(): User;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): User.AsObject;
  static toObject(includeInstance: boolean, msg: User): User.AsObject;
  static serializeBinaryToWriter(message: User, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): User;
  static deserializeBinaryFromReader(message: User, reader: jspb.BinaryReader): User;
}

export namespace User {
  export type AsObject = {
    id: number,
    username: string,
    email: string,
    name: string,
    role: string,
    externalId?: string,
  }

  export enum ExternalIdCase { 
    _EXTERNAL_ID_NOT_SET = 0,
    EXTERNAL_ID = 6,
  }
}

export class RefreshToken extends jspb.Message {
  getIssuedAt(): number;
  setIssuedAt(value: number): RefreshToken;

  getExpires(): number;
  setExpires(value: number): RefreshToken;

  getToken(): string;
  setToken(value: string): RefreshToken;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RefreshToken.AsObject;
  static toObject(includeInstance: boolean, msg: RefreshToken): RefreshToken.AsObject;
  static serializeBinaryToWriter(message: RefreshToken, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RefreshToken;
  static deserializeBinaryFromReader(message: RefreshToken, reader: jspb.BinaryReader): RefreshToken;
}

export namespace RefreshToken {
  export type AsObject = {
    issuedAt: number,
    expires: number,
    token: string,
  }
}

export class GetUserByIdRequest extends jspb.Message {
  getUserId(): number;
  setUserId(value: number): GetUserByIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserByIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserByIdRequest): GetUserByIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetUserByIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserByIdRequest;
  static deserializeBinaryFromReader(message: GetUserByIdRequest, reader: jspb.BinaryReader): GetUserByIdRequest;
}

export namespace GetUserByIdRequest {
  export type AsObject = {
    userId: number,
  }
}

export class GetUserByIdResponse extends jspb.Message {
  getUser(): User | undefined;
  setUser(value?: User): GetUserByIdResponse;
  hasUser(): boolean;
  clearUser(): GetUserByIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserByIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserByIdResponse): GetUserByIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetUserByIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserByIdResponse;
  static deserializeBinaryFromReader(message: GetUserByIdResponse, reader: jspb.BinaryReader): GetUserByIdResponse;
}

export namespace GetUserByIdResponse {
  export type AsObject = {
    user?: User.AsObject,
  }
}

export class GetUserByExternalIdRequest extends jspb.Message {
  getExternalId(): string;
  setExternalId(value: string): GetUserByExternalIdRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserByExternalIdRequest.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserByExternalIdRequest): GetUserByExternalIdRequest.AsObject;
  static serializeBinaryToWriter(message: GetUserByExternalIdRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserByExternalIdRequest;
  static deserializeBinaryFromReader(message: GetUserByExternalIdRequest, reader: jspb.BinaryReader): GetUserByExternalIdRequest;
}

export namespace GetUserByExternalIdRequest {
  export type AsObject = {
    externalId: string,
  }
}

export class GetUserByExternalIdResponse extends jspb.Message {
  getUser(): User | undefined;
  setUser(value?: User): GetUserByExternalIdResponse;
  hasUser(): boolean;
  clearUser(): GetUserByExternalIdResponse;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): GetUserByExternalIdResponse.AsObject;
  static toObject(includeInstance: boolean, msg: GetUserByExternalIdResponse): GetUserByExternalIdResponse.AsObject;
  static serializeBinaryToWriter(message: GetUserByExternalIdResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): GetUserByExternalIdResponse;
  static deserializeBinaryFromReader(message: GetUserByExternalIdResponse, reader: jspb.BinaryReader): GetUserByExternalIdResponse;
}

export namespace GetUserByExternalIdResponse {
  export type AsObject = {
    user?: User.AsObject,
  }
}

export class RequestPasswordResetRequest extends jspb.Message {
  getEmail(): string;
  setEmail(value: string): RequestPasswordResetRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RequestPasswordResetRequest.AsObject;
  static toObject(includeInstance: boolean, msg: RequestPasswordResetRequest): RequestPasswordResetRequest.AsObject;
  static serializeBinaryToWriter(message: RequestPasswordResetRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RequestPasswordResetRequest;
  static deserializeBinaryFromReader(message: RequestPasswordResetRequest, reader: jspb.BinaryReader): RequestPasswordResetRequest;
}

export namespace RequestPasswordResetRequest {
  export type AsObject = {
    email: string,
  }
}

export class RequestPasswordResetResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): RequestPasswordResetResponse.AsObject;
  static toObject(includeInstance: boolean, msg: RequestPasswordResetResponse): RequestPasswordResetResponse.AsObject;
  static serializeBinaryToWriter(message: RequestPasswordResetResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): RequestPasswordResetResponse;
  static deserializeBinaryFromReader(message: RequestPasswordResetResponse, reader: jspb.BinaryReader): RequestPasswordResetResponse;
}

export namespace RequestPasswordResetResponse {
  export type AsObject = {
  }
}

export class ResetPasswordRequest extends jspb.Message {
  getPassword(): string;
  setPassword(value: string): ResetPasswordRequest;

  getEmail(): string;
  setEmail(value: string): ResetPasswordRequest;

  getToken(): string;
  setToken(value: string): ResetPasswordRequest;

  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResetPasswordRequest.AsObject;
  static toObject(includeInstance: boolean, msg: ResetPasswordRequest): ResetPasswordRequest.AsObject;
  static serializeBinaryToWriter(message: ResetPasswordRequest, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResetPasswordRequest;
  static deserializeBinaryFromReader(message: ResetPasswordRequest, reader: jspb.BinaryReader): ResetPasswordRequest;
}

export namespace ResetPasswordRequest {
  export type AsObject = {
    password: string,
    email: string,
    token: string,
  }
}

export class ResetPasswordResponse extends jspb.Message {
  serializeBinary(): Uint8Array;
  toObject(includeInstance?: boolean): ResetPasswordResponse.AsObject;
  static toObject(includeInstance: boolean, msg: ResetPasswordResponse): ResetPasswordResponse.AsObject;
  static serializeBinaryToWriter(message: ResetPasswordResponse, writer: jspb.BinaryWriter): void;
  static deserializeBinary(bytes: Uint8Array): ResetPasswordResponse;
  static deserializeBinaryFromReader(message: ResetPasswordResponse, reader: jspb.BinaryReader): ResetPasswordResponse;
}

export namespace ResetPasswordResponse {
  export type AsObject = {
  }
}

