import "./globals.css";
import NavHeader from "@/components/NavHeader";
import SiteFooter from "@/components/SiteFooter";
import ToastClient from "@/components/ToastClient";
import { I18nProvider } from "@/components/I18nProvider";
import { SEO } from "@/lib/category-meta";

export const metadata = {
  metadataBase: new URL(SEO.siteUrl),
  title: {
    default: "Emoji Atlas | 全球 Emoji 目录与趋势追踪",
    template: "%s | Emoji Atlas",
  },
  description: SEO.description,
  keywords: [
    "emoji",
    "emoji大全",
    "emoji分类",
    "emoji trending",
    "复制emoji",
    "unicode emoji",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    title: "Emoji Atlas | 全球 Emoji 目录与趋势追踪",
    description: "分类浏览全球 emoji，查看 trending，点击即可复制。",
    url: SEO.siteUrl,
    siteName: SEO.siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: "Emoji Atlas | 全球 Emoji 目录与趋势追踪",
    description: "分类浏览全球 emoji，查看 trending，点击即可复制。",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN" dir="ltr" suppressHydrationWarning>
      <body>
        <I18nProvider>
          <NavHeader />
          {children}
          <SiteFooter />
          <ToastClient />
        </I18nProvider>
      </body>
    </html>
  );
}
