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

export default function PortfolioTable({ rows }: { rows: PortfolioRecord[] }) {
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            {[
              "BDC Name",
              "Borrower (BDC)",
              "Additional Borrowers",
              "Business Description",
              "Industry",
              "Instrument",
              "Coupon Type",
              "Base Rate",
              "Floor",
              "Margin (bps)",
              "PIK",
              "Cash Rate",
              "Implied Coupon",
              "Currency",
              "Shares/Units",
              "Principal",
              "Amortised Cost",
              "Fair Value",
              "Acquisition Date",
              "Maturity",
              "Quarter End",
              "SEC Filing Type",
              "Report",
            ].map((h) => (
              <TableCell key={h}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={i}>
              <TableCell>{r.bdc_name}</TableCell>
              <TableCell>{r.borrower_bdc}</TableCell>
              <TableCell>{r.additional_borrowers}</TableCell>
              <TableCell>{r.business_description}</TableCell>
              <TableCell>{r.industry}</TableCell>
              <TableCell>{r.instrument_description}</TableCell>
              <TableCell>{r.coupon_type}</TableCell>
              <TableCell>{r.base_rate}</TableCell>
              <TableCell>{r.floor}</TableCell>
              <TableCell>{r.margin_bps}</TableCell>
              <TableCell>{r.pik ? "Yes" : "No"}</TableCell>
              <TableCell>{r.cash_rate}%</TableCell>
              <TableCell>{r.implied_coupon}%</TableCell>
              <TableCell>{r.base_currency}</TableCell>
              <TableCell>{r.shares_units.toLocaleString()}</TableCell>
              <TableCell>{r.principal.toLocaleString()}</TableCell>
              <TableCell>{r.amortised_cost.toLocaleString()}</TableCell>
              <TableCell>{r.fair_value.toLocaleString()}</TableCell>
              <TableCell>{r.acquisition_date}</TableCell>
              <TableCell>{r.maturity}</TableCell>
              <TableCell>{r.quarter_end}</TableCell>
              <TableCell>{r.sec_filing_type}</TableCell>
              <TableCell>
                <Link href={r.report_link} target="_blank">
                  Link
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
