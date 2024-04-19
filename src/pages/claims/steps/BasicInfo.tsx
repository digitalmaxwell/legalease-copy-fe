import React, { FunctionComponent, ReactElement, useState } from "react";
import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField, { TextChangeEvent } from "../../../shared/DetailElement/DetailField";
import { Claim, SelectOption } from "../../../utils/types";
import { emptyFunc } from "../../../utils/consts";
import { HStack } from "@chakra-ui/react";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import dayjs from "dayjs";
import { cloneDeep, isEmpty, set } from "lodash";
import { adjustDatePickerOffset } from "../../../utils/helpers";

interface BasicInfoProps {
	claimsData: Claim;

	handleClaimUpdate: (updatedClaim: Claim) => void;
}

const footerStyles: React.CSSProperties = {
	width: "-webkit-fill-available",
	display: "flex",
	flexDirection: "row",
	justifyContent: "flex-start"
};

const dummyAttyData: SelectOption = {
	"": "",
	"1": "Attorney 1",
	"2": "Attorney 2"
};

const dummyMemberData: SelectOption = {
	"": "",
	"1": "Member 1",
	"2": "Member 2"
};

const BasicInfo: FunctionComponent<BasicInfoProps> = (props: BasicInfoProps): ReactElement => {
	const { claimsData, handleClaimUpdate } = props;
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);

	const handleNextClick = (): void => {
		handleClaimUpdate(workingCopy);
	};

	const isNextDisabled = (): boolean => {
		return (
			!workingCopy.attyId ||
			!workingCopy.memberId ||
			isEmpty(workingCopy.finalDateOfService.toString()) ||
			isEmpty(workingCopy.dateOfInitialConsultation.toString())
		);
	};

	const handleDateChange = (event: TextChangeEvent, propertyName: string): void => {
		// Clone the object since it's immutable
		let workingCopyClone: Claim = cloneDeep(workingCopy);
		// Set the property with appropriate value
		workingCopyClone = set(workingCopyClone, propertyName, adjustDatePickerOffset(event.target.value));
		// Update state object with new values
		setWorkingCopy(workingCopyClone);
	};

	const handleSelectChange = (event: TextChangeEvent, propertyName: string): void => {
		let workingCopyClone: Claim = cloneDeep(workingCopy);
		workingCopyClone = set(workingCopyClone, propertyName, Number.parseInt(event.target.value));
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
