const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export async function request(path, options = {}) {
  const { token, ...rest } = options;
  const response = await fetch(`${API}${path}`, {
    ...rest,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...rest.headers }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed.");
  return data;
}
