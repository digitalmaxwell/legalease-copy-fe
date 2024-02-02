import React, { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Flex, Container, Heading, FormControl, Input, Button } from "@chakra-ui/react";
import { RpcError } from "grpc-web";
import logo from "../../assets/images/logo.png";

// Utils
import { login } from "../../utils/api/auth";
import { LoginResponse } from "../../utils/api/protos/auth_pb";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";

interface LoginPageProps { };

const LoginPage: FunctionComponent<LoginPageProps> = (props: LoginPageProps): ReactElement => {
    // State
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Hooks
    const navigate = useNavigate();
    const { getUser, setUser } = useAuth();
    const user = getUser();
    const toast = useClaimsToast();

    /**
     * Handles updating username/password state variables
     * @param event Input Changed Event
     * @param delegate The React State Update function
     */
    const handleFieldUpdate = (event: React.ChangeEvent<HTMLInputElement>, delegate: React.Dispatch<React.SetStateAction<string>>): void => {
        delegate(event.target.value);
    };

    /**
     * Handles submitting the login form when the Enter key is pressed
     * @param event The Key Down Event
     */
    const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
        if (event.key.toLowerCase() === "enter") handleLogin();
    }

    /**
     * Handles the login process. Will catch errors and display error toast messages
     */
    const handleLogin = async (): Promise<void> => {
        setIsLoading(true);
        try {
            const response: LoginResponse | void = await login(username, password);

            if (response) {
                setUser(response);
            }
        } catch(err) {
            toast("Error", (err as RpcError).message, "error");
        } finally {
            setIsLoading(false);
        }
    }

    /**
     * Hook responsible for navigating away from the page when a User object is found
     * Will also reroute if manually navigated to, so this page is only available for
     * unauthenticated users
     */
    useEffect(() => {
        if (user) navigate("/");
    }, [user]);

    return (
        <Flex flexDirection={"column"} justifyContent="center" alignItems={"center"} m={7} w="100%">
            <img src={logo} alt={"logo"}/>
			<Container variant="formOutline" mt={6}>
				<Heading mb={"5"} textAlign="center" color="secondary">
					Sign In
				</Heading>
                <Flex flexDirection={"column"} alignItems="center">
                    <FormControl>
                        <Input variant="mainInput" type="text" id="username" placeholder="Username" value={username} disabled={isLoading} onKeyDown={(e) => handleInputKeyDown(e)} onChange={(e) => handleFieldUpdate(e, setUsername)} />
                    </FormControl>
                    <FormControl mt={5}>
                        <Input variant="mainInput" id="password" type="Password" placeholder="Password" value={password} disabled={isLoading} onKeyDown={(e) => handleInputKeyDown(e)} onChange={(e) => handleFieldUpdate(e, setPassword)} />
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
