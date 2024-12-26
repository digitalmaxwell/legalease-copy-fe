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
	const { handleStepClick, currentStep } = props;
	const { newClaim: claimsData, setLgPolicyId: handleSetLgPolicyId, handleClaimUpsert: handleClaimUpdate } = useClaim();

	// Refs
	const firstRender = useRef(true);

	// State
	const [workingCopy, setWorkingCopy] = useState<Claim>(claimsData);
	const [dateOfInitialConsultation, setDateOfInitialConsultation] = useState<string>(
		claimsData.dateOfInitialConsultation.toISOString().split("T")[0]
	);
	const [finalDateOfService, setFinalDateOfService] = useState<string>(
		claimsData.finalDateOfService.toISOString().split("T")[0]
	);
	const [isLoadingPolicy, setIsLoadingPolicy] = useState(false);

	// Case State
	const [caseSelectOptions, setCaseSelectOptions] = useState<Array<GroupSelectOption>>([]);
	const [caseSearchResults, setCaseSearchResults] = useState<Array<Case>>([]);
	const [selectedCaseOption, setSelectedCaseOption] = useState<ChakraSelectOption>();
	const [caseSearchTerm, setCaseSearchTerm] = useState<string>("");
	const [isCaseSearchLoading, setIsCaseSearchLoading] = useState<boolean>(false);
	// Provider State
	const [providerSelectOptions, setproviderSelectOptions] = useState<Array<GroupSelectOption>>([]);
	const [providerSearchResults, setproviderSearchResults] = useState<Array<Provider>>([]);
	const [selectedproviderOption, setSelectedproviderOption] = useState<ChakraSelectOption>();
	const [providerSearchTerm, setproviderSearchTerm] = useState<string>("");
	const [isproviderSearchLoading, setIsproviderSearchLoading] = useState<boolean>(false);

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
			!workingCopy.atty ||
			!workingCopy.member ||
			isEmpty(workingCopy.finalDateOfService.toString()) ||
			isEmpty(workingCopy.dateOfInitialConsultation.toString())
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

		setproviderSelectOptions(selectOptionList);
	};

	const handleNextClick = async () => {
		// Should be non-null by next button disable logic
		if (workingCopy?.member) {
			// Load the member's policy and save policy id, otherwise show an error
			setIsLoadingPolicy(true);
			try {
				const result = await getPolicyIdByMemberId(
					workingCopy.member.getId(),
					workingCopy.dateOfInitialConsultation,
					workingCopy.finalDateOfService
				);
				handleSetLgPolicyId(result.getLgPolicyId());
				let isSuccess = await handleClaimUpdate(workingCopy);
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

			let workingCopyClone: Claim = cloneDeep(workingCopy);
			workingCopyClone = set(workingCopyClone, propName, adjustDatePickerOffset(newDate));
			setWorkingCopy(workingCopyClone);
		} catch (err) {
			console.error(err);
			toast("Error", "date parsing failed", "error");

			setDateOfInitialConsultation(workingCopy.dateOfInitialConsultation.toISOString().split("T")[0]);
			setFinalDateOfService(workingCopy.finalDateOfService.toISOString().split("T")[0]);
		}
	};

	/**
	 * Handles making the API call to BFF
	 * @param term Search term with which the User is searching
	 */
	const handleCaseSearch = async (term: string): Promise<void> => {
		setIsCaseSearchLoading(true);
		await searchMatchedCases(term, workingCopy.atty?.getId())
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

	const handleFetchCase = async (caseId: number): Promise<Case | undefined> => {
		setIsCaseSearchLoading(true);

		return getCase(caseId)
			.then((response: GetCaseResponse) => {
				const foundCase: Case | undefined = response.getCase();

				return foundCase;
			})
			.catch((err: RpcError) => {
				console.error(err);
				toast("Error", (err as RpcError).message, "error");

				return undefined;
			})
			.finally(() => {
				setIsCaseSearchLoading(false);
			});
	};

	/**
	 * Handles making the API call to the BFF
	 * @param term Search term with which the User is searching
	 */
	const handleProviderSearch = async (term: string): Promise<void> => {
		setIsproviderSearchLoading(true);
		await searchProviders(term)
			.then((response: ProvidersSearchResponse) => {
				const providerList: Array<Provider> = response.getProvidersList();
				processProvidersForSelect(providerList);
				setproviderSearchResults(providerList);
			})
			.catch((err) => {
				toast("Error", err.message, "error");
			})
			.finally(() => {
				setIsproviderSearchLoading(false);
			});
	};

	const handleFetchProvider = async (providerId: number): Promise<Provider | undefined> => {
		setIsproviderSearchLoading(true);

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
				setIsproviderSearchLoading(false);
			});
	};

	const handleFetchProviderAndEffects = async (attyId: number): Promise<void> => {
		const foundAttorney: Provider | undefined = await handleFetchProvider(attyId);
		if (foundAttorney) {
			processProvidersForSelect([foundAttorney]);
			setproviderSearchResults([foundAttorney]);
			const selectedProvider: ChakraSelectOption = {
				label: formatProviderDisplay(foundAttorney),
				value: foundAttorney.getAttyid().toString()
			};
			setSelectedproviderOption(selectedProvider);
		}
	};

	const handleFetchCaseAndEffects = async (caseId: number): Promise<void> => {
		const foundCase: Case | undefined = await handleFetchCase(caseId);
		if (foundCase) {
			processCasesForSelect([foundCase]);
			setCaseSearchResults([foundCase]);
			const selectedCase: ChakraSelectOption = {
				label: formatCaseDisplay(foundCase),
				value: foundCase.getCaseid().toString()
			};
			setSelectedCaseOption(selectedCase);

			const claimAttyId: number | undefined = workingCopy.atty?.getId();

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
		const workingCopyClone: Claim = cloneDeep(workingCopy);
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

					// if no attyid is set, also set that
					if (!workingCopyClone.atty) {
						workingCopyClone.atty = new ClaimPerson();
						workingCopyClone.atty.setId(foundCases[0].getAttyid());
						workingCopyClone.atty.setName(foundCases[0].getProvidername());

						await handleFetchProviderAndEffects(workingCopyClone.atty.getId());
					}
				}
			} else {
				// Clear data if empty
				setSelectedCaseOption(undefined);
				workingCopyClone.member = undefined;
				workingCopyClone.caseId = undefined;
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
					setSelectedproviderOption(selectedProvider);
				}
			} else {
				setSelectedproviderOption(undefined);
				workingCopyClone.atty = undefined;
			}
		}

		setWorkingCopy(workingCopyClone);
		setCaseSelectOptions([]);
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
		if (workingCopy.claimId) {
			if (workingCopy.caseId) handleFetchCaseAndEffects(workingCopy.caseId);
			else if (workingCopy.atty) handleFetchProviderAndEffects(workingCopy.atty.getId());
		}
	}, []);

	return (
		<>
			<DetailRow label="Attorney">
				<DetailField
					type="chakra-select"
					isDeleteable={true}
					isEdit={true}
					selectedOptions={
						selectedproviderOption != null
							? [{ label: selectedproviderOption?.label ?? "", value: selectedproviderOption?.value ?? "" }]
							: []
					}
					isLoading={isproviderSearchLoading}
					options={providerSelectOptions}
					displayValue={workingCopy?.atty?.getName() ?? ""}
					onMultiChange={(event) => handleMultiChange(event, "attyId")}
					onTextChange={(event) => setproviderSearchTerm(event.target.value)}
					allowNew={false}
					isDisabled={false}
					placeholder=""
				/>
			</DetailRow>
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
					displayValue={workingCopy?.caseId ?? ""}
					onMultiChange={(event) => handleMultiChange(event, "caseId")}
					onTextChange={(event) => setCaseSearchTerm(event.target.value)}
					allowNew={false}
					isDisabled={false}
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
