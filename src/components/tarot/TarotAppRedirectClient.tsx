"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { STORE_REDIRECT, storeLinks } from "@/lib/constants/links";
import { StoreButton } from "@/components/shared/StoreButton";
import { TAROT_MEDIA } from "@/lib/tarot/kismetDeck";
import { AdSenseBanner, useAdSenseBootstrap } from "./AdSenseUnit";
import { TarotLegalFooter } from "./TarotLegalFooter";
import { notifyTarotActivity } from "@/lib/tarot/tarotNotify";

const STORES = storeLinks("web-kismettarot");

const HIGHLIGHTS = [
  {
    badge: "01 · SORU ODAKLI",
    title: "Kendi Kriter Sorularınla Eşleş",
    body: "Qulo'da eşleşme rastgele değil, uyumla kazanılır. Profiline seni gerçekten anlatan kriter sorularını ekle; ortak cevaplarla tanış.",
  },
  {
    badge: "02 · GERÇEK SOHBET",
    title: "Yüzeysel Kaydırma Yerine Derin Bağ",
    body: "İlk mesajdan itibaren ne konuşacağını düşünmeden, birbirinizin verdiği cevaplar üzerinden doğal ve samimi bir sohbete başla.",
  },
  {
    badge: "03 · 18+ GÜVENLİ TOPLULUK",
    title: "Ücretsiz İndir, Şeffaf Deneyimle Başla",
    body: "iOS ve Android'de ücretsiz indir; topluluk kuralları ve gizlilik odaklı mimariyle kontrol her zaman sende olsun.",
  },
] as const;

