import { FunctionComponent, ReactElement, useCallback, useEffect, useState } from "react";
import { Claim, ClaimService, ClaimServiceBilling, ClaimServiceBillingRate } from "../../../utils/types";
import { Button, HStack, Divider } from "@chakra-ui/react";
import { cloneDeep } from "lodash";

import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";

import { ClaimServiceProvidedFor, emptyFunc } from "../../../utils/consts";

import currency from "currency.js";
import { MdDelete, MdAdd } from "react-icons/md";
import { BillingProviderType } from "../../../utils/api/protos/messages/claims.message_pb";

interface BillingProps {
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

const Billing: FunctionComponent<BillingProps> = (props: BillingProps): ReactElement => {
	const { claimsData, handleClaimUpdate, handleStepPrevious } = props;

	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);

	// useEffect to call RPC that loads billing type info for services (lg_policy_id + matter_billing_code)

	// hourly billing implementation

	const [totalHours, setTotalHours] = useState<string>("");
	const [totalNetworkCost, setTotalNetworkCost] = useState<string>("");
	const [totalStandardCost, setTotalStandardCost] = useState<string>("");
	const [claimPlusNonCoveredItems, setClaimPlusNonCoveredItems] = useState<string>("");
	const [marketValue, setMarketValue] = useState<string>("");

	const [otherNonCoveredFees, setOtherNonCoveredFees] = useState<string>("");
	const [otherNonCoveredServicesHours, setOtherNonCoveredServicesHours] = useState<string>("");

	const [attorneyOrParalegal, setAttorneyOrParalegal] = useState<Array<BillingProviderType>>([
		BillingProviderType.ATTORNEY
	]);
	const [hours, setHours] = useState<Array<string>>([]);
	const [networkHourlyRate, setNetworkHourlyRate] = useState<Array<string>>([]);
	const [standardHourlyRate, setStandardHourlyRate] = useState<Array<string>>([]);

	const parseMoney = (val: string) => val.replace(/^\$/, "");
	const formatMoney = (val: string) => (val.length ? `$` + val : "");
	const parseProviderType = (val: BillingProviderType) => {
		if (val === BillingProviderType.ATTORNEY) return "Attorney";
		return "Paralegal";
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
		// if (legalBenefit && serviceProvidedFor && workingCopy.claimId) {
		// 	workingCopyClone.claimServices.push({
		// 		legalBenefitId: legalBenefit.id,
		// 		claimId: workingCopy.claimId,
		// 		serviceProvidedFor,
		// 		documents: []
		// 	});

		// 	setWorkingCopy(workingCopyClone);
		// }
		handleClaimUpdate(workingCopyClone);
	};

	const onDisabledAddHourlyRow = (svcIdx: number) => {
		if (networkHourlyRate[svcIdx] && standardHourlyRate[svcIdx] && hours[svcIdx]) return false;
		return true;
	};

