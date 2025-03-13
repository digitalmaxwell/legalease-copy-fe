import {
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
	Tr,
	Box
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
import { getEnvValue } from "../../../utils/helpers";

// Types
import { Claim, ClaimService, ClaimServiceBilling, ClaimServiceBillingType, LegalBenefit } from "../../../utils/types";

// Context
import { useClaim } from "../../../context-providers/claims-provider";
import { deleteBillings } from "../../../utils/api/claims";

interface BillingProps {
	/**
	 * Delegate to handle logic when User clicks the Previous button
	 * @returns void
	 */
	handleStepPrevious: () => void;
	handleStepClick: (index: number) => void;
	currentStep: number;
}

const Billing: FunctionComponent<BillingProps> = (props: BillingProps): ReactElement => {
	const { handleStepPrevious, handleStepClick, currentStep } = props;

	const formatDecimal = (val: string) => {
		return val !== "0" && val.length ? val : "";
	};

	const formatMoney = (val: string) => {
		return val !== "0" && val.length ? `$` + val : "";
	};

	const networkRate = formatDecimal(getEnvValue(EnvKeys.NetworkRate));

	const getLegalBenefit = (id: number): LegalBenefit | undefined => {
		return benefits.find((benefitItem: LegalBenefit) => benefitItem.id === id);
	};

	const initializeCharges = () => {
		return claim.claimServices.reduce(
			(obj, service) => {
				const benefit = getLegalBenefit(service.legalBenefitId);
				const isHourly = benefit?.billingType === BillingType.Hourly;
				if (service.serviceId && service.billing?.length) {
					// Ensure discounted rates are initialized
					obj[service.serviceId] = service.billing.map((billing) => ({
						...billing,
						discountedRate: isHourly ? billing.discountedRate ?? networkRate : benefit?.totalAmountCap
					}));
				} else if (service.serviceId) {
					obj[service.serviceId] = [
						{
							type: isHourly ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.Flat,
							discountedRate: isHourly ? networkRate : benefit?.totalAmountCap,
							standardRate: undefined,
							hours: isHourly ? "" : undefined,
							id: undefined,
							serviceId: service.serviceId
						}
					] as Partial<ClaimServiceBilling>[];
				}
				return obj;
			},
			{} as { [serviceId: number]: Partial<ClaimServiceBilling>[] }
		);
	};

	const { claim, localClaim, benefits, setLocalClaim, handleClaimUpsert } = useClaim();

	const [totalHours, setTotalHours] = useState<string>("");
	const [totalNetworkCost, setTotalNetworkCost] = useState<string>("");
	const [totalStandardCost, setTotalStandardCost] = useState<string>("");
	const [claimPlusNonCoveredItems, setClaimPlusNonCoveredItems] = useState<string>("");
	const [marketValue, setMarketValue] = useState<string>("");
	const [claimCharges, setClaimCharges] = useState<{ [serviceId: number]: Partial<ClaimServiceBilling>[] }>({});

	const [otherNonCoveredFees, setOtherNonCoveredFees] = useState<string>(claim.otherNonCoveredFees ?? "");
	const [otherNonCoveredServicesHours, setOtherNonCoveredServicesHours] = useState<string>(
		claim.otherNonCoveredHours ?? ""
	);

	/**
	 * Determines whether the "Next" button is disabled
	 * Condition is that working copy is different than original
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		return !Object.values(claimCharges)
			.flatMap((item) => item)
			.every(
				(charge) =>
					charge.discountedRate && charge.standardRate && charge.type && (charge.type === "flat" || charge.hours)
			);
	};

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = async () => {
		const workingCopyClone = cloneDeep(localClaim);
		const claimChargesClone = cloneDeep(claimCharges);

		workingCopyClone.claimServices?.forEach((service) => {
			if (service.serviceId) {
				service.billing = claimChargesClone[service.serviceId] as ClaimServiceBilling[];
			}
		});

		let isSuccess = await handleClaimUpsert(workingCopyClone);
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
			const claimChargesClone = cloneDeep(claimCharges);

			workingCopyClone.claimServices?.forEach((service) => {
				if (service.serviceId) {
					service.billing = claimChargesClone[service.serviceId] as ClaimServiceBilling[];
					// Inject any missing billing values with 0
					if (service.billing) {
						for (const billingItem of service.billing) {
							if (!billingItem.discountedRate) {
								billingItem.discountedRate = "0.00";
							}
							if (!billingItem.standardRate) {
								billingItem.standardRate = "0.00";
							}
							if (billingItem.type !== ClaimServiceBillingType.Flat && !billingItem.hours) {
								billingItem.hours = "0.00";
							}
						}
					}
				}
			});

			setLocalClaim(workingCopyClone);
			handleStepPrevious();
		} catch (e) {
			console.log("error in previous click", e);
		}
	};

	const onDeleteRow = async (serviceId: number, chargeIndex: number) => {
		try {
			// Extract the charge to be deleted before updating state
			const charge = claimCharges[serviceId]?.[chargeIndex];
			if (!charge) {
				console.warn(`Charge not found for serviceId ${serviceId} and index ${chargeIndex}`);
				return;
			}

			const { claimId, id: billingId } = charge;

			// Update state to remove the deleted charge
			setClaimCharges((prevCharges) => ({
				...prevCharges,
				[serviceId]: prevCharges[serviceId]?.filter((_, index) => index !== chargeIndex)
			}));

			// Perform the delete operation
			if (claimId && billingId) {
				await deleteBillings(claimId, [billingId]);
			}
		} catch (error) {
			console.error("Error deleting billing:", error);
		}
	};

	const onAddRow = (service: ClaimService) => {
		const benefit = getLegalBenefit(service.legalBenefitId);
		const isHourly = benefit?.billingType === BillingType.Hourly;
		setClaimCharges({
			...claimCharges,
			[service.serviceId!]: claimCharges[service.serviceId!]?.concat({
				type: isHourly ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.Flat,
				discountedRate: networkRate,
				standardRate: undefined,
				hours: undefined,
				serviceId: service.serviceId
			})
		});
	};

	const onBillingProviderTypeChange = (serviceId: number, index: number, value: string) => {
		setClaimCharges({
			...claimCharges,
			[serviceId]: claimCharges[serviceId].map((item, i) =>
				i === index
					? {
							...item,
							type:
								value === "attorney" ? ClaimServiceBillingType.HourlyAttorney : ClaimServiceBillingType.HourlyParalegal
						}
					: item
			)
		});
	};

	const onHoursChange = (serviceId: number, index: number, value: string) => {
		setClaimCharges({
			...claimCharges,
			[serviceId]: claimCharges[serviceId].map((item, i) =>
				i === index
					? {
							...item,
							hours: value
						}
					: item
			)
		});
	};

	const onStandardChange = (serviceId: number, index: number, value: string) => {
		setClaimCharges({
			...claimCharges,
			[serviceId]: claimCharges[serviceId].map((item, i) =>
				i === index
					? {
							...item,
							standardRate: value !== "" && value !== "0" ? value : undefined
						}
					: item
			)
		});
	};

	const onOtherNonCoveredFees = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(localClaim);
		workingCopyClone.otherNonCoveredFees = value;
		setLocalClaim(workingCopyClone);
		setOtherNonCoveredFees(value);
	};

	const onOtherNonCoveredServicesHours = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(localClaim);
		workingCopyClone.otherNonCoveredHours = value;
		setLocalClaim(workingCopyClone);
		setOtherNonCoveredServicesHours(value);
	};

	/** Initial list of services and if any are hourly */
	const [serviceOptions, hasHourlyService] = useMemo(() => {
		let hasHourly = false;
		const options = localClaim.claimServices.reduce(
			(obj, item) => {
				const benefit = getLegalBenefit(item.legalBenefitId);
				const isHourly = benefit?.billingType === BillingType.Hourly;
				if (isHourly) {
					hasHourly = true;
				}
				// Service id should always be defined before getting to this step
				if (item.serviceId) {
					obj[item.serviceId.toString()] = benefit
						? `${benefit.benefitTitle} ${benefit.matterBillingCode} for ${item.serviceProvidedFor}`
						: " ";
				}
				return obj;
			},
			{ "": "" } as Record<string, string>
		);
		return [options, hasHourly];
	}, [benefits]);

	/** Update local claim and recalculate total costs when charges change */
	useEffect(() => {
		const workingCopyClone = cloneDeep(localClaim);
		const claimChargesClone = cloneDeep(claimCharges);
		workingCopyClone.claimServices?.forEach((service) => {
			if (service.serviceId) {
				service.billing = claimChargesClone[service.serviceId] as ClaimServiceBilling[];
			}
		});
		setLocalClaim(workingCopyClone);

		let hoursTotal = currency(0);
		let networkCostTotal = currency(0);
		let standardCostTotal = currency(0);
		Object.values(claimCharges)
			.flatMap((item) => item)
			.forEach((charge) => {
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
			});
		setTotalHours(hoursTotal.toString());
		setTotalNetworkCost(networkCostTotal.format());
		setTotalStandardCost(standardCostTotal.format());
	}, [claimCharges]);

	// useEffect to initialize claimCharges
	// Automatically reset claimCharges whenever claim changes
	useEffect(() => {
		setClaimCharges(initializeCharges());
	}, [claim, benefits]);

	/** Recalculate total sums when totals change */
	useEffect(() => {
		let claimPlusNonCoveredItemsTotal = currency(totalNetworkCost ?? 0);
		let marketValueTotal = currency(totalStandardCost ?? 0);

		let nonCoveredCosts = currency(0);
		if (otherNonCoveredFees) {
			nonCoveredCosts = currency(nonCoveredCosts).add(otherNonCoveredFees);
		}
		if (otherNonCoveredServicesHours) {
			nonCoveredCosts = currency(nonCoveredCosts).add(otherNonCoveredServicesHours);
		}

		claimPlusNonCoveredItemsTotal = currency(claimPlusNonCoveredItemsTotal).add(nonCoveredCosts);
		marketValueTotal = currency(marketValueTotal).add(nonCoveredCosts);
		setClaimPlusNonCoveredItems(claimPlusNonCoveredItemsTotal.format());
		setMarketValue(marketValueTotal.format());
	}, [totalNetworkCost, totalStandardCost, otherNonCoveredFees, otherNonCoveredServicesHours]);

	return (
		<Box p={4}>
			<TableContainer overflowX="auto">
				<Table variant="unstyled" size="xs">
					<Thead>
						<Tr>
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
							<Th maxW={{ base: "100px", md: "150px" }} style={styles.tableHeaderCell}>
								Standard Rate&nbsp;
								<Tooltip
									label="Standard hourly rate that would be charged to a client with no Legal Plan."
									placement="bottom">
									<span>
										<MdInfoOutline style={{ display: "inline-block", fontSize: "16px", verticalAlign: "bottom" }} />
									</span>
								</Tooltip>
							</Th>
							{hasHourlyService && <Th style={styles.tableHeaderCell} p="0px !important" borderRightRadius="4px"></Th>}
						</Tr>
					</Thead>
					<Tbody>
						{localClaim.claimServices.map((service) =>
							claimCharges[service.serviceId!]?.map((charge, chargeIndex, charges) => (
								<>
									<Tr>
										<Td style={styles.tableBodyCell} pr={3}>
											<Text pl={2} whiteSpace="break-spaces">
												{chargeIndex === 0 && serviceOptions[charge.serviceId?.toString() ?? ""]}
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
																onBillingProviderTypeChange(service.serviceId!, chargeIndex, event.target.value)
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
															onDecimalChange={(v) => onHoursChange(service.serviceId!, chargeIndex, v)}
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
												onDecimalChange={(v) => onStandardChange(service.serviceId!, chargeIndex, v)}
												precision={2}
											/>
										</Td>
										{hasHourlyService && (
											<Td style={styles.tableBodyCell} p="0px !important">
												{chargeIndex !== 0 && (
													<IconButton
														minW="32px"
														minH="32px"
														height="32px"
														colorScheme="blackAlpha"
														variant="ghost"
														aria-label="Remove Charge"
														onClick={() => onDeleteRow(service.serviceId!, chargeIndex)}
														icon={<MdDelete />}
													/>
												)}
											</Td>
										)}
									</Tr>
									{charge.type !== ClaimServiceBillingType.Flat && chargeIndex === charges.length - 1 && (
										<Tr>
											<Td colSpan={hasHourlyService ? 6 : 3}>
												<HStack justifyContent="end" mt={5} mb={5}>
													<Button colorScheme="blackAlpha" size="sm" onClick={() => onAddRow(service)}>
														Add Charge
													</Button>
												</HStack>
											</Td>
										</Tr>
									)}
								</>
							))
						)}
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
									<Th style={styles.tableHeaderCell} borderLeftRadius="4px" borderRightRadius="4px" pl={2}>
										Other Charges
									</Th>
									<Th w={3}></Th>
									<Th style={styles.tableHeaderCell} borderRadius="4px" pl={2}>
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
																value={formatMoney(otherNonCoveredFees ?? "")}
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
																value={formatMoney(otherNonCoveredServicesHours ?? "")}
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
															{totalNetworkCost}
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
															{totalStandardCost}
														</Text>
													</Td>
												</Tr>
												<Tr>
													<Td style={styles.tableTotalLabel} pl={2} pr={3}>
														Claim + Non-Covered Items
													</Td>
													<Td style={styles.tableTotalValue} pr={3}>
														<Text fontWeight="500" color="orange.500">
															{claimPlusNonCoveredItems}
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
															{marketValue}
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

			<Box mt={4}>
				<StepperFooter
					hasPreviousStep={true}
					hasNextStep={true}
					isNextDisabled={isNextDisabled()}
					isSubmit={false}
					onNext={() => handleNextClick()}
					onPrevious={() => handlePreviousClick()}
				/>
			</Box>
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
		color: "gray.800",
		backgroundColor: "white"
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
