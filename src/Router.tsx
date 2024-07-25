import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Privacy Protector
import PrivateRoute from "./PrivateRoute";

// Pages
import IndexPage from "./pages/index/IndexPage";
import LoginPage from "./pages/login/LoginPage";
import FatalErrorPage from "./pages/error/FatalErrorPage";
import ClaimsPage from "./pages/claims/ClaimsPage";
import NewClaim from "./pages/claims/NewClaim";
import ClaimsDetail from "./pages/claims/detail/Detail";

function Router() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<PrivateRoute />}>
					<Route path={"/"} element={<Navigate to={"/index"} />} />
					<Route path={"/index"} element={<IndexPage />} />

					{/* <Route path={"/claims"} element={<Navigate to={"/claims/duetoday"} replace={true} />} />
					<Route path={"/claims/:tab"} element={<ClaimsPage />} />
					<Route path={"/claim/new"} element={<NewClaim />} /> */}
				</Route>
				<Route path={"/login"} element={<LoginPage />} />
				<Route path={"/error"} element={<FatalErrorPage />} />

				<Route path={"/claims"} element={<Navigate to={"/claims/duetoday"} replace={true} />} />
				<Route path={"/claims/:tab"} element={<ClaimsPage />} />
				<Route path={"/claim/new"} element={<NewClaim />} />
				<Route path={"/claim/:id/detail"} element={<ClaimsDetail />} />
			</Routes>
		</BrowserRouter>
	);
}

export default Router;
