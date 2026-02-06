export type PortfolioRecord = {
  // Identifiers for filtering
  bdc: string;
  borrower: string;
  
  // Full extracted fields from BDC filings
  directLender: string;                // BDC Name
  leadPrimaryBorrower: string;         // Primary Borrower Name
  additionalBorrower: string;          // Co-borrowers
  businessDescription: string;         // Business Description
  sigNaics: string;                    // Industry/Sector (SIG/NAICS)
  pricingDate: string;                 // Acquisition/Investment Date
  instrumentType: string;              // Term Loan, Revolver, Bond, Equity, etc.
  seniorityRanking: string;            // First Lien, Second Lien, etc.
  securedSubordinated: string;         // Secured, Unsecured, Subordinated
  bdcCouponRate: string;               // Fixed or Floating
  basis: string;                       // SOFR, LIBOR, Prime, etc.
  floor: string;                       // Interest rate floor
  margin: string;                      // Margin in basis points
  pikMargin: string;                   // PIK margin in basis points
  cashRate: string;                    // Cash rate percentage
  impliedCoupon: string;               // Total implied coupon
  maturityType: string;                // Maturity date
  currencyType: string;                // USD, EUR, GBP, etc.
  principalType: string;               // Principal amount
  amortisedCost: string;               // Amortized cost
  fairValue: string;                   // Fair value
  reportDate: string;                  // Report quarter end date
  reportType: string;                  // 10-Q, 10-K, etc.
  source: string;                      // SEC filing URL
};

export type PortfolioOptions = {
  bdcs: Array<{ bdc: string; bdcName: string }>;
  borrowers: Array<{ borrower: string; borrowerName: string }>;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export async function fetchPortfolio(
  bdc?: string,
  borrower?: string
): Promise<{
  status: string;
  count: number;
  data: PortfolioRecord[];
}> {
  const params = new URLSearchParams();
  if (bdc) params.append('bdc', bdc);
  if (borrower) params.append('borrower', borrower);

  const url = `${API_BASE_URL}/api/portfolio${params.toString() ? `?${params.toString()}` : ''}`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch portfolio data: ${response.statusText}`);
  }
  
  return response.json();
}

export async function fetchOptions(): Promise<PortfolioOptions> {
  const url = `${API_BASE_URL}/api/options`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch options: ${response.statusText}`);
  }
  
  return response.json();
}
