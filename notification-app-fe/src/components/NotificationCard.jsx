import { Box, Chip, Paper, Typography } from "@mui/material";

export function NotificationCard({ notification }) {
  const { type, title, message, read, date } = notification;
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        opacity: read ? 0.7 : 1,
        borderLeft: read ? "4px solid #ccc" : "4px solid #1976d2",
      }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={0.5}>
        <Chip label={type} size="small" color="primary" variant={read ? "outlined" : "filled"} />
        <Typography variant="caption" color="text.secondary">{date}</Typography>
      </Box>
      <Typography variant="subtitle2" fontWeight={700}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{message}</Typography>
    </Paper>
  );
}