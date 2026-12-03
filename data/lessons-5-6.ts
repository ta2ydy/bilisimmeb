import type { Lesson } from '@/types/curriculum';

export const lessonsGrade5And6: Lesson[] = [
  // ==========================================
  // 5. SINIF
  // ==========================================
  {
    id: '5-1',
    code: '5.1',
    grade: 5,
    title: 'Bilişim Teknolojilerinin Günlük Yaşamdaki Önemi, Veri ve Bilgi Kavramları',
    summary:
      'Bilişim teknolojilerinin eğitimden sağlığa hayatımızı nasıl kolaylaştırdığını, ham veri ile işlenmiş bilgi arasındaki farkı keşfediyoruz.',
    mebOutcome:
      'BT.5.1.1 — Bilişim teknolojilerinin günlük yaşamdaki rolünü ve veri-bilgi dönüşümünü açıklar.',
    estimatedMinutes: 14,
    sections: [
      {
        heading: 'Bilişim Teknolojileri Hayatımızın Neresinde?',
        content:
          'Bilişim teknolojileri; bilginin toplanması, işlenmesi, depolanması ve ağlar üzerinden paylaşılmasını sağlayan tüm araç ve yöntemlerdir. Akıllı tahtalardan e-Okul sistemine, hastanelerdeki randevu ekranlarından toplu taşımadaki akıllı kartlara kadar her alanda bilişim sistemleri görev yapar.',
        dailyExample:
          'Sabah okula giderken bindiğin otobüste kartını okuttuğunda sistem bakiyeni saniyeler içinde kontrol eder ve düşer. Bu işlem bir bilişim sisteminin anlık veri işlemesine örnektir.',
      },
      {
        heading: 'Veri (Data) ve Bilgi (Information) Farkı Nedir?',
        content:
          'Henüz işlenmemiş, tek başına tam bir anlam taşımayan ham sayılara, kelimelere veya sembollere veri denir. Bu verilerin bir araya getirilip düzenlenmesi, sıralanması veya yorumlanmasıyla elde edilen anlamlı sonuca ise bilgi adı verilir.',
        dailyExample:
          'Defterine tek başına yazılmış "38,5" sayısı sadece bir veridir. Ancak "Zeynep’in ateş ölçümü 38,5 °C çıktı, dinlenmesi gerekiyor" ifadesi işlenmiş bir bilgidir.',
      },
      {
        heading: 'Bilişim Araçlarını Sağlıklı ve Dengeli Kullanmak',
        content:
          'Teknolojiyi verimli kullanmak kadar fiziksel sağlığımızı korumak da önemlidir. Ekran karşısında dik oturmak, gözümüzü ekrandan yaklaşık 50–70 cm uzakta tutmak ve her 20 dakikada bir 20 saniye uzağa bakarak gözlerimizi dinlendirmek (20-20-20 kuralı) gerekir.',
        dailyExample:
          'Ödevini bilgisayarda hazırlarken sandalyenin yüksekliğini ayakların yere tam basacak şekilde ayarlamak bel ve boyun ağrılarını önler.',
      },
    ],
    didYouKnow:
      'Dünyada her gün yaklaşık 400 milyon terabayttan fazla yeni veri üretiliyor. Bu, saniyede milyonlarca fotoğrafın, mesajın ve sensör ölçümünün dijital ortama kaydedilmesi anlamına geliyor!',
    keyTerms: [
      {
        term: 'Bilişim Teknolojileri',
        definition: 'Bilgiyi toplamak, işlemek, saklamak ve iletmek için kullanılan donanım ve yazılımların bütünüdür.',
      },
      {
        term: 'Veri (Data)',
        definition: 'İşlenmemiş, tek başına anlamı sınırlı olan ham sayı, metin, ses veya görüntü parçalarıdır.',
      },
      {
        term: 'Bilgi (Information)',
        definition: 'Verilerin düzenlenmesi, sınıflandırılması ve yorumlanmasıyla ortaya çıkan anlamlı sonuçtur.',
      },
      {
        term: 'Ergonomi',
        definition: 'Teknolojik araçların insan vücuduna ve sağlığına en uygun biçimde tasarlanıp kullanılmasıdır.',
      },
    ],
    examScenarios: [
      {
        id: '5-1-s1',
        title: 'Senaryo 1: Okul Kantini Veri-Bilgi Dönüşümü',
        question:
          'Okul kantini görevlisi gün sonunda defterine sadece şu sayıları not almıştır: "42, 18, 65". Müdür yardımcısı bu sayılara bakarak ne anlama geldiğini sorar. Kantinci ise "42 tost, 18 ayran, 65 su satıldı; en çok su tercih edildi" açıklamasını yapar. Bu örnekte ham veri ve işlenmiş bilgi hangileridir? Nedenini açıklayınız.',
        sampleAnswer:
          'Defterdeki tek başına duran "42, 18, 65" sayıları ham veridir; çünkü yanlarında neyi ifade ettikleri yazmadığı için tek başlarına anlam taşımazlar. Kantincinin hangi üründen kaç adet satıldığını eşleştirerek "en çok su tercih edildi" sonucuna ulaşması ise işlenmiş bilgidir.',
        evaluationFocus:
          'Student should clearly identify "42, 18, 65" as raw data (veri) lacking context, and the categorized sales summary / conclusion ("en çok su tercih edildi") as processed, meaningful information (bilgi).',
      },
      {
        id: '5-1-s2',
        title: 'Senaryo 2: Sağlık ve Eğitimde Bilişim Kullanımı',
        question:
          'Kerem, hastalandığı için MHRS üzerinden randevu alarak doktora gitmiş ve doktor önceki tahlil sonuçlarını ekranından incelemiştir. Aynı gün Kerem’in öğretmeni de EBA üzerinden ödev göndermiştir. Bu iki durumda bilişim teknolojilerinin sağladığı iki temel faydayı yazınız.',
        sampleAnswer:
          '1) Sağlık alanında zaman tasarrufu ve geçmiş tıbbi kayıtlara hızlı erişim sağlamıştır (sıra beklemeden randevu ve dijital tahlil takibi). 2) Eğitim alanında zaman ve mekândan bağımsız olarak ders materyallerine ve ödevlere ulaşmayı kolaylaştırmıştır.',
        evaluationFocus:
          'Student should mention concrete benefits in both healthcare (fast appointments, digital health record access) and education (remote access to assignments, speed/convenience).',
      },
    ],
  },
  {
    id: '5-2',
    code: '5.2',
    grade: 5,
    title: 'Bilgisayar Sistemleri: Donanım Birimleri (Giriş, İşlem, Depolama, Çıkış) ve Yazılım Türleri',
    summary:
      'Bilgisayarın dokunabildiğimiz fiziksel parçalarını görevlerine göre sınıflandırıyor, işletim sistemleri ve uygulama yazılımlarını tanıyoruz.',
    mebOutcome:
      'BT.5.1.2 — Donanım birimlerini işlevlerine göre sınıflandırır ve yazılım türlerini ayırt eder.',
    estimatedMinutes: 16,
    sections: [
      {
        heading: 'Donanım Nedir ve Hangi Birimlerden Oluşur?',
        content:
          'Bilgisayarın gözle görebildiğimiz ve elle dokunabildiğimiz tüm fiziksel parçalarına donanım denir. Donanımlar yaptıkları göreve göre dört ana gruba ayrılır: Giriş birimleri dış dünyadan veri alır, işlem birimleri veriyi hesaplar, depolama birimleri veriyi saklar ve çıkış birimleri sonucu bize sunar.',
        dailyExample:
          'Klavyeden "25 + 15" yazdığında klavye giriş birimidir. İşlemci (CPU) toplama işlemini yapar. Sonuç olan "40" sayısını ekranda görmeni sağlayan monitör ise çıkış birimidir.',
      },
      {
        heading: 'İç Donanım ve Dış Donanım Parçaları',
        content:
          'Kasanın içinde yer alan anakart, işlemci (CPU), bellek (RAM), ekran kartı ve sabit disk (SSD/HDD) iç donanım birimleridir. Monitör, klavye, fare, yazıcı ve hoparlör gibi kasanın dışından bağlanan parçalar ise dış donanım (çevre birimleri) olarak adlandırılır.',
        dailyExample:
          'RAM elektrik kesildiğinde içindeki geçici verileri siler; bu yüzden ödevini kaydetmeden bilgisayar kapanırsa son yazdıkların kaybolabilir. SSD ise dosyalarını kalıcı olarak saklar.',
      },
      {
        heading: 'Yazılım Türleri: İşletim Sistemi ve Uygulama Yazılımları',
        content:
          'Donanımların nasıl çalışacağını belirleyen komutlar topluluğuna yazılım denir. Bilgisayarı açtığımızda donanım ile aramızda köprü kuran temel yazılıma işletim sistemi (Windows, Pardus, macOS, Android, iOS) denir. Kelime işlemci, çizim programı veya tarayıcı gibi belirli bir işi yapmak için yüklediğimiz programlar ise uygulama yazılımlarıdır.',
        dailyExample:
          'Telefonunda Android veya iOS bir işletim sistemidir; ders çalıştığın tarayıcı ya da not alma uygulaması ise uygulama yazılımıdır.',
      },
    ],
    didYouKnow:
      'TÜBİTAK ULAKBİM tarafından geliştirilen yerli ve milli işletim sistemimiz Pardus, okullardaki etkileşimli tahtaların pek çoğunda aktif olarak kullanılmaktadır!',
    keyTerms: [
      {
        term: 'Giriş Birimi',
        definition: 'Bilgisayara dışarıdan komut veya veri aktarılmasını sağlayan donanımlardır (klavye, fare, mikrofon, tarayıcı).',
      },
      {
        term: 'İşlemci (CPU)',
        definition: 'Bilgisayarın beyni gibi çalışarak tüm mantıksal ve matematiksel işlemleri yürüten ana birimdir.',
      },
      {
        term: 'RAM ve SSD',
        definition: 'RAM verileri geçici tutan hızlı bellektir; SSD ise dosyaları elektrik kesilse bile kalıcı saklayan depolama birimidir.',
      },
      {
        term: 'İşletim Sistemi',
        definition: 'Tüm donanım ve yazılımları yöneten, kullanıcı ile bilgisayar arasında iletişim kuran ana sistem yazılımıdır.',
      },
    ],
    examScenarios: [
      {
        id: '5-2-s1',
        title: 'Senaryo 1: Sesli Sunum Hazırlayan Öğrencinin Donanımları',
        question:
          'Elif, fen bilimleri dersi için bilgisayarında sesli bir sunum hazırlıyor. Önce mikrofonla kendi sesini kaydediyor, ardından hazırladığı slaytları renkli yazıcıdan çıktı alıyor ve son olarak hoparlörden ses kaydını dinliyor. Elif’in kullandığı mikrofon, yazıcı ve hoparlörün hangi donanım grubuna (giriş/çıkış) girdiğini gerekçesiyle yazınız.',
        sampleAnswer:
          'Mikrofon, sesi bilgisayara aktardığı için giriş birimidir. Yazıcı, bilgisayardaki belgeyi kâğıda aktardığı için çıkış birimidir. Hoparlör ise bilgisayardaki sesi dışarıya verdiği için çıkış birimidir.',
        evaluationFocus:
          'Student must classify mikrofon as giriş birimi, and yazıcı and hoparlör as çıkış birimi with clear directional reasoning (into computer vs out to user).',
      },
      {
        id: '5-2-s2',
        title: 'Senaryo 2: İşletim Sistemi Olmazsa Ne Olur?',
        question:
          'Yeni alınan bir masaüstü bilgisayara henüz hiçbir işletim sistemi kurulmamıştır. Bilgisayarı açan Can, sadece siyah bir ekranda hata yazısı görmekte ve sunum programını kuramamaktadır. İşletim sisteminin görevini açıklayarak Can’ın neden doğrudan uygulama programı kuramadığını anlatınız.',
        sampleAnswer:
          'İşletim sistemi, donanım parçalarını yöneten ve uygulama yazılımlarının çalışabileceği zemini hazırlayan temel yazılımdır. İşletim sistemi olmadan uygulama yazılımları donanımla iletişim kuramaz ve çalıştırılamaz.',
        evaluationFocus:
          'Student should explain that the operating system acts as the bridge/manager between hardware and application software, making it required before running apps.',
      },
    ],
  },
  {
    id: '5-3',
    code: '5.3',
    grade: 5,
    title: 'Dosya Yönetimi, Klasör Organizasyonu, Dosya Uzantıları ve Bulut/Yerel Depolama',
    summary:
      'Dijital dosyalarımızı düzenli klasör yapılarıyla saklamayı, dosya uzantılarından türünü tanımayı ve yerel ile bulut depolamayı karşılaştırmayı öğreniyoruz.',
    mebOutcome:
      'BT.5.1.3 — Dosya ve klasör yönetimi yapar, yaygın dosya uzantılarını ve depolama yöntemlerini ayırt eder.',
    estimatedMinutes: 15,
    sections: [
      {
        heading: 'Dosya ve Klasör Düzeni Neden Önemlidir?',
        content:
          'Bilgisayarda kaydettiğimiz her metin, resim, ses veya video birer dosyadır. Dosyaları konularına göre gruplayıp sakladığımız dijital kutulara ise klasör denir. Masaüstünü yüzlerce dağınık dosyayla doldurmak yerine "5_Sinif_Dersler > Fen_Bilimleri > Projeler" gibi hiyerarşik klasör ağaçları kurmak aradığımızı saniyeler içinde bulmamızı sağlar.',
        dailyExample:
          'Okul çantandaki tüm defter ve kalemleri tek bir göze tıkıştırmak yerine ders dosyalarını ayrı bölmelere koymak gibi, klasörler de bilgisayarını düzenli tutar.',
      },
      {
        heading: 'Dosya Uzantıları Bize Ne Söyler?',
        content:
          'Bir dosya adının sonunda noktadan sonra gelen genellikle 3-4 harflik kısaltmaya dosya uzantısı denir. İşletim sistemi bu uzantıya bakarak dosyayı hangi programla açacağına karar verir. Örneğin ".docx" kelime işlemci belgesi, ".png" veya ".jpg" resim, ".mp3" ses, ".mp4" video, ".pdf" taşınabilir belge ve ".zip" sıkıştırılmış arşiv dosyasıdır.',
        dailyExample:
          '"tatil_fotografi.jpg" dosyasına çift tıkladığında bilgisayar uzantıya bakarak bunu müzik çalarla değil, fotoğraf görüntüleyici ile açar.',
      },
      {
        heading: 'Yerel Depolama mı, Bulut Depolama mı?',
        content:
          'Dosyaları bilgisayarın kendi diskinde (SSD/HDD) veya USB bellekte saklamak yerel depolamadır; internet gerektirmez ancak cihaz bozulursa veya yanımızda değilse dosyalara ulaşamayız. Dosyaları internet üzerindeki güvenli sunucularda saklamak ise bulut depolamadır; farklı cihazlardan her yerden erişim ve kolay paylaşım sağlar.',
        dailyExample:
          'Okulda hazırladığın sunumu bulut sürücüne yüklersen eve gittiğinde USB bellek unutsan bile internet üzerinden sunumuna erişip düzenleyebilirsin.',
      },
    ],
    didYouKnow:
      'Türkçe karakterler ve boşluklar bazı eski sunucularda sorun çıkarabildiği için yazılım geliştiriciler dosya adlarında genellikle "odev_raporu_v1.pdf" gibi alt çizgi (_) kullanmayı tercih ederler.',
    keyTerms: [
      {
        term: 'Dosya Uzantısı',
        definition: 'Dosya adının sonundaki nokta ve harflerden oluşan, dosyanın türünü belirten bölümdür (.pdf, .png, .mp4).',
      },
      {
        term: 'Klasör (Dizin)',
        definition: 'Benzer dosyaları veya alt klasörleri düzenli biçimde bir arada tutan dijital kapsayıcıdır.',
      },
      {
        term: 'Sıkıştırılmış Dosya (.zip)',
        definition: 'Bir veya birden fazla dosyanın daha az yer kaplaması ve kolay gönderilmesi için paketlenmiş hâlidir.',
      },
      {
        term: 'Bulut Depolama',
        definition: 'Verilerin internet üzerinden erişilen uzak sunucularda saklanması ve yönetilmesi hizmetidir.',
      },
    ],
    examScenarios: [
      {
        id: '5-3-s1',
        title: 'Senaryo 1: Karışık Proje Klasörünü Düzenleme',
        question:
          'Arda’nın USB belleğinde şu 4 dosya karışık hâlde durmaktadır: "sunum.pptx", "arkaplan.png", "fon_muzigi.mp3", "kaynakca.pdf". Arda bu dosyaların her birinin türünü uzantısına bakarak nasıl ayırt edebilir ve nasıl bir klasör yapısı kurmalıdır?',
        sampleAnswer:
          'Arda uzantılara bakarak "sunum.pptx"in sunu, "arkaplan.png"nin görsel, "fon_muzigi.mp3"ün ses ve "kaynakca.pdf"nin belge olduğunu anlar. Ana bir "Proje" klasörü açıp içine "Belgeler", "Görseller" ve "Sesler" şeklinde alt klasörler oluşturarak dosyaları düzenli yerleştirebilir.',
        evaluationFocus:
          'Student should correctly identify the file types from extensions (.pptx, .png, .mp3, .pdf) and propose a logical nested folder organization.',
      },
      {
        id: '5-3-s2',
        title: 'Senaryo 2: Unutulan USB Bellek Sorunu',
        question:
          'Deniz, grup ödevinin son hâlini yalnızca evdeki bilgisayarının masaüstüne kaydetmiş ve okula geldiğinde dosyaya ulaşamamıştır. Deniz bir sonraki grup çalışmasında aynı sorunu yaşamamak için hangi depolama yöntemini kullanmalıdır? Bir avantaj ve bir dikkat edilmesi gereken nokta yazınız.',
        sampleAnswer:
          'Deniz bulut depolama yöntemini kullanmalıdır. Avantajı: İnternet olan her yerden ve okul bilgisayarından dosyaya erişebilir, arkadaşlarıyla paylaşabilir. Dikkat edilmesi gereken nokta: Erişim için internet bağlantısı gerekir ve güçlü bir parola ile hesap güvenliği sağlanmalıdır.',
        evaluationFocus:
          'Student should recommend cloud storage (bulut depolama), give a clear access/sharing advantage, and note a realistic constraint (internet requirement or account security).',
      },
    ],
  },
  {
    id: '5-4',
    code: '5.4',
    grade: 5,
    title: 'Etik Kurallar, Dijital Vatandaşlık, Telif Hakları, Mahremiyet ve Bilişim Suçları',
    summary:
      'İnternet dünyasında saygılı bir dijital vatandaş olmayı, dijital ayak izimizi korumayı, telif haklarına uymayı ve bilişim suçlarını tanımayı öğreniyoruz.',
    mebOutcome:
      'BT.5.2.1 — Dijital vatandaşlık, etik ilkeler, telif hakları ve çevrimiçi mahremiyet kurallarını uygular.',
    estimatedMinutes: 15,
    sections: [
      {
        heading: 'Dijital Vatandaşlık ve İnternet Etiği (Netiket)',
        content:
          'Gerçek yaşamda geçerli olan saygı, dürüstlük ve nezaket kuralları internet ortamında da geçerlidir. Çevrimiçi ortamlarda hakları ve sorumlulukları bilerek güvenli, saygılı davranan kişiye dijital vatandaş denir. Tamamı BÜYÜK HARFLE yazmak internette bağırmak anlamına geldiği için iletişimde özenli bir dil kullanmalıyız.',
        dailyExample:
          'Sınıf sohbet grubunda bir arkadaşının fikrine katılmadığında kırıcı ifadeler kullanmak yerine nazikçe kendi düşünceni açıklamak internet etiğine uygundur.',
      },
      {
        heading: 'Dijital Ayak İzi ve Kişisel Verilerin Mahremiyeti',
        content:
          'İnternette paylaştığımız her fotoğraf, yaptığımız her yorum ve ziyaret ettiğimiz her sayfa arkamızda dijital ayak izi bırakır. T.C. kimlik numarası, ev adresi, okul bilgisi ve telefon numarası gibi kişisel verilerimizi herkesle açık şekilde paylaşmamalı; gizlilik ayarlarımızı kontrol etmeliyiz.',
        dailyExample:
          'Fotoğraf paylaşırken konum bilgisini kapalı tutmak, evinin veya okulunun tam yerinin yabancılar tarafından görülmesini engeller.',
      },
      {
        heading: 'Telif Hakları, Lisanslar ve Bilişim Suçları',
        content:
          'Bir yazarın, fotoğrafçının veya yazılımcının ürettiği eser üzerindeki yasal hakkına telif hakkı denir. İnternetten bulduğumuz bir görseli veya yazıyı kaynak göstermeden kendimizinmiş gibi sunmak hem etik dışıdır hem de telif ihlalidir. Başkasının hesabını ele geçirmek, izinsiz veri çalmak veya sahte kimlikle dolandırıcılık yapmak ise bilişim suçu sayılır ve yasalarla cezalandırılır.',
        dailyExample:
          'Sunumunda ücretsiz kullanabileceğin Creative Commons (CC) lisanslı bir görsel kullandığında bile görselin sahibini kaynakça kısmında belirtmelisin.',
      },
    ],
    didYouKnow:
      'İnternetten silindiğini düşündüğümüz pek çok paylaşım, başkaları tarafından ekran görüntüsü alınmış veya arama motorlarınca arşivlenmiş olabilir. Bu yüzden "paylaş" butonuna basmadan önce iki kez düşünmek en güvenli kuraldır.',
    keyTerms: [
      {
        term: 'Dijital Ayak İzi',
        definition: 'İnternet üzerinde yaptığımız gezinme, beğeni, yorum ve paylaşımların bıraktığı kalıcı izlerdir.',
      },
      {
        term: 'Telif Hakkı',
        definition: 'Bir kişinin emeğiyle ortaya koyduğu fikir ve sanat eserleri üzerindeki yasal koruma hakkıdır.',
      },
      {
        term: 'Creative Commons (CC)',
        definition: 'Eser sahiplerinin belirli koşullar altında (örneğin kaynak göstererek) paylaşım izni verdiği esnek lisans türüdür.',
      },
      {
        term: 'Bilişim Suçu',
        definition: 'Bilgisayar ve ağ sistemleri kullanılarak işlenen yetkisiz erişim, veri hırsızlığı veya dolandırıcılık gibi yasa dışı eylemlerdir.',
      },
    ],
    examScenarios: [
      {
        id: '5-4-s1',
        title: 'Senaryo 1: Ödevde Kaynak Gösterme ve Telif',
        question:
          'Mert, tarih projesi için internetten bir blog yazısını ve üç fotoğrafı kopyalayıp doğrudan kendi ödevine yapıştırmış, altına da sadece kendi adını yazmıştır. Mert’in yaptığı davranış etik ve telif hakları açısından neden yanlıştır? Doğrusu nasıl olmalıdır?',
        sampleAnswer:
          'Başkasının ürettiği yazı ve görselleri izin almadan ve kaynak belirtmeden kendisininmiş gibi sunmak telif hakkı ihlali ve intihal (bilgi hırsızlığı) sayılır. Mert bilgileri kendi cümleleriyle özetlemeli, görsellerde kullanım izni olanları seçmeli ve yararlandığı tüm adresleri kaynakçada belirtmelidir.',
        evaluationFocus:
          'Student should explain plagiarism/copyright violation and state the ethical solution: paraphrasing/using licensed content and citing sources.',
      },
      {
        id: '5-4-s2',
        title: 'Senaryo 2: Sosyal Medyada Kişisel Bilgi Paylaşımı',
        question:
          'Ece, okul bahçesinde çektiği bir fotoğrafı "Bugün okulda çok eğlendik!" notuyla herkese açık bir hesapta paylaşmıştır. Fotoğrafta okulun tabelası ve Ece’nin sınıf arkadaşlarının yüzleri açıkça görünmektedir. Bu paylaşımla ilgili iki gizlilik riskini yazınız.',
        sampleAnswer:
          '1) Okul tabelasının görünmesi ve herkese açık paylaşım yapılması Ece’nin günlük konum bilgisinin yabancılarca öğrenilmesine yol açar. 2) Arkadaşlarının izni olmadan yüzlerinin paylaşılması başkalarının mahremiyet hakkını ihlal eder.',
        evaluationFocus:
          'Student should identify two privacy risks: exposing real-world school location publicly and sharing others’ images without consent.',
      },
    ],
  },

  // ==========================================
  // 6. SINIF
  // ==========================================
  {
    id: '6-1',
    code: '6.1',
    grade: 6,
    title: 'Bilgisayar Ağları (LAN, WAN), İnternetin Çalışma Mantığı ve Bilgiye Erişim / Arama Stratejileri',
    summary:
      'Bilgisayarların ağlar üzerinden nasıl haberleştiğini, LAN ve WAN farkını, IP/DNS mantığını ve arama motorlarında nokta atışı bilgi bulma tekniklerini öğreniyoruz.',
    mebOutcome:
      'BT.6.1.1 — Bilgisayar ağlarını türlerine göre ayırt eder ve etkili arama stratejileriyle bilginin doğruluğunu sorgular.',
    estimatedMinutes: 16,
    sections: [
      {
        heading: 'Bilgisayar Ağları: LAN, MAN ve WAN',
        content:
          'İki veya daha fazla bilgisayarın veri ve donanım paylaşmak için birbirine bağlanmasına bilgisayar ağı denir. Bir okul laboratuvarı veya ev içi gibi dar bir alanı kapsayan ağlara Yerel Alan Ağı (LAN), bir şehir içindeki ağlara Metropol Alan Ağı (MAN), ülkeleri ve kıtaları birbirine bağlayan dev ağlara ise Geniş Alan Ağı (WAN) denir. İnternet dünyadaki en büyük WAN örneğidir.',
        dailyExample:
          'Bilişim sınıfındaki 20 bilgisayarın aynı yazıcıyı paylaşması bir LAN örneğidir; evinden Ankara’daki bir kütüphane sitesine bağlanman ise WAN üzerinden gerçekleşir.',
      },
      {
        heading: 'İnternetin Çalışma Mantığı: IP Adresi ve DNS',
        content:
          'Ağa bağlanan her cihaza diğerlerinden ayırt edilmesi için benzersiz bir sayısal kimlik olan IP adresi verilir (örneğin 192.168.1.15). İnsanların bu sayıları ezberlemesi zor olduğu için Alan Adı Sistemi (DNS), yazdığımız "meb.gov.tr" gibi adresleri otomatik olarak ilgili sunucunun IP adresine çevirir. Modeme gelen veriler yönlendirici (router) yardımıyla en uygun yoldan hedefe ulaşır.',
        dailyExample:
          'DNS sistemi telefonundaki rehbere benzer: Arkadaşının uzun telefon numarasını ezberlemek yerine adına tıkladığında telefon doğru numarayı arar.',
      },
      {
        heading: 'Akıllı Arama Stratejileri ve Güvenilir Bilgi',
        content:
          'Arama motorunda tam ifade aramak için tırnak işareti ("güneş enerjisi"), istemediğimiz kelimeleri çıkarmak için eksi (-oyun), belirli bir sitede aramak için ise site: operatörünü (site:tubitak.gov.tr) kullanabiliriz. Bulduğumuz bilginin doğruluğunu anlamak için alan adı uzantısına (.gov.tr devlet, .edu.tr üniversite), yazarın kimliğine ve güncelliğine mutlaka bakmalıyız.',
        dailyExample:
          'Bir fen ödevi araştırırken ".gov.tr" veya ".edu.tr" uzantılı resmi kaynakları tercih etmek, doğrulanmamış blog bilgilerinden kaçınmanı sağlar.',
      },
    ],
    didYouKnow:
      'İnternet verilerinin kıtalar arasındaki %95’ten fazlası uydular yerine okyanusların tabanına döşenmiş yüksek hızlı fiber optik kablolar üzerinden ışık sinyalleriyle taşınır!',
    keyTerms: [
      {
        term: 'LAN (Yerel Alan Ağı)',
        definition: 'Ev, okul veya ofis gibi birbirine yakın cihazları bağlayan yerel ağ türüdür.',
      },
      {
        term: 'WAN (Geniş Alan Ağı)',
        definition: 'Şehirleri, ülkeleri ve kıtaları kapsayan geniş ölçekli ağ yapısıdır (en büyük örneği İnternet).',
      },
      {
        term: 'IP Adresi ve DNS',
        definition: 'IP cihazın ağdaki sayısal adresidir; DNS ise alan adlarını bu IP adreslerine çeviren sistemdir.',
      },
      {
        term: 'Arama Operatörleri',
        definition: 'Tırnak (" "), eksi (-) ve site: gibi arama sonuçlarını filtreleyip daraltan özel işaretlerdir.',
      },
    ],
    examScenarios: [
      {
        id: '6-1-s1',
        title: 'Senaryo 1: Okul Ağı ve İnternet Bağlantısı',
        question:
          'Bir ortaokuldaki bilgisayar sınıfında tüm bilgisayarlar birbirine kablo ile bağlıdır ve tek bir yazıcıdan çıktı alabilmektedir. Öğrenciler aynı zamanda başka bir şehirdeki müzenin web sitesini ziyaret etmektedir. Bu senaryoda hangi durum LAN, hangi durum WAN kapsamındadır? Açıklayınız.',
        sampleAnswer:
          'Sınıf içindeki bilgisayarların birbirine bağlanıp aynı yazıcıyı kullanması dar bir alanda gerçekleştiği için Yerel Alan Ağı (LAN) kapsamındadır. Başka bir şehirdeki müze sunucusuna internet üzerinden bağlanılması ise Geniş Alan Ağı (WAN) kapsamındadır.',
        evaluationFocus:
          'Student should distinguish the local classroom printer sharing as LAN and the cross-city internet connection to the museum server as WAN.',
      },
      {
        id: '6-1-s2',
        title: 'Senaryo 2: Güvenilir Kaynak ve Akıllı Arama',
        question:
          'Selin, "mars gezegeni" hakkında araştırma yaparken karşısına çok fazla oyun ve reklam sayfası çıkmaktadır. Selin yalnızca TÜBİTAK sitesindeki tam olarak "Mars yüzeyi" ifadesini içeren bilgileri bulmak için arama kutusuna nasıl bir sorgu yazmalıdır?',
        sampleAnswer:
          'Selin arama kutusuna: "Mars yüzeyi" site:tubitak.gov.tr yazmalıdır. Tırnak işareti tam kelime öbeğini arar, site: operatörü ise sonuçları yalnızca güvenilir TÜBİTAK web sitesiyle sınırlar.',
        evaluationFocus:
          'Student should correctly combine exact-phrase quotes ("Mars yüzeyi") and site:tubitak.gov.tr (or minus operator) and explain why.',
      },
    ],
  },
  {
    id: '6-2',
    code: '6.2',
    grade: 6,
    title: 'Siber Güvenlik, Güçlü Parola İlkeleri, Zararlı Yazılımlar ve Siber Zorbalıktan Korunma',
    summary:
      'Hesaplarımızı güçlü parolalar ve iki adımlı doğrulama ile korumayı, oltalama ve zararlı yazılımları tanımayı, siber zorbalığa karşı doğru adımları atmayı öğreniyoruz.',
    mebOutcome:
      'BT.6.2.1 — Siber tehditleri tanır, güçlü parola oluşturur ve siber zorbalığa karşı korunma yollarını açıklar.',
    estimatedMinutes: 16,
    sections: [
      {
        heading: 'Güçlü Parola İlkeleri ve İki Adımlı Doğrulama',
        content:
          'Güçlü bir parola en az 8–12 karakter uzunluğunda olmalı; büyük harf, küçük harf, rakam ve özel sembol (!, ?, #, *) içermelidir. Doğum tarihi, "123456", "qwerty" veya ad-soyad gibi tahmin edilebilir bilgiler asla kullanılmamalı ve her önemli hesap için farklı parola seçilmelidir. İki adımlı doğrulama (2FA) açıldığında parolamız çalınsa bile telefonumuza gelen kod olmadan kimse hesabımıza giremez.',
        dailyExample:
          '"Kedi1905" zayıf ve tahmin edilebilir bir paroladır. Bunun yerine cümle baş harflerinden oluşan "MaviGokyuzu!2026?" gibi karmaşık ama senin hatırlayabileceğin bir yapı çok daha güvenlidir.',
      },
      {
        heading: 'Zararlı Yazılımlar ve Oltalama (Phishing) Tuzakları',
        content:
          'Bilgisayara zarar veren veya verileri çalan yazılımlara zararlı yazılım (malware) denir. Başlıca türleri: kendi kendini kopyalayan virüs ve solucanlar, yararlı bir program gibi görünüp gizlenen Truva atı (Trojan), dosyaları kilitleyip para isteyen fidye yazılımlarıdır (Ransomware). Ayrıca sahte e-posta veya mesajlarla "Hediye kazandınız, hemen tıklayın!" diyerek parola çalmaya çalışan yöntemlere oltalama (phishing) denir.',
        dailyExample:
          'Tanımadığın bir numaradan gelen "Okul bursu kazandın, bilgilerini gir" bağlantısına tıklamadan önce adres çubuğunu kontrol etmeli ve güvensiz bağlantıları asla açmamalısın.',
      },
      {
        heading: 'Siber Zorbalık Nedir, Nasıl Başa Çıkılır?',
        content:
          'Dijital araçlar kullanılarak bir kişiyi kasıtlı ve tekrarlı biçimde üzmek, tehdit etmek, alay etmek veya izinsiz fotoğrafını yaymak siber zorbalıktır. Böyle bir durumla karşılaştığında zorbalığa aynı şekilde karşılık verme, kanıt olarak ekran görüntüsü al, kişiyi engelle ve durumu mutlaka anne-baban veya okul rehber öğretmeninle paylaş.',
        dailyExample:
          'Oyun sohbetinde sürekli kırıcı mesajlar atan bir kullanıcıya öfkeyle cevap vermek yerine ekran görüntüsü alıp onu raporlamak ve engellemek en doğru davranıştır.',
      },
    ],
    didYouKnow:
      '"123456" gibi yaygın bir parola siber saldırı araçları tarafından 1 saniyeden kısa sürede kırılabilirken, 12 karakterli karmaşık bir parolanın denenerek kırılması yüzlerce yıl sürebilir!',
    keyTerms: [
      {
        term: 'Oltalama (Phishing)',
        definition: 'Sahte mesaj veya web siteleriyle kullanıcıyı kandırarak parola ve kişisel bilgi çalma saldırısıdır.',
      },
      {
        term: 'Truva Atı (Trojan)',
        definition: 'Yararlı veya ücretsiz bir oyun/program gibi görünüp bilgisayara sızan zararlı yazılımdır.',
      },
      {
        term: 'İki Adımlı Doğrulama',
        definition: 'Parolaya ek olarak telefona gelen kod veya onay ile hesabın güvenliğini iki katına çıkaran yöntemdir.',
      },
      {
        term: 'Siber Zorbalık',
        definition: 'İnternet ve dijital platformlar üzerinden başkalarına kasıtlı olarak zarar verme veya rahatsız etme davranışıdır.',
      },
    ],
    examScenarios: [
      {
        id: '6-2-s1',
        title: 'Senaryo 1: Sahte Hediye Mesajı (Oltalama)',
        question:
          'Burak’ın e-posta kutusuna "Tebrikler! 10.000 oyun altını kazandınız. Hesap şifrenizi aşağıdaki linke girerek ödülünüzü hemen alın" şeklinde bir mesaj gelmiştir. Mesajın gönderici adresi karmaşık ve tanınmayan bir adrestir. Burak hangi siber tehditle karşı karşıyadır ve ne yapmalıdır?',
        sampleAnswer:
          'Burak bir oltalama (phishing) saldırısıyla karşı karşıyadır. Bağlantıya kesinlikle tıklamamalı, parolasını hiçbir yere girmemeli, mesajı silmeli veya spam/oltalama olarak bildirmelidir.',
        evaluationFocus:
          'Student should identify the attack as oltalama (phishing) and list safe protective actions (do not click, do not share password, report/delete).',
      },
      {
        id: '6-2-s2',
        title: 'Senaryo 2: Oyun Platformunda Siber Zorbalık',
        question:
          'Zeynep’in sınıfından bazı kişiler bir mesajlaşma grubunda Zeynep’in izinsiz çekilmiş bir fotoğrafını paylaşarak onunla alay etmektedir. Zeynep bu durumda hangi üç adımı sırasıyla uygulamalıdır?',
        sampleAnswer:
          '1) Karşılık verip tartışmaya girmemelidir. 2) Durumu belgelemek için ekran görüntüsü almalı ve zorbaları engellemelidir. 3) Ailesine, öğretmenine veya okul rehberlik servisine durumu anlatarak yardım istemelidir.',
        evaluationFocus:
          'Student should mention not retaliating, saving evidence (screenshot)/blocking, and seeking help from trusted adults (parents/teachers).',
      },
    ],
  },
  {
    id: '6-3',
    code: '6.3',
    grade: 6,
    title: 'Problem Çözme Basamakları, Algoritma Tasarımı ve Akış Şeması Sembolleri',
    summary:
      'Günlük ve sayısal problemleri adım adım çözmeyi, açık ve net algoritmalar yazmayı ve standart akış şeması sembolleriyle görselleştirmeyi öğreniyoruz.',
    mebOutcome:
      'BT.6.3.1 — Problem çözme basamaklarını uygular, algoritma geliştirir ve akış şeması oluşturur.',
    estimatedMinutes: 17,
    sections: [
      {
        heading: 'Problem Çözmenin 4 Temel Basamağı',
        content:
          'Bir problemi bilgisayara çözdürmeden önce sistemli düşünmemiz gerekir: 1) Problemi Anla (girdi ve istenen çıktı nedir?), 2) Plan Yap (çözüm adımlarını tasarla), 3) Planı Uygula (algoritmayı veya kodu yaz), 4) Kontrol Et ve Geliştir (sonuç doğru mu, daha kısa yolu var mı?).',
        dailyExample:
          'Evden okula zamanında yetişme probleminde önce mesafeyi ve saati belirleriz (anlama), ardından yürüyüş veya servis rotasını seçeriz (planlama).',
      },
      {
        heading: 'Algoritma Nedir ve İyi Bir Algoritma Nasıl Olmalıdır?',
        content:
          'Bir problemi çözmek veya belirli bir işi tamamlamak için izlenen sıralı, net ve sonlu adımlar bütününe algoritma denir. İyi bir algoritma "Başla" ile başlamalı, "Bitir" ile sonlanmalı, belirsizlik içermemeli (örneğin "biraz bekle" yerine "5 saniye bekle" denmeli) ve mutlaka sonlu adımda bitmelidir.',
        dailyExample:
          'İki sayının ortalamasını bulan algoritma: 1. Başla, 2. Birinci sayıyı gir (A), 3. İkinci sayıyı gir (B), 4. Toplam = A + B hesapla, 5. Ortalama = Toplam / 2 hesapla, 6. Ortalamayı ekrana yaz, 7. Bitir.',
      },
      {
        heading: 'Akış Şeması Sembolleri ve Anlamları',
        content:
          'Algoritmanın görsel şekillerle gösterilmesine akış şeması denir. Her şeklin özel bir anlamı vardır: Elips (Başla / Bitir), Paralelkenar (Veri Girişi / Ekrana Yazdırma), Dikdörtgen (İşlem ve Hesaplama), Eşkenar Dörtgen / Baklava (Karar / Koşul: Evet veya Hayır dallanması) ve Oklar (Akış yönü).',
        dailyExample:
          '"Hava yağmurlu mu?" sorusu iki farklı seçeneğe (Evet ise şemsiye al, Hayır ise alma) ayrıldığı için akış şemasında eşkenar dörtgen (karar) sembolü ile çizilir.',
      },
    ],
    didYouKnow:
      '"Algoritma" kelimesi, 9. yüzyılda yaşamış ünlü bilgin El-Harezmî’nin adının Latinceye "Algoritmi" olarak çevrilmesinden doğmuştur!',
    keyTerms: [
      {
        term: 'Algoritma',
        definition: 'Bir problemin çözümü için belirlenen başlangıcı ve sonu belli, sıralı komutlar dizisidir.',
      },
      {
        term: 'Akış Şeması',
        definition: 'Algoritma adımlarının standart geometrik semboller ve yön oklarıyla görselleştirilmiş hâlidir.',
      },
      {
        term: 'Karar Sembolü',
        definition: 'Eşkenar dörtgen şeklinde olan ve koşulun doğru/yanlış sonucuna göre akışı iki kola ayıran semboldür.',
      },
      {
        term: 'Paralelkenar Sembolü',
        definition: 'Kullanıcıdan veri alma (girdi) ve sonucu gösterme (çıktı) adımlarında kullanılan şekildir.',
      },
    ],
    examScenarios: [
      {
        id: '6-3-s1',
        title: 'Senaryo 1: Dikdörtgenin Çevresini Hesaplayan Algoritma',
        question:
          'Kullanıcıdan kısa kenar ve uzun kenar uzunluklarını alarak dikdörtgenin çevresini hesaplayıp ekrana yazdıran algoritmayı "Başla" ve "Bitir" adımları dahil olmak üzere sıralı biçimde yazınız. Bu algoritmada veri alma ve hesaplama için hangi akış şeması sembolleri kullanılır?',
        sampleAnswer:
          '1. Başla\n2. Kısa kenarı (K) ve uzun kenarı (U) gir\n3. Çevre = 2 × (K + U) hesapla\n4. Çevre değerini ekrana yaz\n5. Bitir\nSemboller: Veri alma (adım 2) ve yazdırma (adım 4) için paralelkenar, hesaplama (adım 3) için dikdörtgen, Başla/Bitir için elips kullanılır.',
        evaluationFocus:
          'Student should write a clear, finite ordered algorithm starting with Başla and ending with Bitir, compute 2*(K+U), and name Paralelkenar for I/O and Dikdörtgen for calculation.',
      },
      {
        id: '6-3-s2',
        title: 'Senaryo 2: Ehliyet Yaşı Kontrolünde Hangi Sembol?',
        question:
          'Bir sistem kullanıcının yaşını sormakta; yaş 18 veya üzerindeyse "Başvuru Yapabilir", değilse "Yaşınız Yetersiz" yazdırmaktadır. Bu kontrolde hangi akış şeması sembolü kullanılmalıdır ve bu sembolden kaç ok çıkmalıdır?',
        sampleAnswer:
          '"Yaş >= 18 mi?" adımı bir koşul/karşılaştırma içerdiği için Eşkenar Dörtgen (Karar) sembolü kullanılmalıdır. Koşulun Evet (Doğru) ve Hayır (Yanlış) olmak üzere iki sonucu olduğu için bu sembolden 2 adet akış oku çıkmalıdır.',
        evaluationFocus:
          'Student must identify Eşkenar Dörtgen (Karar sembolü) and explain that 2 branches (Evet/Doğru and Hayır/Yanlış) exit from it.',
      },
    ],
  },
  {
    id: '6-4',
    code: '6.4',
    grade: 6,
    title: 'Blok Tabanlı Programlama Ortamları, Değişkenler, Operatörler ve Mantıksal Akış',
    summary:
      'Scratch ve mBlock gibi blok tabanlı ortamlarda değişken oluşturmayı, matematiksel ve mantıksal operatörleri kullanmayı ve döngü akışı kurmayı öğreniyoruz.',
    mebOutcome:
      'BT.6.3.2 — Blok tabanlı programlama ortamında değişkenler, operatörler ve kontrol bloklarıyla program oluşturur.',
    estimatedMinutes: 16,
    sections: [
      {
        heading: 'Blok Tabanlı Programlama ve Olaylar (Events)',
        content:
          'Scratch gibi blok tabanlı araçlarda kodlar yapboz parçaları gibi sürüklenip birleştirilir; bu sayede yazım hatası yapmadan programlama mantığını öğreniriz. Programların çalışması genellikle "Yeşil bayrağa tıklandığında" veya "Boşluk tuşuna basıldığında" gibi bir olay (tetikleyici) bloğu ile başlar.',
        dailyExample:
          'Bir oyunda karakterin zıplaması için "Yukarı ok tuşuna basılınca" olay bloğunun altına hareket blokları bağlanır.',
      },
      {
        heading: 'Değişkenler: Bilgisayarın Hafıza Kutuları',
        content:
          'Program çalışırken değeri değişebilen bilgileri (puan, can, süre, isim) geçici olarak sakladığımız isimli alanlara değişken denir. Oyunun başında "puan = 0" şeklinde başlangıç değeri atanır; karakter elma topladıkça "puanı 10 artır" bloğu çalışır.',
        dailyExample:
          'Basketbol maçındaki skor tabelası bir değişkendir: Maç başlarken 0 gösterir, her basket atıldığında içindeki sayı güncellenir.',
      },
      {
        heading: 'Operatörler: Matematiksel, Karşılaştırma ve Mantıksal',
        content:
          'Hesaplamalar için toplama (+), çıkarma (-), çarpma (*), bölme (/) gibi matematiksel operatörler kullanılır. İki değeri kıyaslamak için büyüktür (>), küçüktür (<), eşittir (=) gibi karşılaştırma operatörleri; birden fazla koşulu birleştirmek için ise VE (ikisi de doğruysa), VEYA (en az biri doğruysa) ve DEĞİL (tersi) mantıksal operatörleri kullanılır.',
        dailyExample:
          'Bir oyunda "Süre > 0 VE Puan >= 100" koşulu yazıldığında oyuncu hem süresi bitmeden hem de 100 puana ulaşarak bölümü geçebilir.',
      },
    ],
    didYouKnow:
      'MIT tarafından geliştirilen Scratch ismi, DJ’lerin plakları karıştırarak (scratching) yeni müzikler üretmesine benzetilerek verilmiştir; yani başkalarının projelerini inceleyip "katkı" (remix) yaparak öğrenebilirsin!',
    keyTerms: [
      {
        term: 'Değişken (Variable)',
        definition: 'Program çalışırken puan, süre veya isim gibi verileri içinde saklayan isimli hafıza kutusudur.',
      },
      {
        term: 'Karşılaştırma Operatörü',
        definition: 'Değerleri kıyaslayıp Doğru veya Yanlış sonucu üreten >, <, = gibi sembollerdir.',
      },
      {
        term: 'VE / VEYA Operatörleri',
        definition: 'VE operatörü tüm koşullar doğruyken, VEYA operatörü ise koşullardan en az biri doğruyken Doğru sonucu verir.',
      },
      {
        term: 'Sürekli Tekrarla Döngüsü',
        definition: 'İçindeki komutları program durdurulana kadar kesintisiz çalıştıran kontrol bloğudur.',
      },
    ],
    examScenarios: [
      {
        id: '6-4-s1',
        title: 'Senaryo 1: Oyunda Hazine Kapısı Koşulu',
        question:
          'Bir macera oyununda gizli kapının açılabilmesi için oyuncunun "anahtar" değişkeninin 1 olması VE "can" değişkeninin 0’dan büyük olması gerekmektedir. Eğer "anahtar = 1" ve "can = 0" olursa kapı açılır mı? Hangi mantıksal operatörün özelliğine göre karar verdiniz?',
        sampleAnswer:
          'Kapı açılmaz. Çünkü burada VE (AND) mantıksal operatörü kullanılmıştır. VE operatöründe sonucun doğru olabilmesi için her iki koşulun da aynı anda doğru olması gerekir; can = 0 olduğu için ikinci koşul yanlıştır.',
        evaluationFocus:
          'Student should answer "No, it does not open", cite the VE (AND) operator, and explain that both conditions must be true simultaneously.',
      },
      {
        id: '6-4-s2',
        title: 'Senaryo 2: Oyun Başlangıcında Değişken Sıfırlama',
        question:
          'Kerem yaptığı elma toplama oyununu ikinci kez başlattığında puanının 0 yerine bir önceki oyundaki 80 puan üzerinden devam ettiğini fark etmiştir. Kerem yeşil bayrak bloğunun hemen altına hangi adımı eklemeyi unutmuştur?',
        sampleAnswer:
          'Kerem, oyunun başlangıcında ("Yeşil bayrağa tıklandığında" bloğunun hemen altına) "puan değişkenini 0 yap" bloğunu eklemeyi unutmuştur. Değişkenler başlangıçta sıfırlanmazsa eski değeri korur.',
        evaluationFocus:
          'Student should state that the score variable must be initialized/reset to 0 at the start of the program.',
      },
    ],
  },
];
