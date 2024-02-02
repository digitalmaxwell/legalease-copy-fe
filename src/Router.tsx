import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Privacy Protector
import PrivateRoute from "./PrivateRoute";

// Pages
import IndexPage from "./pages/index/IndexPage";
import LoginPage from "./pages/login/LoginPage";
import FatalErrorPage from "./pages/error/FatalErrorPage";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PrivateRoute />}>
                    <Route path={"/"} element={<Navigate to={"/index"} />} />
                    <Route path={"/index"} element={<IndexPage />} />
                </Route>
                <Route path={"/login"} element={<LoginPage />} />
                <Route path={"/error"} element={<FatalErrorPage />} />
            </Routes>
        </BrowserRouter>
    )
};

export default Router;