import { Box, Typography, Paper, Stack } from "@mui/material";
import { useEffect } from "react";
import { Log } from "../utils/logger";

const stats = [
  { label: "Total URLs Shortened", value: 42 },
  { label: "Total Clicks", value: 318 },
  { label: "Notifications Sent", value: 6 },
  { label: "Unread Notifications", value: 3 },
];

export function Statistics() {
  useEffect(() => {
    Log("frontend", "info", "component", "Statistics page mounted");
  }, []);

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>Statistics</Typography>
      <Stack spacing={2}>
        {stats.map((s) => (
          <Paper key={s.label} variant="outlined" sx={{ p: 2, display: "flex", justifyContent: "space-between" }}>
            <Typography>{s.label}</Typography>
            <Typography fontWeight={700} color="primary">{s.value}</Typography>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
}