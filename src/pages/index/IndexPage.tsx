import { FunctionComponent, ReactElement } from "react";
import LayoutWrapper from "../../shared/layout";
import { useAuth } from "../../hooks/useAuth";
import { Box } from "@chakra-ui/react";

interface IndexPageProps {}

const IndexPage: FunctionComponent<IndexPageProps> = (props: IndexPageProps): ReactElement => {
	const { getUser } = useAuth();
	const user = getUser();

	return (
		<>
			<LayoutWrapper>
				<Box data-testid="index-wrapper">
					<>Welcome to the index, {user?.name}!</>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default IndexPage;
