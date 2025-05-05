import {
	Box,
	Button,
	Flex,
	Grid,
	Heading,
	HStack,
	Popover,
	PopoverBody,
	PopoverContent,
	PopoverTrigger,
	Select,
	Text,
	useDisclosure,
	useToast,
	VStack
} from "@chakra-ui/react";
import { FunctionComponent, ReactElement, useRef, useState } from "react";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";

// Components
import LayoutWrapper from "../../shared/layout";
import { Page } from "../../shared/layout/index.styles";

interface ReportsPageProps {}

/**
 * Handles the Reports page for generating various reports
 * @param props typeof: ReportsPageProps
 * @returns ReactElement
 */
const ReportsPage: FunctionComponent<ReportsPageProps> = (props: ReportsPageProps): ReactElement => {
	// State
	const [reportType, setReportType] = useState<string>("claims-report");
	const [selectedMonth, setSelectedMonth] = useState<string>(getCurrentMonthDisplay());
	const [selectedYear, setSelectedYear] = useState<number>(new Date().getFullYear());
	const [currentViewYear, setCurrentViewYear] = useState<number>(new Date().getFullYear());
	const { isOpen, onOpen, onClose } = useDisclosure();
	const toast = useToast();
	const initialFocusRef = useRef(null);

	/**
	 * Helper function to get the current month in the format "MMM YYYY"
	 * @returns string in the format "MMM YYYY"
	 */
	function getCurrentMonthDisplay(): string {
		const date = new Date();
		const month = date.toLocaleString("default", { month: "short" });
		const year = date.getFullYear();
		return `${month}. ${year}`;
	}

	/**
	 * Handles the report type selection change
	 * @param event Change event from the select input
	 */
	const handleReportTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
		setReportType(event.target.value);
	};

	/**
	 * Handles the generate report button click
	 */
	const handleGenerateReport = () => {
		// In a real implementation, this would call an API to generate the report
		toast({
			title: "Success",
			description: "Successfully downloaded report",
			status: "success",
			duration: 5000,
			isClosable: true,
			position: "top"
		});
	};

	/**
	 * Handles the month selection
	 * @param month Month number (0-11)
	 */
	const handleMonthSelect = (month: number) => {
		const date = new Date(currentViewYear, month, 1);
		const monthName = date.toLocaleString("default", { month: "short" });
		setSelectedMonth(`${monthName}. ${currentViewYear}`);
		setSelectedYear(currentViewYear);
		onClose();
	};

	/**
	 * Handles year navigation
	 * @param direction 1 for next year, -1 for previous year
	 */
	const handleYearChange = (direction: number) => {
		setCurrentViewYear(currentViewYear + direction);
	};

	/**
	 * Renders the month grid for selection
	 * @returns Grid of month buttons
	 */
	const renderMonthGrid = (): ReactElement => {
		const months = [
			{ name: "Jan", value: 0 },
			{ name: "Feb", value: 1 },
			{ name: "Mar", value: 2 },
			{ name: "Apr", value: 3 },
			{ name: "May", value: 4 },
			{ name: "Jun", value: 5 },
			{ name: "Jul", value: 6 },
			{ name: "Aug", value: 7 },
			{ name: "Sep", value: 8 },
			{ name: "Oct", value: 9 },
			{ name: "Nov", value: 10 },
			{ name: "Dec", value: 11 }
		];

		// Check if a month is selected in the current view year
		const isMonthSelected = (month: number): boolean => {
			if (currentViewYear !== selectedYear) return false;
			const selectedMonthName = selectedMonth.split(".")[0].trim();
			const monthName = new Date(currentViewYear, month, 1).toLocaleString("default", { month: "short" });
			return selectedMonthName === monthName;
		};

		// Check if a month is active (if it is current or past)
		const isMonthActive = (month: number): boolean => {
			const currentMonth = new Date().getMonth();
			const currentYear = new Date().getFullYear();
			return currentViewYear < currentYear || (currentViewYear === currentYear && month <= currentMonth);
		};

		return (
			<VStack spacing={0} align="stretch">
				<Flex justify="space-between" align="center" p={2}>
					<ChevronLeftIcon cursor="pointer" onClick={() => handleYearChange(-1)} boxSize={5} />
					<Text fontWeight="medium">{currentViewYear}</Text>
					<ChevronRightIcon cursor="pointer" onClick={() => handleYearChange(1)} boxSize={5} />
				</Flex>
				<Grid templateColumns="repeat(3, 1fr)" gap={1}>
					{months.map((month) => (
						<Box
							key={month.value}
							p={2}
							textAlign="center"
							cursor={isMonthActive(month.value) ? "pointer" : "not-allowed"}
							bg={isMonthSelected(month.value) ? "gray.100" : "white"}
							_hover={{ bg: "gray.50" }}
							opacity={isMonthActive(month.value) ? "1" : "0.5"}
							onClick={() => isMonthActive(month.value) && handleMonthSelect(month.value)}>
							{month.name}
						</Box>
					))}
				</Grid>
			</VStack>
		);
	};

	return (
		<>
			<LayoutWrapper>
				<Box>
					<Box mx={8}>
						<Page minH="500px">
							<Flex width="100%" justifyContent="center" alignItems="center">
								<HStack spacing={6} mb={6} align="flex-end">
									<Box>
										<Text fontSize="0.9rem" color="gray.500" fontWeight={500} mb={1}>
											Report
										</Text>
										<Select value={reportType} onChange={handleReportTypeChange} w="180px" icon={<ChevronDownIcon />}>
											<option value="claims-report">Claims Report</option>
											<option value="payments-report">Payments Report</option>
											<option value="providers-report">Providers Report</option>
										</Select>
									</Box>

									<Box>
										<Text fontSize="0.9rem" color="gray.500" fontWeight={500} mb={1}>
											Month
										</Text>
										<Popover
											isOpen={isOpen}
											onClose={onClose}
											onOpen={onOpen}
											initialFocusRef={initialFocusRef}
											placement="bottom-start">
											<PopoverTrigger>
												<Box
													border="1px"
													borderColor="gray.200"
													borderRadius="md"
													p={2}
													w="180px"
													cursor="pointer"
													display="flex"
													justifyContent="space-between"
													alignItems="center">
													<Text>{selectedMonth}</Text>
													<ChevronDownIcon />
												</Box>
											</PopoverTrigger>
											<PopoverContent width="auto">
												<PopoverBody p={2}>{renderMonthGrid()}</PopoverBody>
											</PopoverContent>
										</Popover>
									</Box>

									<Button colorScheme="orange" onClick={handleGenerateReport}>
										Generate Report
									</Button>
								</HStack>
							</Flex>
						</Page>
					</Box>
				</Box>
			</LayoutWrapper>
		</>
	);
};

export default ReportsPage;
