"use client";

import { useI18n } from "@/components/I18nProvider";

export default function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container inner">
        <span>© {new Date().getFullYear()} Emoji Atlas</span>
        <span>{t("footer.hint")}</span>
      </div>
    </footer>
  );
}
