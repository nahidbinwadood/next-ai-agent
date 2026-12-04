/** Instant skeleton while the expenses route loads. */
export default function Loading() {
  return (
    <div className="flex h-dvh flex-col bg-background">
      <div className="h-14 border-b" />
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-4 py-6">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
        <div className="h-10 w-40 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
        <div className="h-32 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
      </div>
    </div>
  );
}
