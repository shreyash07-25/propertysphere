import { leases } from "@/lib/leases";
import { formatDate, formatMoney } from "@/lib/api";
import PageHeader from "@/components/PageHeader";
import StatusBadge from "@/components/StatusBadge";
import { Empty } from "@/components/States";

export default function LeasesPage() {
  return (
    <>
      <PageHeader title="Leases" subtitle="Tenant lease records" note="Data source: static sample data in the frontend (no API call)" />
      <div className="overflow-x-auto rounded-lg border border-line bg-white">
        {leases.length === 0 ? (
          <Empty title="No leases found" />
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="bg-stone text-slate-600">
              <tr>
                {["Lease ID", "Tenant", "Property", "Monthly rent", "Start date", "End date", "Status"].map((h) => (
                  <th key={h} className="whitespace-nowrap px-5 py-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leases.map((l) => (
                <tr key={l.id}>
                  <td className="whitespace-nowrap px-5 py-3 font-medium text-ink">{l.id}</td>
                  <td className="whitespace-nowrap px-5 py-3">{l.tenant}</td>
                  <td className="whitespace-nowrap px-5 py-3">{l.property}</td>
                  <td className="whitespace-nowrap px-5 py-3">{formatMoney(l.monthlyRent)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(l.startDate)}</td>
                  <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(l.endDate)}</td>
                  <td className="px-5 py-3"><StatusBadge status={l.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}
