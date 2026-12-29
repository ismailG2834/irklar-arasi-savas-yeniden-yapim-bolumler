IRKLAR ARASI SAVAŞ – YENİDEN YAPIM BÖLÜMLER

DOSYA YAPISI (BU DOSYALARIN TAMAMI DEPO ANA DİZİNİNE YÜKLENİR)
- index.html: Ana sayfa
- style.css: Tasarım ve mobil uyumluluk
- config.js: Supabase proje ayarları (başlangıçta boş yer tutucular)
- app.js: Açılış, dil, tema, müzik, giriş, puan ve topluluk kodu
- schema.sql: Supabase SQL Editor'da çalıştırılacak veritabanı şeması
- README-TURKCE.txt: Bu kurulum açıklaması

ZIP DOSYASINI GITHUB'A TEK BAŞINA YÜKLEMEYİN. ZIP'İ TELEFONDA ÇIKARTIN VE İÇİNDEKİ 6 DOSYAYI DEPO ANA DİZİNİNE YÜKLEYİN. index.html mevcutsa yeni sürümle değiştirin.

MEVCUT GÖRSELLER VE MÜZİKLER
Bu dosyaları GitHub deposunun kök dizininde tut:
- interracial-war-logo.png
- ismg-production-logo.png
- episode-1.png
- episode-2.png
- episode-3.png
- season-1.png (kod ayrıca Season-1.png adını da yedek olarak dener)
- opening-theme.mp3
- main-theme.mp3

ÖNEMLİ
Bu site GitHub Pages üzerinde statik olarak yayınlanır. Google OAuth, puanlar ve topluluk gönderileri için Supabase yapılandırması zorunludur.
1. Supabase projesi oluştur.
2. Authentication > Providers > Google bölümünde Google sağlayıcısını etkinleştir.
3. Supabase Project URL ve publishable/anon key değerlerini config.js dosyasına gir.
4. Google Cloud OAuth istemcisini oluştur ve Supabase'in gösterdiği callback URL'yi Google Cloud'da yetkili redirect URI olarak kaydet.
5. Supabase Authentication > URL Configuration bölümüne şu Site URL ve Redirect URL adresini ekle:
   https://ismailg2834.github.io/irklar-arasi-savas-yeniden-yapim-bolumler/
6. schema.sql dosyasının tamamını Supabase SQL Editor içinde çalıştır.
7. config.js dosyasını kaydedip GitHub'a yükle.

GÜVENLİK
- Tarayıcıya yalnızca Supabase Project URL ve publishable/anon key eklenebilir.
- service_role veya secret key'i ASLA HTML/JS içine yazma.
- RLS politikaları SQL dosyasındadır. Tabloları oluşturup SQL'i çalıştırmadan topluluk ve puan sistemi çalışmaz.

NOTLAR
- 18+ kutusu yaş beyanıdır; resmî yaş doğrulaması değildir.
- Tarayıcı otomatik sesi engellerse kullanıcı etkileşimi gerekir. Açılışın devam etmesi için açılışı geç düğmesi de vardır.
- Açılış ve ana müzik dosyaları doğru adlarla kök dizinde olmalıdır.
- Paylaşımlar giriş yapan kullanıcılar tarafından anında yayımlanır ve herkese açıktır.
- Her gönderi veritabanında da 100 karakterle sınırlandırılır.
- Sezon puanı 0–10 arası 0,5 adımlıdır; kullanıcı sezon başına tek puan verir, daha sonra güncelleyebilir.
