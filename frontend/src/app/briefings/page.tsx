export default function BriefingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Briefings</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          'Board-ready 1-pager',
          'Competitive landscape',
          'Earnings prep'
        ].map((preset) => (
          <button key={preset} className="rounded-lg border p-4 text-left hover:bg-black/[.04] dark:hover:bg-white/[.06]">
            <div className="font-semibold">{preset}</div>
            <div className="text-xs opacity-75">Preset prompt template</div>
          </button>
        ))}
      </div>
      <div className="rounded-lg border p-4">
        <h2 className="font-semibold mb-2">Generated Brief (Preview)</h2>
        <p className="text-sm opacity-80">Select a preset to generate a summary with citations and assumptions.</p>
        <div className="mt-3 h-40 bg-black/[.06] dark:bg-white/[.08] rounded" />
      </div>
    </div>
  );
}