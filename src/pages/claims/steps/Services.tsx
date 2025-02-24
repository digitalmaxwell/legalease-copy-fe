import { Button, HStack, IconButton, Select, Table, TableContainer, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react";
import { MultiValue } from "chakra-react-select";
import { cloneDeep } from "lodash";
import { FunctionComponent, ReactElement, useEffect, useMemo, useState } from "react";
import { MdDelete } from "react-icons/md";

// Components
import DetailField from "../../../shared/DetailElement/DetailField";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

// Utils
import { listLegalBenefits } from "../../../utils/api/benefits";
import { ClaimServiceProvidedFor } from "../../../utils/consts";
import { Claim, ClaimService, GroupSelectOption, RecipientOptions } from "../../../utils/types";

// Protos
import { LegalBenefit as BffLegalBenefit } from "../../../utils/api/protos/messages/benefits.message_pb";
import { useClaim } from "../../../context-providers/claims-provider";
interface ServicesProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;

	handleStepClick: (index: number) => void;
	currentStep: number;
}

/**
 * Handles the logic and workflow of the 2nd step of Claims Creation
 * @param props typeof: ServicesProps
 * @returns ReactElement
 */
const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	// Props
	const { handleStepPrevious, handleStepClick, currentStep } = props;

	const { claim, localClaim, benefitsList, handleClaimUpsert, handleServiceDelete, setLocalClaim } = useClaim();

	// State
	const [matterBillingCodeGroupingIndex, setMatterBillingCodeGroupingIndex] = useState<
		{ [key: string]: number } | undefined
	>();
	const [legalBenefitsList, setLegalBenefitsList] = useState<GroupSelectOption[]>();
	const [selectedGroupId, setSelectedGroupId] = useState<number>();
	const [claimServices, setClaimServices] = useState<Partial<ClaimService>[]>(
		claim.claimServices?.length
			? claim.claimServices
			: [{ legalBenefitId: undefined, claimId: claim.claimId, serviceProvidedFor: undefined }]
	);

	const [showConfirmationModal, setShowConfirmationModal] = useState(false);
	const [serviceToRemove, setServiceToRemove] = useState<number | null>(null);

	/** When the claim services change, update the local claim if required fields are filled out */
	useEffect(() => {
		const workingCopy: Claim = cloneDeep(claim);
		// Ensure every service has the required fields so you can cast to ClaimService
		if (
			claimServices.length &&
			claimServices.every((service) => !!service.legalBenefitId && !!service.serviceProvidedFor) &&
			localClaim.claimId
		) {
			workingCopy.claimServices = cloneDeep(claimServices as ClaimService[]);

			setLocalClaim(workingCopy);
		}
	}, [claimServices]);

	/**
	 * Determines whether the "Next" button is disabled
	 * Condition is whether the number of added Claims is greater than 0
	 * @returns boolean
	 */
	const isNextDisabled = useMemo(() => {
		const workingCopy: Claim = cloneDeep(claim);
		// Ensure every service has the required fields so you can cast to ClaimService
		if (
			claimServices.length &&
			claimServices.every((service) => !!service.legalBenefitId && !!service.serviceProvidedFor) &&
			localClaim.claimId
		) {
			workingCopy.claimServices = cloneDeep(claimServices as ClaimService[]);

			setLocalClaim(workingCopy);
		}
		return (
			claimServices.length === 0 ||
			claimServices.some((service) => !service.legalBenefitId || !service.serviceProvidedFor)
		);
	}, [claimServices]);

	/**
	 * Handles adding a service to the current working copy
	 * Requires legalBenefit, serviceProvidedFor, and Claim ID to be non-empty
	 */
	const handleAddService = (): void => {
		setClaimServices(
			claimServices.concat({
				legalBenefitId: undefined,
				claimId: claim.claimId,
				serviceProvidedFor: undefined
			})
		);
	};

	/**
	 * Handles the logic when the Select element is changed
	 * @param data typeof: MultiValue
	 */
	const handleBenefitChange = (index: number, data: MultiValue<{ label: string; value: string }>): void => {
		const matterBillingCode = data[0].value;

		const foundBenefit = benefitsList?.filter(
			(masterBenefit: BffLegalBenefit) => masterBenefit.getMatterBillingCode() === matterBillingCode
		)[0];
		if (foundBenefit && claimServices.length > index) {
			// Set updated benefit id and clear the service id, billing, and recipient
			setClaimServices(
				claimServices.map((item, i) =>
					i === index
						? {
								...item,
								legalBenefitId: foundBenefit.getId(),
								serviceProvidedFor: undefined,
								serviceId: undefined,
								billing: undefined
							}
						: item
				)
			);
			// Update selected group id if updating the first service
			if (
				index === 0 &&
				matterBillingCodeGroupingIndex &&
				matterBillingCodeGroupingIndex[foundBenefit.getMatterBillingCode()] != null
			) {
				const groupId = matterBillingCodeGroupingIndex[foundBenefit.getMatterBillingCode()];
				setSelectedGroupId(groupId);
			}
		}
	};

	/** An array of benefit id and recipient combined into one string of format "benefitId-recipient" used for not allowing duplicate selection */
	const selectedBenefitRecipients = useMemo(() => {
		return claimServices
			.filter((item) => item.serviceProvidedFor !== undefined)
			.map((item) => (item.legalBenefitId ?? "") + "-" + (item.serviceProvidedFor?.toString() ?? ""));
	}, [claimServices]);

	/** If another service is allowed to be added or not */
	const canAddMoreServices = useMemo(() => {
		// Not allowed if benefits are not loaded or if the first benefit has not been chosen yet
		if (!benefitsList || (claimServices.length && !claimServices[0].legalBenefitId)) {
			return false;
		}

		// Check if any claim service corresponds to a non-grouped benefit
		const nonGroupedBenefits = legalBenefitsList?.find((group) => group.value === "non-grouped")?.options ?? [];
		let nonGroupedBenefitPresent = claimServices.some((svc) => {
			const benefit = benefitsList?.find((masterBenefit) => masterBenefit.getId() === svc.legalBenefitId);
			return nonGroupedBenefits.some((option) => option.value === benefit?.getMatterBillingCode());
		});

		return claimServices.length > 0 && !nonGroupedBenefitPresent;
	}, [claimServices, benefitsList, legalBenefitsList]);

	/**
	 * Handles the logic when a Checkbox in the CheckboxGroup is checked
	 * @param event typeof: Array<string | number>
	 */
	const handleRecipientChange = (index: number, value: ClaimServiceProvidedFor | undefined): void => {
		// Set updated benefit id and clear the service recipient
		if (claimServices.length > index) {
			setClaimServices(
				claimServices.map((item, i) =>
					i === index
						? {
								...item,
								serviceProvidedFor: value
							}
						: item
				)
			);
		}
	};

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = async () => {
		try {
			const workingCopy: Claim = cloneDeep(claim);
			// Ensure every service has the required fields so you can cast to ClaimService
			if (
				claimServices.length &&
				claimServices.every((service) => !!service.legalBenefitId && !!service.serviceProvidedFor) &&
				localClaim.claimId
			) {
				workingCopy.claimServices = cloneDeep(claimServices as ClaimService[]);

				setLocalClaim(workingCopy);
			}
			let isSuccess = await handleClaimUpsert(workingCopy);
			if (isSuccess) handleStepClick(currentStep + 1);
		} catch (e) {
			console.log("error in next click", e);
		}
	};

	/**
	 * Handles the logic when the "Previous" button is clicked
	 * saves the current working copy and decrements the current step
	 * Calls delegate to decrement current step
	 * @returns void
	 */
	const handlePreviousClick = async (): Promise<void> => {
		try {
			const workingCopyClone: Claim = cloneDeep(claim);
			// Ensure every service has the required fields so you can cast to ClaimService
			if (
				claimServices.length &&
				claimServices.every((service) => !!service.legalBenefitId && !!service.serviceProvidedFor) &&
				localClaim.claimId
			) {
				workingCopyClone.claimServices = cloneDeep(claimServices as ClaimService[]);
				setLocalClaim(workingCopyClone);
			}
			let isSuccess = await handleClaimUpsert(workingCopyClone);
			if (isSuccess) handleStepPrevious();
		} catch (e) {
			console.log("error in previous click", e);
		}
	};

	/**
	 * Handles the logic when the User removes an added Service
	 * Updates the working copy, persistence happens on "Next" click
	 * Will not persist changes between tab changes
	 * @param index Index of the Service to be removed
	 */
	const handleRemoveService = (index: number): void => {
		const serviceToRemove = claimServices[index];
		if (serviceToRemove && serviceToRemove.serviceId && claim.claimId) {
			handleServiceDelete(claim.claimId, serviceToRemove.serviceId);
		}
		setClaimServices(claimServices.filter((_, i) => i !== index));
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
	 * 	Creates a grouped renderable list of legal benefits
	 */
	useEffect(() => {
		if (!benefitsList) {
			setLegalBenefitsList([]);
			return;
		}

		const draftList: GroupSelectOption[] = [
			{
				label: "",
				value: "non-grouped",
				options: []
			}
		];

		let draftIndex: { [key: string]: number } | undefined = { noop: 0 };

		for (let i = 0; i < benefitsList?.length; i++) {
			const item: BffLegalBenefit = benefitsList[i];
			const benefitsGroupingId = item.getBenefitsGroupingId();
			const benefitsGroupingTitle = item.getBenefitsGroupingTitle();
			const matterTitle = `${item.getMatterBillingCode()} ${item.getMatterTitle()}`;
			const matterBillingCode = item.getMatterBillingCode();

			// if there's a selected group and more than 1 service, skip if item isn't in group
			if (selectedGroupId && claimServices.length > 1 && benefitsGroupingId !== selectedGroupId) {
				continue;
			}

			if (benefitsGroupingId) {
				const listIdx = draftList.findIndex((listItem) => listItem.value === String(benefitsGroupingId));

				// found group indices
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

		// If services have been persisted, update selected group id
		if (claimServices.length > 0) {
			const foundBenefit = benefitsList?.find(
				(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === claimServices[0].legalBenefitId
			);

			if (foundBenefit && draftIndex && draftIndex[foundBenefit.getMatterBillingCode()] != null) {
				const groupId = draftIndex[foundBenefit.getMatterBillingCode()];
				setSelectedGroupId(groupId);
			}
		}
	}, [benefitsList, selectedGroupId, claimServices]);

	return (
		<>
			<ConfirmationModal
				isOpen={showConfirmationModal}
				size="xl"
				message="Are you sure you want to remove this service?"
				continueText="Confirm"
				onContinue={handleConfirmRemove}
				onCancel={handleCancelRemove}
			/>
			<TableContainer>
				<Table variant="unstyled" size="xs">
					<Thead>
						<Tr>
							<Th minWidth="40%" textTransform="none" fontSize="1rem" fontWeight="500" pr={3}>
								Legal Benefit
							</Th>
							<Th minWidth="50%" textTransform="none" fontSize="1rem" fontWeight="500">
								Recipient
							</Th>
							<Th minWidth="10%"></Th>
						</Tr>
					</Thead>
					<Tbody>
						{claimServices.map((svc, index) => {
							const foundBenefit = benefitsList?.find(
								(masterBenefit: BffLegalBenefit) => masterBenefit.getId() === svc.legalBenefitId
							);
							return (
								<Tr>
									<Td pr={3}>
										<DetailField
											displayValue={foundBenefit?.getMatterTitle() || ""}
											selectedOptions={[
												{
													label: `${foundBenefit?.getMatterBillingCode() || ""} ${foundBenefit?.getMatterTitle() || ""}`,
													value: foundBenefit?.getMatterBillingCode() ?? ""
												}
											]}
											options={legalBenefitsList}
											isEdit={true}
											type="chakra-select"
											onMultiChange={(values) => handleBenefitChange(index, values)}
										/>
									</Td>
									<Td>
										<Select
											size="sm"
											variant="flushed"
											fontSize="1rem"
											borderColor={"gray.400"}
											_hover={{ borderColor: "gray.300" }}
											onChange={(event) =>
												handleRecipientChange(index, event.target.value as ClaimServiceProvidedFor | undefined)
											}
											value={svc.serviceProvidedFor ?? ""}
											marginBottom="8px"
											borderRadius="3px"
											isDisabled={!svc.legalBenefitId}>
											<option key={""} value={""}>
												&nbsp;
											</option>
											{Object.values(ClaimServiceProvidedFor).map((value) => (
												<option
													margin-left={2}
													margin-right={2}
													disabled={
														value !== svc.serviceProvidedFor &&
														selectedBenefitRecipients.includes(svc.legalBenefitId?.toString() + "-" + value)
													}
													key={value}
													value={value}>
													{value}
												</option>
											))}
										</Select>
									</Td>
									<Td verticalAlign="top">
										{index > 0 && (
											<IconButton
												minW="32px"
												minH="32px"
												height="32px"
												colorScheme="blackAlpha"
												variant="ghost"
												aria-label="Remove Service"
												onClick={() => showRemoveConfirmationModal(index)}
												icon={<MdDelete />}
											/>
										)}
									</Td>
								</Tr>
							);
						})}
					</Tbody>
				</Table>
			</TableContainer>
			{canAddMoreServices && (
				<HStack justifyContent="start" mb="5">
					<Button colorScheme="blackAlpha" size="sm" onClick={() => handleAddService()}>
						Add Another
					</Button>
				</HStack>
			)}
			<StepperFooter
				hasPreviousStep={true}
				hasNextStep={true}
				isNextDisabled={isNextDisabled}
				isSubmit={false}
				onNext={() => handleNextClick()}
				onPrevious={() => handlePreviousClick()}
			/>
		</>
	);
};

export default Services;
