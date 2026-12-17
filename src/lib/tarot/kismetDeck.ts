/**
 * 600 Kartlık Qulo Kısmet & Aşk Tarotu Evreni.
 * - 16 Klasik Aşk Arkanası + 143 Gerçek Flow Aşk Sembol Kartı + 441 Mistik Faz Varyantı = 600 Benzersiz Kart.
 * - Tamamen tarayıcıda çalışır; localStorage ile son çekilen kartları hatırlar ve tekrar etmez.
 */

interface TarotArchetypeSeed { readonly slug: string; readonly nameTr: string; readonly essence: string; readonly imagePath: string; }
const EXTRA_ARCHETYPES: readonly TarotArchetypeSeed[] = [
  {"slug": "ask-ikiz-alev", "nameTr": "İkiz Alev", "essence": "Ruhunun öteki yarısı", "imagePath": "/tarot/cards/ask-ikiz-alev.jpg"},
  {"slug": "ask-kirmizi-ip", "nameTr": "Kırmızı İp", "essence": "Kaderinde yazılı olan kişi", "imagePath": "/tarot/cards/ask-kirmizi-ip.jpg"},
  {"slug": "ask-kralice", "nameTr": "Kraliçe", "essence": "Şefkatle seven bir kalp", "imagePath": "/tarot/cards/ask-kralice.jpg"},
  {"slug": "ask-gul", "nameTr": "Gül", "essence": "Tutku ve romantizm", "imagePath": "/tarot/cards/ask-gul.jpg"},
  {"slug": "ask-venus", "nameTr": "Venüs", "essence": "Karşı konulmaz bir çekim", "imagePath": "/tarot/cards/ask-venus.jpg"},
  {"slug": "ask-anahtar", "nameTr": "Anahtar", "essence": "Kalbinin şifresini çözen", "imagePath": "/tarot/cards/ask-anahtar.jpg"},
  {"slug": "ask-bereket", "nameTr": "Bereket", "essence": "Bolluk, sıcacık bir sevgi", "imagePath": "/tarot/cards/ask-bereket.jpg"},
  {"slug": "ask-iki-kugu", "nameTr": "İki Kuğu", "essence": "Ömürlük sadakat", "imagePath": "/tarot/cards/ask-iki-kugu.jpg"},
  {"slug": "ask-mektup", "nameTr": "Mektup", "essence": "Yakında gelecek bir haber", "imagePath": "/tarot/cards/ask-mektup.jpg"},
  {"slug": "ask-kavusma", "nameTr": "Kavuşma", "essence": "Uzun bekleyişin sonu", "imagePath": "/tarot/cards/ask-kavusma.jpg"},
  {"slug": "ask-yuzuk", "nameTr": "Yüzük", "essence": "Ciddi bir bağlılık", "imagePath": "/tarot/cards/ask-yuzuk.jpg"},
  {"slug": "ask-ayna", "nameTr": "Ayna", "essence": "Kalbindeki gerçek yansıma", "imagePath": "/tarot/cards/ask-ayna.jpg"},
  {"slug": "ask-mum", "nameTr": "Mum", "essence": "Sönmeyen bir sevgi", "imagePath": "/tarot/cards/ask-mum.jpg"},
  {"slug": "ask-kelebek", "nameTr": "Kelebek", "essence": "Yeni bir heyecan", "imagePath": "/tarot/cards/ask-kelebek.jpg"},
  {"slug": "ask-pusula", "nameTr": "Pusula", "essence": "Kalbinin gösterdiği yol", "imagePath": "/tarot/cards/ask-pusula.jpg"},
  {"slug": "ask-kayik", "nameTr": "Kayık", "essence": "Aynı yöne kürek çeken iki kalp", "imagePath": "/tarot/cards/ask-kayik.jpg"},
  {"slug": "ask-tac", "nameTr": "Taç", "essence": "Seni baş tacı eden biri", "imagePath": "/tarot/cards/ask-tac.jpg"},
  {"slug": "ask-kapi", "nameTr": "Kapı", "essence": "Kalbine açılan bir kapı", "imagePath": "/tarot/cards/ask-kapi.jpg"},
  {"slug": "ask-fener", "nameTr": "Fener", "essence": "Gerçek olacak bir dilek", "imagePath": "/tarot/cards/ask-fener.jpg"},
  {"slug": "ask-kum-saati", "nameTr": "Kum Saati", "essence": "Beklemeye değecek biri", "imagePath": "/tarot/cards/ask-kum-saati.jpg"},
  {"slug": "ask-dans", "nameTr": "Dans", "essence": "Uyum içinde iki ruh", "imagePath": "/tarot/cards/ask-dans.jpg"},
  {"slug": "ask-bahce", "nameTr": "Bahçe", "essence": "Yavaş yavaş büyüyen aşk", "imagePath": "/tarot/cards/ask-bahce.jpg"},
  {"slug": "ask-ask-oku", "nameTr": "Aşk Oku", "essence": "Ansızın vuran bir aşk", "imagePath": "/tarot/cards/ask-ask-oku.jpg"},
  {"slug": "ask-yuva", "nameTr": "Yuva", "essence": "Sıcacık bir sığınak", "imagePath": "/tarot/cards/ask-yuva.jpg"},
  {"slug": "ask-serenat", "nameTr": "Serenat", "essence": "Sana yazılmış bir aşk", "imagePath": "/tarot/cards/ask-serenat.jpg"},
  {"slug": "ask-cesme", "nameTr": "Çeşme", "essence": "Tutulan bir dilek", "imagePath": "/tarot/cards/ask-cesme.jpg"},
  {"slug": "ask-denge", "nameTr": "Denge", "essence": "Eşit, dengeli bir sevgi", "imagePath": "/tarot/cards/ask-denge.jpg"},
  {"slug": "ask-semsiye", "nameTr": "Şemsiye", "essence": "Her fırtınada yanında biri", "imagePath": "/tarot/cards/ask-semsiye.jpg"},
  {"slug": "ask-anka", "nameTr": "Anka", "essence": "Küllerinden doğan bir aşk", "imagePath": "/tarot/cards/ask-anka.jpg"},
  {"slug": "ask-istasyon", "nameTr": "İstasyon", "essence": "Yolu sana çıkan biri", "imagePath": "/tarot/cards/ask-istasyon.jpg"},
  {"slug": "ask-petek", "nameTr": "Petek", "essence": "Tatlı, emek dolu bir sevgi", "imagePath": "/tarot/cards/ask-petek.jpg"},
  {"slug": "ask-somine", "nameTr": "Şömine", "essence": "Sıcacık, güvenli bir kucak", "imagePath": "/tarot/cards/ask-somine.jpg"},
  {"slug": "ask-kar-kuresi", "nameTr": "Kar Küresi", "essence": "Masal gibi bir aşk", "imagePath": "/tarot/cards/ask-kar-kuresi.jpg"},
  {"slug": "ask-teleskop", "nameTr": "Teleskop", "essence": "Uzaktan seni gözleyen biri", "imagePath": "/tarot/cards/ask-teleskop.jpg"},
  {"slug": "ask-fincan", "nameTr": "Fincan", "essence": "Her sabah seni düşünen biri", "imagePath": "/tarot/cards/ask-fincan.jpg"},
  {"slug": "ask-madalyon", "nameTr": "Madalyon", "essence": "Kalbinde sakladığın biri", "imagePath": "/tarot/cards/ask-madalyon.jpg"},
  {"slug": "ask-gondol", "nameTr": "Gondol", "essence": "Seni uzaklara götürecek biri", "imagePath": "/tarot/cards/ask-gondol.jpg"},
  {"slug": "ask-piyano", "nameTr": "Piyano", "essence": "Aynı ritimde atan iki kalp", "imagePath": "/tarot/cards/ask-piyano.jpg"},
  {"slug": "ask-kiraz", "nameTr": "Kiraz", "essence": "Ayrılmaz iki yarım", "imagePath": "/tarot/cards/ask-kiraz.jpg"},
  {"slug": "ask-balon", "nameTr": "Balon", "essence": "Seni yükseklere taşıyan biri", "imagePath": "/tarot/cards/ask-balon.jpg"},
  {"slug": "ask-gece-yarisi", "nameTr": "Gece Yarısı", "essence": "Tam zamanında gelen bir aşk", "imagePath": "/tarot/cards/ask-gece-yarisi.jpg"},
  {"slug": "ask-lale", "nameTr": "Lale", "essence": "Utangaç ama derin bir sevgi", "imagePath": "/tarot/cards/ask-lale.jpg"},
  {"slug": "ask-papatya", "nameTr": "Papatya", "essence": "Seviyor, sevmiyor… seviyor!", "imagePath": "/tarot/cards/ask-papatya.jpg"},
  {"slug": "ask-atlikarinca", "nameTr": "Atlıkarınca", "essence": "Başını döndüren bir aşk", "imagePath": "/tarot/cards/ask-atlikarinca.jpg"},
  {"slug": "ask-maske", "nameTr": "Maske", "essence": "Gizemli bir hayran", "imagePath": "/tarot/cards/ask-maske.jpg"},
  {"slug": "ask-inci", "nameTr": "İnci", "essence": "Nadir bulunan bir sevgi", "imagePath": "/tarot/cards/ask-inci.jpg"},
  {"slug": "ask-hediye", "nameTr": "Hediye", "essence": "Hayatına gelen bir armağan", "imagePath": "/tarot/cards/ask-hediye.jpg"},
  {"slug": "ask-kilit", "nameTr": "Kilit", "essence": "Sonsuza dek kilitli iki kalp", "imagePath": "/tarot/cards/ask-kilit.jpg"},
  {"slug": "ask-can", "nameTr": "Çan", "essence": "Yakında çalacak düğün çanları", "imagePath": "/tarot/cards/ask-can.jpg"},
  {"slug": "ask-tavus", "nameTr": "Tavus", "essence": "Gözünü senden alamayan biri", "imagePath": "/tarot/cards/ask-tavus.jpg"},
  {"slug": "ask-selale", "nameTr": "Şelale", "essence": "Durdurulamaz, coşkun bir aşk", "imagePath": "/tarot/cards/ask-selale.jpg"},
  {"slug": "ask-arp", "nameTr": "Arp", "essence": "Kalbinin telini titreten biri", "imagePath": "/tarot/cards/ask-arp.jpg"},
  {"slug": "ask-sandik", "nameTr": "Sandık", "essence": "Saklı tutulan tatlı bir sır", "imagePath": "/tarot/cards/ask-sandik.jpg"},
  {"slug": "ask-bulbul", "nameTr": "Bülbül", "essence": "Senin için şarkı söyleyen kalp", "imagePath": "/tarot/cards/ask-bulbul.jpg"},
  {"slug": "ask-gokkusagi", "nameTr": "Gökkuşağı", "essence": "Fırtınadan sonra gelen aşk", "imagePath": "/tarot/cards/ask-gokkusagi.jpg"},
  {"slug": "ask-deniz-kizi", "nameTr": "Deniz Kızı", "essence": "Karşı konulmaz bir çağrı", "imagePath": "/tarot/cards/ask-deniz-kizi.jpg"},
  {"slug": "ask-labirent", "nameTr": "Labirent", "essence": "Sonunda seni bulan biri", "imagePath": "/tarot/cards/ask-labirent.jpg"},
  {"slug": "ask-kopru", "nameTr": "Köprü", "essence": "Aradaki mesafeyi kapatan biri", "imagePath": "/tarot/cards/ask-kopru.jpg"},
  {"slug": "ask-kale", "nameTr": "Kale", "essence": "Seni koruyan güçlü bir kalp", "imagePath": "/tarot/cards/ask-kale.jpg"},
  {"slug": "ask-tuy", "nameTr": "Tüy", "essence": "Hafif, şefkatli bir dokunuş", "imagePath": "/tarot/cards/ask-tuy.jpg"},
  {"slug": "ask-sarmasik", "nameTr": "Sarmaşık", "essence": "Sana sıkıca sarılan bir aşk", "imagePath": "/tarot/cards/ask-sarmasik.jpg"},
  {"slug": "ask-kurt", "nameTr": "Kurt", "essence": "Ömürlük, sadık bir eş", "imagePath": "/tarot/cards/ask-kurt.jpg"},
  {"slug": "ask-ada", "nameTr": "Ada", "essence": "Yalnız ikinize ait bir dünya", "imagePath": "/tarot/cards/ask-ada.jpg"},
  {"slug": "ask-muhur", "nameTr": "Mühür", "essence": "Sözle mühürlenmiş bir aşk", "imagePath": "/tarot/cards/ask-muhur.jpg"},
  {"slug": "ask-salincak", "nameTr": "Salıncak", "essence": "Çocuk gibi neşeli bir aşk", "imagePath": "/tarot/cards/ask-salincak.jpg"},
  {"slug": "ask-cam-pabuc", "nameTr": "Cam Pabuç", "essence": "Tam sana göre biri", "imagePath": "/tarot/cards/ask-cam-pabuc.jpg"},
  {"slug": "ask-elma", "nameTr": "Elma", "essence": "Yasak ama tatlı bir aşk", "imagePath": "/tarot/cards/ask-elma.jpg"},
  {"slug": "ask-peri", "nameTr": "Peri", "essence": "Dileğini duyan biri", "imagePath": "/tarot/cards/ask-peri.jpg"},
  {"slug": "ask-tek-boynuz", "nameTr": "Tek Boynuz", "essence": "Eşi benzeri olmayan biri", "imagePath": "/tarot/cards/ask-tek-boynuz.jpg"},
  {"slug": "ask-siir", "nameTr": "Şiir", "essence": "Seni anlatan bir şiir", "imagePath": "/tarot/cards/ask-siir.jpg"},
  {"slug": "ask-at", "nameTr": "At", "essence": "Özgür ruhlu bir tutku", "imagePath": "/tarot/cards/ask-at.jpg"},
  {"slug": "ask-kral", "nameTr": "Kral", "essence": "Sadık ve güçlü bir kalp", "imagePath": "/tarot/cards/ask-kral.jpg"},
  {"slug": "ask-ozgurluk", "nameTr": "Özgürlük", "essence": "Seni özgür bırakan bir sevgi", "imagePath": "/tarot/cards/ask-ozgurluk.jpg"},
  {"slug": "ask-dilek", "nameTr": "Dilek", "essence": "Kalbinden geçen o kişi", "imagePath": "/tarot/cards/ask-dilek.jpg"},
  {"slug": "ask-liman", "nameTr": "Liman", "essence": "Eve döndüğün o kalp", "imagePath": "/tarot/cards/ask-liman.jpg"},
  {"slug": "ask-safak", "nameTr": "Şafak", "essence": "Yeni doğan bir aşk", "imagePath": "/tarot/cards/ask-safak.jpg"},
  {"slug": "ask-guvercin", "nameTr": "Güvercin", "essence": "Yolda güzel bir haber", "imagePath": "/tarot/cards/ask-guvercin.jpg"},
  {"slug": "ask-keman", "nameTr": "Keman", "essence": "Kalbini çalan bir melodi", "imagePath": "/tarot/cards/ask-keman.jpg"},
  {"slug": "ask-lotus", "nameTr": "Lotus", "essence": "Saf ve derin bir sevgi", "imagePath": "/tarot/cards/ask-lotus.jpg"},
  {"slug": "ask-lamba", "nameTr": "Lamba", "essence": "Gizli bir hayranın var", "imagePath": "/tarot/cards/ask-lamba.jpg"},
  {"slug": "ask-yelken", "nameTr": "Yelken", "essence": "Seni rüzgârla getiren aşk", "imagePath": "/tarot/cards/ask-yelken.jpg"},
  {"slug": "ask-agac", "nameTr": "Ağaç", "essence": "Kökleri derin bir aşk", "imagePath": "/tarot/cards/ask-agac.jpg"},
  {"slug": "ask-baliklar", "nameTr": "Balıklar", "essence": "Birbirini bulan iki ruh", "imagePath": "/tarot/cards/ask-baliklar.jpg"},
  {"slug": "ask-buket", "nameTr": "Buket", "essence": "Seni şaşırtacak biri", "imagePath": "/tarot/cards/ask-buket.jpg"},
  {"slug": "ask-pencere", "nameTr": "Pencere", "essence": "Seni uzaktan seven biri", "imagePath": "/tarot/cards/ask-pencere.jpg"},
  {"slug": "ask-yakamoz", "nameTr": "Yakamoz", "essence": "Gecene ışık olan biri", "imagePath": "/tarot/cards/ask-yakamoz.jpg"},
  {"slug": "ask-nar", "nameTr": "Nar", "essence": "Bereketli, tutkulu bir aşk", "imagePath": "/tarot/cards/ask-nar.jpg"},
  {"slug": "ask-ucurtma", "nameTr": "Uçurtma", "essence": "Seni göklere çıkaran biri", "imagePath": "/tarot/cards/ask-ucurtma.jpg"},
  {"slug": "ask-capa", "nameTr": "Çapa", "essence": "Seni asla bırakmayan biri", "imagePath": "/tarot/cards/ask-capa.jpg"},
  {"slug": "ask-yapboz", "nameTr": "Yapboz", "essence": "Eksik parçanı tamamlayan biri", "imagePath": "/tarot/cards/ask-yapboz.jpg"},
  {"slug": "ask-atki", "nameTr": "Atkı", "essence": "Soğukta seni saran biri", "imagePath": "/tarot/cards/ask-atki.jpg"},
  {"slug": "ask-dolunay", "nameTr": "Dolunay", "essence": "Tamamlanan bir aşk", "imagePath": "/tarot/cards/ask-dolunay.jpg"},
  {"slug": "ask-yunus", "nameTr": "Yunus", "essence": "Neşeyle gelen bir sevgi", "imagePath": "/tarot/cards/ask-yunus.jpg"},
  {"slug": "ask-miknatis", "nameTr": "Mıknatıs", "essence": "Seni kendine çeken biri", "imagePath": "/tarot/cards/ask-miknatis.jpg"},
  {"slug": "ask-ates-bocegi", "nameTr": "Ateş Böceği", "essence": "Karanlıkta parlayan bir aşk", "imagePath": "/tarot/cards/ask-ates-bocegi.jpg"},
  {"slug": "ask-celenk", "nameTr": "Çelenk", "essence": "Sonu olmayan bir sevgi", "imagePath": "/tarot/cards/ask-celenk.jpg"},
  {"slug": "ask-baykus", "nameTr": "Baykuş", "essence": "Seni gece gündüz düşünen biri", "imagePath": "/tarot/cards/ask-baykus.jpg"},
  {"slug": "ask-yildirim", "nameTr": "Yıldırım", "essence": "İlk görüşte aşk", "imagePath": "/tarot/cards/ask-yildirim.jpg"},
  {"slug": "ask-kizak", "nameTr": "Kızak", "essence": "Seninle her yola çıkan biri", "imagePath": "/tarot/cards/ask-kizak.jpg"},
  {"slug": "ask-sise", "nameTr": "Şişe", "essence": "Sana ulaşmaya çalışan biri", "imagePath": "/tarot/cards/ask-sise.jpg"},
  {"slug": "ask-telefon", "nameTr": "Telefon", "essence": "Aramak isteyip arayamayan biri", "imagePath": "/tarot/cards/ask-telefon.jpg"},
  {"slug": "ask-kabuk", "nameTr": "Kabuk", "essence": "Sana fısıldanan bir sır", "imagePath": "/tarot/cards/ask-kabuk.jpg"},
  {"slug": "ask-karahindiba", "nameTr": "Karahindiba", "essence": "Söylenmemiş bir dilek", "imagePath": "/tarot/cards/ask-karahindiba.jpg"},
  {"slug": "ask-satranc", "nameTr": "Satranç", "essence": "İlk hamleyi bekleyen biri", "imagePath": "/tarot/cards/ask-satranc.jpg"},
  {"slug": "ask-buz", "nameTr": "Buz", "essence": "Eriyen bir gurur", "imagePath": "/tarot/cards/ask-buz.jpg"},
  {"slug": "ask-aslan", "nameTr": "Aslan", "essence": "Gururlu ama sadık bir kalp", "imagePath": "/tarot/cards/ask-aslan.jpg"},
  {"slug": "ask-zeytin-dali", "nameTr": "Zeytin Dalı", "essence": "Barışmak isteyen biri", "imagePath": "/tarot/cards/ask-zeytin-dali.jpg"},
  {"slug": "ask-ruya", "nameTr": "Rüya", "essence": "Rüyalarına giren biri", "imagePath": "/tarot/cards/ask-ruya.jpg"},
  {"slug": "ask-yasemin", "nameTr": "Yasemin", "essence": "Geceleri seni düşünen biri", "imagePath": "/tarot/cards/ask-yasemin.jpg"},
  {"slug": "ask-gunluk", "nameTr": "Günlük", "essence": "Söyleyemediği bir şey", "imagePath": "/tarot/cards/ask-gunluk.jpg"},
  {"slug": "ask-hilal", "nameTr": "Hilal", "essence": "Bu gece sana yaklaşan biri", "imagePath": "/tarot/cards/ask-hilal.jpg"},
  {"slug": "ask-kedi", "nameTr": "Kedi", "essence": "Seni sessizce izleyen biri", "imagePath": "/tarot/cards/ask-kedi.jpg"},
  {"slug": "ask-golge", "nameTr": "Gölge", "essence": "Uzaktan seni izleyen biri", "imagePath": "/tarot/cards/ask-golge.jpg"},
  {"slug": "ask-sir", "nameTr": "Sır", "essence": "Saklı bir ilgi", "imagePath": "/tarot/cards/ask-sir.jpg"},
  {"slug": "ask-tilki", "nameTr": "Tilki", "essence": "Fırsat kollayan biri", "imagePath": "/tarot/cards/ask-tilki.jpg"},
  {"slug": "ask-yagmur", "nameTr": "Yağmur", "essence": "Pişmanlıkla dönen biri", "imagePath": "/tarot/cards/ask-yagmur.jpg"},
  {"slug": "ask-kuru-gul", "nameTr": "Kuru Gül", "essence": "Hâlâ saklanan bir anı", "imagePath": "/tarot/cards/ask-kuru-gul.jpg"},
  {"slug": "ask-merdiven", "nameTr": "Merdiven", "essence": "Kalbine geri tırmanan biri", "imagePath": "/tarot/cards/ask-merdiven.jpg"},
  {"slug": "ask-kirlangic", "nameTr": "Kırlangıç", "essence": "Geri dönen biri", "imagePath": "/tarot/cards/ask-kirlangic.jpg"},
  {"slug": "ask-elmas", "nameTr": "Elmas", "essence": "Onun için paha biçilmezsin", "imagePath": "/tarot/cards/ask-elmas.jpg"},
  {"slug": "ask-ev", "nameTr": "Ev", "essence": "Onun için evsin", "imagePath": "/tarot/cards/ask-ev.jpg"},
  {"slug": "ask-melek", "nameTr": "Melek", "essence": "Onun koruyucu meleğisin", "imagePath": "/tarot/cards/ask-melek.jpg"},
  {"slug": "ask-aycicegi", "nameTr": "Ayçiçeği", "essence": "Onun güneşi sensin", "imagePath": "/tarot/cards/ask-aycicegi.jpg"},
  {"slug": "ask-tohum", "nameTr": "Tohum", "essence": "Değerini yeni anlayan biri", "imagePath": "/tarot/cards/ask-tohum.jpg"},
  {"slug": "ask-saat", "nameTr": "Saat", "essence": "Geç de olsa anlayan biri", "imagePath": "/tarot/cards/ask-saat.jpg"},
  {"slug": "ask-isik", "nameTr": "Işık", "essence": "Gözleri sana açılan biri", "imagePath": "/tarot/cards/ask-isik.jpg"},
  {"slug": "ask-hazine", "nameTr": "Hazine", "essence": "Seni kaybetmekten korkan biri", "imagePath": "/tarot/cards/ask-hazine.jpg"},
  {"slug": "ask-izler", "nameTr": "İzler", "essence": "Sana doğru yürüyen biri", "imagePath": "/tarot/cards/ask-izler.jpg"},
  {"slug": "ask-kule", "nameTr": "Kule", "essence": "Yalnız ama seni bekleyen biri", "imagePath": "/tarot/cards/ask-kule.jpg"},
  {"slug": "ask-ruzgar", "nameTr": "Rüzgâr", "essence": "Seni soran biri", "imagePath": "/tarot/cards/ask-ruzgar.jpg"},
  {"slug": "ask-dag", "nameTr": "Dağ", "essence": "Kendini toparlayan biri", "imagePath": "/tarot/cards/ask-dag.jpg"},
  {"slug": "ask-yol-ayrimi", "nameTr": "Yol Ayrımı", "essence": "Seni seçmek üzere olan biri", "imagePath": "/tarot/cards/ask-yol-ayrimi.jpg"},
  {"slug": "ask-zar", "nameTr": "Zar", "essence": "Şansını seninle deneyen biri", "imagePath": "/tarot/cards/ask-zar.jpg"},
  {"slug": "ask-el", "nameTr": "El", "essence": "Elini tutmak isteyen biri", "imagePath": "/tarot/cards/ask-el.jpg"},
  {"slug": "ask-kadeh", "nameTr": "Kadeh", "essence": "Seninle kutlamak isteyen biri", "imagePath": "/tarot/cards/ask-kadeh.jpg"},
  {"slug": "ask-yastik", "nameTr": "Yastık", "essence": "Seni düşünerek uyuyan biri", "imagePath": "/tarot/cards/ask-yastik.jpg"},
  {"slug": "ask-kahve", "nameTr": "Kahve", "essence": "Aklından çıkmayan biri", "imagePath": "/tarot/cards/ask-kahve.jpg"},
  {"slug": "ask-gramofon", "nameTr": "Gramofon", "essence": "Sizin şarkınızı dinleyen biri", "imagePath": "/tarot/cards/ask-gramofon.jpg"},
  {"slug": "ask-fotograf", "nameTr": "Fotoğraf", "essence": "Fotoğrafına bakıp duran biri", "imagePath": "/tarot/cards/ask-fotograf.jpg"},
  {"slug": "ask-penguen", "nameTr": "Penguen", "essence": "Kalbinde tek sen varsın", "imagePath": "/tarot/cards/ask-penguen.jpg"},
  {"slug": "ask-kalkan", "nameTr": "Kalkan", "essence": "Seni herkesten koruyan biri", "imagePath": "/tarot/cards/ask-kalkan.jpg"},
  {"slug": "ask-soz", "nameTr": "Söz", "essence": "Sözünü tutan biri", "imagePath": "/tarot/cards/ask-soz.jpg"},
  {"slug": "ask-orkide", "nameTr": "Orkide", "essence": "Gözü yalnız seni görüyor", "imagePath": "/tarot/cards/ask-orkide.jpg"},
] as const;

