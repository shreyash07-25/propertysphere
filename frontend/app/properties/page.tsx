"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import { MapPin, Plus } from "lucide-react";
import { Property, formatMoney, request } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { Empty, ErrorMessage, Loading } from "@/components/States";

const emptyForm = { name: "", location: "", type: "Residential", monthlyRent: "", available: "true" };

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[] | null>(null);
  const [loadError, setLoadError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoadError("");
    try {
      setProperties(await request<Property[]>("/api/properties"));
    } catch (e) {
      setLoadError((e as Error).message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setFormError("");
    setSuccess("");
    setSaving(true);
    try {
      const created = await request<Property>("/api/properties", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          location: form.location,
          type: form.type,
          monthlyRent: Number(form.monthlyRent),
          available: form.available === "true",
        }),
      });
      setForm(emptyForm);
      setSuccess(`Added "${created.name}".`);
      await load(); // refresh the listing from the backend
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const input = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-sm";

  return (
    <>
      <PageHeader title="Properties" subtitle="Residential and commercial listings" note="Data source: backend GET and POST /api/properties" />

      <form onSubmit={submit} className="mb-8 rounded-lg border border-line bg-white p-5">
        <h2 className="mb-4 font-semibold text-ink">Add property</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-sm font-medium text-slate-700 lg:col-span-1">
            Property name
            <input className={input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Pine Street Duplex" required />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Location
            <input className={input} value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Boston, MA" required />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Type
            <select className={input} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>Residential</option>
              <option>Commercial</option>
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Monthly rent (USD)
            <input className={input} type="number" min="1" value={form.monthlyRent} onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })} placeholder="2500" required />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Availability
            <select className={input} value={form.available} onChange={(e) => setForm({ ...form, available: e.target.value })}>
              <option value="true">Available</option>
              <option value="false">Occupied</option>
            </select>
          </label>
        </div>
        {formError && <p className="mt-4 text-sm text-red-700" role="alert">{formError}</p>}
        {success && <p className="mt-4 text-sm text-emerald-700" role="status">{success}</p>}
        <button type="submit" disabled={saving} className="mt-4 inline-flex items-center gap-2 rounded-md bg-brass px-4 py-2 text-sm font-medium text-white hover:bg-[#a0752f] disabled:opacity-60">
          <Plus className="h-4 w-4" aria-hidden /> {saving ? "Saving..." : "Add property"}
        </button>
      </form>

      {loadError ? (
        <ErrorMessage message={loadError} onRetry={load} />
      ) : !properties ? (
        <Loading />
      ) : properties.length === 0 ? (
        <Empty title="No properties yet" hint="Use the form above to add your first property." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {properties.map((p) => (
            <article key={p.id} className="rounded-lg border border-line bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-ink">{p.name}</h3>
                <StatusBadge status={p.available ? "Available" : "Occupied"} />
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-600">
                <MapPin className="h-4 w-4" aria-hidden /> {p.location}
              </p>
              <div className="mt-4 flex items-end justify-between border-t border-line pt-4">
                <span className="text-sm text-slate-500">{p.type}</span>
                <span className="text-lg font-semibold text-pine">
                  {formatMoney(p.monthlyRent)}
                  <span className="text-sm font-normal text-slate-500"> / month</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
