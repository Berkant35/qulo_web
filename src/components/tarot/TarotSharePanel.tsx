"use client";

import React, { useState } from "react";
import type {
  DrawnSpreadCard,
  IntentionPreset,
  KismetTarotCard,
  SpreadPosition,
  SpreadSynthesis,
} from "@/lib/tarot/kismetDeck";
import { notifyTarotActivity } from "@/lib/tarot/tarotNotify";

export const TAROT_SHARE_URL = "https://quloapp.com/tr/kismettarot/";

export function buildSpreadShareText(
  spread: readonly DrawnSpreadCard[],
  intention: IntentionPreset,
  synthesis: SpreadSynthesis,
): string {
  return [
    `4'lü Kısmetini Bul — Qulo Aşk Tarotu (${intention.label})`,
    ...spread.map(({ position, card }) => `${position.order}. ${position.title}: ${card.nameTr}`),
    "",
    synthesis.headline,
    synthesis.summary,
    "",
    `Sen de kendi 4 kartını aç: ${TAROT_SHARE_URL}`,
  ].join("\n");
}

export function buildSingleCardShareText(
  card: KismetTarotCard,
  position: SpreadPosition,
): string {
  return [
    `Qulo Kısmet Tarotu — ${position.order}. Kart (${position.title})`,
    `Çıkan Kart: ${card.numeral} — ${card.nameTr}`,
    card.positions[position.id],
    "",
    `Sen de kendi kısmet kartlarını aç: ${TAROT_SHARE_URL}`,
  ].join("\n");
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number,
): number {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);

  lines.forEach((line, i) => {
    ctx.fillText(line, centerX, startY + i * lineHeight);
  });
  return startY + lines.length * lineHeight;
}

/**
 * 1080×1920 Hikaye / Durum paylaşım görselini tamamen tarayıcı içinde (HTML5 Canvas)
 * oluşturur; hiçbir veri sunucuya gitmez.
 */
async function renderSpreadStoryBlob(
  spread: readonly DrawnSpreadCard[],
  intention: IntentionPreset,
  synthesis: SpreadSynthesis,
): Promise<Blob | null> {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  // Velvet amethyst background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#120722");
  bg.addColorStop(0.5, "#090414");
  bg.addColorStop(1, "#05020A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient glow behind cards
  const glow = ctx.createRadialGradient(W / 2, 760, 40, W / 2, 760, 620);
  glow.addColorStop(0, "rgba(155, 89, 232, 0.28)");
  glow.addColorStop(0.55, "rgba(229, 190, 108, 0.08)");
  glow.addColorStop(1, "rgba(5, 2, 10, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Outer gold frame
  drawRoundedRect(ctx, 44, 44, W - 88, H - 88, 36);
  ctx.strokeStyle = "rgba(229, 190, 108, 0.42)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Header
  ctx.textAlign = "center";
  ctx.fillStyle = "#E5BE6C";
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("QULO  ·  4'LÜ KISMET TAROTU", W / 2, 128);

  ctx.fillStyle = "#FCE6AF";
  ctx.font = "700 48px Georgia, serif";
  drawWrappedText(ctx, synthesis.headline, W / 2, 200, W - 160, 58, 2);

  ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
  ctx.font = "500 26px system-ui, -apple-system, sans-serif";
  ctx.fillText(`Niyet: ${intention.label}`, W / 2, 312);

  // Load 4 Flow card images in parallel
  const images = await Promise.all(
    spread.map(({ card }) => loadImage(card.imagePath).catch(() => null)),
  );

  // 2x2 Card Grid
  const cardW = 420;
  const cardH = 580;
  const gapX = 48;
  const gapY = 44;
  const startX = (W - (cardW * 2 + gapX)) / 2;
  const startY = 365;

  spread.forEach(({ position, card }, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);

    ctx.save();
    drawRoundedRect(ctx, x, y, cardW, cardH, 24);
    ctx.clip();

    ctx.fillStyle = "#0B0615";
    ctx.fillRect(x, y, cardW, cardH);

    const img = images[idx];
    if (img) {
      // Draw cover crop aligned to top so artwork stays crisp
      const scale = Math.max(cardW / img.width, cardH / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const dx = x + (cardW - drawW) / 2;
      ctx.drawImage(img, dx, y, drawW, drawH);
    }

    // Uniform obsidian-gold bottom nameplate matching TarotCardFace
    const plateH = Math.round(cardH * 0.23);
    const plateY = y + cardH - plateH;
    const plateGrad = ctx.createLinearGradient(0, plateY - 24, 0, y + cardH);
    plateGrad.addColorStop(0, "rgba(10, 6, 20, 0)");
    plateGrad.addColorStop(0.25, "rgba(10, 6, 20, 0.94)");
    plateGrad.addColorStop(1, "#090512");
    ctx.fillStyle = plateGrad;
    ctx.fillRect(x, plateY - 24, cardW, plateH + 24);

    drawRoundedRect(ctx, x + 16, plateY + 12, cardW - 32, plateH - 26, 14);
    ctx.fillStyle = "#0B0716";
    ctx.fill();
    ctx.strokeStyle = "rgba(229, 190, 108, 0.65)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(229, 190, 108, 0.85)";
    ctx.font = "600 18px system-ui, -apple-system, sans-serif";
    ctx.fillText(`${position.order} · ${position.shortTitle.toUpperCase()}`, x + cardW / 2, plateY + 44);

    ctx.fillStyle = "#FCE6AF";
    ctx.font = "700 24px Georgia, serif";
    ctx.fillText(card.nameTr.toUpperCase(), x + cardW / 2, plateY + 80, cardW - 60);

    ctx.restore();

    // Card outer gold border
    drawRoundedRect(ctx, x, y, cardW, cardH, 24);
    ctx.strokeStyle = "rgba(229, 190, 108, 0.65)";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  });

  // Bottom Summary Box
  const footerY = 1615;
  drawRoundedRect(ctx, 96, footerY, W - 192, 165, 24);
  ctx.fillStyle = "rgba(21, 13, 36, 0.9)";
  ctx.fill();
  ctx.strokeStyle = "rgba(229, 190, 108, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#BB86FC";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText("SENİN İÇİN QULO KRİTER SORUSU", W / 2, footerY + 46);

  ctx.fillStyle = "#FCE6AF";
  ctx.font = "700 28px Georgia, serif";
  drawWrappedText(ctx, `“${synthesis.featuredQuestion}”`, W / 2, footerY + 94, W - 260, 36, 2);

  // Domain Footer
  ctx.fillStyle = "rgba(245, 224, 174, 0.85)";
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  ctx.fillText("quloapp.com/tr/kismettarot", W / 2, 1842);

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), "image/png"));
}

