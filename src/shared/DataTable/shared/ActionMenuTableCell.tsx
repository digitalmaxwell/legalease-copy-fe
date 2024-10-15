import { IconButton, Menu, MenuButton, MenuItem, MenuList } from "@chakra-ui/react";
import { FunctionComponent, ReactElement } from "react";
import { FaEllipsisV } from "react-icons/fa";

interface ActionMenuTableCellProps {
	contents: ReactElement;
}

const ActionMenuTableCell: FunctionComponent<ActionMenuTableCellProps> = (
	props: ActionMenuTableCellProps
): ReactElement => {
	const { contents } = props;
	return (
		<Menu>
			<MenuButton
				as={IconButton}
				icon={<FaEllipsisV size={15} />}
				backgroundColor={"transparent"}
				maxWidth="20px"
				maxHeight="20px"
			/>
			{contents}
		</Menu>
	);
};

export default ActionMenuTableCell;
