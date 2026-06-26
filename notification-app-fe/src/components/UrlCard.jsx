import { useState } from "react";
import { Box, Paper, Typography, IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { Log } from "../utils/logger";

export function UrlCard({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(url.shortUrl);
    setCopied(true);
    Log("frontend", "info", "component", `User copied shortened URL: ${url.shortUrl}`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Paper variant="outlined" sx={{ p: 2, mb: 1.5 }}>
      <Typography variant="caption" color="text.secondary" noWrap display="block">
        {url.originalUrl}
      </Typography>
      <Box display="flex" alignItems="center" justifyContent="space-between" mt={0.5}>
        <Typography variant="subtitle2" color="primary" fontWeight={700}>
          {url.shortUrl}
        </Typography>
        <Tooltip title={copied ? "Copied!" : "Copy"}>
          <IconButton size="small" onClick={handleCopy}>
            <ContentCopyIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
    </Paper>
  );
}