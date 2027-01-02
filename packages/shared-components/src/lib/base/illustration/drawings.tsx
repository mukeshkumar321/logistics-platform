import { Faint, Frame, Paper, Soft, Sparkle } from './frame';

/** Original line illustrations. Add one here and list it in `illustrations.tsx`. */

/** A page with a magnifying glass and a question mark: nothing found. */
export const NotFound = () => (
  <Frame>
    <rect x="62" y="16" width="104" height="120" rx="10" {...Soft} />
    <rect x="62" y="16" width="104" height="120" rx="10" />
    <rect x="78" y="34" width="50" height="7" rx="3.5" {...Faint} />
    <rect x="78" y="50" width="72" height="7" rx="3.5" {...Faint} />
    <rect x="78" y="66" width="58" height="7" rx="3.5" {...Faint} />
    <circle cx="150" cy="98" r="28" {...Soft} />
    <circle cx="150" cy="98" r="28" />
    <path d="M171 119 L194 142" strokeWidth="7" />
    <path d="M142 90 c0-10 16-10 16 0 c0 7-8 7-8 15" />
    <circle cx="150" cy="113" r="2.5" fill="currentColor" stroke="none" />
    <Sparkle x={40} y={44} />
    <circle cx="200" cy="44" r="3.5" {...Faint} />
  </Frame>
);

/** An open, empty box: nothing here yet. */
export const Empty = () => (
  <Frame>
    <path d="M68 72 L120 94 L172 72 L172 122 L120 144 L68 122 Z" {...Soft} />
    <path d="M68 72 L120 94 L172 72 L172 122 L120 144 L68 122 Z" />
    <path d="M120 94 V144" />
    <path d="M68 72 L46 56 L98 36 L120 52" />
    <path d="M172 72 L194 56 L142 36 L120 52" />
    <path d="M68 72 L120 52 L172 72 L120 94 Z" {...Soft} />
    <Sparkle x={46} y={24} />
    <circle cx="198" cy="28" r="3.5" {...Faint} />
    <circle cx="34" cy="92" r="3" {...Faint} />
  </Frame>
);

/** A page with a warning triangle: something went wrong. */
export const ErrorState = () => (
  <Frame>
    <rect x="58" y="16" width="124" height="118" rx="10" {...Soft} />
    <rect x="58" y="16" width="124" height="118" rx="10" />
    <path d="M58 40 H182" />
    <circle cx="70" cy="28" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="80" cy="28" r="2.5" {...Faint} />
    <path d="M120 54 L156 112 H84 Z" {...Soft} />
    <path d="M120 54 L156 112 H84 Z" />
    <path d="M120 76 V94" strokeWidth="4" />
    <circle cx="120" cy="103" r="2.6" fill="currentColor" stroke="none" />
    <Sparkle x={36} y={50} />
    <circle cx="204" cy="100" r="3.5" {...Faint} />
  </Frame>
);

/** A padlock: no access. */
export const Forbidden = () => (
  <Frame>
    <path d="M98 78 V62 a22 22 0 0 1 44 0 V78" strokeWidth="5" />
    <rect x="80" y="76" width="80" height="60" rx="12" {...Soft} />
    <rect x="80" y="76" width="80" height="60" rx="12" />
    <circle cx="120" cy="103" r="7" fill="currentColor" stroke="none" />
    <path d="M120 108 V121" strokeWidth="4" />
    <Sparkle x={52} y={50} />
    <circle cx="190" cy="56" r="3.5" {...Faint} />
    <circle cx="200" cy="112" r="3" {...Faint} />
  </Frame>
);

/** A magnifying glass with a cross: the search found nothing. */
export const NoResults = () => (
  <Frame>
    <circle cx="110" cy="70" r="40" {...Soft} />
    <circle cx="110" cy="70" r="40" />
    <path d="M139 99 L178 138" strokeWidth="8" />
    <path d="M96 56 L124 84 M124 56 L96 84" strokeWidth="4" />
    <Sparkle x={52} y={32} />
    <circle cx="190" cy="50" r="3.5" {...Faint} />
  </Frame>
);

