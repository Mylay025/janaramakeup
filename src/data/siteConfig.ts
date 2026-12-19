export interface CategoryItem {
  id: string;
  label: string;
  href: string;
}

export type HighlightIconName =
  | 'instagram'
  | 'whatsapp'
  | 'camera'
  | 'mapPin'
  | 'calendar'
  | 'star'
  | 'info';

export interface HighlightCardItem {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: HighlightIconName;
  external?: boolean;
}

export type ServiceIconName =
  | 'makeup'
  | 'hairdo'
  | 'blowdry'
  | 'combo-hairdo'
  | 'combo-wave'
  | 'combo-blowdry'
  | 'combo-curls'
  | 'portfolio'
  | 'booking';

export interface ServiceGridItem {
  id: string;
  label: string;
  price?: string;
  group?: 'unit' | 'combo';
  icon?: ServiceIconName;
  href?: string;
}

export interface ProductionItem {
  id: string;
  label: string;
  imageUrl: string;
  permalink: string;
}

export interface JanaSiteConfig {
  brandName: string;
  tagline: string;
  profilePhotoUrl: string;
  whatsappNumberDisplay: string;
  whatsappUrl: string;
  instagramHandle: string;
  instagramUrl: string;
  bookingTitle: string;
  bookingSubtitle: string;
  categories: CategoryItem[];
  highlights: HighlightCardItem[];
  servicesHeadingLead: string;
  servicesHeadingAccent: string;
  services: ServiceGridItem[];
  productionsHeadingLead: string;
  productionsHeadingAccent: string;
  productions: ProductionItem[];
  visitHeadingLead: string;
  visitHeadingAccent: string;
  studioPhotoUrl: string;
  studioPhotoUrls: string[];
  mapEmbedUrl: string;
  address: string;
  mapsDirectionsUrl: string;
}

export const STORAGE_KEY = 'jana_makeup_site_config_v1';

