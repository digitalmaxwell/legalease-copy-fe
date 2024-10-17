import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { Claim, ClaimService, ClaimServiceBilling, ClaimServiceBillingRate, LegalBenefit } from "../../../utils/types";
import {
	Button,
	HStack,
	Divider,
	Tooltip,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr,
	Accordion,
	AccordionButton,
	AccordionIcon,
	AccordionItem,
	AccordionPanel,
	Box
} from "@chakra-ui/react";
import { cloneDeep } from "lodash";

import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

import currency from "currency.js";
import { MdDelete, MdAdd, MdInfoOutline } from "react-icons/md";
import { BillingProviderType } from "../../../utils/api/protos/messages/claims.message_pb";
import { BillingType } from "../../../utils/consts";

interface BillingProps {
	/**
	 * Copy of master Claims data object
	 */
	claimsData: Claim;

	/**
	 * Copy of Beneifts data
	 */
	benefitsData: LegalBenefit[];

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

const Billing: FunctionComponent<BillingProps> = (props: BillingProps): ReactElement => {
	const { claimsData, benefitsData, handleClaimUpdate, handleStepPrevious } = props;

	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);

	const [totalHours, setTotalHours] = useState<string>("");
	const [totalNetworkCost, setTotalNetworkCost] = useState<string>("");
	const [totalStandardCost, setTotalStandardCost] = useState<string>("");
	const [claimPlusNonCoveredItems, setClaimPlusNonCoveredItems] = useState<string>("");
	const [marketValue, setMarketValue] = useState<string>("");

	const [otherNonCoveredFees, setOtherNonCoveredFees] = useState<string>(claimsData.otherNonCoveredFees ?? "");
	const [otherNonCoveredServicesHours, setOtherNonCoveredServicesHours] = useState<string>(
		claimsData.otherNonCoveredHours ?? ""
	);

	const [attorneyOrParalegal, setAttorneyOrParalegal] = useState<Array<BillingProviderType>>([
		BillingProviderType.ATTORNEY
	]);
	const [hours, setHours] = useState<Array<string>>([]);
	const [networkRate, setNetworkRate] = useState<Array<string>>([]);
	const [standardRate, setStandardRate] = useState<Array<string>>([]);

	const formatDecimal = (val: string) => {
		return val !== "0" && val.length ? val : "";
	};

	const formatMoney = (val: string) => {
		return val !== "0" && val.length ? `$` + val : "";
	};

	const parseProviderType = (val: BillingProviderType) => {
		if (val === BillingProviderType.PARALEGAL) return "Paralegal";
		return "Attorney";
	};

	const getLegalBenefit = (id: number): LegalBenefit | undefined => {
		return benefitsData.find((benefitItem: LegalBenefit) => benefitItem.id === id);
	};

	/**
	 * Determines whether the "Next" button is disabled
	 * Condition is that working copy is different than original
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		return !workingCopy.claimServices.every((service) => (service.billing ? service.billing.length > 0 : false));
	};

	/**
	 * Handles the logic when the "Next" button is clicked
	 * Upserts Claim and proceeds to next step
	 */
	const handleNextClick = (): void => {
		const workingCopyClone: Claim = cloneDeep(workingCopy);
		handleClaimUpdate(workingCopyClone);
	};

	const onDisabledAddRow = (svcIdx: number) => {
		const legalBenefit = getLegalBenefit(workingCopy.claimServices[svcIdx].legalBenefitId);
		if (legalBenefit?.billingType === BillingType.Hourly) {
			if (networkRate[svcIdx] && standardRate[svcIdx] && hours[svcIdx]) return false;
		} else {
			if (networkRate[svcIdx] && standardRate[svcIdx]) return false;
		}
		return true;
	};

