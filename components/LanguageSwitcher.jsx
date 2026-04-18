"use client";

import { getLanguageOptions } from "@/lib/i18n";
import { useI18n } from "@/components/I18nProvider";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const options = getLanguageOptions();

  return (
    <label className="language-switcher">
      <span className="language-label">{t("lang.label")}</span>
      <select
        className="select-input language-select"
        aria-label={t("lang.aria")}
        value={locale}
        onChange={(event) => setLocale(event.target.value)}
      >
        {options.map((item) => (
          <option key={item.code} value={item.code}>
            {item.nativeLabel}
          </option>
        ))}
      </select>
    </label>
  );
}
