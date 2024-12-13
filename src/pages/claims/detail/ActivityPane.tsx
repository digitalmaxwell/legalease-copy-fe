import { CloseIcon } from "@chakra-ui/icons";
import { Box, Button, Collapse, HStack, Heading, IconButton, Text, VStack } from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { MdFilterList } from "react-icons/md";

// Components
import DetailField from "../../../shared/DetailElement/DetailField";

// Providers
import { useClaimDetails } from "../../../context-providers/claims-details-provider";

// Utils
import { UserRole } from "../../../utils/consts";
import { convertUnixTimestampToLocalDate, formatMixedCaseName, formatUpperSnakeCaseName } from "../../../utils/helpers";

export default function ActivityPane() {
	const { activities, activityTypes, handleFetchActivities } = useClaimDetails();
	const [filterActivityType, setFilterActivityType] = useState<string>("");
	const [appliedFilterActivityType, setAppliedFilterActivityType] = useState<string>("");
	const [filterRole, setFilterRole] = useState<string>("");
	const [appliedFilterRole, setAppliedFilterRole] = useState<string>("");
	const [showFilterActivityMenu, setShowFilterActivityMenu] = useState(false);

	const clearFilter = () => {
		setShowFilterActivityMenu(false);
		setFilterActivityType("");
		setAppliedFilterActivityType("");
		setFilterRole("");
		setAppliedFilterRole("");
	};

	const shownActivitiesText = useMemo(() => {
		if (appliedFilterActivityType === "" && appliedFilterRole === "") return "All";
		if (appliedFilterActivityType !== "" && appliedFilterRole !== "") return "Role & Activity Type";
		if (appliedFilterActivityType === "" && appliedFilterRole !== "")
			return formatMixedCaseName(appliedFilterRole.toString()) + " Role";
		if (appliedFilterActivityType !== "" && appliedFilterRole === "")
			return formatUpperSnakeCaseName(appliedFilterActivityType.toString()) + " Type";
	}, [appliedFilterRole, appliedFilterActivityType]);

	const filteredActivities = useMemo(() => {
		return (
			activities?.filter(
				(activity) =>
					(appliedFilterRole === "" || appliedFilterRole === activity.getUserRole()) &&
					(appliedFilterActivityType === "" || appliedFilterActivityType === activity.getActivityType()?.getId())
			) ?? []
		);
	}, [activities, appliedFilterRole, appliedFilterActivityType]);

	return (
		<VStack
			height="100%"
			minW="340px"
			bg="white"
			gap="0"
			display={"flex"}
			boxShadow="2px 5px 7px 3px rgb(0 0 0 / 5%)"
			zIndex="1">
			<HStack width="100%" gap="0" py="5px" pl="3" pr="1" backgroundColor="#818181">
				<Heading width="100%" size="sm" color="white" textAlign="left">
					Activity
				</Heading>
				<Button
					size="xs"
					pl={3}
					minW="unset"
					variant="ghost"
					color="white"
					colorScheme="whiteAlpha"
					onClick={() => setShowFilterActivityMenu(!showFilterActivityMenu)}>
					{shownActivitiesText}
					{appliedFilterActivityType === "" && appliedFilterRole === "" && (
						<>
							&nbsp;&nbsp;
							<MdFilterList fontSize="24px" />
						</>
					)}
				</Button>
				{!(appliedFilterActivityType === "" && appliedFilterRole === "") && (
					<IconButton
						size="xs"
						p="5px"
						h="20px"
						mr="9px"
						aria-label="sort"
						borderRadius="10px"
						minWidth="20px"
						icon={<CloseIcon fontSize="10px" />}
						onClick={() => clearFilter()}
					/>
				)}
			</HStack>
			<Collapse
				in={showFilterActivityMenu}
				animateOpacity={false}
				style={{ position: "absolute", top: "113px", width: "340px" }}>
				<Box
					p="3"
					bg="white"
					border="1px solid"
					borderColor="gray.400"
					rounded="md"
					shadow="md"
					borderTopRadius="0"
					borderBottomRadius="4px">
					<HStack>
						<Text flex="1" textAlign="right" mt="7px">
							Role
						</Text>
						<DetailField
							width="200px"
							type="select"
							fontSize="1rem"
							variant="outline"
							minWidth="96px"
							marginBottom="0px"
							isEdit={true}
							displayValue={""}
							value={filterRole}
							onTextChange={(event) => setFilterRole(event.target.value !== "null" ? event.target.value : "")}
							values={Object.values(UserRole).reduce(
								(obj, role) => {
									obj[role.toString()] = formatMixedCaseName(role.toString());
									return obj;
								},
								{ null: "Any" } as { [roleId: string]: string }
							)}
						/>
					</HStack>
					<HStack>
						<Text flex="1" textAlign="right" mt="7px">
							Activity Type
						</Text>
						<DetailField
							width="200px"
							type="select"
							fontSize="1rem"
							variant="outline"
							minWidth="96px"
							marginBottom="0px"
							isEdit={true}
							displayValue={""}
							value={filterActivityType}
							onTextChange={(event) => setFilterActivityType(event.target.value !== "null" ? event.target.value : "")}
							values={activityTypes?.reduce(
								(obj, activityType) => {
									obj[activityType.getId()] = activityType.getLabel();
									return obj;
								},
								{ null: "Any" } as { [roleId: string]: string }
							)}
						/>
					</HStack>
					<HStack mt={5} mb={2} gap="5" justifyContent="center">
						<Button
							width="100px"
							size="sm"
							colorScheme="blackAlpha"
							backgroundColor="gray.500"
							onClick={() => clearFilter()}>
							Clear
						</Button>
						<Button
							width="100px"
							size="sm"
							colorScheme="orange"
							onClick={() => {
								setShowFilterActivityMenu(false);
								setAppliedFilterActivityType(filterActivityType);
								setAppliedFilterRole(filterRole);
							}}>
							Filter
						</Button>
					</HStack>
				</Box>
			</Collapse>
			<Box overflowY="auto" pb="4" pt="2" px="2" mb="10px" width="100%">
				{filteredActivities &&
					filteredActivities.map((activity, index) => (
						<>
							<Box
								padding="6px 8px"
								key={index}
								borderRadius="5px"
								mt={1}
								mb={4}
								backgroundColor="#F5F5F5"
								whiteSpace="pre-line">
								<HStack alignItems="flex-start">
									<Box flex="1">
										<Text fontSize="12px">{activity.getUserName() ?? "Claim System"} &nbsp;</Text>
										<Text fontSize="12px" mb="1">
											{convertUnixTimestampToLocalDate(activity.getCreatedAt()).toLocaleString()}
										</Text>
									</Box>
									<Text
										fontSize="xs"
										px="4px"
										py="1px"
										mt="2px"
										backgroundColor={activity.getActivityType()?.getColor() ?? "lightgray"}
										borderRadius="4px"
										textTransform="none">
										{activity.getActivityType()?.getLabel()}
									</Text>
								</HStack>
								<Text opacity="100%" fontStyle="italic">
									{activity.getActivityMessage()}
								</Text>
							</Box>
						</>
					))}
				{activities?.length === 0 && (
					<Text fontSize="0.9rem" textAlign="center" mt="3">
						There is no activity on this claim
					</Text>
				)}
				{(activities?.length ?? 0) > 0 &&
					(appliedFilterActivityType !== "" || appliedFilterRole !== "") &&
					filteredActivities.length === 0 && (
						<Text fontSize="0.9rem" textAlign="center" mt="3">
							There is no activity matching this filter
						</Text>
					)}
			</Box>
		</VStack>
	);
}