export type TarotElement = "Su" | "Ateş" | "Hava" | "Toprak";
export type TarotArcana = "Majör Arkana" | "Kısmet Serisi" | "Hilal Fazı" | "Güneş Fazı" | "Ametist Fazı";

export type SpreadPositionId = "energy" | "kismet" | "sign" | "outcome";

export interface SpreadPosition {
  id: SpreadPositionId;
  order: 1 | 2 | 3 | 4;
  title: string;
  shortTitle: string;
  question: string;
  mediumPrompt: string;
}

export interface IntentionPreset {
  id: "new-love" | "someone" | "surprise";
  label: string;
  subtitle: string;
  closingHint: string;
}

export interface KismetTarotCard {
  id: string;
  numeral: string;
  nameTr: string;
  nameEn: string;
  imagePath: string;
  arcana: TarotArcana;
  element: TarotElement;
  astrology: string;
  keywords: readonly [string, string, string];
  essence: string;
  positions: Record<SpreadPositionId, string>;
  kismetTip: string;
  quloQuestionPrompt: string;
}

export interface DrawnSpreadCard {
  position: SpreadPosition;
  card: KismetTarotCard;
}

export interface SpreadSynthesis {
  headline: string;
  summary: string;
  dominantElement: TarotElement;
  dominantElementNote: string;
  majorCount: number;
  destinyLevel: "Yüksek Kadersel Akış" | "Dengeli Kısmet Enerjisi" | "Kalpten Gelen Yakınlaşma";
  elementCounts: Record<TarotElement, number>;
  featuredQuestion: string;
}

