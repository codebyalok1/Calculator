export default function ExplorerPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Research Explorer</h1>
      <div className="grid gap-4 md:grid-cols-[300px_1fr]">
        <aside className="rounded-lg border p-4 space-y-3">
          <div>
            <label className="text-sm font-medium">Query</label>
            <input className="mt-1 w-full rounded border px-3 py-2 bg-transparent" placeholder="Search companies, topics, filings..." />
          </div>
          <div>
            <label className="text-sm font-medium">Sources</label>
            <div className="mt-2 flex flex-wrap gap-2 text-xs">
              {['News','Filings','Market Reports','Internal'].map(s => (
                <button key={s} className="rounded-full border px-2 py-1 hover:bg-black/[.04] dark:hover:bg-white/[.06]">{s}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Date range</label>
            <input type="date" className="mt-1 w-full rounded border px-3 py-2 bg-transparent" />
          </div>
        </aside>
        <section className="space-y-4">
          <div className="rounded-lg border p-4">
            <h2 className="font-semibold mb-1">Clusters</h2>
            <p className="text-sm opacity-80">Topic clusters with deduplicated articles.</p>
            <div className="mt-3 grid gap-2 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded border p-3">
                  <div className="font-medium">Cluster {i + 1}</div>
                  <div className="text-xs opacity-75">12 docs · 3 sources</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border p-4">
            <h2 className="font-semibold mb-1">Summaries with Citations</h2>
            <ul className="text-sm list-disc pl-5 space-y-1">
              <li>Headline insight with <span className="underline">[Source A]</span>, <span className="underline">[Source B]</span></li>
              <li>Quantified claim with references</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}