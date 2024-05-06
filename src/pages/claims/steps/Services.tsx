import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import DataCard from "../../../shared/DataCard/DataCard";
import { ClaimServiceProvidedFor, emptyFunc } from "../../../utils/consts";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField, { TextChangeEvent } from "../../../shared/DetailElement/DetailField";
import { Claim, SelectOption } from "../../../utils/types";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import { cloneDeep, isEmpty } from "lodash";
import { Button, Checkbox, CheckboxGroup, HStack, Stack, useCheckboxGroup } from "@chakra-ui/react";

interface ServicesProps {
	claimsData: Claim;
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

const dummyLegalBenefits: SelectOption = {
	"": "",
	"000": "Misc"
};

const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	const { claimsData, handleClaimUpdate } = props;
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);
	const [legalBenefit, setLegalBenefit] = useState<string>("");
	const [serviceProvidedFor, setServiceProvidedFor] = useState<Array<string>>([]);

	const isNextDisabled = (): boolean => {
		return workingCopy.claimServices.length === 0;
	};

	const isAddServiceDisabled = (): boolean => {
		if (isEmpty(legalBenefit)) return true;
		if (serviceProvidedFor.length === 0) return true;

		return false;
	};

	const handleSelectChange = (event: TextChangeEvent, propertyName: string): void => {
		setLegalBenefit(event.target.value);
	};

	const handleNextClick = (): void => {
		handleClaimUpdate(workingCopy);
	};

	const handleCheckboxChange = (event: Array<string | number>): void => {
		setServiceProvidedFor(event.map((values: string | number) => values.toString()));
	};

	return (
		<>
			<DataCard
				editHandler={(isEnabled: boolean) => {}}
				header="Services"
				isEditMode={true}
				isFormValid={() => true}
				onEditConfirm={() => emptyFunc()}
				isEditable={false}>
				{(areContentsEditable: boolean) => (
					<>
						<DetailRow label="Service Provided For">
							<CheckboxGroup
								colorScheme="orange"
								onChange={(event: Array<string | number>) => handleCheckboxChange(event)}>
								<Stack spacing={[1, 5]} direction={["column", "row"]}>
									{Object.values(ClaimServiceProvidedFor).map((value: ClaimServiceProvidedFor) => {
										return <Checkbox value={value}>{value}</Checkbox>;
									})}
								</Stack>
							</CheckboxGroup>
						</DetailRow>
						<DetailRow label="Legal Benefit">
							<DetailField
								value={legalBenefit}
								displayValue={legalBenefit}
								values={dummyLegalBenefits}
								isEdit={true}
								type="select"
								onTextChange={(selectValue) => handleSelectChange(selectValue, "legalBenefits")}
							/>
						</DetailRow>
						<HStack justifyContent="end">
							<Button colorScheme="orange" disabled={isAddServiceDisabled()}>
								Add Service
							</Button>
						</HStack>
					</>
				)}
			</DataCard>
			<StickyFooter normalStyles={footerStyles} stickyStyles={footerStyles}>
				<StepperFooter
					hasPreviousStep={true}
					hasNextStep={true}
					isNextDisabled={isNextDisabled()}
					isSubmit={false}
					onNext={() => handleNextClick()}
				/>
			</StickyFooter>
		</>
	);
};

export default Services;
