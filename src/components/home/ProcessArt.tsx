// Small line illustrations for the seven process steps, drawn in the site's theme colours.
const orange = "#F97023";
const panel = "#1C1C1C";
const edge = "#3A3A3A";
const soft = "#5A5550";

const art = [
  // 01 Discovery: a magnifier over notes
  <>
    <path d="M42 46h70M42 62h52M42 78h62M42 94h40" stroke={soft} strokeWidth="5" />
    <circle cx="128" cy="78" r="28" fill="#F9702322" stroke={orange} strokeWidth="5" />
    <path d="m149 99 22 22" stroke={orange} strokeWidth="8" />
  </>,
  // 02 Planning: a sitemap
  <>
    <path d="M100 56v22M52 96V78h96v18M100 78v18" stroke={soft} strokeWidth="3" />
    <rect x="76" y="32" width="48" height="24" rx="5" fill={orange} />
    <rect x="30" y="96" width="44" height="26" rx="5" stroke={orange} strokeWidth="3" />
    <rect x="78" y="96" width="44" height="26" rx="5" stroke={soft} strokeWidth="3" />
    <rect x="126" y="96" width="44" height="26" rx="5" stroke={soft} strokeWidth="3" />
  </>,
  // 03 Design: a page wireframe
  <>
    <rect x="34" y="34" width="132" height="24" rx="4" fill="#F9702322" />
    <path d="M44 46h34" stroke={orange} strokeWidth="5" />
    <rect x="34" y="68" width="62" height="54" rx="4" stroke={soft} strokeWidth="3" />
    <path d="M108 74h56M108 88h44M108 102h50" stroke={soft} strokeWidth="5" />
    <rect x="108" y="112" width="30" height="12" rx="6" fill={orange} />
  </>,
  // 04 Development: code
  <>
    <path d="m66 52-28 28 28 28M134 52l28 28-28 28" stroke={orange} strokeWidth="7" />
    <path d="m112 44-24 72" stroke="#FFFFFF" strokeWidth="6" />
  </>,
  // 05 Testing: a checklist
  <>
    <path d="m40 50 7 7 13-14M40 80l7 7 13-14M40 110l7 7 13-14" stroke={orange} strokeWidth="5" />
    <path d="M76 50h82M76 80h64M76 110h74" stroke={soft} strokeWidth="6" />
  </>,
  // 06 Launch: a rocket
  <>
    <path d="M100 32c20 16 24 42 14 66H86c-10-24-6-50 14-66Z" fill={orange} />
    <circle cx="100" cy="64" r="9" fill={panel} />
    <path d="m86 80-18 24 20-6M114 80l18 24-20-6" stroke="#FFFFFF" strokeWidth="4" />
    <path d="M92 108v14M100 108v22M108 108v14" stroke={orange} strokeWidth="4" />
  </>,
  // 07 Optimisation: a rising chart
  <>
    <path d="M36 122h130" stroke={edge} strokeWidth="3" />
    <path d="M52 122V98M82 122V88M112 122V74M142 122V58" stroke={soft} strokeWidth="16" strokeLinecap="butt" />
    <path d="m46 80 34-14 28 2 42-30m-18 0h18v18" stroke={orange} strokeWidth="5" />
  </>,
];

export function ProcessArt({ index }: { index: number }) {
  return (
    <svg
      viewBox="0 0 200 150"
      className="h-auto w-full rounded-lg"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="200" height="150" fill="#0A0A0A" />
      <rect x="20" y="18" width="160" height="118" rx="10" fill={panel} stroke={edge} />
      {art[index % art.length]}
    </svg>
  );
}
