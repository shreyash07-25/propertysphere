"use client";

import { useCallback, useEffect, useState } from "react";
import { Building2, DoorOpen, FileText, Wrench } from "lucide-react";
import { DashboardData, formatDate, request } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import { Empty, ErrorMessage, Loading } from "@/components/States";

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      setData(await request<DashboardData>("/api/dashboard"));
    } catch (e) {
      setError((e as Error).message);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Portfolio overview" note="Data source: backend GET /api/dashboard" />
      {error ? (
        <ErrorMessage message={error} onRetry={load} />
      ) : !data ? (
        <Loading />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Total properties" value={data.totalProperties} icon={Building2} />
            <StatCard label="Available properties" value={data.availableProperties} icon={DoorOpen} />
            <StatCard label="Active leases" value={data.activeLeases} icon={FileText} />
            <StatCard label="Pending maintenance" value={data.pendingMaintenance} icon={Wrench} />
          </div>

          <section className="mt-8 rounded-lg border border-line bg-white">
            <h2 className="border-b border-line px-5 py-4 font-semibold text-ink">Recent activity</h2>
            {data.recentActivity.length === 0 ? (
              <Empty title="No activity yet" hint="New properties and maintenance requests will show up here." />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone text-slate-600">
                    <tr>
                      <th className="px-5 py-3 font-medium">Date</th>
                      <th className="px-5 py-3 font-medium">Event</th>
                      <th className="px-5 py-3 font-medium">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.recentActivity.map((a) => (
                      <tr key={a.id}>
                        <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(a.date)}</td>
                        <td className="whitespace-nowrap px-5 py-3 font-medium text-ink">{a.event}</td>
                        <td className="px-5 py-3 text-slate-600">{a.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}