interface TarotSharePanelProps {
  spread: readonly DrawnSpreadCard[];
  intention: IntentionPreset;
  synthesis: SpreadSynthesis;
  roundNumber: number;
}

export function TarotSharePanel({
  spread,
  intention,
  synthesis,
  roundNumber,
}: TarotSharePanelProps) {
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [storyStatus, setStoryStatus] = useState<string | null>(null);

  const shareText = buildSpreadShareText(spread, intention, synthesis);
  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(TAROT_SHARE_URL);
  const shortTweet = encodeURIComponent(
    `Qulo 4'lü Kısmet Tarotu sonucum: ${synthesis.headline} (${spread.map((s) => s.card.nameTr).join(", ")})`,
  );

  async function handleCopyText() {
    notifyTarotActivity({ event: "share", shareChannel: "Metin Kopyala" });
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore
    }
  }

  async function handleStoryImage() {
    if (exporting) return;
    setExporting(true);
    setStoryStatus(null);
    notifyTarotActivity({ event: "share", shareChannel: "Hikaye Görseli" });
    try {
      const blob = await renderSpreadStoryBlob(spread, intention, synthesis);
      if (!blob) return;

      const file = new File([blob], "qulo-kismet-tarotu.png", { type: "image/png" });
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          title: "4'lü Kısmetini Bul Tarotu | Qulo",
          text: synthesis.headline,
          files: [file],
        });
        setStoryStatus("Paylaşıldı");
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "qulo-kismet-tarotu.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
        setStoryStatus("Görsel İndirildi");
      }
      window.setTimeout(() => setStoryStatus(null), 2800);
    } catch {
      // Kullanıcı paylaşımı iptal ettiğinde sessiz geç
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={handleStoryImage}
          disabled={exporting}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#F5DFAD]/75 bg-gradient-to-b from-[#F1D592] to-[#CCA04A] px-6 py-3 text-sm font-semibold tracking-[0.01em] text-[#170F05] shadow-[inset_0_1px_0_rgba(255,252,240,0.65),0_8px_22px_rgba(0,0,0,0.45)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <path d="M10 3v9" />
            <path d="m6.5 8.5 3.5 3.5 3.5-3.5" />
            <path d="M4 14.5v1a1.5 1.5 0 0 0 1.5 1.5h9a1.5 1.5 0 0 0 1.5-1.5v-1" />
          </svg>
          <span>
            {exporting
              ? "Hazırlanıyor…"
              : storyStatus ?? "Hikaye Görselini Kaydet"}
          </span>
        </button>

        {/* Gerçek URL geçişi: yeni tura başlarken AdSense Auto Ads Vignette geçiş reklamıyla uyumlu */}
        <a
          href={`/tr/kismettarot/?tur=${roundNumber + 1}`}
          className="inline-flex items-center justify-center whitespace-nowrap rounded-xl border border-[#E5BE6C]/35 bg-[#150D24] px-6 py-3 text-sm font-medium text-[#F5E0AE] transition-colors hover:border-[#E5BE6C]/65 hover:bg-[#1E1333] active:scale-[0.99]"
        >
          Yeni Açılım Başlat
        </a>
      </div>

      {/* Direct Social & Copy Share Row */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/45 mr-1">
          Paylaş:
        </span>

        <a
          href={`https://wa.me/?text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => notifyTarotActivity({ event: "share", shareChannel: "WhatsApp" })}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-qulo-green/60 hover:bg-qulo-green/10 hover:text-white"
        >
          WhatsApp
        </a>

        <a
          href={`https://twitter.com/intent/tweet?text=${shortTweet}&url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => notifyTarotActivity({ event: "share", shareChannel: "X" })}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-white/35 hover:bg-white/[0.1] hover:text-white"
        >
          X
        </a>

        <a
          href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => notifyTarotActivity({ event: "share", shareChannel: "Telegram" })}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/85 transition-colors hover:border-sky-400/50 hover:bg-sky-400/10 hover:text-white"
        >
          Telegram
        </a>

        <button
          type="button"
          onClick={handleCopyText}
          className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#E5BE6C]/30 bg-[#150D24] px-3.5 py-2 text-xs font-medium text-[#F5E0AE] transition-colors hover:border-[#E5BE6C]/65 hover:bg-[#1E1333]"
        >
          {copied ? "Kopyalandı" : "Metni Kopyala"}
        </button>
      </div>
    </div>
  );
}
