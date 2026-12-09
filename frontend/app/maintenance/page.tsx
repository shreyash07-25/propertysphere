"use client";

import { useCallback, useEffect, useState } from "react";
import { MaintenanceRequest, formatDate, request } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { Empty, ErrorMessage, Loading } from "@/components/States";

export default function MaintenancePage() {
  const [items, setItems] = useState<MaintenanceRequest[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      setItems(await request<MaintenanceRequest[]>("/api/maintenance"));
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <>
      <PageHeader title="Maintenance" subtitle="Repair and upkeep requests" note="Data source: backend GET /api/maintenance" />
      {error ? (
        <ErrorMessage message={error} onRetry={load} />
      ) : !items ? (
        <Loading />
      ) : items.length === 0 ? (
        <Empty title="No maintenance requests" />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone text-slate-600">
              <tr>
                {["Request ID", "Property", "Issue", "Request date", "Status"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((m) => (
                <tr key={m.id}>
                  <td className="whitespace-nowrap px-5 py-3 font-medium text-ink">{m.id}</td>
                  <td className="whitespace-nowrap px-5 py-3">{m.property}</td>
                  <td className="min-w-[16rem] px-5 py-3 text-slate-700">{m.issue}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(m.requestDate)}</td>
                  <td className="px-5 py-3"><StatusBadge status={m.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
