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
                    // textDecoration: 'underline'
                  }
                }}
                onClick={() => onBdcClick?.(r.bdc)}
              >
                {r.bdcName}
              </TableCell>
              <TableCell 
                sx={{ 
                  py: 2.5, 
                  fontWeight: 500,
                  cursor: 'pointer',
                  '&:hover': {
                    color: 'primary.main',
                    // textDecoration: 'underline'
                  }
                }}
                onClick={() => onBorrowerClick?.(r.borrower)}
              >
                {r.borrowerName}
              </TableCell>
              <TableCell sx={{ py: 2.5, color: 'text.secondary' }}>{r.coBorrower}</TableCell>
              <TableCell sx={{ py: 2.5, maxWidth: 300 }}>{r.description}</TableCell>
                <TableCell sx={{ py: 2.5, fontWeight: 500 }}>{r.sector}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.instrumentType}</TableCell>
              <TableCell sx={{ py: 2.5, color: 'text.secondary', fontSize: '0.813rem' }}>{r.instrumentDesc}</TableCell>
              <TableCell sx={{ py: 2.5, fontWeight: 600, color: 'secondary.main' }}>{r.dealSize}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.investDate}</TableCell>
              <TableCell sx={{ py: 2.5 }}>{r.maturityDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
