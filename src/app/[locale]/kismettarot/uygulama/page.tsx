import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { TarotAppRedirectClient } from "@/components/tarot/TarotAppRedirectClient";

/** Yalnız Türkçe (/tr/kismettarot/uygulama/) olarak statik üretilir. */
export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export const metadata: Metadata = {
  title: "Qulo Uygulamasını Ücretsiz İndir — Kısmetini Sorularla Keşfet | Qulo",
  description:
    "Kısmet Tarotu ilhamını gerçek sohbete taşı: Qulo'yu App Store veya Google Play'den ücretsiz indir, kendi kriter sorularınla uyumlu kişilerle tanış.",
  alternates: {
    canonical: "https://quloapp.com/tr/kismettarot/uygulama/",
  },
  openGraph: {
    title: "Qulo Uygulamasını Ücretsiz İndir | Qulo",
    description:
      "iOS ve Android için Qulo'yu ücretsiz indir; kendi kriter sorularınla seni gerçekten anlayan kişilerle tanış.",
    url: "https://quloapp.com/tr/kismettarot/uygulama/",
    type: "website",
    locale: "tr_TR",
    siteName: "Qulo",
    images: [
      {
        url: "https://quloapp.com/tarot/cover-qulo.jpg",
        width: 600,
        height: 1067,
        alt: "Qulo Uygulaması",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default async function KismetTarotAppRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main id="main-content" lang="tr">
      <TarotAppRedirectClient />
    </main>
  );
}
