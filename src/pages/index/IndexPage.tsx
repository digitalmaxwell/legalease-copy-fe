import { FunctionComponent, ReactElement, useContext } from "react";
import LayoutWrapper from "../../shared/layout";
import { useAuth } from "../../hooks/useAuth";
import { Button } from "@chakra-ui/react";

// interface IndexPageProps { }

const IndexPage: FunctionComponent<unknown> = (props: unknown): ReactElement => {
    const { getUser, removeCookies } = useAuth();
    const user = getUser();
    return (
        <>
            <LayoutWrapper><>
                <>Welcome to the index, {user?.name}!</>
                <Button onClick={() => { removeCookies(); }}>Remove me</Button></>
            </LayoutWrapper>
        </>
    );
};

export default IndexPage;