export const TAROT_MEDIA = {
  coverImage: "/tarot/cover-qulo.jpg",
  smokeVideo: "/tarot/duman.mp4",
  purpleSmokeVideo: "/tarot/duman-mor.mp4",
  tableVideo: "/tarot/masa.mp4",
  tablePoster: "/tarot/masa-poster.jpg",
  mediumVideo: "/tarot/falci.mp4",
  mediumPoster: "/tarot/falci-poster.jpg",
} as const;

export const SPREAD_POSITIONS: readonly SpreadPosition[] = [
  {
    id: "energy",
    order: 1,
    title: "Kalbinin Bugünkü Enerjisi",
    shortTitle: "1 · Kalbin",
    question: "Şu an aşka ve kısmete ne yayıyorsun?",
    mediumPrompt: "Derin bir nefes al… İlk kart kalbinin bugünkü frekansını açığa çıkarıyor.",
  },
  {
    id: "kismet",
    order: 2,
    title: "Karşına Çıkacak Kısmet",
    shortTitle: "2 · Kısmetin",
    question: "Hayatına girecek bağın ya da kişinin enerjisi ne?",
    mediumPrompt: "Şimdi ikinci kart… Sana doğru yürüyen kısmetin enerjisini birlikte açalım.",
  },
  {
    id: "sign",
    order: 3,
    title: "Sizi Birleştirecek İşaret",
    shortTitle: "3 · İşaret",
    question: "Aranızdaki çekimi ne ateşleyecek?",
    mediumPrompt: "Üçüncü kart yolda… İki kalbi aynı anda durduracak işareti gör.",
  },
  {
    id: "outcome",
    order: 4,
    title: "Yakın Kısmetin & Mesajın",
    shortTitle: "4 · Müjde",
    question: "Önümüzdeki dönemin aşk müjdesi ne?",
    mediumPrompt: "Son kart zamanı… Yakın dönemdeki aşk müjdeni kendi elinle aç.",
  },
] as const;

