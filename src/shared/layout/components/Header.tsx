import {
	Box,
	Grid,
	GridItem,
	Heading,
	HStack,
	IconButton,
	Image,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Text
} from "@chakra-ui/react";
import logo from "../../../assets/images/logo.png";
import { FunctionComponent, ReactElement } from "react";
import { MdAccountCircle } from "react-icons/md";
import { useAuth } from "../../../hooks/useAuth";
import { ClaimsCookies, RefreshToken, User } from "../../../utils/types";
import { logout } from "../../../utils/api/auth";
import { RevokeTokenResponse } from "../../../utils/api/protos/messages/auth.message_pb";
import useClaimsToast from "../../../hooks/useToast";
import { useNavigate } from "react-router-dom";

interface HeaderProps {}

/**
 * Handles the header bar displayed at the top of the common layout
 */
const Header: FunctionComponent<HeaderProps> = (props: HeaderProps): ReactElement => {
	const { getUser, getCookies, removeCookies } = useAuth();
	const toast = useClaimsToast();
	const navigate = useNavigate();
	const user: User | undefined = getUser();

	const handleLogout = async (): Promise<void> => {
		const foundCookies: ClaimsCookies | undefined = getCookies();
		const currentUser: User | undefined = foundCookies?.user;
		const currentRefreshToken: RefreshToken | undefined = foundCookies?.refreshToken;
		if (currentUser && currentRefreshToken) {
			const userId: number = currentUser.id;
			logout(userId, currentRefreshToken.token)
				.then((response: RevokeTokenResponse) => {
					removeCookies();
					navigate("/login");
				})
				.catch((err) => {
					console.error(err);
					toast("Error", "There was a problem clearing user data", "error");
				});
		}
	};
	return (
		<Box my={"0"} borderColor="orange.400" borderBottomWidth="7px">
			<Grid marginY={3} marginX={5} alignItems="center" minHeight="49px">
				<GridItem
					display={"flex"}
					justifyContent={"space-between"}
					alignItems={"center"}
					margin={"auto"}
					width={"100%"}>
					<HStack width="200px">
						<Image src={logo} width="200px" />
					</HStack>
					<HStack width="200px">
						<Heading fontSize={"3xl"} textAlign={"center"} marginX={"auto"}>
							Claims Portal
						</Heading>
					</HStack>
					<HStack width="200px">
						<Menu>
							<MenuButton
								as={IconButton}
								aria-label="View profile"
								variant={"ghost"}
								icon={<MdAccountCircle color="gray.700" />}
								color="gray.700"
								fontSize={"30px"}
								marginLeft={"auto"}
							/>
							<MenuList>
								<MenuItem isDisabled={true}>
									<Box>
										<Text>{user?.name}</Text>
										<Text fontSize="sm">{user?.role}</Text>
									</Box>
								</MenuItem>
								<MenuItem onClick={() => handleLogout()}>Log out</MenuItem>
							</MenuList>
						</Menu>
					</HStack>
				</GridItem>
			</Grid>
		</Box>
	);
};

export default Header;
