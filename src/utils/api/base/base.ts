import { AuthServiceClient } from "../protos/AuthServiceClientPb";

class grpcBase {
    private static readonly _envoyUrl: string = "http://localhost:8000";
    private constructor() { };

    public static get getEnvoyUrl() {
        return this._envoyUrl;
    }

    private set setEnvoyUrl(s: string) { }
};

export const getAuthRequest = (token: string): AuthServiceClient => new AuthServiceClient(grpcBase.getEnvoyUrl, null, {
    unaryInterceptors: [new AuthInterceptor(token)],
    streamInterceptors: [new AuthInterceptor(token)]
});

class AuthInterceptor {
  token: string

  constructor(token: string) {
    this.token = token
  }

  intercept(request: any, invoker: any) {
    console.log("we interceptin yo");
    const metadata = request.getMetadata()
    metadata.Authorization = 'Bearer ' + this.token
    return invoker(request)
  }
};