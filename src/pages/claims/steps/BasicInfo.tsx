import { FunctionComponent, ReactElement, useCallback, useEffect, useRef, useState } from "react";
import { HStack } from "@chakra-ui/react";
import { MultiValue } from "chakra-react-select";
import { cloneDeep, debounce, isEmpty, set } from "lodash";

// Components
import DataCard from "../../../shared/DataCard/DataCard";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import StickyFooter from "../../../shared/StickyFooter/StickyFooter";
import StepperFooter from "../../../shared/StickyFooter/footers/StepperFooter";
import DatePicker from "../../../shared/DetailElement/Elements/DatePicker";

// Hooks
import useClaimsToast from "../../../hooks/useToast";

// Utils
import { ChakraSelectOption, Claim, GroupSelectOption } from "../../../utils/types";
import { emptyFunc, footerStyles } from "../../../utils/consts";
import { adjustDatePickerOffset } from "../../../utils/helpers";
import { getCase, searchMatchedCases } from "../../../utils/api/cases";
import { Case, CaseSearchResponse, GetCaseResponse } from "../../../utils/api/protos/messages/cases.message_pb";
import {
	Provider,
	ProvidersGetResponse,
	ProvidersSearchResponse
} from "../../../utils/api/protos/messages/providers.message_pb";
import { getProvider, searchProviders } from "../../../utils/api/providers";
import { getPolicyIdByMemberId } from "../../../utils/api/members";
import { RpcError, StatusCode } from "grpc-web";
// Context
import { useClaim } from "../../../context-providers/claims-provider";
import { ClaimPerson } from "../../../utils/api/protos/messages/claims.message_pb";

interface BasicInfoProps {
	handleStepClick: (index: number) => void;
	currentStep: number;
	isAttorney: boolean;
}

enum DatePickerIdentifier {
	DateOfInitialConsultation = "dateOfInitialConsultation",
	FinalDateOfService = "finalDateOfService"
}

/**
 * NewClaim child component to display the "Basic Information" step of new Claim creation
 * @param props typeof: BasicInfoProps
 * @returns ReactElement
 */
