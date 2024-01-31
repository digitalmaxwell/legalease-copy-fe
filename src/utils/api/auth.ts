import { getAuthRequest } from "./base/base";
import { AuthServiceClient } from "./protos/AuthServiceClientPb";
import { AuthRequest, AuthResponse, LoginRequest, LoginResponse, RefreshTokenRequest, RefreshTokenResponse } from "./protos/auth_pb"



export const getCurrentUser = async (token: string): Promise<AuthResponse | void> => {
        const request: AuthRequest = new AuthRequest();
        request.setJwt(token);

        const client: AuthServiceClient = getAuthRequest(token, true);
        return client.me(request, { },)
            .then((response: AuthResponse) => response)
            .catch((err) => {
                console.error(err);
                throw err;
            });
};

export const login = async (username: string, password: string): Promise<LoginResponse | void> => {
    const request: LoginRequest = new LoginRequest();
    request.setUsernameOrEmail(username);
    request.setPassword(password);

    const client: AuthServiceClient = getAuthRequest("", true);
    return client.login(request, null)
        .then((response: LoginResponse) => response)
        .catch((err) => {
            console.error(err);
            throw err;
        });
};

export const refreshToken = async (userId: number, token: string): Promise<RefreshTokenResponse | void> => {
    const request: RefreshTokenRequest = new RefreshTokenRequest();
    request.setToken(token);
    request.setUserId(userId);

    const client: AuthServiceClient = getAuthRequest("", true);
    return client.refreshToken(request, null)
        .then((response: RefreshTokenResponse) => response)
        .catch((err) => {
            console.error(err);
            throw err;
        });
};
