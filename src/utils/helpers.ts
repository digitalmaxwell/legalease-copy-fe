export const convertUnixTimestampToLocalDate = (timestamp: number): Date => {
    const utcDate: Date = new Date(timestamp * 1000);
    const localDate: Date = new Date(`${utcDate.toString()} UTC`);

    return localDate;
}