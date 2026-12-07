# 📚 Ders / Sınav Planlayıcısı

Öğrenciler için geliştirilmiş, tamamen tarayıcıda çalışan bir ders ve sınav planlama uygulaması.
Ders ekle, konuları işaretle, sınava kalan günü gör ve **"Bugün ne çalışmalıyım?"** sorusuna
sınav tarihlerine göre hazırlanmış bir cevap al. Sunucu yok; tüm veriler tarayıcının
LocalStorage'ında saklanır.

**Canlı demo:** _yakında (Netlify)_

![Panel ekranı](docs/screenshots/panel.png)

---

## ✨ Özellikler

- **Ders yönetimi:** Ders ekle, düzenle, sil. Her derse bir renk ve sınav tarihi ver.
  Karta tıklamak düzenlemeyi açar.
- **Konu yönetimi:** Her derse konu ekle; zorluk (kolay / orta / zor) ve tahmini süre belirle,
  tamamlananları işaretle.
- **İlerleme takibi:** Ders başına ilerleme çubuğu ve panelde genel ilerleme halkası.
- **Sınav geri sayımı:** Kalan gün rozeti renk değiştirir (≤ 3 gün kırmızı, ≤ 7 gün turuncu).
  Geçmiş sınavlar ayrı bir bölümde.
- **"Bugün ne çalışmalıyım?":** Tamamlanmamış konuları sınav tarihlerine göre günlere dağıtan
  planlayıcı:
  - Sınavdan önceki gün **sadece o derse** ayrılır (aynı gün iki sınav varsa ikisine).
  - Diğer günlerde konular her ders için eşit tempoyla yayılır; böylece bir günde birden fazla
    ders olur.
  - Sınavı en yakın ders önce yerleşir, aynı derste zor / uzun konu önce gelir.
  - Günde en fazla 8 saat önerilir; sığmayan konular uyarıyla gösterilir.
- **Haftalık plan:** Bugünden itibaren 7 günün çalışma listesi; her gün için sınava kalan gün o
  güne göre hesaplanır.
- **Sınav takvimi:** Aylık takvimde sınav günleri, ay geçişi, mobilde sade görünüm.
- **Karanlık mod:** Tercih hatırlanır; ilk açılışta sistemin teması kullanılır.
- **Yedekleme:** Verileri JSON olarak dışa aktar / içe aktar. İçe aktarılan dosya sıkı biçimde
  denetlenir (boyut, sürüm, alan tipleri, form kuralları); bozuk kayıtlar atlanır.
- **Silmeden önce onay**, klavye ile kullanım ve ekran okuyucu etiketleri.
- **Adresli sayfalar:** Tarayıcının geri / ileri tuşları uygulama içinde çalışır,
  sayfa yenilenince aynı ekran açılır.
- **Mobil uyum:** 375 px genişlikte test edildi.

## 🖼️ Ekran Görüntüleri

| Panel | Haftalık plan |
|---|---|
| ![Panel](docs/screenshots/panel.png) | ![Haftalık plan](docs/screenshots/plan.png) |

| Ders detayı | Karanlık mod |
|---|---|
| ![Ders detayı](docs/screenshots/ders-detay.png) | ![Karanlık mod](docs/screenshots/karanlik.png) |

## 🚀 Kurulum

