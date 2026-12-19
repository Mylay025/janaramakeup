export function JanaMonogramLogo({ className = 'h-full w-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logomarca Jana Makeup"
    >
      <circle cx="60" cy="60" r="54" stroke="url(#jmGold)" strokeWidth="1" opacity="0.55" />
      <circle cx="60" cy="60" r="46" stroke="url(#jmGold)" strokeWidth="0.75" opacity="0.3" />
      <text
        x="60"
        y="69"
        textAnchor="middle"
        fill="url(#jmGoldText)"
        style={{
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontSize: '42px',
          fontWeight: 500,
          letterSpacing: '0.06em',
        }}
      >
        JM
      </text>
      <defs>
        <linearGradient id="jmGold" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF0EA" />
          <stop offset="0.45" stopColor="#F3C8C9" />
          <stop offset="1" stopColor="#765451" />
        </linearGradient>
        <linearGradient id="jmGoldText" x1="34" y1="30" x2="86" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF0EA" />
          <stop offset="0.55" stopColor="#F3C8C9" />
          <stop offset="1" stopColor="#E7DDD7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.404L3.1 28.8l6.58-1.726A12.74 12.74 0 0 0 16.004 28.8c7.06 0 12.8-5.74 12.8-12.8s-5.74-12.8-12.8-12.8zm0 23.36a10.51 10.51 0 0 1-5.36-1.466l-.384-.228-3.904 1.024 1.042-3.806-.25-.398a10.53 10.53 0 0 1-1.616-5.676c0-5.826 4.74-10.566 10.566-10.566 2.822 0 5.476 1.1 7.47 3.096a10.495 10.495 0 0 1 3.096 7.47c0 5.826-4.74 10.566-10.66 10.566zm5.796-7.912c-.318-.16-1.88-.928-2.172-1.034-.292-.106-.504-.16-.716.16-.212.318-.822 1.034-1.008 1.246-.186.212-.372.238-.69.08-.318-.16-1.342-.494-2.556-1.576-.944-.842-1.582-1.882-1.768-2.2-.186-.318-.02-.49.14-.648.144-.142.318-.372.478-.558.16-.186.212-.318.318-.53.106-.212.054-.398-.026-.558-.08-.16-.716-1.724-.982-2.362-.258-.62-.52-.536-.716-.546h-.61c-.212 0-.558.08-.85.398s-1.114 1.088-1.114 2.652 1.14 3.076 1.3 3.288c.16.212 2.244 3.428 5.438 4.806.76.328 1.352.524 1.814.67.762.242 1.456.208 2.004.126.612-.092 1.88-.768 2.146-1.51.266-.742.266-1.378.186-1.51-.08-.132-.292-.212-.61-.372z" />
    </svg>
  );
}

export function SubtleMapArtwork() {
  return (
    <svg
      viewBox="0 0 400 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      <rect width="400" height="220" fill="#0D0A0A" />
      <g stroke="#765451" strokeOpacity="0.34" strokeWidth="2">
        <path d="M-10 48L410 72" />
        <path d="M-10 112L410 96" />
        <path d="M-10 168L410 184" />
        <path d="M58 -10L86 230" />
        <path d="M148 -10L132 230" />
        <path d="M244 -10L264 230" />
        <path d="M332 -10L318 230" />
      </g>
      <g stroke="#F3C8C9" strokeOpacity="0.35" strokeWidth="1.5">
        <path d="M0 144C95 130 160 110 212 110C275 110 330 88 400 78" />
        <path d="M188 0L210 220" />
      </g>
      <circle cx="200" cy="110" r="34" stroke="#E7DDD7" strokeOpacity="0.22" strokeWidth="1" />
      <circle cx="200" cy="110" r="18" fill="#F3C8C9" fillOpacity="0.22" />
    </svg>
  );
}

export type ServiceIconType =
  | 'makeup'
  | 'hairdo'
  | 'blowdry'
  | 'combo-hairdo'
  | 'combo-wave'
  | 'combo-blowdry'
  | 'combo-curls'
  | 'portfolio'
  | 'booking';

