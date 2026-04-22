import Link from "next/link";

import { defaultLocale } from "@/src/lib/i18n";

export default function NotFoundPage() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="max-w-lg space-y-4 rounded-3xl border border-slate-700 bg-slate-900/80 p-8 text-center">
        <h2 className="text-2xl font-bold text-white">404 · Page not found</h2>
        <p className="text-sm leading-7 text-slate-300">
          The emoji page you requested does not exist or has moved.
        </p>
        <Link
          href={`/${defaultLocale}`}
          className="inline-flex rounded-full border border-sky-500/60 bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
