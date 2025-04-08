import {
	Box,
	Button,
	HStack,
	IconButton,
	Table,
	TableContainer,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tooltip,
	Tr
} from "@chakra-ui/react";
import { cloneDeep } from "lodash";
import { CSSProperties, FunctionComponent, ReactElement, useEffect, useMemo, useState } from "react";
import { MdDelete, MdInfoOutline } from "react-icons/md";

// Components
import DetailField from "../../../shared/DetailElement/DetailField";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

// Utils
import currency from "currency.js";
import { BillingType, EnvKeys } from "../../../utils/consts";

// Types
import { Claim, ClaimServiceBillingType, LegalBenefit } from "../../../utils/types";

// Context
import { useClaim } from "../../../context-providers/claims-provider";
import { getEnvValue } from "../../../utils/helpers";
import { validateClaimsBilling } from "../../../utils/api/claims";

interface BillingProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleStepClick: (index: number) => void;
	currentStep: number;
	/** If the component is in admin mode, where services & billing are edited together */
	isInAdminMode?: boolean;
}

const Billing: FunctionComponent<BillingProps> = (props: BillingProps): ReactElement => {
	const { handleStepPrevious, handleStepClick, currentStep, isInAdminMode } = props;

	const formatDecimal = (val: string) => {
		return val !== "0" && val.length ? val : "";
	};

	const formatMoney = (val: string) => {
		return val !== "0" && val.length ? `$` + val : "";
	};

	const getLegalBenefit = (id: number): LegalBenefit | undefined => {
		return localBenefits.find((benefitItem: LegalBenefit) => benefitItem.id === id);
	};

	const { localClaim, localBenefits, setLocalClaim, handleClaimUpsert } = useClaim();

	const [totalHours, setTotalHours] = useState<string>("");
	const [totalNetworkCost, setTotalNetworkCost] = useState<string>("");
	const [totalStandardCost, setTotalStandardCost] = useState<string>("");

	const networkRate = formatDecimal(getEnvValue(EnvKeys.NetworkRate));

	const validationError = useMemo(() => {
		return validateClaimsBilling(localClaim, localBenefits);
	}, [localClaim, localBenefits]);

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = async () => {
		const workingCopyClone = cloneDeep(localClaim);
		// Inject totals so server can validate them
		let isSuccess = await handleClaimUpsert(workingCopyClone, true);
		if (isSuccess) handleStepClick(currentStep + 1);
	};

	/**
	 * Handles the logic when the "Previous" button is clicked
	 * saves the current working copy and decrements the current step
	 * Calls delegate to decrement current step
	 * @returns void
	 */
	const handlePreviousClick = async (): Promise<void> => {
		try {
			const workingCopyClone = cloneDeep(localClaim);
			setLocalClaim(workingCopyClone);
			handleStepPrevious();
		} catch (e) {
			console.error("error in previous click", e);
		}
	};

	const onDeleteRow = async (serviceIndex: number, chargeIndex: number) => {
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.filter((_, cIndex) => cIndex !== chargeIndex)
					};
				return s;
			})
		});
	};

	const onAddRow = (serviceIndex: number) => {
		const benefit = localClaim.claimServices?.[serviceIndex]?.legalBenefitId
			? getLegalBenefit(localClaim.claimServices[serviceIndex].legalBenefitId as number)
			: undefined;
		if (!benefit) {
			return;
		}
		const isHourly = benefit.billingType === BillingType.Hourly;
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.length
							? s.billing?.concat({
									claimId: localClaim.claimId!,
									type: isHourly ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.Flat,
									discountedRate: isHourly ? networkRate : benefit.totalAmountCap,
									standardRate: "",
									hours: "",
									serviceId: s.serviceId!
								})
							: [
									{
										claimId: localClaim.claimId!,
										type: isHourly ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.Flat,
										discountedRate: isHourly ? networkRate : benefit.totalAmountCap,
										standardRate: "",
										hours: "",
										serviceId: s.serviceId!
									}
								]
					};
				return s;
			})
		});
	};

	const onBillingProviderTypeChange = (serviceIndex: number, chargeIndex: number, value: string) => {
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.map((c, cIndex) => {
							if (cIndex === chargeIndex)
								return {
									...c,
									type:
										value === "attorney"
											? ClaimServiceBillingType.HourlyAttorney
											: ClaimServiceBillingType.HourlyParalegal
								};
							return c;
						})
					};
				return s;
			})
		});
	};

	const onHoursChange = (serviceIndex: number, chargeIndex: number, value: string) => {
		const hours = parseFloat(value);
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.map((c, cIndex) => {
							const discountedRate = parseFloat(c.discountedRate ?? "");
							const totalAmount = hours * discountedRate;
							if (cIndex === chargeIndex) {
								return { ...c, hours: value, totalAmount: totalAmount.toString() };
							}
							return c;
						})
					};
				return s;
			})
		});
	};

	const onTotalChange = (serviceIndex: number, chargeIndex: number, value: string) => {
		const total = parseFloat(value);
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.map((c, cIndex) => {
							if (cIndex === chargeIndex) {
								const discountedRate = parseFloat(c.discountedRate ?? "");
								const hours = total / discountedRate;
								return { ...c, totalAmount: value, hours: hours.toString() };
							}
							return c;
						})
					};
				return s;
			})
		});
	};

	const onStandardChange = (serviceIndex: number, chargeIndex: number, value: string) => {
		setLocalClaim({
			...localClaim,
			claimServices: localClaim.claimServices.map((s, sIndex) => {
				if (sIndex === serviceIndex)
					return {
						...s,
						billing: s.billing?.map((c, cIndex) => {
							if (cIndex === chargeIndex) return { ...c, standardRate: value };
							return c;
						})
					};
				return s;
			})
		});
	};

	const onOtherNonCoveredFees = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(localClaim);
		workingCopyClone.otherNonCoveredFees = value;
		setLocalClaim(workingCopyClone);
	};

	const onOtherNonCoveredServicesHours = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(localClaim);
		workingCopyClone.otherNonCoveredHours = value;
		setLocalClaim(workingCopyClone);
	};

	/** Initial list of services and if any are hourly */
	const [serviceOptions, hasHourlyService] = useMemo(() => {
		let hasHourly = false;
		const options = localClaim.claimServices.map((item) => {
			const benefit = item.legalBenefitId ? getLegalBenefit(item.legalBenefitId) : undefined;
			const isHourly = benefit?.billingType === BillingType.Hourly;
			if (isHourly) {
				hasHourly = true;
			}
			// Service id should always be defined before getting to this step
			return benefit ? `${benefit.benefitTitle} ${benefit.matterBillingCode} for ${item.serviceProvidedFor ?? ""}` : "";
		});
		return [options, hasHourly];
	}, [localClaim, localBenefits]);

	/** Update local claim and recalculate total costs when charges change */
	useEffect(() => {
		const workingCopyClone = cloneDeep(localClaim);

		let hoursTotal = currency(0);
		let networkCostTotal = currency(0);
		let standardCostTotal = currency(0);
		let isBillingUpdated = false;
		workingCopyClone.claimServices
			.flatMap((service) => {
				// Initialize all services to have at least one charge, if not in admin mode
				if (service.billing?.length) {
					return service.billing;
				} else {
					const benefit = service.legalBenefitId ? getLegalBenefit(service.legalBenefitId) : undefined;
					if (!benefit) {
						return [];
					}
					const isHourly = benefit.billingType === BillingType.Hourly;
					// Only inject billing if not in admin mode, or admin mode for an non-hourly benefit
					if (!isInAdminMode || (isInAdminMode && !isHourly)) {
						isBillingUpdated = true;
						service.billing = [
							{
								type: isHourly ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.Flat,
								discountedRate: isHourly ? networkRate : benefit.totalAmountCap,
								standardRate: undefined,
								hours: isHourly ? "" : undefined,
								id: undefined,
								serviceId: service.serviceId
							}
						];
						return service.billing;
					} else {
						return [];
					}
				}
			})
			.forEach((charge) => {
				if (charge) {
					if (charge.type === "flat") {
						if (charge.discountedRate) {
							networkCostTotal = currency(networkCostTotal).add(currency(charge.discountedRate));
						}
						if (charge.standardRate) {
							standardCostTotal = currency(standardCostTotal).add(currency(charge.standardRate));
						}
					}
					if (charge.type !== "flat") {
						if (charge.hours) {
							hoursTotal = currency(hoursTotal).add(charge.hours);
						}
						if (charge.discountedRate && charge.hours) {
							networkCostTotal = currency(networkCostTotal).add(currency(charge.discountedRate).multiply(charge.hours));
						}
						if (charge.standardRate && charge.hours) {
							standardCostTotal = currency(standardCostTotal).add(currency(charge.standardRate).multiply(charge.hours));
						}
					}
				}
			});
		setTotalHours(hoursTotal.toString());
		setTotalNetworkCost(networkCostTotal.format({ symbol: "" }));
		setTotalStandardCost(standardCostTotal.format({ symbol: "" }));
		if (isBillingUpdated) {
			setLocalClaim(workingCopyClone);
		}
	}, [localClaim, localBenefits]);

	/** Recalculate total sums when totals change */
	useEffect(() => {
		let claimPlusNonCoveredItemsTotal = currency(totalNetworkCost ?? 0);
		let marketValueTotal = currency(totalStandardCost ?? 0);

		let nonCoveredCosts = currency(0);
		if (localClaim.otherNonCoveredFees) {
			nonCoveredCosts = currency(nonCoveredCosts).add(localClaim.otherNonCoveredFees);
		}
		if (localClaim.otherNonCoveredHours) {
			nonCoveredCosts = currency(nonCoveredCosts).add(localClaim.otherNonCoveredHours);
		}

		claimPlusNonCoveredItemsTotal = currency(claimPlusNonCoveredItemsTotal).add(nonCoveredCosts);
		marketValueTotal = currency(marketValueTotal).add(nonCoveredCosts);

		// If local claim is not updated, update there as well
		if (
			localClaim.billingtotal !== marketValueTotal.format({ symbol: "" }) ||
			localClaim.billingAdditionalFees !== claimPlusNonCoveredItemsTotal.format({ symbol: "" })
		) {
			setLocalClaim({
				...localClaim,
				billingtotal: marketValueTotal.value.toFixed(2),
				billingAdditionalFees: claimPlusNonCoveredItemsTotal.value.toFixed(2)
			});
		}
	}, [localClaim, totalNetworkCost, totalStandardCost]);

	return (
		<Box>
			<TableContainer overflowX="auto">
				<Table variant="unstyled" size="xs">
					<Thead backgroundColor="gray.300">
						<Tr h="44px">
							<Th style={styles.tableHeaderCell} borderLeftRadius="4px" pl={2} maxW={{ base: "150px", md: "200px" }}>
								Benefit Charges
							</Th>
							{hasHourlyService && (
								<>
									<Th w="83px" style={styles.tableHeaderCell} maxW={{ base: "100px", md: "150px" }}>
										Provider Type
									</Th>
									<Th style={styles.tableHeaderCell} maxW={{ base: "80px", md: "120px" }}>
										Hours
									</Th>
								</>
							)}
							<Th maxW={{ base: "100px", md: "150px" }} style={styles.tableHeaderCell}>
								Network Rate
							</Th>
							<Th
								maxW={{ base: "100px", md: "150px" }}
								style={styles.tableHeaderCell}
								borderRightRadius={!hasHourlyService ? "4px" : "0px"}>
								Standard Rate&nbsp;
								<Tooltip
									label="Standard hourly rate that would be charged to a client with no Legal Plan."
									placement="bottom">
									<span>
										<MdInfoOutline style={{ display: "inline-block", fontSize: "16px", verticalAlign: "bottom" }} />
									</span>
								</Tooltip>
							</Th>
							{hasHourlyService && (
								<>
									<Th style={styles.tableHeaderCell} maxW={{ base: "80px", md: "120px" }}>
										Total
									</Th>
									<Th style={styles.tableHeaderCell} p="0px !important" borderRightRadius="4px"></Th>
								</>
							)}
						</Tr>
					</Thead>
					<Tbody>
						{localClaim.claimServices.map((service, serviceIndex) => {
							const serviceBenefit = service.legalBenefitId ? getLegalBenefit(service.legalBenefitId) : undefined;
							const serviceTotalAmount =
								service.billing?.reduce((acc, i) => acc + parseFloat(i.totalAmount ?? "0"), 0) ?? 0;
							return service.billing?.length
								? service.billing.map((charge, chargeIndex, charges) => (
										<>
											<Tr height="38px">
												<Td style={styles.tableBodyCell} pr={3}>
													<Text pl={2} whiteSpace="break-spaces">
														{chargeIndex === 0 && serviceOptions[serviceIndex]}
													</Text>
												</Td>
												{hasHourlyService && (
													<>
														<Td
															style={styles.tableBodyCell}
															pr={3}
															width={charge.type !== ClaimServiceBillingType.Flat ? "40px" : "auto"}>
															{charge.type !== ClaimServiceBillingType.Flat ? (
																<DetailField
																	type="select"
																	fontSize="1rem"
																	variant="flushed"
																	minWidth="96px"
																	marginBottom="0px"
																	borderRadius="0"
																	isDeleteable={true}
																	isEdit={true}
																	displayValue={""}
																	onTextChange={(event) =>
																		onBillingProviderTypeChange(serviceIndex, chargeIndex, event.target.value)
																	}
																	values={{ attorney: "Attorney", paralegal: "Paralegal" }}
																	allowNew={false}
																/>
															) : (
																"N/A"
															)}
														</Td>
														<Td
															style={styles.tableBodyCell}
															pr={3}
															width={charge.type !== ClaimServiceBillingType.Flat ? "40px" : "auto"}>
															{charge.type !== ClaimServiceBillingType.Flat ? (
																<DetailField
																	displayValue="Hours"
																	isEdit={true}
																	variant="flushed"
																	type="decimal"
																	fontSize="1rem"
																	w="80px"
																	value={formatDecimal(charge.hours ?? "")}
																	onDecimalChange={(v) => onHoursChange(serviceIndex, chargeIndex, v)}
																	precision={2}
																/>
															) : (
																"N/A"
															)}
														</Td>
													</>
												)}
												<Td style={styles.tableBodyCell}>
													<DetailField
														displayValue="Network Hourly Rate"
														isEdit={true}
														variant="flushed"
														type="decimal"
														fontSize="1rem"
														maxW="100px"
														minW="80px"
														value={formatMoney(charge.discountedRate ?? "")}
														precision={2}
														isDisabled={true}
													/>
												</Td>
												<Td style={styles.tableBodyCell}>
													<DetailField
														displayValue="Standard Hourly Rate"
														isEdit={true}
														variant="flushed"
														type="decimal"
														fontSize="1rem"
														maxW="100px"
														minW="80px"
														value={formatMoney(charge.standardRate ?? "")}
														onDecimalChange={(v) => onStandardChange(serviceIndex, chargeIndex, v)}
														precision={2}
													/>
												</Td>
												{hasHourlyService && (
													<>
														<Td style={styles.tableBodyCell}>
															<DetailField
																displayValue="Total Amount"
																isEdit={true}
																variant="flushed"
																type="decimal"
																fontSize="1rem"
																maxW="100px"
																minW="80px"
																value={formatMoney(charge.totalAmount ?? "")}
																onDecimalChange={(v) => onTotalChange(serviceIndex, chargeIndex, v)}
																error={
																	serviceBenefit?.totalAmountCap &&
																	serviceTotalAmount > parseFloat(serviceBenefit.totalAmountCap)
																		? `Exceeds service's max combined amount of $${parseFloat(serviceBenefit.totalAmountCap)}`
																		: undefined
																}
																precision={2}
															/>
														</Td>
														<Td style={styles.tableBodyCell} p="0px !important">
															{(chargeIndex !== 0 || isInAdminMode) && (
																<IconButton
																	minW="32px"
																	minH="32px"
																	height="32px"
																	colorScheme="blackAlpha"
																	variant="ghost"
																	aria-label="Remove Charge"
																	onClick={() => onDeleteRow(serviceIndex, chargeIndex)}
																	icon={<MdDelete />}
																/>
															)}
														</Td>
													</>
												)}
											</Tr>
											{charge.type !== ClaimServiceBillingType.Flat && chargeIndex === charges.length - 1 && (
												<Tr>
													<Td colSpan={hasHourlyService ? 6 : 3}>
														<HStack justifyContent="end" mt={5} mb={5}>
															<Button colorScheme="blackAlpha" size="sm" onClick={() => onAddRow(serviceIndex)}>
																Add Charge
															</Button>
														</HStack>
													</Td>
												</Tr>
											)}
										</>
									))
								: localBenefits.length > serviceIndex &&
										localBenefits[serviceIndex].billingType === BillingType.Hourly && (
											<>
												<Tr>
													<Td style={styles.tableBodyCell} pr={3}>
														<Text pl={2} whiteSpace="break-spaces">
															{serviceOptions[serviceIndex]}
														</Text>
													</Td>
													<Td colSpan={5}>
														<Text textAlign="right" color="orange.500" fontStyle="italic">
															Each service must have at least one charge
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td colSpan={hasHourlyService ? 6 : 3}>
														<HStack justifyContent="end" mt={5} mb={5}>
															<Button colorScheme="blackAlpha" size="sm" onClick={() => onAddRow(serviceIndex)}>
																Add Charge
															</Button>
														</HStack>
													</Td>
												</Tr>
											</>
										);
						})}
					</Tbody>
				</Table>
			</TableContainer>

			<HStack
				mt={4}
				spacing={4}
				flexDirection={{ base: "column", md: "row" }}
				alignItems={{ base: "stretch", md: "flex-start" }}
				w="100%">
				<Box flex="1">
					<TableContainer overflowX="auto">
						<Table variant="unstyled" size="xs">
							<Thead>
								<Tr h="44px">
									<Th
										backgroundColor="gray.300"
										style={styles.tableHeaderCell}
										borderLeftRadius="4px"
										borderRightRadius="4px"
										pl={2}>
										Other Charges
									</Th>
									<Th w={3}></Th>
									<Th backgroundColor="gray.300" style={styles.tableHeaderCell} borderRadius="4px" pl={2}>
										Totals
									</Th>
								</Tr>
							</Thead>
							<Tbody>
								<Tr>
									<Td verticalAlign="top">
										<TableContainer>
											<Table variant="unstyled" size="xs">
												<Tbody>
													<Tr>
														<Td style={styles.tableBodyCell} pl={2} pr={3}>
															Other Non-Covered Charges
														</Td>
														<Td style={styles.tableBodyCell} pr={3}>
															<DetailField
																displayValue="Costs"
																isEdit={true}
																type="decimal"
																variant="flushed"
																fontSize="1rem"
																maxW="100px"
																minW="80px"
																value={formatMoney(localClaim.otherNonCoveredFees ?? "")}
																onDecimalChange={onOtherNonCoveredFees}
																precision={2}
															/>
														</Td>
													</Tr>
													<Tr>
														<Td style={styles.tableBodyCell} pl={2} pr={3} rowSpan={2}>
															Non-Covered Services/Hours Shown on Invoice
														</Td>
														<Td style={styles.tableTotalValue} pr={3} rowSpan={2}>
															<DetailField
																displayValue="Non-covered services/hours shown on invoice"
																isEdit={true}
																type="decimal"
																variant="flushed"
																fontSize="1rem"
																maxW="100px"
																minW="80px"
																value={formatMoney(localClaim.otherNonCoveredHours ?? "")}
																onDecimalChange={onOtherNonCoveredServicesHours}
																precision={2}
															/>
														</Td>
													</Tr>
												</Tbody>
											</Table>
										</TableContainer>
									</Td>
									<Td></Td>
									<Td verticalAlign="top">
										<TableContainer>
											<Table variant="unstyled" size="xs">
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Total Hours
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															{totalHours}
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Total Network Cost
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															${totalNetworkCost}
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Total Standard Cost{" "}
														<Tooltip
															label="Total attorney and paralegal charges for non-Legal Plan members at standard hourly rates."
															placement="bottom">
															<span>
																<MdInfoOutline
																	style={{
																		display: "inline-block",
																		fontSize: "16px",
																		verticalAlign: "middle",
																		marginBottom: "2px"
																	}}
																/>
															</span>
														</Tooltip>
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															${totalStandardCost}
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Claim + Non-Covered Items
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															{currency(localClaim.billingAdditionalFees ?? "0").format()}
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Market Value{" "}
														<Tooltip
															label="Shows the total value of the services if the client did not have a Legal Plan."
															placement="bottom">
															<span>
																<MdInfoOutline
																	style={{
																		display: "inline-block",
																		fontSize: "16px",
																		verticalAlign: "middle",
																		marginBottom: "2px"
																	}}
																/>
															</span>
														</Tooltip>
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															{currency(localClaim.billingtotal ?? "0").format()}
														</Text>
													</Td>
												</Tr>
											</Table>
										</TableContainer>
									</Td>
								</Tr>
							</Tbody>
						</Table>
					</TableContainer>
				</Box>
			</HStack>

			{!isInAdminMode && (
				<Box mt={4}>
					<StepperFooter
						hasPreviousStep={true}
						hasNextStep={true}
						isNextDisabled={!!validationError}
						nextTooltip={validationError}
						isSubmit={false}
						onNext={() => handleNextClick()}
						onPrevious={() => handlePreviousClick()}
					/>
				</Box>
			)}
		</Box>
	);
};

const styles: { [id: string]: CSSProperties } = {
	tableHeaderCell: {
		whiteSpace: "break-spaces",
		lineHeight: "1rem",
		textTransform: "none",
		fontSize: "1rem",
		fontWeight: "500",
		paddingRight: "10px",
		paddingTop: "4px",
		paddingBottom: "8px",
		color: "gray.800"
	},
	tableBodyCell: {
		verticalAlign: "bottom",
		whiteSpace: "break-spaces"
	},
	tableTotalLabel: {
		verticalAlign: "middle",
		fontWeight: 500
	},
	tableTotalValue: {
		textAlign: "right"
	}
};

export default Billing;
