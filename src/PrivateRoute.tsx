import { FunctionComponent, ReactElement, useContext, useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { Navigate, Outlet } from "react-router-dom";
import { User } from "./utils/types";

interface PrivateRouteProps { }

const PrivateRoute: FunctionComponent<PrivateRouteProps> = (props: PrivateRouteProps): ReactElement => {
    const { getUser } = useAuth();
    const currentUser: User | undefined = getUser();

    if (!currentUser) {
        return (
            <>
                <Navigate to={"/login"} />
            </>
        )
    } else {
        // setCurrentUser(user);
        return (
            <Outlet context={{ user: currentUser }} />
        );
    }
};

export default PrivateRoute;