export const INTENTION_PRESETS: readonly IntentionPreset[] = [
  {
    id: "new-love",
    label: "Yeni bir kısmet bekliyorum",
    subtitle: "Hayatıma girecek doğru kişinin enerjisini görmek istiyorum.",
    closingHint: "Yeni tanışmalara kalbini açık tut; ilk izlenimden çok sohbetin derinliğine bak.",
  },
  {
    id: "someone",
    label: "Aklımdaki kişiyle uyumumuz",
    subtitle: "Kalbimi kurcalayan o bağın nereye evrileceğini merak ediyorum.",
    closingHint: "Belirsizliği varsayımla değil, net ve samimi bir soruyla çözmek bu bağa iyi gelir.",
  },
  {
    id: "surprise",
    label: "Aşkta sıradaki sürprizim",
    subtitle: "Yakın dönemde aşk hayatımda beni neyin beklediğini öğrenmek istiyorum.",
    closingHint: "Alışılmış rutinlerinin dışına çıktığın küçük bir an, büyük bir tesadüfe dönüşebilir.",
  },
] as const;

const CORE_CLASSIC_CARDS: readonly KismetTarotCard[] = [
  {
    id: "the-lovers",
    numeral: "VI",
    nameTr: "Aşıklar",
    nameEn: "The Lovers",
    imagePath: "/tarot/cards/the-lovers.jpg",
    arcana: "Majör Arkana",
    element: "Hava",
    astrology: "İkizler",
    keywords: ["Ruh Eşi Uyumu", "Bilinçli Seçim", "Derin Çekim"],
    essence: "İki kalbin sadece tesadüfle değil, ortak değerlerle ve gönüllü bir seçimle buluşması.",
    positions: {
      energy: "Kalbin artık yüzeysel oyalanmalara kapalı; gerçekten anlaşabileceğin, hem zihnini hem kalbini besleyen bir bağa hazırsın.",
      kismet: "Karşındaki enerji seninle aynı frekansta konuşan, kararlı ve değerleri net bir kişiyi işaret ediyor. Çekim iki taraflı hissedilecek.",
      sign: "Sizi birleştirecek işaret samimi bir sohbet anı: aynı anda aynı şeyi düşündüğünüzde aradaki buzlar saniyeler içinde eriyecek.",
      outcome: "Kalbinden geçen gerçek bir eşleşme kapıda. Ne istediğini bilen duruşun, seni tam olarak aradığın uyumla buluşturuyor.",
    },
    kismetTip: "Seçim yaparken sadece ilk heyecana değil, yanında ne kadar kendin olabildiğine kulak ver.",
    quloQuestionPrompt: "Bir ilişkide asla vazgeçmeyeceğin tek değer hangisi?",
  },
  {
    id: "wheel-of-fortune",
    numeral: "X",
    nameTr: "Kader Çarkı",
    nameEn: "Wheel of Fortune",
    imagePath: "/tarot/cards/wheel-of-fortune.jpg",
    arcana: "Majör Arkana",
    element: "Ateş",
    astrology: "Jüpiter",
    keywords: ["İlahi Zamanlama", "Sürpriz Kısmet", "Dönüm Noktası"],
    essence: "Aşk hayatında rüzgarın senin lehine dönmesi ve planlamadığın anda gelen kadersel bir karşılaşma.",
    positions: {
      energy: "Eski bir döngüyü kapatıyorsun. Beklemediğin bir anda gelen değişikliklere esnek kalman, kısmetinin önünü açıyor.",
      kismet: "Hiç hesapta olmayan bir günde, hiç ummadığın bir sohbetle hayatına girecek sürpriz bir kısmet enerjisi taşıyor.",
      sign: "Küçük bir tesadüf, iptal olan bir plan ya da son dakika kabul ettiğin bir davet sizi aynı yola çıkaracak.",
      outcome: "Şans senden yana dönüyor. Uzun süredir durgun hissediyorsan, aşk hayatında hızla hareketlenecek bereketli bir sayfa açılıyor.",
    },
    kismetTip: "Bu hafta plan dışı gelen bir davete ya da yeni bir sohbete 'neden olmasın' diye şans ver.",
    quloQuestionPrompt: "Sence en güzel tanışmalar planlı mı olur, yoksa tamamen tesadüf mü?",
  },
  {
    id: "the-star",
    numeral: "XVII",
    nameTr: "Yıldız",
    nameEn: "The Star",
    imagePath: "/tarot/cards/the-star.jpg",
    arcana: "Majör Arkana",
    element: "Hava",
    astrology: "Kova",
    keywords: ["Kalp Şifası", "Saf Umut", "Dileğin Kabulü"],
    essence: "Geçmiş kırgınlıkların dinmesi, yeniden güven duymak ve içten dilediğin aşkın sana yaklaşması.",
    positions: {
      energy: "Yorucu deneyimlerin ardından durulmuş, kendi ışığını yeniden fark eden sakin ve çok çekici bir ruh halindesin.",
      kismet: "Sana huzur veren, oyun oynamayan, şeffaf ve yanında nefes alabildiğin nazik bir insan enerjisi yaklaşıyor.",
      sign: "İkinizin de maskesiz, olduğu gibi konuştuğu o rahat ilk diyalog kalbinde 'bu farklı' hissini uyandıracak.",
      outcome: "İçinden geçen güzel bir dilek karşılık buluyor. Aşkta hem şifa hem de uzun zamandır özlediğin o duru mutluluk geliyor.",
    },
    kismetTip: "Geçmişin tedirginliğini yeni bir hikâyeye taşıma; bugün bambaşka bir sayfa.",
    quloQuestionPrompt: "Birinin yanında kendini gerçekten güvende hissetmeni sağlayan küçük detay nedir?",
  },
  {
    id: "the-sun",
    numeral: "XIX",
    nameTr: "Güneş",
    nameEn: "The Sun",
    imagePath: "/tarot/cards/the-sun.jpg",
    arcana: "Majör Arkana",
    element: "Ateş",
    astrology: "Güneş",
    keywords: ["Açık Kısmet", "Neşe & Sıcaklık", "Netlik"],
    essence: "Tarot'un en parlak mutluluk kartı: gizlisiz saklısız, kahkaha dolu ve enerji veren bir birliktelik.",
    positions: {
      energy: "Doğal sıcaklığın ve gülümsemen şu an çevrene mıknatıs gibi etki ediyor. Kendin olduğun an en parlak halindesin.",
      kismet: "Hayata pozitif bakan, esprili, duygularını saklamadan açıkça gösteren güneş gibi biri kısmet alanında parlıyor.",
      sign: "Kahkahaların havada uçuştuğu, zamanın nasıl geçtiğini anlamadığınız samimi bir ilk konuşma aranızdaki kıvılcımı yakacak.",
      outcome: "Kısmetin sonuna kadar açık! Belirsizlikler dağılıyor; yerini gururla sahipleneceğiniz canlı ve neşeli bir dönem alıyor.",
    },
    kismetTip: "Duygularını gizleme; açık sözlülüğün ve neşen doğru kişiyi kendine çekecek.",
    quloQuestionPrompt: "Sıradan bir günü bir anda unutulmaz yapan şey senin için nedir?",
  },
  {
    id: "the-empress",
    numeral: "III",
    nameTr: "İmparatoriçe",
    nameEn: "The Empress",
    imagePath: "/tarot/cards/the-empress.jpg",
    arcana: "Majör Arkana",
    element: "Toprak",
    astrology: "Venüs",
    keywords: ["Yüksek Cazibe", "Bolluk", "Şefkatli Aşk"],
    essence: "Venüs'ün bereketi: kendi değerini bilmek, yoğun ilgi görmek ve sıcak, besleyici bir sevgi yaşamak.",
    positions: {
      energy: "Özgüvenin ve çekiciliğin zirvede. Kendine gösterdiğin özen, dışarıdan bakıldığında hemen hissedilen bir aura yaratıyor.",
      kismet: "Seni gerçekten şımartmak isteyen, ilgisini ve şefkatini esirgemeyen, değer bilen olgun bir partner enerjisi görünüyor.",
      sign: "Güzel bir yemek, keyifli bir mekân ya da zevkli bir sohbet paylaşımı ikinizi hızla birbirinize yakınlaştıracak.",
      outcome: "Aşkta bolluk ve konfor dönemi başlıyor. İlgi gören, sevilen ve emek karşılığı alan bereketli bir bağ filizleniyor.",
    },
    kismetTip: "Standartlarını düşürme; kendine verdiğin değer, hayatına girecek sevginin kalitesini belirler.",
    quloQuestionPrompt: "Sana değer verildiğini en çok hangi küçük jestten anlarsın?",
  },
  {
    id: "the-world",
    numeral: "XXI",
    nameTr: "Dünya",
    nameEn: "The World",
    imagePath: "/tarot/cards/the-world.jpg",
    arcana: "Majör Arkana",
    element: "Toprak",
    astrology: "Satürn",
    keywords: ["Tamamlanma", "Doğru Eşleşme", "Yeni Ufuk"],
    essence: "Eksik parçanın yerine oturması; hem birey olarak bütün kalıp hem de iki kişilik harika bir dünya kurmak.",
    positions: {
      energy: "Artık neyi isteyip neyi istemediğini çok iyi biliyorsun. Bu olgunluk seni yarım hikâyelerden koruyup tam bir bağa taşıyor.",
      kismet: "Farklı bir şehirden, farklı bir çevreden ya da ufkunu genişletecek vizyonlu birinden gelen güçlü bir kısmet söz konusu.",
      sign: "Seyahat hayalleri, ortak hedefler veya hayata bakış açınızdaki şaşırtıcı uyum sizi tek potada buluşturacak.",
      outcome: "Aradığın o 'tamam, aradığım kişi bu' hissi yaklaşıyor. Birlikte yeni yerler ve yeni anılar biriktireceğiniz bir dönem doğuyor.",
    },
    kismetTip: "Alışılmış çevrenin dışındaki insanlara da kulak ver; kısmetin ufkunu büyüten bir yerde olabilir.",
    quloQuestionPrompt: "İki kişi birlikte ilk kez nereye gitse birbirini en hızlı tanır?",
  },
  {
    id: "the-hierophant",
    numeral: "V",
    nameTr: "Aziz",
    nameEn: "The Hierophant",
    imagePath: "/tarot/cards/the-hierophant.jpg",
    arcana: "Majör Arkana",
    element: "Toprak",
    astrology: "Boğa",
    keywords: ["Ciddi Niyet", "Güven", "Kalıcı Bağ"],
    essence: "Gelip geçici heveslerden uzak, sözünün arkasında duran, güvene ve sadakate dayalı bir birliktelik.",
    positions: {
      energy: "Gönlün artık sağlam temelli, adı konmuş ve geleceğe güvenle bakabileceğin gerçek bir birliktelik arıyor.",
      kismet: "Sözüne güvenilir, aile ve bağlılık değerlerine önem veren, niyetini ilk günden belli eden oturaklı biri kısmetinde.",
      sign: "Aynı ahlaki çizgide ve benzer yaşam hedeflerinde buluştuğunuzu fark ettiğiniz an aranızda güçlü bir güven doğacak.",
      outcome: "Ciddiyet ve istikrar müjdesi. Kısa süreli belirsizlikler yerine, uzun vadeli ve gönlü rahat bir ilişki şekilleniyor.",
    },
    kismetTip: "Niyetini baştan net koymaktan çekinme; bu netlik yalnız gerçekten hazır olanı sana yaklaştırır.",
    quloQuestionPrompt: "Bir ilişkide güveni en hızlı inşa eden davranış hangisi?",
  },
  {
    id: "strength",
    numeral: "VIII",
    nameTr: "Güç",
    nameEn: "Strength",
    imagePath: "/tarot/cards/strength.jpg",
    arcana: "Majör Arkana",
    element: "Ateş",
    astrology: "Aslan",
    keywords: ["Tutkulu Sadakat", "Nazik Cesaret", "İçten Çekim"],
    essence: "Yumuşak bir kalple taşınan büyük bir tutku; birbirini yormadan besleyen cesur ve sadık bir aşk.",
    positions: {
      energy: "Hem güçlü duruşun hem de sıcak kalbin bir arada. Kırılmaktan korkmadan sevgiye yer açabilecek olgun bir cesaretesin.",
      kismet: "Karizmatik, korumacı ama bir o kadar da anlayışlı ve sabırlı bir partner enerjisi kısmetinde belirdi.",
      sign: "Zor bir konuyu sakince ve empatiyle konuşabildiğiniz o an, aranızdaki tutkuyu daha da derinleştirecek.",
      outcome: "Hem heyecanı hem sadakati yüksek, kolay sarsılmayan güçlü bir bağ kurma zamanı. Kalbinin cesareti ödüllendiriliyor.",
    },
    kismetTip: "İlk adımı atmaktan ya da merak ettiğini sormaktan çekinme; zarif cesaret her kapıyı açar.",
    quloQuestionPrompt: "Aşkta seni daha çok ne etkiler: büyük jestler mi, zor günde sessizce yanında durmak mı?",
  },
  {
    id: "ace-of-cups",
    numeral: "I",
    nameTr: "Kupa Ası",
    nameEn: "Ace of Cups",
    imagePath: "/tarot/cards/ace-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Su Başlangıcı",
    keywords: ["Yeni Aşk", "Taşan Duygu", "İlk Kıvılcım"],
    essence: "Kalbin yeniden çarpmaya başlaması: taze, saf ve heyecan verici bir aşk hikâyesinin ilk sayfası.",
    positions: {
      energy: "Kalbin taze bir başlangıca hazır. İçinde yeniden heyecan duymaya ve sevilmeye açılan tertemiz bir kapı var.",
      kismet: "Duygusal zekâsı yüksek, içten ve sana ilk konuşmadan itibaren sıcaklık hissettirecek yepyeni bir tanışma geliyor.",
      sign: "Beklenmedik samimi bir mesaj ya da içini ısıtan tek bir iltifat, aranızdaki duygusal akışı anında başlatacak.",
      outcome: "Yepyeni bir aşkın müjdesi! Kupan taşmak üzere; kalbine iyi gelecek tatlı bir heyecan çok yakında kapını çalıyor.",
    },
    kismetTip: "Yeni bir duygu kıpırtısı hissettiğinde hemen frene basma; akışa küçük bir alan aç.",
    quloQuestionPrompt: "Birinden gerçekten hoşlanmaya başladığını kendinde ilk hangi histen anlarsın?",
  },
  {
    id: "two-of-cups",
    numeral: "II",
    nameTr: "Kupa İkilisi",
    nameEn: "Two of Cups",
    imagePath: "/tarot/cards/two-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Venüs · Yengeç",
    keywords: ["Karşılıklı Aşk", "Eşit Uyum", "İki Kalp"],
    essence: "Tarot'un klasik karşılıklı beğeni ve partnerlik kartı: birinin adımına diğerinin aynı hevesle karşılık vermesi.",
    positions: {
      energy: "Tek taraflı çabaları geride bıraktın; artık verdiğin kadar değer göreceğin dengeli bir paylaşım istiyorsun.",
      kismet: "Seni gördüğü ve tanıdığı anda aynı hevesi hissedecek, göz göze geldiğinde anlaşabileceğin dengin bir kısmet.",
      sign: "Karşılıklı soru sorup gerçekten dinlediğiniz o eşit sohbet, ikinize de 'işte aradığım uyum' dedirtecek.",
      outcome: "Karşılıklı çekim ve güzel bir başlangıç! İki tarafın da aynı heyecanla istediği, dengeli ve romantik bir eşleşme doğuyor.",
    },
    kismetTip: "Sana gerçekten merak duyup emek veren kişiye dikkat et; karşılıklı uyum orada parlıyor.",
    quloQuestionPrompt: "İlk buluşmada aradaki kimyanın tuttuğunu sana en net ne gösterir?",
  },
  {
    id: "three-of-cups",
    numeral: "III",
    nameTr: "Kupa Üçlüsü",
    nameEn: "Three of Cups",
    imagePath: "/tarot/cards/three-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Merkür · Yengeç",
    keywords: ["Sosyal Kısmet", "Neşeli Tanışma", "Kutlama"],
    essence: "Arkadaş çevresi, ortak bir etkinlik ya da neşeli bir sohbet ortamından filizlenen sıcak bir yakınlaşma.",
    positions: {
      energy: "Sosyal, paylaşımcı ve neşeli bir frekanstasın. İnsanlarla kolay kaynaşan bu halin yeni kapılar aralıyor.",
      kismet: "Ortak arkadaşlar, sevdiğin bir etkinlik ya da neşeli bir topluluk üzerinden karşına çıkacak cana yakın biri.",
      sign: "Birlikte güldüğünüz ortak bir şaka veya arkadaş ortamındaki doğal bir sohbet sizi ikili bir hikâyeye taşıyacak.",
      outcome: "Keyifli buluşmalar ve kutlamaya değer güzel haberler yakında. Aşk hayatın eğlenceli ve hafif bir enerjiyle canlanıyor.",
    },
    kismetTip: "Sevdiğin insanlarla dışarı çıkacağın davetleri geri çevirme; kısmetin neşeli bir ortamda bekliyor.",
    quloQuestionPrompt: "Hafta sonunu ideal şekilde geçirmenin yolu kalabalık bir ortam mı, sakin bir baş başalık mı?",
  },
  {
    id: "six-of-cups",
    numeral: "VI",
    nameTr: "Kupa Altılısı",
    nameEn: "Six of Cups",
    imagePath: "/tarot/cards/six-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Güneş · Akrep",
    keywords: ["Tanıdık Sıcaklık", "Saf Samimiyet", "Tatlı Dönüş"],
    essence: "Yıllardır tanıyormuşsun gibi hissettiren çocuksu bir rahatlık ya da geçmişten gelen sıcak bir selam.",
    positions: {
      energy: "Gösterişten uzak, masum, içten ve gerçekten kalbe dokunan samimi bir sevgiye özlem duyuyorsun.",
      kismet: "Ya daha önce yollarının kesiştiği biri ya da ilk dakikada 'sanki yıllardır tanıyorum' diyeceğin çok tanıdık bir ruh.",
      sign: "Ortak çocukluk anıları, sevilen eski bir şarkı ya da içten bir nostalji sohbeti kalplerinizi hızla yakınlaştıracak.",
      outcome: "İçini ısıtan, yargısız ve güven veren tatlı bir yakınlaşma geliyor. Aşkta oyun değil, gerçek samimiyet kazanıyor.",
    },
    kismetTip: "Birinin yanında kasılmadan çocuk gibi gülebiliyorsan, o işareti sakın hafife alma.",
    quloQuestionPrompt: "Seni bir anda çocukluğundaki huzurlu anlara götüren detay nedir?",
  },
  {
    id: "nine-of-cups",
    numeral: "IX",
    nameTr: "Kupa Dokuzlusu",
    nameEn: "Nine of Cups",
    imagePath: "/tarot/cards/nine-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Jüpiter · Balık",
    keywords: ["Dilek Kartı", "Kalp Tatmini", "Keyifli Aşk"],
    essence: "Tarot'un meşhur dilek kartı: aşkta gönlünden geçenin sana doğru yol alması ve duygusal doyum.",
    positions: {
      energy: "Kendi hayatından keyif almayı öğrendiğin bu dönem, dışarıya muhtaç değil; paylaşmaya hazır çok çekici bir enerji yayıyor.",
      kismet: "Listendeki o ince kriterlere şaşırtıcı biçimde uyan, seninle hayatın tadını çıkarmayı bilen biri yaklaşıyor.",
      sign: "İkinizin de küçük keyiflere düşkün olması ve hayattan tat alma biçiminizin örtüşmesi aranızdaki bağı hızlandıracak.",
      outcome: "Dilek kartı açıldı! Aşkta gönlünden geçen o güzel his gerçeğe dönüşmeye çok yakın; keyfini çıkaracağın bir dönem başlıyor.",
    },
    kismetTip: "Kalbini gerçekten neyin mutlu ettiğini netleştir; evren net niyetleri sever.",
    quloQuestionPrompt: "Hayatta küçük ama vazgeçemediğin en büyük keyfin hangisi?",
  },
  {
    id: "ten-of-cups",
    numeral: "X",
    nameTr: "Kupa Onlusu",
    nameEn: "Ten of Cups",
    imagePath: "/tarot/cards/ten-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Mars · Balık",
    keywords: ["Huzurlu Yuva", "Kalıcı Mutluluk", "Gökkuşağı"],
    essence: "Fırtınaların ardından açan gökkuşağı: derin duygusal huzur, aidiyet ve uzun soluklu mutluluk.",
    positions: {
      energy: "Kalbin artık drama değil huzur istiyor. Eve döner gibi rahat hissedebileceğin gerçek bir limana hazırsın.",
      kismet: "Sıcakkanlı, aile ve huzur değerlerini benimseyen, yanında fırtınaların dindiği güven dolu bir kısmet enerjisi.",
      sign: "Aynı sessizlikte bile rahat kalabildiğiniz, birbirinizi yormadan anladığınız an bu bağın kalıcılığını gösterecek.",
      outcome: "Gökkuşağı enerjisi seninle! Uzun vadeli huzur, karşılıklı sadakat ve kalbinin tamamen tatmin olacağı mutlu bir birliktelik müjdesi.",
    },
    kismetTip: "Heyecanı yoran kaosla karıştırma; gerçek kısmet hem kalbini çarptırır hem zihnini dinlendirir.",
    quloQuestionPrompt: "Senin için 'ev gibi hissettiren' bir ilişkinin en önemli işareti nedir?",
  },
  {
    id: "knight-of-cups",
    numeral: "ŞÖVALYE",
    nameTr: "Kupa Şövalyesi",
    nameEn: "Knight of Cups",
    imagePath: "/tarot/cards/knight-of-cups.jpg",
    arcana: "Kısmet Serisi",
    element: "Su",
    astrology: "Romantik Haberci",
    keywords: ["Romantik Adım", "Tatlı Teklif", "Zarif İlgi"],
    essence: "Sana doğru elinde kupasıyla gelen romantik bir haberci: zarif bir mesaj, ince bir jest ya da aşk itirafı.",
    positions: {
      energy: "Romantik, hayal gücü yüksek ve ince detaylara değer veren bir ruh halindesin; kalbin güzel sözlere ve nezakete açık.",
      kismet: "Duygularını zarifçe ifade eden, sana özenli davranan, romantik sürprizler yapmayı seven ince ruhlu biri görünüyor.",
      sign: "Beklemediğin bir anda gelecek özenli bir mesaj ya da yaratıcı bir buluşma teklifi yüzünde kocaman bir gülümseme bırakacak.",
      outcome: "Romantik bir adım kapıda! Uzaktan bakan ya da yeni tanışacağın biri cesaretini toplayıp kalbine doğru net bir hamle yapacak.",
    },
    kismetTip: "İnce düşünülmüş küçük adımları fark et ve karşılık vererek cesaretlendir.",
    quloQuestionPrompt: "Sence bugüne kadar duyabileceğin en zarif ilk buluşma fikri nedir?",
  },
  {
    id: "four-of-wands",
    numeral: "IV",
    nameTr: "Değnek Dörtlüsü",
    nameEn: "Four of Wands",
    imagePath: "/tarot/cards/four-of-wands.jpg",
    arcana: "Kısmet Serisi",
    element: "Ateş",
    astrology: "Venüs · Koç",
    keywords: ["Kutlama Kapısı", "Güvenli Temel", "Kavuşma"],
    essence: "Çiçekli kemerin altından geçmek: heyecanla güvenin buluştuğu, kutlamaya değer sağlam bir yeni dönem.",
    positions: {
      energy: "İçinde hem yeni bir heyecana hem de sağlam bir düzene yer açan dengeli, enerjik ve misafirperver bir ışık var.",
      kismet: "Seni çevresiyle gururla tanıştıracak, hayatına neşe ve güven katacak açık yürekli bir partner enerjisi belirdi.",
      sign: "Birlikte katılacağınız keyifli bir akşam ya da ortak bir başarıyı kutladığınız an, bağınızı bir üst seviyeye taşıyacak.",
      outcome: "Kutlama zamanı! Aşkta sağlam bir temelin atıldığı, sıcak kavuşmaların ve yüz güldüren gelişmelerin yaşanacağı bir süreç başlıyor.",
    },
    kismetTip: "Güzel gelişmeleri erteleme; kalbini mutlu eden küçük başlangıçları kutlamaya izin ver.",
    quloQuestionPrompt: "Sevdiğin biriyle en keyifli kutlama akşamı nasıl geçer?",
  },
];

