import type { LucideIcon } from "lucide-react";

export default function StatCard({ label, value, icon: Icon }: { label: string; value: number; icon: LucideIcon }) {
  return (
    <div className="flex items-center gap-4 rounded-lg border border-line bg-white p-5">
      <div className="rounded-md bg-pine/10 p-3 text-pine">
        <Icon className="h-6 w-6" aria-hidden />
      </div>
      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="text-3xl font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}
