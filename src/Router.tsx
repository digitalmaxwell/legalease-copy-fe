import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import IndexPage from "./pages/index/IndexPage";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={"/"} element={<Navigate to={"/index"} />} />
                <Route path={"/index"} element={<IndexPage />} />
            </Routes>
        </BrowserRouter>
    )
};

export default Router;