const ELEMENTS: readonly TarotElement[] = ["Su", "Ateş", "Hava", "Toprak"];
const ASTROLOGY_BY_ELEMENT: Record<TarotElement, readonly string[]> = {
  Su: ["Venüs · Balık", "Ay · Yengeç", "Neptün · Akrep", "Jüpiter · Balık"],
  Ateş: ["Venüs · Aslan", "Güneş · Koç", "Jüpiter · Yay", "Mars · Aslan"],
  Hava: ["Venüs · Terazi", "Merkür · İkizler", "Uranüs · Kova", "Ay · Terazi"],
  Toprak: ["Venüs · Boğa", "Satürn · Oğlak", "Merkür · Başak", "Güneş · Boğa"],
};

const KEYWORD_SETS: readonly (readonly [string, string, string])[] = [
  ["Kadersel Çekim", "İnce Uyum", "Kalp Açılımı"],
  ["Sürpriz İşaret", "Sıcak Kıvılcım", "Doğru An"],
  ["Ruhsal Yakınlık", "Samimi Sohbet", "Güven"],
  ["Romantik Dönüş", "Şifa", "Açık Kısmet"],
  ["Derin Merak", "Karşılıklı İlgi", "Huzur"],
  ["Cesur Adım", "Tatlı Tesadüf", "Yeni Sayfa"],
  ["Kalıcı Bağ", "Bolluk", "İçtenlik"],
  ["Sezgisel Uyum", "Neşeli Buluşma", "Netlik"],
];

