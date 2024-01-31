import { AuthServiceClient } from "../protos/AuthServiceClientPb";

class grpcBase {
    private static readonly _envoyUrl: string = "http://localhost:8000";
    private constructor() { };

    public static get getEnvoyUrl() {
        return this._envoyUrl;
    }

    private set setEnvoyUrl(s: string) { }
};

class AuthInterceptor {
  token: string;

  constructor(token: string) {
    this.token = token;
  }

  intercept(request: any, invoker: any) {
    const metadata = request.getMetadata();
    metadata.authorization = this.token;
    return invoker(request)
  }
};

export const getAuthRequest = (token: string, isLogin: boolean): AuthServiceClient => {
  const clientOptions = isLogin
    ? undefined
    : {
        unaryInterceptors: [new AuthInterceptor(token)],
        streamInterceptors: [new AuthInterceptor(token)]
    }
  return new AuthServiceClient(grpcBase.getEnvoyUrl, null, clientOptions);
};
