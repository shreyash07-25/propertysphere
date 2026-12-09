// Synthetic sample data. Everything lives in memory and resets when the server restarts.

const properties = [
  { id: 1, name: "Maple Court Apartments", location: "Austin, TX", type: "Residential", monthlyRent: 2100, available: true },
  { id: 2, name: "Harbor View Lofts", location: "Seattle, WA", type: "Residential", monthlyRent: 3200, available: false },
  { id: 3, name: "Oakridge Family Home", location: "Denver, CO", type: "Residential", monthlyRent: 2750, available: true },
  { id: 4, name: "Lakeside Townhouse", location: "Chicago, IL", type: "Residential", monthlyRent: 2400, available: false },
  { id: 5, name: "Central Plaza Office Suite", location: "Dallas, TX", type: "Commercial", monthlyRent: 5800, available: true },
  { id: 6, name: "Market Street Retail Unit", location: "San Diego, CA", type: "Commercial", monthlyRent: 4500, available: false },
  { id: 7, name: "Riverside Warehouse", location: "Portland, OR", type: "Commercial", monthlyRent: 7200, available: true },
  { id: 8, name: "Cedar Park Studio", location: "Atlanta, GA", type: "Residential", monthlyRent: 1350, available: false },
];

// Same records the frontend shows on the Leases page (used here only for the dashboard count).
const leases = [
  { id: "L-1001", tenant: "Priya Sharma", property: "Harbor View Lofts", monthlyRent: 3200, startDate: "2025-02-01", endDate: "2026-01-31", status: "Active" },
  { id: "L-1002", tenant: "Daniel Okafor", property: "Lakeside Townhouse", monthlyRent: 2400, startDate: "2025-06-15", endDate: "2026-06-14", status: "Active" },
  { id: "L-1003", tenant: "Brightline Studio LLC", property: "Market Street Retail Unit", monthlyRent: 4500, startDate: "2024-09-01", endDate: "2027-08-31", status: "Active" },
  { id: "L-1004", tenant: "Maria Alvarez", property: "Cedar Park Studio", monthlyRent: 1350, startDate: "2025-10-01", endDate: "2026-09-30", status: "Active" },
  { id: "L-1005", tenant: "Tom Becker", property: "Maple Court Apartments", monthlyRent: 2100, startDate: "2024-03-01", endDate: "2025-02-28", status: "Expired" },
  { id: "L-1006", tenant: "Northwind Consulting", property: "Central Plaza Office Suite", monthlyRent: 5800, startDate: "2026-01-01", endDate: "2028-12-31", status: "Pending" },
];

const maintenance = [
  { id: "M-201", property: "Harbor View Lofts", issue: "Kitchen sink leaking under the cabinet", requestDate: "2026-11-24", status: "Pending" },
  { id: "M-202", property: "Lakeside Townhouse", issue: "Heating not working in the master bedroom", requestDate: "2026-11-27", status: "In Progress" },
  { id: "M-203", property: "Market Street Retail Unit", issue: "Front door lock is jammed", requestDate: "2026-11-30", status: "Pending" },
  { id: "M-204", property: "Cedar Park Studio", issue: "Replace broken window blinds", requestDate: "2026-11-15", status: "Completed" },
  { id: "M-205", property: "Maple Court Apartments", issue: "Repaint hallway after water damage", requestDate: "2026-11-18", status: "In Progress" },
  { id: "M-206", property: "Harbor View Lofts", issue: "Intercom buzzer not responding", requestDate: "2026-12-02", status: "Pending" },
  { id: "M-207", property: "Riverside Warehouse", issue: "Loading dock light replacement", requestDate: "2026-11-05", status: "Completed" },
];

// Newest first. New properties add an entry here so the dashboard feed stays live.
const activity = [
  { id: 1, date: "2026-12-02", event: "Maintenance request opened", detail: "Harbor View Lofts: intercom buzzer not responding" },
  { id: 2, date: "2026-11-30", event: "Maintenance request opened", detail: "Market Street Retail Unit: front door lock is jammed" },
  { id: 3, date: "2026-11-28", event: "Property listed", detail: "Riverside Warehouse is now available" },
  { id: 4, date: "2026-11-20", event: "Maintenance completed", detail: "Cedar Park Studio: window blinds replaced" },
  { id: 5, date: "2026-11-12", event: "Lease pending", detail: "Northwind Consulting for Central Plaza Office Suite" },
];

module.exports = { properties, leases, maintenance, activity };
