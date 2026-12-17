"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  TAROT_MEDIA,
  type KismetTarotCard,
  type SpreadPosition,
} from "@/lib/tarot/kismetDeck";
import { TarotCardFace } from "./TarotCardFace";
import { TAROT_SHARE_URL, buildSingleCardShareText } from "./TarotSharePanel";
import { notifyTarotActivity } from "@/lib/tarot/tarotNotify";

interface InteractiveCardOpenerProps {
  card: KismetTarotCard;
  position: SpreadPosition;
  ambientMotion: boolean;
  onOpened: () => void;
  onNext: () => void;
  nextLabel: string;
}

/**
 * Kullanıcının kartı bizzat kendi eliyle açabildiği etkileşimli sahne:
 * 1) Kart üzerinde parmakla/fareyle sağa-sola sürükleyerek canlı 3D çevirme (0° -> 180°)
 * 2) Alttaki sürgü çubuğuyla tek parmak açma
 * 3) Basılı tutup enerji yükleme veya tek dokunuşla açma
 *
 * Kart tam açıldığı anda morumsu mistik duman efekti (`duman-mor.mp4`) patlar ve kartın
 * adı + o pozisyona özel yorumu doğrudan gösterilir.
 */
function ArrowRightIcon() {
  return (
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
  );
}

