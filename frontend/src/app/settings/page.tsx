export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Settings</h1>
      <div className="rounded-lg border p-4 space-y-3">
        <div>
          <label className="text-sm font-medium">Theme</label>
          <div className="mt-1 flex gap-2 text-sm">
            <button className="rounded-full border px-3 py-1">System</button>
            <button className="rounded-full border px-3 py-1">Light</button>
            <button className="rounded-full border px-3 py-1">Dark</button>
          </div>
        </div>
        <div>
          <label className="text-sm font-medium">Density</label>
          <div className="mt-1 flex gap-2 text-sm">
            <button className="rounded-full border px-3 py-1">Comfortable</button>
            <button className="rounded-full border px-3 py-1">Compact</button>
          </div>
        </div>
      </div>
    </div>
  );
}