import { useState } from "react";
import { Box, Button, CircularProgress, Alert, TextField } from "@mui/material";

export function UrlForm({ onSubmit, loading, error }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.trim()) onSubmit(value.trim());
  };

  return (
    <Box display="flex" flexDirection="column" gap={2}>
      <Box display="flex" gap={1}>
        <TextField
          fullWidth
          size="small"
          placeholder="Enter a long URL..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <Button variant="contained" onClick={handleSubmit} disabled={loading || !value.trim()}>
          {loading ? <CircularProgress size={20} color="inherit" /> : "Shorten"}
        </Button>
      </Box>
      {error && <Alert severity="error">{error}</Alert>}
    </Box>
  );
}