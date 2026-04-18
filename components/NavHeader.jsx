"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/components/I18nProvider";

function isActive(pathname, target) {
  if (target === "/") {
    return pathname === "/";
  }
  return pathname === target || pathname.startsWith(`${target}/`);
}

export default function NavHeader() {
  const pathname = usePathname();
  const { t } = useI18n();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/categories", label: t("nav.categories") },
    { href: "/trending", label: t("nav.trending") },
  ];

  return (
    <header className="site-header">
      <div className="container inner">
        <Link className="brand" href="/" aria-label={t("nav.homeAria")}>
          <span className="brand-badge">🛰️</span>
          <span>Emoji Atlas</span>
        </Link>

        <div className="header-actions">
          <nav className="nav-links" aria-label={t("nav.mainAria")}>
            {links.map((link) => (
              <Link
                key={link.href}
                className="nav-link"
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