const QULO_QUESTIONS: readonly string[] = [
  "Birini ilk kez tanırken cevabını en çok merak ettiğin soru ne?",
  "Aşkta küçük bir tesadüfe mi yoksa bilinçli seçime mi daha çok inanırsın?",
  "Karşındaki insanın tek bir cümlesiyle kalbini kazanması için ne söylemesi gerekir?",
  "İlk buluşmada sessizlik olduğunda rahat mısındır, yoksa sohbet hiç durmamalı mı?",
  "Bir ilişkide en hızlı güven veren küçük alışkanlık sence hangisi?",
  "Planlı bir akşam yemeği mi, son dakika karar verilen gece yürüyüşü mü?",
  "Aynı şarkıda buluşmak mı, aynı espriye gülmek mi daha güçlü bir bağ kurar?",
  "Seni gerçekten dinlediğini birinin hangi davranışından hemen anlarsın?",
  "Aşkta yavaş yavaş tanımak mı, ilk anda yüksek enerji hissetmek mi sana daha yakın?",
  "Sence bir ilişkinin uzun sürmesini sağlayan gizli sırrı nedir?",
  "Hayatına girecek kişinin mutlaka paylaşmasını istediğin tek tutkun ne?",
  "Bir mesajı okuduğunda yüzünde istemsiz gülümseme bırakan şey nedir?",
];

