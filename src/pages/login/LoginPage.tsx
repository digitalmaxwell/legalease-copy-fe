import React, { FunctionComponent, ReactElement, useContext, useEffect, useState } from "react";
import { Flex, Container, Heading, FormControl, Input, Button } from "@chakra-ui/react";
import logo from "../../assets/images/logo.png";
import { login } from "../../utils/api/auth";
import { useAuth } from "../../hooks/useAuth";
import { LoginResponse } from "../../utils/api/protos/auth_pb";
import { useNavigate } from "react-router-dom";

interface LoginPageProps { };

const LoginPage: FunctionComponent<LoginPageProps> = (props: LoginPageProps): ReactElement => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const navigate = useNavigate();
    const { getUser, setUser } = useAuth();
    const user = getUser();

    const handleFieldUpdate = (event: React.ChangeEvent<HTMLInputElement>, delegate: React.Dispatch<React.SetStateAction<string>>): void => {
        delegate(event.target.value);
    };

    const handleLogin = async (): Promise<void> => {
        setIsLoading(true);

        const response: LoginResponse | void = await login(username, password);
        console.log(response);

        if (response) {
            setUser(response);
            // navigate("/");
        }

        setIsLoading(false);
    }

    useEffect(() => {
        console.log(user);
        if (user) navigate("/");
    }, [user]);

    return (
        <Flex flexDirection={"column"} justifyContent="center" alignItems={"center"} m={7} w="100%">
			{/* <Image src={logo} m={4} /> */}
            <img src={logo} alt={"logo"}/>

			<Container variant="formOutline" mt={6}>
				<Heading mb={"5"} textAlign="center" color="secondary">
					Sign In
				</Heading>
                <Flex flexDirection={"column"} alignItems="center">
                    <FormControl>
                        <Input variant="mainInput" type="text" id="username" placeholder="Username" value={username} disabled={isLoading} onChange={(e) => handleFieldUpdate(e, setUsername)} />
                    </FormControl>
                    <FormControl mt={5}>
                        <Input variant="mainInput" id="password" type="Password" placeholder="Password" value={password} disabled={isLoading} onChange={(e) => handleFieldUpdate(e, setPassword)} />
                    </FormControl>
                    <Button type="submit" variant="mainOrange" mt={5} isLoading={isLoading} onClick={() => handleLogin()}>
                        Login
                    </Button>
                </Flex>
			</Container>
		</Flex>
    );
};

export default LoginPage;
