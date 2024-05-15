import { FunctionComponent, ReactElement, useState } from "react";
import { cloneDeep, isEmpty } from "lodash";
import {
	Button,
	Checkbox,
	CheckboxGroup,
	HStack,
	IconButton,
	Stack,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr
} from "@chakra-ui/react";
import { MdDelete } from "react-icons/md";

// Components
import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField, { TextChangeEvent } from "../../../shared/DetailElement/DetailField";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

// Utils
import { ClaimServiceProvidedFor, emptyFunc, footerStyles } from "../../../utils/consts";
import { Claim, ClaimService, SelectOption } from "../../../utils/types";

interface ServicesProps {
	/**
	 * Copy of master Claims data object
	 */
	claimsData: Claim;

	/**
	 * Delegate to handle logic when User clicks the "Next" button or when
	 * Claims data need to be persisted
	 * @param updatedClaim Working copy of Claims data
	 * @returns void
	 */
	handleClaimUpdate: (updatedClaim: Claim) => void;

	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
}

const dummyLegalBenefits: SelectOption = {
	"": "",
	"005": "Misc"
};

/**
 * Handles the logic and workflow of the 2nd step of Claims Creation
 * @param props typeof: ServicesProps
 * @returns ReactElement
 */
const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	// Props
	const { claimsData, handleClaimUpdate, handleStepPrevious } = props;

	// State
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);
	const [legalBenefit, setLegalBenefit] = useState<number | undefined>();
	const [serviceProvidedFor, setServiceProvidedFor] = useState<ClaimServiceProvidedFor | undefined>();

	/**
	 * Determines whether the "Next" button is disabled
	 * Condition is whether the number of added Claims is greater than 0
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		return workingCopy.claimServices.length === 0;
	};

	/**
	 * Determines whether the "Add Service" button is disabled
	 * Condition is both fields are required
	 * @returns boolean
	 */
	const isAddServiceDisabled = (): boolean => {
		// isEmpty doesn't work on numbers!
		if (isEmpty(legalBenefit?.toString())) return true;
		if (isEmpty(serviceProvidedFor)) return true;

		return false;
	};

	/**
	 * Determines whether the "Service Provided For" checkboxes are disabled or not
	 * Condition is one option has already been chosen. Can be unchecked.
	 * @param value String representation of ClaimsServiceProvidedFor enum
	 * @returns boolean
	 */
	const isCheckboxDisabled = (value: string): boolean => {
		if (!isEmpty(serviceProvidedFor) && serviceProvidedFor !== value) {
			return true;
		}

		return false;
	};

	/**
	 * Handles adding a service to the current working copy
	 * Requires legalBenefit, serviceProvidedFor, and Claim ID to be non-empty
	 */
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

	/**
	 * Handles the logic when the Select element is changed
	 * @param event typeof: TextChangeEvent
	 */
	const handleSelectChange = (event: TextChangeEvent): void => {
		setLegalBenefit(parseInt(event.target.value));
	};

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = (): void => {
		handleClaimUpdate(workingCopy);
	};

	/**
	 * Handles the logic when the "Previous" button is clicked
	 * Calls delegate to decrement current step
	 * @returns void
	 */
	const handlePreviousClick = (): void => handleStepPrevious();

	/**
	 * Handles the logic when a Checkbox in the CheckboxGroup is checked
	 * @param event typeof: Array<string | number>
	 */
	const handleCheckboxChange = (event: Array<string | number>): void => {
		// Because this is a CheckboxGroup, the event comes in as an array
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

	/**
	 * Handles the logic when the User removes an added Service
	 * Updates the working copy, persistence happens on "Next" click
	 * Will not persist changes between tab changes
	 * @param index Index of the Service to be removed
	 */
	const handleRemoveService = (index: number): void => {
		const workingCopyClone: Claim = cloneDeep(workingCopy);
		workingCopyClone.claimServices.splice(index, 1);
		setWorkingCopy(workingCopyClone);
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
								onTextChange={(selectValue) => handleSelectChange(selectValue)}
							/>
						</DetailRow>
						<HStack justifyContent="end">
							<Button colorScheme="orange" onClick={() => handleAddService()} isDisabled={isAddServiceDisabled()}>
								Add Service
							</Button>
						</HStack>
					</>
				)}
			</DataCard>
			{workingCopy.claimServices.length > 0 && (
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
											<Th minWidth="40%">Legal Benefit</Th>
											<Th minWidth="50%">Provided for</Th>
											<Th minWidth="10%"></Th>
										</Tr>
									</Thead>
									<Tbody>
										{workingCopy.claimServices.map((svc: ClaimService, index: number) => {
											return (
												<Tr>
													<Td>{svc.legalBenefit.legalBenefitId}</Td>
													<Td>{svc.serviceProvidedFor}</Td>
													<Td>
														<IconButton
															aria-label="Remove Service"
															onClick={() => handleRemoveService(index)}
															icon={<MdDelete />}
														/>
													</Td>
												</Tr>
											);
										})}
									</Tbody>
								</Table>
							</TableContainer>
						</>
					)}
				</DataCard>
			)}
			<StickyFooter normalStyles={footerStyles} stickyStyles={footerStyles}>
				<StepperFooter
					hasPreviousStep={true}
					hasNextStep={true}
					isNextDisabled={isNextDisabled()}
					isSubmit={false}
					onNext={() => handleNextClick()}
					onPrevious={() => handlePreviousClick()}
				/>
			</StickyFooter>
		</>
	);
};

export default Services;
