import { Navigate, Outlet } from "react-router-dom";

// Components
import { RouterPathMapping } from "./Router";

// Hooks
import { useAuth } from "./hooks/useAuth";
import useClaimsToast from "./hooks/useToast";

// Utils
import { UserRole } from "./utils/consts";

interface RestrictedRouteProps {
	redirect?: string;
	roles: UserRole[];
}

/**
 * A restricted route for only users of specific roles
 * @param props.redirect `string`: The route to redirect to if access id denied. Defaults to the access denied page.
 * @param props.roles `UserRole[]`: The roles allowed for this route
 */
export default function RestrictedRoute(props: RestrictedRouteProps) {
	const { redirect = RouterPathMapping.AccessDenied, roles } = props;
	const { getUser } = useAuth();
	const toast = useClaimsToast();
	const user = getUser();

	const userRoles = (user?.role?.split(",") as UserRole[]) ?? [];
	const hasRole = roles.some((role) => userRoles.includes(role ?? ""));

	// Display a warning toast message if access is denied
	if (!hasRole) {
		toast("Access Denied", "You do not have the correct permission to access this page", "warning");
	}

	// If user has the required role, render children. Otherwise redirect
	return hasRole ? <Outlet context={{ user }} /> : <Navigate to={redirect} />;
}
