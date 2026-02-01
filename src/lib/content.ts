export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readMins: number;
};

export type Contestant = {
  slug: string;
  name: string;
  bio: string;
  spotlight: string;
  trend: "yukselis" | "dusus" | "dengede";
};

export type Episode = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

export type Poll = {
  slug: string;
  question: string;
  options: string[];
  closesAt: string;
};

export const newsItems: NewsItem[] = [
  {
    slug: "dokunulmazlik-oyunu-sonucu",
    title: "Dokunulmazlik oyunu sonucu: dengeler degisti",
    excerpt:
      "Survivor Turkiye parkurunda yeni strateji ve beklenmedik hatalar, haftanin seyrini degistirdi.",
    date: "2026-02-01",
    category: "Oyun",
    readMins: 3,
  },
  {
    slug: "pota-netlesti",
    title: "Pota netlesti: iki isim one cikti",
    excerpt:
      "Konseyde isimler aciklandi, sosyal nabizda iki yarismaci zirvede.",
    date: "2026-02-01",
    category: "Konsey",
    readMins: 4,
  },
  {
    slug: "haftanin-performans-raporu",
    title: "Haftanin performans raporu yayinda",
    excerpt:
      "Survivor Turkiye sosyal nabiz + saha performansi ile olusturulan endeks guncellendi.",
    date: "2026-02-01",
    category: "Analiz",
    readMins: 5,
  },
];

export const contestants: Contestant[] = [
  {
    slug: "deniz",
    name: "Deniz Kara",
    bio: "Hiz ve denge odakli, parkurda istikrariyla biliniyor.",
    spotlight: "Son 3 bolumde ust uste dokunulmazlikte on plana cikti.",
    trend: "yukselis",
  },
  {
    slug: "irem",
    name: "Irem Soylu",
    bio: "Sosyal oyunu guclu, takimi toparlayan isimlerden biri.",
    spotlight: "Konsey gecelerinde anket destegi en yuksek isim.",
    trend: "dengede",
  },
  {
    slug: "baran",
    name: "Baran Yalcin",
    bio: "Risk alan, izleyiciyi ikiye bolen bir profil.",
    spotlight: "Sosyal nabizda en cok konusulan yarismaci.",
    trend: "dusus",
  },
];

export const episodes: Episode[] = [
  {
    slug: "bolum-12",
    title: "Bolum 12: Strateji degisti",
    date: "2026-01-31",
    summary:
      "Yeni ittifaklar kuruldu, dokunulmazlikta kritik hatalar oyunun yonunu degistirdi.",
  },
  {
    slug: "bolum-11",
    title: "Bolum 11: Gergin konsey",
    date: "2026-01-29",
    summary: "Konseyde beklenmedik bir oy dagilimi ortaya cikti.",
  },
  {
    slug: "bolum-10",
    title: "Bolum 10: Parkurda geri donus",
    date: "2026-01-27",
    summary:
      "Geriye dusen takim zorlu parkurda ust uste galibiyetler aldi.",
  },
];

export const polls: Poll[] = [
  {
    slug: "haftanin-favorisi",
    question: "Bu haftanin favori yarismacisi kim?",
    options: ["Deniz", "Irem", "Baran", "Zeynep"],
    closesAt: "2026-02-03",
  },
  {
    slug: "elenme-tahmini",
    question: "Sence bu hafta kim elenir?",
    options: ["Deniz", "Irem", "Baran", "Zeynep"],
    closesAt: "2026-02-02",
  },
];

export const navLinks = [
  { href: "/articles", label: "Onedio" },
  { href: "/news", label: "Haberler" },
  { href: "/contestants", label: "Yarismacilar" },
  { href: "/episodes", label: "Bolumler" },
  { href: "/pulse", label: "Sosyal Nabiz" },
  { href: "/polls", label: "Anketler" },
];