/** Broken wifi: no connection. */
export const Offline = () => (
  <Frame>
    <path d="M58 72 A86 86 0 0 1 182 72" />
    <path d="M78 94 A58 58 0 0 1 162 94" />
    <path d="M98 116 A30 30 0 0 1 142 116" />
    <circle cx="120" cy="132" r="5" fill="currentColor" stroke="none" />
    <path d="M64 30 L176 142" strokeWidth="5" />
    <Sparkle x={200} y={36} />
    <circle cx="38" cy="108" r="3.5" {...Faint} />
  </Frame>
);

/** Outline of a gear: `teeth` trapezoid teeth between the inner and outer radius. */
const gearPath = (
  cx: number,
  cy: number,
  inner: number,
  outer: number,
  teeth: number,
) => {
  const step = (Math.PI * 2) / teeth;
  const pt = (r: number, angle: number) =>
    `${(cx + r * Math.cos(angle)).toFixed(1)} ${(cy + r * Math.sin(angle)).toFixed(1)}`;
  const points: string[] = [];
  for (let i = 0; i < teeth; i++) {
    const mid = i * step;
    points.push(
      pt(inner, mid - step * 0.36),
      pt(outer, mid - step * 0.2),
      pt(outer, mid + step * 0.2),
      pt(inner, mid + step * 0.36),
    );
  }
  return `M${points.join(' L')} Z`;
};

/** Two gears: under maintenance. */
export const Maintenance = () => (
  <Frame>
    <path d={gearPath(102, 88, 30, 40, 9)} {...Soft} />
    <path d={gearPath(102, 88, 30, 40, 9)} />
    <circle cx="102" cy="88" r="11" />
    <path d={gearPath(170, 52, 18, 25, 7)} {...Soft} />
    <path d={gearPath(170, 52, 18, 25, 7)} />
    <circle cx="170" cy="52" r="6" />
    <Sparkle x={48} y={36} />
    <circle cx="196" cy="118" r="3.5" {...Faint} />
  </Frame>
);

/** A check in a circle: done. */
export const Success = () => (
  <Frame>
    <circle cx="120" cy="76" r="50" {...Soft} />
    <circle cx="120" cy="76" r="50" />
    <path d="M98 78 L115 95 L145 58" strokeWidth="7" />
    <Sparkle x={52} y={40} />
    <Sparkle x={194} y={116} />
    <circle cx="190" cy="42" r="3.5" {...Faint} />
    <circle cx="44" cy="112" r="3" {...Faint} />
  </Frame>
);

/** A clock: the session ran out. */
export const SessionExpired = () => (
  <Frame>
    <circle cx="120" cy="76" r="50" {...Soft} />
    <circle cx="120" cy="76" r="50" />
    <path d="M120 44 V76 L142 90" strokeWidth="5" />
    <circle cx="120" cy="76" r="4" fill="currentColor" stroke="none" />
    <path
      d="M120 30 V34 M120 118 V122 M74 76 H78 M162 76 H166"
      strokeWidth="2.5"
    />
    <Sparkle x={46} y={32} />
    <circle cx="196" cy="118" r="3.5" {...Faint} />
  </Frame>
);

/** A quiet bell: no notifications. */
export const NoNotifications = () => (
  <Frame>
    <path d="M120 28 V38" />
    <path
      d="M86 104 V74 C86 54 100 40 120 40 C140 40 154 54 154 74 V104 L166 122 H74 Z"
      {...Soft}
    />
    <path d="M86 104 V74 C86 54 100 40 120 40 C140 40 154 54 154 74 V104 L166 122 H74 Z" />
    <path d="M108 130 A12 12 0 0 0 132 130" />
    <path d="M176 44 h12 l-12 12 h12" strokeWidth="2.5" opacity="0.5" />
    <path d="M52 64 h8 l-8 8 h8" strokeWidth="2.5" opacity="0.5" />
  </Frame>
);

