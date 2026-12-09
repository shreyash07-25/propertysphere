export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type Property = {
  id: number;
  name: string;
  location: string;
  type: "Residential" | "Commercial";
  monthlyRent: number;
  available: boolean;
};

export type Activity = { id: number; date: string; event: string; detail: string };

export type DashboardData = {
  totalProperties: number;
  availableProperties: number;
  activeLeases: number;
  pendingMaintenance: number;
  recentActivity: Activity[];
};

export type MaintenanceRequest = {
  id: string;
  property: string;
  issue: string;
  requestDate: string;
  status: "Pending" | "In Progress" | "Completed";
};

// Small wrapper around fetch that turns failures into readable error messages.
export async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, { cache: "no-store", ...options });
  } catch {
    throw new Error(`Cannot reach the backend at ${API_URL}. Start it with "npm start" in the backend folder.`);
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) throw new Error(body?.error || `Request failed with status ${res.status}.`);
  return body as T;
}

export const formatMoney = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
