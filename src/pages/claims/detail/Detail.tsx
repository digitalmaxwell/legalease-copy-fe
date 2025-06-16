import { ChevronDownIcon } from "@chakra-ui/icons";
import {
	Badge,
	Box,
	Button,
	HStack,
	Heading,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Select,
	Skeleton,
	Tab,
	TabList,
	TabPanel,
	TabPanels,
	Tabs,
	Textarea,
	Tooltip,
	VStack
} from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useEffect, useState, useRef } from "react";
import { HiChevronLeft } from "react-icons/hi";
import { generatePath, useNavigate, useParams } from "react-router-dom";

// Components
import DataCardDisplay from "../../../shared/DataDisplay/DataDisplay";
import DataCardDisplayDocs from "../../../shared/DataDisplayDocs";
import DataCardDisplayStatement from "../../../shared/DataDisplayStatement";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import ConfirmationModal from "../../../shared/Modals/ConfirmationModal";
import CustomModal from "../../../shared/Modals/CustomModal";
import Notes from "../../../shared/Notes";
import SectionHeader from "../../../shared/SectionHeader/SectionHeader";
import LayoutWrapper from "../../../shared/layout";
import { Page } from "../../../shared/layout/index.styles";
import ClaimPaymentsTable from "../payments/ClaimPaymentsTable";
import ActivityPane from "./ActivityPane";
import Checklist from "./Checklist";
import ServiceBillingEditModal from "./ServiceBillingEditModal";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Utils
import { RouterPathMapping } from "../../../Router";
import { ClaimStatus, emptyFunc, EnvKeys, UserRole } from "../../../utils/consts";
import {
	createExternalLinkFromEnv,
	doesUserHaveRoles,
	transformClaimToDisplayStatementData
} from "../../../utils/helpers";
import { useAuth } from "../../../hooks/useAuth";
import { User } from "../../../utils/types";
import DatePicker from "../../../shared/DetailElement/Elements/DatePicker";

interface ClaimsDetailProps {}

const ChecklistStatuses: Array<ClaimStatus> = [
	ClaimStatus.InReview,
	ClaimStatus.Approved,
	ClaimStatus.Denied,
	ClaimStatus.ClosedNotPaid,
	ClaimStatus.PendingProvider,
	ClaimStatus.PendingVerification,
	ClaimStatus.PendingInternalReview
];

