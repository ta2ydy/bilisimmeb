import type { BadgeDefinition, GradeModule, Lesson } from '@/types/curriculum';
import { lessonsGrade5And6 } from './lessons-5-6';
import { lessonsGrade7And8 } from './lessons-7-8';

export const gradeModules: GradeModule[] = [
  {
    grade: 5,
    title: '5. Sınıf: Bilişim Teknolojileri, Temel Kavramlar ve Dijital Vatandaşlık',
    shortTitle: 'Bilişim Temelleri & Etik',
    description:
      'Veri-bilgi dönüşümü, donanım ve yazılım birimleri, dosya yönetimi ve güvenli dijital vatandaşlık ilkeleri.',
    labTitle: 'Donanım Sınıflandırma & Dosya Uzantısı Eşleştirme Atölyesi',
    labDescription:
      'Donanım parçalarını görevlerine göre ayır ve dosya uzantılarını doğru kategorilerle eşleştir.',
  },
  {
    grade: 6,
    title: '6. Sınıf: Bilgisayar Ağları, Siber Güvenlik ve Problem Çözme / Blok Kodlama',
    shortTitle: 'Ağlar, Güvenlik & Algoritma',
    description:
      'LAN/WAN ağları, akıllı arama stratejileri, parola güvenliği, siber zorbalıktan korunma, akış şemaları ve blok kodlama.',
    labTitle: 'Parola Gücü Ölçer ve Akış Şeması Simülatörü',
    labDescription:
      'Kendi parolanın dayanıklılığını anlık ölç ve karar/döngü içeren akış şemalarını adım adım çalıştır.',
  },
  {
    grade: 7,
    title: '7. Sınıf: Veri Temsili, İleri Algoritmalar ve Web / Mobil Tasarım',
    shortTitle: 'İkili Sistem, Web & UI/UX',
    description:
      'İkili (Binary) sayı sistemi, bit-byte dönüşümleri, çoklu karar ve döngüler, HTML/CSS temelleri ve UI/UX tasarımı.',
    labTitle: '8-Bit İkili (Binary) Ampul Panosu & Canlı Mini HTML/CSS Editörü',
    labDescription:
      '8-bit ampulleri açıp kapatarak ikili sayıları keşfet ve HTML/CSS kodunu yazarak canlı önizlemeyi izle.',
  },
  {
    grade: 8,
    title: '8. Sınıf: Metin Tabanlı Programlama, Fiziksel Bilişim / Robotik ve Yapay Zeka',
    shortTitle: 'Kodlama, Robotik & Yapay Zeka',
    description:
      'Metin tabanlı veri tipleri, fonksiyonlar, sensör ve eyleyiciler, Nesnelerin İnterneti (IoT) ve sorumlu yapay zeka.',
    labTitle: 'Adım Adım Kod İzleyici (Code Tracer) & Yapay Zeka Sınıflandırma Simülasyonu',
    labDescription:
      'Program satırlarının değişkenleri nasıl değiştirdiğini izle ve örnek veri etiketleyerek yapay zeka modelini eğit.',
  },
];

export const allLessons: Lesson[] = [...lessonsGrade5And6, ...lessonsGrade7And8];

export const badgeDefinitions: BadgeDefinition[] = [
  {
    id: 'dijital-kasif',
    title: 'Dijital Kaşif',
    description: '5. Sınıf Bilişim Temelleri ve Dijital Vatandaşlık modülündeki tüm dersleri tamamladın.',
    requirementLabel: '5. Sınıf (4/4 Ders)',
  },
  {
    id: 'siber-muhafiz',
    title: 'Siber Muhafız',
    description: '6. Sınıf Ağlar, Siber Güvenlik ve Problem Çözme modülündeki tüm dersleri tamamladın.',
    requirementLabel: '6. Sınıf (4/4 Ders)',
  },
  {
    id: 'algoritma-ustasi',
    title: 'Algoritma Ustası',
    description: '7. Sınıf Veri Temsili, İleri Algoritma ve Tasarım modülündeki tüm dersleri tamamladın.',
    requirementLabel: '7. Sınıf (4/4 Ders)',
  },
  {
    id: 'yazili-sampiyonu',
    title: 'Yazılı Şampiyonu',
    description: '8. Sınıf modülünü tamamladın veya en az 3 yapay zeka değerlendirmesi / test tamamladın.',
    requirementLabel: '8. Sınıf (4/4) veya 3+ AI Etkinlik',
  },
];
