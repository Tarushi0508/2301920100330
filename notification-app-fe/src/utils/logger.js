export async function Log(stack, level, pkg, message) {
  const entry = { stack, level, package: pkg, message };

  console.log("[LOG]", entry);

  try {
    await fetch("http://4.224.186.213/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_ACCESS_TOKEN}`,
      },
      body: JSON.stringify(entry),
    });
  } catch (e) {
    console.error("Logging failed", e);
  }
}