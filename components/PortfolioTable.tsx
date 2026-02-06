"use client";

import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box,
  Link,
} from "@mui/material";
import { PortfolioRecord } from "@/lib/api";

type PortfolioTableProps = {
  rows: PortfolioRecord[];
  onBdcClick?: (bdc: string) => void;
  onBorrowerClick?: (borrower: string) => void;
};

export default function PortfolioTable({ rows, onBdcClick, onBorrowerClick }: PortfolioTableProps) {
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            {[
              "Direct Lender",
              "Lead/Primary Borrower",
              "Additional Borrower",
              "Business Description",
              "SIG/NAICS",
              "Instrument Type",
              "Seniority Ranking",
              "Secured/Subordinated",
              "BDC Coupon Rate",
              "Basis",
              "Floor",
              "Margin (bps)",
              "Fair Value",
              "Pricing Date",
              "Maturity",
            ].map((h) => (
              <TableCell key={h} sx={{ py: 2.5 }}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((r, i) => (
            <TableRow 
              key={i}
              sx={{
                '&:hover': {
                  bgcolor: 'info.light',
                },
                '&:last-child td': {
                  borderBottom: 0,
                },
              }}
            >
              <TableCell 
                sx={{ 
                  py: 2.5, 
                  fontWeight: 600, 
                  color: 'primary.main',
                  cursor: 'pointer',
                  '&:hover': {
                    color: 'secondary.main',
                  }
                }}
                onClick={() => onBdcClick?.(r.bdc)}
              >
                {r.directLender}
              </TableCell>
              <TableCell 
                sx={{ 
                  py: 2.5, 
                  fontWeight: 500,
                  cursor: 'pointer',
                  '&:hover': {
                    color: 'primary.main',
                  }
                }}
                onClick={() => onBorrowerClick?.(r.borrower)}
              >
                {r.leadPrimaryBorrower}
              </TableCell>
              <TableCell sx={{ py: 2.5, color: 'text.secondary' }}>{r.additionalBorrower}</TableCell>
              <TableCell sx={{ py: 2.5, maxWidth: 300 }}>{r.businessDescription}</TableCell>
              <TableCell sx={{ py: 2.5, fontWeight: 500 }}>{r.sigNaics}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.instrumentType}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.seniorityRanking}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.securedSubordinated}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.bdcCouponRate}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.basis}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.floor}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.margin}</TableCell>
              <TableCell sx={{ py: 2.5, fontWeight: 600, color: 'secondary.main' }}>{r.fairValue}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.pricingDate}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.maturityType}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
