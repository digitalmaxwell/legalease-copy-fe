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
 * Handles the logic and workflow of the 2nd step of Claims Creation.
 * The first row's benefit selection is free-form (full list), but if the first
 * benefit is estate planning then additional rows can be added, and those rows
 * will only show estate planning options.
 *
 * @param props typeof: ServicesProps
 * @returns ReactElement
 */
const Services: FunctionComponent<ServicesProps> = (props: ServicesProps): ReactElement => {
	// Props
	const { handleStepPrevious, handleStepClick, currentStep } = props;
	const { claim, localClaim, benefitsList, handleClaimUpsert, handleServiceDelete, setLocalClaim } = useClaim();

	// State
	const [legalBenefitsList, setLegalBenefitsList] = useState<GroupSelectOption[]>();
	const [claimServices, setClaimServices] = useState<Partial<ClaimService>[]>(
		claim.claimServices?.length
			? claim.claimServices
			: [{ legalBenefitId: undefined, claimId: claim.claimId, serviceProvidedFor: undefined }]
	);
	const [showConfirmationModal, setShowConfirmationModal] = useState(false);
	const [serviceToRemove, setServiceToRemove] = useState<number | null>(null);

	// Update the local claim when claimServices change.
	useEffect(() => {
		const workingCopy: Claim = cloneDeep(claim);
		if (
			claimServices.length &&
			claimServices.every((service) => !!service.legalBenefitId && !!service.serviceProvidedFor) &&
			localClaim.claimId
		) {
			workingCopy.claimServices = cloneDeep(claimServices as ClaimService[]);
			setLocalClaim(workingCopy);
		}
	}, [claimServices]);

	// Determine if the "Next" button should be disabled.
	const isNextDisabled = useMemo(() => {
		const workingCopy: Claim = cloneDeep(claim);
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

	// Handle changes to a benefit selection.
	const handleBenefitChange = (index: number, data: MultiValue<{ label: string; value: string }>): void => {
		const matterBillingCode = data[0].value;
		const foundBenefit = benefitsList?.find(
			(masterBenefit: BffLegalBenefit) => masterBenefit.getMatterBillingCode() === matterBillingCode
		);
		if (foundBenefit && claimServices.length > index) {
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
		}
	};

	// Compute an array to help prevent duplicate recipient selections.
	const selectedBenefitRecipients = useMemo(() => {
		return claimServices
			.filter((item) => item.serviceProvidedFor !== undefined)
			.map((item) => (item.legalBenefitId ?? "") + "-" + (item.serviceProvidedFor?.toString() ?? ""));
	}, [claimServices]);

	// Handle changes to the recipient select.
	const handleRecipientChange = (index: number, value: ClaimServiceProvidedFor | undefined): void => {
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
		setShowConfirmationModal(false);
		setServiceToRemove(null);
	};

	/**
	 * Shows the confirmation modal and stores the index of the service to remove
	 * @param index Index of the service to remove
	 */
	const showRemoveConfirmationModal = (index: number) => {
		setServiceToRemove(index);
		setShowConfirmationModal(true);
	};

	/**
	 * Close the confirmation modal without removing the service
	 */
	const handleCancelRemove = () => {
		setShowConfirmationModal(false);
		setServiceToRemove(null);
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

		const groupsMap = new Map<string, { label: string; value: string }[]>();
		const nonGrouped: { label: string; value: string }[] = [];

		benefitsList.forEach((item: BffLegalBenefit) => {
			const groupTitle = item.getGroupTitle();
			const matterTitle = `${item.getMatterBillingCode()} ${item.getMatterTitle()}`;
			const matterBillingCode = item.getMatterBillingCode();

			if (!groupTitle) {
				nonGrouped.push({ label: matterTitle, value: matterBillingCode });
			} else {
				if (!groupsMap.has(groupTitle)) {
					groupsMap.set(groupTitle, []);
				}
				groupsMap.get(groupTitle)?.push({ label: matterTitle, value: matterBillingCode });
			}
		});

		const draftList: GroupSelectOption[] = [];
		groupsMap.forEach((options, groupTitle) => {
			draftList.push({
				label: groupTitle,
				value: groupTitle,
				options
			});
		});
		if (nonGrouped.length > 0) {
			draftList.push({
				label: "Other",
				value: "non-grouped",
				options: nonGrouped
			});
		}
		setLegalBenefitsList(draftList);
	}, [benefitsList]);

	// For additional rows (index > 0), filter options to only estate planning benefits.
	const filteredLegalBenefitsList = useMemo(() => {
		if (!legalBenefitsList || !benefitsList) return legalBenefitsList;
		const newGroups = legalBenefitsList
			.map((group) => {
				const newOptions = group.options.filter((option) => {
					const benefit = benefitsList.find((b: BffLegalBenefit) => b.getMatterBillingCode() === option.value);
					return benefit && benefit.getIsestateplanning();
				});
				return { ...group, options: newOptions };
			})
			.filter((group) => group.options.length > 0);
		return newGroups;
	}, [legalBenefitsList, benefitsList]);

	// Only allow adding more rows if the first service's benefit is estate planning.
	const canAddMoreServices = useMemo(() => {
		if (!benefitsList || !claimServices[0]?.legalBenefitId) return false;
		const firstBenefit = benefitsList.find((b: BffLegalBenefit) => b.getId() === claimServices[0].legalBenefitId);
		return firstBenefit ? firstBenefit.getIsestateplanning() : false;
	}, [claimServices, benefitsList]);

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
							// For the first row, use the full list; for additional rows, restrict to estate planning options.
							const optionsForRow = index === 0 ? legalBenefitsList : filteredLegalBenefitsList;
							return (
								<Tr key={index}>
									<Td pr={3}>
										<DetailField
											displayValue={foundBenefit?.getMatterTitle() || ""}
											selectedOptions={[
												{
													label: `${foundBenefit?.getMatterBillingCode() || ""} ${foundBenefit?.getMatterTitle() || ""}`,
													value: foundBenefit?.getMatterBillingCode() ?? ""
												}
											]}
											options={optionsForRow}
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
													disabled={
														value !== svc.serviceProvidedFor &&
														selectedBenefitRecipients.includes((svc.legalBenefitId ?? "") + "-" + value)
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
					<Button colorScheme="blackAlpha" size="sm" onClick={handleAddService}>
						Add Another
					</Button>
				</HStack>
			)}
			<StepperFooter
				hasPreviousStep={true}
				hasNextStep={true}
				isNextDisabled={isNextDisabled}
				isSubmit={false}
				onNext={handleNextClick}
				onPrevious={handlePreviousClick}
			/>
		</>
	);
};

export default Services;
