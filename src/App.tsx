import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Camera,
  MapPin,
  Star,
  Play,
  Navigation,
  User,
  Image as ImageIcon,
  MessageCircle,
  Info,
} from 'lucide-react';
import {
  loadSiteConfig,
  saveSiteConfig,
  isSafeUrl,
  isSafeImageUrl,
  type JanaSiteConfig,
  type HighlightIconName,
} from './data/siteConfig';
import { WhatsAppIcon, SubtleMapArtwork, ServiceCustomIcon } from './components/Icons';
import { ConfigDrawer } from './components/ConfigDrawer';

function HighlightIcon({ name }: { name: HighlightIconName }) {
  switch (name) {
    case 'instagram':
      return <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'whatsapp':
      return <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'camera':
      return <Camera className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'mapPin':
      return <MapPin className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'calendar':
      return <Calendar className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'star':
      return <Star className="h-[18px] w-[18px]" strokeWidth={1.6} />;
    case 'info':
      return <Info className="h-[18px] w-[18px]" strokeWidth={1.6} />;
  }
}

export default function App() {
  const [config, setConfig] = useState<JanaSiteConfig>(() => loadSiteConfig());
  const [editorOpen, setEditorOpen] = useState(false);
  const [profileImgFailed, setProfileImgFailed] = useState(false);
  const [failedStudioIndexes, setFailedStudioIndexes] = useState<Record<number, boolean>>({});
  const [failedProdIds, setFailedProdIds] = useState<Record<string, boolean>>({});
  const productionsTrackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateProductionsScrollState = useCallback(() => {
    const el = productionsTrackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateProductionsScrollState();
    window.addEventListener('resize', updateProductionsScrollState);
    return () => window.removeEventListener('resize', updateProductionsScrollState);
  }, [updateProductionsScrollState, config.productions.length]);

  const scrollProductions = (direction: 'prev' | 'next') => {
    const el = productionsTrackRef.current;
    if (!el) return;
    const step = 160;
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  useEffect(() => {
    setProfileImgFailed(false);
  }, [config.profilePhotoUrl]);

  useEffect(() => {
    setFailedStudioIndexes({});
  }, [config.studioPhotoUrl, config.studioPhotoUrls]);

  const handleSaveConfig = (next: JanaSiteConfig) => {
    setConfig(next);
    setFailedProdIds({});
    setFailedStudioIndexes({});
    saveSiteConfig(next);
  };

  const directionsHref =
    config.mapsDirectionsUrl && isSafeUrl(config.mapsDirectionsUrl)
      ? config.mapsDirectionsUrl
      : `${config.whatsappUrl}?text=${encodeURIComponent('Olá! Gostaria de receber a localização para o atendimento.')}`;

  const showProfilePhoto = isSafeImageUrl(config.profilePhotoUrl) && !profileImgFailed;
  const studioPhotos = (
    config.studioPhotoUrls?.length ? config.studioPhotoUrls : [config.studioPhotoUrl]
  ).filter((url) => isSafeImageUrl(url));
  const hasVisibleStudioPhoto = studioPhotos.some((_, idx) => !failedStudioIndexes[idx]);
  const showMapEmbed =
    config.mapEmbedUrl.trim().startsWith('https://www.google.com/maps/embed') ||
    config.mapEmbedUrl.trim().startsWith('https://maps.google.com/');

  return (
    <div className="ambient-gold-canvas min-h-screen w-full text-[#F5F1E8]">
      {/* Mobile-first vertical column faithful to the reference model */}
      <main className="mx-auto w-full max-w-[440px] px-5 pt-10 pb-28 sm:pt-12">
        {/* ============================================================
            1. PRIMEIRA SEÇÃO — CABEÇALHO
           ============================================================ */}
        <header className="flex flex-col items-center text-center">
          {/* Top ambient glow ring + circular portrait frame */}
          <div className="relative flex flex-col items-center">
            <div
              className="gold-ring h-[132px] w-[132px] rounded-full p-[2.5px] sm:h-[144px] sm:w-[144px]"
              aria-label={`Foto de ${config.brandName}`}
            >
              <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0D0C0A]">
                {showProfilePhoto ? (
                  <img
                    src={config.profilePhotoUrl}
                    alt={config.brandName}
                    referrerPolicy="no-referrer"
                    onError={() => setProfileImgFailed(true)}
                    className="h-full w-full origin-[43%_0%] translate-x-[7%] scale-[1.45] object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1D1812] via-[#100E0B] to-[#080706]">
                    <User className="h-11 w-11 text-[#C9A45C]/55" strokeWidth={1.15} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <h1
            className="mt-4 font-serif text-[34px] leading-[1.08] font-medium tracking-[0.02em] text-[#F5F1E8]"
            style={{ textWrap: 'balance' }}
          >
            {config.brandName}
          </h1>

          {/* Presentation phrase below logo */}
          <p className="mt-2 max-w-[300px] text-[13.5px] leading-[1.55] text-[#ABA396]">
            {config.tagline}
          </p>

          {/* Primary Golden Booking Card */}
          <a
            href={config.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-surface group mt-6 flex min-h-[70px] w-full items-center justify-between gap-3.5 rounded-2xl px-4 py-3.5 text-left text-[#0A0908] transition-all duration-200 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E2B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0908]/12 text-[#0A0908]">
              <Calendar className="h-5 w-5" strokeWidth={1.85} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[15.5px] leading-tight font-semibold tracking-[-0.01em] text-[#0A0908]">
                {config.bookingTitle}
              </span>
              <span className="mt-0.5 block truncate text-[12.5px] font-medium text-[#2A2213]">
                {config.bookingSubtitle}
              </span>
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0A0908]/10 text-[#0A0908] transition-transform duration-200 group-hover:translate-x-0.5">
              <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </a>
        </header>

        {/* ============================================================
            5. CARDS DE DESTAQUE
           ============================================================ */}
        <section aria-label="Destaques" className="mt-3.5 flex flex-col gap-3">
          {config.highlights.map((card) => {
            const safeHref = isSafeUrl(card.href) ? card.href : '#';
            const isExternal = Boolean(card.external) || safeHref.startsWith('http');
            return (
              <a
                key={card.id}
                href={safeHref}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="dark-luxury-card group flex min-h-[68px] w-full items-center justify-between gap-3.5 rounded-2xl px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#C9A45C]/20 bg-[#191612] text-[#D8B978]">
                  <HighlightIcon name={card.icon} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14.5px] leading-tight font-medium text-[#F5F1E8]">
                    {card.title}
                  </span>
                  <span className="mt-0.5 block truncate text-[12px] text-[#9E9689]">
                    {card.description}
                  </span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-[#C9A45C]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#E7CC8F]"
                  strokeWidth={1.9}
                />
              </a>
            );
          })}
        </section>

        <div className="gold-divider my-10" aria-hidden="true" />

        {/* ============================================================
            6. SEGUNDA SEÇÃO — NOSSOS SERVIÇOS (3 linhas × 3 colunas)
           ============================================================ */}
        <section id="servicos" aria-labelledby="servicos-heading">
          <h2
            id="servicos-heading"
            className="text-center font-serif text-[30px] leading-[1.15] font-normal text-[#F5F1E8]"
            style={{ textWrap: 'balance' }}
          >
            {config.servicesHeadingLead}{' '}
            <span className="italic text-[#DEC07D]">{config.servicesHeadingAccent}</span>
          </h2>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-2.5">
            {config.services.slice(0, 9).map((service, index) => {
              const safeHref =
                service.href && isSafeUrl(service.href) ? service.href : config.whatsappUrl;
              const isExternal = safeHref.startsWith('http');
              const isActionTile = !service.group;
              return (
                <a
                  key={service.id}
                  href={safeHref}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="dark-luxury-card group flex min-h-[122px] flex-col items-center justify-between gap-2 rounded-2xl px-1.5 py-3 text-center transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] sm:min-h-[132px] sm:px-2 sm:py-3.5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10 ${
                      service.group === 'combo'
                        ? 'border-[#C9A45C]/45 bg-[#C9A45C]/12 text-[#E7CC8F] group-hover:border-[#E7CC8F]/70'
                        : 'border-[#C9A45C]/25 bg-[#181511] text-[#D8B978] group-hover:border-[#C9A45C]/55'
                    }`}
                  >
                    <ServiceCustomIcon
                      type={
                        service.icon ??
                        (['makeup', 'hairdo', 'blowdry', 'combo-hairdo', 'combo-wave', 'combo-blowdry', 'combo-curls', 'portfolio', 'booking'][
                          index
                        ] as 'makeup')
                      }
                    />
                  </span>

                  <span className="flex flex-1 items-center justify-center text-[10.5px] leading-[1.24] font-medium text-[#F5F1E8] [text-wrap:balance] sm:text-[11.5px]">
                    {service.label}
                  </span>

                  {service.price && (
                    <span
                      className={`w-full truncate text-[10.5px] leading-none sm:text-[11.5px] ${
                        isActionTile
                          ? 'font-medium text-[#9E9689] group-hover:text-[#D8B978]'
                          : 'tabular-nums font-semibold text-[#E7CC8F]'
                      }`}
                    >
                      {service.price}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </section>

        <div className="gold-divider my-10" aria-hidden="true" />

        {/* ============================================================
            7. TERCEIRA SEÇÃO — NOSSAS PRODUÇÕES (Reels horizontal)
           ============================================================ */}
        <section id="producoes" aria-labelledby="producoes-heading">
          <div className="flex items-end justify-between gap-3">
            <h2
              id="producoes-heading"
              className="font-serif text-[28px] leading-[1.12] font-normal text-[#F5F1E8]"
            >
              {config.productionsHeadingLead}{' '}
              <span className="italic text-[#DEC07D]">{config.productionsHeadingAccent}</span>
            </h2>
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#C9A45C]/30 bg-[#12100D] px-3.5 text-[11.5px] font-medium text-[#E7CC8F] transition-colors hover:border-[#C9A45C]/65 hover:text-[#F5E2B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
            >
              Ver todos
              <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
            </a>
          </div>

          <div className="relative mt-5">
            {/* Left carousel arrow */}
            <button
              type="button"
              onClick={() => scrollProductions('prev')}
              disabled={!canScrollLeft}
              aria-label="Ver produções anteriores"
              className={`absolute top-1/2 left-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#0A0908]/85 text-[#E7CC8F] shadow-lg backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                canScrollLeft
                  ? 'opacity-100 hover:border-[#E7CC8F] hover:text-[#F5E2B3]'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={2} />
            </button>

            {/* Right carousel arrow */}
            <button
              type="button"
              onClick={() => scrollProductions('next')}
              disabled={!canScrollRight}
              aria-label="Ver próximas produções"
              className={`absolute top-1/2 right-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#0A0908]/85 text-[#E7CC8F] shadow-lg backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                canScrollRight
                  ? 'opacity-100 hover:border-[#E7CC8F] hover:text-[#F5E2B3]'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>

            <div
              ref={productionsTrackRef}
              onScroll={updateProductionsScrollState}
              className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-1"
            >
              {config.productions.map((item) => {
                const safePermalink = isSafeUrl(item.permalink)
                  ? item.permalink
                  : config.instagramUrl;
                const showImg = isSafeImageUrl(item.imageUrl) && !failedProdIds[item.id];
                const isReel = safePermalink.includes('/reel/');
                return (
                  <a
                    key={item.id}
                    href={safePermalink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark-luxury-card group relative aspect-[3/4] w-[156px] shrink-0 snap-start overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                  >
                    {showImg ? (
                      <>
                        <img
                          src={item.imageUrl}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedProdIds((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#C9A45C]/40 bg-black/60 text-[#F5E2B3] backdrop-blur-sm">
                          {isReel ? (
                            <Play className="ml-0.5 h-3 w-3" fill="currentColor" strokeWidth={1.5} />
                          ) : (
                            <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
                          )}
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-b from-[#1B1711] via-[#100E0B] to-[#080706]">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/35 bg-[#C9A45C]/10 text-[#DEC07D] transition-transform duration-200 group-hover:scale-105">
                          {isReel ? (
                            <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={1.5} />
                          ) : (
                            <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />
                          )}
                        </span>
                        <span className="text-[10.5px] font-medium tracking-[0.02em] text-[#CFC6B8]">
                          {isReel ? 'Ver Reel' : 'Ver post'}
                        </span>
                      </div>
                    )}

                    {/* Measured contrast scrim at bottom */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pt-8 pb-2.5">
                      <span className="block truncate text-[11px] font-medium text-[#E7CC8F]">
                        {config.instagramHandle}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <div className="gold-divider my-10" aria-hidden="true" />

        {/* ============================================================
            8. QUARTA SEÇÃO — VENHA NOS VISITAR
           ============================================================ */}
        <section id="visitar" aria-labelledby="visitar-heading">
          <h2
            id="visitar-heading"
            className="text-center font-serif text-[30px] leading-[1.15] font-normal text-[#F5F1E8]"
            style={{ textWrap: 'balance' }}
          >
            {config.visitHeadingLead}{' '}
            <span className="italic text-[#DEC07D]">{config.visitHeadingAccent}</span>
          </h2>

          {/* Studio environment photos (responsive side-by-side layout) */}
          <div className="dark-luxury-card mt-6 w-full overflow-hidden rounded-2xl p-1.5">
            {hasVisibleStudioPhoto ? (
              <div
                className={`grid gap-1.5 ${studioPhotos.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}
              >
                {studioPhotos.map((src, idx) =>
                  failedStudioIndexes[idx] ? null : (
                    <div
                      key={`${src}-${idx}`}
                      className="aspect-[3/4] w-full overflow-hidden rounded-[10px] bg-[#0D0C0A]"
                    >
                      <img
                        src={src}
                        alt={`Ambiente de atendimento ${config.brandName} — foto ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedStudioIndexes((prev) => ({ ...prev, [idx]: true }))
                        }
                        className={`h-full w-full object-cover ${
                          idx === 0 ? 'object-[38%_42%]' : 'object-[50%_40%]'
                        }`}
                      />
                    </div>
                  ),
                )}
              </div>
            ) : (
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-b from-[#191510] via-[#100E0B] to-[#080706] px-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9A45C]/25 bg-[#1C1813] text-[#C9A45C]/75">
                  <ImageIcon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <p className="text-[12.5px] font-medium text-[#CFC6B8]">
                  Ambiente de atendimento
                </p>
              </div>
            )}
          </div>

          {/* Map area directly below photo */}
          <div className="dark-luxury-card relative mt-3 aspect-[16/9] w-full overflow-hidden rounded-2xl">
            {showMapEmbed ? (
              <>
                <iframe
                  src={config.mapEmbedUrl}
                  title={`Mapa de localização ${config.brandName}`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
                <a
                  href={directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute right-2.5 bottom-2.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#C9A45C]/45 bg-[#0A0908]/90 px-3 text-[11.5px] font-medium text-[#E7CC8F] backdrop-blur-sm transition-colors hover:border-[#E7CC8F] hover:text-[#F5E2B3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                >
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
                  Abrir no Maps
                </a>
              </>
            ) : (
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C9A45C]"
              >
                <SubtleMapArtwork />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A45C]/50 bg-[#0A0908]/90 text-[#DEC07D] transition-transform duration-200 group-hover:scale-105">
                    <MapPin className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-[11.5px] font-medium text-[#CFC6B8] group-hover:text-[#F5E2B3]">
                    Localização do espaço
                  </span>
                </div>
              </a>
            )}
          </div>

          {/* Address text */}
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[13px] text-[#B8AFA0]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" strokeWidth={1.7} />
            <span>{config.address}</span>
          </p>

          {/* Gold "Como chegar" button */}
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-surface mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-[14.5px] font-semibold text-[#0A0908] transition-all duration-200 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5E2B3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <Navigation className="h-4 w-4" strokeWidth={2} />
            Como chegar
          </a>
        </section>

        {/* ============================================================
            9. RODAPÉ DISCRETO + ORIENTAÇÕES E AVISOS
           ============================================================ */}
        <footer className="mt-14 border-t border-[#C9A45C]/15 pt-7">
          <div
            id="orientacoes"
            className="dark-luxury-card scroll-mt-6 rounded-2xl px-5 py-5 text-left"
          >
            <h2 className="font-serif text-[23px] leading-[1.2] font-medium text-[#DEC07D]">
              Orientações e avisos
            </h2>

            <ol className="mt-3.5 space-y-2.5 text-[13px] leading-[1.55] text-[#E6DFD1]">
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#C9A45C]">1.</span>
                <span>
                  Os agendamentos são realizados mediante o pagamento dos 50% do valor total dos
                  serviços.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#C9A45C]">2.</span>
                <span>A tolerância para atrasos é de no máximo 20 minutos.</span>
              </li>
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#C9A45C]">3.</span>
                <span>
                  Não serão permitidos acompanhantes (exceto em casos excepcionais).
                </span>
              </li>
            </ol>

            <div className="gold-divider my-4" aria-hidden="true" />

            <h3 className="text-[13px] font-semibold tracking-[0.01em] text-[#E7CC8F]">
              Atenção: orientações para os cabelos
            </h3>

            <ul className="mt-2.5 space-y-2 text-[12.5px] leading-[1.55] text-[#CFC6B8]">
              <li className="flex gap-2">
                <span className="text-[#C9A45C]" aria-hidden="true">
                  •
                </span>
                <span>
                  Cabelos lisos precisam estar lavados para fazer escova, babyliss ou penteado.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#C9A45C]" aria-hidden="true">
                  •
                </span>
                <span>Cabelos cacheados precisam estar finalizados e secos.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#C9A45C]" aria-hidden="true">
                  •
                </span>
                <span>
                  Se o cabelo cacheado, quando escovado, necessitar de prancha, será cobrado um
                  valor adicional de R$ 30,00.
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-8 text-center">
            <p className="font-serif text-[20px] tracking-[0.03em] text-[#DEC07D]">
              {config.brandName}
            </p>
            <div className="mt-2 flex items-center justify-center gap-2 text-[12px] text-[#9E9689]">
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E7CC8F]"
            >
              {config.instagramHandle}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums transition-colors hover:text-[#E7CC8F]"
            >
              {config.whatsappNumberDisplay}
            </a>
          </div>
          <p className="mt-3 text-[11px] text-[#6E675C]">
            © {new Date().getFullYear()} {config.brandName}
          </p>
          <button
            type="button"
            onClick={() => setEditorOpen(true)}
            className="mt-3 text-[11px] text-[#6E675C] underline decoration-[#6E675C]/40 underline-offset-4 transition-colors hover:text-[#C9A45C]"
          >
            Configurar página
          </button>
          </div>
        </footer>
      </main>

      {/* ============================================================
          10. BOTÃO FLUTUANTE DO WHATSAPP
         ============================================================ */}
      <a
        href={config.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        className="fixed right-5 bottom-5 z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.55)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>

      <ConfigDrawer
        open={editorOpen}
        config={config}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveConfig}
      />
    </div>
  );
}
