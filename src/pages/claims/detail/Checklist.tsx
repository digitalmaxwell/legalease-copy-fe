import { Checkbox, Flex, ListItem, OrderedList } from "@chakra-ui/react";
import { Step, Steps } from "chakra-ui-steps";
import { useEffect, useMemo, useRef, useState } from "react";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Protos
import { ChecklistType } from "../../../utils/api/protos/messages/claims.message_pb";

// Utils
import { ChecklistItem } from "../../../utils/types";

/** Initial steps to later inject values from the server */
type ChecklistStepType = { label: string; items: { type: ChecklistType; label: string }[] };
const checklistSteps: ChecklistStepType[] = [
	{
		label: "Eligibility",
		items: [
			{
				type: ChecklistType.ELIGIBILITY_ACTIVE,
				label: "Verify Coverage was active before the services were received."
			},
			{ type: ChecklistType.ELIGIBILITY_SINGLE_OR_FAMILY, label: "Verify Single or Family Coverage applies." },
			{
				type: ChecklistType.ELIGIBILITY_ELIGIBLE,
				label: "Verify the person receiving the services is an eligible for coverages."
			},
			{ type: ChecklistType.ELIGIBILITY_DEPENDENT, label: "Verify Eligibility of Dependent Children." },
			{ type: ChecklistType.ELIGIBILITY_PREMIUMS, label: "Verify we have the needed premium/s." },
			{
				type: ChecklistType.ELIGIBILITY_PREVIOUS_PAYMENT,
				label: "Verify Previous Payment on Similar Claims for this member."
			}
		]
	},
	{
		label: "Invoices",
		items: [
			{ type: ChecklistType.INVOICES_REQUIREMENTS, label: "Meets substantive requirements." },
			{ type: ChecklistType.INVOICES_ELIGIBLE_DATES, label: "Review Dates for Eligibility." },
			{
				type: ChecklistType.INVOICES_HOURS_BILLED,
				label: "Double check hours billed (drafted documents) are accurate and meet claim coverage."
			},
			{
				type: ChecklistType.INVOICES_NON_ALLOWABLE_CHARGES,
				label: "Check non-allowable charges (Initial Consultation, Atty/Paralegal Fees over $70/$50 hr., Mileage etc.)"
			},
			{ type: ChecklistType.INVOICES_PLAN_MAXIMUM, label: "Compare against any plan maximum." }
		]
	},
	{
		label: "Supporting Documents",
		items: [
			{
				type: ChecklistType.DOCS_SERVICES_FOR_ELIGIBLE,
				label: "Ensure that services were performed for Eligible Member/Family Member."
			},
			{
				type: ChecklistType.DOCS_BEST_EVIDENCE_BACKUP,
				label: "Ensure that backup meets “Best Evidence” standard and supports the invoiced services."
			},
			{
				type: ChecklistType.DOCS_INVOICE_DATE_CHECK,
				label: "Check for any dates that do not match up with Invoiced Services and may affect eligibility."
			}
		]
	}
];

export default function Checklist() {
	const { claim, handleUpsertChecklistItem } = useClaimDetails();
	const [checklistIndex, setChecklistIndex] = useState<number | undefined>();
	const latestUpdateTime = useRef<number | undefined>();
	const latestUpdateTimeCompleted = useRef<number | undefined>();

	/** Local list of checklist values to be synced with the server */
	const [localChecklist, setLocalChecklist] = useState<{ [type: string]: ChecklistItem }>({});

	/** When the claim from the server changes, update the local checklist */
	useEffect(() => {
		if (latestUpdateTime.current === latestUpdateTimeCompleted.current) {
			const claimChecklistItems: { [type: string]: ChecklistItem } = {};
			claim?.checklistItems?.forEach((item) => (claimChecklistItems[item.type] = item));

			setLocalChecklist(claimChecklistItems);
		}

		if (claim?.checklistItems?.length === 0) {
			// If checklist is empty, set to the first step
			setChecklistIndex(0);
		}
	}, [claim]);

	/** When the claim from the server changes, update the local checklist */
	const stepsCompletion = useMemo(() => {
		// Calculate steps completion
		const localStepsCompletion = checklistSteps.map((step, index) => {
			return step.items.every((item) => localChecklist[item.type]?.value);
		});

		// If the first load of the checklist, set index of first invalid step
		if (checklistIndex === undefined && localChecklist && Object.keys(localChecklist).length) {
			let firstInvalidStep: number | undefined = undefined;
			localStepsCompletion.forEach((stepComplete, index) => {
				if (firstInvalidStep === undefined && !stepComplete) {
					firstInvalidStep = index;
				}
			});
			// If all steps are valid, just show last step
			if (firstInvalidStep === undefined) {
				firstInvalidStep = localStepsCompletion.length - 1;
			}

			setChecklistIndex(firstInvalidStep);
		}
		return localStepsCompletion;
	}, [localChecklist]);

	const handleUpsertChecklist = async (id: number | undefined, type: ChecklistType, label: string, value: boolean) => {
		// Immediately update local value
		setLocalChecklist({ ...localChecklist, [type]: { id, claimId: claim?.claimId, type, label, value } });
		// Update async with the server
		const currentTime = Date.now().valueOf();
		latestUpdateTime.current = currentTime;
		await handleUpsertChecklistItem(id, label, type, value);
		latestUpdateTimeCompleted.current = currentTime;
	};

	return (
		<>
			<Flex>
				<Steps
					activeStep={checklistIndex ?? 0}
					colorScheme="orange"
					onClickStep={setChecklistIndex}
					sx={{
						"& .cui-steps__horizontal-step-container span": {
							opacity: "1",
							color: "gray.800"
						},
						"& .cui-steps__horizontal-step-container [aria-current=step] span": {
							opacity: "1",
							color: "orange.600"
						}
					}}>
					{checklistSteps.map((step, index) => (
						<Step
							opacity={index === checklistIndex ? 1 : 0.8}
							key={index}
							label={step.label}
							isCompletedStep={stepsCompletion[index]}></Step>
					))}
				</Steps>
			</Flex>
			<OrderedList style={{ columnCount: 2 }} mt="3" mb="3" pl="3" textAlign="left" lineHeight="1.4rem">
				{checklistIndex != null &&
					checklistSteps[checklistIndex].items.map((item) => (
						<ListItem key={item.type} mr="5" ml="4">
							<Checkbox
								left="-39px"
								top="4px"
								w="0px"
								isChecked={localChecklist[item.type]?.value ?? false}
								colorScheme="orange"
								onChange={() => {
									handleUpsertChecklist(
										localChecklist[item.type]?.id,
										item.type,
										item.label,
										localChecklist[item.type] ? !localChecklist[item.type].value : true
									);
								}}></Checkbox>
							{item.label}
						</ListItem>
					))}
			</OrderedList>
		</>
	);
}
