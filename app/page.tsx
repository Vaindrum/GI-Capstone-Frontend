"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Box, CircularProgress } from "@mui/material";
import FiltersBar from "@/components/FiltersBar";
import PortfolioTable from "@/components/PortfolioTable";
import { fetchPortfolio, PortfolioRecord } from "@/lib/api";

export default function DashboardPage() {
  const [bdc, setBdc] = useState("ALL");
  const [borrower, setBorrower] = useState("ALL");
  const [rows, setRows] = useState<PortfolioRecord[]>([]);
  const [bdcs, setBdcs] = useState<string[]>([]);
  const [borrowers, setBorrowers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchPortfolio(bdc, borrower).then((res) => {
      setRows(res.data);
      setBdcs(res.filters.bdcs);
      setBorrowers(res.filters.borrowers);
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
