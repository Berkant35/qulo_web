"use client";

import React, { useMemo, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  INTENTION_PRESETS,
  SPREAD_POSITIONS,
  TAROT_MEDIA,
  buildSpreadSynthesis,
  drawFreshTableCards,
  rememberDrawnCards,
  type DrawnSpreadCard,
  type IntentionPreset,
  type KismetTarotCard,
  type TarotElement,
} from "@/lib/tarot/kismetDeck";
import { STORE_REDIRECT, storeLinks } from "@/lib/constants/links";
import { StoreButton } from "@/components/shared/StoreButton";
import { TarotCardFace } from "./TarotCardFace";
import { InteractiveCardOpener } from "./InteractiveCardOpener";
import { AdSenseBanner, useAdSenseBootstrap } from "./AdSenseUnit";
import { TarotLegalFooter } from "./TarotLegalFooter";
import { TAROT_SHARE_URL, TarotSharePanel } from "./TarotSharePanel";
import { notifyTarotActivity, notifyTarotVisitOnce } from "@/lib/tarot/tarotNotify";

const TAROT_STORES = storeLinks("web-kismettarot");

type Stage = "intro" | "ritual-pick" | "ritual-open" | "summary";

const TABLE_CARDS_PER_ROUND = 9;

const ELEMENT_META: Record<TarotElement, { bar: string; label: string }> = {
  Su: { bar: "from-sky-400 to-indigo-400", label: "Su · Romantizm" },
  Ateş: { bar: "from-amber-400 to-rose-400", label: "Ateş · Çekim" },
  Hava: { bar: "from-purple-400 to-fuchsia-400", label: "Hava · İletişim" },
  Toprak: { bar: "from-emerald-400 to-teal-300", label: "Toprak · Güven" },
};

