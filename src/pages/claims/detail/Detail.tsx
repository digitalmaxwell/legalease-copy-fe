import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
	Box,
	VStack,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
	Button,
	Badge,
	HStack,
	Heading,
	MenuItem,
	Textarea
} from "@chakra-ui/react";
import { HiChevronLeft } from "react-icons/hi";
import LayoutWrapper from "../../../shared/layout";
import DataCardDisplay from "../../../shared/DataDisplay";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import { ChecklistStatus, ClaimStatus, EnvKeys } from "../../../utils/consts";
import { Claim } from "../../../utils/types";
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
import { categorizeDocuments, convertBffClaimToLocalClaim, createExternalLinkFromEnv } from "../../../utils/helpers";
import useClaimsToast from "../../../hooks/useToast";
import { transformClaimToDisplayStatementData } from "../../../utils/helpers";
import SectionHeader from "../../../shared/SectionHeader";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";
import CustomModal from "../../../shared/Modals/CustomModal";
import { StepPage } from "../NewClaim.styles";
import { RpcError } from "grpc-web";
import { getCase } from "../../../utils/api/cases";
import { GetCaseResponse, Case } from "../../../utils/api/protos/messages/cases.message_pb";

interface ClaimsDetailProps {}

const ClaimsDetail: FunctionComponent<ClaimsDetailProps> = (): ReactElement => {
	const { id } = useParams();
	const navigate = useNavigate();
	const toast = useClaimsToast();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [foundClaim, setFoundClaim] = useState<Claim | undefined>();
	const [foundCase, setFoundCase] = useState<Case | undefined>();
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

	const handleFetchCase = async (caseId: number): Promise<void> => {
		setIsLoading(true);

		return getCase(caseId)
			.then((response: GetCaseResponse) => {
				const foundCase: Case | undefined = response.getCase();
				if (foundCase) setFoundCase(foundCase);
				else toast("Error", "Unable to fetch Case associated to this Claim", "error");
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

	const handleGetClaim = async (claimId: number): Promise<void> => {
		setIsLoading(true);

		getClaim(claimId)
			.then(async (result: ClaimsGetClaimResponse) => {
				const responseClaim: BffClaim | undefined = result.getClaim();
				if (responseClaim) {
					setFoundClaim(convertBffClaimToLocalClaim(responseClaim));
					await handleFetchCase(responseClaim.getCaseId());
				}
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
				// if foundClaim. checklistStatus and checklistStatus is not  Confirmed throw error and display toast
				// Check if checklistStatus exists and is not "Confirmed"
				if (!foundClaim?.checklistStatus || foundClaim?.checklistStatus !== ChecklistStatus.Confirmed) {
					// Throw an error
					const errorMessage = "Checklist status is not confirmed.";
					console.error(errorMessage);
					// Display toast
					toast("Error", errorMessage, "error");

					// Optionally, you can throw an error to stop further execution
					throw new Error(errorMessage);
				} else {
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
				}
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
		if (id) {
			const parsedId = parseInt(id);
			handleGetClaim(parsedId);
		}
	}, [id]);

	if (isLoading) {
		return <LoadingSpinner />;
	}

	if (!foundClaim) {
		return <Box>No claim data available.</Box>;
	}

	const categorizedDocs = categorizeDocuments(foundClaim.documents);

	return (
		<LayoutWrapper>
			<>
				{isLoading && <LoadingSpinner />}
				{isApproveClaimModalOpen && getApproveClaimModal()}
				{isCancelClaimModalOpen && getCancelClaimModal()}
				{isUncancelClaimModalOpen && getUncancelClaimModal()}
				{isDenyClaimModalOpen && getDenyClaimModal()}
				<Box width="100%" height="100%">
					<Box mx={8}>
						<StepPage>
							{/* Header Section */}
							<HStack alignItems="center" width="99%" margin="0 auto">
								<Button leftIcon={<HiChevronLeft />} variant="ghost" onClick={() => navigate("/claims")}>
									Back
								</Button>
								<Heading fontSize="21px" fontWeight="700" color="#606060" flex={1} textAlign="center">
									Claim {foundClaim.claimId ? "#" + foundClaim.claimId : ""}{" "}
									{foundClaim.caseId ? "for Case #" + foundClaim.caseId : ""}
									{foundClaim.atty ? (foundClaim.caseId ? ", " : "for ") : ""}
									{foundClaim.atty ? "Attorney #" + foundClaim.atty.getId() : ""}
								</Heading>
								<Box maxWidth="100px" display="flex" flexDirection="column">
									<Badge
										fontSize="sm"
										variant="outline"
										fontWeight={500}
										textTransform="none"
										borderRadius="4px"
										mb="2">
										{foundClaim.status}
									</Badge>
									{/* <Menu>
							<MenuButton as={Button} rightIcon={<ChevronDownIcon />} size="sm">
								Analyst: William Johnson
							</MenuButton>
							<MenuList>
								<MenuItem>Assign to John Doe</MenuItem>
								<MenuItem>Assign to Jane Smith</MenuItem>
								<MenuItem>Assign to William Johnson</MenuItem>
							</MenuList>
						</Menu> */}
								</Box>
							</HStack>

							{/* Tab Navigation */}
							<Tabs colorScheme="orange" align="center" width="100%" margin="5px auto">
								<TabList
									display="flex"
									justifyContent="center"
									gap="22px"
									borderColor="chakra-border-color"
									borderBottomWidth="2px"
									borderBottomStyle="solid">
									{["Details", "Policy", "Payments", "Notes"].map((tab) => (
										<Tab
											key={tab}
											fontSize="18px"
											fontWeight="400"
											lineHeight="normal"
											textAlign="center"
											color="#606060"
											mb="-2px"
											position="relative"
											_selected={{
												color: "#C05621", // Selected color
												borderBottom: "2px solid #C05621"
											}}>
											{tab}
										</Tab>
									))}
								</TabList>

								<TabPanels>
									<TabPanel p={0} pt={4}>
										<VStack spacing={5} align="stretch">
											{/* Claim Information Section */}
											<Box>
												<SectionHeader title="Claim Information" width="100%" />
												<DataCardDisplay
													isStatement={false}
													data={[
														{
															title: "Attorney",
															value: `${foundClaim.atty?.getName()} #${foundClaim.atty?.getId()}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.LampAttorneyUrl, foundClaim.atty?.getId() || "")
														},
														{
															title: "Member / Case",
															value: `${foundClaim.member?.getName()} #${foundClaim.member?.getId()} - PASS #${foundCase?.getCaseid()}, LAMP #${foundCase?.getLampcaseid()}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.MemberPassUrl, foundClaim.member?.getId() || "")
														},
														{
															title: "Date of Initial Consultation",
															value: new Date(foundClaim.dateOfInitialConsultation).toLocaleDateString()
														},
														{
															title: "Final Date of Service",
															value: new Date(foundClaim.finalDateOfService).toLocaleDateString()
														}
													]}
													style={{ width: "100%" }}
												/>
											</Box>

											{/* Services & Billing Section */}
											<Box>
												<SectionHeader title="Services & Billing" width="100%" />
												<DataCardDisplayStatement
													data={transformClaimToDisplayStatementData(foundClaim)}
													style={{ width: "100%" }}
												/>
											</Box>

											{/* Documents Section */}
											<Box>
												<SectionHeader title="Documents" width="100%" />
												<DataCardDisplayDocs
													invoices={categorizedDocs["Invoices"] || []}
													supportingDocuments={categorizedDocs["SupportingDocuments"] || []}
													additionalDocuments={categorizedDocs["AdditionalDocuments"] || []}
													style={{ width: "100%", alignItems: "start", textAlign: "left" }}
												/>
											</Box>
										</VStack>
									</TabPanel>
									<TabPanel>
										{/* Policy Content */}
										<Box>Policy content goes here...</Box>
									</TabPanel>
									<TabPanel>
										{/* Payments Content */}
										<Box>Payments content goes here...</Box>
									</TabPanel>
									<TabPanel>
										{/* Notes Content */}
										<Box>Notes content goes here...</Box>
									</TabPanel>
								</TabPanels>
							</Tabs>
						</StepPage>
					</Box>
				</Box>
			</>
		</LayoutWrapper>
	);
};

export default ClaimsDetail;
