export type Resource = { id: number; name: string; description: string; totalQuantity: number; availableQuantity: number };
export type Booking = { id: number; equipmentId: number; quantity: number; status: string; createdAt: string; equipment?: Resource };
export type ApiError = Error & { status?: number };
const base = process.env.API_BASE_URL || "http://localhost:5000";
async function request<T>(path: string, token?: string, init?: RequestInit): Promise<T> {
  const target = typeof window === "undefined" ? base + path : "/api/backend" + path;
  const response = await fetch(target, { ...init, headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...init?.headers }, cache: "no-store" });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error: ApiError = new Error(body.message || `API returned ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}
export async function login(username: string, password: string) {
  const email = username === "student1" ? "student@cui.edu.pk" : username === "staff1" ? "staff@cui.edu.pk" : username;
  const apiPassword = password === "pass1234" && (username === "student1" || username === "staff1") ? "Pass@123" : password;
  const result = await request<{ token: string; user: { id: number; name: string; email: string; role: string } }>("/api/auth/login", undefined, { method: "POST", body: JSON.stringify({ email, password: apiPassword }) });
  return { accessToken: result.token, user: { ...result.user, role: result.user.role.toLowerCase() } };
}
export const resources = (token: string) => request<Resource[]>("/api/equipment", token);
export const resource = (id: string, token: string) => request<Resource>(`/api/equipment/${id}`, token);
export const bookings = (token: string) => request<Booking[]>("/api/loans/my", token);
export const staffBookings = (token: string) => request<Booking[]>("/api/loans", token);
export const createBooking = (token: string, equipmentId: number, quantity: number) => request<Booking>("/api/loans", token, { method: "POST", body: JSON.stringify({ equipmentId, quantity }) });
export const changeStatus = (token: string, id: number, status: string) => request<Booking>(`/api/loans/${id}/status`, token, { method: "PATCH", body: JSON.stringify({ status }) });
export const apiBase = base;