export function KismetTarotClient() {
  useAdSenseBootstrap();

  const [stage, setStage] = useState<Stage>("intro");
  const [intention, setIntention] = useState<IntentionPreset>(INTENTION_PRESETS[0]);
  const [stepIndex, setStepIndex] = useState<number>(0); // 0..3 (Kart 1..4)
  const [roundTableCards, setRoundTableCards] = useState<KismetTarotCard[]>([]);
  const [drawnSpread, setDrawnSpread] = useState<DrawnSpreadCard[]>([]);
  const [activeCard, setActiveCard] = useState<KismetTarotCard | null>(null);
  const [summaryFocusIdx, setSummaryFocusIdx] = useState<number>(0);
  const [ambientMotion, setAmbientMotion] = useState<boolean>(true);
  const [pageLinkCopied, setPageLinkCopied] = useState<boolean>(false);
  const [roundNumber, setRoundNumber] = useState<number>(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const tur = Number(new URLSearchParams(window.location.search).get("tur") || "1");
    const safeRound = Number.isFinite(tur) && tur > 0 ? tur : 1;
    setRoundNumber(safeRound);
    notifyTarotVisitOnce(safeRound);
  }, []);

  const currentPosition = SPREAD_POSITIONS[Math.min(stepIndex, 3)];

  const prepareTableForStep = useCallback((alreadyPicked: readonly DrawnSpreadCard[]) => {
    const usedIds = new Set(alreadyPicked.map((s) => s.card.id));
    const usedImages = new Set(alreadyPicked.map((s) => s.card.imagePath));
    const fresh = drawFreshTableCards(TABLE_CARDS_PER_ROUND + 6).filter(
      (c) => !usedIds.has(c.id) && !usedImages.has(c.imagePath),
    );
    setRoundTableCards(fresh.slice(0, TABLE_CARDS_PER_ROUND));
  }, []);

  const startRitual = useCallback(() => {
    setDrawnSpread([]);
    setStepIndex(0);
    setActiveCard(null);
    setSummaryFocusIdx(0);
    prepareTableForStep([]);
    setStage("ritual-pick");
    notifyTarotActivity({ event: "start", intention: intention.label });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, [prepareTableForStep, intention.label]);

  const handleChooseFaceDownCard = (card: KismetTarotCard) => {
    setActiveCard(card);
    setStage("ritual-open");
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCardOpened = useCallback(() => {
    if (!activeCard) return;
    rememberDrawnCards([activeCard.id]);
    notifyTarotActivity({
      event: "card_open",
      step: currentPosition.order,
      cardName: activeCard.nameTr,
      positionTitle: currentPosition.title,
    });
  }, [activeCard, currentPosition.order, currentPosition.title]);

  const handleAdvanceAfterReveal = () => {
    if (!activeCard) return;
    const nextSpread: DrawnSpreadCard[] = [
      ...drawnSpread,
      { position: currentPosition, card: activeCard },
    ];
    setDrawnSpread(nextSpread);

    if (stepIndex < 3) {
      const nextStep = stepIndex + 1;
      setStepIndex(nextStep);
      setActiveCard(null);
      prepareTableForStep(nextSpread);
      setStage("ritual-pick");
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setSummaryFocusIdx(0);
      setStage("summary");
      const finalSynthesis = buildSpreadSynthesis(nextSpread, intention);
      notifyTarotActivity({
        event: "complete",
        intention: intention.label,
        summaryHeadline: finalSynthesis.headline,
        cards: nextSpread.map((item) => item.card.nameTr),
      });
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const synthesis = useMemo(() => {
    if (drawnSpread.length !== 4) return null;
    return buildSpreadSynthesis(drawnSpread, intention);
  }, [drawnSpread, intention]);

  const handleQuickSharePage = async () => {
    notifyTarotActivity({ event: "share", shareChannel: "Üst Bar" });
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({
          title: "4'lü Kısmetini Bul Tarotu | Qulo",
          text: "Qulo'da 4 kartlık Aşk & Kısmet Tarotu açılımını dene:",
          url: TAROT_SHARE_URL,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(TAROT_SHARE_URL);
        setPageLinkCopied(true);
        window.setTimeout(() => setPageLinkCopied(false), 2400);
      }
    } catch {
      // Kullanıcı paylaşımı kapattığında sessiz geç
    }
  };

  const focusedSummary = drawnSpread[summaryFocusIdx] ?? drawnSpread[0];

  const nextStepButtonLabel =
    stepIndex === 0
      ? "Sıradaki Kartı Seç (2/4)"
      : stepIndex === 1
        ? "Sıradaki Kartı Seç (3/4)"
        : stepIndex === 2
          ? "Sıradaki Kartı Seç (4/4)"
          : "Genel Yorumu Gör";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06030C] text-[#F9F3E6] pb-24">
      {/* LIVING CINEMATIC SANCTUARY BACKGROUND */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {ambientMotion ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={TAROT_MEDIA.tablePoster}
            className="h-full w-full object-cover opacity-[0.24] scale-105"
          >
            <source src={TAROT_MEDIA.tableVideo} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={TAROT_MEDIA.tablePoster}
            alt=""
            fill
            priority
            className="object-cover opacity-[0.22]"
          />
        )}

        {/* Ambient Purple Mystical Smoke Drift */}
        {ambientMotion && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-40"
          >
            <source src={TAROT_MEDIA.purpleSmokeVideo} type="video/mp4" />
          </video>
        )}

        {/* Deep Amethyst & Candlelight Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 55% at 50% 0%, rgba(156,39,176,0.32), transparent 65%), radial-gradient(ellipse 65% 45% at 50% 45%, rgba(229,190,108,0.08), transparent 72%), radial-gradient(circle at 50% 50%, rgba(6,3,12,0.22) 0%, rgba(6,3,12,0.9) 78%, rgba(4,2,9,0.98) 100%)",
          }}
        />
      </div>

      {/* COMPACT MOBILE-FRIENDLY TOP BAR */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-3.5 py-4 sm:px-6">
        <Link
          href="/tr/"
          className="inline-flex items-center gap-2 rounded-full border border-[#E5BE6C]/35 bg-[#0D0718]/80 backdrop-blur-md px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#FCE6AF] hover:border-[#F5D07E]"
        >
          <Image
            src="/brand/qulo-logo-128.png"
            alt="Qulo"
            width={20}
            height={20}
            className="rounded-md"
          />
          <span>Qulo</span>
          <span className="text-[#E5BE6C]/70 font-normal">· Kısmet Tarotu</span>
        </Link>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setAmbientMotion((v) => !v)}
            className="rounded-lg border border-white/15 bg-[#0D0718]/85 backdrop-blur-md px-3 py-1.5 text-[11px] font-medium text-white/75 hover:border-white/30 hover:text-white transition-colors"
          >
            {ambientMotion ? "Efekt: Açık" : "Efekt: Kapalı"}
          </button>
          <button
            type="button"
            onClick={handleQuickSharePage}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5BE6C]/40 bg-[#150D24]/90 backdrop-blur-md px-3 py-1.5 text-[11px] sm:text-xs font-medium text-[#F5E0AE] hover:border-[#E5BE6C]/70 transition-colors"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5 shrink-0"
              aria-hidden="true"
            >
              <circle cx="15" cy="4.5" r="2.2" />
              <circle cx="5" cy="10" r="2.2" />
              <circle cx="15" cy="15.5" r="2.2" />
              <path d="m7 9 6-3.4" />
              <path d="m7 11 6 3.4" />
            </svg>
            <span>{pageLinkCopied ? "Kopyalandı" : "Paylaş"}</span>
          </button>
        </div>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-3.5 sm:px-6">
        {/* STAGE 0: INTRO SANCTUARY WITH MEDIUM WOMAN VIDEO */}
        {stage === "intro" && (
          <section className="mx-auto max-w-3xl text-center pt-1">
            {/* Medium Woman Mystical Arched Portrait */}
            <div className="relative mx-auto mb-5 w-44 sm:w-52">
              <div
                className="pointer-events-none absolute -inset-3 rounded-[999px] blur-2xl opacity-55"
                style={{
                  background:
                    "radial-gradient(circle, rgba(187,134,252,0.55) 0%, rgba(229,190,108,0.28) 55%, transparent 75%)",
                }}
                aria-hidden="true"
              />
              <div
                className="relative w-full overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-[#E5BE6C]/70 bg-[#0B0615] shadow-[0_22px_55px_rgba(0,0,0,0.88)]"
                style={{ aspectRatio: "3 / 4" }}
              >
                {ambientMotion ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={TAROT_MEDIA.mediumPoster}
                    className="h-full w-full object-cover object-top"
                  >
                    <source src={TAROT_MEDIA.mediumVideo} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={TAROT_MEDIA.mediumPoster}
                    alt="Qulo Kısmet Tarotu Medyum Rehber"
                    fill
                    priority
                    sizes="220px"
                    className="object-cover object-top"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#080410] via-[#080410]/65 to-transparent" />
                <span className="absolute bottom-2.5 inset-x-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FCE6AF]">
                  ✦ Kısmet Sunak Rehberi ✦
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-qulo-purple/45 bg-qulo-purple/15 backdrop-blur-md px-3.5 py-1 text-[11px] font-semibold tracking-wider text-qulo-purple-light mb-3">
              <span>✦</span>
              <span>QULO AŞK &amp; KISMET TAROTU</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] bg-gradient-to-b from-[#FFF8E7] via-[#F5D07E] to-[#C6933E] bg-clip-text text-transparent">
              4&apos;lü Kısmetini Bul Tarotu
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#EAE0D0]/82 leading-relaxed">
              &ldquo;Gözlerini kapat, niyetini tut… Her kartı kendi elinle aç; 4 kart tamamlandığında genel kısmet yorumun ortaya çıkacak.&rdquo;
            </p>

            {/* Intention Cards */}
            <div className="mt-6 rounded-3xl border border-[#E5BE6C]/35 bg-[#0E071B]/86 backdrop-blur-xl p-4 sm:p-6 shadow-[0_24px_65px_rgba(0,0,0,0.8)]">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5BE6C] mb-3">
                ✦ Niyetini Seç ve Açılıma Başla ✦
              </p>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {INTENTION_PRESETS.map((preset) => {
                  const active = intention.id === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setIntention(preset)}
                      className={`rounded-2xl border p-3.5 text-left transition-all ${
                        active
                          ? "border-[#F5D07E] bg-gradient-to-b from-[#E5BE6C]/20 to-[#9C27B0]/20 shadow-[0_0_24px_rgba(187,134,252,0.22)]"
                          : "border-white/12 bg-black/35 hover:border-[#E5BE6C]/45"
                      }`}
                    >
                      <span className="block font-serif text-sm font-bold text-[#FCE6AF]">
                        {preset.label}
                      </span>
                      <span className="block text-xs text-white/65 mt-1 leading-snug">
                        {preset.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={startRitual}
                className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#F5DFAD]/75 bg-gradient-to-b from-[#F1D592] to-[#CCA04A] px-8 py-3.5 text-sm sm:text-base font-semibold tracking-[0.01em] text-[#170F05] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_8px_22px_rgba(0,0,0,0.45)] transition-all hover:brightness-105 active:scale-[0.99]"
              >
                <span>Açılıma Başla</span>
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
              </button>

              <p className="mt-3 text-[11px] text-white/45">
                4 aşamalı ritüel: Kalbin → Kısmetin → İşaret → Müjden → Genel Sonuç
              </p>
            </div>

            <AdSenseBanner placement="top" />
          </section>
        )}

        {/* STAGE 1 & 2: CARD-BY-CARD RITUAL (1/4 -> 2/4 -> 3/4 -> 4/4) */}
        {(stage === "ritual-pick" || stage === "ritual-open") && (
          <section className="space-y-5 pt-1">
            {/* Compact 4-Card Progress Strip (shows already opened cards!) */}
            <div className="mx-auto max-w-2xl grid grid-cols-4 gap-2">
              {SPREAD_POSITIONS.map((pos, idx) => {
                const done = drawnSpread[idx];
                const isCurrent = idx === stepIndex;
                return (
                  <div
                    key={pos.id}
                    className={`rounded-2xl border px-1 py-2 sm:p-2 text-center backdrop-blur-md transition-all ${
                      done
                        ? "border-qulo-green/60 bg-qulo-green/10"
                        : isCurrent
                          ? "border-[#F5D07E] bg-[#E5BE6C]/15 shadow-[0_0_20px_rgba(229,190,108,0.2)]"
                          : "border-white/10 bg-[#0D0718]/65 opacity-60"
                    }`}
                  >
                    <span className="block whitespace-nowrap text-[9px] sm:text-[10px] font-bold uppercase tracking-wide text-[#F5D07E]">
                      {pos.shortTitle}
                    </span>
                    <span className="block text-[10px] text-white/80 truncate mt-0.5">
                      {done ? done.card.nameTr : isCurrent ? "Sırada" : "Kapalı"}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Medium Woman Guided Header */}
            <div className="mx-auto max-w-2xl flex items-center gap-3.5 rounded-2xl border border-[#E5BE6C]/30 bg-[#0E071B]/82 backdrop-blur-md p-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#E5BE6C]/70">
                {ambientMotion ? (
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster={TAROT_MEDIA.mediumPoster}
                    className="h-full w-full object-cover object-top"
                  >
                    <source src={TAROT_MEDIA.mediumVideo} type="video/mp4" />
                  </video>
                ) : (
                  <Image
                    src={TAROT_MEDIA.mediumPoster}
                    alt="Medyum rehber"
                    fill
                    sizes="64px"
                    className="object-cover object-top"
                  />
                )}
              </div>
              <div className="min-w-0 text-left">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-qulo-purple-light">
                  Adım {currentPosition.order} / 4 · {currentPosition.title}
                </p>
                <p className="text-xs sm:text-sm text-[#F7F0E3]/90 leading-snug mt-0.5">
                  &ldquo;{currentPosition.mediumPrompt}&rdquo;
                </p>
              </div>
            </div>

            {/* SUB-STAGE A: USER PICKS 1 CLOSED CARD FROM 9-CARD FAN */}
            {stage === "ritual-pick" && (
              <div className="mx-auto max-w-3xl">
                <p className="text-center text-xs sm:text-sm text-[#FCE6AF] font-semibold mb-3.5">
                  ✦ Seni kendine çeken 1 kapalı karta dokun ✦
                </p>

                <div
                  className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl mx-auto"
                  role="group"
                  aria-label={`${currentPosition.order}. kart için kapalı deste`}
                >
                  {roundTableCards.map((card, idx) => (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => handleChooseFaceDownCard(card)}
                      aria-label={`${idx + 1}. kapalı kartı seç`}
                      style={{ aspectRatio: "9 / 16" }}
                      className="group relative w-full rounded-2xl overflow-hidden border border-[#E5BE6C]/50 bg-[#090512] shadow-[0_14px_34px_rgba(0,0,0,0.82)] transition-all duration-300 hover:-translate-y-2 hover:border-[#FCE6AF] hover:shadow-[0_0_28px_rgba(187,134,252,0.45)] active:scale-95"
                    >
                      <Image
                        src={TAROT_MEDIA.coverImage}
                        alt="Kapalı Qulo Kısmet Tarotu kartı"
                        fill
                        sizes="(max-width: 640px) 30vw, 180px"
                        className="object-cover"
                      />
                      <span className="absolute bottom-2 inset-x-2 rounded-full bg-[#090512]/85 border border-qulo-purple/50 py-0.5 text-[10px] font-bold text-[#FCE6AF] opacity-85 group-hover:opacity-100">
                        Seç ✦
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-5 text-center">
                  <button
                    type="button"
                    onClick={() => prepareTableForStep(drawnSpread)}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-white/80 hover:border-white/30 hover:bg-white/[0.09] hover:text-white transition-colors"
                  >
                    Desteyi Karıştır
                  </button>
                </div>

                <AdSenseBanner placement="mid" />
              </div>
            )}

            {/* SUB-STAGE B: USER MANUALLY OPENS CHOSEN CARD + PURPLE SMOKE + REVEAL */}
            {stage === "ritual-open" && activeCard && (
              <>
                <InteractiveCardOpener
                  card={activeCard}
                  position={currentPosition}
                  ambientMotion={ambientMotion}
                  onOpened={handleCardOpened}
                  onNext={handleAdvanceAfterReveal}
                  nextLabel={nextStepButtonLabel}
                />
                <AdSenseBanner placement="mid" />
              </>
            )}
          </section>
        )}

        {/* STAGE 3: GENERAL 4-CARD SUMMARY SANCTUARY */}
        {stage === "summary" && drawnSpread.length === 4 && synthesis && (
          <section className="space-y-7 pt-1">
            <div className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center gap-2 rounded-full border border-qulo-green/45 bg-[#0A1813]/85 backdrop-blur-md px-4 py-1 text-xs font-semibold text-qulo-green mb-2.5">
                <span>✦</span>
                <span>{synthesis.destinyLevel}</span>
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl font-bold bg-gradient-to-b from-[#FFF8E7] via-[#F5D07E] to-[#C6933E] bg-clip-text text-transparent">
                {synthesis.headline}
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-white/70">
                Niyetin: <strong className="text-[#FCE6AF]">{intention.label}</strong> · Tüm 4 kartın birleşen kısmet özeti aşağıda.
              </p>
            </div>

            {/* 4 Uniformly Aligned Revealed Cards */}
            <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
              {drawnSpread.map((item, idx) => (
                <TarotCardFace
                  key={item.card.id}
                  card={item.card}
                  positionLabel={item.position.shortTitle}
                  revealed={true}
                  selected={summaryFocusIdx === idx}
                  onClick={() => setSummaryFocusIdx(idx)}
                />
              ))}
            </div>

            {/* Focused Card Detail */}
            {focusedSummary && (
              <div className="rounded-3xl border border-[#E5BE6C]/45 bg-[#0E071B]/90 backdrop-blur-xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5BE6C]/20 pb-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-qulo-purple-light">
                      {focusedSummary.position.order}. Kart · {focusedSummary.position.title}
                    </span>
                    <h2 className="mt-0.5 font-serif text-xl sm:text-2xl font-bold text-[#FCE6AF]">
                      {focusedSummary.card.numeral} — {focusedSummary.card.nameTr}
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#E5BE6C]/35 bg-[#E5BE6C]/10 px-3 py-1 text-xs font-semibold text-[#F5D07E]">
                    {focusedSummary.card.arcana} · {focusedSummary.card.element}
                  </span>
                </div>
                <p className="mt-3.5 text-sm sm:text-base text-white/90 leading-relaxed">
                  {focusedSummary.card.positions[focusedSummary.position.id]}
                </p>
                <div className="mt-4 rounded-2xl border border-qulo-green/30 bg-qulo-green/[0.07] px-4 py-2.5 text-xs sm:text-sm text-white/90">
                  <strong className="text-qulo-green">Kısmet İpucu:</strong>{" "}
                  {focusedSummary.card.kismetTip}
                </div>
              </div>
            )}

            {/* Complete 4-Card Synthesis & Element Balance */}
            <div className="rounded-3xl border border-qulo-purple/40 bg-[#100820]/90 backdrop-blur-xl p-5 sm:p-7">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5BE6C]">
                    4&apos;lü Genel Kısmet Sentezin
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FCE6AF]">
                    {synthesis.headline}
                  </h2>
                  <p className="text-sm text-white/88 leading-relaxed">{synthesis.summary}</p>
                  <p className="text-xs sm:text-sm text-qulo-green">
                    ✦ {synthesis.dominantElementNote}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5BE6C]/25 bg-black/40 p-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F5D07E]">
                    Element Dengesi
                  </p>
                  {(["Su", "Ateş", "Hava", "Toprak"] as TarotElement[]).map((el) => {
                    const count = synthesis.elementCounts[el];
                    return (
                      <div key={el} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-white/85">{ELEMENT_META[el].label}</span>
                          <span className="font-mono text-[#F5D07E]">{count}/4</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${ELEMENT_META[el].bar}`}
                            style={{ width: `${(count / 4) * 100}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rich Share Panel: Story PNG + WhatsApp / X / Telegram / Copy + New Round */}
              <TarotSharePanel
                spread={drawnSpread}
                intention={intention}
                synthesis={synthesis}
                roundNumber={roundNumber}
              />
            </div>

            <AdSenseBanner placement="bottom" />

            {/* Qulo Question-Gate Bridge & App Redirect */}
            <div className="rounded-3xl border border-[#E5BE6C]/35 bg-[#0D0719]/90 backdrop-blur-xl p-5 sm:p-7 space-y-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-qulo-purple-light">
                    Bu Açılımdan Senin İçin Qulo Kriter Sorusu
                  </p>
                  <p className="mt-2 font-serif text-lg sm:text-xl font-bold text-[#FCE6AF]">
                    &ldquo;{synthesis.featuredQuestion}&rdquo;
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/75">
                    Qulo&apos;da eşleşme sana verilmez, kazanılır: kendi kriter sorularını yaz, cevapların uyuştuğu kişiyle tanış.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 shrink-0">
                  <a
                    href={`/tr/kismettarot/uygulama/?soru=${encodeURIComponent(synthesis.featuredQuestion)}`}
                    onClick={() => notifyTarotActivity({ event: "app_click", source: "Özet -> Uygulama Sayfası" })}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C69AFF]/40 bg-gradient-to-b from-[#9855E8] to-[#722BC4] px-5 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_22px_rgba(114,43,196,0.35)] transition-all hover:brightness-110 active:scale-[0.99]"
                  >
                    <span>Qulo Uygulamasına Geç</span>
                  </a>
                  <a
                    href={STORE_REDIRECT("web-kismettarot")}
                    onClick={() => notifyTarotActivity({ event: "app_click", source: "Özet -> Direkt Mağaza" })}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#E5BE6C]/35 bg-[#150D24] px-5 py-3 text-sm font-medium text-[#F5E0AE] transition-colors hover:border-[#E5BE6C]/65 hover:bg-[#1E1333]"
                  >
                    Ücretsiz İndir
                  </a>
                  <Link
                    href="/tr/q/"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.09]"
                  >
                    Soru Kartı Oluştur
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
                <StoreButton platform="ios" href={TAROT_STORES.ios} />
                <StoreButton platform="android" href={TAROT_STORES.android} />
              </div>
            </div>
          </section>
        )}

        {/* Always-Visible Qulo App Redirect Banner (on intro & ritual steps) */}
        {stage !== "summary" && (
          <section
            aria-label="Qulo Mobil Uygulaması Yönlendirme"
            className="mt-10 rounded-3xl border border-qulo-purple/40 bg-gradient-to-br from-[#160A2B]/90 via-[#0E071B]/92 to-[#0A0514]/95 backdrop-blur-xl p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5 max-w-xl">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-[#E5BE6C]/45 bg-[#120722] p-1.5">
                  <Image
                    src="/brand/qulo-logo-128.png"
                    alt="Qulo Uygulaması"
                    width={40}
                    height={40}
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-qulo-green">
                    ✦ Qulo Mobil Uygulaması · iOS &amp; Android
                  </p>
                  <h2 className="mt-0.5 font-serif text-base sm:text-lg font-bold text-[#FCE6AF]">
                    Kısmetini Gerçek Hayatta Sorularla Tanı
                  </h2>
                  <p className="mt-1 text-xs text-white/70 leading-relaxed">
                    Kendi kriter sorularını yaz, yüzeysel kaydırma yerine ortak cevaplarla uyumlu
                    kişilerle eşleş.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  href="/tr/kismettarot/uygulama/"
                  onClick={() => notifyTarotActivity({ event: "app_click", source: "Alt Kart -> Uygulama Sayfası" })}
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#C69AFF]/40 bg-gradient-to-b from-[#9855E8] to-[#722BC4] px-5 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_rgba(114,43,196,0.35)] transition-all hover:brightness-110 active:scale-[0.99]"
                >
                  <span>Qulo&apos;ya Geç</span>
                </Link>
                <a
                  href={STORE_REDIRECT("web-kismettarot")}
                  onClick={() => notifyTarotActivity({ event: "app_click", source: "Alt Kart -> Direkt Mağaza" })}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#E5BE6C]/35 bg-[#150D24] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#F5E0AE] transition-colors hover:border-[#E5BE6C]/65 hover:bg-[#1E1333]"
                >
                  Mağazada Aç
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Turkish Legal & Compliance Footer (18+, Eğlence, KVKK, AdSense) */}
        <TarotLegalFooter />
      </div>
    </div>
  );
}
