export function BackgroundImage() {
  return (
    <div className="fixed inset-0 -z-10">
      {/* Dark gradient background — replace with an actual image when available */}
      <div className="h-full w-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/90" />
    </div>
  );
}
