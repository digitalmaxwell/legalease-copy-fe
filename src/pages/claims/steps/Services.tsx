import { FunctionComponent, ReactElement, useState, useEffect } from "react";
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
import { MultiValue } from "chakra-react-select";
// Components
import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";

// Utils
import { listLegalBenefits } from "../../../utils/api/benefits";
import { ClaimServiceProvidedFor, emptyFunc } from "../../../utils/consts";
import { convertBffLegalBenefitToLocalLegalBenefit } from "../../../utils/helpers";
import { Claim, ClaimService, GroupSelectOption, LegalBenefit, RecipientOptions } from "../../../utils/types";

// misc
import { LegalBenefit as BffLegalBenefit } from "../../../utils/api/protos/messages/benefits.message_pb";
import useClaimsToast from "../../../hooks/useToast";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";

interface ServicesProps {
	/**
	 * Copy of master Claims data object
	 */
	claimsData: Claim;

	/**
	 * The member's lg policy id
	 */
	lgPolicyId: number | undefined;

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

/**
 * Handles the logic and workflow of the 2nd step of Claims Creation
 * @param props typeof: ServicesProps
 * @returns ReactElement
 */
const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	// Props
	const { claimsData, lgPolicyId, handleClaimUpdate, handleStepPrevious } = props;

