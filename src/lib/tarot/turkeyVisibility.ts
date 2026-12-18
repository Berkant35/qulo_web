/**
 * Türkiye + Türkçe (tr) Kısmet Tarotu ana sayfa tanıtım görünürlük kuralı.
 *
 * - Derleme/statik üretim aşamasında yalnızca `/tr/` ana sayfasında render edilir
 *   (diğer 17 dilin HTML'ine hiç girmez).
 * - İstemci tarafında tarayıcı saat dilimi bilinen Türkiye dışı bir IANA bölgesiyse
 *   (ör. Europe/Berlin, America/New_York) bölüm gizlenir; Türkiye'deki ziyaretçiler
 *   için sıfır titreme (layout shift) ile anında görünür.
 */

export const KISMET_TAROT_HREF = "/tr/kismettarot/";

export const TURKEY_TIMEZONES = new Set<string>([
  "Europe/Istanbul",
  "Asia/Istanbul",
  "Turkey",
]);

export function isTurkeyLocale(locale: string): boolean {
  return locale.trim().toLowerCase() === "tr";
}

export function isTurkeyTimezone(timeZone?: string | null): boolean {
  if (!timeZone || !timeZone.trim()) {
    // Saat dilimi okunamayan ortamlar (SSR / crawler / gizlilik modu) TR varsayılır.
    return true;
  }
  return TURKEY_TIMEZONES.has(timeZone.trim());
}

export function shouldShowTurkeyTarotPromo(params: {
  locale: string;
  timeZone?: string | null;
}): boolean {
  return isTurkeyLocale(params.locale) && isTurkeyTimezone(params.timeZone);
}