export function ServiceCustomIcon({
  type,
  className = 'h-[19px] w-[19px]',
}: {
  type: ServiceIconType;
  className?: string;
}) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (type) {
    case 'makeup':
      // Pincel de maquiagem elegante
      return (
        <svg {...common}>
          <path d="M5.5 19.5L13 12" />
          <path d="M11.6 10.6l1.8 1.8" />
          <path d="M13 12c2.2-2.2 3.8-4.2 5.4-6.1a2.1 2.1 0 0 0-3-3C13.5 4.5 11.5 6.1 9.3 8.3l3.7 3.7z" />
          <path d="M14.5 6.2l3.3 3.3" />
        </svg>
      );
    case 'hairdo':
      // Pente / coque esculpido
      return (
        <svg {...common}>
          <path d="M12 4.5a4.2 4.2 0 0 1 4.2 4.2c0 2.5-2.1 4.1-4.2 4.1s-4.2-1.6-4.2-4.1A4.2 4.2 0 0 1 12 4.5z" />
          <path d="M6.5 13.8c1.4 3.4 3.4 5.7 5.5 5.7s4.1-2.3 5.5-5.7" />
          <path d="M8.5 7.5l7.2 6.8" />
          <circle cx="16.5" cy="15" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'blowdry':
      // Escova modeladora e ondas leves
      return (
        <svg {...common}>
          <rect x="6" y="4" width="6.5" height="9.5" rx="3.2" />
          <path d="M9.25 13.5V20" />
          <path d="M4.5 6.5h1.5M4.5 9h1.5M4.5 11.5h1.5" />
          <path d="M12.5 6.5h1.5M12.5 9h1.5M12.5 11.5h1.5" />
          <path d="M16.8 6c1.8 1.5 1.8 3.5 0 5s-1.8 3.5 0 5" />
        </svg>
      );
    case 'combo-hairdo':
      // Batom + grampo / coroa de penteado
      return (
        <svg {...common}>
          <path d="M6.5 19.5v-6h4v6" />
          <path d="M7 13.5v-4.2l3-2.3v6.5" />
          <path d="M14.5 10.5a3.2 3.2 0 0 1 3.2-3.2c1.2 0 2.3.7 2.8 1.8" />
          <path d="M13.5 14.5c1.2 2.4 2.6 4.2 4.2 5" />
          <path d="M15.2 12.2l5 3.6" />
        </svg>
      );
    case 'combo-wave':
      // Pincel + ondas de babyliss
      return (
        <svg {...common}>
          <path d="M4.5 18.5l5.5-5.5" />
          <path d="M10 13l-2-2c1.4-1.7 2.9-3.1 4.4-4.2a1.7 1.7 0 0 1 2.4 2.4c-1.1 1.5-2.5 3-4.2 4.4L10 13z" />
          <path d="M16.5 10.5c1.9 1.4 1.9 3.1 0 4.5s-1.9 3.1 0 4.5" />
          <path d="M19.5 11.5c1.4 1.1 1.4 2.4 0 3.5s-1.4 2.4 0 3.5" />
        </svg>
      );
    case 'combo-blowdry':
      // Batom + escova cilíndrica
      return (
        <svg {...common}>
          <path d="M5.5 19.5v-5.5h4.2v5.5" />
          <path d="M6.2 14V9.5l2.8-2.2V14" />
          <rect x="13.5" y="5" width="4.8" height="8" rx="2.4" />
          <path d="M15.9 13v6.5" />
          <path d="M12.2 7.2h1.3M12.2 10.4h1.3M18.3 7.2h1.3M18.3 10.4h1.3" />
        </svg>
      );
    case 'combo-curls':
      // Cachos definidos + toque de maquiagem
      return (
        <svg {...common}>
          <path d="M7 5.5c2 0 3.2 1.2 3.2 2.7 0 1.8-2 2.5-3.2 3.5-1.3 1.1-1.3 3.2.4 4.2 1.6.9 3.4-.3 3.2-2-.2-1.4-2.2-1.4-2.6-.1" />
          <path d="M14.5 5.5c1.8 0 3 1.1 3 2.5 0 1.6-1.8 2.3-3 3.2-1.2 1-1.2 2.8.4 3.8" />
          <path d="M14.5 18.8l4.5-4.5" />
          <circle cx="19.3" cy="14" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'portfolio':
      // Câmera editorial minimalista (Fotógrafa Profissional / Produções)
      return (
        <svg {...common}>
          <path d="M4.5 8.5h2.6l1.3-2h7.2l1.3 2h2.6a1.5 1.5 0 0 1 1.5 1.5v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V10a1.5 1.5 0 0 1 1.5-1.5z" />
          <circle cx="12" cy="13.5" r="3.2" />
        </svg>
      );
    case 'booking':
      // Calendário com check minimalista
      return (
        <svg {...common}>
          <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
          <path d="M8 3.5v4M16 3.5v4M4 10h16" />
          <path d="M9.5 14.8l1.8 1.8 3.5-3.6" />
        </svg>
      );
  }
}
