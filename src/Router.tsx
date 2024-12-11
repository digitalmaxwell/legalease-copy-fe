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

//providers
import { ClaimProvider } from "./context-providers/claims-provider";
import { ClaimDetailsProvider } from "./context-providers/claims-details-provider";

export enum RouterPathMapping {
	Root = "/",
	Index = "/index",
	Login = "/login",
	Error = "/error",
	ClaimsIndexDefault = "/claims",
	ClaimsTab = "/claims/:tab",
	ClaimsNew = "/claim/new",
	ClaimsNewResume = "/claim/new/:id",
	ClaimsDetail = "/claim/:id/detail"
}

function Router() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<PrivateRoute />}>
					<Route path={RouterPathMapping.Root} element={<Navigate to={"/index"} />} />
					<Route path={RouterPathMapping.Index} element={<IndexPage />} />

					{/* <Route path={"/claims"} element={<Navigate to={"/claims/duetoday"} replace={true} />} />
					<Route path={"/claims/:tab"} element={<ClaimsPage />} />
					<Route path={"/claim/new"} element={<NewClaim />} /> */}
				</Route>
				<Route path={RouterPathMapping.Login} element={<LoginPage />} />
				<Route path={RouterPathMapping.Error} element={<FatalErrorPage />} />

				<Route
					path={RouterPathMapping.ClaimsIndexDefault}
					element={<Navigate to={"/claims/duetoday"} replace={true} />}
				/>
				<Route path={RouterPathMapping.ClaimsTab} element={<ClaimsPage />} />
				<Route
					path={RouterPathMapping.ClaimsNew}
					element={
						<ClaimProvider>
							<NewClaim />
						</ClaimProvider>
					}
				/>
				<Route
					path={RouterPathMapping.ClaimsNewResume}
					element={
						<ClaimProvider>
							<NewClaim />
						</ClaimProvider>
					}
				/>
				<Route
					path={RouterPathMapping.ClaimsDetail}
					element={
						<ClaimDetailsProvider>
							<ClaimsDetail />
						</ClaimDetailsProvider>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default Router;
