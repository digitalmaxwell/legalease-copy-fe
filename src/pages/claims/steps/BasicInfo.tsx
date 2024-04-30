import React, { FunctionComponent, ReactElement, useState } from "react";
import { HStack } from "@chakra-ui/react";
import dayjs from "dayjs";
import { cloneDeep, isEmpty, set } from "lodash";

// Components
import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField, { TextChangeEvent } from "../../../shared/DetailElement/DetailField";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

// Utils
import { Claim, SelectOption } from "../../../utils/types";
import { emptyFunc } from "../../../utils/consts";
import { adjustDatePickerOffset } from "../../../utils/helpers";

interface BasicInfoProps {
	/**
	 * Object containing the current Claim object
	 * Should be cloned from parent to avoid reference overwriting
	 */
	claimsData: Claim;

	/**
	 * Helper delegate from parent to update the Claim on step completion
	 * @param updatedClaim Current state of Claim working copy
	 * @returns void
	 */
	handleClaimUpdate: (updatedClaim: Claim) => void;
}

/**
 * Object to hold footer styles so we don't copy/paste the same thing 400 times
 */
const footerStyles: React.CSSProperties = {
	width: "-webkit-fill-available",
	display: "flex",
	flexDirection: "row",
	justifyContent: "flex-start"
};

/**
 * !!!DUMMY DATA REMOVE WHEN REAL DATA IS AVAILABLE!!!
 */
const dummyAttyData: SelectOption = {
	"": "",
	"1": "Attorney 1",
	"2": "Attorney 2"
};

/**
 * !!!DUMMY DATA REMOVE WHEN REAL DATA IS AVAILABLE!!!
 */
const dummyMemberData: SelectOption = {
	"": "",
	"1": "Member 1",
	"2": "Member 2"
};

/**
 * NewClaim child component to display the "Basic Information" step of new Claim creation
 * @param props typeof: BasicInfoProps
 * @returns ReactElement
 */
const BasicInfo: FunctionComponent<BasicInfoProps> = (props: BasicInfoProps): ReactElement => {
	// Props
	const { claimsData, handleClaimUpdate } = props;

	// State
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);

	/**
	 * Handles functionality when the user clicks the "Next" button
	 */
	const handleNextClick = (): void => {
		handleClaimUpdate(workingCopy);
	};

	/**
	 * Determines whether the Next button is disabled
	 * IE - whether the form is valid or not
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		return (
			!workingCopy.attyId ||
			!workingCopy.memberId ||
			isEmpty(workingCopy.finalDateOfService.toString()) ||
			isEmpty(workingCopy.dateOfInitialConsultation.toString())
		);
	};

	/**
	 * Handles functionality when a date field is updated in the UI
	 * @param event typeof: TextChangeEvent
	 * @param propertyName Which property of the Claim object this pertains to
	 */
	const handleDateChange = (event: TextChangeEvent, propertyName: string): void => {
		// Clone the object since it's immutable
		let workingCopyClone: Claim = cloneDeep(workingCopy);
		// Set the property with appropriate value
		workingCopyClone = set(workingCopyClone, propertyName, adjustDatePickerOffset(event.target.value));
		// Update state object with new values
		setWorkingCopy(workingCopyClone);
	};

	/**
	 * Handles functionality when a select field is updated in the UI
	 * @param event typeof: TextChangeEvent
	 * @param propertyName Which property of the Claim object this pertains to
	 */
	const handleSelectChange = (event: TextChangeEvent, propertyName: string): void => {
		// Clone object
		let workingCopyClone: Claim = cloneDeep(workingCopy);
		// Set the property with appropriate value
		workingCopyClone = set(workingCopyClone, propertyName, Number.parseInt(event.target.value));
		// Update state object with new values
		setWorkingCopy(workingCopyClone);
	};

	return (
		<>
			<DataCard
				editHandler={(isEnabled: boolean) => {}}
				header="Basic Information"
				isEditMode={true}
				isFormValid={() => true}
				onEditConfirm={() => emptyFunc()}
				isEditable={false}>
				{(areContentsEditable: boolean) => (
					<>
						<DetailRow label="Attorney">
							<DetailField
								value={workingCopy.attyId ?? ""}
								displayValue={workingCopy.attyId ?? ""}
								values={dummyAttyData}
								isEdit={true}
								type="select"
								onTextChange={(selectValue) => handleSelectChange(selectValue, "attyId")}
							/>
						</DetailRow>
						<DetailRow label="Member">
							<DetailField
								value={workingCopy.memberId ?? ""}
								displayValue={workingCopy.memberId ?? ""}
								values={dummyMemberData}
								isEdit={true}
								type="select"
								onTextChange={(selectValue) => handleSelectChange(selectValue, "memberId")}
							/>
						</DetailRow>
						<HStack alignItems="flex-start">
							<DetailRow label="Date of Initial Consultation">
								<DetailField
									displayValue={workingCopy.dateOfInitialConsultation.toLocaleDateString()}
									value={dayjs(workingCopy.dateOfInitialConsultation).format("YYYY-MM-DD")}
									isEdit={true}
									type="date"
									onTextChange={(event) => handleDateChange(event, "dateOfInitialConsultation")}
								/>
							</DetailRow>
							<DetailRow label="Final Date of Service">
								<DetailField
									displayValue={workingCopy.finalDateOfService.toLocaleDateString()}
									value={dayjs(workingCopy.finalDateOfService).format("YYYY-MM-DD")}
									isEdit={true}
									type="date"
									onTextChange={(event) => handleDateChange(event, "finalDateOfService")}
								/>
							</DetailRow>
						</HStack>
					</>
				)}
			</DataCard>
			<StickyFooter normalStyles={footerStyles} stickyStyles={footerStyles}>
				<StepperFooter
					hasPreviousStep={false}
					hasNextStep={true}
					isNextDisabled={isNextDisabled()}
					isSubmit={false}
					onNext={() => handleNextClick()}
				/>
			</StickyFooter>
		</>
	);
};

export default BasicInfo;
