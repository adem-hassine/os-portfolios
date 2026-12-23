// https://stackoverflow.com/questions/5717093/check-if-a-javascript-string-is-a-url
export const checkURL = (str: string): boolean => {
  const pattern = new RegExp(
    "^(https?:\\/\\/)?" + // protocol
      "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
      "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
      "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
      "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
      "(\\#[-a-z\\d_]*)?$",
    "i" // fragment locator
  );
  return !!pattern.test(str);
};

export function formatDate(date: Date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // month is 0-indexed
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

export function getYearDifferenceWithRounding(startDate: Date, endDate: Date): number {
  const msInYear = 1000 * 60 * 60 * 24 * 365.25; // average year with leap year consideration
  const diffInMs = endDate.getTime() - startDate.getTime();
  const diffInYears = diffInMs / msInYear;

  const intPart = Math.floor(diffInYears);
  const decimalPart = diffInYears - intPart;

  return decimalPart >= 0.5 ? intPart + 1 : intPart;
}