/** An empty folder: no documents. */
export const NoDocuments = () => (
  <Frame>
    <path d="M50 50 H94 L106 64 H190 V128 H50 Z" {...Soft} />
    <path d="M50 50 H94 L106 64 H190 V128 H50 Z" />
    <path d="M50 78 H190" />
    <rect x="72" y="92" width="56" height="7" rx="3.5" {...Faint} />
    <rect x="72" y="106" width="38" height="7" rx="3.5" {...Faint} />
    <Sparkle x={42} y={30} />
    <circle cx="200" cy="40" r="3.5" {...Faint} />
  </Frame>
);

/** A taped parcel: shipments. */
export const Shipment = () => (
  <Frame>
    <path d="M120 38 L176 62 L120 86 L64 62 Z" {...Soft} />
    <path d="M64 62 V114 L120 140 V86 Z" {...Soft} opacity="0.16" />
    <path d="M120 38 L176 62 L120 86 L64 62 Z" />
    <path d="M64 62 V114 L120 140 L176 114 V62" />
    <path d="M120 86 V140" />
    <path d="M92 50 L148 74" strokeWidth="5" />
    <rect x="132" y="100" width="24" height="14" rx="3" {...Faint} />
    <Sparkle x={44} y={36} />
    <circle cx="200" cy="46" r="3.5" {...Faint} />
  </Frame>
);

/** A delivery truck. */
export const Delivery = () => (
  <Frame>
    <rect x="40" y="52" width="98" height="64" rx="7" {...Soft} />
    <rect x="40" y="52" width="98" height="64" rx="7" />
    <path d="M138 72 H168 L190 96 V116 H138 Z" {...Soft} />
    <path d="M138 72 H168 L190 96 V116 H138 Z" />
    <path d="M148 80 H164 L174 94 H148 Z" />
    <circle cx="72" cy="120" r="13" {...Paper} strokeWidth="3" />
    <circle cx="72" cy="120" r="4" fill="currentColor" stroke="none" />
    <circle cx="164" cy="120" r="13" {...Paper} strokeWidth="3" />
    <circle cx="164" cy="120" r="4" fill="currentColor" stroke="none" />
    <path
      d="M18 70 H30 M10 84 H28 M20 98 H30"
      strokeWidth="2.5"
      opacity="0.4"
    />
    <circle cx="202" cy="50" r="3.5" {...Faint} />
  </Frame>
);

/** A map pin over a dotted route: tracking. */
export const Tracking = () => (
  <Frame>
    <path
      d="M40 130 C66 106 96 150 128 128 S186 116 204 128"
      strokeWidth="2.5"
      strokeDasharray="1 8"
    />
    <circle cx="40" cy="130" r="5" {...Faint} />
    <path
      d="M120 118 C100 94 86 82 86 64 A34 34 0 1 1 154 64 C154 82 140 94 120 118 Z"
      {...Soft}
    />
    <path d="M120 118 C100 94 86 82 86 64 A34 34 0 1 1 154 64 C154 82 140 94 120 118 Z" />
    <circle cx="120" cy="64" r="12" />
    <Sparkle x={196} y={36} />
    <circle cx="44" cy="44" r="3.5" {...Faint} />
  </Frame>
);

/** Bars on a chart: reports. */
export const Reports = () => (
  <Frame>
    <path d="M52 132 H192 M52 132 V32" />
    <rect x="70" y="92" width="24" height="40" rx="3" {...Soft} />
    <rect x="70" y="92" width="24" height="40" rx="3" />
    <rect x="104" y="64" width="24" height="68" rx="3" {...Soft} />
    <rect x="104" y="64" width="24" height="68" rx="3" />
    <rect x="138" y="44" width="24" height="88" rx="3" {...Soft} />
    <rect x="138" y="44" width="24" height="88" rx="3" />
    <path
      d="M70 72 L116 48 L150 30 L182 26"
      strokeWidth="2.5"
      strokeDasharray="1 7"
    />
    <Sparkle x={206} y={60} />
  </Frame>
);

