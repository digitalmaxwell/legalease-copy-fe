import { FunctionComponent, ReactElement } from "react";
import LayoutWrapper from "../../shared/layout";
import { useAuth } from "../../hooks/useAuth";
import { Box, Button } from "@chakra-ui/react";

interface IndexPageProps {}

const IndexPage: FunctionComponent<IndexPageProps> = (props: IndexPageProps): ReactElement => {
	const { getUser, removeCookies } = useAuth();
	const user = getUser();

	return (
		<>
			<LayoutWrapper>
				<Box data-testid="index-wrapper">
					<>Welcome to the index, {user?.name}!</>
					<Button
						onClick={() => {
							removeCookies();
						}}>
						Remove me
					</Button>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default IndexPage;
