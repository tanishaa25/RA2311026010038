import { useEffect, useState } from "react";
import {
  Box, Typography, Tabs, Tab,
  CircularProgress, Chip, Pagination, Alert,
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../api/notificationsApi";
import { Notification } from "../types";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ0YTg3MjFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjM2OSwiaWF0IjoxNzc3NzAxNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNTdhODI4ODctOTcwNi00ODc3LTgzOWQtY2Q5MTAyYmQ0YWFhIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwic3ViIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIn0sImVtYWlsIjoidGE4NzIxQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwicm9sbE5vIjoicmEyMzExMDI2MDEwMDM4IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIiwiY2xpZW50U2VjcmV0IjoiY1phSlhLRERGWmVYTkdyUiJ9.fxvbI8KyYJ3kIHuWP_W2oiaWRI-qOXS_S2zS5g-9V5M";
const TYPES = ["All", "Placement", "Result", "Event"];
const PAGE_SIZE = 10;

export default function AllNotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await fetchNotifications(
          {
            page,
            limit: PAGE_SIZE,
            notification_type: filter === "All" ? undefined : filter,
          },
          TOKEN
        );
        setNotifications(data.notifications);
        setTotal(data.total);
      } catch {
        setError("Failed to load notifications. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [filter, page]);

  const markAsRead = (id: string) => {
    setReadIds((prev) => new Set([...prev, id]));
  };

  const unreadCount = notifications.filter(
    (n) => !readIds.has(n.ID)
  ).length;

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", px: 2, py: 4 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Notifications
        </Typography>
        {unreadCount > 0 && (
          <Chip label={`${unreadCount} unread`} color="primary" size="small" />
        )}
      </Box>

      <Tabs
        value={filter}
        onChange={(_, val) => { setFilter(val); setPage(1); }}
        sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}
      >
        {TYPES.map((type) => (
          <Tab key={type} label={type} value={type} />
        ))}
      </Tabs>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography color="text.secondary" textAlign="center" mt={6}>
          No notifications found.
        </Typography>
      ) : (
        <>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
            {notifications.map((n) => (
              <NotificationCard
                key={n.ID}
                notification={n}
                isRead={readIds.has(n.ID)}
                onRead={() => markAsRead(n.ID)}
              />
            ))}
          </Box>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination
              count={Math.ceil(total / PAGE_SIZE) || 1}
              page={page}
              onChange={(_, val) => setPage(val)}
              color="primary"
            />
          </Box>
        </>
      )}
    </Box>
  );
}