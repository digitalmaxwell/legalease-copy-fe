import { Box, Button, Text } from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useState } from "react";

// Components
import LoadingSpinner from "../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../shared/layout";
import { Page } from "../../shared/layout/index.styles";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";

// Utils
import { UserRole } from "../../utils/consts";
import { exportClaimsToCsv, getApprovedClaimCountForAnalyst } from "../../utils/api/claims";
import {
	ExportClaimsToCsvResponse,
	GetApprovedCountForAnalystResponse
} from "../../utils/api/protos/messages/claims.message_pb";
import { handleDocClick } from "../../utils/helpers";
import { RpcError } from "grpc-web";
import CustomModal from "../../shared/Modals/CustomModal";

interface PaymentsPageProps {}

/**
 * Handles the Payments export listing page
 * @param props typeof: PaymentsPageProps
 * @returns ReactElement
 */
const PaymentsPage: FunctionComponent<PaymentsPageProps> = (props: PaymentsPageProps): ReactElement => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
	const [approvedClaimCount, setApprovedClaimCount] = useState<number>(0);
	const { getUser } = useAuth();
	const user = getUser();
	const toast = useClaimsToast();

	const handleExportClaims = async (): Promise<void> => {
		setIsLoading(true);

		await exportClaimsToCsv()
			.then((response: ExportClaimsToCsvResponse) => {
				const fileId: string = response.getFileId();
				handleDocClick(fileId, toast);
			})
			.catch((err) => {
				console.error((err as RpcError).message);
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => {
				setIsLoading(false);
				if (isExportModalOpen) setIsExportModalOpen(false);
			});
	};

	const getExportCount = async (): Promise<void> => {
		setIsLoading(true);
		await getApprovedClaimCountForAnalyst()
			.then((response: GetApprovedCountForAnalystResponse) => {
				setApprovedClaimCount(response.getCount());
				setIsExportModalOpen(true);
			})
			.catch((err) => {
				console.error((err as RpcError).message);
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => {
				setIsLoading(false);
			});
	};

	const getExportModal = (): ReactElement => {
		if (approvedClaimCount >= 5000) {
			return (
				<CustomModal
					isOpen={isExportModalOpen}
					title={"New Payments Export"}
					content={<Text>There are too many Claims to Export. Please contact Support.</Text>}
					onContinue={() => setIsExportModalOpen(false)}
					onCancel={() => setIsExportModalOpen(false)}
					continueText={"Continue"}
				/>
			);
		} else if (approvedClaimCount > 0) {
			return (
				<CustomModal
					isOpen={isExportModalOpen}
					title={"New Payments Export"}
					content={
						<Text>
							{approvedClaimCount} {approvedClaimCount > 1 ? "Claims are" : "Claim is"} ready to be Queued for Payment.
							Continue?
						</Text>
					}
					onContinue={() => handleExportClaims()}
					onCancel={() => setIsExportModalOpen(false)}
				/>
			);
		} else {
			return (
				<CustomModal
					isOpen={isExportModalOpen}
					title={"New Payments Export"}
					content={<Text>You have no Approved Claims available for Export.</Text>}
					onContinue={() => setIsExportModalOpen(false)}
					onCancel={() => setIsExportModalOpen(false)}
					continueText={"Continue"}
				/>
			);
		}
	};

	const canUserExport = (): void => {
		const allowedRoles: Array<UserRole> = [
			UserRole.ClaimsAnalyst,
			UserRole.ClaimsManager,
			UserRole.ClaimsAdministrator
		];
		if (!allowedRoles.includes((user?.role as UserRole) || "")) {
			toast("Access Denied", "You do not have the correct permission to create a payments export", "warning");
		} else getExportCount();
	};

	return (
		<>
			{isLoading && <LoadingSpinner />}
			{isExportModalOpen && getExportModal()}
			<LayoutWrapper>
				<Box>
					<Box mx={8}>
						<Page minH="500px">
							<Button marginRight={4} size="sm" onClick={() => canUserExport()} colorScheme="orange" padding={2}>
								New Payments Export
							</Button>
						</Page>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default PaymentsPage;
