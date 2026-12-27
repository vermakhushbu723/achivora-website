import type { ReactNode } from 'react';

/**
 * The site's illustration set: flat product drawings in the brand palette,
 * all on the same 16:10 canvas. They are inline SVG, so a card can never
 * render as an empty box while a photo loads (or fails to), and there is no
 * stock photography to pass off as our own work.
 *
 * The drawings carry no figures or names: they show what kind of product a
 * page is about, not results we would have to prove.
 */

const G = '#2f9e6f'; // brand green
const L = '#8cdfb4'; // light green
const B = '#29abe2'; // sky
const D = '#0b86c8'; // deep sky
const N = '#13294b'; // navy ink
const M = '#dfe9f0'; // muted fill
const S = '#eef5f8'; // softest fill
const Y = '#f6b73c'; // warm accent

const TONES = [
  ['#c9f0dc', '#bfe6f8'],
  ['#bfe3f7', '#d6f3e3'],
  ['#d3ecd9', '#a9dcf3'],
  ['#b7e8d0', '#dff1fb'],
] as const;

type BoxProps = { x: number; y: number; w: number; h: number; r?: number; f?: string; o?: number };
const Box = ({ x, y, w, h, r = 6, f = M, o = 1 }: BoxProps) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={f} opacity={o} />
);
const Dot = ({ x, y, r, f = G }: { x: number; y: number; r: number; f?: string }) => (
  <circle cx={x} cy={y} r={r} fill={f} />
);
const Line = ({ d, c = G, w = 4, dash }: { d: string; c?: string; w?: number; dash?: string }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
);

/** Browser window; its page area runs from (100,96) to (540,350). */
const Browser = ({ children }: { children: ReactNode }) => (
  <g>
    <Box x={96} y={58} w={456} h={304} r={16} f={N} o={0.1} />
    <Box x={92} y={50} w={456} h={304} r={16} f="#fff" />
    <path d="M92 66a16 16 0 0 1 16-16h424a16 16 0 0 1 16 16v18H92z" fill={N} />
    <Dot x={112} y={67} r={5} f="#ff6b61" />
    <Dot x={128} y={67} r={5} f={Y} />
    <Dot x={144} y={67} r={5} f={L} />
    <Box x={170} y={60} w={240} h={14} r={7} f="#fff" o={0.16} />
    {children}
  </g>
);

/** Phone; its screen runs from (x+8, y+8), 134 wide and 284 tall. */
const Phone = ({ x, y = 50, children }: { x: number; y?: number; children: ReactNode }) => (
  <g>
    <Box x={x + 5} y={y + 8} w={150} h={300} r={24} f={N} o={0.12} />
    <Box x={x} y={y} w={150} h={300} r={24} f={N} />
    <Box x={x + 8} y={y + 8} w={134} h={284} r={18} f="#fff" />
    <Box x={x + 53} y={y + 14} w={44} h={8} r={4} f={N} />
    {children}
  </g>
);

const Avatar = ({ x, y, r = 14, f = B }: { x: number; y: number; r?: number; f?: string }) => (
  <g>
    <Dot x={x} y={y} r={r} f={f} />
    <Dot x={x} y={y - r * 0.22} r={r * 0.34} f="#fff" />
    <path d={`M${x - r * 0.55} ${y + r * 0.62}a${r * 0.55} ${r * 0.48} 0 0 1 ${r * 1.1} 0z`} fill="#fff" />
  </g>
);

const Tick = ({ x, y, f = G }: { x: number; y: number; f?: string }) => (
  <g>
    <Dot x={x} y={y} r={11} f={f} />
    <Line d={`M${x - 5} ${y}l4 4 7-8`} c="#fff" w={2.6} />
  </g>
);

const bars = (x: number, base: number, hs: number[], w = 20, gap = 12, f = G) =>
  hs.map((h, i) => <Box key={i} x={x + i * (w + gap)} y={base - h} w={w} h={h} r={4} f={i % 2 ? B : f} />);

