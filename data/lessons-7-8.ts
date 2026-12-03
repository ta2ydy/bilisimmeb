import type { Lesson } from '@/types/curriculum';

export const lessonsGrade7And8: Lesson[] = [
  // ==========================================
  // 7. SINIF
  // ==========================================
  {
    id: '7-1',
    code: '7.1',
    grade: 7,
    title: 'Verilerin Bilgisayarda Temsili: İkili (Binary) Sayı Sistemi, Bit, Byte ve Karakter Kodlama',
    summary:
      'Bilgisayarların tüm metin, resim ve sesleri yalnızca 0 ve 1’lerle nasıl temsil ettiğini, bit-byte birimlerini ve ASCII karakter kodlamasını öğreniyoruz.',
    mebOutcome:
      'BT.7.1.1 — İkili sayı sistemini, bit ve byte kavramlarını ile karakter kodlama mantığını açıklar.',
    estimatedMinutes: 17,
    sections: [
      {
        heading: 'Bilgisayarlar Neden 0 ve 1 Kullanır? (İkili Sayı Sistemi)',
        content:
          'Günlük yaşamda 0’dan 9’a kadar 10 rakamdan oluşan onluk (decimal) sayı sistemini kullanırız. Bilgisayarların içindeki milyonlarca mikroskobik anahtar (transistör) ise yalnızca iki durumu algılar: Elektrik var (1) veya elektrik yok (0). Bu sisteme İkili (Binary) Sayı Sistemi denir.',
        dailyExample:
          'Odanın lamba anahtarı açıkken 1, kapalıyken 0 durumundadır. Yan yana 8 lamba koyarak her lambayı yakıp söndürmeyle farklı sayıları kodlayabiliriz.',
      },
      {
        heading: 'Bit, Byte ve Depolama Birimleri',
        content:
          'Bilgisayardaki en küçük veri birimi tek bir 0 veya 1 değerini tutan Bit’tir. 8 bit bir araya gelerek 1 Byte oluşturur ve genellikle tek bir harfi saklamak için kullanılır. Ölçü birimleri 1024 kat artarak ilerler: 1 KB = 1024 Byte, 1 MB = 1024 KB, 1 GB = 1024 MB, 1 TB = 1024 GB.',
        dailyExample:
          'Yaklaşık 1000 harflik kısa bir öykü dosyası sadece 1 KB yer kaplarken, yüksek kaliteli bir şarkı yaklaşık 4 MB, uzun bir film ise birkaç GB boyutundadır.',
      },
      {
        heading: 'İkilikten Onluğa Çevirme ve ASCII Karakter Kodlama',
        content:
          '8 bitlik bir sayıda sağdan sola doğru basamak değerleri 1, 2, 4, 8, 16, 32, 64, 128 şeklindedir. Değeri 1 olan basamakları topladığımızda onluk karşılığını buluruz. Bilgisayarlar harfleri ve sembolleri saklamak için ASCII veya Unicode tablolarını kullanır; örneğin büyük "A" harfinin ASCII kodu onluk 65, ikilik sistemde ise 01000001’dir.',
        dailyExample:
          'Klavyede "A" tuşuna bastığında kablo üzerinden bilgisayara giden sinyal "01000001" dizilimidir; ekran da bu kodu okuyup "A" şeklini çizer.',
      },
    ],
    didYouKnow:
      'ASCII tablosu yalnızca İngilizce alfabeyi kapsadığı için Türkçe "ğ, ü, ş, ı, ö, ç" gibi karakterler ve emojiler tüm dünya dillerini kapsayan Unicode (UTF-8) standardı sayesinde ekranda sorunsuz görünür!',
    keyTerms: [
      {
        term: 'Bit',
        definition: 'Bilgisayardaki yalnızca 0 veya 1 değerini alabilen en küçük bilgi birimidir.',
      },
      {
        term: 'Byte',
        definition: '8 bitin birleşmesiyle oluşan ve genellikle 1 karakteri temsil eden veri birimidir.',
      },
      {
        term: 'İkili (Binary) Sistem',
        definition: 'Yalnızca 0 ve 1 rakamlarını kullanarak sayıları ve verileri ifade eden 2 tabanlı sistemdir.',
      },
      {
        term: 'ASCII / Unicode',
        definition: 'Harflerin, rakamların ve sembollerin bilgisayarın anlayacağı sayısal kodlara dönüştürüldüğü standart tablolardır.',
      },
    ],
    examScenarios: [
      {
        id: '7-1-s1',
        title: 'Senaryo 1: İkili (Binary) Sayıyı Onluğa Dönüştürme',
        question:
          'Bir sensörden bilgisayara 8 bitlik "00101010" verisi gelmiştir. Basamak değerlerini (128, 64, 32, 16, 8, 4, 2, 1) kullanarak bu ikili sayının onluk (decimal) karşılığını adım adım hesaplayınız.',
        sampleAnswer:
          'Basamak değerlerini alt alta yazdığımızda değeri 1 olan basamaklar 32, 8 ve 2’dir (0×128 + 0×64 + 1×32 + 0×16 + 1×8 + 0×4 + 1×2 + 0×1). Toplam: 32 + 8 + 2 = 42 olur.',
        evaluationFocus:
          'Student should map bit positions to powers of 2 (32, 8, 2) and calculate the exact decimal sum 42.',
      },
      {
        id: '7-1-s2',
        title: 'Senaryo 2: Depolama Kapasitesi Hesabı',
        question:
          'Elinde 4 GB boş alanı bulunan bir USB belleğe, her biri 512 MB boyutunda olan 6 adet video dosyası sığar mı? Nedenini 1 GB = 1024 MB bilgisini kullanarak hesaplayınız.',
        sampleAnswer:
          '6 × 512 MB = 3072 MB eder. 1 GB = 1024 MB olduğundan 3072 / 1024 = 3 GB yer kaplar. USB bellekte 4 GB boş alan olduğu için 6 video dosyası rahatlıkla sığar ve 1 GB boş alan kalır.',
        evaluationFocus:
          'Student should calculate total video size (3072 MB = 3 GB) using 1 GB = 1024 MB and conclude that it fits inside 4 GB.',
      },
    ],
  },
  {
    id: '7-2',
    code: '7.2',
    grade: 7,
    title: 'Karar Yapıları (Koşullar) ve Döngüler ile Modüler / Gelişmiş Algoritmalar',
    summary:
      'İç içe karar yapılarını, sayaçlı ve koşullu döngüleri (for/while mantığı) ve büyük problemleri küçük modüllere bölerek çözmeyi öğreniyoruz.',
    mebOutcome:
      'BT.7.3.1 — Karar yapıları, döngüler ve modüler yaklaşım kullanarak gelişmiş algoritmalar tasarlar.',
    estimatedMinutes: 17,
    sections: [
      {
        heading: 'Tekli, Çoklu ve İç İçe Karar Yapıları',
        content:
          'Basit kararlarda "Eğer ... ise" (if), iki seçenekli durumlarda "Eğer ... değilse" (if-else) yapısını kullanırız. Üç veya daha fazla aralığı kontrol etmek için "Eğer / Değilse Eğer / Değilse" (if-elif-else) zincirleri kurarız. Bir karar yapısının içinde başka bir koşul sınanmasına ise iç içe karar yapısı denir.',
        dailyExample:
          'Not değerlendirme sistemi: Puan >= 85 ise "Pekiyi", değilse eğer puan >= 70 ise "İyi", değilse eğer puan >= 50 ise "Geçti", değilse "Geliştirilmeli".',
      },
      {
        heading: 'Döngüler: Sayıca Belli ve Koşula Bağlı Tekrar',
        content:
          'Aynı işlemi defalarca yazmak yerine döngü kurarız. Tekrar sayısı en baştan belliyse (örneğin 10 kez tekrar et) sayaçlı döngü (for mantığı) kullanırız. Tekrar sayısı bir koşula bağlıysa (örneğin "Kullanıcı doğru şifreyi girene kadar sor") koşullu döngü (while mantığı) tercih ederiz.',
        dailyExample:
          'Bir ATM’de doğru şifre girilene kadar veya hak bitene kadar şifre sorulması koşullu döngüye örnektir.',
      },
      {
        heading: 'Modüler Algoritma: Böl ve Yönet',
        content:
          'Büyük ve karmaşık bir problemi tek seferde çözmeye çalışmak yerine anlamlı alt parçalara (modüllere) ayırmak hata bulmayı kolaylaştırır ve kodun tekrar kullanılmasını sağlar. Örneğin bir okul oyunu tasarlarken "HaritaÇiz", "PuanHesapla" ve "SesÇal" gibi ayrı alt görevler planlarız.',
        dailyExample:
          'Bir bisikleti üretirken tekerlek, fren ve vites sistemlerinin ayrı bölümlerde hazırlanıp sonra birleştirilmesi modüler tasarımdır.',
      },
    ],
    didYouKnow:
      'Programlamada bitiş koşulu hiç sağlanmayan döngülere "Sonsuz Döngü" denir. Eğer bir sayaç değişkenini artırmayı unutursan program kilitlenip sonsuza kadar aynı adımı tekrar edebilir!',
    keyTerms: [
      {
        term: 'Çoklu Karar Yapısı',
        definition: 'İkiden fazla olasılığı sırayla kontrol eden Eğer / Değilse Eğer / Değilse koşul zinciridir.',
      },
      {
        term: 'Sayaçlı Döngü',
        definition: 'Tekrar sayısı belirli olan durumlarda bir sayaç değişkeniyle adım adım çalışan döngüdür.',
      },
      {
        term: 'Koşullu Döngü',
        definition: 'Belirtilen şart doğru olduğu sürece çalışmaya devam eden tekrar yapısıdır.',
      },
      {
        term: 'Modülerlik',
        definition: 'Karmaşık bir problemi yönetilebilir, bağımsız alt görevlere bölerek çözme yaklaşımıdır.',
      },
    ],
    examScenarios: [
      {
        id: '7-2-s1',
        title: 'Senaryo 1: Akıllı Sera Sulama Koşul Zinciri',
        question:
          'Bir akıllı sera algoritmasında toprak nem oranı ölçülüyor: Nem %30’un altındaysa "Acil Sulama Başlat", %30 ile %60 arasındaysa "Normal Nem", %60’ın üzerindeyse "Sulamayı Durdur" mesajı veriliyor. Nem oranı %45 ölçüldüğünde algoritma hangi çıktıyı üretir ve bu yapı neden tek bir "Eğer" yerine çoklu karar yapısıyla kurulmalıdır?',
        sampleAnswer:
          'Nem %45 olduğunda %30 ile %60 arasında kaldığı için çıktı "Normal Nem" olur. Üç farklı durum olduğu ve bir sayı aynı anda birden fazla aralıkta bulunamayacağı için birbirini dışlayan çoklu karar yapısı (Eğer / Değilse Eğer / Değilse) kullanılmalıdır.',
        evaluationFocus:
          'Student should output "Normal Nem" for 45% and explain that multiple mutually exclusive ranges require chained conditions (if / else if / else).',
      },
      {
        id: '7-2-s2',
        title: 'Senaryo 2: Döngüde Sayaç Değişimi',
        question:
          'Bir algoritma "sayac = 1" ile başlıyor ve "sayac <= 5 olduğu sürece sayac değerini ekrana yaz, sayacı 2 artır" adımlarını izliyor. Ekranda sırasıyla hangi sayılar yazılır ve döngü kaç kez çalışır?',
        sampleAnswer:
          '1. adımda 1 yazar (sayac=3 olur), 2. adımda 3 yazar (sayac=5 olur), 3. adımda 5 yazar (sayac=7 olur ve 7 <= 5 yanlış olduğu için durur). Ekranda 1, 3, 5 yazılır; döngü toplam 3 kez çalışır.',
        evaluationFocus:
          'Student should trace the loop step-by-step and state output "1, 3, 5" with 3 iterations.',
      },
    ],
  },
  {
    id: '7-3',
    code: '7.3',
    grade: 7,
    title: 'Web Sayfası Tasarımı: Temel HTML Etiketleri ve CSS ile Görsel Düzenleme',
    summary:
      'Web sitelerinin iskeletini oluşturan temel HTML etiketlerini ve sayfalara renk, yazı tipi, boşluk kazandıran CSS kurallarını öğreniyoruz.',
    mebOutcome:
      'BT.7.3.2 — Temel HTML etiketleri ve CSS kuralları ile basit bir web sayfası tasarlar.',
    estimatedMinutes: 18,
    sections: [
      {
        heading: 'HTML Nedir? Web Sayfasının İskeleti',
        content:
          'HTML (HyperText Markup Language), bir programlama dili değil, web sayfalarının yapısını ve içeriğini belirleyen bir işaretleme dilidir. Etiketler (tag) genellikle açılış `<etiket>` ve kapanış `</etiket>` şeklinde yazılır. `<h1>` ana başlığı, `<p>` paragrafı, `<a>` bağlantıyı, `<img>` görseli ve `<ul><li>` liste öğelerini oluşturur.',
        dailyExample:
          'Bir evin duvarları, odaları ve kapıları HTML ise; duvarların rengi, perdeler ve mobilya düzeni de CSS’tir.',
      },
      {
        heading: 'Temel HTML Sayfa Yapısı',
        content:
          'Her HTML belgesi `<html>` etiketi içinde iki ana bölümden oluşur: `<head>` bölümü sayfa başlığı (`<title>`) ve karakter seti gibi görünmeyen ayarları tutar; `<body>` bölümü ise ziyaretçinin tarayıcıda gördüğü tüm başlık, metin, resim ve butonları içerir.',
        dailyExample:
          'Tarayıcı sekmesinde gördüğün sayfa adı `<head>` içindeki `<title>` etiketinden gelir; sayfadaki içerikler ise `<body>` içindedir.',
      },
      {
        heading: 'CSS ile Tasarım ve Görsel Stil Verme',
        content:
          'CSS (Cascading Style Sheets), HTML elemanlarının rengini (`color`), arka planını (`background-color`), yazı boyutunu (`font-size`), kenar boşluklarını (`padding`, `margin`) ve kenarlık yuvarlaklığını (`border-radius`) düzenler. CSS sayesinde tek bir HTML iskeletini modern ve okunaklı bir arayüze dönüştürebiliriz.',
        dailyExample:
          'Bir `<h1>` başlığına `color: #0284c7; font-size: 28px;` kuralı eklediğinde başlık mavi renkli ve dikkat çekici görünür.',
      },
    ],
    didYouKnow:
      'Dünyanın ilk web sayfası 1991 yılında Tim Berners-Lee tarafından CERN’de yayınlandı ve yalnızca siyah-beyaz düz metin ile bağlantılardan oluşuyordu; o zamanlar henüz CSS icat edilmemişti!',
    keyTerms: [
      {
        term: 'HTML',
        definition: 'Web sayfalarının metin, başlık, görsel ve bağlantı yapısını oluşturan işaretleme dilidir.',
      },
      {
        term: 'CSS',
        definition: 'HTML elementlerinin renk, yazı tipi, konum ve boyut gibi görsel stillerini belirleyen stil dilidir.',
      },
      {
        term: '<a> ve <img> Etiketleri',
        definition: '<a> başka sayfalara bağlantı (link) verir, <img> ise sayfaya resim ekler.',
      },
      {
        term: 'padding ve margin',
        definition: 'padding kutunun iç kenar boşluğunu, margin ise kutunun dışındaki diğer elemanlarla olan mesafesini ayarlar.',
      },
    ],
    examScenarios: [
      {
        id: '7-3-s1',
        title: 'Senaryo 1: Hatalı HTML Etiketi Düzeltme',
        question:
          'Bir öğrenci okul kulübü sayfasına büyük bir başlık ve altına paragraf eklemek için şu kodu yazmıştır:\n`<h1>Robotik Kulübü`\n`<p>Her Salı saat 15:00’te toplanıyoruz.</p>`\nBu koddaki hatayı bulunuz ve paragrafın yazı rengini mavi yapan bir CSS kuralı öneriniz.',
        sampleAnswer:
          'Hata: `<h1>` açılış etiketinin kapanış etiketi (`</h1>`) unutulmuştur; doğru hâli `<h1>Robotik Kulübü</h1>` olmalıdır. Paragrafı mavi yapmak için CSS olarak `p { color: blue; }` yazılabilir.',
        evaluationFocus:
          'Student should spot the missing closing tag </h1> and write a valid CSS color rule for p.',
      },
      {
        id: '7-3-s2',
        title: 'Senaryo 2: Kutu İçi ve Dışı Boşluk Ayrımı',
        question:
          'Bir web sayfasındaki duyuru kutusunun içindeki yazılar kenarlık çizgisine çok yapışık durmaktadır. Tasarımcı yazı ile kenarlık arasına 16 piksel boşluk koymak için `margin` mi yoksa `padding` özelliğini mi kullanmalıdır? Nedenini açıklayınız.',
        sampleAnswer:
          'Tasarımcı `padding: 16px;` kullanmalıdır. Çünkü `padding` bir kutunun içeriği ile kendi kenarlığı arasındaki iç boşluğu ayarlar; `margin` ise kutunun dışındaki diğer öğelerle olan dış mesafeyi belirler.',
        evaluationFocus:
          'Student should choose padding and accurately distinguish inner spacing (padding) from outer spacing (margin).',
      },
    ],
  },
  {
    id: '7-4',
    code: '7.4',
    grade: 7,
    title: 'Mobil Uygulama Mantığı, Ekran Akışı ve Kullanıcı Odaklı Arayüz (UI/UX) Tasarımı',
    summary:
      'Mobil uygulamaların ekran geçiş mantığını, tel kafes (wireframe) taslağı hazırlamayı ve herkes için erişilebilir, kullanıcı dostu UI/UX ilkelerini öğreniyoruz.',
    mebOutcome:
      'BT.7.3.3 — Mobil uygulama ekran akışını planlar ve kullanıcı odaklı arayüz (UI/UX) ilkelerini uygular.',
    estimatedMinutes: 15,
    sections: [
      {
        heading: 'UI (Kullanıcı Arayüzü) ve UX (Kullanıcı Deneyimi) Farkı',
        content:
          'Bir mobil uygulamadaki butonlar, ikonlar, renkler ve yazı tipleri gibi gördüğümüz ve dokunduğumuz görsel unsurlar Kullanıcı Arayüzüdür (UI). Kullanıcının uygulamayı kullanırken işini ne kadar kolay, hızlı ve keyifli halledebildiği ise Kullanıcı Deneyimidir (UX). Güzel görünen ama aranan butonun bulunamadığı bir uygulamanın UI’ı iyi, UX’i zayıftır.',
        dailyExample:
          'Şık tasarımlı bir su şişesinin kapağı açılmıyorsa görüntüsü (UI) güzel ama kullanımı (UX) kötü demektir. İyi bir mobil uygulama ikisini dengeler.',
      },
      {
        heading: 'Tel Kafes (Wireframe) ve Ekran Akışı Planlama',
        content:
          'Kod yazmaya başlamadan önce kâğıt üzerinde veya dijital araçlarla ekranların kabaca kutularla çizilmesine tel kafes (wireframe) denir. Ardından "Giriş Ekranı -> Ana Sayfa -> Ders Detayı -> Test Sonucu" gibi ekranların birbirine nasıl bağlanacağını gösteren ekran akış şeması hazırlanır.',
        dailyExample:
          'Yemek tarifi uygulamasında ana ekrandan bir yemeğe dokununca "Malzemeler ve Yapılış" ekranına geçilmesi, geri tuşuna basınca listeye dönülmesi bir ekran akışıdır.',
      },
      {
        heading: 'Erişilebilirlik ve Mobil Ergonomi İlkeleri',
        content:
          'Mobil ekranlar küçük olduğu için parmakla kolay basılabilen büyük dokunma alanları bırakılmalı, arka plan ile metin arasında yüksek renk kontrastı sağlanmalı ve yalnızca renge bağlı uyarılar yerine ikon ve net metinler birlikte kullanılmalıdır.',
        dailyExample:
          'Hata mesajını sadece kırmızı çerçeveyle göstermek yerine yanına uyarı ikonu ve "Parola en az 8 karakter olmalı" metni eklemek renk körü kullanıcılar için de erişilebilirlik sağlar.',
      },
    ],
    didYouKnow:
      'Mobil tasarım standartlarına göre bir butonun parmakla hatasız dokunulabilmesi için yüksekliğinin en az 44 piksel olması önerilir!',
    keyTerms: [
      {
        term: 'UI (Kullanıcı Arayüzü)',
        definition: 'Uygulamanın butonlar, renkler, yazılar ve yerleşim gibi görsel ve etkileşimli yüzüdür.',
      },
      {
        term: 'UX (Kullanıcı Deneyimi)',
        definition: 'Kullanıcının uygulamayla etkileşimi sırasındaki kolaylık, hız ve memnuniyet bütünüdür.',
      },
      {
        term: 'Tel Kafes (Wireframe)',
        definition: 'Renk ve detaylara girmeden ekran öğelerinin yerleşimini gösteren basit taslak çizimdir.',
      },
      {
        term: 'Erişilebilirlik',
        definition: 'Uygulamanın görme, işitme veya hareket farklılıkları olan tüm bireyler tarafından rahatça kullanılabilmesidir.',
      },
    ],
    examScenarios: [
      {
        id: '7-4-s1',
        title: 'Senaryo 1: Okul Kütüphanesi Mobil Uygulaması UX İyileştirmesi',
        question:
          'Bir okul kütüphanesi uygulamasında kitap arama kutusu çok küçük yapılmış, butonlar birbirine çok yakın yerleştirilmiş ve metinler açık gri zemin üzerine beyaz renkle yazılmıştır. Bu arayüzdeki iki UI/UX hatasını belirleyip nasıl düzeltileceğini yazınız.',
        sampleAnswer:
          '1) Açık gri zemine beyaz metin kontrastı çok düşük olduğu için okunmayı zorlaştırır; koyu metin/açık zemin kontrastı sağlanmalıdır. 2) Arama kutusu ve butonlar parmakla dokunma için küçük ve bitişik olduğu için dokunma alanları büyütülmeli ve aralarına boşluk konmalıdır.',
        evaluationFocus:
          'Student should identify low color contrast and cramped/small touch targets, and propose concrete contrast and sizing improvements.',
      },
      {
        id: '7-4-s2',
        title: 'Senaryo 2: Kodlama Öncesi Taslak Çizimi',
        question:
          'Bir öğrenci takımı, okul yemekhane menüsünü gösteren mobil uygulama geliştirecektir. Ekip üyeleri hemen renk seçimi ve kodlamaya başlamak yerine önce kâğıda sade kutucuklarla menü ve gün butonlarının yerini çizmeye karar verir. Bu aşamanın adı nedir ve neden zaman kazandırır?',
        sampleAnswer:
          'Bu aşamanın adı Tel Kafes (Wireframe) tasarımıdır. Kodlama başlamadan önce eksik butonları veya karmaşık ekran akışlarını erken aşamada fark edip düzeltmeyi sağladığı için büyük zaman kazandırır.',
        evaluationFocus:
          'Student should name Tel Kafes (Wireframe) and explain how catching layout/flow issues before coding saves time.',
      },
    ],
  },

  // ==========================================
  // 8. SINIF
  // ==========================================
  {
    id: '8-1',
    code: '8.1',
    grade: 8,
    title: 'Metin Tabanlı Programlamaya Geçiş: Temel Veri Tipleri, Girdi (Input) ve Çıktı (Output) İşlemleri',
    summary:
      'Bloklardan Python benzeri metin tabanlı kodlamaya geçiyor; string, integer, float ve boolean veri tipleri ile girdi/çıktı komutlarını öğreniyoruz.',
    mebOutcome:
      'BT.8.3.1 — Metin tabanlı programlama dilinde veri tiplerini, girdi ve çıktı işlemlerini kullanır.',
    estimatedMinutes: 18,
    sections: [
      {
        heading: 'Bloktan Metne: Söz Dizimi (Syntax) Kuralları',
        content:
          'Metin tabanlı programlama dillerinde (örneğin Python) komutları klavyeyle yazarız. Burada her tırnak işareti, parantez ve girinti çok önemlidir; bir harfi eksik veya yanlış yazarsak söz dizimi hatası (SyntaxError) alırız. Buna karşılık metin tabanlı kodlar çok daha hızlı yazılır ve gerçek dünya projelerinde kullanılır.',
        dailyExample:
          'Ekrana yazı yazdırmak için Scratch’te "Merhaba de" bloğu kullanırken Python’da `print("Merhaba")` satırını yazarız.',
      },
      {
        heading: 'Temel Veri Tipleri: str, int, float, bool',
        content:
          'Programlama dilleri sakladığı verinin türünü bilir: Metinler tırnak içinde yazılır ve String (`str`) tipindedir (örneğin `"Ankara"`). Tam sayılar Integer (`int`) tipindedir (`15`, `-4`). Ondalıklı sayılar Float (`float`) tipindedir (`3.14`, `18.5`). Doğru/Yanlış değerleri ise Boolean (`bool`) tipindedir (`True`, `False`).',
        dailyExample:
          '`yas = 14` bir tam sayı (`int`), `boy = 1.62` ondalıklı sayı (`float`), `ad = "Deniz"` ise metin (`str`) verisidir.',
      },
      {
        heading: 'Girdi (input) Alma ve Tip Dönüşümü',
        content:
          'Kullanıcıdan klavye ile veri almak için `input()` komutu kullanılır. Ancak önemli bir kural vardır: `input()` komutu kullanıcı sayı bile yazsa bunu metin (`str`) olarak alır! Sayıyla toplama veya çarpma yapacaksak önce `int(input(...))` veya `float(input(...))` yazarak sayı tipine dönüştürmemiz gerekir.',
        dailyExample:
          '`"5" + "3"` metin birleştirmesi olduğu için `"53"` sonucunu verirken, `int("5") + int("3")` matematiksel toplama yapıp `8` sonucunu verir.',
      },
    ],
    didYouKnow:
      'Python programlama dilinin adı zehirli bir yılandan değil, yaratıcısı Guido van Rossum’un çok sevdiği "Monty Python’s Flying Circus" adlı komedi grubundan gelmektedir!',
    keyTerms: [
      {
        term: 'String (str)',
        definition: 'Tırnak işaretleri içinde tanımlanan harf, kelime veya cümlelerden oluşan metin veri tipidir.',
      },
      {
        term: 'Integer (int) ve Float',
        definition: 'int tam sayıları, float ise nokta ile ayrılan ondalıklı sayıları temsil eden veri tipleridir.',
      },
      {
        term: 'Boolean (bool)',
        definition: 'Yalnızca True (Doğru) veya False (Yanlış) mantıksal değerlerini alabilen veri tipidir.',
      },
      {
        term: 'Tip Dönüşümü (Casting)',
        definition: 'Bir verinin türünü int(), float() veya str() komutlarıyla başka bir veri tipine çevirme işlemidir.',
      },
    ],
    examScenarios: [
      {
        id: '8-1-s1',
        title: 'Senaryo 1: İki Sayıyı Toplarken "1020" Çıkması Hatası',
        question:
          'Bir öğrenci klavyeden iki sayı alıp toplamını yazdırmak için şu kodu yazmıştır:\n`a = input("1. Sayı: ")`\n`b = input("2. Sayı: ")`\n`print(a + b)`\nKullanıcı 10 ve 20 girdiğinde ekranda 30 yerine 1020 yazmaktadır. Bunun nedeni nedir ve kod nasıl düzeltilmelidir?',
        sampleAnswer:
          '`input()` fonksiyonu girilen değerleri otomatik olarak metin (str) tipinde alır. İki metin `+` ile toplandığında yan yana birleştirilir ("10" + "20" = "1020"). Çözüm için `a = int(input("1. Sayı: "))` ve `b = int(input("2. Sayı: "))` şeklinde tam sayıya dönüştürülmelidir.',
        evaluationFocus:
          'Student should explain that input() returns string by default so + concatenates them, and fix it with int() or float() conversion.',
      },
      {
        id: '8-1-s2',
        title: 'Senaryo 2: Veri Tiplerini Belirleme',
        question:
          'Bir e-okul öğrenci profilinde şu bilgiler tutulmaktadır: `ogrenci_adi = "Ayşe"`, `sinif = 8`, `not_ortalamasi = 92.4`, `mezun_mu = False`. Bu dört değişkenin veri tiplerini sırasıyla yazınız.',
        sampleAnswer:
          '`ogrenci_adi`: String (str), `sinif`: Integer (int), `not_ortalamasi`: Float (float), `mezun_mu`: Boolean (bool).',
        evaluationFocus:
          'Student must accurately match all 4 variables to str, int, float, and bool.',
      },
    ],
  },
  {
    id: '8-2',
    code: '8.2',
    grade: 8,
    title: 'Programlamada Karar Yapıları, Döngüler ve Yeniden Kullanılabilir Fonksiyonlar',
    summary:
      'Metin tabanlı kodlamada girinti kurallarına göre if-elif-else kararları, for/while döngüleri ve parametre alıp değer döndüren fonksiyonları yazıyoruz.',
    mebOutcome:
      'BT.8.3.2 — Metin tabanlı programlamada kontrol yapıları ve fonksiyonlar kullanarak program geliştirir.',
    estimatedMinutes: 18,
    sections: [
      {
        heading: 'Girinti (Indentation) ve Koşul Blokları',
        content:
          'Python gibi dillerde hangi komutun bir koşulun veya döngünün içinde çalıştığı satır başındaki boşluklarla (girinti) belirlenir. `if puan >= 50:` satırının altına 4 boşluk içeriden yazılan komutlar yalnızca koşul doğruysa çalışır; girintisi olmayan satırlar ise koşuldan bağımsız olarak çalışmaya devam eder.',
        dailyExample:
          'Bir kitapta alt başlıkların biraz içeriden başlaması gibi, `if` altındaki girintili satırlar o koşula ait görevleri gösterir.',
      },
      {
        heading: 'for ve while Döngüleri ile Tekrarlayan İşler',
        content:
          '`for i in range(1, 6):` komutu `i` değişkenine sırasıyla 1, 2, 3, 4, 5 değerlerini vererek bloğu 5 kez çalıştırır (son sınır dahil edilmez). `while sayac < 10:` döngüsü ise şart doğru olduğu sürece çalışır; koşulu sonlandıracak artırma/güncelleme adımı mutlaka döngü içine yazılmalıdır.',
        dailyExample:
          '10 öğrencinin sınav notunu tek tek kontrol etmek için `for` döngüsü yazarak 10 ayrı `if` bloğu yazmaktan kurtuluruz.',
      },
      {
        heading: 'Fonksiyonlar (def): Bir Kez Yaz, Her Yerde Kullan',
        content:
          'Belirli bir görevi yerine getiren, isimlendirilmiş kod bloklarına fonksiyon denir. `def alan_hesapla(kenar):` şeklinde tanımlanır. Parametreler fonksiyona dışarıdan veri taşır; `return` komutu ise hesaplanan sonucu çağrıldığı yere geri gönderir. Bu sayede kodumuz sade, düzenli ve hatasız olur.',
        dailyExample:
          'Bir hesap makinesi uygulamasında KDV hesaplama formülünü bir kez `def kdv_ekle(fiyat):` fonksiyonu olarak yazarsan sepetteki yüzlerce ürün için aynı fonksiyonu çağırabilirsin.',
      },
    ],
    didYouKnow:
      'Yazılım mühendisliğinde "DRY" (Don’t Repeat Yourself — Kendini Tekrar Etme) altın kuraldır. Aynı kodu iki veya daha fazla yerde kopyalamak yerine fonksiyon yazmak her zaman en iyi yöntemdir.',
    keyTerms: [
      {
        term: 'Girinti (Indentation)',
        definition: 'Kod bloklarının sınırlarını ve hangi kontrol yapısına ait olduğunu belirleyen satır başı boşluğudur.',
      },
      {
        term: 'range() Fonksiyonu',
        definition: 'for döngülerinde başlangıçtan bitiş sınırının bir eksiğine kadar sayı dizisi üretir.',
      },
      {
        term: 'Fonksiyon (def)',
        definition: 'Belirli bir işi yapmak üzere tanımlanan, istenilen yerden çağrılabilen yeniden kullanılabilir kod bloğudur.',
      },
      {
        term: 'Parametre ve return',
        definition: 'Parametre fonksiyonun aldığı girdiyi, return ise fonksiyonun ürettiği geri dönüş değerini ifade eder.',
      },
    ],
    examScenarios: [
      {
        id: '8-2-s1',
        title: 'Senaryo 1: Fonksiyon ile Çift Sayı Kontrolü',
        question:
          'Parametre olarak bir sayı alan ve bu sayının 2’ye bölümünden kalan 0 ise "Çift", değilse "Tek" metnini geri döndüren (`return`) bir Python fonksiyonu tasarımını veya sözde kodunu yazınız. Bu fonksiyonu 14 sayısı için çağırdığımızda ne sonuç verir?',
        sampleAnswer:
          '`def tek_cift(sayi):`\n`    if sayi % 2 == 0:`\n`        return "Çift"`\n`    else:`\n`        return "Tek"`\n14 sayısı için 14 % 2 == 0 olduğundan fonksiyon `"Çift"` değerini döndürür.',
        evaluationFocus:
          'Student should define a parameterized function using modulo (%) check with return values, and correctly evaluate 14 as "Çift".',
      },
      {
        id: '8-2-s2',
        title: 'Senaryo 2: range(1, 5) Döngüsünün Çıktısı',
        question:
          'Aşağıdaki kod çalıştırıldığında ekranda hangi sayılar ve toplam kaç satır çıktı oluşur?\n`toplam = 0`\n`for i in range(1, 5):`\n`    toplam = toplam + i`\n`print(toplam)`',
        sampleAnswer:
          '`range(1, 5)` 1, 2, 3, 4 sayılarını üretir (5 dahil değildir). Döngüde `toplam` sırasıyla 1, 3, 6, 10 olur. `print(toplam)` döngünün dışında (girintisiz) olduğu için ekrana yalnızca 1 satır olarak `10` yazılır.',
        evaluationFocus:
          'Student must note that range(1, 5) covers 1..4, compute sum = 10, and observe that print is outside the loop so it prints once.',
      },
    ],
  },
  {
    id: '8-3',
    code: '8.3',
    grade: 8,
    title: 'Fiziksel Bilişim, Sensörler, Eyleyiciler, Nesnelerin İnterneti (IoT) ve Robotik Sistemler',
    summary:
      'Mikrodenetleyici kartlarla fiziksel dünyayı algılayan sensörleri, harekete geçiren eyleyicileri ve internete bağlı akıllı IoT sistemlerini öğreniyoruz.',
    mebOutcome:
      'BT.8.4.1 — Sensör, eyleyici, mikrodenetleyici ve Nesnelerin İnterneti (IoT) kavramlarını robotik sistemler üzerinde açıklar.',
    estimatedMinutes: 16,
    sections: [
      {
        heading: 'Fiziksel Bilişim ve Mikrodenetleyiciler',
        content:
          'Yazdığımız kodların yalnızca ekranda kalmayıp gerçek dünyadaki ışık, ses ve motorları kontrol etmesine fiziksel bilişim denir. Arduino, micro:bit veya Deneyap Kart gibi mikrodenetleyici geliştirme kartları, sensörlerden gelen sinyalleri okuyup programladığımız mantığa göre çıkış elemanlarını yönetir.',
        dailyExample:
          'Deneyap Kart veya Arduino’ya bağladığın bir butonla odandaki LED lambayı yakıp söndürmek temel bir fiziksel bilişim projesidir.',
      },
      {
        heading: 'Sensörler (Algılayıcılar) ve Eyleyiciler (Aktüatörler)',
        content:
          'Sensörler ortamdan bilgi toplayan giriş elemanlarıdır: Ultrasonik sensör mesafe ölçer, LDR ışık şiddetini algılar, DHT11 sıcaklık ve nem ölçer, PIR ise hareket algılar. Eyleyiciler ise fiziksel tepki üreten çıkış elemanlarıdır: LED ışık verir, buzzer ses çıkarır, servo motor belirli açıda döner.',
        dailyExample:
          'Alışveriş merkezlerinin otomatik kapılarında hareket sensörü (giriş) insanı algılar, motor eyleyicisi (çıkış) kapıyı açar.',
      },
      {
        heading: 'Nesnelerin İnterneti (IoT) ve Akıllı Sistemler',
        content:
          'Sensörlere ve internete bağlanabilen günlük nesnelerin birbirleriyle veri alışverişi yapmasına Nesnelerin İnterneti (IoT) denir. Akıllı sulama sistemleri, uzaktan kontrol edilen ev kombileri veya akıllı saatler sağlık ve enerji verilerini buluta aktararak yaşamı kolaylaştırır. Ancak bu cihazların da güçlü parolalarla siber güvenliği sağlanmalıdır.',
        dailyExample:
          'Akıllı tarım uygulamasında tarladaki nem sensörü veri düşük çıkınca çiftçinin telefonuna bildirim yollar ve uzaktan su vanasını açtırır.',
      },
    ],
    didYouKnow:
      'Türkiye’nin teknoloji hamlesi kapsamında geliştirilen yerli Deneyap Kart, dahili Wi-Fi ve Bluetooth özelliği sayesinde öğrencilerin IoT ve robotik projelerini kolayca üretmesini sağlar!',
    keyTerms: [
      {
        term: 'Sensör (Algılayıcı)',
        definition: 'Işık, sıcaklık, mesafe veya hareket gibi fiziksel büyüklükleri elektrik sinyaline çeviren giriş birimidir.',
      },
      {
        term: 'Eyleyici (Aktüatör)',
        definition: 'Mikrodenetleyiciden gelen komuta göre ışık, ses veya hareket üreten çıkış birimidir (motor, LED, buzzer).',
      },
      {
        term: 'Mikrodenetleyici Kart',
        definition: 'Sensör verilerini okuyup programlanan algoritmaya göre eyleyicileri yöneten küçük bilgisayardır.',
      },
      {
        term: 'Nesnelerin İnterneti (IoT)',
        definition: 'Fiziksel cihazların sensörler ve internet aracılığıyla veri toplayıp iletişim kurduğu akıllı ağ ekosistemidir.',
      },
    ],
    examScenarios: [
      {
        id: '8-3-s1',
        title: 'Senaryo 1: Araç Park Sensörü Tasarımı',
        question:
          'Otomobillerdeki geri görüş park yardım sisteminin bir modelini geliştiriyorsunuz. Araç arkasındaki duvara 30 cm’den fazla yaklaştığında uyarı sesi vermesi ve kırmızı ışığın yanması isteniyor. Bu sistemde kullanılacak 1 adet sensörü ve 2 adet eyleyiciyi görevleriyle birlikte yazınız.',
        sampleAnswer:
          'Sensör: Ultrasonik mesafe sensörü (aracın duvara olan uzaklığını ölçer). Eyleyiciler: 1) Buzzer (mesafe 30 cm altına düştüğünde sesli uyarı verir), 2) Kırmızı LED (görsel uyarı ışığı yakar).',
        evaluationFocus:
          'Student should pick ultrasonic distance sensor (mesafe sensörü) as sensor, and buzzer + red LED as actuators with clear roles.',
      },
      {
        id: '8-3-s2',
        title: 'Senaryo 2: IoT Akıllı Ev Güvenlik Önlemi',
        question:
          'Bir aile evindeki akıllı güvenlik kamerasını ve akıllı termostatı cep telefonlarından yönetmektedir. Cihazların ilk kurulumunda üreticinin koyduğu "admin / 1234" varsayılan şifresi değiştirilmemiştir. Bu IoT sisteminde ortaya çıkabilecek güvenlik riskini ve alınması gereken önlemi açıklayınız.',
        sampleAnswer:
          'Varsayılan şifreler internet üzerinde herkes tarafından bilindiği için kötü niyetli kişiler kameraya veya ısıtma sistemine izinsiz erişebilir. Önlem olarak kurulumda hemen güçlü ve benzersiz bir parola belirlenmeli ve cihaz yazılımı güncel tutulmalıdır.',
        evaluationFocus:
          'Student should explain the unauthorized access risk from default credentials in IoT devices and advise changing to strong unique passwords + updating firmware.',
      },
    ],
  },
  {
    id: '8-4',
    code: '8.4',
    grade: 8,
    title: 'Yapay Zeka, Makine Öğrenmesi Temelleri ve Etik / Sorumlu Yapay Zeka Kullanımı',
    summary:
      'Yapay zekanın nasıl veriden öğrendiğini, etiketli eğitim verisi ile sınıflandırma mantığını ve önyargısız, etik yapay zeka kullanım ilkelerini keşfediyoruz.',
    mebOutcome:
      'BT.8.4.2 — Yapay zeka ve makine öğrenmesi süreçlerini kavrar, yapay zekanın etik ve sorumlu kullanımını değerlendirir.',
    estimatedMinutes: 17,
    sections: [
      {
        heading: 'Yapay Zeka ve Makine Öğrenmesi Nasıl Çalışır?',
        content:
          'Klasik programlamada tüm kuralları biz tek tek yazarız. Makine öğrenmesinde (Machine Learning) ise bilgisayara yüzlerce veya binlerce örnek veri veririz; sistem bu verilerdeki örüntüleri kendisi öğrenir. Örneğin 500 kedi ve 500 köpek fotoğrafıyla eğitilen bir model, daha önce hiç görmediği yeni bir fotoğrafı sınıflandırabilir.',
        dailyExample:
          'E-posta kutunun reklam ve dolandırıcılık mesajlarını otomatik olarak "İstenmeyen (Spam)" klasörüne ayırması makine öğrenmesiyle gerçekleşir.',
      },
      {
        heading: 'Eğitim Verisinin Kalitesi ve Veri Önyargısı (Bias)',
        content:
          'Bir yapay zeka modelinin doğruluğu, eğitildiği verinin kalitesine ve çeşitliliğine bağlıdır. Eğer meyve tanıyan bir modele sadece kırmızı elma fotoğrafları gösterirsek, yeşil elma gördüğünde bunu tanıyamayabilir! Eksik veya tek taraflı verilerle eğitilen sistemler hatalı ve adaletsiz kararlar üretir; buna veri önyargısı denir.',
        dailyExample:
          'Yalnızca yetişkin sesleriyle eğitilmiş bir sesli asistan, çocukların sesini ve telaffuzunu anlamakta zorlanabilir.',
      },
      {
        heading: 'Etik ve Sorumlu Yapay Zeka Kullanımı',
        content:
          'Yapay zeka araçları ödev araştırırken veya fikir üretirken harika bir yardımcıdır; ancak ürettiği bilgilerin doğruluğu mutlaka insan tarafından kontrol edilmelidir (yapay zeka bazen yanlış veya uydurma bilgi üretebilir). Ayrıca izinsiz sahte görüntü/ses (deepfake) üretmek, kişisel verileri gizlice kullanmak ve ödevin tamamını yapay zekaya yaptırıp kendi emeğimiz gibi sunmak etik değildir.',
        dailyExample:
          'Bir konuda zorlandığında yapay zekadan konuyu örneklerle açıklamasını istemek sorumlu bir öğrenmedir; ancak metni okumadan kopyalayıp ödev diye vermek öğrenme amacına aykırıdır.',
      },
    ],
    didYouKnow:
      'Alan Turing, 1950 yılında bir makinenin insan gibi düşünüp düşünemediğini ölçmek için ünlü "Turing Testi"ni önermiş ve modern yapay zekanın temellerini atmıştır.',
    keyTerms: [
      {
        term: 'Makine Öğrenmesi',
        definition: 'Bilgisayarların açık kurallar yazılmadan verilerden örüntü çıkararak öğrenmesini sağlayan yapay zeka dalıdır.',
      },
      {
        term: 'Eğitim Verisi',
        definition: 'Yapay zeka modelinin öğrenmesi için kullanılan örnek ve etiketlenmiş veri kümesidir.',
      },
      {
        term: 'Veri Önyargısı (Bias)',
        definition: 'Eğitim verisinin dengesiz veya eksik olması nedeniyle yapay zekanın hatalı ya da adaletsiz sonuçlar üretmesidir.',
      },
      {
        term: 'Deepfake (Derin Sahtecilik)',
        definition: 'Yapay zeka kullanılarak bir kişinin yüzünün veya sesinin gerçeğe çok yakın biçimde taklit edilmesi tekniğidir.',
      },
    ],
    examScenarios: [
      {
        id: '8-4-s1',
        title: 'Senaryo 1: Geri Dönüşüm Robotunda Eğitim Hatası',
        question:
          'Bir okul takımı plastik şişeleri ve cam şişeleri ayıran bir yapay zeka kamerası geliştirmiştir. Ancak eğitim sırasında sisteme 200 adet şeffaf plastik şişe fotoğrafı, yalnızca 10 adet cam şişe fotoğrafı yüklenmiştir. Test aşamasında robot çoğu cam şişeyi de "plastik" olarak sınıflandırmaktadır. Bu sorunun nedeni nedir ve nasıl çözülür?',
        sampleAnswer:
          'Sorunun nedeni dengesiz eğitim verisi (veri önyargısı) kullanılmasıdır. Model plastik şişeyi çok iyi tanımış ancak cam şişe için yeterli çeşitlilikte örnek görmemiştir. Çözüm için her iki sınıftan da eşit sayıda ve farklı açılardan çekilmiş yeterli miktarda fotoğraf eklenip model yeniden eğitilmelidir.',
        evaluationFocus:
          'Student should identify imbalanced training data / data bias and recommend collecting balanced, diverse samples for both plastic and glass classes.',
      },
      {
        id: '8-4-s2',
        title: 'Senaryo 2: Ders Araştırmasında Sorumlu Yapay Zeka',
        question:
          'Can, yapay zeka sohbet aracından Cumhuriyet dönemi bilim insanları hakkında bir paragraf istemiş, gelen bilgilerin doğruluğunu başka kaynaklardan kontrol etmeden ve metni kendi cümleleriyle düzenlemeden sunumuna koymuştur. Can’ın davranışındaki iki hatayı ve sorumlu kullanım ilkesini açıklayınız.',
        sampleAnswer:
          '1) Yapay zeka araçları zaman zaman hatalı veya eksik bilgi üretebileceği için bilgileri güvenilir kaynaklardan doğrulamaması hatadır. 2) İçeriği hiç inceleyip kendi emeğini katmadan doğrudan kopyalaması akademik dürüstlüğe aykırıdır. Sorumlu kullanımda yapay zeka yardımcı rehber olarak görülmeli, bilgiler teyit edilmelidir.',
        evaluationFocus:
          'Student should point out failure to fact-check AI output and unedited copy-pasting without personal effort, framing AI as an assistive tool.',
      },
    ],
  },
];
