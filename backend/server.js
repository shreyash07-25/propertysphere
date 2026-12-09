const express = require("express");
const cors = require("cors");
const { properties, leases, maintenance, activity } = require("./data");

const app = express();
const PORT = process.env.PORT || 5000;
const PROPERTY_TYPES = ["Residential", "Commercial"];

app.use(cors());
app.use(express.json());

// GET /api/dashboard: statistics calculated from the in-memory arrays
app.get("/api/dashboard", (req, res) => {
  res.json({
    totalProperties: properties.length,
    availableProperties: properties.filter((p) => p.available).length,
    activeLeases: leases.filter((l) => l.status === "Active").length,
    pendingMaintenance: maintenance.filter((m) => m.status === "Pending").length,
    recentActivity: activity.slice(0, 6),
  });
});

// GET /api/properties
app.get("/api/properties", (req, res) => {
  res.json(properties);
});

// POST /api/properties
app.post("/api/properties", (req, res) => {
  const { name, location, type, monthlyRent, available } = req.body || {};
  const errors = [];

  if (typeof name !== "string" || !name.trim()) errors.push("Property name is required.");
  if (typeof location !== "string" || !location.trim()) errors.push("Location is required.");
  if (!PROPERTY_TYPES.includes(type)) errors.push("Type must be Residential or Commercial.");
  const rent = Number(monthlyRent);
  if (monthlyRent === undefined || monthlyRent === "" || !Number.isFinite(rent) || rent <= 0) {
    errors.push("Monthly rent must be a number greater than 0.");
  }
  if (typeof available !== "boolean") errors.push("Availability must be true or false.");

  if (errors.length) return res.status(400).json({ error: errors.join(" ") });

  // Unique ID: one higher than the largest existing ID
  const id = properties.reduce((max, p) => Math.max(max, p.id), 0) + 1;
  const property = { id, name: name.trim(), location: location.trim(), type, monthlyRent: rent, available };
  properties.push(property);
  activity.unshift({
    id: activity.reduce((max, a) => Math.max(max, a.id), 0) + 1,
    date: new Date().toISOString().slice(0, 10),
    event: "Property added",
    detail: `${property.name} in ${property.location}`,
  });

  res.status(201).json(property);
});

// GET /api/maintenance
app.get("/api/maintenance", (req, res) => {
  res.json(maintenance);
});

// Unknown routes and unexpected errors return JSON
app.use((req, res) => res.status(404).json({ error: "Route not found." }));
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON body." });
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => console.log(`PropertySphere API running on http://localhost:${PORT}`));