const ClaimsDetail: FunctionComponent<ClaimsDetailProps> = (): ReactElement => {
	const { id } = useParams();
	const {
		claim,
		claimCase,
		analysts,
		isPremiumPaid,
		handleFetchClaim,
		handleAssignAnalyst,
		handleApproveClaim,
		handleDenyClaim,
		handleInReview,
		handleCancelClaim,
		handleUncancelClaim,
		handleQueueClaimForPayment,
		handleClosePaidClaim,
		handleCloseNotPaidClaim,
		handlePendingProvider,
		handlePendingVerification,
		handlePendingInternalReview,
		getServiceLabel,
		handleIsPremiumPaid,
		handleUpdateClaimDueDate
	} = useClaimDetails();
	const navigate = useNavigate();
	const [isInitialLoading, setInitialLoading] = useState(true);
	const [isApproveClaimModalOpen, setIsApproveClaimModalOpen] = useState<boolean>(false);
	const [cancelReason, setCancelReason] = useState<string>("");
	const [denyReason, setDenyReason] = useState<string>("");
	const [isCancelClaimModalOpen, setIsCancelClaimModalOpen] = useState<boolean>(false);
	const [isUncancelClaimModalOpen, setIsUncancelClaimModalOpen] = useState<boolean>(false);
	const [isDenyClaimModalOpen, setIsDenyClaimModalOpen] = useState<boolean>(false);
	const [isInReviewModalOpen, setIsInReviewModalOpen] = useState<boolean>(false);
	const [isQueueClaimForPaymentModalOpen, setIsQueueClaimForPaymentModalOpen] = useState<boolean>(false);
	const [isClosePaidClaimModalOpen, setIsClosePaidClaimModalOpen] = useState<boolean>(false);
	const [isCloseNotPaidClaimModalOpen, setIsCloseNotPaidClaimModalOpen] = useState<boolean>(false);
	const [isPendingProviderModalOpen, setIsPendingProviderModalOpen] = useState<boolean>(false);
	const [isPendingVerificationModalOpen, setIsPendingVerificationModalOpen] = useState<boolean>(false);
	const [isPendingInternalReviewModalOpen, setIsPendingInternalReviewModalOpen] = useState<boolean>(false);
	const [isServiceBillingEditModalOpen, setIsServiceBillingEditModalOpen] = useState<boolean>(false);
	const docEditButtonRef = useRef<HTMLButtonElement>(null);
	const { getUser } = useAuth();

	const resetModals = (): void => {
		setIsApproveClaimModalOpen(false);
		setIsCancelClaimModalOpen(false);
		setIsUncancelClaimModalOpen(false);
		setIsDenyClaimModalOpen(false);
		setIsInReviewModalOpen(false);
		setIsQueueClaimForPaymentModalOpen(false);
		setIsClosePaidClaimModalOpen(false);
		setIsCloseNotPaidClaimModalOpen(false);
		setIsPendingProviderModalOpen(false);
		setIsPendingVerificationModalOpen(false);
		setIsPendingInternalReviewModalOpen(false);
		setIsServiceBillingEditModalOpen(false);
		setCancelReason("");
		setDenyReason("");
	};

	const getMenuList = (): Array<ReactElement> => {
		const menuItems: Array<ReactElement> = [];
		if (claim) {
			if (claim.status === ClaimStatus.InReview) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>Deny</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.Approved) {
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(<MenuItem onClick={() => setIsQueueClaimForPaymentModalOpen(true)}>Queue For Payment</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.QueuedForPayment) {
				menuItems.push(<MenuItem onClick={() => setIsClosePaidClaimModalOpen(true)}>Close As Paid</MenuItem>);
			}
			if ([ClaimStatus.Draft, ClaimStatus.Submitted].includes(claim.status)) {
				menuItems.push(<MenuItem onClick={() => setIsCancelClaimModalOpen(true)}>Cancel</MenuItem>);
			}
			if (claim.status === ClaimStatus.Cancelled) {
				menuItems.push(<MenuItem onClick={() => setIsUncancelClaimModalOpen(true)}>Un-Cancel</MenuItem>);
			}
			if (claim.status === ClaimStatus.Denied) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.ClosedNotPaid) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.PendingProvider) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>{ClaimStatus.Denied}</MenuItem>);
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.PendingVerification) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>{ClaimStatus.Denied}</MenuItem>);
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingInternalReviewModalOpen(true)}>
						{ClaimStatus.PendingInternalReview}
					</MenuItem>
				);
			}
			if (claim.status === ClaimStatus.PendingInternalReview) {
				menuItems.push(
					<Tooltip
						label={!claim.checklistComplete ? "The checklist must be completed before approving this claim" : ""}>
						<MenuItem onClick={() => setIsApproveClaimModalOpen(true)} isDisabled={!claim.checklistComplete}>
							{ClaimStatus.Approved}
						</MenuItem>
					</Tooltip>
				);
				menuItems.push(<MenuItem onClick={() => setIsDenyClaimModalOpen(true)}>{ClaimStatus.Denied}</MenuItem>);
				menuItems.push(<MenuItem onClick={() => setIsInReviewModalOpen(true)}>{ClaimStatus.InReview}</MenuItem>);
				menuItems.push(
					<MenuItem onClick={() => setIsCloseNotPaidClaimModalOpen(true)}>{ClaimStatus.ClosedNotPaid}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingProviderModalOpen(true)}>{ClaimStatus.PendingProvider}</MenuItem>
				);
				menuItems.push(
					<MenuItem onClick={() => setIsPendingVerificationModalOpen(true)}>{ClaimStatus.PendingVerification}</MenuItem>
				);
			}
			if (menuItems.length === 0) {
				menuItems.push(<Box padding="6px 8px">No actions available</Box>);
			}
		}
		return menuItems;
	};

	const getPaidBadge = (): ReactElement => {
		if (typeof isPremiumPaid === "undefined") {
			return <></>;
		} else if (isPremiumPaid) {
			return (
				<Tooltip label="The Premium for this Claim has been Paid">
					<Badge ml="1" colorScheme="green" style={{ verticalAlign: "initial" }}>
						Premium Paid
					</Badge>
				</Tooltip>
			);
		} else {
			return (
				<Tooltip label="The Premium for this Claim has not been Paid">
					<Badge ml="1" colorScheme="red" style={{ verticalAlign: "initial" }}>
						Premium Not Paid
					</Badge>
				</Tooltip>
			);
		}
	};

	const getDueDate = (): ReactElement => {
		const currentUser: User | undefined = getUser();
		let fragment: ReactElement = <></>;

		if (currentUser && doesUserHaveRoles(currentUser, [UserRole.ClaimsManager])) {
			if (claim && claim.dueDate) {
				fragment = (
					<DatePicker
						value={claim.dueDate.toISOString().split("T")[0]}
						min={new Date().toISOString().split("T")[0]}
						onDateChange={(newDate) => handleUpdateClaimDueDate(new Date(newDate))}
						onDateBlur={() => emptyFunc}
						maxH="24px"
					/>
				);
			} else if (claim && !claim.dueDate) {
				fragment = (
					<DatePicker
						value={""}
						min={new Date().toISOString().split("T")[0]}
						onDateChange={(newDate) => handleUpdateClaimDueDate(new Date(newDate))}
						onDateBlur={() => emptyFunc}
						maxH="24px"
					/>
				);
			} else {
				fragment = <>Unknown</>;
			}
		} else {
			fragment = (
				<DatePicker
					value={claim?.dueDate?.toLocaleDateString() || ""}
					onDateChange={() => emptyFunc}
					onDateBlur={() => emptyFunc}
					disabled={true}
					maxH="24px"
				/>
			);
		}

		return fragment;
	};

	// const handleDueDateChange = (pickedDate: string): void => {

	// }

	useEffect(() => {
		if (id) {
			const parsedId = parseInt(id);
			handleFetchClaim(parsedId).finally(() => setInitialLoading(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [id]);

	useEffect(() => {
		if (claim && claim.claimId) {
			handleIsPremiumPaid();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claim]);

	return (
		<LayoutWrapper>
			<HStack height="100%" overflow="hidden" gap="0">
				{isInitialLoading && <LoadingSpinner />}
				<ConfirmationModal
					isOpen={isApproveClaimModalOpen}
					size="3xl"
					message="Are you sure you want to approve this claim?"
					continueText="Confirm"
					onContinue={() => handleApproveClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<CustomModal
					isOpen={isDenyClaimModalOpen}
					size="3xl"
					content={
						<Textarea
							placeholder="Deny Reason..."
							value={denyReason}
							onChange={(event) => setDenyReason(event.target.value)}
						/>
					}
					continueText="Deny"
					onContinue={() => handleDenyClaim(denyReason.trim()).then(() => resetModals())}
					continueDisabled={denyReason.trim().length === 0}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isInReviewModalOpen}
					size="3xl"
					message="Are you sure you want to queue this claim as in review?"
					continueText="Confirm"
					onContinue={() => handleInReview().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<CustomModal
					isOpen={isCancelClaimModalOpen}
					size="3xl"
					content={
						<Textarea
							placeholder="Cancellation Reason..."
							value={cancelReason}
							onChange={(event) => setCancelReason(event.target.value)}
							borderColor="gray.200"
						/>
					}
					continueText="Cancel"
					onContinue={() => handleCancelClaim(cancelReason.trim()).then(() => resetModals())}
					continueDisabled={cancelReason.trim().length === 0}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isUncancelClaimModalOpen}
					size="3xl"
					message="Are you sure you want to un-cancel this claim?"
					continueText="Confirm"
					onContinue={() => handleUncancelClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isQueueClaimForPaymentModalOpen}
					size="3xl"
					message="Are you sure you want to queue this claim for payment?"
					continueText="Confirm"
					onContinue={() => handleQueueClaimForPayment().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isClosePaidClaimModalOpen}
					size="3xl"
					message="Are you sure you want to close this claim as paid?"
					continueText="Confirm"
					onContinue={() => handleClosePaidClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isCloseNotPaidClaimModalOpen}
					size="3xl"
					message="Are you sure you want to close this claim as not paid?"
					continueText="Confirm"
					onContinue={() => handleCloseNotPaidClaim().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isPendingProviderModalOpen}
					size="3xl"
					message="Are you sure you want to queue this claim as pending provider review?"
					continueText="Confirm"
					onContinue={() => handlePendingProvider().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isPendingVerificationModalOpen}
					size="3xl"
					message="Are you sure you want to queue this claim as pending verification?"
					continueText="Confirm"
					onContinue={() => handlePendingVerification().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ConfirmationModal
					isOpen={isPendingInternalReviewModalOpen}
					size="3xl"
					message="Are you sure you want to queue this claim as pending internal review?"
					continueText="Confirm"
					onContinue={() => handlePendingInternalReview().then(() => resetModals())}
					onCancel={() => resetModals()}
				/>
				<ServiceBillingEditModal
					isOpen={isServiceBillingEditModalOpen}
					onClose={() => {
						resetModals();
						handleFetchClaim(parseInt(id ?? ""));
					}}
				/>
				<Box id="pageBody" width="100%" height="100%" overflow="auto">
					<Box mx={8}>
						<Page overflow="initial">
							{/* Header Section */}
							<HStack
								alignItems="center"
								margin="0 auto"
								position="sticky"
								top="0px"
								zIndex="1"
								background="white"
								marginTop="-15px"
								paddingTop="15px">
								<Button leftIcon={<HiChevronLeft />} variant="ghost" onClick={() => navigate("/claims")} mr="80px">
									Back
								</Button>
								<Heading fontSize="21px" fontWeight="700" color="gray.700" flex={1} textAlign="center">
									Claim {id ? "#" + id : ""} {claim?.caseId ? "for Case #" + claim?.caseId : ""}
									{claim?.atty ? (claim?.caseId ? ", " : "for ") : ""}
									{claim?.atty ? "Attorney #" + claim?.atty.getId() : ""}
								</Heading>
								<Box maxWidth="200px" display="flex" flexDirection="column" alignItems="flex-end">
									<Box display="flex" justifyContent="right" mb="2">
										<Menu variant="outline" gutter={0}>
											<MenuButton
												as={Button}
												rightIcon={<ChevronDownIcon fontSize="xl" marginRight="0" />}
												variant="outline"
												borderColor={"gray.500"}
												size="xs"
												fontSize="sm"
												fontWeight={500}
												paddingRight="5px"
												borderRadius="3px">
												{claim?.status}
											</MenuButton>
											<MenuList fontSize="14px" padding="0" borderRadius="2px" minWidth="120px">
												{getMenuList()}
											</MenuList>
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
											Object.keys(claim?.assignedAnalyst ?? {}).length
												? claim?.assignedAnalyst?.getId().toString() ?? ""
												: ""
										}>
										{(claim?.assignedAnalyst == null || Object.keys(claim?.assignedAnalyst).length === 0) && (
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
														Object.keys(claim?.assignedAnalyst ?? {}).length > 0 &&
														key.getId() === claim?.assignedAnalyst?.getId()
													}>
													{key.getName()}
												</option>
											))}
									</Select>
									{claim?.dueDate && (
										<Box fontSize="sm" fontWeight={500} color="gray.700" textAlign="right" marginBottom="8px">
											Due: {new Date(claim.dueDate).toLocaleDateString()}
										</Box>
									)}
									{claim?.status === ClaimStatus.Draft && (
										<Button
											size="sm"
											colorScheme="orange"
											padding={2}
											onClick={() =>
												navigate(
													generatePath(RouterPathMapping.ClaimIntake, {
														id: claim.claimId?.toString() ?? null
													})
												)
											}>
											Continue
										</Button>
									)}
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
									borderBottomStyle="solid"
									position="sticky"
									top="80px"
									background="white"
									zIndex="1">
									{["Details", "Policy", "Payments", "Notes"].map((tab) => (
										<Tab
											key={tab}
											fontSize="18px"
											fontWeight="400"
											lineHeight="normal"
											textAlign="center"
											color="gray.700"
											mb="-2px"
											position="relative"
											_selected={{
												color: "orange.600", // Selected color
												borderBottom: "2px solid",
												borderBottomColor: "orange.600"
											}}>
											{tab}
										</Tab>
									))}
								</TabList>

								<TabPanels>
									<TabPanel p={0} pt={4}>
										<VStack spacing={5} align="stretch">
											{/* Checklist Section */}
											{claim && ChecklistStatuses.indexOf(claim.status) > -1 && (
												<Box>
													<SectionHeader title="Checklist" width="100%" />
													<Box bg="offWhite" borderRadius="5px" px={4} py={2}>
														<Checklist />
													</Box>
												</Box>
											)}
											{/* Claim Information Section */}
											<Box>
												<SectionHeader title="Claim Information" width="100%" />
												<Skeleton isLoaded={!!claim} endColor="gray.200">
													<DataCardDisplay
														data={[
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
																title: "Member",
																value: `${claim?.member?.getName()} #${claim?.member?.getId()}`,
																isurl: true,
																url: createExternalLinkFromEnv(EnvKeys.MemberPassUrl, claim?.member?.getId() || "")
															},
															{
																title: "Attorney",
																value: `${claim?.atty?.getName()} #${claim?.atty?.getId()}`,
																isurl: true,
																url: createExternalLinkFromEnv(EnvKeys.LampAttorneyUrl, claim?.atty?.getId() || "")
															},

															{
																title: "Date of Initial Consultation",
																value: claim ? `${new Date(claim.dateOfInitialConsultation).toLocaleDateString()}` : "",
																childElements: getPaidBadge()
															},
															{
																title: "Final Date of Service",
																value: claim ? new Date(claim.finalDateOfService).toLocaleDateString() : ""
															},
															{
																title: "Due Date",
																value: "",
																childElements: getDueDate()
															},
															{
																title: "Submitted",
																value: claim?.submittedAt ? new Date(claim.submittedAt).toLocaleDateString() : ""
															},
															{
																title: "Approved",
																value: claim?.approvedAt ? new Date(claim.approvedAt).toLocaleDateString() : ""
															}
														]}
														style={{ width: "100%" }}
													/>
												</Skeleton>
											</Box>

											{/* Services & Billing Section */}
											<Box>
												<SectionHeader
													title="Services & Billing"
													width="100%"
													showEditButton={
														claim?.status &&
														[
															ClaimStatus.InReview,
															ClaimStatus.PendingInternalReview,
															ClaimStatus.PendingProvider,
															ClaimStatus.PendingVerification
														].includes(claim.status)
													}
													onEditButtonClick={() => setIsServiceBillingEditModalOpen(true)}
												/>
												<Skeleton isLoaded={!!claim} endColor="gray.200">
													<DataCardDisplayStatement
														data={claim ? transformClaimToDisplayStatementData(claim, getServiceLabel) : undefined}
														style={{ width: "100%" }}
													/>
												</Skeleton>
											</Box>

											{/* Documents Section */}
											<Box mt="32px">
												<SectionHeader
													title={"Documents"}
													width="100%"
													showEditButton={
														claim?.status &&
														[
															ClaimStatus.Draft,
															ClaimStatus.InReview,
															ClaimStatus.PendingInternalReview,
															ClaimStatus.PendingProvider,
															ClaimStatus.PendingVerification
														].includes(claim.status)
													}
													onEditButtonClick={() => {
														if (docEditButtonRef.current) {
															docEditButtonRef.current.click();
														}
													}}
												/>
												{claim && (
													<DataCardDisplayDocs
														showEditButton={true}
														useExternalEditButton={true}
														buttonRef={docEditButtonRef}
														isPermanentDeleteEnabled={false}
													/>
												)}
											</Box>
										</VStack>
									</TabPanel>
									<TabPanel>
										{/* Policy Content */}
										<Box>Policy content goes here...</Box>
									</TabPanel>
									<TabPanel>{claim && claim.caseId && <ClaimPaymentsTable caseId={claim?.caseId} />}</TabPanel>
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

			{/* Service Billing Edit Modal */}
			{isServiceBillingEditModalOpen && claim && (
				<ServiceBillingEditModal
					isOpen={isServiceBillingEditModalOpen}
					onClose={() => {
						resetModals();
						handleFetchClaim(parseInt(id ?? ""));
					}}
				/>
			)}
		</LayoutWrapper>
	);
};

export default ClaimsDetail;
