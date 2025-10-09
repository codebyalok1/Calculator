export default function Home() {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="col-span-2 rounded-lg border p-4">
          <h2 className="font-semibold mb-2">Executive Brief</h2>
          <p className="text-sm opacity-80">Top changes, risks, opportunities since last visit.</p>
          <ul className="mt-3 list-disc pl-5 text-sm space-y-1">
            <li>Competitor A launches new product line (High impact)</li>
            <li>Market sentiment improves in EMEA (Medium confidence)</li>
            <li>Filings: YoY R&D up 12% (Material)</li>
          </ul>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-2">Alerts</h2>
          <ul className="text-sm space-y-1">
            <li>Earnings call scheduled tomorrow 9am</li>
            <li>Vendor research: sector update added</li>
            <li>Internal note: board prep draft due</li>
          </ul>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-2">Signal Heatmap</h2>
          <div className="h-48 grid grid-cols-6 grid-rows-4 gap-1">
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} className="bg-black/[.06] dark:bg-white/[.08] rounded" />
            ))}
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-2">Watchlists</h2>
          <ul className="text-sm space-y-1">
            <li>COMP A · -1.3% · 3 news</li>
            <li>COMP B · +0.7% · 1 filing</li>
            <li>COMP C · +2.1% · 5 news</li>
          </ul>
        </div>
        <div className="rounded-lg border p-4">
          <h2 className="font-semibold mb-2">Filings Highlights</h2>
          <p className="text-sm opacity-80">Redlined changes across periods.</p>
          <div className="mt-2 h-24 bg-black/[.06] dark:bg-white/[.08] rounded" />
        </div>
      </section>
    </div>
  );
}
