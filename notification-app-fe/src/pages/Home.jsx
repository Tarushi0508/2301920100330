import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";  // ← removed Alert
import { UrlForm } from "../components/UrlForm";
import { UrlCard } from "../components/UrlCard";
import { shortenUrl, getUrls } from "../api/shortener";
import { Log } from "../utils/logger";

export default function Home() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    Log("frontend", "info", "component", "URL Shortener page mounted, loading existing URLs");
    getUrls().then((data) => {
      setUrls(data);
      Log("frontend", "info", "component", `Loaded ${data.length} existing shortened URLs`);
    }).catch((e) => {
      Log("frontend", "error", "api", `Failed to load existing URLs: ${e.message}`);
    });
  }, []);

  const handleShorten = async (originalUrl) => {
    setLoading(true);
    setError(null);
    Log("frontend", "info", "component", `User requested URL shortening for: ${originalUrl}`);
    try {
      const newUrl = await shortenUrl(originalUrl);
      setUrls((prev) => [newUrl, ...prev]);
      Log("frontend", "info", "api", `URL shortened successfully: ${originalUrl} → ${newUrl.shortUrl}`);
    } catch (e) {
      setError(e.message);
      Log("frontend", "error", "api", `URL shortening failed for ${originalUrl}: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", px: 2, py: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>URL Shortener</Typography>
      <UrlForm onSubmit={handleShorten} loading={loading} error={error} />
      <Box mt={3}>
        {urls.map((u, i) => <UrlCard key={i} url={u} />)}
      </Box>
    </Box>
  );
}