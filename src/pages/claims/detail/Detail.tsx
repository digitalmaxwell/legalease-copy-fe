import { ChevronDownIcon } from "@chakra-ui/icons";
import {
	Box,
	Button,
	HStack,
	Heading,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Select,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
	Textarea,
	Tooltip,
	VStack
} from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { HiChevronLeft } from "react-icons/hi";
import { useNavigate, useParams } from "react-router-dom";

// Components
import DataCardDisplay from "../../../shared/DataDisplay";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";
import CustomModal from "../../../shared/Modals/CustomModal";
import Notes from "../../../shared/Notes";
import SectionHeader from "../../../shared/SectionHeader";
import LayoutWrapper from "../../../shared/layout";
import { Page } from "../../../shared/layout/index.styles";
import ActivityPane from "./ActivityPane";
import Checklist from "./Checklist";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Utils
import { ChecklistStatus, ClaimStatus, DocumentCategory, EnvKeys } from "../../../utils/consts";
import {
	categorizeDocuments,
	createExternalLinkFromEnv,
	transformClaimToDisplayStatementData
} from "../../../utils/helpers";

interface ClaimsDetailProps {}

const ClaimsDetail: FunctionComponent<ClaimsDetailProps> = (): ReactElement => {
	const { id } = useParams();
	const {
		isLoading,
		claim,
		claimCase,
		analysts,
		handleFetchClaim,
		handleClaimUpsert,
		handleAssignAnalyst,
		handleApproveClaim,
		handleDenyClaim,
		handleCancelClaim,
		handleUncancelClaim
	} = useClaimDetails();
	const navigate = useNavigate();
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
	};

	const getMenuList = (): ReactElement => {
		if (claim) {
			if (
				claim.status !== ClaimStatus.Approved &&
				claim.status !== ClaimStatus.Cancelled &&
				claim.status !== ClaimStatus.Denied
			) {
				return (
					<>
						<Tooltip
							label={
								claim.checklistStatus !== ChecklistStatus.Confirmed
									? "The checklist must be completed before approving this claim"
									: ""
							}>
							<MenuItem
								onClick={() => setIsApproveClaimModalOpen(true)}
								isDisabled={claim.checklistStatus !== ChecklistStatus.Confirmed}>
								Approve
							</MenuItem>
						</Tooltip>
						<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>Deny</MenuItem>
						<MenuItem onClick={() => setIsCancelClaimModalOpen(true)}>Cancel</MenuItem>
					</>
				);
			} else if (claim.status === ClaimStatus.Approved || claim.status === ClaimStatus.Denied) {
				return <Box paddingLeft="8px">No Actions available...</Box>;
			} else if (claim.status === ClaimStatus.Cancelled) {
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
					onContinue={() => handleApproveClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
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
					onContinue={() => handleCancelClaim(cancelReason.trim()).then(() => resetModals())}
					continueDisabled={cancelReason.trim().length === 0}
					onCancel={() => resetModals()}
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
					onContinue={() => handleUncancelClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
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
					onContinue={() => handleDenyClaim(denyReason.trim()).then(() => resetModals())}
					continueDisabled={denyReason.trim().length === 0}
					onCancel={() => resetModals()}
				/>
			</>
		);
	};
	useEffect(() => {
		if (id) {
			const parsedId = parseInt(id);
			handleFetchClaim(parsedId);
		}
	}, [id]);

	if (isLoading) {
		return <LoadingSpinner />;
	}

	if (!claim) {
		return <Box>No claim data available.</Box>;
	}

	const categorizedDocs = categorizeDocuments(claim.documents);

	return (
		<LayoutWrapper>
			<HStack height="100%" overflow="hidden" gap="0">
				{isLoading && <LoadingSpinner />}
				{isApproveClaimModalOpen && getApproveClaimModal()}
				{isCancelClaimModalOpen && getCancelClaimModal()}
				{isUncancelClaimModalOpen && getUncancelClaimModal()}
				{isDenyClaimModalOpen && getDenyClaimModal()}
				<Box width="100%" height="100%" overflow="auto">
					<Box mx={8}>
						<Page>
							{/* Header Section */}
							<HStack alignItems="center" width="99%" margin="0 auto">
								<Button leftIcon={<HiChevronLeft />} variant="ghost" onClick={() => navigate("/claims")} mr="80px">
									Back
								</Button>
								<Heading fontSize="21px" fontWeight="700" color="#606060" flex={1} textAlign="center">
									Claim {claim.claimId ? "#" + claim.claimId : ""} {claim.caseId ? "for Case #" + claim.caseId : ""}
									{claim.atty ? (claim.caseId ? ", " : "for ") : ""}
									{claim.atty ? "Attorney #" + claim.atty.getId() : ""}
								</Heading>
								<Box maxWidth="200px" display="flex" flexDirection="column" alignItems="flex-end">
									<Box display="flex" justifyContent="right" mb="2">
										<Menu variant="outline">
											<MenuButton
												as={Button}
												rightIcon={<ChevronDownIcon />}
												variant="outline"
												borderColor={"gray.500"}
												size="xs"
												fontSize="sm"
												fontWeight={500}
												borderRadius="3px">
												{claim.status}
											</MenuButton>
											<MenuList>{getMenuList()}</MenuList>
										</Menu>
									</Box>
									<Select
										size="xs"
										borderColor={"gray.500"}
										_hover={{ borderColor: "gray.400" }}
										marginBottom="8px"
										borderRadius="3px"
										fontSize="sm"
										fontWeight={500}
										onChange={(event) => handleAssignAnalyst(+event.target.value)}
										value={
											Object.keys(claim.assignedAnalyst).length ? claim.assignedAnalyst.getId().toString() ?? "" : ""
										}>
										{(claim.assignedAnalyst == null || Object.keys(claim.assignedAnalyst).length === 0) && (
											<option key={""} value={"None"} selected>
												None
											</option>
										)}
										{analysts &&
											analysts.map((key) => (
												<option
													key={key.getId()}
													value={key.getId()}
													disabled={
														Object.keys(claim.assignedAnalyst).length > 0 &&
														key.getId() === claim.assignedAnalyst?.getId()
													}>
													{key.getName()}
												</option>
											))}
									</Select>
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
											{/* Checklist Section */}
											{claim.status === ClaimStatus.InReview && (
												<Box>
													<SectionHeader title="Checklist" width="100%" />
													<Box bg="#F5F5F5" borderRadius="5px" px={4} py={2}>
														<Checklist />
													</Box>
												</Box>
											)}
											{/* Claim Information Section */}
											<Box>
												<SectionHeader title="Claim Information" width="100%" />
												<DataCardDisplay
													isStatement={false}
													data={[
														{
															title: "Attorney",
															value: `${claim.atty?.getName()} #${claim.atty?.getId()}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.LampAttorneyUrl, claim.atty?.getId() || "")
														},
														{
															title: "Member",
															value: `${claim.member?.getName()} #${claim.member?.getId()}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.MemberPassUrl, claim.member?.getId() || "")
														},
														{
															title: "PASS Case",
															value: `#${claim?.caseId}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.PassUrl, claim?.caseId || "")
														},
														{
															title: "LAMP Case",
															value: `#${claimCase?.getLampcaseid()}`,
															isurl: true,
															url: createExternalLinkFromEnv(EnvKeys.LampCaseUrl, claimCase?.getLampcaseid() || "")
														},
														{
															title: "Date of Initial Consultation",
															value: new Date(claim.dateOfInitialConsultation).toLocaleDateString()
														},
														{
															title: "Final Date of Service",
															value: new Date(claim.finalDateOfService).toLocaleDateString()
														}
													]}
													style={{ width: "100%" }}
												/>
											</Box>

											{/* Services & Billing Section */}
											<Box>
												<SectionHeader title="Services & Billing" width="100%" />
												<DataCardDisplayStatement
													data={transformClaimToDisplayStatementData(claim)}
													style={{ width: "100%" }}
												/>
											</Box>

											{/* Documents Section */}
											<Box>
												<SectionHeader title="Documents" width="100%" />
												<DataCardDisplayDocs
													invoices={categorizedDocs[DocumentCategory.Invoices] || []}
													supportingDocuments={categorizedDocs[DocumentCategory.SupportingDocuments] || []}
													additionalDocuments={categorizedDocs[DocumentCategory.ProofOfFullTimeSchoolEnrollment] || []}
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
										{/* Notes Content-> pass claimID for  */}
										<Notes />
									</TabPanel>
								</TabPanels>
							</Tabs>
						</Page>
					</Box>
				</Box>
				<ActivityPane />
			</HStack>
		</LayoutWrapper>
	);
};

export default ClaimsDetail;
