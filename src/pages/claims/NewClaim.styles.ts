import { styled, Box, Step, StepDescription, StepTitle } from "@chakra-ui/react";

export const SpecialStep = styled(Step, {
	baseStyle: {
		minWidth: 0
	}
});

export const StepInfoWrapper = styled(Box, {
	baseStyle: {
		minWidth: 0
	}
});

export const StepInfoTitle = styled(StepTitle, {
	baseStyle: {
		overflow: "hidden",
		whiteSpace: "nowrap",
		textOverflow: "ellipsis"
	}
});

export const StepInfoDescription = styled(StepDescription, {
	baseStyle: {
		overflow: "hidden",
		whiteSpace: "nowrap",
		textOverflow: "ellipsis"
	}
});
