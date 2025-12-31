const API_BASE = "http://localhost:5000";

export const apiRequest = async (url, method = "GET", body) => {
  const token = localStorage.getItem("token");

  const res = await fetch(API_BASE + url, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body ? JSON.stringify(body) : null,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.message || "Request failed");
  }

  return res.json();
};
