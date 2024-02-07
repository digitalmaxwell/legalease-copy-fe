/**
 * Helper function to convert a unix timestamp to the local datetime
 * @param timestamp Unix timestamp
 * @returns Date object in local time
 */
export const convertUnixTimestampToLocalDate = (timestamp: number): Date => {
	const utcDate: Date = new Date(timestamp * 1000);
	const localDate: Date = new Date(`${utcDate.toString()} UTC`);

	return localDate;
};

export const utcNow = (): Date => new Date(`${new Date().toString()} UTC`);
