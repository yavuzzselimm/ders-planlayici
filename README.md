# 📚 Ders / Sınav Planlayıcısı

Öğrenciler için geliştirilmiş, tamamen tarayıcıda çalışan bir ders ve sınav planlama uygulaması.
Ders ekle, konuları işaretle, sınava kalan günü gör ve **"Bugün ne çalışmalıyım?"** sorusuna
sınav tarihlerine göre hazırlanmış bir cevap al. Sunucu yok; tüm veriler tarayıcının
LocalStorage'ında saklanır.

**Canlı demo:** https://ders-planlayici-yavuz.netlify.app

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
- **Çalışma kaydı ve istatistik:** Hangi derse kaç dakika çalıştığını kaydet; son 7 günün
  derslere göre renklendirilmiş çubuk grafiği, günlük ortalama, üst üste çalışma serisi ve
  derslere göre toplam süre.
- **Pomodoro sayacı:** 25 dk çalışma, 5 dk mola, 4 çalışmada bir 15 dk uzun mola. Çalışma bitince
  süre seçili derse otomatik kaydedilir; başka sekmeye geçince ya da sayfa yenilenince sayaç devam
  eder (kalan süre başlıkta ve sekme adında görünür).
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

Projede yapay zeka asistanı olarak **Claude** kullanıldı. Ne yapılacağına ben karar verdim ve
isteklerimi yazdım; Claude kodu üretti ve açıkladı. Her sonucu tarayıcıda deneyip
gerektiğinde düzelttirdim.

| Aşama | Ne istedim | Sonuç |
|---|---|---|
| **Planlama** | Yönergeye uygun bir proje fikri; ekranlar, veri modeli ve yol haritası | Ders planlayıcısı fikri ve aşamalı plan |
| **Kurulum ve dersler** | Vite + React + Tailwind iskeleti; dersleri ekleme, düzenleme, silme ve LocalStorage'a kaydetme | `useLocalStorage` hook'u ve ders bileşenleri |
| **Konular ve panel** | Konu ve ilerleme takibi; sınava kalan günü gösteren bir panel | İlerleme çubukları, geri sayım rozetleri, panel |
| **Tasarım** | Sitenin daha canlı ve renkli görünmesi | Yeni tasarım, açık renklerde otomatik okunur yazı rengi |
| **Çalışma planı** | Konuların sınav tarihlerine göre günlere dağıtılması; günde en fazla 8 saat, sınavdan önceki gün sadece o ders | Planlayıcı algoritması (benim geri bildirimlerimle iki kez yeniden tasarlandı) |
| **Cilalama** | Silmeden önce onay, JSON yedekleme, karanlık mod, erişilebilirlik | Onay penceresi, yedekleme paneli, karanlık tema |
| **Hata ayıklama** | Karanlık temada kaymış rozet, geri tuşunun uygulamadan çıkması, hatalı yedek dosyaları | Sebepler bulunup düzeltildi; geri tuşu için ek paket yerine küçük bir hook seçtim |
| **Ek özellik** | Sınav takvimi ekranı | Aylık takvim görünümü |
| **İstatistik** | Çalışma süresini kaydetme ve son 7 günü grafikle görme | Kayıt formu, kütüphanesiz çubuk grafik, seri ve ortalama hesapları (farklı saat dilimlerinde test edildi) |
| **Pomodoro** | Çalışmayı bölmeden süre tutan ve bitince otomatik kaydeden bir sayaç | Bitiş anını saklayan sayaç (arka planda da doğru kalır), sayfa yenilense de devam etme, ses dosyasız bildirim sesi |
| **Dokümantasyon** | README ve ekran görüntüleri | Bu dosya |

**Yapay zekanın yanıldığı yerler:** İlk planlayıcı bir güne 15 saat yükleyip sonraki günleri boş
bırakıyordu; haftalık planda "sınava kalan gün" her gün aynı yazıyordu. İkisini de ben fark ettim
ve düzelttirdim. Denediğimiz "sistem teması" özelliği de beklediğim gibi çalışmayınca kaldırıldı.

**Doğrulama:** Tarih ve planlama fonksiyonları farklı senaryolarla ve farklı saat dilimlerinde
test edildi. Arayüz her değişiklikten sonra masaüstü ve mobilde, aydınlık ve karanlık temada
denendi.

## 📁 Proje Yapısı

```
src/
├─ components/   # Küçük, tek sorumluluklu arayüz parçaları (kart, form, rozet, onay penceresi...)
├─ pages/        # Ekranlar: Panel, Plan, Dersler, Ders detayı, Takvim, İstatistik
├─ hooks/        # useLocalStorage, useCourses, useTheme, useHashRoute, usePomodoro
├─ utils/        # Saf fonksiyonlar: planlayıcı, istatistik, pomodoro, tarih, takvim, yedek, renk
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
  ],
  studyLogs: [{ id, courseId, date, minutes }]  // çalışma kayıtları
}
```

## 🔗 Linkler

- **Canlı link:** https://ders-planlayici-yavuz.netlify.app
- **GitHub:** https://github.com/yavuzzselimm/ders-planlayici

## 👤 Geliştirici

**Yavuz** · [@yavuzzselimm](https://github.com/yavuzzselimm)
