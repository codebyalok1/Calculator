export default function WatchlistsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Watchlists</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {['Executive','Competitive','Financial'].map((name) => (
          <div key={name} className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">{name}</h2>
              <button className="text-sm underline">Edit</button>
            </div>
            <ul className="mt-2 text-sm space-y-1">
              <li>Company A · -1.3% · 3 updates</li>
              <li>Company B · +0.7% · 1 filing</li>
              <li>Company C · +2.1% · 5 news</li>
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}