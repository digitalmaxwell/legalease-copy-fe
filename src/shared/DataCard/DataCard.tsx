import { Box, Heading, HStack, IconButton } from "@chakra-ui/react";
import { CSSProperties, FunctionComponent, ReactElement } from "react";
import { FaEdit } from "react-icons/fa";
import { HiChevronDoubleRight } from "react-icons/hi";
import { Link } from "react-router-dom";

/**
 * @TODO: Cleanup the Lamp stink
 */

interface DataCardProps {
	header: string;
	/**
	 * Url to navigate to
	 */
	navigateToUrl?: string;
	/**
	 * Denotes whether the edit button is shown or not
	 */
	isEditable?: boolean;
	/**
	 * Denotes whether the control is currently in edit mode
	 */
	isEditMode: boolean;
	/**
	 * Should you need to customize the CSS of the Modal Body, they can be provided
	 * Any provided styles WILL override default styles
	 */
	modalBodyStyles?: CSSProperties;
	/**
	 * The JSX children to display underneath this element
	 * The children passed to this component must be a function that returns valid JSX
	 * Reference: https://stackoverflow.com/a/32371612
	 */
	children?: (isEditModeTest: boolean) => ReactElement | Array<ReactElement | null> | null;

	/**
	 * Delegate used to toggle the parent component's edit mode
	 * @param isEnabled Whether edit mode is enabled or not
	 */
	editHandler: (isEnabled: boolean) => void;
	/**
	 * Delegate called when the user confirms their edits
	 */
	onEditConfirm: () => void;
	/**
	 * Delegate called when the user closes the modal
	 */
	onEditClose?: () => void;
	/**
	 * Denotes whether the form is valid or not, controls disabling the Submit button
	 */
	isFormValid: () => boolean;

	/**
	 * Denotes whether the form is valid or not, controls disabling the Submit button
	 */
	isFullWidth?: boolean;
}

/**
 * Wrapper component to show a collection of DetailField and DetailRow components
 * To edit fields contained within a group
 */
const DataCard: FunctionComponent<DataCardProps> = (props: DataCardProps): ReactElement => {
	const {
		header,
		navigateToUrl,
		isEditable,
		isEditMode,
		modalBodyStyles,
		children,
		editHandler,
		onEditConfirm,
		onEditClose,
		isFormValid
	} = props;

	/**
	 * Notifies the parent component that the edit button has been clicked
	 */
	const handleEditClick = (): void => editHandler(true);

	/**
	 * Function to perform certain actions when the modal is closed
	 * If [onEditClose] has been defined, will be called last
	 */
	const onModalClose = (): void => {
		editHandler(false);

		// Call the parent's delegate
		if (onEditClose && typeof onEditClose === "function") onEditClose();
	};

	/**
	 * Simple helper function to create a DOM key
	 * @returns string in form of -datacard-${header}
	 */
	const createKey = (): string => `-datacard-${header.toLowerCase().replaceAll(" ", "-")}`;

	return (
		<>
			<Box
				borderRadius="5px"
				border="2px solid gray.500"
				my="10px"
				key={createKey()}
				style={{ width: props.isFullWidth ? "100%" : "auto" }}>
				<Box backgroundColor="gray.500" border="1px solid gray.500">
					<HStack justifyContent="space-between" minHeight="36px">
						<HStack>
							<Heading as="h1" fontSize="16px" fontWeight="500" color="white" mx="5">
								{header}
							</Heading>
						</HStack>
						{navigateToUrl && (
							<HStack>
								<IconButton
									as={Link}
									m="1"
									fontSize="21px"
									colorScheme="whiteAlpha"
									minWidth="28px"
									height="28px"
									aria-label="Edit"
									icon={<HiChevronDoubleRight />}
									to={navigateToUrl}
									// eslint-disable-next-line no-restricted-globals
									state={{ from: location.pathname + location.search }}
									background="inherit"
									_hover={{ bg: "gray.400" }}
									_focus={{ bg: "gray.400" }}
								/>
							</HStack>
						)}
						{isEditable && (
							<HStack>
								<IconButton
									m="1"
									colorScheme="whiteAlpha"
									minWidth="28px"
									height="28px"
									aria-label="Edit"
									icon={<FaEdit />}
									onClick={() => handleEditClick()}
									background="inherit"
									_hover={{ bg: "gray.400" }}
									_focus={{ bg: "gray.400" }}
								/>
							</HStack>
						)}
					</HStack>
				</Box>
				<Box mx={5} my={3}>
					{children && children(false)}
				</Box>
			</Box>
		</>
	);
};

export default DataCard;