	const onAddHourlyRow = (svcIdx: number) => {
		if (workingCopy.claimId && workingCopy.claimServices.length) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			let rates: ClaimServiceBillingRate = {
				discountedRate: networkHourlyRate[svcIdx],
				standardRate: standardHourlyRate[svcIdx],
				hours: hours[svcIdx]
			};
			let newBillingItem: ClaimServiceBilling = {};
			if (attorneyOrParalegal[svcIdx] === BillingProviderType.ATTORNEY) {
				newBillingItem.hourly = {
					attorney: rates
				};
			} else {
				newBillingItem.hourly = {
					paralegal: rates
				};
			}
			if (workingCopyClone.claimServices[0].billing) {
				workingCopyClone.claimServices[0].billing?.push(newBillingItem);
			} else {
				workingCopyClone.claimServices[0].billing = [newBillingItem];
			}
			setWorkingCopy(workingCopyClone);

			// blank form
			const nextNetworkHourlyRate = [...networkHourlyRate.slice(0, svcIdx), "", ...networkHourlyRate.slice(svcIdx)];
			setNetworkHourlyRate(nextNetworkHourlyRate);

			const nextStandardHourlyRate = [...standardHourlyRate.slice(0, svcIdx), "", ...standardHourlyRate.slice(svcIdx)];
			setStandardHourlyRate(nextStandardHourlyRate);

			const nextHours = [...hours.slice(0, svcIdx), "", ...hours.slice(svcIdx)];
			setHours(nextHours);
		}
	};

	const onDeleteHourlyRow = (svcIdx: number, billingIdx: number) => {
		if (workingCopy.claimId && workingCopy.claimServices.length) {
			const workingCopyClone: Claim = cloneDeep(workingCopy);
			workingCopyClone.claimServices[svcIdx].billing?.splice(billingIdx, 1);
			setWorkingCopy(workingCopyClone);
		}
	};

	const onBillingProviderTypeChange = (value: string, svcIdx: number) => {
		const provider = value === "attorney" ? BillingProviderType.ATTORNEY : BillingProviderType.PARALEGAL;
		const nextAttorneyOrParalegal = [
			...attorneyOrParalegal.slice(0, svcIdx),
			provider,
			...attorneyOrParalegal.slice(svcIdx)
		];
		setAttorneyOrParalegal(nextAttorneyOrParalegal);
	};

	const onHoursChange = (value: string, svcIdx: number) => {
		const nextHours = [...hours.slice(0, svcIdx), value, ...hours.slice(svcIdx)];
		setHours(nextHours);
	};

	const onNetworkHourlyChange = (value: string, svcIdx: number) => {
		const nextNetworkHourlyRate = [
			...networkHourlyRate.slice(0, svcIdx),
			parseMoney(value),
			...networkHourlyRate.slice(svcIdx)
		];
		setNetworkHourlyRate(nextNetworkHourlyRate);
	};

	const onStandardHourlyChange = (value: string, svcIdx: number) => {
		const nextStandardHourlyRate = [
			...standardHourlyRate.slice(0, svcIdx),
			parseMoney(value),
			...standardHourlyRate.slice(svcIdx)
		];
		setStandardHourlyRate(nextStandardHourlyRate);
	};

	const onOtherNonCoveredFees = (value: string) => {
		setOtherNonCoveredFees(value);
	};

	const onOtherNonCoveredServicesHours = (value: string) => {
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
						networkCostTotal = currency(networkCostTotal)
							.add(billingItem.hourly?.attorney?.discountedRate)
							.multiply(billingItem.hourly?.attorney?.hours);
					if (billingItem.hourly?.attorney?.standardRate && billingItem.hourly?.attorney?.hours)
						standardCostTotal = currency(standardCostTotal)
							.add(billingItem.hourly?.attorney?.standardRate)
							.multiply(billingItem.hourly?.attorney?.hours);
				} else if (billingItem.hourly?.paralegal) {
					if (billingItem.hourly?.paralegal?.hours)
						hoursTotal = currency(hoursTotal).add(billingItem.hourly?.paralegal?.hours);
					if (billingItem.hourly?.paralegal?.discountedRate && billingItem.hourly?.paralegal?.hours)
						networkCostTotal = currency(networkCostTotal)
							.add(billingItem.hourly?.paralegal?.discountedRate)
							.multiply(billingItem.hourly?.paralegal?.hours);
					if (billingItem.hourly?.paralegal?.standardRate && billingItem.hourly?.paralegal?.hours)
						standardCostTotal = currency(standardCostTotal)
							.add(billingItem.hourly?.paralegal?.standardRate)
							.multiply(billingItem.hourly?.paralegal?.hours);
				}
			});
		});
		setTotalHours(hoursTotal.toString());
		setTotalNetworkCost(networkCostTotal.format());
		setTotalStandardCost(standardCostTotal.format());
	}, [workingCopy]);

	useEffect(() => {
		if (totalNetworkCost && totalStandardCost && otherNonCoveredFees && otherNonCoveredServicesHours) {
			const nonCoveredCosts = currency(otherNonCoveredFees).add(otherNonCoveredServicesHours);
			setClaimPlusNonCoveredItems(currency(totalNetworkCost).add(nonCoveredCosts).format());
			setMarketValue(currency(totalStandardCost).add(nonCoveredCosts).format());
		}
	}, [totalNetworkCost, totalStandardCost, otherNonCoveredFees, otherNonCoveredServicesHours]);

	// @TODO: for each service render a <DataCard> where title is the service's info. Test out using an accordion, so it's collapsible.

	return (
		<>
			<DataCard
				editHandler={(isEnabled: boolean) => {}}
				header="Hourly Billing"
				isEditMode={true}
				isFormValid={() => true}
				onEditConfirm={() => emptyFunc()}
				isEditable={false}>
				{(areContentsEditable: boolean) => (
					<>
						{workingCopy.claimServices.map((svc: ClaimService, svcIdx: number) => (
							<>
								{svc.billing?.map((billingItem, billingIdx) => (
									<HStack spacing={12} justifyContent={"space-between"}>
										<DetailField
											displayValue={parseProviderType(
												billingItem.hourly?.attorney ? BillingProviderType.ATTORNEY : BillingProviderType.PARALEGAL
											)}
											isEdit={false}
											type="string"
										/>
										<DetailRow label="Hours" labelWidth="auto" key={`${svcIdx}-${billingIdx}`}>
											<DetailField
												displayValue={billingItem.hourly?.attorney?.hours || billingItem.hourly?.paralegal?.hours}
												isEdit={false}
												type="decimal"
											/>
										</DetailRow>
										<DetailRow label="Network Rate" labelWidth="auto" key={`${svcIdx}-${billingIdx}`}>
											<DetailField
												displayValue={
													billingItem.hourly?.attorney?.discountedRate || billingItem.hourly?.paralegal?.discountedRate
												}
												isEdit={false}
												type="decimal"
											/>
										</DetailRow>
										<DetailRow label="Standard Rate" labelWidth="auto" key={`${svcIdx}-${billingIdx}`}>
											<DetailField
												displayValue={
													billingItem.hourly?.attorney?.standardRate || billingItem.hourly?.paralegal?.standardRate
												}
												isEdit={false}
												type="decimal"
											/>
										</DetailRow>
										<Button onClick={() => onDeleteHourlyRow(svcIdx, billingIdx)} leftIcon={<MdDelete />}>
											Remove
										</Button>
									</HStack>
								))}
								<HStack spacing={12} justifyContent={"space-between"}>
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
									<DetailRow label="Hours" labelWidth="auto" key={`a1-${svcIdx}`}>
										<DetailField
											displayValue="Hours"
											isEdit={true}
											type="decimal"
											value={hours[svcIdx] ?? ""}
											onDecimalChange={(v) => onHoursChange(v, svcIdx)}
										/>
									</DetailRow>
									<DetailRow label="Network Rate" labelWidth="auto" key={`a2-${svcIdx}`}>
										<DetailField
											displayValue="Network Hourly Rate"
											isEdit={true}
											type="decimal"
											value={formatMoney(networkHourlyRate[svcIdx] ?? "")}
											onDecimalChange={(v) => onNetworkHourlyChange(v, svcIdx)}
											precision={2}
										/>
									</DetailRow>
									<DetailRow label="Standard Rate" labelWidth="auto" key={`a3-${svcIdx}`}>
										<DetailField
											displayValue="Standard Hourly Rate"
											isEdit={true}
											type="decimal"
											value={formatMoney(standardHourlyRate[svcIdx] ?? "")}
											onDecimalChange={(v) => onStandardHourlyChange(v, svcIdx)}
											precision={2}
										/>
									</DetailRow>
									<Button
										onClick={() => onAddHourlyRow(svcIdx)}
										leftIcon={<MdAdd />}
										isDisabled={onDisabledAddHourlyRow(svcIdx)}>
										Add
									</Button>
								</HStack>
							</>
						))}
						<Divider margin={4} />
						<HStack spacing={12} marginTop={4} justifyContent={"space-between"}>
							<DetailRow label="Total Hours" key="1">
								<DetailField displayValue={totalHours} isEdit={false} type="decimal" />
							</DetailRow>
							<DetailRow label="Total Network Cost" key="2">
								<DetailField displayValue={totalNetworkCost} isEdit={false} type="decimal" />
							</DetailRow>
							<DetailRow label="Total Standard Cost" key="3">
								<DetailField displayValue={totalStandardCost} isEdit={false} type="decimal" />
							</DetailRow>
						</HStack>
						<Divider margin={4} />
						<HStack spacing={12} marginTop={4}>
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
							<DetailRow label="Non-covered services/hours shown on invoice" key="1">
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
						<Divider margin={4} />
						<HStack spacing={12} marginTop={4}>
							<DetailRow label="Claim + Non-covered items" key="1">
								<DetailField displayValue={claimPlusNonCoveredItems} isEdit={false} type="decimal" />
							</DetailRow>
							<DetailRow label="Market Value" key="2">
								<DetailField displayValue={marketValue} isEdit={false} type="decimal" />
							</DetailRow>
						</HStack>
					</>
				)}
			</DataCard>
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
