"use client";

import React, { useEffect, useRef } from "react";

/**
 * Google AdSense (Auto Ads Vignette + Responsive Display Banner) bileşeni.
 *
 * - Yayıncı kimliği: `NEXT_PUBLIC_ADSENSE_CLIENT` (varsayılan: `ca-pub-1650543626009624`).
 * - Geçiş reklamları (Vignette Ads): Google AdSense panelinde "Auto Ads → Overlay formats →
 *   Vignette ads" açık olduğunda, `adsbygoogle.js` yüklendikten sonra sayfa geçişlerinde
 *   Google tarafından otomatik ve politika uyumlu biçimde gösterilir.
 * - Manuel banner alanları: `NEXT_PUBLIC_ADSENSE_SLOT_TOP`, `_MID`, `_BOTTOM` tanımlandığında
 *   doğrudan responsive `<ins class="adsbygoogle">` olarak aktif olur.
 */

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "ca-pub-1650543626009624";

export const ADSENSE_SLOTS = {
  top: process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOP || "8838567367",
  mid: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MID || "2643859951",
  bottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM || "6080221282",
} as const;

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
    __quloAdSenseLoaded?: boolean;
  }
}

function ensureAdSenseScript(client: string): void {
  if (typeof window === "undefined" || !client) return;
  if (window.__quloAdSenseLoaded) return;
  if (document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
    window.__quloAdSenseLoaded = true;
    return;
  }
  window.__quloAdSenseLoaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  document.head.appendChild(script);
}

/** Sayfada AdSense Auto Ads (Vignette geçiş reklamları dahil) betiğini bir kez yükler. */
export function useAdSenseBootstrap(): void {
  useEffect(() => {
    if (!ADSENSE_CLIENT) return;
    ensureAdSenseScript(ADSENSE_CLIENT);
  }, []);
}

interface AdSenseBannerProps {
  placement: keyof typeof ADSENSE_SLOTS;
  label?: string;
  className?: string;
}

export function AdSenseBanner({
  placement,
  label = "Reklam",
  className = "",
}: AdSenseBannerProps) {
  const slotId = ADSENSE_SLOTS[placement];
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!ADSENSE_CLIENT || !slotId || pushedRef.current) return;
    ensureAdSenseScript(ADSENSE_CLIENT);
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ad blocker veya tekrar push durumunda sessiz geç
    }
  }, [slotId]);

  // Slot ID girilmemişse boş kutu gösterme (Auto Ads & Vignette yine arka planda aktif kalır)
  if (!slotId) {
    return null;
  }

  return (
    <aside
      aria-label={label}
      className={`mx-auto w-full max-w-3xl my-4 [&:has(ins[data-ad-status='unfilled'])]:hidden ${className}`}
    >
      <div className="rounded-2xl border border-[#E5BE6C]/15 bg-[#0B0714]/65 backdrop-blur-md px-3 py-2 text-center">
        <span className="block text-[9px] uppercase tracking-[0.22em] text-white/35 mb-1">
          {label}
        </span>

        <ins
          className="adsbygoogle block w-full overflow-hidden"
          style={{ display: "block" }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
