import React, { createContext, useContext, useState, useRef, useEffect } from "react";
import { Claim, LegalBenefit } from "../utils/types";
import useClaimsToast from "../hooks/useToast";
import {
	convertBffClaimToLocalClaim,
	convertBffLegalBenefitToLocalLegalBenefit,
	initEmptyClaim
} from "../utils/helpers";
import { getClaim, upsertClaim, postAssociateDocs, deleteService } from "../utils/api/claims";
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
	handleClaimUpsert: (updatedClaim: Claim) => Promise<void>;
	handleDocumentAssociation: (bytes: Uint8Array, newFile: File, category: DocumentCategory) => Promise<void>;
	handleSubmitClaim: () => void;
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
								console.error(`There was a problem fetching the LegalBenefit: ${svc.legalBenefitId}\n`, err);
								toast("Error", "There was a problem loading benefit data.", "error");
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
			console.error("Error fetching claim", error);
			toast("Error", "There was a problem processing the Claim", "error");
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
		} catch (error) {
			console.error("Error upserting claim", error);
			toast("Error", "Failed to update claim", "error");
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
			console.error("Error deleting service", error);
			toast("Error", "Failed to delete service", "error");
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
				console.error("Error associating document", error);
				toast("Error", "Failed to associate document", "error");
			} finally {
				setIsLoading(false);
			}
		} else {
			toast("Error", "Claim ID is not set", "error");
			setIsLoading(false);
		}
	};

	const handleSubmitClaim = () => {
		console.log("submitted");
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
