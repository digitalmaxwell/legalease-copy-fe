import { Box } from "@chakra-ui/react";
import { FunctionComponent, ReactElement } from "react";

// Components
import LayoutWrapper from "../../shared/layout";
import { Page } from "../../shared/layout/index.styles";
import PaymentExportsTable from "./PaymentExportsTable";

interface PaymentsPageProps {}

/**
 * Handles the Payments export listing page
 * @param props typeof: PaymentsPageProps
 * @returns ReactElement
 */
const PaymentsPage: FunctionComponent<PaymentsPageProps> = (props: PaymentsPageProps): ReactElement => {
	return (
		<>
			<LayoutWrapper>
				<Box>
					<Box mx={8}>
						<Page minH="500px">
							<PaymentExportsTable />
						</Page>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default PaymentsPage;
