import { Button, Text } from "@chakra-ui/react";
import { RpcError } from "grpc-web";
import { FunctionComponent, ReactElement, useState } from "react";

// Components
import CustomModal from "../../shared/Modals/CustomModal";

// Hooks
import { useAuth } from "../../hooks/useAuth";
import useClaimsToast from "../../hooks/useToast";

// Protos
import {
	ExportPaymentsToCsvResponse,
	GetApprovedCountForAnalystResponse
} from "../../utils/api/protos/messages/claims.message_pb";

// Utils
import { exportPaymentsToCsv, getApprovedClaimCountForAnalyst } from "../../utils/api/claims";
import { UserRole } from "../../utils/consts";
import { handleDocClick } from "../../utils/helpers";

interface NewPaymentExportButtonProps {
	onExport(): void;
}

/**
 * Handles the Payments export listing page
 * @param props typeof: PaymentsPageProps
 * @returns ReactElement
 */
const NewPaymentExportButton: FunctionComponent<NewPaymentExportButtonProps> = (
	props: NewPaymentExportButtonProps
): ReactElement => {
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
	const [approvedClaimCount, setApprovedClaimCount] = useState<number>(0);
	const { getUser } = useAuth();
	const user = getUser();
	const toast = useClaimsToast();

	const handleExportClaims = async (): Promise<void> => {
		setIsLoading(true);

		await exportPaymentsToCsv()
			.then((response: ExportPaymentsToCsvResponse) => {
				const fileId: string = response.getFileId();
				const fileName: string = response.getFileName();
				handleDocClick(fileId, toast, false, fileName);
			})
			.catch((err) => {
				console.error((err as RpcError).message);
				toast("Error", (err as RpcError).message, "error");
			})
			.finally(() => {
				setIsLoading(false);
				if (isExportModalOpen) setIsExportModalOpen(false);
				props.onExport();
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
					size="lg"
					content={<Text>There are too many Claims to Export. Please contact Support.</Text>}
					onContinue={() => setIsExportModalOpen(false)}
					onCancel={() => setIsExportModalOpen(false)}
					continueText={"Okay"}
				/>
			);
		} else if (approvedClaimCount > 0) {
			return (
				<CustomModal
					isOpen={isExportModalOpen}
					title={"New Payments Export"}
					size="lg"
					content={
						<Text>
							{approvedClaimCount} {approvedClaimCount > 1 ? "Claims are" : "Claim is"} ready to be Queued for Payment.
							Continue?
						</Text>
					}
					onContinue={() => handleExportClaims()}
					onCancel={() => setIsExportModalOpen(false)}
					continueText={"Continue"}
				/>
			);
		} else {
			return (
				<CustomModal
					isOpen={isExportModalOpen}
					title={"New Payments Export"}
					size="lg"
					content={<Text>You have no Approved Claims available for Export.</Text>}
					onContinue={() => setIsExportModalOpen(false)}
					onCancel={() => setIsExportModalOpen(false)}
					continueText={"Okay"}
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
			{isExportModalOpen && getExportModal()}
			<Button marginRight={4} size="sm" onClick={() => canUserExport()} colorScheme="orange" padding={2}>
				New Payments Export
			</Button>
		</>
	);
};

export default NewPaymentExportButton;
