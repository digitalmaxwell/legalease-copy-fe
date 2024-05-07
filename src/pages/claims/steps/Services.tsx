import { FunctionComponent, ReactElement, useState } from "react";
import DataCard from "../../../shared/DataCard/DataCard";
import { ClaimServiceProvidedFor, emptyFunc, footerStyles } from "../../../utils/consts";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField, { TextChangeEvent } from "../../../shared/DetailElement/DetailField";
import { Claim, ClaimService, SelectOption } from "../../../utils/types";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import { cloneDeep, isEmpty } from "lodash";
import {
	Button,
	Checkbox,
	CheckboxGroup,
	HStack,
	Stack,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr
} from "@chakra-ui/react";

interface ServicesProps {
	claimsData: Claim;
	handleClaimUpdate: (updatedClaim: Claim) => void;
}

const dummyLegalBenefits: SelectOption = {
	"": "",
	"005": "Misc"
};

const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	const { claimsData, handleClaimUpdate } = props;
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);
	const [legalBenefit, setLegalBenefit] = useState<number | undefined>();
	const [serviceProvidedFor, setServiceProvidedFor] = useState<ClaimServiceProvidedFor | undefined>();

	const isNextDisabled = (): boolean => {
		return workingCopy.claimServices.length === 0;
	};

	const isAddServiceDisabled = (): boolean => {
		if (isEmpty(legalBenefit)) return true;
		if (isEmpty(serviceProvidedFor)) return true;

		return false;
	};

	const isCheckboxDisabled = (value: string): boolean => {
		if (!isEmpty(serviceProvidedFor) && serviceProvidedFor !== value) {
			return true;
		}

		return false;
	};

	const handleAddService = (): void => {
		if (legalBenefit && serviceProvidedFor && workingCopy.claimId) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			workingCopyClone.claimServices.push({
				legalBenefit: {
					legalBenefitId: legalBenefit
				},
				claimId: workingCopy.claimId,
				serviceProvidedFor: serviceProvidedFor,
				documents: []
			});

			setWorkingCopy(workingCopyClone);
			setLegalBenefit(undefined);
			setServiceProvidedFor(undefined);
		}
	};

	const handleSelectChange = (event: TextChangeEvent, propertyName: string): void => {
		setLegalBenefit(parseInt(event.target.value));
	};

	const handleNextClick = (): void => {
		handleClaimUpdate(workingCopy);
	};

	const handleCheckboxChange = (event: Array<string | number>): void => {
		const checkedBoxes: Array<string> = event.map((values: string | number) => values.toString());

		if (checkedBoxes.length === 0) setServiceProvidedFor(undefined);
		else {
			checkedBoxes.forEach((checkedBox: string) => {
				switch (checkedBox.toLowerCase()) {
					case ClaimServiceProvidedFor.DependentChild.toLowerCase():
						setServiceProvidedFor(ClaimServiceProvidedFor.DependentChild);
						break;
					case ClaimServiceProvidedFor.DomesticPartner.toLowerCase():
						setServiceProvidedFor(ClaimServiceProvidedFor.DomesticPartner);
						break;
					case ClaimServiceProvidedFor.ElderParent.toLowerCase():
						setServiceProvidedFor(ClaimServiceProvidedFor.ElderParent);
						break;
					case ClaimServiceProvidedFor.PrimaryMember.toLowerCase():
						setServiceProvidedFor(ClaimServiceProvidedFor.PrimaryMember);
						break;
					case ClaimServiceProvidedFor.Spouse.toLowerCase():
						setServiceProvidedFor(ClaimServiceProvidedFor.Spouse);
						break;
					default:
						setServiceProvidedFor(undefined);
						break;
				}
			});
		}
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
								value={[serviceProvidedFor ?? ""]}
								onChange={(event: Array<string | number>) => handleCheckboxChange(event)}>
								<Stack spacing={[1, 5]} direction={["column", "row"]}>
									{Object.values(ClaimServiceProvidedFor).map((value: ClaimServiceProvidedFor) => {
										return (
											<Checkbox value={value} disabled={isCheckboxDisabled(value)}>
												{value}
											</Checkbox>
										);
									})}
								</Stack>
							</CheckboxGroup>
						</DetailRow>
						<DetailRow label="Legal Benefit">
							<DetailField
								value={legalBenefit ?? ""}
								displayValue={legalBenefit ?? ""}
								values={dummyLegalBenefits}
								isEdit={true}
								type="select"
								onTextChange={(selectValue) => handleSelectChange(selectValue, "legalBenefits")}
							/>
						</DetailRow>
						<HStack justifyContent="end">
							<Button colorScheme="orange" onClick={() => handleAddService()} disabled={isAddServiceDisabled()}>
								Add Service
							</Button>
						</HStack>
					</>
				)}
			</DataCard>
			<DataCard
				editHandler={(isEnabled: boolean) => {}}
				header="Added Services"
				isEditMode={false}
				isFormValid={() => true}
				onEditConfirm={() => emptyFunc()}
				isEditable={false}>
				{(areContentsEditable: boolean) => (
					<>
						<TableContainer>
							<Table variant="simple">
								<Thead>
									<Tr>
										<Th>Legal Benefit</Th>
										<Th>Provided for</Th>
									</Tr>
								</Thead>
								<Tbody>
									{workingCopy.claimServices.map((svc: ClaimService) => {
										return (
											<Tr>
												<Td>{svc.legalBenefit.legalBenefitId}</Td>
												<Td>{svc.serviceProvidedFor}</Td>
											</Tr>
										);
									})}
								</Tbody>
							</Table>
						</TableContainer>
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
