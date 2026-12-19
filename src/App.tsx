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
  DEFAULT_SITE_CONFIG,
  isSafeUrl,
  isSafeImageUrl,
  type HighlightIconName,
} from './data/siteConfig';
import { WhatsAppIcon, SubtleMapArtwork, ServiceCustomIcon } from './components/Icons';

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
  const config = DEFAULT_SITE_CONFIG;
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
    <div className="ambient-gold-canvas min-h-[100dvh] w-full overflow-x-clip text-[#FFF0EA]">
      {/* Mobile-first vertical column faithful to the reference model */}
      <main className="mx-auto w-full max-w-[440px] px-5 pt-10 pb-28 sm:pt-12">
        {/* ============================================================
            1. PRIMEIRA SEÇÃO — CABEÇALHO
           ============================================================ */}
        <header className="isolate flex flex-col items-center text-center">
          {/* Top ambient glow ring + circular portrait frame */}
          <div className="relative flex flex-col items-center">
            <div
              className="gold-ring h-[132px] w-[132px] shrink-0 rounded-full p-[2.5px] sm:h-[144px] sm:w-[144px]"
              aria-label={`Foto de ${config.brandName}`}
            >
              <div className="relative isolate flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#140F0E]">
                {showProfilePhoto ? (
                  <img
                    src={config.profilePhotoUrl}
                    alt={config.brandName}
                    referrerPolicy="no-referrer"
                    onError={() => setProfileImgFailed(true)}
                    className="h-full w-full origin-[43%_0%] translate-x-[7%] scale-[1.45] object-cover object-top [backface-visibility:hidden]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1E1615] via-[#765451]/35 to-[#0D0A0A]">
                    <User className="h-11 w-11 text-[#F3C8C9]/75" strokeWidth={1.15} />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <h1 className="mt-4 font-serif text-[34px] leading-[1.15] font-medium tracking-[0.02em] text-[#FFF0EA]">
            {config.brandName}
          </h1>

          {/* Presentation phrase below logo */}
          <p className="mt-2 max-w-[300px] text-[13.5px] leading-[1.55] text-[#E7DDD7]/85">
            {config.tagline}
          </p>

          {/* Primary Booking Card */}
          <a
            href={config.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-surface group mt-6 flex min-h-[70px] w-full items-center justify-between gap-3.5 rounded-2xl px-4 py-3.5 text-left text-[#FFF0EA] transition-all duration-200 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0EA]/14 text-[#FFF0EA]">
              <Calendar className="h-5 w-5" strokeWidth={1.85} />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="block text-[15.5px] leading-[1.3] font-semibold tracking-[-0.01em] text-[#FFF0EA]">
                {config.bookingTitle}
              </span>
              <span className="block text-[12.5px] leading-[1.35] font-medium text-[#F3C8C9]">
                {config.bookingSubtitle}
              </span>
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF0EA]/14 text-[#FFF0EA] transition-transform duration-200 group-hover:translate-x-0.5">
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
                className="dark-luxury-card group flex min-h-[68px] w-full items-center justify-between gap-3.5 rounded-2xl px-4 py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#765451]/45 bg-[#765451]/22 text-[#F3C8C9]">
                  <HighlightIcon name={card.icon} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="block text-[14.5px] leading-[1.3] font-medium text-[#FFF0EA]">
                    {card.title}
                  </span>
                  <span className="block text-[12px] leading-[1.35] text-[#E7DDD7]/75">
                    {card.description}
                  </span>
                </span>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-[#E7DDD7]/55 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#F3C8C9]"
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
        <section id="servicos" aria-labelledby="servicos-heading" className="isolate">
          <h2
            id="servicos-heading"
            className="text-center font-serif text-[30px] leading-[1.2] font-normal text-[#FFF0EA]"
          >
            {config.servicesHeadingLead}{' '}
            <span className="italic text-[#F3C8C9]">{config.servicesHeadingAccent}</span>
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
                  className="dark-luxury-card group flex min-h-[126px] flex-col items-center justify-between gap-2 rounded-2xl px-1.5 py-3 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] sm:min-h-[136px] sm:px-2 sm:py-3.5"
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-10 sm:w-10 ${
                      service.group === 'combo'
                        ? 'border-[#F3C8C9]/35 bg-[#F3C8C9]/14 text-[#F3C8C9] group-hover:border-[#F3C8C9]/60'
                        : 'border-[#765451]/50 bg-[#765451]/22 text-[#E7DDD7] group-hover:border-[#F3C8C9]/45 group-hover:text-[#F3C8C9]'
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

                  <span className="block w-full break-words text-[10.5px] leading-[1.3] font-medium text-[#FFF0EA] sm:text-[11.5px]">
                    {service.label}
                  </span>

                  {service.price && (
                    <span
                      className={`block w-full shrink-0 text-[10.5px] leading-[1.2] sm:text-[11.5px] ${
                        isActionTile
                          ? 'font-medium text-[#E7DDD7]/75 group-hover:text-[#F3C8C9]'
                          : 'tabular-nums font-semibold text-[#F3C8C9]'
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
              className="font-serif text-[28px] leading-[1.12] font-normal text-[#FFF0EA]"
            >
              {config.productionsHeadingLead}{' '}
              <span className="italic text-[#F3C8C9]">{config.productionsHeadingAccent}</span>
            </h2>
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#F3C8C9]/35 bg-[#765451]/22 px-3.5 text-[11.5px] font-medium text-[#F3C8C9] transition-colors hover:border-[#F3C8C9]/65 hover:bg-[#765451]/42 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9]"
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
              className={`absolute top-1/2 left-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3C8C9]/35 bg-[#0B0909]/85 text-[#F3C8C9] shadow-md backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] ${
                canScrollLeft
                  ? 'opacity-100 hover:border-[#F3C8C9]/70 hover:bg-[#765451]/55'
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
              className={`absolute top-1/2 right-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#F3C8C9]/35 bg-[#0B0909]/85 text-[#F3C8C9] shadow-md backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] ${
                canScrollRight
                  ? 'opacity-100 hover:border-[#F3C8C9]/70 hover:bg-[#765451]/55'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={2} />
            </button>

            <div
              ref={productionsTrackRef}
              onScroll={updateProductionsScrollState}
              className="no-scrollbar isolate -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-1 [-webkit-overflow-scrolling:touch]"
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
                    className="dark-luxury-card group relative aspect-[3/4] w-[156px] shrink-0 snap-start overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9]"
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
                        <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#F3C8C9]/45 bg-[#050505]/70 text-[#FFF0EA] backdrop-blur-sm">
                          {isReel ? (
                            <Play className="ml-0.5 h-3 w-3" fill="currentColor" strokeWidth={1.5} />
                          ) : (
                            <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
                          )}
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-gradient-to-b from-[#1B1413] via-[#765451]/28 to-[#0B0808]">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F3C8C9]/35 bg-[#050505]/70 text-[#F3C8C9] transition-transform duration-200 group-hover:scale-105">
                          {isReel ? (
                            <Play className="ml-0.5 h-4 w-4" fill="currentColor" strokeWidth={1.5} />
                          ) : (
                            <Instagram className="h-[18px] w-[18px]" strokeWidth={1.6} />
                          )}
                        </span>
                        <span className="text-[10.5px] font-medium tracking-[0.02em] text-[#E7DDD7]">
                          {isReel ? 'Ver Reel' : 'Ver post'}
                        </span>
                      </div>
                    )}

                    {/* Measured contrast scrim at bottom */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505]/85 via-[#050505]/35 to-transparent px-3 pt-8 pb-2.5">
                      <span className="block truncate text-[11px] font-medium text-[#FFF0EA]">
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
        <section id="visitar" aria-labelledby="visitar-heading" className="isolate">
          <h2
            id="visitar-heading"
            className="text-center font-serif text-[30px] leading-[1.2] font-normal text-[#FFF0EA]"
          >
            {config.visitHeadingLead}{' '}
            <span className="italic text-[#F3C8C9]">{config.visitHeadingAccent}</span>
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
                      className="aspect-[3/4] w-full overflow-hidden rounded-[10px] bg-[#140F0E]"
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
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-b from-[#1B1413] via-[#765451]/25 to-[#0D0A0A] px-6 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F3C8C9]/30 bg-[#050505]/70 text-[#F3C8C9]">
                  <ImageIcon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <p className="text-[12.5px] font-medium text-[#E7DDD7]">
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
                  className="absolute right-2.5 bottom-2.5 inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#F3C8C9]/35 bg-[#0B0909]/88 px-3 text-[11.5px] font-medium text-[#FFF0EA] shadow-sm backdrop-blur-sm transition-colors hover:border-[#F3C8C9]/70 hover:bg-[#765451]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#F3C8C9]" strokeWidth={1.8} />
                  Abrir no Maps
                </a>
              </>
            ) : (
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F3C8C9]"
              >
                <SubtleMapArtwork />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C8C9]/45 bg-[#0B0909]/90 text-[#F3C8C9] shadow-sm transition-transform duration-200 group-hover:scale-105">
                    <MapPin className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="text-[11.5px] font-medium text-[#FFF0EA]">
                    Localização do espaço
                  </span>
                </div>
              </a>
            )}
          </div>

          {/* Address text */}
          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[13px] text-[#E7DDD7]/85">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F3C8C9]" strokeWidth={1.7} />
            <span>{config.address}</span>
          </p>

          {/* Primary "Como chegar" button */}
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="gold-surface mt-5 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-[14.5px] font-semibold text-[#FFF0EA] transition-all duration-200 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          >
            <Navigation className="h-4 w-4" strokeWidth={2} />
            Como chegar
          </a>
        </section>

        {/* ============================================================
            9. RODAPÉ DISCRETO + ORIENTAÇÕES E AVISOS
           ============================================================ */}
        <footer className="mt-14 border-t border-[#765451]/35 pt-7">
          <div
            id="orientacoes"
            className="dark-luxury-card scroll-mt-6 rounded-2xl px-5 py-5 text-left"
          >
            <h2 className="font-serif text-[23px] leading-[1.2] font-medium text-[#F3C8C9]">
              Orientações e avisos
            </h2>

            <ol className="mt-3.5 space-y-2.5 text-[13px] leading-[1.55] text-[#FFF0EA]/92">
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#F3C8C9]">1.</span>
                <span>
                  Os agendamentos são realizados mediante o pagamento dos 50% do valor total dos
                  serviços.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#F3C8C9]">2.</span>
                <span>A tolerância para atrasos é de no máximo 20 minutos.</span>
              </li>
              <li className="flex gap-2">
                <span className="tabular-nums font-semibold text-[#F3C8C9]">3.</span>
                <span>
                  Não serão permitidos acompanhantes (exceto em casos excepcionais).
                </span>
              </li>
            </ol>

            <div className="gold-divider my-4" aria-hidden="true" />

            <h3 className="text-[13px] font-semibold tracking-[0.01em] text-[#F3C8C9]">
              Atenção: orientações para os cabelos
            </h3>

            <ul className="mt-2.5 space-y-2 text-[12.5px] leading-[1.55] text-[#E7DDD7]/85">
              <li className="flex gap-2">
                <span className="text-[#F3C8C9]" aria-hidden="true">
                  •
                </span>
                <span>
                  Cabelos lisos precisam estar lavados para fazer escova, babyliss ou penteado.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#F3C8C9]" aria-hidden="true">
                  •
                </span>
                <span>Cabelos cacheados precisam estar finalizados e secos.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-[#F3C8C9]" aria-hidden="true">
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
            <p className="font-serif text-[20px] tracking-[0.03em] text-[#F3C8C9]">
              {config.brandName}
            </p>
            <div className="mt-2 flex items-center justify-center gap-2 text-[12px] text-[#E7DDD7]/80">
            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#FFF0EA]"
            >
              {config.instagramHandle}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={config.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tabular-nums transition-colors hover:text-[#FFF0EA]"
            >
              {config.whatsappNumberDisplay}
            </a>
          </div>
          <p className="mt-3 text-[11px] text-[#E7DDD7]/55">
            © {new Date().getFullYear()} {config.brandName}
          </p>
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
        className="fixed right-[max(1.25rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex h-[58px] w-[58px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 [backface-visibility:hidden] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3C8C9] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
