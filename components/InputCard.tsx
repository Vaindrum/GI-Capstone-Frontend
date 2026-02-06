"use client";

import { Card, CardContent, TextField, Button, Stack } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function InputCard() {
  const router = useRouter();
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim()) return;
    router.push(`/results?source=${encodeURIComponent(value)}`);
  };

  return (
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <TextField
            label="BDC"
            fullWidth
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit}
          >
            Extract SOI
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
