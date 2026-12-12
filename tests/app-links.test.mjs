// App-only paths: the AASA tells iOS which URLs open the app; netlify.toml
// decides what a visitor WITHOUT the app sees on the same URL. If the two lists
// drift, a link the app shares (match e-mail, profile link) 404s on the web.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { locales } from "../scripts/lib/locales.mjs";

const aasa = JSON.parse(readFileSync("public/.well-known/apple-app-site-association", "utf8"));
const toml = readFileSync("netlify.toml", "utf8");

/** Every [[redirects]] block in file order — order matters, Netlify uses the first match. */
const rules = [...toml.matchAll(/\[\[redirects\]\]\n((?:[ \t]+\S.*\n)+)/g)].map((m) => {
  const field = (name) => m[1].match(new RegExp(`^\\s*${name}\\s*=\\s*(.+)$`, "m"))?.[1]?.trim();
  return { from: JSON.parse(field("from")), to: JSON.parse(field("to")), status: Number(field("status")) };
});

const appPaths = aasa.applinks.details.flatMap((d) => d.paths).filter((p) => !p.startsWith("/invite"));
const storeRules = rules.filter((r) => r.to.split("?")[0] === "/go/app");

test("AASA gecerli ve /analytics iceriyor", () => {
  assert.ok(aasa.applinks.details[0].paths.includes("/analytics"));
});

test("davet disindaki her AASA yolu /go/app'e 302 ile gider (uygulamasiz ziyaretci 404 gormez)", () => {
  for (const path of appPaths) {
    const rule = rules.find((r) => r.from === path);
    assert.ok(rule, `${path}: netlify.toml'da kural yok`);
    assert.equal(rule.to.split("?")[0], "/go/app", `${path}: hedef /go/app degil`);
    assert.equal(rule.status, 302, `${path}: 302 degil (301 tarayicida kalici onbelleklenir)`);
  }
  assert.deepEqual(storeRules.map((r) => r.from).sort(), [...appPaths].sort(), "AASA'da olmayan yol magazaya yonleniyor");
});

test("magaza yonlendirmesi davet, .well-known ve dil onekli yollara dokunmuyor", () => {
  for (const { from } of storeRules) {
    assert.ok(!from.startsWith("/invite") && !from.startsWith("/.well-known") && !from.startsWith("/:"), from);
    assert.ok(!locales.includes(from.split("/")[1]), `${from}: dil onekli`);
  }
});

test("magaza kurallari her /:locale/... kuralindan once (ilk eslesen kazanir)", () => {
  const firstPlaceholder = rules.findIndex((r) => r.from.startsWith("/:"));
  for (const r of storeRules) assert.ok(rules.indexOf(r) < firstPlaceholder, `${r.from} /:locale kuralindan sonra`);
});

test("yonlendirilen yollarin statik sayfasi yok (Netlify force'suz kurali dosya golgeler)", () => {
  for (const { from } of storeRules) {
    const segment = from.split("/")[1];
    assert.ok(!existsSync(`src/app/(standalone)/${segment}`), `${segment}: kokte gercek sayfa var`);
    assert.ok(!existsSync(`src/app/${segment}`), `${segment}: kokte gercek sayfa var`);
    assert.ok(!existsSync(`public/${segment}`), `${segment}: public'te dosya var`);
  }
});
