import { useEffect, useState } from "react";
import {
  Box, Typography, Slider, CircularProgress,
  Alert, Chip, Divider, Paper,
} from "@mui/material";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../api/notificationsApi";
import { Notification } from "../types";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ0YTg3MjFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjM2OSwiaWF0IjoxNzc3NzAxNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNTdhODI4ODctOTcwNi00ODc3LTgzOWQtY2Q5MTAyYmQ0YWFhIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwic3ViIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIn0sImVtYWlsIjoidGE4NzIxQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwicm9sbE5vIjoicmEyMzExMDI2MDEwMDM4IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIiwiY2xpZW50U2VjcmV0IjoiY1phSlhLRERGWmVYTkdyUiJ9.fxvbI8KyYJ3kIHuWP_W2oiaWRI-qOXS_S2zS5g-9V5M";

const WEIGHT: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function getTopN(notifications: Notification[], n: number) {
  return [...notifications]
    .sort((a, b) => {
      if (WEIGHT[b.Type] !== WEIGHT[a.Type]) {
        return WEIGHT[b.Type] - WEIGHT[a.Type];
      }
      return (
        new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime()
      );
    })
    .slice(0, n);
}

export default function PriorityInboxPage() {
  const [all, setAll] = useState<Notification[]>([]);
  const [topN, setTopN] = useState<Notification[]>([]);
  const [n, setN] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchNotifications(
          { limit: 100, page: 1 },
          TOKEN
        );
        setAll(data.notifications);
      } catch {
        setError("Failed to load notifications.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    setTopN(getTopN(all, n));
  }, [all, n]);

  const markAsRead = (id: string) => {
    setReadIds((prev) => new Set([...prev, id]));
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", px: 2, py: 4 }}>
      {/* Header */}
      <Typography variant="h4" fontWeight={700} mb={1}>
        Priority Inbox
      </Typography>
      <Typography color="text.secondary" mb={3}>
        Most important notifications first — Placements, then Results, then Events.
      </Typography>

      {/* N Slider */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography gutterBottom>
          Show top <strong>{n}</strong> notifications
        </Typography>
        <Slider
          value={n}
          min={5}
          max={20}
          step={5}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 15, label: "15" },
            { value: 20, label: "20" },
          ]}
          onChange={(_, val) => setN(val as number)}
          sx={{ maxWidth: 300 }}
        />
      </Paper>

      <Divider sx={{ mb: 3 }} />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
          {topN.map((notif, idx) => (
            <Box
              key={notif.ID}
              sx={{ display: "flex", gap: 1.5, alignItems: "flex-start" }}
            >
              <Chip
                label={`#${idx + 1}`}
                size="small"
                color={idx < 3 ? "primary" : "default"}
                sx={{ mt: 1.5, minWidth: 40 }}
              />
              <Box sx={{ flex: 1 }}>
                <NotificationCard
                  notification={notif}
                  isRead={readIds.has(notif.ID)}
                  onRead={() => markAsRead(notif.ID)}
                />
              </Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}