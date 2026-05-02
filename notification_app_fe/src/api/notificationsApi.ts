import { Notification } from "../types";

const BASE_URL = "http://20.207.122.201/evaluation-service";

export async function fetchNotifications(
  params: {
    page?: number;
    limit?: number;
    notification_type?: string;
  } = {},
  token?: string
) {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.notification_type) query.set("notification_type", params.notification_type);

  const res = await fetch(
    `${BASE_URL}/notifications?${query.toString()}`,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (!res.ok) throw new Error(`API error: ${res.status}`);

  const data = await res.json();
  return {
    notifications: data.notifications as Notification[],
    total: data.notifications.length,
  };
}