	// State
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [masterLegalBenefitsList, setMasterLegalBenefitsList] = useState<BffLegalBenefit[]>();
	const [matterBillingCodeGroupingIndex, setMatterBillingCodeGroupingIndex] = useState<
		{ [key: string]: number } | undefined
	>();
	const [legalBenefitsList, setLegalBenefitsList] = useState<GroupSelectOption[]>();
	const [legalBenefit, setLegalBenefit] = useState<LegalBenefit | undefined>();
	const [selectedGroupId, setSelectedGroupId] = useState<number>();
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);
	const [serviceProvidedFor, setServiceProvidedFor] = useState<ClaimServiceProvidedFor | undefined>();
	const [recipientOptionsIndex, setRecipientOptionsIndex] = useState<{ [key: string]: RecipientOptions }>();
	const [currentRecipientOptions, setCurrentRecipientOptions] = useState<RecipientOptions>();
	const [canAddMoreServices, setCanAddMoreServices] = useState<boolean>(true);

	const [showConfirmationModal, setShowConfirmationModal] = useState(false);
	const [serviceToRemove, setServiceToRemove] = useState<number | null>(null);

	// Hooks
	const toast = useClaimsToast();

	/**
	 * Determines whether the "Next" button is disabled
	 * Condition is whether the number of added Claims is greater than 0
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		if (workingCopy.claimServices.length === 0 && (isEmpty(legalBenefit?.benefitTitle) || isEmpty(serviceProvidedFor)))
			return true;

		return false;
	};

	/**
	 * Determines whether the "Add Service" button is disabled
	 * Condition is both fields are required and benefit belongs to a group
	 * @returns boolean
	 */
	const isAddServiceDisabled = (): boolean => {
		if (isEmpty(legalBenefit?.benefitTitle) || isEmpty(serviceProvidedFor)) return true;

		// disable if the currently selected benefit is not grouped
		if (
			legalBenefit &&
			matterBillingCodeGroupingIndex &&
			!matterBillingCodeGroupingIndex[legalBenefit?.matterBillingCode]
		) {
			return true;
		}
		return false;
	};

	/**
	 * Determines whether the User can add more services
	 */
	const checkCanAddMoreServices = (): void => {
		const nonGroupedBenefits = legalBenefitsList?.find((group) => group.value === "non-grouped")?.options ?? [];

		// Check if any claim service corresponds to a non-grouped benefit
		let nonGroupedBenefitPresent = workingCopy.claimServices.some((svc) => {
			const benefit = masterLegalBenefitsList?.find((masterBenefit) => masterBenefit.getId() === svc.legalBenefitId);
			return nonGroupedBenefits.some((option) => option.value === benefit?.getMatterBillingCode());
		});

		setCanAddMoreServices(!nonGroupedBenefitPresent);
	};

	/**
	 * Determines whether the "Service Provided For" checkboxes are disabled or not
	 * Condition is one option has already been chosen. Can be unchecked. And recipientOptions
	 * @param value String representation of ClaimsServiceProvidedFor enum
	 * @returns boolean
	 */
	const isCheckboxDisabled = (value: string): boolean => {
		// if legal benefit isn't selected, disable all options
		if (isEmpty(legalBenefit?.benefitTitle)) return true;

		// don't disable the currently selected option
		if (!isEmpty(serviceProvidedFor) && serviceProvidedFor === value) return false;

		let options = { ...currentRecipientOptions };
		workingCopy.claimServices.forEach((svc) => {
			const benefit = masterLegalBenefitsList?.filter(
				(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === svc.legalBenefitId
			)[0];
			if (benefit && benefit.getMatterBillingCode() === legalBenefit?.matterBillingCode) {
				options[svc.serviceProvidedFor] = false;
			}
		});

		return !(options[value as ClaimServiceProvidedFor] ?? false);
	};

	/**
	 * Handles adding a service to the current working copy
	 * Requires legalBenefit, serviceProvidedFor, and Claim ID to be non-empty
	 */
	const handleAddService = (): void => {
		if (legalBenefit && serviceProvidedFor && workingCopy.claimId) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			workingCopyClone.claimServices.push({
				legalBenefitId: legalBenefit.id,
				claimId: workingCopy.claimId,
				serviceProvidedFor
			});

			setWorkingCopy(workingCopyClone);
			setCurrentRecipientOptions(undefined);
			setServiceProvidedFor(undefined);
			setLegalBenefit(undefined);
		}
	};

	/**
	 * Handles the logic when the Select element is changed
	 * @param data typeof: MultiValue
	 */
	const handleSelectChange = (data: MultiValue<{ label: string; value: string }>): void => {
		setServiceProvidedFor(undefined);
		const matterBillingCode = data[0].value;

		const foundBenefit = masterLegalBenefitsList?.filter(
			(masterBenefit: BffLegalBenefit) => masterBenefit.getMatterBillingCode() === matterBillingCode
		)[0];
		if (foundBenefit) setLegalBenefit(convertBffLegalBenefitToLocalLegalBenefit(foundBenefit));
	};

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = (): void => {
		const workingCopyClone: Claim = cloneDeep(workingCopy);
		if (legalBenefit && serviceProvidedFor && workingCopy.claimId) {
			workingCopyClone.claimServices.push({
				legalBenefitId: legalBenefit.id,
				claimId: workingCopy.claimId,
				serviceProvidedFor
			});

			setWorkingCopy(workingCopyClone);
		}
		handleClaimUpdate(workingCopyClone);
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
		setShowConfirmationModal(false); // Close the modal after removal
		setServiceToRemove(null); // Reset the service to remove
	};

	/**
	 * Shows the confirmation modal and stores the index of the service to remove
	 * @param index Index of the service to remove
	 */
	const showRemoveConfirmationModal = (index: number) => {
		setServiceToRemove(index);
		setShowConfirmationModal(true); // Open the modal
	};

	/**
	 * Close the confirmation modal without removing the service
	 */
	const handleCancelRemove = () => {
		setShowConfirmationModal(false); // Close the modal
		setServiceToRemove(null); // Reset the service to remove
	};

	/**
	 * Confirms the removal of the service
	 */
	const handleConfirmRemove = () => {
		if (serviceToRemove !== null) {
			handleRemoveService(serviceToRemove);
		}
	};

	/**
	 * Fetches the master benefitsList for a lg_policy_id
	 */
	useEffect(() => {
		const loadBenefits = async () => {
			if (lgPolicyId) {
				const result = await listLegalBenefits(lgPolicyId);
				const masterList = result.getBenefitsList();
				setMasterLegalBenefitsList(masterList);
			}
		};

		setIsLoading(true);
		loadBenefits();
		setIsLoading(false);
	}, [lgPolicyId]);

	/**
	 * 	Creates a grouped renderable list of legal benefits
	 */
	useEffect(() => {
		if (!masterLegalBenefitsList) {
			setLegalBenefitsList([]);
			return;
		}

		const draftList: GroupSelectOption[] = [
			{
				label: "--------------",
				value: "non-grouped",
				options: []
			}
		];

		let draftIndex: { [key: string]: number } | undefined = { noop: 0 };

		for (let i = 0; i < masterLegalBenefitsList?.length; i++) {
			const item: BffLegalBenefit = masterLegalBenefitsList[i];
			const benefitsGroupingId = item.getBenefitsGroupingId();
			const benefitsGroupingTitle = item.getBenefitsGroupingTitle();
			const matterTitle = item.getMatterTitle();
			const matterBillingCode = item.getMatterBillingCode();

			// if there's a selected group, skip if item isn't in group
			if (selectedGroupId && benefitsGroupingId !== selectedGroupId) {
				continue;
			}

			// Scan existing services, skip identified dupes
			let options =
				recipientOptionsIndex && matterBillingCode in recipientOptionsIndex
					? { ...recipientOptionsIndex[matterBillingCode] }
					: {
							[ClaimServiceProvidedFor.PrimaryMember]: true,
							[ClaimServiceProvidedFor.Spouse]: true,
							[ClaimServiceProvidedFor.DomesticPartner]: true,
							[ClaimServiceProvidedFor.DependentChild]: true,
							[ClaimServiceProvidedFor.ElderParent]: true
						};

			workingCopy.claimServices.forEach((svc) => {
				const svcBenefit: BffLegalBenefit = masterLegalBenefitsList.filter(
					(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === svc.legalBenefitId
				)[0];
				if (svcBenefit && svcBenefit.getMatterBillingCode() === matterBillingCode) {
					options[svc.serviceProvidedFor] = false;
				}
			});

			if (!Object.entries(options).find(([_, value]) => value === true)) continue;

			if (benefitsGroupingId) {
				const listIdx = draftList.findIndex((listItem) => listItem.value === String(benefitsGroupingId));

				// found group indice
				if (listIdx > -1) {
					draftList[listIdx].options.push({ label: matterTitle, value: matterBillingCode });
				} else {
					// didn't find group indice, need to create it
					const draftListCount = draftList.push({
						label: benefitsGroupingTitle,
						value: String(benefitsGroupingId),
						options: []
					});
					draftList[draftListCount - 1].options.push({ label: matterTitle, value: matterBillingCode });
				}

				// index the benefit
				draftIndex[matterBillingCode] = benefitsGroupingId;
			} else {
				draftList[0].options.push({ label: matterTitle, value: matterBillingCode });
			}
		}
		setLegalBenefitsList(draftList);
		setMatterBillingCodeGroupingIndex(draftIndex);
	}, [masterLegalBenefitsList, selectedGroupId, workingCopy]);

	/**
	 * Only check if services can be added when masterLegalBenefitsList and legalBenefitsList are fully loaded
	 */
	useEffect(() => {
		if (masterLegalBenefitsList && legalBenefitsList) {
			checkCanAddMoreServices(); // Ensure data is fully loaded before running this
		}
	}, [masterLegalBenefitsList, legalBenefitsList, workingCopy.claimServices]);

	/**
	 * Set selected group id, if service sample belongs to a group
	 */
	useEffect(() => {
		if (workingCopy.claimServices.length > 0) {
			const legalBenefitSample = workingCopy.claimServices[0].legalBenefitId;
			const foundBenefit = masterLegalBenefitsList?.filter(
				(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === legalBenefitSample
			)[0];

			if (
				matterBillingCodeGroupingIndex &&
				foundBenefit &&
				matterBillingCodeGroupingIndex[foundBenefit.getMatterBillingCode()]
			) {
				setSelectedGroupId(matterBillingCodeGroupingIndex[foundBenefit.getMatterBillingCode()]);
			}
		} else {
			setSelectedGroupId(undefined);
		}
	}, [matterBillingCodeGroupingIndex, workingCopy]);

	/**
	 * Upon selecting a legalBenefit, fetch currentRecipientOptions
	 */
	useEffect(() => {
		const loadRecipientOptions = async () => {
			if (lgPolicyId && legalBenefit) {
				setIsLoading(true);

				const benefit = masterLegalBenefitsList?.filter(
					(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === legalBenefit.id
				)[0];

				if (!benefit) {
					return new Error("somehow selected a legalBenefit that's not in the masterList. Panic!");
				}

				const options = {
					[ClaimServiceProvidedFor.PrimaryMember]: benefit.getPrimarymember(),
					[ClaimServiceProvidedFor.Spouse]: benefit?.getSpouse(),
					[ClaimServiceProvidedFor.DomesticPartner]: benefit?.getDomesticpartner(),
					[ClaimServiceProvidedFor.DependentChild]: benefit?.getDependantchild(),
					[ClaimServiceProvidedFor.ElderParent]: benefit?.getCoversEligibleParents()
				};

				setCurrentRecipientOptions(options);
				setRecipientOptionsIndex({ ...recipientOptionsIndex, [legalBenefit.matterBillingCode]: options });
				setIsLoading(false);
			}
		};

		loadRecipientOptions();
	}, [lgPolicyId, legalBenefit]);

	return (
		<>
			{isLoading && <LoadingSpinner />}

			<ConfirmationModal
				isOpen={showConfirmationModal}
				size="3xl"
				message="Are you sure you want to remove this service?"
				continueText="Confirm"
				onContinue={handleConfirmRemove}
				onCancel={handleCancelRemove}
			/>
			<DataCard
				editHandler={(isEnabled: boolean) => {}}
				header="Services"
				isEditMode={true}
				isFormValid={() => true}
				onEditConfirm={() => emptyFunc()}
				isEditable={false}>
				{(areContentsEditable: boolean) => (
					<>
						<DetailRow label="Legal Benefit" key="1">
							<DetailField
								displayValue={legalBenefit?.benefitTitle ?? ""}
								selectedOptions={[
									{ label: legalBenefit?.benefitTitle ?? "", value: legalBenefit?.matterBillingCode ?? "" }
								]}
								options={legalBenefitsList}
								isEdit={true}
								type="chakra-select"
								onMultiChange={(values) => handleSelectChange(values)}
								isDisabled={!canAddMoreServices}
							/>
						</DetailRow>
						<DetailRow label="Service Provided For" key="2">
							<CheckboxGroup
								colorScheme="orange"
								value={[serviceProvidedFor ?? ""]}
								onChange={(event: Array<string | number>) => handleCheckboxChange(event)}>
								<Stack spacing={[1, 5]} direction={["column", "row"]}>
									{currentRecipientOptions
										? Object.keys(currentRecipientOptions).map((value) => {
												return (
													<Checkbox value={value} disabled={isCheckboxDisabled(value)}>
														{value}
													</Checkbox>
												);
											})
										: Object.values(ClaimServiceProvidedFor).map((value) => {
												return (
													<Checkbox value={value} disabled={true}>
														{value}
													</Checkbox>
												);
											})}
								</Stack>
							</CheckboxGroup>
						</DetailRow>
						{!isAddServiceDisabled() && (
							<HStack justifyContent="end">
								<Button colorScheme="orange" onClick={() => handleAddService()} isDisabled={isAddServiceDisabled()}>
									Add Service
								</Button>
							</HStack>
						)}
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
											const foundBenefit = masterLegalBenefitsList?.filter(
												(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === svc.legalBenefitId
											)[0];
											return (
												<Tr>
													<Td>{foundBenefit?.getMatterTitle()}</Td>
													<Td>{svc.serviceProvidedFor}</Td>
													<Td>
														<IconButton
															aria-label="Remove Service"
															onClick={() => showRemoveConfirmationModal(index)}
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
			<StepperFooter
				hasPreviousStep={true}
				hasNextStep={true}
				isNextDisabled={isNextDisabled()}
				isSubmit={false}
				onNext={() => handleNextClick()}
				onPrevious={() => handlePreviousClick()}
			/>
		</>
	);
};

export default Services;
