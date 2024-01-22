import { FunctionComponent, ReactElement } from "react";
import LayoutWrapper from "../../shared/layout";

// interface IndexPageProps { }

const IndexPage: FunctionComponent<unknown> = (props: unknown): ReactElement => {
    return (
        <>
            <LayoutWrapper>
                <>Welcome to the index</>
            </LayoutWrapper>
        </>
    );
};

export default IndexPage;
