export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-32 rounded-full bg-parchment" />
        <div className="h-12 w-72 rounded-xl bg-parchment" />
        <div className="grid gap-6 md:grid-cols-3 pt-4">
          <div className="h-64 rounded-2xl bg-parchment" />
          <div className="h-64 rounded-2xl bg-parchment" />
          <div className="h-64 rounded-2xl bg-parchment" />
        </div>
      </div>
    </div>
  );
}
