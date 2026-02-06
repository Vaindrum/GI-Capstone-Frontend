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
              "Borrower Name",
              "Co-Borrower",
              "Description",
              "Sector",
              "Instrument Type",
              "Instrument Description",
              "Deal Size",
              "Investment Date",
              "Maturity Date",
            ].map((h) => (
              <TableCell key={h}>{h}</TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((r, i) => (
            <TableRow key={i}>
              <TableCell>{r.bdcName}</TableCell>
              <TableCell>{r.borrowerName}</TableCell>
              <TableCell>{r.coBorrower}</TableCell>
              <TableCell>{r.description}</TableCell>
              <TableCell>{r.sector}</TableCell>
              <TableCell>{r.instrumentType}</TableCell>
              <TableCell>{r.instrumentDesc}</TableCell>
              <TableCell>{r.dealSize}</TableCell>
              <TableCell>{r.investDate}</TableCell>
              <TableCell>{r.maturityDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
