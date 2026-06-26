const mockUrls = [];

export async function shortenUrl(originalUrl) {
  await new Promise((res) => setTimeout(res, 500));
  const code = Math.random().toString(36).slice(2, 7);
  const entry = {
    originalUrl,
    shortUrl: `http://short.ly/${code}`,
    code,
    clicks: 0,
    createdAt: new Date().toISOString(),
  };
  mockUrls.unshift(entry);
  return entry;
}

export async function getUrls() {
  await new Promise((res) => setTimeout(res, 300));
  return [...mockUrls];
}