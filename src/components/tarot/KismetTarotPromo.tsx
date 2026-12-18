"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionDivider } from "@/components/shared/SectionDivider";
import {
  KISMET_TAROT_HREF,
  shouldShowTurkeyTarotPromo,
} from "@/lib/tarot/turkeyVisibility";

const PREVIEW_STEPS = [
  "1. Kalbinin Enerjisi",
  "2. Yaklaşan Kısmet",
  "3. Birleştirici İşaret",
  "4. Aşk Müjdesi",
] as const;

export function KismetTarotPromo() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (!shouldShowTurkeyTarotPromo({ locale: "tr", timeZone: tz })) {
        setVisible(false);
      }
    } catch {
      // Saat dilimi okunamazsa varsayılan olarak TR sayfasında görünür kalır.
    }
  }, []);

  if (!visible) return null;

  return (
    <>
      <section
        id="kismet-tarotu"
        aria-labelledby="kismet-tarotu-heading"
        className="relative py-20 sm:py-24 px-6 overflow-hidden"
      >
        {/* Ambient cosmic purple & warm tarot gold glow */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[480px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(187,134,252,0.14) 0%, rgba(245,208,138,0.08) 45%, transparent 72%)",
            filter: "blur(32px)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0.9, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative rounded-3xl overflow-hidden p-7 sm:p-10 lg:p-12"
            style={{
              background:
                "linear-gradient(135deg, rgba(28,18,46,0.92) 0%, rgba(18,12,30,0.94) 55%, rgba(34,20,44,0.92) 100%)",
              border: "1px solid rgba(245,208,138,0.24)",
              boxShadow:
                "0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(245,208,138,0.18)",
            }}
          >
            {/* Subtle corner shimmer */}
            <div
              className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(245,208,138,0.14) 0%, rgba(187,134,252,0.08) 45%, transparent 70%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              {/* Left: copy + CTA */}
              <div className="lg:col-span-7 text-center lg:text-left">
                {/* Eyebrow badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-5 text-[11px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    background: "rgba(245,208,138,0.10)",
                    border: "1px solid rgba(245,208,138,0.28)",
                    color: "#F5D08A",
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ background: "#F5D08A" }}
                    aria-hidden="true"
                  />
                  Türkiye&apos;ye Özel · Ücretsiz Açılım
                </div>

                {/* Heading */}
                <h2
                  id="kismet-tarotu-heading"
                  className="text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.12] text-white mb-4"
                >
                  4&apos;lü{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(90deg, #F5D08A 0%, #E7B6FF 55%, #BB86FC 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Kısmetini Bul
                  </span>{" "}
                  Tarotu
                </h2>

                {/* Description */}
                <p className="text-sm sm:text-base text-qulo-text-secondary leading-relaxed mb-6 max-w-xl mx-auto lg:mx-0">
                  Özel aşk ve kısmet destesinden kendi elinle 4 kart aç; kalbinin
                  enerjisini, karşına çıkacak kısmeti, sizi birleştirecek işareti
                  ve aşk müjdeni hemen keşfet.
                </p>

                {/* 4 spread step pills */}
                <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
                  {PREVIEW_STEPS.map((label) => (
                    <span
                      key={label}
                      className="text-xs px-3 py-1 rounded-full"
                      style={{
                        background: "rgba(187,134,252,0.10)",
                        border: "1px solid rgba(187,134,252,0.22)",
                        color: "rgba(255,255,255,0.82)",
                      }}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Primary CTA button */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link
                    href={KISMET_TAROT_HREF}
                    className="group relative inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-[#140B24] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-qulo-purple"
                    style={{
                      background:
                        "linear-gradient(90deg, #F5D08A 0%, #E7B8FF 100%)",
                      boxShadow:
                        "0 0 28px rgba(245,208,138,0.28), 0 8px 24px rgba(187,134,252,0.24)",
                    }}
                  >
                    <span>4 Kartını Şimdi Aç</span>
                    <span
                      className="transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>

                  <span className="text-xs text-qulo-text-secondary">
                    Üyelik gerekmez · ~1 dakikada kişisel yorum
                  </span>
                </div>
              </div>

              {/* Right: fanned 3-card tarot visual */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <Link
                  href={KISMET_TAROT_HREF}
                  aria-label="4'lü Kısmetini Bul Tarotu açılımına git"
                  className="group relative block w-[250px] sm:w-[290px] h-[240px] sm:h-[268px] focus-visible:outline-none"
                >
                  {/* Back-left card */}
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-1 top-6 w-[112px] sm:w-[126px] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl -rotate-12 transition-transform duration-300 group-hover:-rotate-[15deg] group-hover:-translate-x-1"
                    style={{ border: "1px solid rgba(187,134,252,0.35)" }}
                  >
                    <Image
                      src="/tarot/cards/the-lovers.jpg"
                      alt="Aşıklar tarot kartı"
                      fill
                      sizes="130px"
                      className="object-cover opacity-85"
                    />
                  </motion.div>

                  {/* Back-right card */}
                  <motion.div
                    animate={{ y: [0, 4, 0] }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: 0.4,
                    }}
                    className="absolute right-1 top-6 w-[112px] sm:w-[126px] aspect-[9/16] rounded-xl overflow-hidden shadow-2xl rotate-12 transition-transform duration-300 group-hover:rotate-[15deg] group-hover:translate-x-1"
                    style={{ border: "1px solid rgba(187,134,252,0.35)" }}
                  >
                    <Image
                      src="/tarot/cards/the-star.jpg"
                      alt="Yıldız tarot kartı"
                      fill
                      sizes="130px"
                      className="object-cover opacity-85"
                    />
                  </motion.div>

                  {/* Center hero card */}
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute left-1/2 -translate-x-1/2 top-1 w-[124px] sm:w-[140px] aspect-[9/16] rounded-2xl overflow-hidden z-10 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      border: "1.5px solid rgba(245,208,138,0.65)",
                      boxShadow:
                        "0 16px 40px rgba(0,0,0,0.6), 0 0 28px rgba(245,208,138,0.22)",
                    }}
                  >
                    <Image
                      src="/tarot/cover-qulo.jpg"
                      alt="Qulo 4'lü Kısmetini Bul Tarotu kart kapağı"
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                  </motion.div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      <SectionDivider />
    </>
  );
}
