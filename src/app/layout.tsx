import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MobileContactBar } from "@/components/layout/MobileContactBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreviewBadge } from "@/components/PreviewBadge";
import { company, siteUrl } from "@/data/site";
import { isPreviewMode } from "@/lib/site-mode";
import { defaultDescription, organizationJsonLd } from "@/lib/seo";
import "./globals.css";

const pretendard = localFont({
  src: "../../node_modules/pretendard/dist/web/variable/woff2/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} | 종합 철거 전문기업 · ${company.subBrand}`,
    template: `%s | ${company.name}`,
  },
  description: defaultDescription,
  applicationName: company.name,
  openGraph: { siteName: company.name, locale: "ko_KR", type: "website" },
  // 미리보기 빌드는 검색 노출 차단
  robots: isPreviewMode ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#163B6E",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="flex min-h-dvh flex-col [--header-h:4.5rem] lg:[--header-h:5.5rem]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Header />
        <main id="main" className="flex-1 pt-[var(--header-h)]">
          {children}
        </main>
        <Footer />
        <MobileContactBar />
        <PreviewBadge />
      </body>
    </html>
  );
}
