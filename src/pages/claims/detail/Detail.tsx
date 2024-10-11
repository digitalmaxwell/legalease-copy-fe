import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../../shared/layout";
import { Box, Button, HStack, Menu, MenuButton, MenuItem, MenuList, Textarea } from "@chakra-ui/react";
import DataCard from "../../../shared/DataCard/DataCard";
import { ClaimStatus, emptyFunc } from "../../../utils/consts";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import { Claim, ClaimDocument, ClaimService, ClaimServiceBilling } from "../../../utils/types";
import useClaimsToast from "../../../hooks/useToast";
import {
	getClaim,
	postApproveClaim,
	postCancelClaim,
	postDenyClaim,
	postUncancelClaim
} from "../../../utils/api/claims";
import {
	ClaimsApproveResponse,
	ClaimsCancelResponse,
	ClaimsDenyResponse,
	ClaimsGetClaimResponse,
	UncancelClaimResponse
} from "../../../utils/api/protos/messages/claims.message_pb";
import { Claim as BffClaim } from "../../../utils/api/protos/messages/claims.message_pb";
import { convertBffClaimToLocalClaim } from "../../../utils/helpers";
import { ChevronDownIcon } from "@chakra-ui/icons";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";
import CustomModal from "../../../shared/Modals/CustomModal";

interface ClaimsDetailProps {}

