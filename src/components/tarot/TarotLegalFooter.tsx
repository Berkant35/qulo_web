import Link from "next/link";

interface TarotLegalFooterProps {
  /** Uygulama yönlendirme sayfasında kendi kendine tekrar link vermemek için. */
  hideAppPageLink?: boolean;
}

/**
 * Türkiye yasal düzenlemelerine (677 s. Kanun / eğlence sınırı, 6502 s. Tüketici
 * Kanunu, 6698 s. KVKK, 5651 s. Kanun ve Google AdSense şeffaflığı) uygun açık
 * bilgilendirme ve sorumluluk reddi alanı.
 */
export function TarotLegalFooter({ hideAppPageLink = false }: TarotLegalFooterProps) {
  return (
    <footer
      aria-label="Yasal Bilgilendirme ve Sorumluluk Reddi"
      className="mt-12 border-t border-[#E5BE6C]/20 pt-7 pb-4 text-left"
    >
      <div className="rounded-3xl border border-white/10 bg-[#0B0614]/88 backdrop-blur-md p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E5BE6C]">
            Yasal Bilgilendirme &amp; Sorumluluk Reddi
          </p>
          <span className="inline-flex items-center rounded-full border border-[#E5BE6C]/35 bg-[#E5BE6C]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#FCE6AF]">
            18+ · Tamamen Ücretsiz Eğlence İçeriği
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 text-[11px] sm:text-xs leading-relaxed text-white/65">
          <div className="space-y-1">
            <p className="font-semibold text-white/85">
              Eğlence Amaçlıdır — Falcılık veya Medyumluk Hizmeti Değildir
            </p>
            <p>
              Bu sayfadaki 4&apos;lü Kısmet Tarotu tamamen ücretsiz, tarayıcı tabanlı kurgusal
              bir eğlence ve sohbet ilhamı deneyimidir. Hiçbir ücret, abonelik, bağış veya fal /
              medyumluk hizmeti satışı yapılmaz; gerçek falcılık, kehanet veya medyumluk faaliyeti
              yürütülmez.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-white/85">
              Tavsiye Niteliği Taşımaz (Sorumluluk Reddi)
            </p>
            <p>
              Kart isimleri, semboller ve açılım yorumları kurgusaldır; kesinlik, bilimsel
              doğruluk veya gelecek öngörüsü iddiası taşımaz. Tıbbi, psikolojik, hukuki, finansal
              veya kişisel kararlar yerine geçmez. İçerik 18 yaş ve üzeri kullanıcılar içindir.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-white/85">
              Gelir Modeli &amp; Reklam Gösterimi Şeffaflığı
            </p>
            <p>
              Bu içerikten kullanıcılardan doğrudan herhangi bir ücret alınmaz. Sayfanın ücretsiz
              sunulabilmesi amacıyla üçüncü taraf reklam ağı (Google AdSense) aracılığıyla reklam
              gösterilebilir.
            </p>
          </div>

          <div className="space-y-1">
            <p className="font-semibold text-white/85">
              KVKK (6698 Sayılı Kanun) &amp; Tarayıcı İçi Çalışma
            </p>
            <p>
              Kişisel verileriniz (kimlik, iletişim veya profil bilgisi) toplanmaz ve veritabanına
              kaydedilmez. Aynı kartların tekrar etmemesi için açılım geçmişi yalnızca tarayıcınızın
              yerel depolamasında (<code className="text-white/80">localStorage</code>) geçici
              olarak tutulur; tarayıcı ayarlarından dilediğiniz zaman silebilirsiniz.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-[11px] text-white/50">
          <span>Qulo · quloapp.com</span>
          <nav
            aria-label="Yasal ve Uygulama Bağlantıları"
            className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#E5BE6C]/80"
          >
            {!hideAppPageLink && (
              <Link href="/tr/kismettarot/uygulama/" className="font-semibold text-[#FCE6AF] hover:underline">
                Qulo Uygulamasını İndir
              </Link>
            )}
            <Link href="/tr/privacy-policy/" className="hover:text-[#FCE6AF]">
              Gizlilik Politikası
            </Link>
            <Link href="/tr/terms/" className="hover:text-[#FCE6AF]">
              Kullanım Koşulları
            </Link>
            <Link href="/tr/community-guidelines/" className="hover:text-[#FCE6AF]">
              Topluluk Kuralları
            </Link>
            <Link href="/tr/safety-tips/" className="hover:text-[#FCE6AF]">
              Güvenlik İpuçları
            </Link>
            <Link href="/tr/help/" className="hover:text-[#FCE6AF]">
              Yardım &amp; İletişim
            </Link>
            <Link href="/tr/" className="hover:text-[#FCE6AF]">
              Ana Sayfa
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