export function TarotAppRedirectClient() {
  useAdSenseBootstrap();

  const [featuredQuestion, setFeaturedQuestion] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get("soru") || "").trim();
      if (q && q.length <= 220) {
        setFeaturedQuestion(q);
      }
    } catch {
      // ignore
    }
  }, []);

  async function copyQuestion() {
    if (!featuredQuestion) return;
    try {
      await navigator.clipboard.writeText(featuredQuestion);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06030D] text-white pb-16">
      {/* Subtle purple mystical backdrop matching /tr/kismettarot/ */}
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% 8%, rgba(155,77,255,0.28) 0%, rgba(16,8,30,0.4) 55%, #06030D 100%)",
        }}
        aria-hidden="true"
      />

      {/* Compact Top Bar */}
      <header className="relative z-10 mx-auto flex max-w-4xl items-center justify-between gap-2 px-4 pt-4 pb-3">
        <Link
          href="/tr/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E5BE6C]/35 bg-[#0D0718]/80 backdrop-blur-md px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#FCE6AF]"
        >
          <Image
            src="/brand/qulo-logo-128.png"
            alt="Qulo"
            width={20}
            height={20}
            className="rounded-md"
          />
          <span>Qulo</span>
          <span className="text-[#E5BE6C]/70 font-normal">· Uygulamaya Geçiş</span>
        </Link>

        <Link
          href="/tr/kismettarot/"
          className="rounded-lg border border-white/15 bg-[#0D0718]/85 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-white/80 hover:border-white/30 hover:text-white transition-colors whitespace-nowrap"
        >
          Tarota Dön
        </Link>
      </header>

      <div className="relative z-10 mx-auto max-w-4xl px-4 pt-4">
        {/* Hero App Redirect Sanctuary */}
        <section className="rounded-3xl border border-[#E5BE6C]/40 bg-[#0D071A]/90 backdrop-blur-xl p-6 sm:p-10 text-center shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl border border-[#E5BE6C]/50 bg-gradient-to-br from-[#2B124C] via-[#130824] to-[#080412] shadow-[0_0_40px_rgba(187,134,252,0.4)]">
            <Image
              src="/brand/qulo-logo-128.png"
              alt="Qulo Uygulama Logosu"
              width={56}
              height={56}
              className="rounded-2xl"
              priority
            />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-qulo-green/40 bg-qulo-green/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-qulo-green">
            ✦ Kısmet Tarotu → Gerçek Tanışma
          </span>

          <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#FFF6D6] via-[#F2CA74] to-[#B7822E]">
            Qulo&apos;da Kısmetini
            <br />
            Sorularla Keşfet
          </h1>

          <p className="mx-auto mt-3.5 max-w-xl text-sm sm:text-base text-white/80 leading-relaxed">
            Kartlar sana ilham verdiyse, şimdi gerçek dünyada seni gerçekten anlayan kişiyle tanışma
            zamanı. Cihazına göre tek dokunuşla App Store veya Google Play&apos;e geç.
          </p>

          {/* Optional Tarot Featured Question Carry-Over */}
          {featuredQuestion && (
            <div className="mx-auto mt-5 max-w-xl rounded-2xl border border-[#E5BE6C]/35 bg-black/45 p-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-qulo-purple-light">
                  Açılımından Gelen Kriter Sorun
                </span>
                <button
                  type="button"
                  onClick={copyQuestion}
                  className="shrink-0 whitespace-nowrap rounded-lg border border-[#E5BE6C]/35 bg-[#150D24] px-3 py-1.5 text-xs font-medium text-[#F5E0AE] hover:border-[#E5BE6C]/65 hover:bg-[#1E1333] transition-colors"
                >
                  {copied ? "Kopyalandı" : "Kopyala"}
                </button>
              </div>
              <p className="mt-2 font-serif text-sm sm:text-base font-semibold text-[#FCE6AF]">
                &ldquo;{featuredQuestion}&rdquo;
              </p>
              <p className="mt-1 text-[11px] text-white/55">
                Qulo&apos;yu indirince bu soruyu doğrudan profiline ekleyebilirsin.
              </p>
            </div>
          )}

          {/* Primary Smart Store Redirect CTA (auto-detects iOS / Android via Netlify Edge /go/app) */}
          <div className="mt-7 flex flex-col items-center gap-4">
            <a
              href={STORE_REDIRECT("web-kismettarot")}
              onClick={() => notifyTarotActivity({ event: "app_click", source: "Uygulama Sayfası -> Mağaza" })}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C69AFF]/40 bg-gradient-to-b from-[#9855E8] to-[#722BC4] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-[0.01em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_rgba(114,43,196,0.4)] transition-all hover:brightness-110 active:scale-[0.99]"
            >
              <span>Qulo&apos;yu Ücretsiz İndir</span>
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M4.5 10h11" />
                <path d="m11 5.5 4.5 4.5L11 14.5" />
              </svg>
            </a>

            <p className="text-[11px] text-white/50">
              iOS cihazları otomatik App Store&apos;a, Android cihazları Google Play&apos;e yönlendirir.
            </p>

            {/* Explicit Side-by-Side Official Store Buttons */}
            <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
              <StoreButton platform="ios" href={STORES.ios} />
              <StoreButton platform="android" href={STORES.android} />
            </div>
          </div>

          {/* Secondary Web Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 pt-5 border-t border-white/10">
            <Link
              href="/tr/kismettarot/?tur=2"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#E5BE6C]/35 bg-[#150D24] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F5E0AE] hover:border-[#E5BE6C]/65 hover:bg-[#1E1333] transition-colors"
            >
              Yeni Açılım Başlat
            </Link>
            <Link
              href="/tr/q/"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs sm:text-sm font-medium text-white/85 hover:border-white/30 hover:bg-white/[0.09] transition-colors"
            >
              Soru Kartı Oluştur
            </Link>
          </div>
        </section>

        {/* AdSense Responsive Banner */}
        <AdSenseBanner placement="mid" />

        {/* 3 Product Value Cards */}
        <section aria-label="Qulo Öne Çıkanlar" className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.badge}
              className="rounded-3xl border border-[#E5BE6C]/25 bg-[#0E071B]/85 backdrop-blur-md p-5 space-y-2"
            >
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-qulo-purple-light">
                {item.badge}
              </span>
              <h2 className="font-serif text-lg font-bold text-[#FCE6AF]">{item.title}</h2>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        {/* Visual Tarot Bridge Card */}
        <section className="mt-6 rounded-3xl border border-qulo-purple/35 bg-[#100820]/85 backdrop-blur-md p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5">
          <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#E5BE6C]/55 shadow-lg">
            <Image
              src={TAROT_MEDIA.coverImage}
              alt="Qulo Kısmet Tarotu Kapağı"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5BE6C]">
              Ücretsiz Aşk &amp; Kısmet Açılımı
            </p>
            <h2 className="mt-1 font-serif text-lg sm:text-xl font-bold text-[#FCE6AF]">
              Bir Tur Daha Kısmet Tarotu Açmak İster misin?
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/75">
              Tarayıcında ücretsiz ve tekrarsız olarak yeni bir 4&apos;lü açılım seni bekliyor.
            </p>
          </div>
          <Link
            href="/tr/kismettarot/"
            className="shrink-0 whitespace-nowrap rounded-xl border border-[#E5BE6C]/35 bg-[#150D24] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F5E0AE] hover:border-[#E5BE6C]/65 hover:bg-[#1E1333] transition-colors"
          >
            Tarota Dön
          </Link>
        </section>

        {/* Turkish Legal & Compliance Footer */}
        <TarotLegalFooter hideAppPageLink={true} />
      </div>
    </div>
  );
}