/** Two people: customers. */
export const Customers = () => (
  <Frame>
    <circle cx="146" cy="62" r="17" {...Soft} />
    <circle cx="146" cy="62" r="17" />
    <path
      d="M118 124 C118 98 132 88 146 88 C160 88 174 98 174 124"
      {...Soft}
      opacity="0.16"
    />
    <path d="M118 124 C118 98 132 88 146 88 C160 88 174 98 174 124" />
    <circle cx="94" cy="68" r="19" {...Paper} />
    <circle cx="94" cy="68" r="19" {...Soft} />
    <circle cx="94" cy="68" r="19" />
    <path
      d="M62 132 C62 102 78 94 94 94 C110 94 126 102 126 132 Z"
      {...Paper}
    />
    <path d="M62 132 C62 102 78 94 94 94 C110 94 126 102 126 132 Z" {...Soft} />
    <path d="M62 132 C62 102 78 94 94 94 C110 94 126 102 126 132" />
    <Sparkle x={200} y={44} />
    <circle cx="38" cy="54" r="3.5" {...Faint} />
  </Frame>
);

/** An hourglass: coming soon. */
export const ComingSoon = () => (
  <Frame>
    <path d="M88 32 H152 M88 134 H152" strokeWidth="5" />
    <path d="M96 32 C96 70 120 74 120 83 C120 92 96 96 96 134" />
    <path d="M144 32 C144 70 120 74 120 83 C120 92 144 96 144 134" />
    <path d="M96 32 C96 70 120 74 120 83 C120 74 144 70 144 32 Z" {...Soft} />
    <path
      d="M102 134 C102 114 120 110 120 110 C120 110 138 114 138 134 Z"
      {...Faint}
    />
    <path d="M120 86 V108" strokeWidth="2" opacity="0.5" />
    <Sparkle x={58} y={46} />
    <circle cx="190" cy="60" r="3.5" {...Faint} />
    <circle cx="182" cy="118" r="3" {...Faint} />
  </Frame>
);

/** A dashboard of tiles and a chart: the overview page. */
export const Dashboard = () => (
  <Frame>
    <rect x="50" y="20" width="140" height="112" rx="10" {...Soft} />
    <rect x="50" y="20" width="140" height="112" rx="10" />
    <path d="M50 42 H190" />
    <circle cx="62" cy="31" r="2.5" fill="currentColor" stroke="none" />
    <circle cx="72" cy="31" r="2.5" {...Faint} />
    <rect x="62" y="52" width="50" height="28" rx="5" {...Paper} />
    <rect x="62" y="52" width="50" height="28" rx="5" />
    <rect x="70" y="60" width="22" height="5" rx="2.5" {...Faint} />
    <rect x="70" y="69" width="34" height="5" rx="2.5" {...Faint} />
    <rect x="128" y="52" width="50" height="28" rx="5" {...Paper} />
    <rect x="128" y="52" width="50" height="28" rx="5" />
    <path d="M136 72 L146 62 L156 68 L170 58" />
    <rect x="62" y="90" width="116" height="30" rx="5" {...Paper} />
    <rect x="62" y="90" width="116" height="30" rx="5" />
    <rect x="72" y="104" width="10" height="10" rx="2" {...Faint} />
    <rect x="90" y="98" width="10" height="16" rx="2" {...Faint} />
    <rect x="108" y="102" width="10" height="12" rx="2" {...Faint} />
    <rect x="126" y="96" width="10" height="18" rx="2" {...Faint} />
    <Sparkle x={34} y={48} />
    <circle cx="208" cy="100" r="3.5" {...Faint} />
  </Frame>
);

/** A panel of control sliders: administration and settings. */
export const Administration = () => (
  <Frame>
    <rect x="52" y="22" width="136" height="110" rx="12" {...Soft} />
    <rect x="52" y="22" width="136" height="110" rx="12" />
    <path
      d="M72 52 H168 M72 78 H168 M72 104 H168"
      strokeWidth="2.5"
      opacity="0.5"
    />
    <path d="M72 52 H100" strokeWidth="4" />
    <path d="M72 78 H142" strokeWidth="4" />
    <path d="M72 104 H118" strokeWidth="4" />
    <circle cx="100" cy="52" r="8" {...Paper} />
    <circle cx="142" cy="78" r="8" {...Paper} />
    <circle cx="118" cy="104" r="8" {...Paper} />
    <Sparkle x={32} y={40} />
    <circle cx="206" cy="58" r="3.5" {...Faint} />
    <circle cx="204" cy="112" r="3" {...Faint} />
  </Frame>
);