const BasicInfo: FunctionComponent<BasicInfoProps> = (props: BasicInfoProps): ReactElement => {
	const { handleStepClick, currentStep, isAttorney } = props;
	const { claim, claimCase, localClaim, setLocalClaim, setLgPolicyId, handleClaimUpsert, handleFetchCase } = useClaim();

	// Refs
	const firstRender = useRef(true);

	// State
	const [dateOfInitialConsultation, setDateOfInitialConsultation] = useState<string>(
		claim?.dateOfInitialConsultation?.toISOString().split("T")[0] ?? ""
	);
	const [finalDateOfService, setFinalDateOfService] = useState<string>(
		claim?.finalDateOfService?.toISOString().split("T")[0] ?? ""
	);
	const [isLoadingPolicy, setIsLoadingPolicy] = useState(false);

	// Case State
	const [caseSelectOptions, setCaseSelectOptions] = useState<Array<GroupSelectOption>>([]);
	const [caseSearchResults, setCaseSearchResults] = useState<Array<Case>>([]);
	const [selectedCaseOption, setSelectedCaseOption] = useState<ChakraSelectOption>();
	const [caseSearchTerm, setCaseSearchTerm] = useState<string>("");
	const [isCaseSearchLoading, setIsCaseSearchLoading] = useState<boolean>(false);
	// Provider State
	const [providerSelectOptions, setProviderSelectOptions] = useState<Array<GroupSelectOption>>([]);
	const [providerSearchResults, setProviderSearchResults] = useState<Array<Provider>>([]);
	const [selectedProviderOption, setSelectedProviderOption] = useState<ChakraSelectOption>();
	const [providerSearchTerm, setProviderSearchTerm] = useState<string>("");
	const [isProviderSearchLoading, setIsProviderSearchLoading] = useState<boolean>(false);

	// Hooks
	const toast = useClaimsToast();
	const debounceCaseSearchHandler = debounce((term: string) => {
		if (firstRender.current === false) {
			// Only trigger search when minimum length is satisfied
			if (term.length >= 3) handleCaseSearch(term);
		}
		// if (firstRender.current) firstRender.current = false;
	}, 1000);
	// Too much unintended behavior if we remove the dependency array and I'm tired of the
	// IDE screaming at me
	// eslint-disable-next-line react-hooks/exhaustive-deps
	const debounceCaseSearch = useCallback((term: string) => debounceCaseSearchHandler(term), []);
	const debounceProviderSearchHandler = debounce((term: string) => {
		if (firstRender.current === false) {
			if (term.length >= 3) handleProviderSearch(term);
		}
		if (firstRender.current) firstRender.current = false;
	}, 1000);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	const debounceProviderSearch = useCallback((term: string) => debounceProviderSearchHandler(term), []);

	/**
	 * Determines whether the Next button is disabled
	 * IE - whether the form is valid or not
	 * @returns boolean
	 */
	const isNextDisabled = (): boolean => {
		return (
			!localClaim.atty ||
			!localClaim.member ||
			isEmpty(localClaim.finalDateOfService.toString()) ||
			isEmpty(localClaim.dateOfInitialConsultation.toString())
		);
	};

	/**
	 * Helper function to format the displayed text for Case Search Results
	 * @param selectedCase The specified Case of which to format
	 * @returns String in the format of "[caseId] - memberFirstName memberLastName"
	 */
	const formatCaseDisplay = (selectedCase: Case): string =>
		`${selectedCase.getClientnamefirst()} ${selectedCase.getClientnamelast()} [PASS: ${selectedCase.getCaseid()} / LAMP: ${selectedCase.getLampcaseid()}]`;

	/**
	 * Helper function to format the displayed text for Provider Search Results
	 * @param provider The specified Provider of which to format
	 * @returns String in the format of "[attyId] - firstName lastName"
	 */
	const formatProviderDisplay = (provider: Provider): string =>
		`[${provider.getAttyid()}] ${provider.getNamefirst()} ${provider.getNamelast()}`;

	/**
	 * Helper function to format the displayed text for Provider Search Results
	 * @param provider The specified Provider of which to format
	 * @returns String in the format of "[attyId] - firstName lastName"
	 */
	const formatSelectedProviderDisplay = (attyId: number, name: string): string => `[${attyId}] ${name}`;

	/**
	 * Helper function to process API returned Cases into Selectable options
	 * @param cases API returned list of Cases
	 */
	const processCasesForSelect = (cases: Array<Case>): void => {
		const selectOptionList: Array<GroupSelectOption> = [];

		// Do not process empty list
		if (cases.length > 0) {
			const caseOptions: Array<ChakraSelectOption> = cases.map((rawCase: Case) => {
				const caseOption: ChakraSelectOption = {
					// Display Format: [caseId] - firstName lastName
					label: formatCaseDisplay(rawCase),
					// CaseID is the source of truth!
					value: rawCase.getCaseid().toString()
				};

				return caseOption;
			});

			selectOptionList.push({
				label: "Case Details",
				value: "",
				options: caseOptions
			});
		}

		setCaseSelectOptions(selectOptionList);
	};

	/**
	 * Helper function to process API returned Providers into Selectable options
	 * @param providers API returned list of Providers
	 */
	const processProvidersForSelect = (providers: Array<Provider>): void => {
		const selectOptionList: Array<GroupSelectOption> = [];

		if (providers.length > 0) {
			const providerOptions: Array<ChakraSelectOption> = providers.map((rawProvider: Provider) => {
				const providerOption: ChakraSelectOption = {
					label: formatProviderDisplay(rawProvider),
					value: rawProvider.getAttyid().toString()
				};

				return providerOption;
			});

			selectOptionList.push({
				label: "Provider Details",
				value: "",
				options: providerOptions
			});
		}

		setProviderSelectOptions(selectOptionList);
	};

	const handleNextClick = async () => {
		// Should be non-null by next button disable logic
		if (localClaim?.member) {
			// Load the member's policy and save policy id, otherwise show an error
			setIsLoadingPolicy(true);
			try {
				const result = await getPolicyIdByMemberId(
					localClaim.member.getId(),
					localClaim.dateOfInitialConsultation,
					localClaim.finalDateOfService
				);
				setLgPolicyId(result.getLgPolicyId());
				let isSuccess = await handleClaimUpsert(localClaim, false);
				setIsLoadingPolicy(false);
				if (isSuccess) handleStepClick(currentStep + 1);
			} catch (err) {
				const rpcErr: RpcError = err as RpcError;
				toast("Error", rpcErr.message, "error");
				setIsLoadingPolicy(false);
			}
		}
	};

	const handleDateBlur = (propName: DatePickerIdentifier): void => {
		try {
			let newDate: Date = new Date();

			if (propName === DatePickerIdentifier.DateOfInitialConsultation) {
				newDate = new Date(dateOfInitialConsultation);
			} else if (propName === DatePickerIdentifier.FinalDateOfService) {
				newDate = new Date(finalDateOfService);
			} else {
				console.log(`Attempting to parse date for unknown property: ${propName}`);
			}

			let workingCopyClone: Claim = cloneDeep(localClaim);
			workingCopyClone = set(workingCopyClone, propName, adjustDatePickerOffset(newDate));
			setLocalClaim(workingCopyClone);
		} catch (err) {
			console.error(err);
			toast("Error", "date parsing failed", "error");

			setDateOfInitialConsultation(localClaim.dateOfInitialConsultation.toISOString().split("T")[0]);
			setFinalDateOfService(localClaim.finalDateOfService.toISOString().split("T")[0]);
		}
	};

	/**
	 * Handles making the API call to BFF
	 * @param term Search term with which the User is searching
	 */
	const handleCaseSearch = async (term: string): Promise<void> => {
		setIsCaseSearchLoading(true);
		await searchMatchedCases(term, localClaim.atty?.getId())
			.then((response: CaseSearchResponse) => {
				const caseList: Array<Case> = response.getCasesList();
				// Process the Select list
				processCasesForSelect(caseList);
				// Save the results for later processing
				setCaseSearchResults(caseList);
			})
			.catch((err) => {
				toast("Error", err.message, "error");
			})
			.finally(() => {
				setIsCaseSearchLoading(false);
			});
	};

	const handleFetchClaimCase = async (caseId: number): Promise<Case | undefined> => {
		setIsCaseSearchLoading(true);

		return handleFetchCase(caseId).finally(() => {
			setIsCaseSearchLoading(false);
		});
	};

	/**
	 * Handles making the API call to the BFF
	 * @param term Search term with which the User is searching
	 */
	const handleProviderSearch = async (term: string): Promise<void> => {
		setIsProviderSearchLoading(true);
		await searchProviders(term)
			.then((response: ProvidersSearchResponse) => {
				const providerList: Array<Provider> = response.getProvidersList();
				processProvidersForSelect(providerList);
				setProviderSearchResults(providerList);
			})
			.catch((err) => {
				toast("Error", err.message, "error");
			})
			.finally(() => {
				setIsProviderSearchLoading(false);
			});
	};

	const handleFetchProvider = async (providerId: number): Promise<Provider | undefined> => {
		setIsProviderSearchLoading(true);

		return getProvider(providerId)
			.then((response: ProvidersGetResponse) => {
				const foundProvider: Provider | undefined = response.getProvider();

				return foundProvider;
			})
			.catch((err: RpcError) => {
				console.error(err);
				if (err.code === StatusCode.NOT_FOUND) {
					toast(
						"Error",
						"The selected Attorney was not found. Please have Network Management add the Attorney to LAMP™",
						"error"
					);
				} else toast("Error", (err as RpcError).message, "error");

				return undefined;
			})
			.finally(() => {
				setIsProviderSearchLoading(false);
			});
	};

	const handleFetchProviderAndEffects = async (attyId: number): Promise<void> => {
		const foundAttorney: Provider | undefined = await handleFetchProvider(attyId);
		if (foundAttorney) {
			processProvidersForSelect([foundAttorney]);
			setProviderSearchResults([foundAttorney]);
			const selectedProvider: ChakraSelectOption = {
				label: formatProviderDisplay(foundAttorney),
				value: foundAttorney.getAttyid().toString()
			};
			setSelectedProviderOption(selectedProvider);
		}
	};

	const handleFetchCaseAndEffects = async (caseId: number): Promise<void> => {
		const foundCase: Case | undefined = await handleFetchClaimCase(caseId);
		if (foundCase) {
			processCasesForSelect([foundCase]);
			setCaseSearchResults([foundCase]);
			const selectedCase: ChakraSelectOption = {
				label: formatCaseDisplay(foundCase),
				value: foundCase.getCaseid().toString()
			};
			setSelectedCaseOption(selectedCase);

			const claimAttyId: number | undefined = localClaim.atty?.getId();

			if (claimAttyId) await handleFetchProviderAndEffects(claimAttyId);
			else console.log("Somehow processed a Claim with no Provider!");
		}
	};

	/**
	 * Handles logic when the User selects a value from the searchable Select field
	 * @param event typeof: MultiValue<ChakraSelectOption>
	 * @param propertyName Which element is this relevant to?
	 */
	const handleMultiChange = async (event: MultiValue<ChakraSelectOption>, propertyName: string): Promise<void> => {
		const workingCopyClone: Claim = cloneDeep(localClaim);
		if (propertyName.toLowerCase() === "caseid") {
			// Check if the event is null
			// This happens when an option is removed
			if (event.length > 0) {
				// Find the relevant record from the search results
				// We need to update multiple fields
				const foundCases: Array<Case> = caseSearchResults.filter((searchResult: Case) => {
					return searchResult.getCaseid() === parseInt(event[0].value);
				});

				// If there was a match, there should only be one
				if (foundCases.length > 0) {
					// Set MemberID and CaseID
					if (!workingCopyClone.member) {
						workingCopyClone.member = new ClaimPerson();
					}
					workingCopyClone.member.setId(foundCases[0].getMemberid());
					workingCopyClone.member.setName(`${foundCases[0].getClientnamefirst()} ${foundCases[0].getClientnamelast}`);
					workingCopyClone.caseId = foundCases[0].getCaseid();

					// Save the selected option so we can display it properly
					const selectedCase: ChakraSelectOption = {
						label: formatCaseDisplay(foundCases[0]),
						value: foundCases[0].getCaseid().toString()
					};
					setSelectedCaseOption(selectedCase);

					// Always update the attorney when a case is selected
					if (!workingCopyClone.atty) {
						workingCopyClone.atty = new ClaimPerson();
					}
					workingCopyClone.atty.setId(foundCases[0].getAttyid());
					workingCopyClone.atty.setName(foundCases[0].getProvidername());

					await handleFetchProviderAndEffects(workingCopyClone.atty.getId());
				}
			} else {
				// Clear data if empty
				setSelectedCaseOption(undefined);
				workingCopyClone.member = undefined;
				workingCopyClone.caseId = undefined;
				setCaseSelectOptions([]); // Only clear options when explicitly clearing the selection
			}
		} else if (propertyName.toLowerCase() === "attyid") {
			if (event.length > 0) {
				const foundProviders: Array<Provider> = providerSearchResults.filter((searchResult: Provider) => {
					return searchResult.getAttyid() === parseInt(event[0].value);
				});

				if (foundProviders.length > 0) {
					if (!workingCopyClone.atty) workingCopyClone.atty = new ClaimPerson();
					workingCopyClone.atty.setId(foundProviders[0].getAttyid());
					workingCopyClone.atty.setName(`${foundProviders[0].getNamefirst()} ${foundProviders[0].getNamelast()}`);

					const selectedProvider: ChakraSelectOption = {
						label: formatProviderDisplay(foundProviders[0]),
						value: foundProviders[0].getAttyid().toString()
					};
					setSelectedProviderOption(selectedProvider);
				}
			} else {
				setSelectedProviderOption(undefined);
				workingCopyClone.atty = undefined;
				setProviderSelectOptions([]); // Only clear options when explicitly clearing the selection
			}
		}

		setLocalClaim(workingCopyClone);
	};

	useEffect(() => {
		debounceCaseSearch(caseSearchTerm);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [caseSearchTerm]);

	useEffect(() => {
		debounceProviderSearch(providerSearchTerm);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [providerSearchTerm]);

	useEffect(() => {
		if (localClaim.claimId) {
			if (localClaim.caseId) handleFetchCaseAndEffects(localClaim.caseId);
			else if (localClaim.atty) handleFetchProviderAndEffects(localClaim.atty.getId());
		}
	}, []);

	/** If the local claim has a member or attorney, select them */
	useEffect(() => {
		if (localClaim.atty) {
			const selectedProvider: ChakraSelectOption = {
				label: formatSelectedProviderDisplay(localClaim.atty.getId(), localClaim.atty.getName()),
				value: localClaim.atty.getId().toString()
			};
			setSelectedProviderOption(selectedProvider);
		}
		if (localClaim.member && claimCase) {
			const selectedCase: ChakraSelectOption = {
				label: formatCaseDisplay(claimCase),
				value: claimCase.getCaseid().toString()
			};
			setSelectedCaseOption(selectedCase);
		}
	}, [localClaim]);

	return (
		<>
			<DetailRow label="Member/Case">
				<DetailField
					type="chakra-select"
					isDeleteable={true}
					isEdit={true}
					selectedOptions={
						selectedCaseOption != null
							? [{ label: selectedCaseOption?.label ?? "", value: selectedCaseOption?.value ?? "" }]
							: []
					}
					isLoading={isCaseSearchLoading}
					options={caseSelectOptions}
					displayValue={localClaim?.caseId ?? ""}
					onMultiChange={(event) => handleMultiChange(event, "caseId")}
					onTextChange={(event) => setCaseSearchTerm(event.target.value)}
					allowNew={false}
					isDisabled={isAttorney}
					placeholder=""
				/>
			</DetailRow>
			<DetailRow label="Attorney">
				<DetailField
					type="chakra-select"
					isDeleteable={true}
					isEdit={true}
					selectedOptions={
						selectedProviderOption != null
							? [{ label: selectedProviderOption?.label ?? "", value: selectedProviderOption?.value ?? "" }]
							: []
					}
					isLoading={isProviderSearchLoading}
					options={providerSelectOptions}
					displayValue={localClaim?.atty?.getName() ?? ""}
					onMultiChange={(event) => handleMultiChange(event, "attyId")}
					onTextChange={(event) => setProviderSearchTerm(event.target.value)}
					allowNew={false}
					isDisabled={isAttorney}
					placeholder=""
				/>
			</DetailRow>
			<DetailRow label="Date of Initial Consultation" flex={0}>
				<DatePicker
					value={dateOfInitialConsultation}
					max={new Date().toISOString().split("T")[0]}
					onDateChange={(newDate) => setDateOfInitialConsultation(newDate)}
					onDateBlur={() => handleDateBlur(DatePickerIdentifier.DateOfInitialConsultation)}
				/>
			</DetailRow>
			<DetailRow label="Final Date of Service" flex={0}>
				<DatePicker
					value={finalDateOfService}
					max={new Date().toISOString().split("T")[0]}
					onDateChange={(newDate) => setFinalDateOfService(newDate)}
					onDateBlur={() => handleDateBlur(DatePickerIdentifier.FinalDateOfService)}
				/>
			</DetailRow>
			<StepperFooter
				hasPreviousStep={false}
				hasNextStep={true}
				isNextDisabled={isNextDisabled()}
				isNextLoading={isLoadingPolicy}
				isSubmit={false}
				onNext={() => handleNextClick()}
			/>
		</>
	);
};

export default BasicInfo;
