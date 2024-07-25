import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import LayoutWrapper from "../../../shared/layout";
import { Box, HStack } from "@chakra-ui/react";
import DataCard from "../../../shared/DataCard/DataCard";
import { emptyFunc } from "../../../utils/consts";
import DetailRow from "../../../shared/DetailElement/DetailRow";
import DetailField from "../../../shared/DetailElement/DetailField";
import { Claim, ClaimDocument, ClaimService } from "../../../utils/types";
import useClaimsToast from "../../../hooks/useToast";
import { getClaim } from "../../../utils/api/claims";
import { ClaimsGetResponse } from "../../../utils/api/protos/messages/claims.message_pb";
import { Claim as BffClaim } from "../../../utils/api/protos/messages/claims.message_pb";
import { convertBffClaimToLocalClaim } from "../../../utils/helpers";

interface ClaimsDetailProps {}

const ClaimsDetail: FunctionComponent<ClaimsDetailProps> = (props: ClaimsDetailProps): ReactElement => {
	const {} = props;
	const { id } = useParams();
	const toast = useClaimsToast();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [foundClaim, setFoundClaim] = useState<Claim | undefined>();

	const handleGetClaim = async (claimId: number): Promise<void> => {
		setIsLoading(true);

		getClaim(claimId)
			.then((result: ClaimsGetResponse) => {
				const responseClaim: BffClaim | undefined = result.getClaim();
				if (responseClaim) setFoundClaim(convertBffClaimToLocalClaim(responseClaim));
			})
			.catch((err) => {
				console.error("There was a problem fetching the Claim\n", err);
				toast("Error", "There was a problem processing the Claim", "error");
			})
			.finally(() => setIsLoading(false));
	};

	const getBasicInformation = (): ReactElement => {
		if (foundClaim) {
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
							<DetailRow label={`Legal Benefit: ${svc.legalBenefit.legalBenefitId}`}>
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
		return <>Soon&trade;</>;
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
	}, []);

	return (
		<>
			{isLoading && <LoadingSpinner />}
			<LayoutWrapper>
				<Box data-testid="claims-detail-wrapper" padding="10px">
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
