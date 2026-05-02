import { Box, Typography, Chip, Paper } from "@mui/material";
import { Notification } from "../types";

interface Props {
  notification: Notification;
  isRead: boolean;
  onRead: () => void;
}

const TYPE_COLOR: Record<string, "success" | "warning" | "info"> = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export default function NotificationCard({
  notification,
  isRead,
  onRead,
}: Props) {
  const color = TYPE_COLOR[notification.Type] ?? "info";

  return (
    <Paper
      elevation={isRead ? 0 : 2}
      onClick={onRead}
      sx={{
        p: 2,
        cursor: "pointer",
        borderLeft: "4px solid",
        borderLeftColor: isRead ? "grey.300" : `${color}.main`,
        bgcolor: isRead ? "grey.50" : "background.paper",
        transition: "all 0.2s",
        "&:hover": { bgcolor: "action.hover" },
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
        }}
      >
        <Box>
          <Box sx={{ display: "flex", gap: 1, mb: 0.5 }}>
            <Chip
              label={notification.Type}
              color={color}
              size="small"
              variant={isRead ? "outlined" : "filled"}
            />
            {!isRead && (
              <Chip
                label="New"
                size="small"
                color="primary"
                variant="outlined"
              />
            )}
          </Box>
          <Typography
            fontWeight={isRead ? 400 : 600}
            color={isRead ? "text.secondary" : "text.primary"}
          >
            {notification.Message}
          </Typography>
        </Box>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ whiteSpace: "nowrap", ml: 2 }}
        >
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </Box>
    </Paper>
  );
}