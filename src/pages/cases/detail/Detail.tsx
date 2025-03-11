import { Box, Button, HStack, Heading, Skeleton, Table, Tbody, Td, Th, Thead, Tr } from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useEffect, useState } from "react";
import { HiChevronLeft } from "react-icons/hi";
import { Link, Location, generatePath, useLocation, useNavigate, useParams } from "react-router-dom";

// Components
import DataCardDisplay from "../../../shared/DataDisplay/DataDisplay";
import LinkableTableCell from "../../../shared/DataTable/shared/LinkableTableCell";
import LoadingSpinner from "../../../shared/LoadingSpinner/LoadingSpinner";
import SectionHeader from "../../../shared/SectionHeader/SectionHeader";
import LayoutWrapper from "../../../shared/layout";
import { Page } from "../../../shared/layout/index.styles";

// Providers
import { useAttorneyProvider } from "../../../context-providers/attorney-provider";

// Protos
import { ClaimsService } from "../../../utils/api/protos/messages/claims.message_pb";

// Utils
import { RouterPathMapping } from "../../../Router";
import { ClaimStatus } from "../../../utils/consts";
import { convertUnixTimestampToLocalDate } from "../../../utils/helpers";
import { AttorneyClaimDetailListItem } from "../../../utils/types";

interface CaseDetailProps {}

const AttorneyCaseDetail: FunctionComponent<CaseDetailProps> = (): ReactElement => {
	const { id } = useParams();
	const { claimCase, claimList, handleFetchCase, handleFetchClaimsData } = useAttorneyProvider();
	const navigate = useNavigate();
	const { state } = useLocation() as Location<{ from: string }>;
	const [isInitialLoading, setInitialLoading] = useState(true);

	useEffect(() => {
		if (id) {
			const parsedId = parseInt(id);
			handleFetchCase(parsedId);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [id]);

	useEffect(() => {
		if (claimCase) {
			handleFetchClaimsData(claimCase.getAttyid()).finally(() => setInitialLoading(false));
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [claimCase]);

	return (
		<LayoutWrapper>
			<HStack height="100%" overflow="hidden" gap="0">
				{isInitialLoading && <LoadingSpinner />}
				<Box width="100%" height="100%" overflow="auto">
					<Box mx={8}>
						<Page>
							{/* Header Section */}
							<HStack alignItems="center" width="99%" marginBottom="1%">
								<Button
									leftIcon={<HiChevronLeft />}
									variant="ghost"
									onClick={() => navigate(state?.from ?? RouterPathMapping.AttorneyCases)}
									mr="80px">
									Back
								</Button>
								<Heading fontSize="21px" fontWeight="700" color="gray.700" flex={1} textAlign="center">
									Case {id ? "#" + id : ""}:&nbsp;{claimCase?.getProvidername() || ""}
								</Heading>
								<Button
									colorScheme="orange"
									as={Link}
									to={generatePath(RouterPathMapping.Attorney_ClaimCreate, {
										caseId: claimCase?.getCaseid().toString() || ""
									})}>
									Create Claim
								</Button>
							</HStack>
							<Box>
								<SectionHeader title="Case Information" width="100%" />
								<Skeleton isLoaded={!!claimCase} endColor="gray.200">
									<DataCardDisplay
										leftSideRows={2}
										rightSideRows={2}
										data={[
											{
												title: "PASS Case ID",
												value: `${claimCase?.getCaseid() || ""}`,
												isurl: false
											},
											{
												title: "LAMP Case ID",
												value: `${claimCase?.getLampcaseid() || ""}`,
												isurl: false
											},
											{
												title: "Legal Matter Location",
												value: `${claimCase?.getProvidercity() || ""}, ${claimCase?.getProviderstate() || ""}, ${claimCase?.getProviderzip() || ""}`,
												isurl: false
											},
											{
												title: "Submitted On",
												value: `${convertUnixTimestampToLocalDate(claimCase?.getIntakedate() || 0).toLocaleString()}`,
												isurl: false
											},
											{
												title: "Accepted On",
												value: `${convertUnixTimestampToLocalDate(claimCase?.getReferralaccepteddate() || 0).toLocaleString()}`,
												isurl: false
											}
										]}
										style={{ width: "100%" }}
									/>
								</Skeleton>
							</Box>
							<Box>
								<SectionHeader title="Member Information" width="100%" />
								<Skeleton isLoaded={!!claimCase} endColor="gray.200">
									<DataCardDisplay
										leftSideRows={2}
										rightSideRows={1}
										data={[
											{
												title: "Member ID",
												value: `${claimCase?.getMemberid() || ""}`,
												isurl: false
											},
											{
												title: "Member Name",
												value: `${claimCase?.getClientnamefirst() || ""} ${claimCase?.getClientnamelast() || ""}`,
												isurl: false
											},
											{
												title: "Group Name",
												value: `${claimCase?.getClientgroupid() || 0}`,
												isurl: false
											}
										]}
										style={{ width: "100%" }}
									/>
								</Skeleton>
							</Box>
							<SectionHeader title="Claims" width="100%" />
							<Skeleton isLoaded={!!claimCase} endColor="gray.200">
								<Table>
									<Thead>
										<Tr>
											<Th>Claim ID</Th>
											<Th>Services</Th>
											<Th>Amount</Th>
											<Th>Submitted</Th>
											<Th>Status</Th>
											<Th>&nbsp;</Th>
										</Tr>
									</Thead>
									<Tbody>
										{claimList.map((claim: AttorneyClaimDetailListItem) => (
											<Tr key={claim.id}>
												<Td>
													<LinkableTableCell
														Contents={claim.id}
														To={generatePath(RouterPathMapping.Attorney_ClaimDetail, {
															id: claim.id.toString()
														})}
													/>
												</Td>
												<Td>{claim.services.map((svc: ClaimsService) => svc.getLegalBenefitId()).join(", ")}</Td>
												<Td>{claim.amount?.getValue() || ""}</Td>
												<Td>
													{claim.submitted > 0 && convertUnixTimestampToLocalDate(claim.submitted).toLocaleDateString()}
												</Td>
												<Td>{claim.status}</Td>
												<Td>
													{claim.status === ClaimStatus.Draft && (
														<Button
															colorScheme="orange"
															as={Link}
															to={generatePath(RouterPathMapping.Attorney_ClaimIntake, {
																id: claim.id.toString()
															})}>
															Continue
														</Button>
													)}
												</Td>
											</Tr>
										))}
									</Tbody>
								</Table>
							</Skeleton>
						</Page>
					</Box>
				</Box>
			</HStack>
		</LayoutWrapper>
	);
};

export default AttorneyCaseDetail;