	const onAddRow = (svcIdx: number) => {
		if (workingCopy.claimId && workingCopy.claimServices.length) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			const legalBenefit = getLegalBenefit(workingCopyClone.claimServices[svcIdx].legalBenefitId);
			let rates: ClaimServiceBillingRate = {
				discountedRate: networkRate[svcIdx],
				standardRate: standardRate[svcIdx]
			};
			let newBillingItem: ClaimServiceBilling = {};
			if (legalBenefit?.billingType === BillingType.Hourly) {
				rates.hours = hours[svcIdx];
				if (attorneyOrParalegal[svcIdx] === BillingProviderType.PARALEGAL) {
					newBillingItem.hourly = {
						paralegal: rates
					};
				} else {
					newBillingItem.hourly = {
						attorney: rates
					};
				}
			} else {
				newBillingItem.flat = rates;
			}
			if (workingCopyClone.claimServices[svcIdx].billing) {
				workingCopyClone.claimServices[svcIdx].billing?.push(newBillingItem);
			} else {
				workingCopyClone.claimServices[svcIdx].billing = [newBillingItem];
			}
			setWorkingCopy(workingCopyClone);

			// reset form
			const nextNetworkRate = cloneDeep(networkRate);
			nextNetworkRate[svcIdx] = "";
			setNetworkRate(nextNetworkRate);

			const nextStandardRate = cloneDeep(standardRate);
			nextStandardRate[svcIdx] = "";
			setStandardRate(nextStandardRate);

			const nextHours = cloneDeep(hours);
			nextHours[svcIdx] = "";
			setHours(nextHours);

			const nextBillingProviderType = cloneDeep(attorneyOrParalegal);
			nextBillingProviderType[svcIdx] = BillingProviderType.ATTORNEY;
			setAttorneyOrParalegal(nextBillingProviderType);
		}
	};

	const onDeleteRow = (svcIdx: number, billingIdx: number) => {
		if (workingCopy.claimId && workingCopy.claimServices.length) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			workingCopyClone.claimServices[svcIdx].billing?.splice(billingIdx, 1);
			setWorkingCopy(workingCopyClone);
		}
	};

	const onBillingProviderTypeChange = (value: string, svcIdx: number) => {
		const provider = value === "attorney" ? BillingProviderType.ATTORNEY : BillingProviderType.PARALEGAL;
		const nextAttorneyOrParalegal = cloneDeep(attorneyOrParalegal);
		nextAttorneyOrParalegal[svcIdx] = provider;
		setAttorneyOrParalegal(nextAttorneyOrParalegal);
	};

	const onHoursChange = (value: string, svcIdx: number) => {
		const nextHours = cloneDeep(hours);
		nextHours[svcIdx] = value;
		setHours(nextHours);
	};

	const onNetworkChange = (value: string, svcIdx: number) => {
		const nextNetworkRate = cloneDeep(networkRate);
		nextNetworkRate[svcIdx] = value;
		setNetworkRate(nextNetworkRate);
	};

	const onStandardChange = (value: string, svcIdx: number) => {
		const nextStandardRate = cloneDeep(standardRate);
		nextStandardRate[svcIdx] = value;
		setStandardRate(nextStandardRate);
	};

	const onOtherNonCoveredFees = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(workingCopy);
		workingCopyClone.otherNonCoveredFees = value;
		setWorkingCopy(workingCopyClone);
		setOtherNonCoveredFees(value);
	};

	const onOtherNonCoveredServicesHours = (value: string) => {
		const workingCopyClone: Claim = cloneDeep(workingCopy);
		workingCopyClone.otherNonCoveredHours = value;
		setWorkingCopy(workingCopyClone);
		setOtherNonCoveredServicesHours(value);
	};

	useEffect(() => {
		let hoursTotal = currency(0);
		let networkCostTotal = currency(0);
		let standardCostTotal = currency(0);
		workingCopy.claimServices.map((services) => {
			services.billing?.map((billingItem) => {
				if (billingItem.hourly?.attorney) {
					if (billingItem.hourly?.attorney?.hours)
						hoursTotal = currency(hoursTotal).add(billingItem.hourly?.attorney?.hours);
					if (billingItem.hourly?.attorney?.discountedRate && billingItem.hourly?.attorney?.hours)
						networkCostTotal = currency(networkCostTotal).add(
							currency(billingItem.hourly?.attorney?.discountedRate).multiply(billingItem.hourly?.attorney?.hours)
						);
					if (billingItem.hourly?.attorney?.standardRate && billingItem.hourly?.attorney?.hours)
						standardCostTotal = currency(standardCostTotal).add(
							currency(billingItem.hourly?.attorney?.standardRate).multiply(billingItem.hourly?.attorney?.hours)
						);
				} else if (billingItem.hourly?.paralegal) {
					if (billingItem.hourly?.paralegal?.hours)
						hoursTotal = currency(hoursTotal).add(billingItem.hourly?.paralegal?.hours);
					if (billingItem.hourly?.paralegal?.discountedRate && billingItem.hourly?.paralegal?.hours)
						networkCostTotal = currency(networkCostTotal).add(
							currency(billingItem.hourly?.paralegal?.discountedRate).multiply(billingItem.hourly?.paralegal?.hours)
						);
					if (billingItem.hourly?.paralegal?.standardRate && billingItem.hourly?.paralegal?.hours)
						standardCostTotal = currency(standardCostTotal).add(
							currency(billingItem.hourly?.paralegal?.standardRate).multiply(billingItem.hourly?.paralegal?.hours)
						);
				} else if (billingItem.flat) {
					if (billingItem.flat.discountedRate)
						networkCostTotal = currency(networkCostTotal).add(currency(billingItem.flat.discountedRate));
					if (billingItem.flat.standardRate)
						standardCostTotal = currency(standardCostTotal).add(currency(billingItem.flat.standardRate));
				}
			});
		});
		setTotalHours(hoursTotal.toString());
		setTotalNetworkCost(networkCostTotal.format());
		setTotalStandardCost(standardCostTotal.format());
	}, [workingCopy]);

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

	const isHourlyOnly = workingCopy.claimServices.every((svc) => {
		const currentBenefit = getLegalBenefit(svc.legalBenefitId);
		return currentBenefit?.billingType === BillingType.Hourly;
	});

	return (
		<>
			<Accordion defaultIndex={[0]}>
				{workingCopy.claimServices.map((svc: ClaimService, svcIdx: number) => {
					const currentBenefit = getLegalBenefit(svc.legalBenefitId);
					const isHourly = currentBenefit?.billingType === BillingType.Hourly;
					return (
						<AccordionItem>
							<h2>
								<AccordionButton backgroundColor="#929292">
									<Box as="span" fontSize="16px" fontWeight="500" mx="5" flex="1" textAlign="left">
										{currentBenefit?.benefitTitle ?? `Service ${svcIdx + 1}`}
									</Box>
									{workingCopy.claimServices.length > 1 && <AccordionIcon />}
								</AccordionButton>
							</h2>
							<AccordionPanel pb={4}>
								<TableContainer>
									<Table size="sm">
										<Thead>
											<Tr>
												{isHourly && (
													<>
														<Th>Provider Type</Th>
														<Th>Hours</Th>
													</>
												)}
												<Th>Network Rate</Th>
												<Th>
													Standard Rate{" "}
													<Tooltip
														label="Standard hourly rate that would be charged to a client with no Legal Plan."
														placement="bottom">
														<span>
															<MdInfoOutline
																style={{ display: "inline-block", fontSize: "16px", verticalAlign: "bottom" }}
															/>
														</span>
													</Tooltip>
												</Th>
												<Th>Action</Th>
											</Tr>
										</Thead>
										<Tbody>
											{svc.billing?.map((billingItem, billingIdx) => (
												<Tr>
													{isHourly && (
														<>
															<Td>
																<DetailField
																	displayValue={parseProviderType(
																		billingItem.hourly?.attorney
																			? BillingProviderType.ATTORNEY
																			: BillingProviderType.PARALEGAL
																	)}
																	isEdit={false}
																	type="string"
																/>
															</Td>
															<Td>
																<DetailField
																	displayValue={
																		billingItem.hourly?.attorney?.hours || billingItem.hourly?.paralegal?.hours
																	}
																	isEdit={false}
																	type="decimal"
																/>
															</Td>
														</>
													)}
													<Td>
														<DetailField
															displayValue={`$${isHourly ? billingItem.hourly?.attorney?.discountedRate || billingItem.hourly?.paralegal?.discountedRate : billingItem.flat?.discountedRate}`}
															isEdit={false}
															type="decimal"
														/>
													</Td>
													<Td>
														<DetailField
															displayValue={`$${isHourly ? billingItem.hourly?.attorney?.standardRate || billingItem.hourly?.paralegal?.standardRate : billingItem.flat?.standardRate}`}
															isEdit={false}
															type="decimal"
														/>
													</Td>
													<Td>
														<Button onClick={() => onDeleteRow(svcIdx, billingIdx)} leftIcon={<MdDelete />}>
															Remove
														</Button>
													</Td>
												</Tr>
											))}
											<Tr>
												{isHourly && (
													<>
														<Td>
															<DetailField
																type="select"
																isDeleteable={true}
																isEdit={true}
																displayValue={parseProviderType(attorneyOrParalegal[svcIdx])}
																onTextChange={(event) => onBillingProviderTypeChange(event.target.value, svcIdx)}
																values={{ attorney: "Attorney", paralegal: "Paralegal" }}
																allowNew={false}
																isDisabled={false}
															/>
														</Td>
														<Td>
															<DetailField
																displayValue="Hours"
																isEdit={true}
																type="decimal"
																value={formatDecimal(hours[svcIdx] ?? "")}
																onDecimalChange={(v) => onHoursChange(v, svcIdx)}
																precision={2}
															/>
														</Td>
													</>
												)}
												<Td>
													<DetailField
														displayValue="Network Hourly Rate"
														isEdit={true}
														type="decimal"
														value={formatMoney(networkRate[svcIdx] ?? "")}
														onDecimalChange={(v) => onNetworkChange(v, svcIdx)}
														precision={2}
													/>
												</Td>
												<Td>
													<DetailField
														displayValue="Standard Hourly Rate"
														isEdit={true}
														type="decimal"
														value={formatMoney(standardRate[svcIdx] ?? "")}
														onDecimalChange={(v) => onStandardChange(v, svcIdx)}
														precision={2}
													/>
												</Td>
												<Td>
													<Button
														onClick={() => onAddRow(svcIdx)}
														leftIcon={<MdAdd />}
														isDisabled={onDisabledAddRow(svcIdx)}>
														Add
													</Button>
												</Td>
											</Tr>
										</Tbody>
									</Table>
								</TableContainer>
							</AccordionPanel>
						</AccordionItem>
					);
				})}
			</Accordion>
			<HStack spacing={12} paddingTop={8} paddingBottom={8} justifyContent={"space-around"}>
				{isHourlyOnly && (
					<DetailRow label="Total Hours" key="1">
						<DetailField displayValue={totalHours} isEdit={false} type="decimal" />
					</DetailRow>
				)}
				<DetailRow label="Total Network Cost" key="2">
					<DetailField displayValue={totalNetworkCost} isEdit={false} type="decimal" />
				</DetailRow>
				<DetailRow
					label="Total Standard Cost"
					tooltip="Total attorney and paralegal charges for non-Legal Plan members at standard hourly rates."
					key="3">
					<DetailField displayValue={totalStandardCost} isEdit={false} type="decimal" />
				</DetailRow>
			</HStack>
			<Divider />
			<HStack spacing={12} marginTop={4} marginLeft={12}>
				<DetailRow label="Other Non-Covered Charges" key="1">
					<DetailField
						displayValue="Costs"
						isEdit={true}
						type="decimal"
						value={formatMoney(otherNonCoveredFees ?? "")}
						onDecimalChange={onOtherNonCoveredFees}
						precision={2}
					/>
				</DetailRow>
				<DetailRow label="Non-covered services/hours shown on invoice" key="2">
					<DetailField
						displayValue="Non-covered services/hours shown on invoice"
						isEdit={true}
						type="decimal"
						value={formatMoney(otherNonCoveredServicesHours ?? "")}
						onDecimalChange={onOtherNonCoveredServicesHours}
						precision={2}
					/>
				</DetailRow>
			</HStack>
			<Divider />
			<HStack spacing={12} marginTop={4} marginLeft={12} paddingBottom={8}>
				<DetailRow label="Claim + Non-covered items" key="1">
					<DetailField displayValue={claimPlusNonCoveredItems} isEdit={false} type="decimal" />
				</DetailRow>
				<DetailRow
					label="Market Value"
					tooltip="Shows the total value of the services if the client did not have a Legal Plan."
					key="2">
					<DetailField displayValue={marketValue} isEdit={false} type="decimal" />
				</DetailRow>
			</HStack>
			<StepperFooter
				hasPreviousStep={true}
				hasNextStep={true}
				isNextDisabled={isNextDisabled()}
				isSubmit={false}
				onNext={() => handleNextClick()}
				onPrevious={() => handleStepPrevious()}
			/>
		</>
	);
};

export default Billing;
