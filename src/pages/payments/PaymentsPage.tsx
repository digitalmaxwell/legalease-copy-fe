import { Box, Button } from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useState } from "react";

// Components
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../shared/layout";
import { Page } from "../../shared/layout/index.styles";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";

// Utils
import { UserRole } from "../../utils/consts";

interface PaymentsPageProps {}

/**
 * Handles the Payments export listing page
 * @param props typeof: PaymentsPageProps
 * @returns ReactElement
 */
const PaymentsPage: FunctionComponent<PaymentsPageProps> = (props: PaymentsPageProps): ReactElement => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const { getUser } = useAuth();
	const user = getUser();
	const toast = useClaimsToast();

	const addNewExport = () => {
		if (
			[UserRole.ClaimsAnalyst, UserRole.ClaimsManager, UserRole.ClaimsAdministrator].includes(
				(user?.role as UserRole) ?? ""
			)
		) {
			// @TODO: implement
		} else {
			toast("Access Denied", "You do not have the correct permission to create a payments export", "warning");
		}
	};

	return (
		<>
			{isLoading && <LoadingSpinner />}
			<LayoutWrapper>
				<Box>
					<Box mx={8}>
						<Page minH="500px">
							<Button marginRight={4} size="sm" onClick={addNewExport} colorScheme="orange" padding={2}>
								New Payments Export
							</Button>
						</Page>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default PaymentsPage;
