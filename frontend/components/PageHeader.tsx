export default function PageHeader({ title, subtitle, note }: { title: string; subtitle: string; note?: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
      {note && (
        <p className="mt-2 inline-block rounded bg-white px-2 py-1 text-xs text-slate-500 ring-1 ring-line">{note}</p>
      )}
    </div>
  );
}