const KISMET_TIPS: readonly string[] = [
  "İlk kıvılcımı aceleye getirme; karşılıklı merakın doğal akışına alan aç.",
  "Aklına takılanı içinde tutmak yerine zarif ve açık bir soruyla dile getir.",
  "Alışılmış çevrenin dışındaki küçük bir sohbet büyük bir kısmete dönüşebilir.",
  "Sana gerçekten zaman ve dikkat ayıran kişinin enerjisini hafife alma.",
  "Geçmişin gölgesini bugünkü temiz sayfaya taşıma; bu hikâye bambaşka.",
  "Kalbinin ısındığı küçük detayları fark et; doğru eşleşme ince işaretlerle gelir.",
  "Kendi çizgini ve standartlarını koruduğun anda doğru frekans seni bulur.",
  "Bu dönem gelen samimi bir davete veya beklenmedik bir mesaja şans ver.",
];

const ENERGY_TEMPLATES = [
  (n: string, e: string) => `${n} enerjisi bugün kalbinde belirgin: ${e.toLowerCase()} teması, etrafına doğal ve mıknatıs gibi bir çekicilik yayıyor.`,
  (n: string, e: string) => `İç dünyanda ${n.toLowerCase()} sembolü parlıyor. ${e} arayışın seni yüzeysel bağlardan koruyup gerçek bir uyuma hazırlıyor.`,
  (n: string, e: string) => `Kalbin ${n.toLowerCase()} frekansında durulmuş durumda; ${e.toLowerCase()} hissi sana hem huzur hem de yeni bir heyecan veriyor.`,
  (n: string, e: string) => `Bugün ${n} kartının ışığını taşıyorsun: ${e.toLowerCase()} enerjisiyle kendi değerini bilen, sıcak ve açık bir duruş sergiliyorsun.`,
];

const KISMET_TEMPLATES = [
  (n: string, e: string) => `Karşına çıkacak kişi ${n.toLowerCase()} sembolünü hayatına taşıyacak: ${e.toLowerCase()} duygusunu ilk sohbetten itibaren hissettiren biri yaklaşıyor.`,
  (n: string, e: string) => `Kısmet alanında ${n} belirdi. Bu enerji, ${e.toLowerCase()} vaadiyle gelen; niyeti net, samimi ve yanında kasılmayacağın birine işaret ediyor.`,
  (n: string, e: string) => `Yaklaşan bağın anahtarı ${n.toLowerCase()}: seni gerçekten merak eden, ${e.toLowerCase()} hissini karşılıklı yaşatacak dengin bir ruh yolda.`,
  (n: string, e: string) => `${n} enerjisi taşıyan bir karşılaşma görünüyor; ${e.toLowerCase()} odaklı, oyun oynamayan ve kalbini yormayan sıcak bir tanışma kapıda.`,
];

const SIGN_TEMPLATES = [
  (n: string, e: string) => `Sizi birleştirecek işaret ${n.toLowerCase()} anında gizli: ${e.toLowerCase()} temasını hatırlatan küçük bir tesadüf aranızdaki buzları anında eritecek.`,
  (n: string, e: string) => `İkinizin aynı anda gülümsediği o ${n.toLowerCase()} detayı bağın fitilini ateşliyor; ${e.toLowerCase()} hissi iki tarafta da aynı anda uyanacak.`,
  (n: string, e: string) => `Beklemediğin bir mesaj ya da ${n.toLowerCase()} çağrışımlı bir sohbet konusu sizi uzun süre konuşmaya bağlayacak — ${e.toLowerCase()} enerjisi hemen fark edilecek.`,
  (n: string, e: string) => `${n} sembolünün gösterdiği işaret çok net: ${e.toLowerCase()} üzerine kurulan dürüst bir diyalog aranızdaki çekimi hızla derinleştirecek.`,
];

const OUTCOME_TEMPLATES = [
  (n: string, e: string) => `Yakın dönem aşk müjden ${n}: ${e.toLowerCase()} enerjisi hayatında somutlaşıyor; kalbine iyi gelecek sıcak ve umut dolu bir sayfa açılıyor.`,
  (n: string, e: string) => `${n} kartı açılımı umutla mühürlüyor. ${e} artık uzak bir ihtimal değil; doğru zamanlamayla gönlünden geçen uyum sana doğru akıyor.`,
  (n: string, e: string) => `Önümüzdeki günlerde ${n.toLowerCase()} etkisi güçleniyor: belirsizliklerin dağıldığı, ${e.toLowerCase()} duygusunun ön plana çıktığı tatlı gelişmeler yolda.`,
  (n: string, e: string) => `Kısmet rüzgarı ${n.toLowerCase()} yönünden esiyor; ${e.toLowerCase()} temalı, yüzünde içten bir tebessüm bırakacak güzel bir yakınlaşma seni bekliyor.`,
];

const CHAPTER_EDITIONS: readonly {
  prefix: string;
  suffixId: string;
  arcana: TarotArcana;
  codePrefix: string;
  elementShift: number;
  flavorLead: string;
}[] = [
  {
    prefix: "Hilal",
    suffixId: "hilal",
    arcana: "Hilal Fazı",
    codePrefix: "H",
    elementShift: 1,
    flavorLead: "Gece sezgisi ve gizli çekimle",
  },
  {
    prefix: "Güneş",
    suffixId: "gunes",
    arcana: "Güneş Fazı",
    codePrefix: "G",
    elementShift: 2,
    flavorLead: "Açık niyet ve sıcak netlikle",
  },
  {
    prefix: "Ametist",
    suffixId: "ametist",
    arcana: "Ametist Fazı",
    codePrefix: "A",
    elementShift: 3,
    flavorLead: "Kadersel zamanlama ve derin uyumla",
  },
];

