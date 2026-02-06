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
    <Stack direction="row" spacing={2}>
      <Autocomplete
        options={["ALL", ...bdcs]}
        value={bdc}
        sx={{ width: 300 }}
        onChange={(_, v) => onBdcChange(v || "ALL")}
        renderInput={(params) => (
          <TextField {...params} label="BDC Name" />
        )}
      />

      <Autocomplete
        options={["ALL", ...borrowers]}
        value={borrower}
        sx={{ width: 300 }}
        onChange={(_, v) => onBorrowerChange(v || "ALL")}
        renderInput={(params) => (
          <TextField {...params} label="Borrower" />
        )}
      />
    </Stack>
  );
}
