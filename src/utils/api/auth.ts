import { getAuthRequest } from "./base/base";
import { AuthServiceClient } from "./protos/AuthServiceClientPb";
import { AuthRequest, AuthResponse, LoginRequest, LoginResponse } from "./protos/auth_pb"

export const getCurrentUser = async (token: string): Promise<AuthResponse> => {
        const request: AuthRequest = new AuthRequest();
        request.setJwt(token);

        const client: AuthServiceClient = getAuthRequest(token);
        return client.me(request, { },)
            .then((response: AuthResponse) => response)
            .catch((err) => {
                console.error(err);
                return new AuthResponse();
            });
};

export const login = async (username: string, password: string) => {
    const request: LoginRequest = new LoginRequest();
    request.setUsernameOrEmail(username);
    request.setPassword(password);

    const client: AuthServiceClient = getAuthRequest("test");
    return client.login(request, null)
        .then((response: LoginResponse) => response)
        .catch((err) => {
            console.error(err);
        });
};