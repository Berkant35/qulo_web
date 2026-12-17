"use client";

import React from "react";
import Image from "next/image";
import { TAROT_MEDIA, type KismetTarotCard } from "@/lib/tarot/kismetDeck";

interface TarotCardFaceProps {
  card: KismetTarotCard;
  positionLabel?: string;
  revealed?: boolean;
  selected?: boolean;
  compact?: boolean;
  onClick?: () => void;
}

/**
 * Tek tip altın-kadife isim plakalı Qulo Tarot kartı.
 * Tüm 600 kartta (kısa ya da uzun isim, eski ya da yeni gravür) çerçeve taşması olmadan
 * birebir aynı hizada görünür.
 */
export function TarotCardFace({
  card,
  positionLabel,
  revealed = true,
  selected = false,
  compact = false,
  onClick,
}: TarotCardFaceProps) {
  const Wrapper = onClick ? "button" : "div";

  return (
    <Wrapper
      {...(onClick
        ? {
            type: "button" as const,
            onClick,
            "aria-pressed": selected,
            "aria-label": `${positionLabel ? `${positionLabel}: ` : ""}${card.nameTr}`,
          }
        : {})}
      className={`group relative block w-full text-left focus:outline-none ${onClick ? "cursor-pointer" : ""}`}
      style={{ perspective: "1200px" }}
    >
      <div
        className={`relative w-full transition-transform duration-700 ease-out ${
          selected ? "scale-[1.02]" : onClick ? "hover:-translate-y-1" : ""
        }`}
        style={{
          aspectRatio: "9 / 16",
          transformStyle: "preserve-3d",
          transform: revealed ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* BACK FACE — Custom Flow Qulo Gold-Foil Velvet Cover */}
        <div
          className="absolute inset-0 rounded-2xl overflow-hidden border border-[#E5BE6C]/50 bg-[#090611] shadow-[0_18px_42px_rgba(0,0,0,0.8)]"
          style={{ backfaceVisibility: "hidden" }}
        >
          <Image
            src={TAROT_MEDIA.coverImage}
            alt="Qulo Kısmet Tarotu kapalı kart kapağı"
            fill
            sizes="(max-width: 768px) 46vw, 24vw"
            className="object-cover"
          />
          {positionLabel && (
            <div className="absolute inset-x-2.5 bottom-3 rounded-xl bg-[#0B0714]/88 backdrop-blur-sm border border-[#E5BE6C]/40 px-2 py-1.5 text-center">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5D07E]">
                {positionLabel}
              </span>
            </div>
          )}
        </div>

        {/* FRONT FACE — Real Flow Gold-Engraving Artwork + Uniform Nameplate */}
        <div
          className={`absolute inset-0 rounded-2xl overflow-hidden bg-[#090512] border transition-all duration-300 ${
            selected
              ? "border-[#F5D07E] shadow-[0_0_36px_rgba(187,134,252,0.38),0_0_22px_rgba(245,208,126,0.28)]"
              : "border-[#E5BE6C]/50 shadow-[0_18px_42px_rgba(0,0,0,0.82)] group-hover:border-[#F5D07E]"
          }`}
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Artwork shifted slightly up so illustration stays crystal-clear above uniform nameplate */}
          <Image
            src={card.imagePath}
            alt={`${card.nameTr} Aşk Tarotu kartı`}
            fill
            sizes="(max-width: 768px) 48vw, 24vw"
            className="object-cover object-top"
          />

          {/* Top delicate ribbon */}
          {positionLabel && (
            <div className="pointer-events-none absolute top-2 inset-x-2 flex items-center justify-between gap-1">
              <span className="rounded-full bg-[#090512]/85 backdrop-blur-sm border border-[#E5BE6C]/45 px-2 py-0.5 text-[9.5px] sm:text-[10px] font-bold tracking-wider text-[#F5D07E]">
                {positionLabel}
              </span>
              {!compact && (
                <span className="rounded-full bg-[#090512]/85 backdrop-blur-sm border border-qulo-purple/45 px-2 py-0.5 text-[9.5px] font-semibold text-qulo-purple-light">
                  {card.element}
                </span>
              )}
            </div>
          )}

          {/* UNIFORM LUXURY OBSIDIAN-GOLD NAMEPLATE (fixes all plaque size/overflow mismatches!) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[23%] bg-gradient-to-t from-[#07040E] via-[#090512]/95 to-transparent flex items-end p-2 sm:p-2.5">
            <div className="w-full rounded-xl border border-[#E5BE6C]/55 bg-[#0A0614]/96 px-2 py-1.5 sm:py-2 text-center shadow-[inset_0_0_0_1px_rgba(187,134,252,0.16)]">
              <span className="block text-[8.5px] sm:text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#E5BE6C]/85 leading-none">
                {card.numeral}
              </span>
              <h3
                className={`mt-1 font-serif font-bold uppercase tracking-[0.04em] text-[#FCE6AF] leading-tight line-clamp-2 ${
                  compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-[13px]"
                }`}
              >
                {card.nameTr}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </Wrapper>
  );
}
