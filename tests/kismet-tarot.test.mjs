import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  INTENTION_PRESETS,
  KISMET_DECK,
  SPREAD_POSITIONS,
  TAROT_MEDIA,
  buildSpreadSynthesis,
  drawFreshTableCards,
  shuffleDeck,
} from "../src/lib/tarot/kismetDeck.ts";
import tarotNotifyHandler, {
  formatTarotTelegramMessage,
  isAllowedOrigin,
} from "../netlify/edge-functions/tarot-notify.ts";
import {
  KISMET_TAROT_HREF,
  isTurkeyLocale,
  isTurkeyTimezone,
  shouldShowTurkeyTarotPromo,
} from "../src/lib/tarot/turkeyVisibility.ts";

test("KISMET_DECK 600 benzersiz ask ve kismet karti uretir", () => {
  assert.equal(KISMET_DECK.length, 600);
  const ids = new Set(KISMET_DECK.map((c) => c.id));
  assert.equal(ids.size, 600);
  const names = new Set(KISMET_DECK.map((c) => c.nameTr));
  assert.equal(names.size, 600);
});

test("her kart 4 pozisyonun tamaminda bos olmayan yorum ve Qulo sorusu tasir", () => {
  for (const card of KISMET_DECK) {
    assert.ok(card.essence.trim().length > 15, `${card.id} essence kisa`);
    assert.ok(card.kismetTip.trim().length > 15, `${card.id} kismetTip kisa`);
    assert.ok(card.quloQuestionPrompt.trim().endsWith("?"), `${card.id} soru isareti ile bitmeli`);
    for (const pos of SPREAD_POSITIONS) {
      const text = card.positions[pos.id];
      assert.ok(typeof text === "string" && text.trim().length > 30, `${card.id}.${pos.id} eksik`);
    }
  }
});