export const DEFAULT_SITE_CONFIG: JanaSiteConfig = {
  brandName: 'Janara Makeup',
  tagline: 'Maquiadora Profissional e Fotógrafa Profissional',
  profilePhotoUrl: '/assets/aistudio/fota_da_janara_35c340cd.jpeg',
  whatsappNumberDisplay: '+55 86 8825-6010',
  whatsappUrl: 'https://wa.me/558688256010',
  instagramHandle: '@janaramakeup',
  instagramUrl: 'https://www.instagram.com/janaramakeup/',
  bookingTitle: 'Agendar meu horário',
  bookingSubtitle: 'Atendimento pelo WhatsApp',
  categories: [
    { id: 'cat-1', label: 'Categoria 01', href: '#servicos' },
    { id: 'cat-2', label: 'Categoria 02', href: '#servicos' },
    { id: 'cat-3', label: 'Categoria 03', href: '#servicos' },
  ],
  highlights: [
    {
      id: 'hl-1',
      title: 'Instagram oficial',
      description: '@janaramakeup',
      href: 'https://www.instagram.com/janaramakeup/',
      icon: 'instagram',
      external: true,
    },
    {
      id: 'hl-2',
      title: 'Nossas produções',
      description: 'Veja os trabalhos publicados no perfil',
      href: '#producoes',
      icon: 'camera',
      external: false,
    },
    {
      id: 'hl-3',
      title: 'Localização do atendimento',
      description: 'Janara Makeup Studio · Abrir no Maps',
      href: 'https://maps.app.goo.gl/RN9hCCCatAeMzTr66',
      icon: 'mapPin',
      external: true,
    },
    {
      id: 'hl-4',
      title: 'Orientações e avisos',
      description: 'Regras de agendamento e preparo dos cabelos',
      href: '#orientacoes',
      icon: 'info',
      external: false,
    },
  ],
  servicesHeadingLead: 'Nossos',
  servicesHeadingAccent: 'serviços',
  services: [
    {
      id: 'srv-unit-1',
      label: 'Maquiagem social',
      price: 'R$ 190,00',
      group: 'unit',
      icon: 'makeup',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Maquiagem%20social.',
    },
    {
      id: 'srv-unit-2',
      label: 'Penteado',
      price: 'R$ 140,00',
      group: 'unit',
      icon: 'hairdo',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Penteado.',
    },
    {
      id: 'srv-unit-3',
      label: 'Escova + Babyliss',
      price: 'R$ 70,00',
      group: 'unit',
      icon: 'blowdry',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20Escova%20%2B%20Babyliss.',
    },
    {
      id: 'srv-combo-1',
      label: 'Maquiagem + Penteado',
      price: 'R$ 300,00',
      group: 'combo',
      icon: 'combo-hairdo',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20o%20combo%20Maquiagem%20%2B%20Penteado.',
    },
    {
      id: 'srv-combo-2',
      label: 'Maquiagem + Escova e Babyliss',
      price: 'R$ 260,00',
      group: 'combo',
      icon: 'combo-wave',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20o%20combo%20Maquiagem%20%2B%20Escova%20e%20Babyliss.',
    },
    {
      id: 'srv-combo-3',
      label: 'Maquiagem + Escova',
      price: 'R$ 240,00',
      group: 'combo',
      icon: 'combo-blowdry',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20o%20combo%20Maquiagem%20%2B%20Escova.',
    },
    {
      id: 'srv-combo-4',
      label: 'Maquiagem + Babyliss Cachos',
      price: 'R$ 270,00',
      group: 'combo',
      icon: 'combo-curls',
      href: 'https://wa.me/558688256010?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20o%20combo%20Maquiagem%20%2B%20Babyliss%20Cachos.',
    },
    {
      id: 'srv-action-1',
      label: 'Ver produções',
      price: '@janaramakeup',
      icon: 'portfolio',
      href: '#producoes',
    },
    {
      id: 'srv-action-2',
      label: 'Agendar horário',
      price: 'WhatsApp',
      icon: 'booking',
      href: 'https://wa.me/558688256010',
    },
  ],
  productionsHeadingLead: 'Nossas',
  productionsHeadingAccent: 'produções',
  productions: [
    {
      id: 'prod-1',
      label: 'Produção 01',
      imageUrl: '/assets/producoes/producao-01.jpg',
      permalink:
        'https://www.instagram.com/reel/DhBIEgDzfsx/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'prod-2',
      label: 'Produção 02',
      imageUrl: '/assets/producoes/producao-02.jpg',
      permalink:
        'https://www.instagram.com/reel/DhFg400TeX3/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'prod-3',
      label: 'Produção 03',
      imageUrl: '/assets/producoes/producao-03.jpg',
      permalink:
        'https://www.instagram.com/reel/CvOIc8UMvm7/?utm_source=ig_web_copy_link&dmpr=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'prod-4',
      label: 'Produção 04',
      imageUrl: '/assets/producoes/producao-04.jpg',
      permalink:
        'https://www.instagram.com/reel/DgkajxFziQN/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'prod-5',
      label: 'Produção 05',
      imageUrl: '/assets/producoes/producao-05.jpg',
      permalink:
        'https://www.instagram.com/reel/DfDLBlKh1Fa/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
    {
      id: 'prod-6',
      label: 'Produção 06',
      imageUrl: '/assets/producoes/producao-06.jpg',
      permalink:
        'https://www.instagram.com/p/DgyGBJWJZ_d/?utm_source=ig_web_copy_link&gwpx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==',
    },
  ],
  visitHeadingLead: 'Venha nos',
  visitHeadingAccent: 'visitar',
  studioPhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.18.42_5b64fde5.jpeg',
  studioPhotoUrls: [
    '/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.18.42_5b64fde5.jpeg',
    '/assets/aistudio/WhatsApp_Image_2026-12-19_at_11.19.03_b1929394.jpeg',
  ],
  mapEmbedUrl: 'https://maps.google.com/maps?q=-5.061845,-42.7682034&z=16&output=embed',
  address: 'Janara Makeup Studio',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/RN9hCCCatAeMzTr66',
};

export function loadSiteConfig(): JanaSiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw) as Partial<JanaSiteConfig>;
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      brandName:
        !parsed.brandName || parsed.brandName === 'Jana Makeup'
          ? DEFAULT_SITE_CONFIG.brandName
          : parsed.brandName,
      tagline:
        !parsed.tagline ||
        parsed.tagline ===
          'Maquiagem profissional e atendimento exclusivo. Defina aqui a frase de apresentação.'
          ? DEFAULT_SITE_CONFIG.tagline
          : parsed.tagline,
      profilePhotoUrl: parsed.profilePhotoUrl || DEFAULT_SITE_CONFIG.profilePhotoUrl,
      studioPhotoUrl: parsed.studioPhotoUrl || DEFAULT_SITE_CONFIG.studioPhotoUrl,
      studioPhotoUrls:
        Array.isArray(parsed.studioPhotoUrls) && parsed.studioPhotoUrls.length > 0
          ? parsed.studioPhotoUrls
          : DEFAULT_SITE_CONFIG.studioPhotoUrls,
      mapEmbedUrl: parsed.mapEmbedUrl || DEFAULT_SITE_CONFIG.mapEmbedUrl,
      address:
        !parsed.address || parsed.address === 'Endereço a ser definido'
          ? DEFAULT_SITE_CONFIG.address
          : parsed.address,
      mapsDirectionsUrl: parsed.mapsDirectionsUrl || DEFAULT_SITE_CONFIG.mapsDirectionsUrl,
      categories: Array.isArray(parsed.categories) && parsed.categories.length > 0 ? parsed.categories : DEFAULT_SITE_CONFIG.categories,
      highlights: (() => {
        if (!Array.isArray(parsed.highlights) || parsed.highlights.length === 0) {
          return DEFAULT_SITE_CONFIG.highlights;
        }
        const updated = parsed.highlights.map((h) =>
          h.id === 'hl-3' && (!h.href || h.href === '#visitar')
            ? DEFAULT_SITE_CONFIG.highlights.find((d) => d.id === 'hl-3') ?? h
            : h,
        );
        const hasNotices = updated.some((h) => h.id === 'hl-4' || h.href === '#orientacoes');
        if (hasNotices) return updated;
        const noticeCard = DEFAULT_SITE_CONFIG.highlights.find((h) => h.id === 'hl-4');
        return noticeCard ? [...updated, noticeCard] : updated;
      })(),
      services:
        Array.isArray(parsed.services) &&
        parsed.services.length === 9 &&
        parsed.services.every((s) => Boolean(s.icon))
          ? parsed.services
          : DEFAULT_SITE_CONFIG.services,
      productions: (() => {
        if (!Array.isArray(parsed.productions) || parsed.productions.length === 0) {
          return DEFAULT_SITE_CONFIG.productions;
        }
        const hasNewCovers = parsed.productions.some((p) =>
          p.imageUrl?.startsWith('/assets/producoes/'),
        );
        return hasNewCovers ? parsed.productions : DEFAULT_SITE_CONFIG.productions;
      })(),
    };
  } catch {
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(config: JanaSiteConfig): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') || trimmed.startsWith('data:image/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
