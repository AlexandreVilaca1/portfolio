import { formatMonthYear } from "./format-month-year";

export function formatPeriodEnd(startDate: Date, endDate?: Date): string | null {
  if (!endDate) {
    return "ATUAL";
  }
  if (formatMonthYear(endDate) === formatMonthYear(startDate)) {
    return null;
  }
  return formatMonthYear(endDate);
}