function buildArchetypeCard(seed: TarotArchetypeSeed, idx: number): KismetTarotCard {
  const element = ELEMENTS[idx % ELEMENTS.length];
  const astroList = ASTROLOGY_BY_ELEMENT[element];
  const astrology = astroList[idx % astroList.length];
  const keywords = KEYWORD_SETS[idx % KEYWORD_SETS.length];
  const rawEssence = seed.essence.endsWith(".") ? seed.essence : `${seed.essence}.`;
  const essence =
    rawEssence.length < 24
      ? `${seed.nameTr} enerjisi: ${rawEssence.replace(/\.$/, "")} — aşkta özel bir kısmet işareti.`
      : rawEssence;

  return {
    id: seed.slug,
    numeral: `K·${String(idx + 1).padStart(2, "0")}`,
    nameTr: seed.nameTr,
    nameEn: seed.nameTr,
    imagePath: seed.imagePath,
    arcana: "Kısmet Serisi",
    element,
    astrology,
    keywords,
    essence,
    positions: {
      energy: ENERGY_TEMPLATES[idx % ENERGY_TEMPLATES.length](seed.nameTr, seed.essence),
      kismet: KISMET_TEMPLATES[(idx + 1) % KISMET_TEMPLATES.length](seed.nameTr, seed.essence),
      sign: SIGN_TEMPLATES[(idx + 2) % SIGN_TEMPLATES.length](seed.nameTr, seed.essence),
      outcome: OUTCOME_TEMPLATES[(idx + 3) % OUTCOME_TEMPLATES.length](seed.nameTr, seed.essence),
    },
    kismetTip: KISMET_TIPS[idx % KISMET_TIPS.length],
    quloQuestionPrompt: QULO_QUESTIONS[idx % QULO_QUESTIONS.length],
  };
}

function buildFull600Deck(): readonly KismetTarotCard[] {
  const baseArchetypeCards = EXTRA_ARCHETYPES.map((seed, idx) => buildArchetypeCard(seed, idx));
  const combinedBase: KismetTarotCard[] = [...CORE_CLASSIC_CARDS, ...baseArchetypeCards];
  // 16 + 143 = 159 base cards. Add 441 distinct mystical chapter editions -> exact 600 unique cards!
  const editions: KismetTarotCard[] = [];
  const TARGET_TOTAL = 600;
  let seq = 0;

  for (let edIdx = 0; edIdx < CHAPTER_EDITIONS.length && combinedBase.length + editions.length < TARGET_TOTAL; edIdx++) {
    const ed = CHAPTER_EDITIONS[edIdx];
    for (let i = 0; i < combinedBase.length && combinedBase.length + editions.length < TARGET_TOTAL; i++) {
      const base = combinedBase[i];
      const baseElemIdx = ELEMENTS.indexOf(base.element);
      const element = ELEMENTS[(baseElemIdx + ed.elementShift) % ELEMENTS.length];
      const astroList = ASTROLOGY_BY_ELEMENT[element];
      const astrology = astroList[(seq + i) % astroList.length];
      const keywords = KEYWORD_SETS[(seq + edIdx * 3) % KEYWORD_SETS.length];
      const editionName = `${ed.prefix} · ${base.nameTr}`;
      const cleanEssence = base.essence.replace(/\.$/, "");

      editions.push({
        id: `${base.id}-${ed.suffixId}`,
        numeral: `${ed.codePrefix}·${String(i + 1).padStart(2, "0")}`,
        nameTr: editionName,
        nameEn: `${ed.prefix} ${base.nameEn}`,
        imagePath: base.imagePath,
        arcana: ed.arcana,
        element,
        astrology,
        keywords,
        essence: `${ed.flavorLead} gelen ${base.nameTr.toLowerCase()} enerjisi: ${cleanEssence.toLowerCase()}.`,
        positions: {
          energy: `${ed.flavorLead} kalbinde ${base.nameTr.toLowerCase()} ışığı yükseliyor. ${base.positions.energy}`,
          kismet: `${ed.prefix} fazında açılan ${base.nameTr}: ${base.positions.kismet}`,
          sign: `${ed.flavorLead} beliren işaret ${base.nameTr.toLowerCase()} temasını taşıyor. ${base.positions.sign}`,
          outcome: `${ed.prefix} döngüsünde ${base.nameTr} müjdesi: ${base.positions.outcome}`,
        },
        kismetTip: KISMET_TIPS[(seq + 5) % KISMET_TIPS.length],
        quloQuestionPrompt: QULO_QUESTIONS[(seq + 4) % QULO_QUESTIONS.length],
      });
      seq++;
    }
  }

  return [...combinedBase, ...editions];
}

export const KISMET_DECK: readonly KismetTarotCard[] = buildFull600Deck();

const SEEN_STORAGE_KEY = "qulo_kismet_tarot_seen_v2";

/** Tarayıcıda kriptografik veya güvenli Fisher-Yates karıştırması. */
export function shuffleDeck<T>(items: readonly T[], rng?: () => number): T[] {
  const copy = [...items];
  const nextFloat = (): number => {
    if (rng) return rng();
    if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") {
      const buf = new Uint32Array(1);
      globalThis.crypto.getRandomValues(buf);
      return buf[0] / 0x100000000;
    }
    return Math.random();
  };

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextFloat() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 600 kartlık havuzdan daha önce görülmemiş (ve benzersiz görselli!) masa kartlarını seçer.
 * Kullanıcı art arda onlarca açılım yapsa da taze kartlar görmeye devam eder.
 */
export function drawFreshTableCards(count = 9): KismetTarotCard[] {
  let seenIds = new Set<string>();
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) seenIds = new Set(parsed.filter((x) => typeof x === "string"));
    }
  } catch {
    // storage erişilemezse devam et
  }

  let pool = KISMET_DECK.filter((c) => !seenIds.has(c.id));
  if (pool.length < count * 2) {
    // 600 kartlık döngü tamamlanınca geçmişi temizle
    try {
      localStorage.removeItem(SEEN_STORAGE_KEY);
    } catch {
      // ignore
    }
    pool = [...KISMET_DECK];
  }

  // Aynı 4'lü açılımda aynı görselin iki kez çıkmaması için benzersiz imagePath garantisi
  const shuffled = shuffleDeck(pool);
  const picked: KismetTarotCard[] = [];
  const usedImages = new Set<string>();
  for (const card of shuffled) {
    if (usedImages.has(card.imagePath)) continue;
    usedImages.add(card.imagePath);
    picked.push(card);
    if (picked.length >= count) break;
  }
  return picked;
}

export function rememberDrawnCards(cardIds: readonly string[]): void {
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    const prev: string[] = raw ? JSON.parse(raw) : [];
    const merged = Array.from(new Set([...prev, ...cardIds])).slice(-580);
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // storage kapalıysa sessiz geç
  }
}

const ELEMENT_NOTES: Record<TarotElement, string> = {
  Su: "Su baskın: duygusal derinlik, romantizm ve kalpten sezgi bu açılımın merkezinde.",
  Ateş: "Ateş baskın: yüksek çekim, hızlı gelişmeler, cesur adımlar ve güçlü bir kıvılcım öne çıkıyor.",
  Hava: "Hava baskın: zihinsel uyum, akıcı sohbet, net iletişim ve bilinçli seçim bağın anahtarı.",
  Toprak: "Toprak baskın: güven, sadakat, gerçekçi niyet ve uzun vadeli sağlam bir temel parlıyor.",
};

export function buildSpreadSynthesis(
  spread: readonly DrawnSpreadCard[],
  intention: IntentionPreset,
): SpreadSynthesis {
  const elementCounts: Record<TarotElement, number> = {
    Su: 0,
    Ateş: 0,
    Hava: 0,
    Toprak: 0,
  };

  let majorCount = 0;
  for (const item of spread) {
    elementCounts[item.card.element] += 1;
    if (item.card.arcana === "Majör Arkana" || item.card.arcana === "Ametist Fazı") {
      majorCount += 1;
    }
  }

  const dominantElement = (Object.entries(elementCounts) as [TarotElement, number][]).sort(
    (a, b) => b[1] - a[1],
  )[0][0];

  const destinyLevel: SpreadSynthesis["destinyLevel"] =
    majorCount >= 3
      ? "Yüksek Kadersel Akış"
      : majorCount >= 1
        ? "Dengeli Kısmet Enerjisi"
        : "Kalpten Gelen Yakınlaşma";

  const first = spread[0]?.card;
  const second = spread[1]?.card;
  const fourth = spread[3]?.card;

  const headline =
    majorCount >= 3
      ? "Kısmetin Güçlü Bir Dönüm Noktasında"
      : dominantElement === "Su"
        ? "Kalpten Kalbe Akan Romantik Bir Uyum"
        : dominantElement === "Ateş"
          ? "Sürpriz ve Kıvılcım Dolu Bir Aşk Dönemi"
          : dominantElement === "Hava"
            ? "Zihninle Kalbinin Aynı Kişide Buluşması"
            : "Güven ve Huzurla Büyüyen Kalıcı Kısmet";

  const summary =
    first && second && fourth
      ? `${first.nameTr} enerjisiyle kalbini açarken, ${second.nameTr} seninle uyumlu bir kısmeti işaret ediyor. Açılımı taçlandıran ${fourth.nameTr} ise yakın dönemde ${fourth.keywords[0].toLowerCase()} ve ${fourth.keywords[1].toLowerCase()} enerjisini müjdeliyor. ${intention.closingHint}`
      : intention.closingHint;

  return {
    headline,
    summary,
    dominantElement,
    dominantElementNote: ELEMENT_NOTES[dominantElement],
    majorCount,
    destinyLevel,
    elementCounts,
    featuredQuestion: second?.quloQuestionPrompt ?? first?.quloQuestionPrompt ?? KISMET_DECK[0].quloQuestionPrompt,
  };
}
