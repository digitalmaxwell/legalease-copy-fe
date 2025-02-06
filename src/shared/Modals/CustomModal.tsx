import {
	Box,
	Button,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	ResponsiveValue
} from "@chakra-ui/react";
import { ReactElement, ReactNode } from "react";

interface CustomModalProps {
	isOpen: boolean;
	isCentered?: boolean;
	size?: ResponsiveValue<"sm" | "md" | "lg" | "xl" | "2xl" | "xs" | "3xl" | "4xl" | "5xl" | "6xl" | "full"> | undefined;
	title?: string;
	content: ReactElement;
	cancelText?: string;
	continueText?: string;
	continueDisabled?: boolean;
	continueColorScheme?: string;
	onContinue: () => void;
	onCancel?: () => void;
}

export default function CustomModal({
	isOpen,
	isCentered = true,
	size = "sm",
	title,
	content,
	cancelText = "Cancel",
	continueText = "Yes",
	continueDisabled = false,
	continueColorScheme = "orange",
	onContinue,
	onCancel
}: CustomModalProps) {
	const onClose = () => {
		if (typeof onCancel == "function") {
			onCancel();
		}
	};

	return isOpen ? (
		<Modal isOpen={isOpen} isCentered={isCentered} onClose={onClose} size={size}>
			<ModalOverlay />
			<ModalContent fontWeight={"normal"}>
				{title && (
					<>
						<ModalHeader paddingY="2">{title}</ModalHeader>
						{typeof onCancel == "function" && <ModalCloseButton />}
					</>
				)}
				<ModalBody
					maxHeight="60vh"
					overflow="auto"
					borderTop={title ? "1px solid" : "none"}
					borderTopColor={title ? "white" : "transparent"}
					borderBottom="1px solid"
					borderBottomColor="white"
					py="20px">
					{content}
				</ModalBody>
				<ModalFooter>
					{typeof onCancel == "function" && (
						<Button variant="ghost" mr="5" onClick={onClose}>
							{cancelText}
						</Button>
					)}
					<Button
						colorScheme={continueColorScheme}
						type="submit"
						isDisabled={continueDisabled}
						autoFocus={true}
						onClick={() => onContinue()}>
						{continueText}
					</Button>
				</ModalFooter>
			</ModalContent>
		</Modal>
	) : (
		<></>
	);
}
