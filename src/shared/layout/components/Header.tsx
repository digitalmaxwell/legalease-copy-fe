import { Box, Grid, GridItem, Heading, HStack, Image, Menu, MenuList } from "@chakra-ui/react";
import logo from "../../../assets/images/logo.png";
import { FunctionComponent, ReactElement } from "react";

interface HeaderProps { }

/**
 * Handles the header bar displayed at the top of the common layout
 */
const Header: FunctionComponent<HeaderProps> = (props: HeaderProps): ReactElement => {
	return (
		<Box my={"0"} borderColor="orange.400" borderBottomWidth="7px">
			<Grid gridTemplateColumns={"auto 1fr"} marginY={3} marginX={5} alignItems="center" minHeight="49px">
				<GridItem>
					<Image src={logo} width="200px" />
				</GridItem>
				<GridItem display={"flex"} justifyContent={"center"} alignItems={"center"} margin={"auto"} width={"100%"}>
					<Heading fontSize={"3xl"} textAlign={"center"} marginX={"auto"}>
						Claims Portal
					</Heading>
					<HStack>
						<Menu>
							<MenuList>
							</MenuList>
						</Menu>
					</HStack>
				</GridItem>
			</Grid>
		</Box>
	);
};

export default Header;
