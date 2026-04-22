"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { type Locale } from "@/src/lib/i18n";

type HeaderSearchProps = {
  locale: Locale;
  placeholder: string;
};

function buildLocalizedSearchPath(locale: Locale, query: string) {
  const params = new URLSearchParams();
  if (query.trim()) {
    params.set("q", query.trim());
  }
  const suffix = params.toString();
  return `/${locale}/search${suffix ? `?${suffix}` : ""}`;
}

export function HeaderSearch({ locale, placeholder }: HeaderSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push(buildLocalizedSearchPath(locale, query));
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(14,165,233,0.03)]"
    >
      <Search size={15} className="text-sky-300/80" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-36 bg-transparent text-xs text-slate-100 placeholder:text-slate-400 outline-none md:w-52"
      />
      <button
        type="submit"
        className="rounded-full bg-sky-500 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-sky-400"
      >
        Go
      </button>
    </form>
  );
}