const SCENES = {
  site: (
    <Browser>
      <Box x={116} y={104} w={180} h={18} f={N} />
      <Box x={116} y={130} w={150} h={10} />
      <Box x={116} y={146} w={120} h={10} />
      <Box x={116} y={170} w={84} h={24} r={12} f={G} />
      <Box x={330} y={100} w={196} h={110} r={12} f={S} />
      <path d="M330 198l54-52 42 36 34-26 66 48v0a12 12 0 0 1-12 6H342a12 12 0 0 1-12-12z" fill={L} />
      <Dot x={492} y={128} r={13} f={Y} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={116 + i * 140} y={232} w={128} h={102} r={10} f={S} />
          <Box x={128 + i * 140} y={244} w={28} h={28} r={8} f={[G, B, D][i]} />
          <Box x={128 + i * 140} y={284} w={92} h={9} f={N} o={0.75} />
          <Box x={128 + i * 140} y={302} w={74} h={8} />
        </g>
      ))}
    </Browser>
  ),
  design: (
    <Browser>
      <Box x={92} y={84} w={54} h={254} r={0} f={S} />
      {[G, B, Y, D].map((c, i) => <Box key={c} x={107} y={104 + i * 40} w={24} h={24} r={7} f={c} />)}
      <Box x={176} y={108} w={210} h={216} r={10} f={S} />
      <Box x={196} y={128} w={170} h={78} r={8} f={L} />
      <Box x={196} y={220} w={120} h={12} f={N} />
      <Box x={196} y={242} w={170} h={9} />
      <Box x={196} y={258} w={140} h={9} />
      <Box x={196} y={284} w={70} h={22} r={11} f={G} />
      <rect x={188} y={120} width={186} height={94} fill="none" stroke={D} strokeWidth={2.5} strokeDasharray="7 5" />
      {[[188, 120], [374, 120], [188, 214], [374, 214]].map(([x, y]) => <Box key={`${x}${y}`} x={x - 5} y={y - 5} w={10} h={10} r={2} f={D} />)}
      <path d="M400 226l34 14-15 6-6 15z" fill={N} />
      <Box x={440} y={108} w={88} h={9} f={N} o={0.7} />
      {[G, L, B, D, Y, N].map((c, i) => <Box key={c} x={440 + (i % 3) * 30} y={128 + Math.floor(i / 3) * 30} w={24} h={24} r={6} f={c} />)}
      <Box x={440} y={204} w={88} h={9} />
      <Box x={440} y={222} w={60} h={9} />
      <Box x={440} y={252} w={88} h={6} />
      <Dot x={486} y={255} r={8} />
    </Browser>
  ),
  mobile: (
    <g>
      <Phone x={110} y={74}>
        <Box x={130} y={112} w={110} h={64} r={12} f={L} />
        {[0, 1, 2, 3].map((i) => <Box key={i} x={130 + (i % 2) * 58} y={188 + Math.floor(i / 2) * 58} w={52} h={50} r={10} f={i % 3 ? S : '#d9f3e6'} />)}
        <Box x={130} y={314} w={110} h={34} r={17} f={G} />
      </Phone>
      <Phone x={245} y={40}>
        <Avatar x={278} y={90} r={15} f={G} />
        <Box x={302} y={80} w={66} h={9} f={N} />
        <Box x={302} y={95} w={44} h={7} />
        <Box x={264} y={118} w={112} h={76} r={12} f={N} />
        <Line d="M276 176l20-18 18 10 22-28 28 14" c={L} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Box x={264} y={206 + i * 38} w={30} h={30} r={8} f={[B, G, Y][i]} />
            <Box x={302} y={211 + i * 38} w={70} h={8} f={N} o={0.7} />
            <Box x={302} y={225 + i * 38} w={46} h={7} />
          </g>
        ))}
      </Phone>
      <Phone x={380} y={74}>
        <Box x={400} y={112} w={110} h={110} r={12} f={S} />
        <Dot x={455} y={160} r={30} f={B} />
        <path d="M447 145l22 15-22 15z" fill="#fff" />
        <Box x={400} y={236} w={84} h={11} f={N} />
        <Box x={400} y={256} w={110} h={8} />
        <Box x={400} y={270} w={92} h={8} />
        <Box x={400} y={314} w={110} h={34} r={17} f={D} />
      </Phone>
    </g>
  ),
  cms: (
    <Browser>
      <Box x={92} y={84} w={96} h={254} r={0} f={S} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={106} y={104 + i * 28} w={i === 1 ? 68 : 56} h={12} f={i === 1 ? G : M} />)}
      <Box x={210} y={104} w={200} h={16} f={N} />
      <Box x={210} y={132} w={316} h={26} r={6} f={S} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={222 + i * 26} y={139} w={14} h={12} r={3} f={i ? '#b8c8d4' : D} />)}
      <Box x={210} y={170} w={150} h={96} r={10} f={L} />
      <path d="M210 256l44-42 32 26 24-18 50 40v4H220a10 10 0 0 1-10-10z" fill={G} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={376} y={174 + i * 19} w={i === 4 ? 90 : 150} h={9} />)}
      <Box x={210} y={284} w={316} h={9} />
      <Box x={210} y={301} w={240} h={9} />
      <Box x={446} y={100} w={80} h={24} r={12} f={G} />
    </Browser>
  ),
  search: (
    <Browser>
      <rect x={116} y={102} width={250} height={32} rx={16} fill="#fff" stroke={M} strokeWidth={3} />
      <Dot x={346} y={117} r={8} f={B} />
      <Line d="M352 123l6 6" c={B} />
      <Box x={132} y={113} w={130} h={9} f={N} o={0.6} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={116} y={152 + i * 60} w={250} h={50} r={10} f={i ? S : '#d9f3e6'} />
          <Box x={130} y={162 + i * 60} w={i ? 130 : 160} h={10} f={i ? '#9fb6c6' : G} />
          <Box x={130} y={180 + i * 60} w={210} h={7} f="#cddbe4" />
          <Box x={130} y={191 + i * 60} w={150} h={6} f="#cddbe4" />
        </g>
      ))}
      <Box x={390} y={102} w={136} h={220} r={12} f={N} />
      {bars(406, 300, [40, 64, 92, 130], 18, 10, L)}
      <Line d="M408 226l32-22 28-12 38-44" c={Y} />
      <path d="M512 136l-3 20-14-13z" fill={Y} />
    </Browser>
  ),
  ads: (
    <g>
      <Browser>
        <Box x={116} y={104} w={200} h={128} r={12} f={S} />
        <path d="M150 158v26h22l58 28v-82l-58 28z" fill={G} />
        <Box x={146} y={156} w={20} h={30} r={4} f={N} />
        <Line d="M248 148q16 22 0 46M266 134q28 36 0 74" c={B} w={6} />
        <Box x={116} y={248} w={90} h={76} r={10} f={S} />
        <Box x={226} y={248} w={90} h={76} r={10} f={S} />
        <Avatar x={161} y={278} r={16} />
        <Avatar x={271} y={278} r={16} f={G} />
        <Box x={136} y={304} w={50} h={8} />
        <Box x={246} y={304} w={50} h={8} />
        <Box x={340} y={104} w={186} h={220} r={12} f={N} />
        <path d="M433 134a50 50 0 1 1-47.500 34.500L433 184z" fill={L} />
        <path d="M428 126a52 52 0 0 0-49 36l49 16z" fill={Y} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Dot x={366} y={256 + i * 22} r={6} f={[L, Y, B][i]} />
            <Box x={382} y={252 + i * 22} w={110 - i * 22} h={8} f="#fff" o={0.4} />
          </g>
        ))}
      </Browser>
    </g>
  ),
  cloud: (
    <g>
      <path d="M232 214a52 52 0 0 1 12-102 78 78 0 0 1 150-8 56 56 0 0 1 14 110z" fill="#fff" />
      <Line d="M320 188v-58M296 152l24-24 24 24" w={10} />
      <Line d="M320 214v52M320 240H170v26M320 240h150v26" c={D} w={5} />
      {[110, 260, 410].map((x, i) => (
        <g key={x}>
          <Box x={x} y={266} w={120} h={92} r={12} f={N} />
          {[0, 1, 2].map((j) => (
            <g key={j}>
              <Box x={x + 12} y={278 + j * 26} w={96} h={16} r={5} f="#fff" o={0.14} />
              <Dot x={x + 24} y={286 + j * 26} r={4} f={j === i ? Y : L} />
              <Box x={x + 60} y={283 + j * 26} w={38} h={6} r={3} f="#fff" o={0.35} />
            </g>
          ))}
        </g>
      ))}
    </g>
  ),
  tests: (
    <Browser>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <Box x={116} y={102 + i * 46} w={250} h={36} r={9} f={S} />
          <Tick x={138} y={120 + i * 46} f={i === 3 ? Y : G} />
          <Box x={160} y={115 + i * 46} w={[140, 170, 120, 156, 132][i]} h={9} f={N} o={0.65} />
        </g>
      ))}
      <path d="M456 112l60 22v46c0 40-26 66-60 80-34-14-60-40-60-80v-46z" fill={G} />
      <Line d="M428 186l20 20 38-44" c="#fff" w={11} />
      <Box x={396} y={286} w={120} h={10} />
      <Box x={416} y={306} w={80} h={8} />
    </Browser>
  ),
  ai: (
    <g>
      <Line d="M150 120l170 80M150 280l170-80M490 120l-170 80M490 280l-170-80M320 80v240M130 200h380" c={D} w={4} />
      {[[150, 120, B], [150, 280, G], [490, 120, G], [490, 280, B], [320, 76, Y], [320, 324, D], [126, 200, L], [514, 200, L]].map(([x, y, c]) => (
        <g key={`${x}-${y}`}>
          <Dot x={x as number} y={y as number} r={27} f="#fff" />
          <Dot x={x as number} y={y as number} r={15} f={c as string} />
        </g>
      ))}
      <Box x={254} y={134} w={132} h={132} r={28} f={N} />
      <Box x={276} y={156} w={88} h={88} r={18} f={G} />
      <Line d="M300 216v-32l20 24 20-24v32" c="#fff" w={7} />
    </g>
  ),
  chat: (
    <g>
      <Phone x={130} y={50}>
        <path d="M138 76a18 18 0 0 1 18-18h98a18 18 0 0 1 18 18v28H138z" fill={G} />
        <Avatar x={162} y={86} r={12} f={D} />
        <Box x={182} y={82} w={60} h={8} f="#fff" />
        <Box x={150} y={120} w={82} h={30} r={10} f={S} />
        <Box x={172} y={160} w={90} h={38} r={10} f="#d3f3e2" />
        <Box x={150} y={208} w={70} h={28} r={10} f={S} />
        <Box x={180} y={246} w={82} h={30} r={10} f="#d3f3e2" />
        <Box x={150} y={300} w={86} h={24} r={12} f={S} />
        <Dot x={252} y={312} r={12} />
      </Phone>
      <Box x={320} y={92} w={190} h={78} r={18} f="#fff" />
      <path d="M340 168l-6 26 30-24z" fill="#fff" />
      {[0, 1, 2].map((i) => <Dot key={i} x={382 + i * 32} y={131} r={9} f={[L, G, D][i]} />)}
      <Box x={320} y={214} w={210} h={110} r={18} f={N} />
      <Box x={340} y={234} w={62} h={52} r={14} f={L} />
      <Dot x={359} y={258} r={6} f={N} />
      <Dot x={383} y={258} r={6} f={N} />
      <Line d="M371 234v-12" c={L} w={5} />
      <Dot x={371} y={218} r={6} f={Y} />
      <Box x={418} y={238} w={92} h={10} f="#fff" o={0.6} />
      <Box x={418} y={256} w={72} h={9} f="#fff" o={0.3} />
      <Box x={418} y={286} w={64} h={22} r={11} f={G} />
    </g>
  ),
  /** Shared WhatsApp inbox on the left, customer pipeline on the right. */
  inbox: (
    <Browser>
      <Box x={92} y={84} w={150} h={254} r={0} f={S} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={102} y={98 + i * 58} w={130} h={48} r={10} f={i === 1 ? '#c9f0dc' : '#fff'} />
          <Avatar x={122} y={122 + i * 58} r={12} f={[B, G, D, Y][i]} />
          <Box x={142} y={112 + i * 58} w={62} h={8} f={N} o={0.7} />
          <Box x={142} y={126 + i * 58} w={46} h={7} />
        </g>
      ))}
      <Box x={262} y={102} w={104} h={34} r={10} f={S} />
      <Box x={290} y={148} w={112} h={44} r={10} f="#d3f3e2" />
      <Box x={262} y={204} w={90} h={34} r={10} f={S} />
      <Box x={300} y={250} w={102} h={34} r={10} f="#d3f3e2" />
      <Box x={262} y={304} w={118} h={26} r={13} f={S} />
      <Dot x={394} y={317} r={13} />
      <Box x={422} y={84} w={126} h={254} r={0} f={N} />
      <Avatar x={485} y={122} r={20} f={G} />
      <Box x={450} y={152} w={70} h={9} f="#fff" o={0.8} />
      {[L, B, Y].map((c, i) => <Box key={c} x={438} y={180 + i * 34} w={94} h={24} r={12} f={c} o={0.9} />)}
      <Box x={438} y={296} w={94} h={26} r={8} f="#fff" o={0.15} />
    </Browser>
  ),
  crm: (
    <Browser>
      {[0, 1, 2, 3].map((c) => (
        <g key={c}>
          <Box x={108 + c * 108} y={100} w={100} h={224} r={10} f={S} />
          <Box x={118 + c * 108} y={110} w={58} h={10} f={[B, D, Y, G][c]} />
          {Array.from({ length: [3, 2, 3, 2][c] }, (_, i) => (
            <g key={i}>
              <Box x={116 + c * 108} y={130 + i * 62} w={84} h={54} r={8} f="#fff" />
              <Avatar x={132 + c * 108} y={148 + i * 62} r={9} f={[G, B, D, Y][(c + i) % 4]} />
              <Box x={148 + c * 108} y={144 + i * 62} w={42} h={7} f={N} o={0.65} />
              <Box x={124 + c * 108} y={166 + i * 62} w={60} h={7} />
            </g>
          ))}
        </g>
      ))}
    </Browser>
  ),
  erp: (
    <g>
      <Line d="M196 130h248M196 270h248M196 130v140M444 130v140M196 130l248 140M444 130L196 270" c={D} w={4} dash="2 10" />
      {[[116, 70], [364, 70], [116, 230], [364, 230]].map(([x, y], i) => (
        <g key={`${x}${y}`}>
          <Box x={x} y={y} w={160} h={104} r={14} f="#fff" />
          <Box x={x + 14} y={y + 14} w={34} h={34} r={9} f={[G, B, D, Y][i]} />
          <Box x={x + 58} y={y + 18} w={78} h={9} f={N} o={0.7} />
          <Box x={x + 58} y={y + 34} w={54} h={8} />
          {i % 2 ? bars(x + 18, y + 92, [16, 26, 20, 32], 14, 14) : [0, 1].map((j) => <Box key={j} x={x + 14} y={y + 62 + j * 16} w={132 - j * 30} h={8} />)}
        </g>
      ))}
      <Box x={272} y={152} w={96} h={96} r={24} f={N} />
      <path d="M320 172l28 14v30l-28 14-28-14v-30z" fill={L} />
      <Line d="M292 186l28 14 28-14M320 200v30" c={N} w={3.500} />
    </g>
  ),
  people: (
    <Browser>
      <Box x={116} y={102} w={130} h={14} f={N} />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <Box x={116} y={130 + r * 50} w={410} h={42} r={10} f={S} />
          <Avatar x={140} y={151 + r * 50} r={14} f={[G, B, D, Y][r]} />
          <Box x={164} y={142 + r * 50} w={74} h={8} f={N} o={0.7} />
          <Box x={164} y={155 + r * 50} w={50} h={7} />
          {[0, 1, 2, 3, 4, 5].map((d) => <Box key={d} x={264 + d * 28} y={141 + r * 50} w={20} h={20} r={6} f={(r * 3 + d) % 7 === 4 ? Y : L} />)}
          <Box x={446} y={141 + r * 50} w={66} h={20} r={10} f={G} />
        </g>
      ))}
    </Browser>
  ),
  pos: (
    <g>
      <Box x={150} y={70} w={270} h={186} r={16} f={N} />
      <Box x={162} y={82} w={246} h={162} r={8} f="#fff" />
      {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} x={174 + (i % 3) * 48} y={94 + Math.floor(i / 3) * 48} w={40} h={40} r={8} f={[L, S, '#cdeaf8', S, '#cdeaf8', L][i]} />)}
      <Box x={326} y={94} w={70} h={138} r={8} f={S} />
      {[0, 1, 2, 3].map((i) => <Box key={i} x={334} y={104 + i * 18} w={54 - (i % 2) * 14} h={8} />)}
      <Box x={334} y={204} w={54} h={20} r={8} f={G} />
      <Box x={174} y={196} w={136} h={36} r={8} f={S} />
      <path d="M250 256h70l12 40h-94z" fill="#23406d" />
      <Box x={190} y={292} w={190} h={40} r={10} f={N} />
      <Box x={440} y={150} w={86} h={150} r={12} f="#23406d" />
      <Box x={450} y={118} w={66} h={62} r={4} f="#fff" />
      {[0, 1, 2].map((i) => <Box key={i} x={458} y={130 + i * 14} w={50 - i * 10} h={6} />)}
      {Array.from({ length: 9 }, (_, i) => <Box key={i} x={454 + (i % 3) * 22} y={204 + Math.floor(i / 3) * 24} w={16} h={16} r={4} f={i === 8 ? L : '#fff'} o={i === 8 ? 1 : 0.4} />)}
    </g>
  ),
  chain: (
    <g>
      <Line d="M206 200h50M384 200h50" c={D} w={10} />
      {[[96, G], [256, N], [434, B]].map(([x, c], i) => (
        <g key={x as number}>
          <Box x={x as number} y={136} w={i === 1 ? 128 : 110} h={128} r={18} f="#fff" />
          <Box x={(x as number) + 14} y={150} w={i === 1 ? 100 : 82} h={48} r={10} f={c as string} />
          <Box x={(x as number) + 14} y={212} w={72} h={9} />
          <Box x={(x as number) + 14} y={230} w={52} h={9} />
        </g>
      ))}
      <Box x={308} y={168} w={24} h={18} r={4} f="#fff" />
      <Line d="M312 168v-6a8 8 0 0 1 16 0v6" c="#fff" w={3.500} />
      <Line d="M150 106q170-70 340 0M150 294q170 70 340 0" c={D} w={4} dash="2 11" />
    </g>
  ),
  code: (
    <Browser>
      <Box x={92} y={84} w={300} h={254} r={0} f="#1b355e" />
      {[[0, 90, L], [20, 130, B], [40, 100, '#fff'], [40, 160, Y], [40, 80, L], [20, 60, B], [0, 30, L], [0, 110, '#fff'], [20, 150, B]].map(([x, w, c], i) => (
        <g key={i}>
          <Box x={106} y={102 + i * 25} w={8} h={8} r={2} f="#fff" o={0.25} />
          <Box x={128 + (x as number)} y={102 + i * 25} w={w as number} h={9} f={c as string} o={0.85} />
        </g>
      ))}
      <Avatar x={470} y={134} r={26} f={G} />
      <Box x={420} y={172} w={100} h={10} f={N} o={0.7} />
      <Avatar x={440} y={222} r={18} f={B} />
      <Avatar x={500} y={222} r={18} f={D} />
      <Box x={414} y={256} w={112} h={30} r={15} f={G} />
      <Box x={414} y={296} w={112} h={12} />
    </Browser>
  ),
  shop: (
    <Browser>
      <Box x={108} y={98} w={424} h={60} r={12} f={G} />
      <Box x={124} y={114} w={120} h={11} f="#fff" />
      <Box x={124} y={133} w={80} h={9} f="#fff" o={0.6} />
      <Box x={440} y={116} w={74} h={24} r={12} f="#fff" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={108 + i * 108} y={172} w={100} h={152} r={12} f={S} />
          <Box x={118 + i * 108} y={182} w={80} h={78} r={8} f={['#c9f0dc', '#cdeaf8', '#fdebc8', '#d5e6f3'][i]} />
          {i === 0 && <path d="M142 208l16-10 16 10-5 10-4-3v28h-14v-28l-4 3z" fill={G} />}
          {i === 1 && <path d="M246 236h42l-6-22q-12 8-20 2l-14 8z" fill={D} />}
          {i === 2 && <g><Box x={362} y={204} w={24} h={38} r={6} f={Y} /><Box x={368} y={194} w={12} h={10} r={2} f={N} /></g>}
          {i === 3 && <g><Dot x={482} y={222} r={17} f={N} /><Dot x={482} y={222} r={11} f="#fff" /><Line d="M482 215v7l5 4" c={N} w={2.500} /></g>}
          <Box x={118 + i * 108} y={270} w={64} h={8} f={N} o={0.7} />
          <Box x={118 + i * 108} y={284} w={42} h={7} />
          <Box x={118 + i * 108} y={299} w={80} h={16} r={8} f={G} />
        </g>
      ))}
    </Browser>
  ),
  health: (
    <g>
      <Browser>
        <Box x={112} y={102} w={250} h={116} r={12} f={N} />
        <Line d="M126 164h54l12-30 20 58 18-44 10 16h108" c={L} w={5} />
        {[0, 1].map((i) => (
          <g key={i}>
            <Box x={112} y={232 + i * 48} w={250} h={40} r={10} f={S} />
            <Avatar x={136} y={252 + i * 48} r={13} f={[G, B][i]} />
            <Box x={160} y={243 + i * 48} w={96} h={8} f={N} o={0.7} />
            <Box x={160} y={256 + i * 48} w={64} h={7} />
            <Box x={290} y={242 + i * 48} w={58} h={20} r={10} f={[G, D][i]} />
          </g>
        ))}
        <Box x={382} y={102} w={146} h={218} r={12} f="#d9f3e6" />
        <Dot x={455} y={164} r={40} f="#fff" />
        <Box x={447} y={140} w={16} h={48} r={4} f={G} />
        <Box x={431} y={156} w={48} h={16} r={4} f={G} />
        {Array.from({ length: 12 }, (_, i) => <Box key={i} x={398 + (i % 4) * 30} y={224 + Math.floor(i / 4) * 30} w={22} h={22} r={6} f={i === 6 ? G : '#fff'} />)}
      </Browser>
    </g>
  ),
  property: (
    <Browser>
      <Box x={92} y={84} w={230} h={254} r={0} f="#d9f3e6" />
      <Line d="M92 180h230M170 84v254M92 280q120-60 230-10M256 84v110" c="#fff" w={11} />
      {[[140, 140, G], [226, 220, D], [286, 130, Y]].map(([x, y, c]) => (
        <g key={x as number}>
          <path d={`M${x} ${(y as number) + 28}c-26-28-22-48 0-48s26 20 0 48z`} fill={c as string} />
          <Dot x={x as number} y={y as number} r={7} f="#fff" />
        </g>
      ))}
      {[0, 1].map((i) => (
        <g key={i}>
          <Box x={340} y={100 + i * 116} w={190} h={106} r={12} f={S} />
          <Box x={350} y={110 + i * 116} w={78} h={86} r={8} f={['#bfe3f7', '#fdebc8'][i]} />
          <path d={`M358 ${154 + i * 116}l31-26 31 26v34h-62z`} fill={[D, G][i]} />
          <Box x={381} y={166 + i * 116} w={16} h={22} r={2} f="#fff" />
          <Box x={440} y={120 + i * 116} w={76} h={10} f={N} o={0.7} />
          <Box x={440} y={138 + i * 116} w={56} h={8} />
          <Box x={440} y={170 + i * 116} w={62} h={20} r={10} f={G} />
        </g>
      ))}
    </Browser>
  ),
  course: (
    <Browser>
      <Box x={108} y={100} w={266} h={150} r={12} f={N} />
      <path d="M241 128l70 28-70 28-70-28z" fill={L} />
      <path d="M200 172v28q41 24 82 0v-28l-41 16z" fill={G} />
      <Line d="M311 156v36" c={Y} />
      <Box x={122} y={232} w={238} h={6} r={3} f="#fff" o={0.3} />
      <Box x={122} y={232} w={120} h={6} r={3} f={L} />
      <Box x={108} y={266} w={170} h={12} f={N} o={0.75} />
      <Box x={108} y={288} w={266} h={9} />
      <Box x={108} y={305} w={210} h={9} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={392} y={100 + i * 56} w={138} h={46} r={10} f={S} />
          {i < 2 ? <Tick x={413} y={123 + i * 56} /> : <Dot x={413} y={123 + i * 56} r={11} f={M} />}
          <Box x={434} y={114 + i * 56} w={78} h={8} f={N} o={0.6} />
          <Box x={434} y={128 + i * 56} w={52} h={7} />
        </g>
      ))}
    </Browser>
  ),
  travel: (
    <g>
      <Line d="M120 300Q250 60 520 110" c="#fff" w={6} dash="3 14" />
      <Dot x={120} y={300} r={14} f={G} />
      <path d="M520 78l-40 22 12 10-8 22 12-6 12-10 4 18 14-36z" fill={N} />
      <Box x={190} y={166} w={310} h={160} r={18} f="#fff" />
      <path d="M190 184a18 18 0 0 1 18-18h274a18 18 0 0 1 18 18v22H190z" fill={D} />
      <Box x={208} y={180} w={92} h={11} f="#fff" />
      <Line d="M410 206v120" c={M} w={3} dash="5 8" />
      <Box x={210} y={226} w={54} h={18} f={N} />
      <Box x={332} y={226} w={54} h={18} f={N} />
      <Line d="M276 235h42M308 226l10 9-10 9" c={B} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={210 + i * 62} y={266} w={40} h={7} />
          <Box x={210 + i * 62} y={280} w={50} h={10} f={N} o={0.6} />
        </g>
      ))}
      <Box x={426} y={226} w={58} h={58} r={8} f={S} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={434 + i * 9} y={234} w={i % 2 ? 3 : 5} h={42} r={1} f={N} />)}
      <Box x={426} y={296} w={58} h={14} r={7} f={G} />
    </g>
  ),
  route: (
    <Browser>
      <Box x={92} y={84} w={456} h={254} r={0} f="#e4f3ea" />
      <Line d="M92 150h456M92 260h456M200 84v254M360 84v254M470 84v254" c="#fff" w={14} />
      <Line d="M140 300h60v-40h160V150h110" c={D} w={8} />
      <Dot x={140} y={300} r={13} f={G} />
      <Dot x={140} y={300} r={5} f="#fff" />
      <path d="M470 152c-30-32-26-56 0-56s30 24 0 56z" fill={Y} />
      <Dot x={470} y={118} r={8} f="#fff" />
      <Box x={246} y={236} w={62} h={38} r={7} f={G} />
      <path d="M308 246h20l12 14v14h-32z" fill={N} />
      <Dot x={264} y={276} r={9} f={N} />
      <Dot x={324} y={276} r={9} f={N} />
      <Dot x={264} y={276} r={4} f="#fff" />
      <Dot x={324} y={276} r={4} f="#fff" />
      <Box x={390} y={210} w={140} h={112} r={12} f="#fff" />
      <Avatar x={414} y={238} r={14} f={B} />
      <Box x={436} y={228} w={70} h={9} f={N} o={0.7} />
      <Box x={436} y={243} w={48} h={7} />
      <Box x={404} y={266} w={112} h={8} />
      <Box x={404} y={288} w={112} h={22} r={11} f={G} />
    </Browser>
  ),
  finance: (
    <g>
      <Browser>
        <Box x={112} y={102} w={90} h={12} f={N} o={0.7} />
        <Line d="M112 290h416M112 240h416M112 190h416" c={M} w={2} />
        <path d="M112 270l60-34 56 18 66-62 60 26 70-62 104-26v172H112z" fill={L} opacity={0.5} />
        <Line d="M112 270l60-34 56 18 66-62 60 26 70-62 104-26" w={6} />
        <Dot x={424} y={156} r={8} f={N} />
      </Browser>
      <Box x={330} y={236} w={206} h={124} r={16} f={N} />
      <Box x={350} y={258} w={36} h={26} r={6} f={Y} />
      <Box x={350} y={302} w={120} h={10} f="#fff" o={0.7} />
      <Box x={350} y={324} w={70} h={9} f="#fff" o={0.35} />
      <Dot x={492} y={328} r={14} f={L} />
      <circle cx={510} cy={328} r={14} fill={B} opacity={0.85} />
    </g>
  ),
  food: (
    <g>
      <Phone x={120} y={50}>
        <Box x={138} y={84} w={114} h={24} r={12} f={S} />
        <Box x={138} y={118} w={114} h={66} r={12} f={G} />
        <Dot x={226} y={151} r={24} f="#fff" />
        <Dot x={226} y={151} r={15} f={Y} />
        <Box x={148} y={136} w={44} h={9} f="#fff" />
        <Box x={148} y={152} w={30} h={8} f="#fff" o={0.6} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Dot x={156} y={212 + i * 40} r={15} f={['#fdebc8', '#c9f0dc', '#cdeaf8'][i]} />
            <Dot x={156} y={212 + i * 40} r={8} f={[Y, G, B][i]} />
            <Box x={180} y={204 + i * 40} w={54} h={8} f={N} o={0.7} />
            <Box x={180} y={217 + i * 40} w={36} h={7} />
          </g>
        ))}
      </Phone>
      <Box x={316} y={100} w={210} h={216} r={18} f="#fff" />
      <Dot x={421} y={180} r={62} f={S} />
      <Dot x={421} y={180} r={46} f="#fff" />
      <path d="M421 180m-34 0a34 34 0 0 1 68 0z" fill={G} />
      <path d="M421 180m-34 0a34 34 0 0 0 68 0z" fill={Y} />
      <Line d="M338 146v68M346 146v18M330 146v18M504 146q-12 20 0 34v34" c={N} w={5} />
      <Box x={346} y={264} w={150} h={32} r={16} f={G} />
    </g>
  ),
  booking: (
    <Browser>
      <Box x={112} y={102} w={196} h={218} r={12} f={S} />
      <Box x={126} y={114} w={80} h={11} f={N} />
      {Array.from({ length: 25 }, (_, i) => <Box key={i} x={126 + (i % 5) * 34} y={138 + Math.floor(i / 5) * 35} w={27} h={27} r={8} f={i === 12 ? G : i % 6 === 1 ? '#c9f0dc' : '#fff'} />)}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={326} y={102 + i * 62} w={202} h={52} r={12} f={i === 1 ? '#d9f3e6' : S} />
          <Avatar x={352} y={128 + i * 62} r={16} f={[B, G, D][i]} />
          <Box x={378} y={117 + i * 62} w={84} h={9} f={N} o={0.7} />
          <Box x={378} y={132 + i * 62} w={56} h={7} />
          {i === 1 && <Tick x={506} y={190} />}
        </g>
      ))}
      <Box x={326} y={290} w={202} h={32} r={16} f={G} />
    </Browser>
  ),
  media: (
    <g>
      <Browser>
        <Box x={92} y={84} w={456} h={254} r={0} f={N} />
        <Box x={108} y={98} w={424} h={138} r={12} f="#23406d" />
        <path d="M108 224l110-86 80 62 70-46 164 82H120a12 12 0 0 1-12-12z" fill={D} opacity={0.7} />
        <Dot x={320} y={166} r={32} f="#fff" />
        <path d="M310 148l30 18-30 18z" fill={G} />
        {[G, B, Y, L].map((c, i) => (
          <g key={c}>
            <Box x={108 + i * 108} y={250} w={100} h={62} r={9} f={c} />
            <path d={`M${152 + i * 108} 270l18 11-18 11z`} fill="#fff" />
            <Box x={108 + i * 108} y={320} w={64} h={7} f="#fff" o={0.4} />
          </g>
        ))}
      </Browser>
    </g>
  ),
  fitness: (
    <g>
      <Phone x={246} y={50}>
        <circle cx={321} cy={140} r={44} fill="none" stroke={M} strokeWidth={12} />
        <path d="M321 96a44 44 0 1 1-42 57" fill="none" stroke={G} strokeWidth={12} strokeLinecap="round" />
        <circle cx={321} cy={140} r={24} fill="none" stroke={B} strokeWidth={9} strokeDasharray="100 60" strokeLinecap="round" />
        {bars(270, 270, [30, 48, 38, 60, 44], 14, 9)}
        <Box x={266} y={288} w={110} h={34} r={17} f={G} />
      </Phone>
      <g>
        <Box x={96} y={176} w={120} h={14} r={5} f={N} />
        <Box x={92} y={146} w={20} h={74} r={7} f={G} />
        <Box x={114} y={156} w={14} h={54} r={5} f={D} />
        <Box x={200} y={146} w={20} h={74} r={7} f={G} />
        <Box x={184} y={156} w={14} h={54} r={5} f={D} />
      </g>
      <Box x={426} y={104} w={124} h={82} r={14} f="#fff" />
      <Line d="M440 148h22l8-20 14 38 12-28 6 10h32" c={B} />
      <Box x={426} y={204} w={124} h={82} r={14} f="#fff" />
      <Tick x={450} y={230} />
      <Box x={470} y={226} w={60} h={8} f={N} o={0.7} />
      <Tick x={450} y={260} />
      <Box x={470} y={256} w={46} h={8} f={N} o={0.7} />
    </g>
  ),
  match: (
    <g>
      {[[120, B], [360, G]].map(([x, c]) => (
        <g key={x as number}>
          <Box x={x as number} y={80} w={160} h={240} r={20} f="#fff" />
          <Box x={(x as number) + 14} y={94} w={132} h={122} r={14} f={S} />
          <Avatar x={(x as number) + 80} y={156} r={44} f={c as string} />
          <Box x={(x as number) + 26} y={232} w={90} h={11} f={N} o={0.75} />
          <Box x={(x as number) + 26} y={253} w={108} h={8} />
          <Box x={(x as number) + 26} y={280} w={48} h={20} r={10} f="#c9f0dc" />
          <Box x={(x as number) + 82} y={280} w={48} h={20} r={10} f="#cdeaf8" />
        </g>
      ))}
      <Dot x={320} y={200} r={38} f={N} />
      <path d="M320 220c-30-18-26-40-12-40 7 0 11 5 12 9 1-4 5-9 12-9 14 0 18 22-12 40z" fill={L} />
    </g>
  ),
  factory: (
    <Browser>
      <Box x={92} y={84} w={456} h={120} r={0} f="#d5ecf8" />
      <path d="M112 204v-64l50 28v-28l50 28v-28l50 28v36z" fill={D} />
      <Box x={272} y={112} w={24} h={92} r={3} f={N} />
      <Box x={306} y={130} w={24} h={74} r={3} f={N} />
      <Box x={126} y={180} w={18} h={14} r={3} f="#fff" />
      <Box x={176} y={180} w={18} h={14} r={3} f="#fff" />
      <Box x={226} y={180} w={18} h={14} r={3} f="#fff" />
      {[0, 1, 2].map((i) => <Box key={i} x={384 + i * 48} y={160} w={38} h={38} r={5} f={[Y, G, Y][i]} />)}
      <Box x={408} y={118} w={38} h={38} r={5} f={G} />
      <Box x={92} y={200} w={456} h={8} r={0} f={N} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={112} y={222 + i * 36} w={416} h={28} r={8} f={S} />
          <Box x={126} y={231 + i * 36} w={70} h={9} f={N} o={0.7} />
          <Box x={230} y={232 + i * 36} w={90} h={8} />
          <Box x={350} y={232 + i * 36} w={50} h={8} />
          <Box x={448} y={227 + i * 36} w={66} h={18} r={9} f={[G, B, Y][i]} />
        </g>
      ))}
    </Browser>
  ),
  iot: (
    <g>
      <Line d="M170 130h90v50M470 130h-90v50M170 280h90v-50M470 280h-90v-50" c={D} w={5} />
      <Box x={236} y={134} w={168} h={132} r={20} f={N} />
      <path d="M276 224a46 46 0 0 1 88 0" fill="none" stroke="#fff" strokeOpacity={0.25} strokeWidth={13} strokeLinecap="round" />
      <path d="M276 224a46 46 0 0 1 66-34" fill="none" stroke={L} strokeWidth={13} strokeLinecap="round" />
      <Line d="M320 224l18-24" c={Y} w={5} />
      <Dot x={320} y={224} r={7} f={Y} />
      {[[106, 92, G], [460, 92, B], [106, 242, D], [460, 242, Y]].map(([x, y, c], i) => (
        <g key={i}>
          <Box x={x as number} y={y as number} w={76} h={76} r={16} f="#fff" />
          <Dot x={(x as number) + 38} y={(y as number) + 48} r={8} f={c as string} />
          <Line d={`M${(x as number) + 24} ${(y as number) + 36}q14-13 28 0M${(x as number) + 15} ${(y as number) + 26}q23-20 46 0`} c={c as string} w={4.500} />
        </g>
      ))}
    </g>
  ),
  store: (
    <g>
      <Box x={150} y={150} w={250} h={186} r={8} f="#fff" />
      <Box x={138} y={92} w={274} h={26} r={8} f={N} />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${142 + i * 45} 114h45v36a22.500 18 0 0 1-45 0z`} fill={i % 2 ? '#fff' : G} />)}
      <Box x={170} y={190} w={110} h={92} r={8} f="#bfe3f7" />
      <Line d="M184 262l40-50M206 268l26-34" c="#fff" w={6} />
      <Box x={306} y={190} w={70} h={146} r={8} f={D} />
      <Dot x={362} y={266} r={5} f={Y} />
      <Box x={120} y={332} w={320} h={12} r={4} f={N} />
      <Phone x={424} y={64}>
        <Box x={440} y={98} w={116} h={62} r={10} f="#c9f0dc" />
        <path d="M498 150c-22-24-19-42 0-42s22 18 0 42z" fill={G} />
        <Dot x={498} y={126} r={6} f="#fff" />
        <Box x={440} y={174} w={84} h={10} f={N} o={0.75} />
        <Box x={440} y={192} w={116} h={8} />
        <Box x={440} y={208} w={96} h={8} />
        <Box x={440} y={240} w={116} h={32} r={16} f={G} />
        <Box x={440} y={282} w={116} h={32} r={16} f={B} />
      </Phone>
    </g>
  ),
  saas: (
    <Browser>
      <Box x={92} y={84} w={84} h={254} r={0} f={N} />
      <Box x={106} y={100} w={26} h={26} r={8} f={G} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={106} y={146 + i * 26} w={i ? 44 : 56} h={10} f="#fff" o={i ? 0.3 : 0.85} />)}
      {[G, B, Y].map((c, i) => (
        <g key={c}>
          <Box x={192 + i * 114} y={102} w={104} h={62} r={10} f={S} />
          <Box x={204 + i * 114} y={114} w={22} h={22} r={7} f={c} />
          <Box x={204 + i * 114} y={146} w={64} h={8} />
        </g>
      ))}
      <Box x={192} y={178} w={218} h={144} r={10} f={S} />
      {bars(208, 308, [46, 72, 58, 92, 78, 106], 20, 13)}
      <Box x={420} y={178} w={104} h={144} r={10} f={S} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Avatar x={440} y={200 + i * 33} r={11} f={[G, B, D, Y][i]} />
          <Box x={458} y={196 + i * 33} w={52} h={8} />
        </g>
      ))}
    </Browser>
  ),
  article: (
    <g>
      <Box x={176} y={56} w={260} h={300} r={16} f="#fff" />
      <Box x={200} y={82} w={170} h={16} f={N} />
      <Box x={200} y={108} w={110} h={9} f={G} />
      <Box x={200} y={134} w={212} h={92} r={10} f="#cdeaf8" />
      <path d="M200 216l58-50 44 34 34-24 76 50H210a10 10 0 0 1-10-10z" fill={D} />
      <Dot x={384} y={158} r={10} f={Y} />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} x={200} y={244 + i * 19} w={i === 4 ? 120 : 212} h={9} />)}
      <path d="M470 118l30 30-104 104-40 10 10-40z" fill={G} />
      <path d="M470 118l14-14a10 10 0 0 1 14 0l16 16a10 10 0 0 1 0 14l-14 14z" fill={N} />
      <path d="M366 222l30 30-40 10z" fill={Y} />
    </g>
  ),
} satisfies Record<string, ReactNode>;

export type Scene = keyof typeof SCENES;

const SCENE_NAMES = Object.keys(SCENES);

/**
 * One illustration at the shared 16:10 ratio. `label` describes the drawing
 * for screen readers and search; leave it out where the drawing only repeats
 * the text beside it.
 */
export default function Art({ scene, label, className = '' }: { scene: Scene; label?: string; className?: string }) {
  const tone = SCENE_NAMES.indexOf(scene) % TONES.length;
  const [from, to] = TONES[tone];
  return (
    <svg
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      className={`block w-full h-full ${className}`}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    >
      <defs>
        <linearGradient id={`art-tone-${tone}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#art-tone-${tone})`} />
      <circle cx="560" cy="60" r="120" fill="#fff" opacity="0.28" />
      <circle cx="70" cy="360" r="110" fill="#fff" opacity="0.28" />
      {SCENES[scene]}
    </svg>
  );
}
