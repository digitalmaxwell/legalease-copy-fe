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
import React, { ReactNode } from "react";

interface ConfirmationModalProps {
	isOpen: boolean;
	isCentered?: boolean;
	size?: ResponsiveValue<"sm" | "md" | "lg" | "xl" | "2xl" | "xs" | "3xl" | "4xl" | "5xl" | "6xl" | "full"> | undefined;
	title?: string;
	message?: string;
	messageContent?: ReactNode;
	cancelText?: string;
	continueText?: string;
	continueDisabled?: boolean;
	continueColorScheme?: string;
	onContinue: () => void;
	onCancel?: () => void;
}

/**
 * A reuseable confirmation modal that can display different messages and handle continue or cancel actions.
 *
 * @param isOpen a boolean of if the modal is open or not
 * @param isCentered a boolean of if the modal should be vertically centered or not
 * @param size the width size of the modal
 * @param title an optional title to display as the modal header
 * @param message an optional string of text to display as the prompt
 * @param messageContent an optional react node to display as the prompt
 * @param cancelText the text to display on the cancel button
 * @param continueText the text to display on the continue button
 * @param continueDisabled whether or not the continue button is disabled
 * @param continueColorScheme the color scheme of the continue button
 * @param onContinue a required callback function when the continue button is clicked
 * @param onCancel an optional callback function when the close button is clicked
 * @param setOpen a callback function to set the visibility of the modal
 */
export default function ConfirmationModal({
	isOpen,
	isCentered = true,
	size = "sm",
	title,
	message,
	messageContent,
	cancelText = "Cancel",
	continueText = "Yes",
	continueDisabled = false,
	continueColorScheme = "orange",
	onContinue,
	onCancel
}: ConfirmationModalProps) {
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
					{message && (
						<Box justifyContent="space-between" display="flex" pt={0} pb={3}>
							{message}
						</Box>
					)}
					{!!messageContent && messageContent}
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
