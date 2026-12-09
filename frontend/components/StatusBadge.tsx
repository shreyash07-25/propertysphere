const styles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Expired: "bg-slate-100 text-slate-600 ring-slate-200",
  Pending: "bg-amber-50 text-amber-800 ring-amber-200",
  "In Progress": "bg-sky-50 text-sky-800 ring-sky-200",
  Completed: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Available: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  Occupied: "bg-slate-100 text-slate-600 ring-slate-200",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[status] ?? styles.Expired}`}>
      {status}
    </span>
  );
}
