import { RpcError, StatusCode } from "grpc-web";
import { cloneDeep } from "lodash";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

// Hooks
import useClaimsToast from "../hooks/useToast";

// Protos
import {
	LegalBenefit as BffLegalBenefit,
	GetLegalBenefitByIdResponse
} from "../utils/api/protos/messages/benefits.message_pb";
import { DocumentCategory } from "../utils/api/protos/messages/claims.message_pb";

// Utils
import { getLegalBenefitById, listLegalBenefits } from "../utils/api/benefits";
import { deleteService, getClaim, postAssociateDocs, postSubmitClaim, upsertClaim } from "../utils/api/claims";
import { getPolicyIdByMemberId } from "../utils/api/members";
import {
	convertBffClaimToLocalClaim,
	convertBffLegalBenefitToLocalLegalBenefit,
	initEmptyClaim
} from "../utils/helpers";
import { Claim, LegalBenefit } from "../utils/types";
import { getCase } from "../utils/api/cases";
import { Case } from "../utils/api/protos/messages/cases.message_pb";

interface ClaimContextType {
	/** The current claim saved to the server, other than initial value */
	claim: Claim;
	/** The local working copy of the claim that will be submitted to the server */
	localClaim: Claim;
	benefits: LegalBenefit[];
	benefitsList: BffLegalBenefit[];
	isLoading: boolean;
	lgPolicyId?: number;
	claimCase: Case | undefined;
	setIsLoading: (loading: boolean) => void;
	setLgPolicyId: (policyId: number) => void;
	setLocalClaim: (claim: Claim) => void;
	handleFetchClaim: (claimId: number) => Promise<Claim | undefined>;
	handleFetchCase: (caseId: number) => Promise<Case | undefined>;
	handleClaimUpsert: (updatedClaim: Claim) => Promise<boolean>;
	handleDocumentAssociation: (bytes: Uint8Array, newFile: File, category: DocumentCategory) => Promise<void>;
	handleSubmitClaim: () => Promise<void>;
	handleServiceDelete: (claimId: number, serviceId: number) => Promise<void>;
	getServiceLabel: (claimService: any) => string;
}

interface ClaimProviderProps {
	children: React.ReactNode;
}

const ClaimContext = createContext<ClaimContextType | undefined>(undefined);

