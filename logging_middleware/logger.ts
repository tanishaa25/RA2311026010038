const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

let authToken = "";

export function setAuthToken(token: string) {
  authToken = token;
}

export async function Log(
  stack: string,
  level: string,
  pkg: string,
  message: string
) {
  if (!authToken) return;

  try {
    await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch (err) {
    console.error("Log failed:", err);
  }
}
