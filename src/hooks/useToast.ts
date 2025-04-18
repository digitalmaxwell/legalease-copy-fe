import { useToast } from "@chakra-ui/react";

/**
 * A simple Claims hook wrapper for Chakra's useToast hook for brevity and standardization
 */
export const useClaimsToast = () => {
	const chakraToast = useToast();
	/**
	 * Internal function to call Chakra's useToast hook, similar parameters are required
	 * @param title The title of the problem
	 * @param description A string describing the problem
	 * @param status typeof: "info" | "warning" | "success" | "error" | "loading" | undefined
	 * @param duration Milliseconds to show the toast
	 * @param onCloseComplete A function to call when the toast is closed
	 */
	const toast = (
		title: string | undefined,
		description: string | undefined,
		status: "error" | "loading" | "success" | "info" | "warning" | undefined,
		duration?: number,
		onCloseComplete?: () => void
	) => {
		chakraToast({
			title: title,
			description: description,
			status: status,
			duration: duration ?? 9000,
			isClosable: true,
			position: "top",
			onCloseComplete: onCloseComplete
		});
	};

	return toast;
};

export default useClaimsToast;
