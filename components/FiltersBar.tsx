"use client";

import { Stack, Autocomplete, TextField } from "@mui/material";

type Props = {
  bdcs: string[];
  borrowers: string[];
  bdc: string;
  borrower: string;
  onBdcChange: (v: string) => void;
  onBorrowerChange: (v: string) => void;
};

export default function FiltersBar({
  bdcs,
  borrowers,
  bdc,
  borrower,
  onBdcChange,
  onBorrowerChange,
}: Props) {
  return (
    <Stack direction="row" spacing={3}>
      <Autocomplete
        options={["ALL", ...bdcs]}
        value={bdc}
        sx={{ width: 320 }}
        onChange={(_, v) => onBdcChange(v || "ALL")}
        renderInput={(params) => (
          <TextField 
            {...params} 
            label="BDC Name" 
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'background.default',
              },
            }}
          />
        )}
      />

      <Autocomplete
        options={["ALL", ...borrowers]}
        value={borrower}
        sx={{ width: 320 }}
        onChange={(_, v) => onBorrowerChange(v || "ALL")}
        renderInput={(params) => (
          <TextField 
            {...params} 
            label="Borrower" 
            size="small"
            sx={{
              '& .MuiOutlinedInput-root': {
                bgcolor: 'background.default',
              },
            }}
          />
        )}
      />
    </Stack>
  );
}
