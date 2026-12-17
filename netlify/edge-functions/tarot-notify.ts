/**
 * `/api/tarot-notify` — Kısmet Tarotu canlı aktivitesini Qulo Telegram kanalına bildirir.
 *
 * Güvenlik & gizlilik:
 * - `TELEGRAM_BOT_TOKEN` ve `TELEGRAM_CHAT_ID` yalnızca Netlify ortam değişkenlerinden okunur;
 *   tarayıcı koduna veya git reposuna asla girmez.
 * - Sadece `quloapp.com` (ve Netlify önizleme) origin'inden gelen POST istekleri kabul edilir.
 * - Arama motoru botları ve crawler'lar sessizce elenir (204).
 * - Hiçbir kişisel veri (IP, e-posta, kullanıcı kimliği) Telegram'a gönderilmez; yalnızca
 *   anonim olay türü, kart adı ve Netlify Edge'in ülke/şehir özeti iletilir.
 */

export type TarotNotifyEvent =
  | "visit"
  | "start"
  | "card_open"
  | "complete"
  | "share"
  | "app_click";

export interface TarotNotifyPayload {
  event: TarotNotifyEvent;
  step?: number;
  cardName?: string;
  positionTitle?: string;
  intention?: string;
  summaryHeadline?: string;
  cards?: string[];
  shareChannel?: string;
  source?: string;
  roundNumber?: number;
}

interface EdgeContext {
  geo?: {
    city?: string;
    country?: { code?: string; name?: string };
  };
}

interface NetlifyGlobal {
  Netlify?: {
    env?: {
      get(key: string): string | undefined;
    };
  };
}

const VALID_EVENTS = new Set<TarotNotifyEvent>([
  "visit",
  "start",
  "card_open",
  "complete",
  "share",
  "app_click",
]);

const BOT_UA =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|lighthouse|pagespeed|pingdom|uptime|headless|curl|wget|python-requests/i;

function sanitizeText(raw: unknown, maxLen = 80): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function isAllowedOrigin(origin: string | null, referer: string | null): boolean {
  const candidate = origin || referer || "";
  if (!candidate) return false;
  try {
    const { hostname, protocol } = new URL(candidate);
    if (protocol !== "https:" && hostname !== "localhost" && hostname !== "127.0.0.1") {
      return false;
    }
    return (
      hostname === "quloapp.com" ||
      hostname === "www.quloapp.com" ||
      hostname.endsWith(".netlify.app") ||
      hostname === "localhost" ||
      hostname === "127.0.0.1"
    );
  } catch {
    return false;
  }
}

export function formatTarotTelegramMessage(
  payload: TarotNotifyPayload,
  meta: { country?: string; city?: string; device: "Mobil" | "Masaüstü" },
): string {
  const locParts = [meta.country, meta.city].filter(Boolean);
  const metaLine = `📍 ${locParts.length > 0 ? locParts.join(" · ") : "TR"} · ${meta.device}`;

  const intention = sanitizeText(payload.intention, 60);
  const cardName = sanitizeText(payload.cardName, 60);
  const positionTitle = sanitizeText(payload.positionTitle, 60);
  const headline = sanitizeText(payload.summaryHeadline, 90);
  const shareChannel = sanitizeText(payload.shareChannel, 40);
  const source = sanitizeText(payload.source, 50);
  const step =
    typeof payload.step === "number" && payload.step >= 1 && payload.step <= 4
      ? Math.round(payload.step)
      : undefined;
  const round =
    typeof payload.roundNumber === "number" && payload.roundNumber >= 1 && payload.roundNumber <= 999
      ? Math.round(payload.roundNumber)
      : undefined;

  switch (payload.event) {
    case "visit":
      return [
        "🔮 Kısmet Tarotu'na yeni ziyaretçi girdi",
        round && round > 1 ? `Tur: #${round}` : null,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");

    case "start":
      return [
        "✨ Yeni 4'lü açılım başladı",
        intention ? `Niyet: ${intention}` : null,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");

    case "card_open":
      return [
        `🃏 Kart açıldı${step ? ` (${step}/4)` : ""}${cardName ? `: ${cardName}` : ""}`,
        positionTitle ? `Pozisyon: ${positionTitle}` : null,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");

    case "complete": {
      const cards = Array.isArray(payload.cards)
        ? payload.cards
            .slice(0, 4)
            .map((c) => sanitizeText(c, 45))
            .filter(Boolean)
        : [];
      return [
        "🌟 4'lü Kısmet Açılımı Tamamlandı",
        headline ? `Sonuç: ${headline}` : null,
        cards.length > 0 ? `Kartlar: ${cards.join(" · ")}` : null,
        intention ? `Niyet: ${intention}` : null,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");
    }

    case "share":
      return [
        `📤 Kısmet Tarotu paylaşıldı${shareChannel ? ` (${shareChannel})` : ""}`,
        cardName ? `Kart: ${cardName}` : null,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");

    case "app_click":
      return [
        `📱 Qulo uygulamasına geçiş tıklandı${source ? ` (${source})` : ""}`,
        metaLine,
      ]
        .filter(Boolean)
        .join("\n");
  }
}

function getEnv(key: string): string {
  const netlifyEnv = (globalThis as unknown as NetlifyGlobal).Netlify?.env;
  if (netlifyEnv) {
    return (netlifyEnv.get(key) || "").trim();
  }
  return "";
}

export default async (request: Request, context?: EdgeContext): Promise<Response> => {
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  if (!isAllowedOrigin(request.headers.get("origin"), request.headers.get("referer"))) {
    return new Response("Forbidden", { status: 403 });
  }

  const ua = request.headers.get("user-agent") || "";
  if (!ua || BOT_UA.test(ua)) {
    return new Response(null, { status: 204 });
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (contentLength > 2048) {
    return new Response("Payload Too Large", { status: 413 });
  }

  let body: TarotNotifyPayload;
  try {
    const raw = await request.text();
    if (raw.length > 2048) {
      return new Response("Payload Too Large", { status: 413 });
    }
    body = JSON.parse(raw) as TarotNotifyPayload;
  } catch {
    return new Response("Bad Request", { status: 400 });
  }

  if (!body || !VALID_EVENTS.has(body.event)) {
    return new Response("Bad Request", { status: 400 });
  }

  const token = getEnv("TELEGRAM_BOT_TOKEN") || getEnv("TAROT_TELEGRAM_BOT_TOKEN");
  const chatId = getEnv("TELEGRAM_CHAT_ID") || getEnv("TAROT_TELEGRAM_CHAT_ID");
  if (!token || !chatId) {
    // Env henüz Netlify'da tanımlanmadıysa sessiz geç, kullanıcı deneyimini bozma
    return new Response(null, { status: 204 });
  }

  const isMobile = /android|iphone|ipad|ipod|mobile/i.test(ua);
  const text = formatTarotTelegramMessage(body, {
    country: sanitizeText(context?.geo?.country?.code, 8),
    city: sanitizeText(context?.geo?.city, 40),
    device: isMobile ? "Mobil" : "Masaüstü",
  });

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        disable_web_page_preview: true,
      }),
    });
  } catch {
    // Telegram geçici hata verirse kullanıcıya yansıtma
  }

  return new Response(null, { status: 204 });
};

export const config = { path: "/api/tarot-notify" };