Gereksinim: [Node.js](https://nodejs.org/) 20.19 veya üzeri (Vite 7 bunu istiyor).

```bash
git clone https://github.com/yavuzzselimm/ders-planlayici.git
cd ders-planlayici
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini aç.

Yayın için derleme:

```bash
npm run build     # çıktı: dist/
npm run preview   # derlenmiş sürümü yerelde dene
```

## 🛠️ Kullanılan Teknolojiler

| Teknoloji | Neden |
|---|---|
| **React 19** | Bileşen tabanlı arayüz; fonksiyonel bileşenler ve hook'lar |
| **Vite 7** | Hızlı geliştirme sunucusu ve derleme |
| **Tailwind CSS 4** | Utility sınıflarıyla hızlı ve tutarlı stil, `dark:` ile karanlık mod |
| **LocalStorage** | Sunucusuz kalıcı veri (tek anahtar, JSON) |
| **Netlify** | Canlıya alma |
| **Git & GitHub** | Sürüm kontrolü |
| **Claude (yapay zeka asistanı)** | Planlama, kod üretimi, hata ayıklama, açıklama, stil önerisi |

Bilerek **ek kütüphane kullanılmadı**: tarih hesapları yerel `Date` ile, grafikler SVG / CSS ile,
sayfa yönlendirmesi küçük bir özel hook (`useHashRoute`) ile yapıldı.

## 🤖 Yapay Zeka Kullanımı

Projede yapay zeka asistanı olarak **Claude** kullanıldı. Her aşamada isteği ben yazdım,
Claude kodu üretti ve açıkladı; sonucu tarayıcıda deneyip neyin yanlış olduğunu ben söyledim
ve kararları ben verdim. Aşağıda hangi aşamada, ne amaçla kullanıldığı ve neyin
doğrulandığı / düzeltildiği var.

### Aşamalara göre

| Aşama | Amaç | İstem (özet) | Sonuç ve doğrulama |
|---|---|---|---|
| **Planlama** | Fikir, ekranlar, veri modeli | "Yönergeye uygun proje fikirleri", "Detaylı plan çıkar" | Ders planlayıcısı seçildi; ekranlar, LocalStorage veri modeli ve aşamalı yol haritası yazıldı |
| **Kurulum** | Proje iskeleti | "Planı oku ve kodlamaya başla" | Vite + React + Tailwind v4 iskeleti; `npm run dev` ile çalıştığı doğrulandı |
| **Ders CRUD** | Bileşen + hook üretimi | Aynı istem | `useLocalStorage`, `CourseForm`, `CourseCard` vb. Ekle / yenile / düzenle / sil / bozuk veri dahil 14 senaryo tarayıcıda denendi |
| **Konular** | Bileşen üretimi + hata ayıklama | "Devam" | Mobilde konu adının harf harf kırılması ve "4.5" yazımı fark edilip düzeltildi |
| **Geri sayım ve panel** | Tarih hesapları | "Devam" | `daysUntil` 13 senaryoda, 3 farklı saat diliminde test edildi (UTC kayması tuzağına karşı) |
| **Tasarım** | Stil önerisi | "Site göze hitap etmiyor" → tarz soruldu, "canlı ve renkli" seçtim | Yeni tasarım. Açık renklerde (sarı) okunmayan yazı için otomatik yazı rengi; aynı elemanda çakışan Tailwind sınıfları yakalandı |
| **Planlayıcı** | Algoritma | "Kaldığımız yerden devam edelim" (yol haritasındaki sıradaki aşama) | İlk sürüm; Node ile 16 senaryo |
| **Planlayıcı (düzeltme)** | Hata ayıklama | "Kimse günde 15 saat çalışamaz, 8 saatle sınırla; sonraki günler boş kalıyor" | Kök neden bulundu: her dersin ilk konusu bugüne düşüyordu. Tek takvimli algoritmaya geçildi |
| **Planlayıcı (yeniden tasarım)** | Algoritma tasarımı | "Sınav tarihine göre planlayalım; sınavdan önceki gün sadece o ders olsun" | Kuralları ben belirledim, Claude uyguladı. 13 senaryo + 500 rastgele senaryo × 3 saat dilimi |
| **Plan (düzeltme)** | Hata ayıklama | "'Sınava 5 gün kaldı' her günde aynı yazıyor" | Kalan gün artık kartın kendi gününe göre hesaplanıyor; sınav öncesi güne motive edici not |
| **Cilalama** | Onay penceresi, yedekleme, erişilebilirlik | "Devam" | `<dialog>` ile onay; dışa → içe aktarım verinin birebir aynısını verdi; başlık sırası düzeltildi |
| **Karanlık mod** | Stil + hook | "Önce commit, sonra karanlık mod" | 30 dosyada `dark:` sınıfları; sayfa açılırken beyaz parlama önlendi |
| **Karanlık mod (düzeltme)** | Hata ayıklama | Ekran görüntüsüyle: "Rozetteki yazı boşluğa tam oturmuyor" | İki katmanlı sebep bulundu (taban çizgisi + iki farklı ton); kenarlar tarayıcıda piksel piksel ölçüldü |
| **Ders kartı** | Kullanılabilirlik | "Düzenle yazısını kaldır, karta tıklayınca düzenlensin" | "Gerilmiş buton" yöntemi; butonlar arasındaki tıklanmayan boşluk testte bulunup düzeltildi |
| **Yedek güvenliği** | Doğrulama | "Kullanıcı saçma bir dosya yüklerse sorun çıkmasın" | Beyaz liste denetimi; 43 bozuk dosya senaryosu |
| **Geri tuşu** | Hata ayıklama | "Geri tuşuna basınca uygulamadan atıyor, normal mi?" | Sebep açıklandı, seçenekler arasından ek paketsiz kendi hook'umuzu seçtim |
| **Sınav takvimi** | Bileşen + algoritma | "Sınav takvimi diye bir kısım olsun" | Aylık ızgara; geri dönünce ayın sıfırlanması hatası bulunup düzeltildi |
| **Sistem teması** | Deneme → geri alma | "Site sistem temasını takip etsin" | Eklendi, ama kendi tarayıcımda beklediğim gibi çalışmadı; özelliği **kaldırma kararı verdim** ve commit geri alındı |
| **Dokümantasyon** | README | "README'yi yaz" | Bu dosya, tuttuğum yapay zeka günlüğünden hazırlandı |

### Yapay zekanın yanıldığı ve düzeltilen yerler

Yapay zekanın ürettiği her şey doğru değildi; bu yüzden her adımda çalıştırıp denedim:

- **Planlayıcının ilk sürümü** bugün için 15 saatlik plan çıkarıp sonraki günleri boş bırakıyordu.
  Bunu ben fark ettim; algoritma iki kez yeniden tasarlandı.
- **Haftalık planda kalan gün** her gün için aynı yazıyordu (hep bugüne göre hesaplanıyordu).
- **Bir testte beklenen değer yanlış yazılmıştı.** Kod değil, test düzeltildi.
- Claude bir noktada eski içe aktarma kodunun belirli bir dosyada "çökeceğini" söyledi;
  testte bunun **doğru olmadığı** görüldü ve düzeltildi.
- **Sistem teması** özelliği benim tarayıcımda istediğim gibi çalışmadı ve kaldırıldı.

### Nasıl doğrulandı

- **Algoritmalar** (tarih, planlayıcı, takvim, yedek denetimi) Node ile senaryo testlerinden
  geçirildi. Tarihler İstanbul, New York (yaz saati) ve Auckland saat dilimlerinde denendi.
- **Arayüz** her değişiklikten sonra tarayıcıda masaüstü ve 375 px mobil genişlikte,
  aydınlık ve karanlık temada denendi; konsolda hata olmadığı kontrol edildi.
- Her aşama sonunda `npm run build` çalıştırıldı ve küçük commit'ler atıldı.

## 📁 Proje Yapısı

```
src/
├─ components/   # Küçük, tek sorumluluklu arayüz parçaları (kart, form, rozet, onay penceresi...)
├─ pages/        # Ekranlar: Panel, Plan, Dersler, Ders detayı, Takvim
├─ hooks/        # useLocalStorage, useCourses, useTheme, useHashRoute
├─ utils/        # Saf fonksiyonlar: planlayıcı, tarih, takvim, yedek, renk
├─ App.jsx       # Ekran seçimi ve state
└─ main.jsx
docs/screenshots/  # README ekran görüntüleri
```

**Veri modeli** (LocalStorage anahtarı: `planlayici-data`):

```js
{
  version: 1,
  courses: [
    {
      id, name, color, examDate,          // examDate: "YYYY-MM-DD"
      topics: [{ id, title, done, difficulty, estimatedHours, doneAt }]
    }
  ]
}
```

## 🔗 Linkler

- **Canlı link:** _yakında (Netlify)_
- **GitHub:** https://github.com/yavuzzselimm/ders-planlayici

## 👤 Geliştirici

**Yavuz** · [@yavuzzselimm](https://github.com/yavuzzselimm)
