export type PortfolioRecord = {
  bdc_name: string;
  borrower_bdc: string;
  additional_borrowers: string;
  business_description: string;
  industry: string;
  acquisition_date: string;
  instrument_description: string;
  coupon_type: string;
  base_rate: string;
  floor: number;
  margin_bps: number;
  pik: boolean;
  cash_rate: number;
  implied_coupon: number;
  maturity: string;
  base_currency: string;
  shares_units: number;
  principal: number;
  amortised_cost: number;
  fair_value: number;
  quarter_end: string;
  sec_filing_type: string;
  report_link: string;
};

export async function fetchPortfolio(
  bdc: string,
  borrower: string
): Promise<{
  filters: { bdcs: string[]; borrowers: string[] };
  data: PortfolioRecord[];
}> {
  // simulate network delay
  await new Promise((r) => setTimeout(r, 800));

  const data: PortfolioRecord[] = [
    {
      bdc_name: "Ares Capital",
      borrower_bdc: "XYZ Holdings LLC",
      additional_borrowers: "XYZ OpCo, XYZ Finance",
      business_description: "Logistics software provider",
      industry: "Technology",
      acquisition_date: "2023-06-15",
      instrument_description: "First Lien Term Loan",
      coupon_type: "Floating",
      base_rate: "SOFR",
      floor: 0.5,
      margin_bps: 425,
      pik: false,
      cash_rate: 8.25,
      implied_coupon: 8.75,
      maturity: "2028-09-30",
      base_currency: "USD",
      shares_units: 1000000,
      principal: 95000000,
      amortised_cost: 92000000,
      fair_value: 98000000,
      quarter_end: "2025-03-31",
      sec_filing_type: "10-Q",
      report_link: "https://sec.gov"
    }
  ];

  return {
    filters: {
      bdcs: ["Ares Capital", "Golub Capital"],
      borrowers: ["XYZ Holdings LLC", "ABC Services"]
    },
    data
  };
}
