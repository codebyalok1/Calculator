export default function WorkspacesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Workspaces</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {['Board Prep','Market Entry','Competitor Deep Dive'].map((ws) => (
          <div key={ws} className="rounded-lg border p-4">
            <div className="font-semibold">{ws}</div>
            <div className="text-xs opacity-75">3 members · 12 notes · 5 tasks</div>
          </div>
        ))}
      </div>
    </div>
  );
}