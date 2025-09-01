export function getApiUrl() {
  return process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
}

export function getWsUrl() {
  return process.env.NEXT_PUBLIC_WS_URL || getApiUrl();
}

