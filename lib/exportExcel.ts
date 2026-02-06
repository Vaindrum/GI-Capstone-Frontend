import * as XLSX from "xlsx";
import { PortfolioRecord } from "./api";

export function exportPortfolioToExcel(
  rows: PortfolioRecord[],
  filename = "bdc_portfolio.xlsx"
) {
  const formatted = rows.map((r) => ({
    "Direct Lender": r.directLender,
    "Lead/Primary Borrower": r.leadPrimaryBorrower,
    "Additional Borrower": r.additionalBorrower,
    "Business Description": r.businessDescription,
    "SIG/NAICS": r.sigNaics,
    "Pricing Date": r.pricingDate,
    "Instrument Type": r.instrumentType,
    "Seniority Ranking": r.seniorityRanking,
    "Secured/Subordinated": r.securedSubordinated,
    "BDC Coupon Rate": r.bdcCouponRate,
    "Basis": r.basis,
    "Floor": r.floor,
    "Margin (bps)": r.margin,
    "PIK Margin (bps)": r.pikMargin,
    "Cash Rate": r.cashRate,
    "Implied Coupon": r.impliedCoupon,
    "Maturity": r.maturityType,
    "Currency Type": r.currencyType,
    "Principal": r.principalType,
    "Amortised Cost": r.amortisedCost,
    "Fair Value": r.fairValue,
    "Report Date": r.reportDate,
    "Report Type": r.reportType,
    "Source": r.source,
  }));

  const worksheet = XLSX.utils.json_to_sheet(formatted);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "BDC Portfolio");
  XLSX.writeFile(workbook, filename);
}
