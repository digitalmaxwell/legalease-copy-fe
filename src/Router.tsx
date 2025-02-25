import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

// Privacy Protector
import PrivateRoute from "./PrivateRoute";
// import RestrictedRoute from "./RestrictedRoute";

// Pages
import PaymentsPage from "./pages/payments/PaymentsPage";
import ClaimsPage from "./pages/claims/ClaimsPage";
import NewClaim from "./pages/claims/NewClaim";
import ClaimsDetail from "./pages/claims/detail/Detail";
import FatalErrorPage from "./pages/error/FatalErrorPage";
import IndexPage from "./pages/index/IndexPage";
import LoginPage from "./pages/login/LoginPage";

// Providers
import { ClaimDetailsProvider } from "./context-providers/claims-details-provider";
import { ClaimProvider } from "./context-providers/claims-provider";

// Utils
// import { UserRole } from "./utils/consts";
import AttorneyClaimsDetail from "./pages/claims/attorney/detail/Detail";
import RestrictedRoute from "./RestrictedRoute";
import { UserRole } from "./utils/consts";

export enum RouterPathMapping {
	Root = "/",
	Index = "/index",
	Login = "/login",
	Error = "/error",
	ClaimsIndexDefault = "/claims",
	ClaimsTab = "/claims/:tab",
	ClaimsNew = "/claim/new",
	ClaimsNewResume = "/claim/new/:id",
	ClaimsDetail = "/claim/:id/detail",
	Payments = "/payments",
	AccessDenied = "/access-denied",

	// Attorney Routes
	Attorney_ClaimsDetail = "/attorney/claim/:id/detail"
}

function Router() {
	return (
		<BrowserRouter>
			<Routes>
				<Route element={<PrivateRoute />}>
					<Route path={RouterPathMapping.Root} element={<Navigate to={"/index"} />} />
					<Route path={RouterPathMapping.Index} element={<IndexPage />} />

					{/* Primary Claims Routes */}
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
					{/* Payments Routes */}
					<Route path={RouterPathMapping.Payments} element={<PaymentsPage />} />
					{/* <Route
						element={
							<RestrictedRoute roles={[UserRole.ClaimsAnalyst, UserRole.ClaimsManager, UserRole.ClaimsAdministrator]} />
						}>
						<Route path={RouterPathMapping.Payments} element={<PaymentsPage />} />
					</Route> */}

					{/* Attorney Routes */}
					<Route element={<RestrictedRoute roles={[UserRole.Provider]} />}>
						<Route
							path={RouterPathMapping.Attorney_ClaimsDetail}
							element={
								<ClaimDetailsProvider>
									<AttorneyClaimsDetail />
								</ClaimDetailsProvider>
							}
						/>
					</Route>
				</Route>
				<Route path={RouterPathMapping.Login} element={<LoginPage />} />
				<Route path={RouterPathMapping.Error} element={<FatalErrorPage />} />
			</Routes>
		</BrowserRouter>
	);
}

export default Router;
