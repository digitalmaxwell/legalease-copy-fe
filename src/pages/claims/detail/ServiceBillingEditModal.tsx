import {
	Button,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Tooltip
} from "@chakra-ui/react";
import { useMemo, useEffect } from "react";
import { useParams } from "react-router-dom";

// Components
import Billing from "../steps/Billing";
import Services from "../steps/Services";

// Providers
import { useClaim } from "../../../context-providers/claims-provider";
import useClaimsToast from "../../../hooks/useToast";

// Types
import { validateClaimsBilling } from "../../../utils/api/claims";

interface ServiceBillingEditModalProps {
	isOpen: boolean;
	onCancel(): void;
	onUpdate(): void;
}

export default function ServiceBillingEditModal({ isOpen, onCancel, onUpdate }: ServiceBillingEditModalProps) {
	const { id } = useParams();
	const toast = useClaimsToast();

	const { claim, localClaim, localBenefits, setLocalClaim, handleFetchClaim, handleClaimUpsert } = useClaim();

	const handleCancel = () => {
		setLocalClaim(claim);
		onCancel();
	};

	useEffect(() => {
		handleFetchClaim(+(id ?? "0"));
	}, []);

	const validationError = useMemo(() => {
		return validateClaimsBilling(localClaim, localBenefits);
	}, [localClaim, localBenefits]);

	const handleSubmitUpdate = async () => {
		const isSuccess = await handleClaimUpsert(localClaim, true);
		if (isSuccess) {
			toast(undefined, "Services & Billing updated successfully", "success");
			onUpdate();
		}
	};

	return isOpen ? (
		<Modal isOpen={isOpen} isCentered={true} onClose={handleCancel} size="4xl" closeOnOverlayClick={false}>
			<ModalOverlay />
			<ModalContent fontWeight={"normal"}>
				<ModalHeader paddingY="2">Edit Services & Billing</ModalHeader>
				<ModalBody
					maxHeight="90vh"
					overflow="auto"
					borderTop={"1px solid"}
					borderTopColor={"white"}
					borderBottom="1px solid"
					borderBottomColor="white"
					pb="20px">
					<Services
						isInAdminMode={true}
						currentStep={0}
						handleStepPrevious={() => {
							// Does nothing
						}}
						handleStepClick={() => {
							// Does nothing
						}}
					/>
					<Billing
						isInAdminMode={true}
						handleStepPrevious={() => {
							// Does nothing
						}}
						handleStepClick={() => {
							// Does nothing
						}}
						currentStep={0}
					/>
				</ModalBody>
				<ModalFooter>
					<Button variant="ghost" mr="5" onClick={handleCancel}>
						Cancel
					</Button>
					<Button variant="ghost" mr="5" onClick={() => setLocalClaim(claim)}>
						Reset
					</Button>
					<Tooltip label={validationError}>
						<Button
							colorScheme={"orange"}
							type="submit"
							autoFocus={true}
							isDisabled={!!validationError}
							onClick={handleSubmitUpdate}>
							Update
						</Button>
					</Tooltip>
				</ModalFooter>
			</ModalContent>
		</Modal>
	) : (
		<></>
	);
}
