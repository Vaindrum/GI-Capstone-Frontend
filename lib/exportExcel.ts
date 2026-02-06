import * as XLSX from "xlsx";
import { PortfolioRecord } from "./api";

export function exportPortfolioToExcel(
  rows: PortfolioRecord[],
  filename = "bdc_portfolio.xlsx"
) {
  const formatted = rows.map((r) => ({
    "BDC Name": r.bdcName,
    "Borrower Name": r.borrowerName,
    "Co-Borrower": r.coBorrower,
    "Description": r.description,
    "Sector": r.sector,
    "Instrument Type": r.instrumentType,
    "Instrument Description": r.instrumentDesc,
    "Deal Size": r.dealSize,
    "Investment Date": r.investDate,
    "Maturity Date": r.maturityDate,
  }));

  const worksheet = XLSX.utils.json_to_sheet(formatted);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "BDC Portfolio");
  XLSX.writeFile(workbook, filename);
}
