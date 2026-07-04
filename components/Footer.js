export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-[#fbfaf7]">
      <div className="mx-auto max-w-6xl px-6 py-10 text-sm text-ink/60">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-serif text-base text-ink">Green Lotus Ventures LLC</p>
          <p>Austin, TX &middot; AI strategy &amp; implementation for growing businesses</p>
        </div>
        <p className="mt-6 text-xs text-ink/40">
          &copy; {new Date().getFullYear()} Green Lotus Ventures LLC. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