export const ClaimProvider: React.FC<ClaimProviderProps> = ({ children }) => {
	const [claim, setClaim] = useState<Claim>(initEmptyClaim());
	const [localClaim, setLocalClaim] = useState<Claim>(claim);
	const [claimCase, setClaimCase] = useState<Case | undefined>();
	const [benefits, setBenefits] = useState<LegalBenefit[]>([]);
	const [benefitsList, setBenefitsList] = useState<BffLegalBenefit[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [lgPolicyId, setLgPolicyId] = useState<number>();
	const toast = useClaimsToast();

	/**
	 * A function to handle claim errors
	 *
	 * @param error the grpc error, if available
	 * @param customError the custom error message to show the user about what action was attempted
	 * @param consoleError the console error to log
	 */
	const handleError = (error: RpcError | undefined, customError: string, consoleError: string) => {
		switch (error?.code) {
			case StatusCode.UNAVAILABLE: {
				toast("Error", "Server is not responding, please try again later", "error");
				console.error(consoleError, error);
				break;
			}
			case StatusCode.UNAUTHENTICATED: {
				toast("Error", "Authentication failed, please log in again", "error");
				console.error(consoleError, error);
				break;
			}
			case StatusCode.INTERNAL: {
				toast("Error", "The server encountered an error, please try again later", "error");
				console.error(consoleError, error);
				break;
			}
			case StatusCode.UNIMPLEMENTED: {
				toast("Error", "This functionality has not been implemented, please try again later", "error");
				console.error(consoleError, error);
				break;
			}
			case StatusCode.PERMISSION_DENIED: {
				toast("Error", "You are not authorized to modify this claim", "error");
				console.error(consoleError, error);
				break;
			}
			case StatusCode.OUT_OF_RANGE: {
				toast("Error", error.message, "error");
				console.error(consoleError, error);
				break;
			}
			default: {
				toast("Error", customError, "error");
				console.error(consoleError, error);
			}
		}
	};

	/** When `claim` changes, if we have services; load legalBenefits */
	useEffect(() => {
		async function updateBenefits() {
			if (claim.claimId && claim.claimServices.length > 0) {
				const workingBenefits = cloneDeep(benefits);
				const newBenefits: LegalBenefit[] = [];
				for (const svc of claim.claimServices) {
					// check if we have benefit, if not -- load
					const svcBenefit: LegalBenefit | undefined = workingBenefits.find(
						(benefitItem: LegalBenefit) => benefitItem.id === svc.legalBenefitId
					);
					if (!svcBenefit) {
						setIsLoading(true);
						await getLegalBenefitById(svc.legalBenefitId)
							.then((result: GetLegalBenefitByIdResponse) => {
								const benefit: BffLegalBenefit | undefined = result.getBenefit();
								if (benefit) {
									newBenefits.push(convertBffLegalBenefitToLocalLegalBenefit(benefit));
								}
							})
							.catch((err) => {
								handleError(
									err as RpcError,
									"There was a problem loading benefit data",
									`There was a problem fetching the LegalBenefit: ${svc.legalBenefitId}\n`
								);
							})
							.finally(() => {
								setIsLoading(false);
							});
					}
				}
				setBenefits(workingBenefits.concat(...newBenefits));
			}
		}

		updateBenefits();

		// Fetch policy and benefits if possible
		if (claim && claim.member && !lgPolicyId) {
			handleFetchPolicyId(claim);
		}
		if (lgPolicyId && !benefitsList.length) {
			handleFetchBenefitsList(lgPolicyId);
		}
	}, [claim]);

	// Define the methods as functions within the provider
	const handleFetchClaim = async (claimId: number) => {
		setIsLoading(true);
		try {
			const result = await getClaim(claimId);
			const responseClaim = result.getClaim();

			if (responseClaim) {
				const submittedClaim = convertBffClaimToLocalClaim(responseClaim);
				setClaim(submittedClaim);
				setLocalClaim(submittedClaim);
				return submittedClaim;
			}
		} catch (error) {
			handleError(error as RpcError, "There was a problem processing the Claim", "Error fetching claim");
		} finally {
			setIsLoading(false);
		}
	};

	const handleFetchPolicyId = async (claim: Claim) => {
		setIsLoading(true);
		try {
			if (claim.member) {
				const result = await getPolicyIdByMemberId(
					claim.member?.getId(),
					claim.dateOfInitialConsultation,
					claim.finalDateOfService
				);
				setLgPolicyId(result.getLgPolicyId());

				if (!benefitsList.length) {
					handleFetchBenefitsList(result.getLgPolicyId());
				}
			}
		} catch (error) {
			handleError(error as RpcError, "There was a problem fetching the member's policy", "Error fetching policy");
		} finally {
			setIsLoading(false);
		}
	};

	const handleFetchBenefitsList = async (lgPolicyId: number) => {
		setIsLoading(true);
		try {
			const result = await listLegalBenefits(lgPolicyId);
			const masterList = result.getBenefitsList();
			setBenefitsList(masterList);
		} catch (error) {
			handleError(error as RpcError, "There was a problem fetching the benefits list", "Error fetching benefits");
		} finally {
			setIsLoading(false);
		}
	};

	const handleClaimUpsert = async (updatedClaim: Claim) => {
		setIsLoading(true);
		try {
			const response = await upsertClaim(updatedClaim);
			const responseClaim = response.getClaim();

			if (responseClaim) {
				const submittedClaim = convertBffClaimToLocalClaim(responseClaim);
				setClaim(submittedClaim);
				setLocalClaim(submittedClaim);
			}
			return true;
		} catch (error: any) {
			console.error(error);
			toast("Error", error, "error");
			return false;
		} finally {
			setIsLoading(false);
		}
	};

	const handleServiceDelete = async (claimId: number, serviceId: number) => {
		setIsLoading(true);
		try {
			await deleteService(claimId, serviceId);
			const updatedClaim = {
				...claim,
				claimServices: claim.claimServices.filter((service) => service.serviceId !== serviceId)
			};
			setClaim(updatedClaim);
			setLocalClaim(updatedClaim);
		} catch (error) {
			handleError(error as RpcError, "Failed to delete service", "Error deleting service");
		} finally {
			setIsLoading(false);
		}
	};

	const handleDocumentAssociation = async (bytes: Uint8Array, newFile: File, category: DocumentCategory) => {
		setIsLoading(true);
		if (claim.claimId) {
			try {
				await postAssociateDocs(claim.claimId, bytes, newFile, category);
				await handleFetchClaim(claim.claimId);
			} catch (error) {
				if ((error as RpcError)?.code === StatusCode.ALREADY_EXISTS) {
					handleError(
						error as RpcError,
						"A document has already been uploaded with that same name",
						"Error associating document"
					);
				} else {
					handleError(error as RpcError, "Failed to associate document", "Error associating document");
				}
			} finally {
				setIsLoading(false);
			}
		} else {
			handleError(undefined, "Claim ID is not set", "Error associating document because Claim ID is not set");
			setIsLoading(false);
		}
	};

	// Function to get a benefit by ID
	const getLegalBenefit = (id: number): LegalBenefit | undefined => {
		return benefits.find((benefitItem) => benefitItem.id === id);
	};

	const getServiceLabel = (claimService: any): string => {
		if (!claimService?.serviceId) return "";

		const benefit = getLegalBenefit(claimService.legalBenefitId);
		return benefit ? `${benefit.benefitTitle} ${benefit.matterBillingCode}` : "";
	};

	const handleSubmitClaim = async () => {
		setIsLoading(true);
		if (claim.claimId) {
			try {
				await postSubmitClaim(claim.claimId);
				await handleFetchClaim(claim.claimId);
			} catch (error) {
				handleError(error as RpcError, "Failed to submit claim", "Error submitting claim");
			} finally {
				setIsLoading(false);
			}
		} else {
			handleError(undefined, "Claim ID is not set", "Error associating document because Claim ID is not set");
			setIsLoading(false);
		}
	};

	const handleFetchCase = async (caseId: number): Promise<Case | undefined> => {
		setIsLoading(true);

		return getCase(caseId)
			.then((response) => {
				const foundCase: Case | undefined = response.getCase();
				if (foundCase) setClaimCase(foundCase);
				else toast("Error", "Unable to fetch Case associated to this Claim", "error");
				return foundCase;
			})
			.catch((err: RpcError) => {
				console.error(err);
				toast("Error", (err as RpcError).message, "error");

				return undefined;
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	return (
		<ClaimContext.Provider
			value={{
				claim,
				localClaim,
				claimCase,
				benefits,
				benefitsList,
				isLoading,
				lgPolicyId,
				setIsLoading,
				setLgPolicyId,
				setLocalClaim,
				handleFetchClaim,
				handleClaimUpsert,
				handleDocumentAssociation,
				handleSubmitClaim,
				handleServiceDelete,
				handleFetchCase,
				getServiceLabel
			}}>
			{children}
		</ClaimContext.Provider>
	);
};

export const useClaim = () => {
	const context = useContext(ClaimContext);
	if (!context) throw new Error("useClaim must be used within a ClaimProvider");
	return context;
};
