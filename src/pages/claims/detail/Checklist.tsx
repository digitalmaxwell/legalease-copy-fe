import {
	Box,
	Button,
	ListItem,
	OrderedList,
	StepIcon,
	StepIndicator,
	StepNumber,
	StepStatus,
	Stepper
} from "@chakra-ui/react";
import { useMemo, useState } from "react";

// Components
import { SpecialStep, StepInfoTitle, StepInfoWrapper } from "../NewClaim.styles";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Utils
import { ChecklistStatus } from "../../../utils/consts";

// List all checklist statuses in order
const checklistStatuses = [
	ChecklistStatus.Eligibility,
	ChecklistStatus.Invoice,
	ChecklistStatus.SupportingDocuments,
	ChecklistStatus.Confirmed
];

const checklistSteps = [
	{
		label: "Eligibility",
		items: [
			"Verify Coverage was active before the services were received.",
			"Verify Single or Family Coverage applies.",
			"Verify the person receiving the services is an eligible for coverages.",
			"Verify Eligibility of Dependent Children.",
			"Verify we have the needed premium/s.",
			"Verify Previous Payment on Similar Claims for this member."
		]
	},
	{
		label: "Invoices",
		items: [
			"Meets substantive requirements.",
			"Review Dates for Eligibility.",
			"Double check hours billed (drafted documents) are accurate and meet claim coverage.",
			"Check non-allowable charges (Initial Consultation, Atty/Paralegal Fees over $70/$50 hr., Mileage etc.)",
			"Compare against any plan maximum."
		]
	},
	{
		label: "Supporting Documents",
		items: [
			"Ensure that services were performed for Eligible Member/Family Member.",
			"Ensure that backup meets “Best Evidence” standard and supports the invoiced services.",
			"Check for any dates that do not match up with Invoiced Services and may affect eligibility."
		]
	}
];

export default function Checklist() {
	const { claim, handleUpdateChecklistStatus, handleFetchActivities } = useClaimDetails();
	const [isConfirmLoading, setIsConfirmLoading] = useState(false);
	const [isBackLoading, setIsBackLoading] = useState(false);

	const checklistIndex = useMemo(() => {
		return claim?.checklistStatus ? checklistStatuses.indexOf(claim?.checklistStatus) : 0;
	}, [claim]);

	const handleConfirm = () => {
		if (checklistIndex < checklistStatuses.length - 1) {
			setIsConfirmLoading(true);
			handleUpdateChecklistStatus(checklistStatuses[checklistIndex + 1]).finally(() => {
				setIsConfirmLoading(false);
				handleFetchActivities();
			});
		}
	};

	const handleBack = () => {
		if (checklistIndex > 0) {
			setIsBackLoading(true);
			handleUpdateChecklistStatus(checklistStatuses[checklistIndex - 1]).finally(() => {
				setIsBackLoading(false);
				handleFetchActivities();
			});
		}
	};

	return (
		<>
			<Stepper index={checklistIndex} colorScheme="orange" gap="2" m="3px" flexWrap="wrap" justifyContent="flex-start">
				{checklistSteps.map((step, index) => (
					<SpecialStep key={index} aria-label={step.label} className="step" flex="0" minW="unset" mr="5">
						<StepIndicator>
							<StepStatus complete={<StepIcon />} incomplete={<StepNumber />} active={<StepNumber />} />
						</StepIndicator>
						<StepInfoWrapper mt="4px">
							<StepInfoTitle>{step.label}</StepInfoTitle>
						</StepInfoWrapper>
					</SpecialStep>
				))}
				<Box flex="1" />
				{claim?.checklistStatus !== ChecklistStatus.Eligibility && (
					<Button
						width="80px"
						size="sm"
						colorScheme="blackAlpha"
						backgroundColor="gray.500"
						onClick={handleBack}
						isLoading={isBackLoading}>
						Back
					</Button>
				)}
				{claim?.checklistStatus !== ChecklistStatus.Confirmed && (
					<Button
						width="80px"
						size="sm"
						ml="2"
						colorScheme="orange"
						onClick={handleConfirm}
						isLoading={isConfirmLoading}>
						Confirm
					</Button>
				)}
			</Stepper>
			<OrderedList style={{ columnCount: 2 }} mt="3" mb="3" pl="3" textAlign="left" lineHeight="1.4rem">
				{/* On final status (index 3), still show Supporting Documents (index 2) */}
				{checklistIndex != null &&
					checklistSteps[Math.min(checklistIndex, 2)].items.map((item) => <ListItem mr="5">{item}</ListItem>)}
			</OrderedList>
		</>
	);
}
