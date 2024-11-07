import { styled, Box, Step, StepDescription, StepTitle, Link } from "@chakra-ui/react";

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

export const StepPage = styled(Box, {
	baseStyle: {
		maxWidth: 1100,
		minWidth: 700,
		width: "100%",
		flex: 1,
		background: "white",
		marginTop: 25,
		marginBottom: 25,
		marginLeft: "auto",
		marginRight: "auto",
		padding: 15,
		overflow: "hidden",
		borderRadius: "4px",
		boxShadow: "1px 2px 9px 1px gainsboro"
	}
});

export const DocLink = styled(Link, {
	baseStyle: {
		textDecoration: "underline",
		fontSize: "1rem",
		lineHeight: "17px",
		color: "#C05621"
	}
});
