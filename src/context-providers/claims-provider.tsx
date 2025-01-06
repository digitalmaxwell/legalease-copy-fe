import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { RpcError, StatusCode } from "grpc-web";
import { Claim, LegalBenefit } from "../utils/types";
import useClaimsToast from "../hooks/useToast";
import {
	convertBffClaimToLocalClaim,
	convertBffLegalBenefitToLocalLegalBenefit,
	initEmptyClaim
} from "../utils/helpers";
import { getClaim, upsertClaim, postAssociateDocs, deleteService, postSubmitClaim } from "../utils/api/claims";
import { cloneDeep, merge } from "lodash";
import {
	LegalBenefit as BffLegalBenefit,
	GetLegalBenefitByIdResponse
} from "../utils/api/protos/messages/benefits.message_pb";

// Protos
import {
	Claim as BffClaim,
	DocumentCategory,
	UpsertClaimResponse
} from "../utils/api/protos/messages/claims.message_pb";
import { getLegalBenefitById } from "../utils/api/benefits";

interface ClaimContextType {
	newClaim: Claim;
	benefits: LegalBenefit[];
	isLoading: boolean;
	lgPolicyId?: number;
	setIsLoading: (loading: boolean) => void;
	setLgPolicyId: (policyId: number) => void;
	handleFetchClaim: (claimId: number) => Promise<void>;
	handleClaimUpsert: (updatedClaim: Claim) => Promise<boolean>;
	handleDocumentAssociation: (bytes: Uint8Array, newFile: File, category: DocumentCategory) => Promise<void>;
	handleSubmitClaim: () => Promise<void>;
	handleServiceDelete: (claimId: number, serviceId: number) => Promise<void>;
}

interface ClaimProviderProps {
	children: React.ReactNode;
}

const ClaimContext = createContext<ClaimContextType | undefined>(undefined);

export const ClaimProvider: React.FC<ClaimProviderProps> = ({ children }) => {
	const [newClaim, setNewClaim] = useState<Claim>(initEmptyClaim());
	const [benefits, setBenefits] = useState<LegalBenefit[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [lgPolicyId, setLgPolicyId] = useState<number>();
	const [activeStep, setActiveStep] = useState<number>(0);
	const toast = useClaimsToast();
	const isFirstPass = useRef(true);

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
			default: {
				toast("Error", customError, "error");
				console.error(consoleError, error);
			}
		}
	};

	// when `newClaim` changes, if we have services; load legalBenefits.
	useEffect(() => {
		async function updateBenefits() {
			if (newClaim.claimId && newClaim.claimServices.length > 0) {
				const workingBenefits = cloneDeep(benefits);
				const newBenefits: LegalBenefit[] = [];
				for (const svc of newClaim.claimServices) {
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
	}, [newClaim]);

	// Define the methods as functions within the provider
	const handleFetchClaim = async (claimId: number) => {
		setIsLoading(true);
		try {
			const result = await getClaim(claimId);
			const responseClaim = result.getClaim();
			if (responseClaim) setNewClaim(convertBffClaimToLocalClaim(responseClaim));
		} catch (error) {
			handleError(error as RpcError, "There was a problem processing the Claim", "Error fetching claim");
		} finally {
			setIsLoading(false);
		}
	};

	const handleClaimUpsert = async (updatedClaim: Claim) => {
		setIsLoading(true);
		try {
			const response = await upsertClaim(updatedClaim);
			const responseClaim = response.getClaim();
			if (responseClaim) setNewClaim(convertBffClaimToLocalClaim(responseClaim));
			return true;
		} catch (error) {
			handleError(error as RpcError, "Failed to update claim", "Error upserting claim");
			return false;
		} finally {
			setIsLoading(false);
		}
	};

	const handleServiceDelete = async (claimId: number, serviceId: number) => {
		setIsLoading(true);
		try {
			await deleteService(claimId, serviceId);
			setNewClaim({
				...newClaim,
				claimServices: newClaim.claimServices.filter((service) => service.serviceId !== serviceId)
			});
		} catch (error) {
			handleError(error as RpcError, "Failed to delete service", "Error deleting service");
		} finally {
			setIsLoading(false);
		}
	};

	const handleDocumentAssociation = async (bytes: Uint8Array, newFile: File, category: DocumentCategory) => {
		setIsLoading(true);
		if (newClaim.claimId) {
			try {
				await postAssociateDocs(newClaim.claimId, bytes, newFile, category);
				await handleFetchClaim(newClaim.claimId);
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

	const handleSubmitClaim = async () => {
		setIsLoading(true);
		if (newClaim.claimId) {
			try {
				await postSubmitClaim(newClaim.claimId);
				await handleFetchClaim(newClaim.claimId);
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

	return (
		<ClaimContext.Provider
			value={{
				newClaim,
				benefits,
				isLoading,
				setIsLoading,
				handleFetchClaim,
				handleClaimUpsert,
				handleDocumentAssociation,
				lgPolicyId,
				setLgPolicyId,
				handleSubmitClaim,
				handleServiceDelete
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
