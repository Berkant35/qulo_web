import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { KismetTarotClient } from "@/components/tarot/KismetTarotClient";

/** Yalnız Türkçe (/tr/kismettarot/) olarak statik üretilir. */
export function generateStaticParams() {
  return [{ locale: "tr" }];
}

export const metadata: Metadata = {
  title: "4'lü Kısmetini Bul Tarotu — Aşk & Kısmet Açılımı | Qulo",
  description:
    "Özel aşk ve kısmet destesinden kendi elinle 4 kart aç: kalbinin enerjisini, yaklaşan kısmetini, sizi birleştirecek işareti ve aşk müjdeni keşfet.",
  alternates: {
    canonical: "https://quloapp.com/tr/kismettarot/",
  },
  openGraph: {
    title: "4'lü Kısmetini Bul Tarotu — Aşk & Kısmet Açılımı | Qulo",
    description:
      "Özel Qulo aşk ve kısmet destesinden 4 kartı kendi elinle aç, genel kısmet yorumunu keşfet.",
    url: "https://quloapp.com/tr/kismettarot/",
    type: "website",
    locale: "tr_TR",
    siteName: "Qulo",
    images: [
      {
        url: "https://quloapp.com/tarot/cover-qulo.jpg",
        width: 600,
        height: 1067,
        alt: "Qulo 4'lü Kısmetini Bul Tarotu",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default async function KismetTarotTrPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main id="main-content" lang="tr">
      <KismetTarotClient />
    </main>
  );
}
