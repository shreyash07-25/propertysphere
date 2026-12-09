// Static sample data. The Leases page does not call the backend.
export type Lease = {
  id: string;
  tenant: string;
  property: string;
  monthlyRent: number;
  startDate: string;
  endDate: string;
  status: "Active" | "Expired" | "Pending";
};

export const leases: Lease[] = [
  { id: "L-1001", tenant: "Priya Sharma", property: "Harbor View Lofts", monthlyRent: 3200, startDate: "2025-02-01", endDate: "2026-01-31", status: "Active" },
  { id: "L-1002", tenant: "Daniel Okafor", property: "Lakeside Townhouse", monthlyRent: 2400, startDate: "2025-06-15", endDate: "2026-06-14", status: "Active" },
  { id: "L-1003", tenant: "Brightline Studio LLC", property: "Market Street Retail Unit", monthlyRent: 4500, startDate: "2024-09-01", endDate: "2027-08-31", status: "Active" },
  { id: "L-1004", tenant: "Maria Alvarez", property: "Cedar Park Studio", monthlyRent: 1350, startDate: "2025-10-01", endDate: "2026-09-30", status: "Active" },
  { id: "L-1005", tenant: "Tom Becker", property: "Maple Court Apartments", monthlyRent: 2100, startDate: "2024-03-01", endDate: "2025-02-28", status: "Expired" },
  { id: "L-1006", tenant: "Northwind Consulting", property: "Central Plaza Office Suite", monthlyRent: 5800, startDate: "2026-01-01", endDate: "2028-12-31", status: "Pending" },
];
