import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import IndexPage from "./pages/index/IndexPage";
import LoginPage from "./pages/login/LoginPage";
import PrivateRoute from "./PrivateRoute";
import { createContext, useState } from "react";
import { User } from "./utils/types";

function Router() {
    const [currentUser, setCurrentUser] = useState<User | undefined>();
    const userContext = createContext(currentUser);
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PrivateRoute />}>
                    <Route path={"/"} element={<Navigate to={"/index"} />} />
                    <Route path={"/index"} element={<IndexPage />} />
                </Route>
                <Route path={"/login"} element={<LoginPage />} />
            </Routes>
        </BrowserRouter>
    )
};

export default Router;