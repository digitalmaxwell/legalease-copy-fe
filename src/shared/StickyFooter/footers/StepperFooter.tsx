import { Button, HStack } from "@chakra-ui/react";
import { FunctionComponent, ReactElement } from "react";

interface StepperFooterProps {
	hasPreviousStep: boolean;
	isPreviousDisabled?: boolean;
	hasNextStep?: boolean;
	isNextDisabled?: boolean;
	isSubmit?: boolean;
	isSubmitDisabled?: boolean;

	onPrevious?: () => void;
	onNext?: () => void;
	onSubmit?: () => void;
}

const StepperFooter: FunctionComponent<StepperFooterProps> = (props: StepperFooterProps): ReactElement => {
	const {
		hasPreviousStep,
		isPreviousDisabled = false,
		hasNextStep = true,
		isNextDisabled = false,
		isSubmit = false,
		isSubmitDisabled = false,
		onPrevious,
		onNext,
		onSubmit
	} = props;

	return (
		<HStack width="100%">
			{hasPreviousStep && (
				<HStack>
					<Button colorScheme="orange" onClick={() => onPrevious && onPrevious()} isDisabled={isPreviousDisabled}>
						Previous
					</Button>
				</HStack>
			)}
			{hasNextStep && (
				<HStack marginLeft="auto">
					<Button colorScheme="orange" onClick={() => onNext && onNext()} isDisabled={isNextDisabled}>
						Next
					</Button>
				</HStack>
			)}
			{isSubmit && (
				<HStack marginLeft="auto">
					<Button colorScheme="orange" onClick={() => onSubmit && onSubmit()} isDisabled={isSubmitDisabled}>
						Submit
					</Button>
				</HStack>
			)}
		</HStack>
	);
};

export default StepperFooter;
