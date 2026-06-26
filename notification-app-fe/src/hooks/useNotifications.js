import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../utils/logger";

export function useNotifications(filter, page) {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      Log("frontend", "info", "hook", `Fetching notifications - filter: ${filter}, page: ${page}`);
      try {
        const data = await fetchNotifications({ filter, page });
        setNotifications(data.notifications ?? []);
        setTotal(data.total ?? 0);
        setTotalPages(data.totalPages ?? 1);
        Log("frontend", "info", "hook", `Loaded ${data.notifications.length} notifications (total: ${data.total})`);
      } catch (e) {
        setError(e.message);
        Log("frontend", "error", "hook", `Failed to fetch notifications: ${e.message}`);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [filter, page]);

  return { notifications, total, totalPages, loading, error };
}