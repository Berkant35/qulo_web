/**
 * Kısmet Tarotu anonim aktivite bildirimi istemci yardımcısı.
 *
 * Aynı origin'deki `/api/tarot-notify` Netlify Edge Function'ına fire-and-forget POST atar.
 * Token/chat ID kesinlikle tarayıcıda bulunmaz; tüm hatalar sessizce yutulur.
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

const VISIT_SENT_KEY = "qulo_tarot_visit_notified_v1";

export function notifyTarotActivity(payload: TarotNotifyPayload): void {
  if (typeof window === "undefined") return;
  const host = window.location.hostname;
  // Yerel önizlemede /api/tarot-notify çalışmadığı için gereksiz 404 konsol hatası üretme
  if (host === "localhost" || host === "127.0.0.1") return;

  try {
    void fetch("/api/tarot-notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // sessiz geç
  }
}

export function notifyTarotVisitOnce(roundNumber: number): void {
  if (typeof window === "undefined") return;
  try {
    const key = `${VISIT_SENT_KEY}_${roundNumber}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "1");
  } catch {
    // sessionStorage kapalıysa yine tek sefer bildir
  }
  notifyTarotActivity({ event: "visit", roundNumber });
}
