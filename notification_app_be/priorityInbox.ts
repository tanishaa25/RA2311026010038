import { Log, setAuthToken } from "../logging_middleware/logger";

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ0YTg3MjFAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwMjM2OSwiaWF0IjoxNzc3NzAxNDY5LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNTdhODI4ODctOTcwNi00ODc3LTgzOWQtY2Q5MTAyYmQ0YWFhIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwic3ViIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIn0sImVtYWlsIjoidGE4NzIxQHNybWlzdC5lZHUuaW4iLCJuYW1lIjoidGFuaXNoYSBhZ2Fyd2FsIiwicm9sbE5vIjoicmEyMzExMDI2MDEwMDM4IiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYmIzZmRiYTktNzgxYi00Yzc4LTk5ZjEtY2YyZjFkYzAxN2VjIiwiY2xpZW50U2VjcmV0IjoiY1phSlhLRERGWmVYTkdyUiJ9.fxvbI8KyYJ3kIHuWP_W2oiaWRI-qOXS_S2zS5g-9V5M";
const BASE_URL = "http://20.207.122.201/evaluation-service";


const WEIGHT: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

interface Notification {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
}

// Get top N notifications by priority (weight + recency)
function getTopN(notifications: Notification[], n: number) {
  return notifications
    .sort((a, b) => {
      // First compare by weight
      if (WEIGHT[b.Type] !== WEIGHT[a.Type]) {
        return WEIGHT[b.Type] - WEIGHT[a.Type];
      }
      // Then by recency (newer first)
      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    })
    .slice(0, n);
}

async function main() {
  setAuthToken(TOKEN);

  await Log("backend", "info", "service", "Fetching notifications");

  const res = await fetch(`${BASE_URL}/notifications`, {
    headers: { Authorization: `Bearer ${TOKEN}` },
  });

  const data = await res.json();
  const top10 = getTopN(data.notifications, 10);

  console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");
  top10.forEach((n, i) => {
    console.log(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp}`);
  });

  await Log("backend", "info", "service", "Top 10 computed successfully");
}

main();