export function InteractiveCardOpener({
  card,
  position,
  ambientMotion,
  onOpened,
  onNext,
  nextLabel,
}: InteractiveCardOpenerProps) {
  // 0 = tamamen kapalı, 1 = tamamen açık
  const [progress, setProgress] = useState(0);
  const [isOpened, setIsOpened] = useState(false);
  const [smokeBurst, setSmokeBurst] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [cardShared, setCardShared] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const dragging = useRef(false);
  const holdRafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);
  const smokeVideoRef = useRef<HTMLVideoElement | null>(null);

  // Reset state whenever card changes
  useEffect(() => {
    setProgress(0);
    setIsOpened(false);
    setSmokeBurst(false);
    setIsHolding(false);
    setCardShared(false);
    dragStartX.current = null;
    dragging.current = false;
  }, [card.id, position.id]);

  const triggerOpen = useCallback(() => {
    if (isOpened) return;
    setIsOpened(true);
    setProgress(1);
    setIsHolding(false);
    setSmokeBurst(true);

    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate([18, 24, 30]);
    }

    if (smokeVideoRef.current) {
      smokeVideoRef.current.currentTime = 0;
      smokeVideoRef.current.play().catch(() => {});
    }

    onOpened();
    window.setTimeout(() => setSmokeBurst(false), 1650);
  }, [isOpened, onOpened]);

  // Hold-to-charge animation loop
  useEffect(() => {
    if (!isHolding || isOpened) return;
    holdStartRef.current = performance.now();
    const duration = 560;

    const tick = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const ratio = Math.min(1, elapsed / duration);
      setProgress(ratio);
      if (ratio >= 1) {
        triggerOpen();
        return;
      }
      holdRafRef.current = requestAnimationFrame(tick);
    };

    holdRafRef.current = requestAnimationFrame(tick);
    return () => {
      if (holdRafRef.current !== null) cancelAnimationFrame(holdRafRef.current);
    };
  }, [isHolding, isOpened, triggerOpen]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOpened) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartX.current = e.clientX;
    dragging.current = false;
    setIsHolding(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isOpened || dragStartX.current === null) return;
    const dx = Math.abs(e.clientX - dragStartX.current);
    if (dx > 12) {
      dragging.current = true;
      setIsHolding(false);
      const ratio = Math.min(1, dx / 150);
      setProgress(ratio);
      if (ratio >= 0.72) {
        dragStartX.current = null;
        triggerOpen();
      }
    }
  };

  const handlePointerUp = () => {
    if (isOpened) return;
    setIsHolding(false);
    dragStartX.current = null;
    if (progress >= 0.5) {
      triggerOpen();
    } else if (!dragging.current) {
      // Kısa dokunuşta da kullanıcıyı takılmadan açmaya geçir
      triggerOpen();
    } else {
      setProgress(0);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isOpened) return;
    const val = Number(e.target.value) / 100;
    setProgress(val);
    if (val >= 0.85) {
      triggerOpen();
    }
  };

  const rotationDeg = Math.round(progress * 180);

  return (
    <div className="mx-auto w-full max-w-2xl">
      {/* STAGE CARD CONTAINER */}
      <div className="relative rounded-3xl border border-[#E5BE6C]/35 bg-[#0D0719]/88 backdrop-blur-xl p-4 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden">
        {/* PURPLE MYSTICAL SMOKE BURST OVERLAY (plays on open!) */}
        {ambientMotion && (
          <div
            className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-700 ${
              smokeBurst
                ? "opacity-95"
                : progress > 0.12 && !isOpened
                  ? "opacity-60"
                  : "opacity-0"
            }`}
            aria-hidden="true"
          >
            <video
              ref={smokeVideoRef}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover mix-blend-screen scale-110"
            >
              <source src={TAROT_MEDIA.purpleSmokeVideo} type="video/mp4" />
            </video>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(187,134,252,0.42) 0%, rgba(156,39,176,0.2) 42%, transparent 72%)",
              }}
            />
          </div>
        )}

        {/* Header: Position & Status */}
        <div className="relative z-10 text-center mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-qulo-purple/45 bg-qulo-purple/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-qulo-purple-light">
            <span>✦</span>
            <span>
              {position.order}. Kart · {position.title}
            </span>
          </span>
          {!isOpened ? (
            <p className="mt-2 text-xs sm:text-sm text-white/75">
              Kartı <strong className="text-[#FCE6AF]">kaydırarak</strong>,{" "}
              <strong className="text-[#FCE6AF]">basılı tutarak</strong> veya{" "}
              <strong className="text-[#FCE6AF]">dokunarak</strong> aç
            </p>
          ) : (
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#FCE6AF]">
              {card.numeral} — {card.nameTr}
            </h2>
          )}
        </div>

        {/* CENTER INTERACTIVE 3D CARD */}
        <div className="relative z-20 flex flex-col items-center">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (!isOpened && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                triggerOpen();
              }
            }}
            aria-label={
              isOpened
                ? `Açılan kart: ${card.nameTr}`
                : `${position.title} kartını açmak için sürükle, basılı tut veya dokun`
            }
            className={`relative w-52 sm:w-60 select-none touch-none ${
              isOpened ? "cursor-default" : "cursor-grab active:cursor-grabbing"
            }`}
            style={{ perspective: "1250px" }}
          >
            {/* Dynamic Purple Charge Halo */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl blur-2xl transition-opacity duration-300"
              style={{
                background:
                  "radial-gradient(circle, rgba(187,134,252,0.55) 0%, rgba(229,190,108,0.28) 55%, transparent 75%)",
                opacity: isOpened ? 0.55 : 0.2 + progress * 0.75,
              }}
              aria-hidden="true"
            />

            {isOpened ? (
              <TarotCardFace
                card={card}
                positionLabel={position.shortTitle}
                revealed={true}
                selected={true}
              />
            ) : (
              <div
                className="relative w-full transition-transform duration-100 ease-out"
                style={{
                  aspectRatio: "9 / 16",
                  transformStyle: "preserve-3d",
                  transform: `rotateY(${rotationDeg}deg) scale(${1 + progress * 0.04})`,
                }}
              >
                {/* BACK */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-[#F5D07E]/75 bg-[#090512] shadow-[0_22px_55px_rgba(0,0,0,0.88)]"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <Image
                    src={TAROT_MEDIA.coverImage}
                    alt="Qulo Kısmet Tarotu kapağı"
                    fill
                    priority
                    sizes="260px"
                    className="object-cover"
                  />
                  {/* Interactive charge ring hint */}
                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#090512]/88 backdrop-blur-md border border-qulo-purple/55 px-3 py-2 text-center">
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-[#FCE6AF]">
                      {progress > 0.08
                        ? `Açılıyor… %${Math.round(progress * 100)}`
                        : "Sürükle · Basılı Tut · Dokun"}
                    </span>
                    <div className="mt-1.5 h-1 w-full rounded-full bg-white/15 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#9C27B0] via-[#BB86FC] to-[#F5D07E]"
                        style={{ width: `${Math.max(8, progress * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* LIVE MID-FLIP FRONT PREVIEW */}
                <div
                  className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-[#F5D07E] bg-[#090512]"
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <Image
                    src={card.imagePath}
                    alt={card.nameTr}
                    fill
                    sizes="260px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            )}
          </div>

          {/* TACTILE MOBILE SLIDER + BUTTON BEFORE OPEN */}
          {!isOpened && (
            <div className="mt-5 w-full max-w-xs space-y-3">
              <label className="block">
                <span className="sr-only">Kartı açmak için kaydır</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(progress * 100)}
                  onChange={handleSliderChange}
                  className="w-full accent-[#E5BE6C] h-1.5 rounded-full bg-white/15 cursor-pointer"
                />
                <span className="mt-1.5 flex justify-between text-[10px] uppercase tracking-wider text-white/50">
                  <span>Kapalı</span>
                  <span className="text-[#E5BE6C] font-medium">Kaydırarak çevir</span>
                  <span>Açık</span>
                </span>
              </label>

              <button
                type="button"
                onClick={triggerOpen}
                className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#F5DFAD]/75 bg-gradient-to-b from-[#F1D592] to-[#CCA04A] px-6 py-3.5 text-sm font-semibold tracking-[0.01em] text-[#170F05] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_8px_22px_rgba(0,0,0,0.45)] transition-all hover:brightness-105 active:scale-[0.99]"
              >
                <span>Kartı Aç</span>
              </button>
            </div>
          )}
        </div>

        {/* REVEALED CARD READING & MOBILE THUMB NEXT CTA */}
        {isOpened && (
          <div className="relative z-20 mt-6 space-y-4 border-t border-[#E5BE6C]/25 pt-5">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#E5BE6C]/45 bg-[#E5BE6C]/12 px-3 py-1 text-xs font-semibold text-[#F5D07E]">
                {card.arcana}
              </span>
              <span className="rounded-full border border-qulo-purple/40 bg-qulo-purple/15 px-3 py-1 text-xs font-semibold text-qulo-purple-light">
                {card.element} · {card.astrology}
              </span>
            </div>

            <p className="text-center text-sm sm:text-base text-[#F7F1E5]/95 leading-relaxed">
              {card.positions[position.id]}
            </p>

            <div className="flex flex-wrap justify-center gap-2">
              {card.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-lg border border-white/15 bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-[#FCE6AF]"
                >
                  ✦ {kw}
                </span>
              ))}
            </div>

            <div className="rounded-2xl border border-qulo-green/35 bg-qulo-green/[0.08] px-4 py-3 text-xs sm:text-sm text-white/90 text-center">
              <strong className="text-qulo-green">Kısmet İpucu:</strong> {card.kismetTip}
            </div>

            {/* Clean single-line next step CTA + Single Card Share */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onNext}
                className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#F5DFAD]/75 bg-gradient-to-b from-[#F1D592] to-[#CCA04A] px-6 py-3.5 text-sm sm:text-base font-semibold tracking-[0.01em] text-[#170F05] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_8px_22px_rgba(0,0,0,0.45)] transition-all hover:brightness-105 active:scale-[0.99]"
              >
                <span>{nextLabel}</span>
                <ArrowRightIcon />
              </button>

              <button
                type="button"
                onClick={async () => {
                  notifyTarotActivity({
                    event: "share",
                    shareChannel: "Tek Kart",
                    cardName: card.nameTr,
                  });
                  const text = buildSingleCardShareText(card, position);
                  try {
                    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
                      await navigator.share({
                        title: `${card.nameTr} | Qulo Kısmet Tarotu`,
                        text,
                        url: TAROT_SHARE_URL,
                      });
                      return;
                    }
                    if (typeof navigator !== "undefined" && navigator.clipboard) {
                      await navigator.clipboard.writeText(text);
                      setCardShared(true);
                      window.setTimeout(() => setCardShared(false), 2400);
                    }
                  } catch {
                    // ignore
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#E5BE6C]/30 bg-[#150D24] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F5E0AE] transition-colors hover:border-[#E5BE6C]/60 hover:bg-[#1E1333]"
              >
                <span>{cardShared ? "Kart Yorumu Kopyalandı" : "Bu Kartı Paylaş"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
