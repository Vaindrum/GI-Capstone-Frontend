"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Box, CircularProgress } from "@mui/material";
import FiltersBar from "@/components/FiltersBar";
import PortfolioTable from "@/components/PortfolioTable";
import { fetchPortfolio, fetchOptions, PortfolioRecord } from "@/lib/api";

export default function DashboardPage() {
  const [bdc, setBdc] = useState("ALL");
  const [borrower, setBorrower] = useState("ALL");
  const [rows, setRows] = useState<PortfolioRecord[]>([]);
  const [bdcs, setBdcs] = useState<string[]>([]);
  const [borrowers, setBorrowers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch filter options on mount
  useEffect(() => {
    fetchOptions().then((options) => {
      setBdcs(options.bdcs.map(o => o.bdc));
      setBorrowers(options.borrowers.map(o => o.borrower));
    }).catch(err => {
      console.error('Failed to fetch options:', err);
    });
  }, []);

  // Fetch portfolio data when filters change
  useEffect(() => {
    setLoading(true);
    const bdcParam = bdc !== "ALL" ? bdc : undefined;
    const borrowerParam = borrower !== "ALL" ? borrower : undefined;
    
    fetchPortfolio(bdcParam, borrowerParam).then((res) => {
      setRows(res.data);
      setLoading(false);
    }).catch(err => {
      console.error('Failed to fetch portfolio:', err);
      setLoading(false);
    });
  }, [bdc, borrower]);

  return (
    <Container maxWidth={false}>
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          BDC Portfolio & Borrower Dashboard
        </Typography>

        <Box sx={{ mb: 3 }}>
          <FiltersBar
            bdcs={bdcs}
            borrowers={borrowers}
            bdc={bdc}
            borrower={borrower}
            onBdcChange={setBdc}
            onBorrowerChange={setBorrower}
          />
        </Box>

        {loading ? (
          <CircularProgress />
        ) : (
          <PortfolioTable rows={rows} />
        )}
      </Box>
    </Container>
  );
}
