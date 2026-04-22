import { getDictionary, type Locale } from "@/src/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const dictionary = getDictionary(locale);

  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/70">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-4 py-6 text-xs text-slate-300 md:px-6">
        <p>{dictionary.footerNote}</p>
        <p className="text-slate-500">
          {dictionary.siteName} · Unicode-based emoji dataset · 2026
        </p>
      </div>
    </footer>
  );
}