const ClaimsDetail: FunctionComponent<ClaimsDetailProps> = (props: ClaimsDetailProps): ReactElement => {
	// const {} = props;
	const { id } = useParams();
	const toast = useClaimsToast();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [foundClaim, setFoundClaim] = useState<Claim | undefined>();
	const [isApproveClaimModalOpen, setIsApproveClaimModalOpen] = useState<boolean>(false);
	const [cancelReason, setCancelReason] = useState<string>("");
	const [denyReason, setDenyReason] = useState<string>("");
	const [isCancelClaimModalOpen, setIsCancelClaimModalOpen] = useState<boolean>(false);
	const [isUncancelClaimModalOpen, setIsUncancelClaimModalOpen] = useState<boolean>(false);
	const [isDenyClaimModalOpen, setIsDenyClaimModalOpen] = useState<boolean>(false);

	const resetModals = (): void => {
		setIsApproveClaimModalOpen(false);
		setIsCancelClaimModalOpen(false);
		setIsUncancelClaimModalOpen(false);
		setIsDenyClaimModalOpen(false);
		setCancelReason("");
		setDenyReason("");
		setIsLoading(false);
	};

	const handleGetClaim = async (claimId: number): Promise<void> => {
		setIsLoading(true);

		getClaim(claimId)
			.then((result: ClaimsGetClaimResponse) => {
				const responseClaim: BffClaim | undefined = result.getClaim();
				if (responseClaim) setFoundClaim(convertBffClaimToLocalClaim(responseClaim));
			})
			.catch((err) => {
				console.error("There was a problem fetching the Claim\n", err);
				toast("Error", "There was a problem processing the Claim", "error");
			})
			.finally(() => setIsLoading(false));
	};

	const handleApproveClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (foundClaim && foundClaim.claimId) {
				postApproveClaim(foundClaim.claimId)
					.then((result: ClaimsApproveResponse) => {
						if (foundClaim && foundClaim.claimId) {
							toast("Success", "Successfully Approved Claim", "success");
							handleGetClaim(foundClaim.claimId);
						} else console.error("Somehow successfully Approved a Claim that no longer exists");
					})
					.catch((err) => {
						console.error("There was a problem Approving the Claim\n", err);
						toast("Error", "There was a problem approving the Claim", "error");
					})
					.finally(() => resetModals());
			} else {
				console.error("Attempting to Approve a Claim that doesn't exist!");
				toast("Error", "Unable to Approve Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error(err);
		} finally {
			resetModals();
		}
	};

	const handleCancelClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (foundClaim && foundClaim.claimId) {
				postCancelClaim(foundClaim.claimId, cancelReason)
					.then((result: ClaimsCancelResponse) => {
						if (foundClaim && foundClaim.claimId) {
							toast("Success", "Successfully Cancelled Claim", "success");
							handleGetClaim(foundClaim.claimId);
						} else console.error("Somehow successfully Cancelled a Claim that no longer exists");
					})
					.catch((err) => {
						console.error("There was a problem Cancelling the Claim\n", err);
						toast("Error", "There was a problem Cancelling the Claim", "error");
					})
					.finally(() => resetModals());
			} else {
				console.error("Attempting to Cancel a Claim that doesn't exist!");
				toast("Error", "Unable to Cancel Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error(err);
		} finally {
			resetModals();
		}
	};

	const handleUncancelClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (foundClaim && foundClaim.claimId) {
				postUncancelClaim(foundClaim.claimId)
					.then((result: UncancelClaimResponse) => {
						if (foundClaim && foundClaim.claimId) {
							toast("Success", "Successfully Uncancelled Claim", "success");
							handleGetClaim(foundClaim.claimId);
						} else console.error("Somehow successfully Uncanceled a Claim that no longer exists");
					})
					.catch((err) => {
						console.error("There was a problem Uncanceling the Claim\n", err);
						toast("Error", "There was a problem Uncanceling the Claim", "error");
					})
					.finally(() => resetModals());
			} else {
				console.error("Attempting to Uncancel a Claim that doesn't exist!");
				toast("Error", "Unable to Uncancel Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error(err);
		} finally {
			resetModals();
		}
	};

	const handleDenyClaim = async (): Promise<void> => {
		setIsLoading(true);
		try {
			if (foundClaim && foundClaim.claimId) {
				postDenyClaim(foundClaim.claimId, denyReason)
					.then((result: ClaimsDenyResponse) => {
						if (foundClaim && foundClaim.claimId) {
							toast("Success", "Successfully Denied Claim", "success");
							handleGetClaim(foundClaim.claimId);
						} else console.error("Somehow successfully Denied a Claim that no longer exists");
					})
					.catch((err) => {
						console.error("There was a problem Denying the Claim\n", err);
						toast("Error", "There was a problem Denying the Claim", "error");
					})
					.finally(() => resetModals());
			} else {
				console.error("Attempting to Deny a Claim that doesn't exist!");
				toast("Error", "Unable to Deny Claim, please contact Support", "error");
			}
		} catch (err) {
			console.error(err);
		} finally {
			resetModals();
		}
	};

	const getBasicInformation = (): ReactElement => {
		if (foundClaim) {
			const reasonDisplay: string =
				foundClaim.status === ClaimStatus.Cancelled
					? ` - ${foundClaim.cancelReason ?? ""}`
					: foundClaim.status === ClaimStatus.Denied
						? ` - ${foundClaim.denyReason ?? ""}`
						: "";
			return (
				<>
					<DetailRow label="Attorney">
						<DetailField type="string" isEdit={false} displayValue={foundClaim.attyId?.toString() ?? ""} />
					</DetailRow>
					<DetailRow label="Member / Case">
						<DetailField
							type="string"
							isEdit={false}
							displayValue={foundClaim.memberId?.toString() ?? foundClaim.caseId?.toString() ?? ""}
						/>
					</DetailRow>
					<DetailRow label="Date of Initial Consultation">
						<DetailField type="string" isEdit={false} displayValue={foundClaim.dateOfInitialConsultation.toString()} />
					</DetailRow>
					<DetailRow label="Final Date of Service">
						<DetailField type="string" isEdit={false} displayValue={foundClaim.finalDateOfService.toString()} />
					</DetailRow>
					<DetailRow label="Status">
						<DetailField
							type="string"
							isEdit={false}
							displayValue={`${foundClaim.status.toString()}${reasonDisplay}`}
						/>
					</DetailRow>
				</>
			);
		} else {
			return <>There is no Claim Data to display...</>;
		}
	};

	const getServices = (): ReactElement => {
		if (foundClaim && foundClaim.claimServices.length > 0) {
			return (
				<>
					{foundClaim.claimServices.map((svc: ClaimService) => (
						<>
							<DetailRow label={`Legal Benefit: ${svc.legalBenefitId}`}>
								<DetailField type="string" isEdit={false} displayValue={svc.serviceProvidedFor} />
							</DetailRow>
							<Box marginLeft="5%">
								<DetailRow label={`Documents: ${svc.documents.length}`}>
									<ul>
										{svc.documents.map((document: ClaimDocument) => (
											<li>{document.file.fileName}</li>
										))}
									</ul>
								</DetailRow>
							</Box>
						</>
					))}
				</>
			);
		} else {
			return <>There is no Service Data to display...</>;
		}
	};

	const getBilling = (): ReactElement => {
		if (foundClaim && foundClaim.claimServices.length > 0) {
			return (
				<>
					{foundClaim.claimServices.map((svc: ClaimService) => (
						<DetailRow label={`Service: ${svc.serviceId} - ${svc.serviceProvidedFor}`}>
							<ul>
								{svc.billing &&
									svc.billing.map((billing: ClaimServiceBilling) => {
										return (
											<>
												<li>${billing.id}</li>
												<li>${billing.claimId}</li>
												<li>${billing.serviceId}</li>
												{billing.flat && (
													<DetailRow label={"Flat Billing"}>
														<ul>
															<li>${billing.flat.standardRate}</li>
															<li>${billing.flat.discountedRate}</li>
															<li>${billing.flat.hours}</li>
														</ul>
													</DetailRow>
												)}
												{billing.hourly && (
													<DetailRow label={"Hourly Billing"}>
														<ul>
															{billing.hourly.attorney && (
																<>
																	<li>${billing.hourly.attorney.standardRate}</li>
																	<li>${billing.hourly.attorney.discountedRate}</li>
																	<li>${billing.hourly.attorney.hours}</li>
																</>
															)}
															{billing.hourly.paralegal && (
																<>
																	<li>${billing.hourly.paralegal.standardRate}</li>
																	<li>${billing.hourly.paralegal.discountedRate}</li>
																	<li>${billing.hourly.paralegal.hours}</li>
																</>
															)}
														</ul>
													</DetailRow>
												)}
											</>
										);
									})}
							</ul>
						</DetailRow>
					))}
				</>
			);
		} else return <>There is no Billing Data to display...</>;
	};

	const getMenuList = (): ReactElement => {
		if (foundClaim) {
			if (
				foundClaim.status !== ClaimStatus.Approved &&
				foundClaim.status !== ClaimStatus.Cancelled &&
				foundClaim.status !== ClaimStatus.Denied
			) {
				return (
					<>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)}>Approve</MenuItem>
						<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>Deny</MenuItem>
						<MenuItem onClick={() => setIsCancelClaimModalOpen(true)}>Cancel</MenuItem>
					</>
				);
			} else if (foundClaim.status === ClaimStatus.Approved || foundClaim.status === ClaimStatus.Denied) {
				return <Box paddingLeft="8px">No Actions available...</Box>;
			} else if (foundClaim.status === ClaimStatus.Cancelled) {
				return (
					<>
						<MenuItem onClick={() => setIsUncancelClaimModalOpen(true)}>Un-Cancel</MenuItem>
					</>
				);
			} else return <></>;
		} else return <></>;
	};

	const getApproveClaimModal = (): ReactElement => {
		return (
			<>
				<ConfirmationModal
					isOpen={isApproveClaimModalOpen}
					size="3xl"
					message="Are you sure you want to Approve this Claim?"
					continueText="Confirm"
					onContinue={() => handleApproveClaim()}
					onCancel={() => setIsApproveClaimModalOpen(false)}
				/>
			</>
		);
	};

	const getCancelClaimModal = (): ReactElement => {
		const modalContents = (
			<Textarea
				placeholder="Cancellation Reason..."
				value={cancelReason}
				onChange={(event) => setCancelReason(event.target.value)}
			/>
		);

		return (
			<>
				<CustomModal
					isOpen={isCancelClaimModalOpen}
					size="3xl"
					content={modalContents}
					continueText="Submit"
					onContinue={() => handleCancelClaim()}
					continueDisabled={cancelReason.trim().length === 0}
					onCancel={() => setIsCancelClaimModalOpen(false)}
				/>
			</>
		);
	};

	const getUncancelClaimModal = (): ReactElement => {
		return (
			<>
				<ConfirmationModal
					isOpen={isUncancelClaimModalOpen}
					size="3xl"
					message="Are you sure you want to Uncancel this Claim?"
					continueText="Confirm"
					onContinue={() => handleUncancelClaim()}
					onCancel={() => setIsUncancelClaimModalOpen(false)}
				/>
			</>
		);
	};

	const getDenyClaimModal = (): ReactElement => {
		const modalContents = (
			<Textarea
				placeholder="Deny Reason..."
				value={denyReason}
				onChange={(event) => setDenyReason(event.target.value)}
			/>
		);

		return (
			<>
				<CustomModal
					isOpen={isDenyClaimModalOpen}
					size="3xl"
					content={modalContents}
					continueText="Submit"
					onContinue={() => handleDenyClaim()}
					continueDisabled={denyReason.trim().length === 0}
					onCancel={() => setIsDenyClaimModalOpen(false)}
				/>
			</>
		);
	};

	useEffect(() => {
		if (id && !foundClaim) {
			try {
				const parsedId: number = parseInt(id);
				handleGetClaim(parsedId);
			} catch (err) {
				console.error(err);
				toast("Error", "The given ID could not be parsed as a number", "error");
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			{isLoading && <LoadingSpinner />}
			{isApproveClaimModalOpen && getApproveClaimModal()}
			{isCancelClaimModalOpen && getCancelClaimModal()}
			{isUncancelClaimModalOpen && getUncancelClaimModal()}
			{isDenyClaimModalOpen && getDenyClaimModal()}
			<LayoutWrapper>
				<Box data-testid="claims-detail-wrapper" padding="10px">
					<Box data-testid="claims-detail-header-wrapper" display="flex" margin="5px">
						<Box width="30%">Claim #&nbsp;{foundClaim?.claimId}</Box>
						<Box width="40%" display="flex" justifyContent="center">
							Claim Details
						</Box>
						<Box width="30%" display="flex" justifyContent="right">
							<Menu>
								<MenuButton as={Button} rightIcon={<ChevronDownIcon />}>
									Actions
								</MenuButton>
								<MenuList>{getMenuList()}</MenuList>
							</Menu>
						</Box>
					</Box>
					<hr />
					<Box data-testid="claims-detail-content-wrapper" margin="5px">
						<HStack width="100%" alignItems="baseline">
							<Box width="48%" paddingRight="5px">
								<DataCard
									editHandler={(isEnabled: boolean) => {}}
									header="Basic Information"
									isEditMode={false}
									isFormValid={() => true}
									onEditConfirm={() => emptyFunc()}
									isEditable={false}>
									{(areContentsEditable: boolean) => getBasicInformation()}
								</DataCard>
							</Box>
							<Box width="48%">
								<DataCard
									editHandler={(isEnabled: boolean) => {}}
									header="Services"
									isEditMode={false}
									isFormValid={() => true}
									onEditConfirm={() => emptyFunc()}
									isEditable={false}>
									{(areContentsEditable: boolean) => getServices()}
								</DataCard>
							</Box>
						</HStack>
						<HStack width="100%" alignItems="baseline">
							<Box width="48%">
								<DataCard
									editHandler={(isEnabled: boolean) => {}}
									header="Billing"
									isEditMode={false}
									isFormValid={() => true}
									onEditConfirm={() => emptyFunc()}
									isEditable={false}>
									{(areContentsEditable: boolean) => getBilling()}
								</DataCard>
							</Box>
						</HStack>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default ClaimsDetail;