test("tum Flow tarot gorselleri, falci videosu ve mor duman public/ icinde mevcut", () => {
  for (const mediaPath of Object.values(TAROT_MEDIA)) {
    const file = join("public", mediaPath.replace(/^\//, ""));
    assert.ok(existsSync(file), `Medya dosyasi eksik: ${file}`);
  }
  const uniqueImages = new Set(KISMET_DECK.map((c) => c.imagePath));
  assert.ok(uniqueImages.size >= 150, `En az 150 benzersiz gorsel beklenir, bulunan: ${uniqueImages.size}`);
  for (const imgPath of uniqueImages) {
    const file = join("public", imgPath.replace(/^\//, ""));
    assert.ok(existsSync(file), `Kart gorseli eksik: ${file}`);
  }
});

test("ads.txt mevcut ve pub-1650543626009624 icerir", () => {
  const adsTxt = readFileSync("public/ads.txt", "utf8");
  assert.ok(adsTxt.includes("pub-1650543626009624"));
  const adUnit = readFileSync("src/components/tarot/AdSenseUnit.tsx", "utf8");
  assert.ok(adUnit.includes("8838567367"), "TOP slot ID tanimli olmali");
  assert.ok(adUnit.includes("2643859951"), "MID slot ID tanimli olmali");
  assert.ok(adUnit.includes("6080221282"), "BOTTOM slot ID tanimli olmali");
});

test("drawFreshTableCards ayni masada benzersiz gorsellerle 9 kart ceker", () => {
  const cards = drawFreshTableCards(9);
  assert.equal(cards.length, 9);
  assert.equal(new Set(cards.map((c) => c.id)).size, 9);
  assert.equal(new Set(cards.map((c) => c.imagePath)).size, 9);
});

test("shuffleDeck orijinal diziyi bozmadan tum elemanlari korur", () => {
  const sample = KISMET_DECK.slice(0, 30);
  const original = sample.map((c) => c.id);
  let seed = 0.37;
  const rng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const shuffled = shuffleDeck(sample, rng);
  assert.equal(shuffled.length, sample.length);
  assert.deepEqual(
    sample.map((c) => c.id),
    original,
  );
  assert.deepEqual(
    shuffled.map((c) => c.id).sort(),
    [...original].sort(),
  );
  assert.notDeepEqual(
    shuffled.map((c) => c.id),
    original,
  );
});

test("buildSpreadSynthesis 4 karttan element toplami 4 ve gecerli sentez uretir", () => {
  const spread = SPREAD_POSITIONS.map((position, idx) => ({
    position,
    card: KISMET_DECK[idx],
  }));
  const synthesis = buildSpreadSynthesis(spread, INTENTION_PRESETS[0]);
  const totalElements = Object.values(synthesis.elementCounts).reduce((a, b) => a + b, 0);
  assert.equal(totalElements, 4);
  assert.equal(synthesis.majorCount, 4);
  assert.equal(synthesis.destinyLevel, "Yüksek Kadersel Akış");
  assert.ok(synthesis.summary.includes(KISMET_DECK[0].nameTr));
  assert.ok(synthesis.summary.includes(KISMET_DECK[1].nameTr));
  assert.ok(synthesis.summary.includes(KISMET_DECK[3].nameTr));
  assert.ok(synthesis.featuredQuestion.endsWith("?"));
});

test("TR yasal bilgilendirme altbilgisi ve uygulama yonlendirme sayfasi eksiksiz", () => {
  const footer = readFileSync("src/components/tarot/TarotLegalFooter.tsx", "utf8");
  assert.ok(footer.includes("18+"), "18+ ibaresi olmali");
  assert.ok(footer.includes("KVKK"), "KVKK bilgilendirmesi olmali");
  assert.ok(footer.includes("Google AdSense"), "AdSense seffaflik notu olmali");
  assert.ok(footer.includes("/tr/privacy-policy/"), "Gizlilik politikasi linki olmali");
  assert.ok(footer.includes("/tr/terms/"), "Kullanim kosullari linki olmali");

  const appPage = readFileSync("src/app/[locale]/kismettarot/uygulama/page.tsx", "utf8");
  assert.ok(appPage.includes('locale: "tr"'), "Uygulama yonlendirme sayfasi yalniz TR olmali");
  const appClient = readFileSync("src/components/tarot/TarotAppRedirectClient.tsx", "utf8");
  assert.ok(appClient.includes('STORE_REDIRECT("web-kismettarot")'), "Akilli magaza yonlendirmesi olmali");
  assert.ok(appClient.includes("StoreButton"), "App Store & Google Play butonlari olmali");
});

test("tarot-notify edge function origin, bot filtresi ve Telegram mesaj bicimlendirmesi dogru", async () => {
  assert.equal(isAllowedOrigin("https://quloapp.com", null), true);
  assert.equal(isAllowedOrigin("https://evil.example", null), false);

  const msg = formatTarotTelegramMessage(
    {
      event: "card_open",
      step: 2,
      cardName: "Aşıklar <script>",
      positionTitle: "Karşına Çıkacak Kısmet",
    },
    { country: "TR", city: "İstanbul", device: "Mobil" },
  );
  assert.ok(msg.includes("Kart açıldı (2/4): Aşıklar script"));
  assert.ok(!msg.includes("<script>"));
  assert.ok(msg.includes("TR · İstanbul · Mobil"));

  // Dis origin reddedilmeli (403)
  const forbidden = await tarotNotifyHandler(
    new Request("https://quloapp.com/api/tarot-notify", {
      method: "POST",
      headers: { origin: "https://spam.example", "user-agent": "Mozilla/5.0" },
      body: JSON.stringify({ event: "visit" }),
    }),
  );
  assert.equal(forbidden.status, 403);

  // Bot istegi sessizce 204 donmeli
  const botRes = await tarotNotifyHandler(
    new Request("https://quloapp.com/api/tarot-notify", {
      method: "POST",
      headers: { origin: "https://quloapp.com", "user-agent": "Googlebot/2.1" },
      body: JSON.stringify({ event: "visit" }),
    }),
  );
  assert.equal(botRes.status, 204);

  // Env yokken gecerli istek hata vermeden 204 donmeli
  const okRes = await tarotNotifyHandler(
    new Request("https://quloapp.com/api/tarot-notify", {
      method: "POST",
      headers: { origin: "https://quloapp.com", "user-agent": "Mozilla/5.0 iPhone" },
      body: JSON.stringify({ event: "visit" }),
    }),
  );
  assert.equal(okRes.status, 204);
});

test("ana sayfa Kismet Tarotu bolumu yalnizca Turkiye ve Turkce (tr) icin gorunur", () => {
  assert.equal(KISMET_TAROT_HREF, "/tr/kismettarot/");
  assert.equal(isTurkeyLocale("tr"), true);
  assert.equal(isTurkeyLocale("TR"), true);
  assert.equal(isTurkeyLocale("en"), false);
  assert.equal(isTurkeyLocale("de"), false);

  assert.equal(isTurkeyTimezone("Europe/Istanbul"), true);
  assert.equal(isTurkeyTimezone("Asia/Istanbul"), true);
  assert.equal(isTurkeyTimezone("Turkey"), true);
  assert.equal(isTurkeyTimezone(undefined), true);
  assert.equal(isTurkeyTimezone("Europe/Berlin"), false);
  assert.equal(isTurkeyTimezone("America/New_York"), false);

  assert.equal(
    shouldShowTurkeyTarotPromo({ locale: "tr", timeZone: "Europe/Istanbul" }),
    true,
  );
  assert.equal(
    shouldShowTurkeyTarotPromo({ locale: "tr", timeZone: "Europe/Berlin" }),
    false,
  );
  assert.equal(
    shouldShowTurkeyTarotPromo({ locale: "en", timeZone: "Europe/Istanbul" }),
    false,
  );

  const homePage = readFileSync("src/app/[locale]/page.tsx", "utf8");
  assert.ok(homePage.includes("isTurkeyLocale(locale)"), "Ana sayfa locale=tr kapisi icermeli");
  assert.ok(homePage.includes("KismetTarotPromo"), "Ana sayfa KismetTarotPromo bilesenini kullanmali");
});
