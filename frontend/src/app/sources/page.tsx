export default function SourcesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Sources</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {['EDGAR','News APIs','Vendor Reports','Internal Docs'].map((src) => (
          <div key={src} className="rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold">{src}</div>
                <div className="text-xs opacity-75">Status: Fresh</div>
              </div>
              <button className="text-sm underline">Configure</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}