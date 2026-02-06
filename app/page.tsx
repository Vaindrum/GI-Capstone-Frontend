"use client";

import { useEffect, useState } from "react";
import { Container, Typography, Box, CircularProgress } from "@mui/material";
import FiltersBar from "@/components/FiltersBar";
import PortfolioTable from "@/components/PortfolioTable";
import { fetchPortfolio, fetchOptions, PortfolioRecord } from "@/lib/api";
import { Button, Stack } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { exportPortfolioToExcel } from "@/lib/exportExcel";


export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  const [bdc, setBdc] = useState("ALL");
  const [borrower, setBorrower] = useState("ALL");
  const [rows, setRows] = useState<PortfolioRecord[]>([]);
  const [bdcs, setBdcs] = useState<string[]>([]);
  const [borrowers, setBorrowers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Ensure component only renders after client-side hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch filter options on mount
  useEffect(() => {
    if (!mounted) return;
    fetchOptions().then((options) => {
      console.log('Fetched options:', options);
      setBdcs(options.bdcs.map(o => o.bdc));
      setBorrowers(options.borrowers.map(o => o.borrower));
    }).catch(err => {
      console.error('Failed to fetch options:', err);
    });
  }, []);

  // Fetch portfolio data when filters change
  useEffect(() => {
    if (!mounted) return;
    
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
  }, [bdc, borrower, mounted]);

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <Box sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        bgcolor: 'background.default'
      }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box 
        sx={{ 
          bgcolor: 'background.paper', 
          borderBottom: '1px solid',
          borderColor: 'divider',
          py: 2.5,
          px: 4
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Stack direction="row" alignItems="center" spacing={1.5}>
              <Box 
                sx={{ 
                  width: 8, 
                  height: 8, 
                  borderRadius: '50%', 
                  bgcolor: 'secondary.main' 
                }} 
              />
              <Typography variant="h5" sx={{ color: 'text.primary' }}>
                BDC Portfolio Analytics
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.secondary', ml: 3.5 }}>
              Research & Data Intelligence Platform
            </Typography>
          </Box>

          {!loading && rows.length > 0 && (
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() =>
                exportPortfolioToExcel(
                  rows,
                  `bdc_portfolio_${bdc}_${borrower}.xlsx`
                )
              }
              sx={{ height: 40 }}
            >
              Export Data
            </Button>
          )}
        </Stack>
      </Box>

      {/* Main Content */}
      <Container maxWidth={false} sx={{ py: 4, px: 4 }}>
        {/* Filters Section */}
        <Box 
          sx={{ 
            bgcolor: 'background.paper',
            p: 3,
            borderRadius: 2,
            mb: 3,
            border: '1px solid',
            borderColor: 'divider'
          }}
        >
          <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
            <Box 
              sx={{ 
                width: 3, 
                height: 16, 
                bgcolor: 'primary.main',
                borderRadius: 1
              }} 
            />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Filter Criteria
            </Typography>
          </Stack>
          <FiltersBar
            bdcs={bdcs}
            borrowers={borrowers}
            bdc={bdc}
            borrower={borrower}
            onBdcChange={setBdc}
            onBorrowerChange={setBorrower}
          />
        </Box>

        {/* Results Section */}
        <Box 
          sx={{ 
            bgcolor: 'background.paper',
            borderRadius: 2,
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden'
          }}
        >
          {/* Results Header */}
          <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'info.light' }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2" sx={{ color: 'info.main', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Portfolio Data
              </Typography>
              <Box sx={{ 
                bgcolor: 'background.paper', 
                px: 2, 
                py: 0.5, 
                borderRadius: 1,
                border: '1px solid',
                borderColor: 'divider'
              }}>
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  {loading ? 'Loading...' : `${rows.length} ${rows.length === 1 ? 'Record' : 'Records'}`}
                </Typography>
              </Box>
            </Stack>
          </Box>

          {/* Table Content */}
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : rows.length === 0 ? (
            <Box sx={{ py: 8, textAlign: 'center' }}>
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                No portfolio data found matching the selected criteria.
              </Typography>
            </Box>
          ) : (
            <PortfolioTable 
              rows={rows}
              onBdcClick={(bdcValue) => setBdc(bdcValue)}
              onBorrowerClick={(borrowerValue) => setBorrower(borrowerValue)}
            />
          )}
        </Box>
      </Container>
    </Box>
  );
}
