// Peças da PARTE 6 (Q8 faltar no culto): igreja por dentro, cadeira vazia com "RESERVADO", bancos, fiéis, quarto da gripe, calendário.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Ps } from "./comum";
import { c01, L, lerp, Pt, resp } from "./elenco6_base";

// ================================================================== cadeira vazia
/** Cadeira de madeira (origem = chão, centro; ~190 × 330 com s = 1). `sinal` = placa RESERVADO pendurada; `poeira` 0..1 = poeira + teia. */
export const Cadeira8: React.FC<{ s?: number; a?: number; sinal?: boolean; poeira?: number; balanca?: number }> = ({ s = 1, a = 0, sinal = true, poeira = 0, balanca = 0 }) => {
  const sw = balanca + Math.sin(a * 1.8) * 1.2;
  return (
    <g transform={`scale(${s})`} filter="url(#t2)">
      {/* pernas de trás e da frente */}
      <path d="M-72 -128 L-78 0 M72 -128 L78 0" stroke={L} strokeWidth={16} strokeLinecap="round" />
      <path d="M-72 -128 L-78 0 M72 -128 L78 0" stroke="#7a4a2b" strokeWidth={8} strokeLinecap="round" />
      <path d="M-88 -136 L-98 0 M88 -136 L98 0" stroke={L} strokeWidth={18} strokeLinecap="round" />
      <path d="M-88 -136 L-98 0 M88 -136 L98 0" stroke="#8b5a35" strokeWidth={10} strokeLinecap="round" />
      <path d="M-92 -52 L92 -52" stroke={L} strokeWidth={9} strokeLinecap="round" />
      {/* encosto */}
      <path d="M-84 -140 L-84 -322 M84 -140 L84 -322" stroke={L} strokeWidth={18} strokeLinecap="round" />
      <path d="M-84 -140 L-84 -322 M84 -140 L84 -322" stroke="#8b5a35" strokeWidth={10} strokeLinecap="round" />
      {[-48, -16, 16, 48].map((x) => <rect key={x} x={x - 7} y={-300} width={14} height={150} rx={4} fill="#a86b3c" stroke={L} strokeWidth={4} />)}
      <rect x={-98} y={-340} width={196} height={34} rx={10} fill="#a86b3c" stroke={L} strokeWidth={5} />
      <rect x={-92} y={-228} width={184} height={20} rx={7} fill="#8b5a35" stroke={L} strokeWidth={4} />
      {/* assento */}
      <path d="M-108 -150 L108 -150 L116 -120 L-116 -120 Z" fill="#c08350" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-100 -142 L100 -142" stroke="#e0b07c" strokeWidth={4} strokeLinecap="round" />
      {poeira > 0.02 && (
        <g>
          <path d="M-104 -146 Q0 -166 104 -146 L110 -128 Q0 -112 -110 -128 Z" fill="#a59a90" opacity={0.7 * c01(poeira)} />
          {/* teia nos cantos do encosto */}
          <g stroke="#7d746a" strokeWidth={2.6} fill="none" opacity={c01(poeira * 1.4)} strokeLinecap="round">
            <path d="M-84 -322 L-84 -240 M-84 -322 L-6 -322 M-84 -322 L-34 -270 M-84 -322 L-60 -246 M-84 -322 L-16 -300" />
            <path d="M-84 -296 Q-64 -288 -60 -322 M-84 -270 Q-48 -262 -34 -322 M-84 -246 Q-36 -240 -8 -322" />
            <path d="M84 -322 L84 -250 M84 -322 L26 -322 M84 -322 L48 -278" />
            <path d="M84 -298 Q66 -292 62 -322 M84 -274 Q50 -268 36 -322" />
          </g>
          {poeira > 0.6 && (
            <g opacity={c01((poeira - 0.6) * 4)}>
              <path d={`M-40 -322 L-40 ${-290 + Math.sin(a * 2) * 6}`} stroke={L} strokeWidth={2.2} />
              <circle cx={-40} cy={-286 + Math.sin(a * 2) * 6} r={6} fill={L} />
            </g>
          )}
        </g>
      )}
      {/* placa RESERVADO */}
      {sinal && (
        <g transform={`rotate(${sw} 0 -322)`}>
          <path d="M-42 -322 L-60 -246 M42 -322 L60 -246" stroke={L} strokeWidth={3} />
          <path d="M-84 -250 L84 -256 L88 -190 L-80 -184 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-74 -242 L76 -247 L79 -198 L-71 -193 Z" fill="none" stroke="#b4452f" strokeWidth={3} />
          <text x={2} y={-206} fontFamily={FONTE.titulo} fontSize={32} fill="#b4452f" textAnchor="middle" letterSpacing={1}>RESERVADO</text>
        </g>
      )}
    </g>
  );
};

// ================================================================== igreja por dentro
const Vitral: React.FC<{ x: number; y: number; w: number; h: number; cor?: number }> = ({ x, y, w, h, cor = 0 }) => {
  const P = [["#8fb3c9", "#d98f87", "#e6c36b"], ["#e6c36b", "#8fb3c9", "#8bb589"], ["#d98f87", "#b7a4cf", "#8fb3c9"]][cor % 3];
  const r = w / 2, ya = y + r, cols = 2, rows = 5, ch = (h - r) / rows, cw = w / cols;
  return (
    <g>
      <path d={`M${x - r} ${y + h} L${x - r} ${ya} A${r} ${r} 0 0 1 ${x + r} ${ya} L${x + r} ${y + h} Z`} fill="#cfe4ef" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = i % cols, ry = Math.floor(i / cols);
        return <rect key={i} x={x - r + cx * cw + 3} y={ya + ry * ch + 3} width={cw - 6} height={ch - 6} fill={P[(cx + ry) % 3]} stroke={L} strokeWidth={2.4} opacity={0.88} />;
      })}
      <path d={`M${x - r + 4} ${ya} A${r - 4} ${r - 4} 0 0 1 ${x + r - 4} ${ya} Z`} fill={P[(rows + 1) % 3]} stroke={L} strokeWidth={3} opacity={0.88} />
      <path d={`M${x} ${y + 4} L${x} ${ya} M${x - r * 0.7} ${ya - r * 0.7} L${x} ${ya} L${x + r * 0.7} ${ya - r * 0.7}`} stroke={L} strokeWidth={3} fill="none" />
    </g>
  );
};
/** parede, chão de tábua, vitrais, cruz e feixes de luz (1920×1080). `luz` 0..1 = quanto de luz entra pelas janelas. */
export const IgrejaCasca: React.FC<{ a: number; luz?: number; foco?: Pt }> = ({ a, luz = 1, foco }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={900} fill="#ecd9b2" />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={28} height={900} fill="#e0c79a" opacity={0.3} />)}
    <rect x={-200} y={560} width={2320} height={110} fill="#dcc08f" />
    <rect x={-200} y={556} width={2320} height={10} fill="#a8793f" stroke={L} strokeWidth={3} />
    <rect x={-200} y={668} width={2320} height={20} fill="#8b5a35" stroke={L} strokeWidth={4} />
    <rect x={-200} y={688} width={2320} height={620} fill="#b98a5e" />
    {[-7, -5, -3, -1, 1, 3, 5, 7].map((i) => <path key={i} d={`M${960 + i * 70} 688 L${960 + i * 300} 1300`} stroke={L} strokeWidth={2.6} opacity={0.2} />)}
    <path d="M-200 790 L2120 790 M-200 920 L2120 920 M-200 1090 L2120 1090" stroke={L} strokeWidth={2.6} opacity={0.18} />
    <g filter="url(#t2)">
      <Vitral x={420} y={120} w={210} h={400} cor={0} />
      <Vitral x={1500} y={120} w={210} h={400} cor={1} />
      <Vitral x={120} y={170} w={150} h={340} cor={2} />
      <Vitral x={1800} y={170} w={150} h={340} cor={2} />
      {/* cruz de madeira */}
      <g transform="translate(960 330)">
        <circle r={150} fill="#fff3c4" opacity={0.35 * luz} />
        <rect x={-15} y={-140} width={30} height={250} rx={5} fill="#8b5a35" stroke={L} strokeWidth={5} />
        <rect x={-70} y={-86} width={140} height={30} rx={5} fill="#8b5a35" stroke={L} strokeWidth={5} />
      </g>
    </g>
    {/* feixes de luz das janelas */}
    <g opacity={0.2 * luz} style={{ mixBlendMode: "screen" }}>
      {[[420, 105], [1500, 105]].map(([x, w], i) => (
        <path key={i} d={`M${x - w} 520 L${x + w} 520 L${x + w + 300 + Math.sin(a * 0.8 + i) * 16} 1060 L${x - w + 300 + Math.sin(a * 0.8 + i) * 16} 1060 Z`} fill="#fff1b8" />
      ))}
    </g>
    {foco && (
      <path d={`M${foco[0] - 40} 120 L${foco[0] + 40} 120 L${foco[0] + 170} ${foco[1]} L${foco[0] - 170} ${foco[1]} Z`} fill="#fff3c4" opacity={(0.22 + 0.05 * Math.sin(a * 3)) * luz} style={{ mixBlendMode: "screen" }} />
    )}
    {/* grãos de poeira no ar */}
    {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={260 + ((i * 331) % 1400) + Math.sin(a * 0.7 + i) * 18} cy={300 + ((i * 197) % 520) - ((a * 12 + i * 40) % 90)} r={3 + (i % 3)} fill="#fff7d8" opacity={0.55 * luz} />)}
  </g>
);

/** banco de igreja (origem = chão, centro). Esconde as pernas de quem está sentado/em pé atrás. */
export const Banco: React.FC<{ x: number; y: number; w: number; s?: number }> = ({ x, y, w, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">
    <rect x={-w / 2} y={-168} width={w} height={84} rx={9} fill="#8b5a35" stroke={L} strokeWidth={5} />
    <path d={`M${-w / 2 + 14} -146 L${w / 2 - 14} -146 M${-w / 2 + 14} -122 L${w / 2 - 14} -122`} stroke={L} strokeWidth={3} opacity={0.5} />
    <rect x={-w / 2 - 6} y={-86} width={w + 12} height={28} rx={8} fill="#a86b3c" stroke={L} strokeWidth={5} />
    <rect x={-w / 2 + 6} y={-58} width={w - 12} height={58} fill="#7a4a2b" stroke={L} strokeWidth={4} />
  </g>
);

// ================================================================== fiéis
const PRE_FIEL: Partial<Pessoa2Props>[] = [
  { tunica: "#8fb3c9", cabelo: "#3b2a20", cabeloTipo: "curto", pele: PELE.media },
  { mulher: true, tunica: "#d98f87", cabelo: "#5a3a28", cabeloTipo: "longo", pele: PELE.clara },
  { tunica: "#b7a4cf", cabelo: "#2c2018", cabeloTipo: "curto", pele: PELE.escura, barba: "curta" },
  { mulher: true, tunica: "#e6c36b", cabelo: "#8b8277", cabeloTipo: "cacheado", pele: PELE.morena },
  { tunica: "#8bb589", cabelo: "#6b4329", cabeloTipo: "curto", pele: PELE.clara, barba: "cheia" },
  { mulher: true, tunica: "#7fa6a0", cabelo: "#2c2018", cabeloTipo: "longo", pele: PELE.escura },
  { tunica: "#d9b27a", cabelo: "#a59a90", cabeloTipo: "curto", pele: PELE.media, barba: "curta" },
  { mulher: true, tunica: "#c98aa5", cabelo: "#6b4329", cabeloTipo: "cacheado", pele: PELE.clara },
];
export const presetFiel = (i: number) => PRE_FIEL[((i % PRE_FIEL.length) + PRE_FIEL.length) % PRE_FIEL.length];
/** um fiel cantando (boca abre e fecha, balança de leve; `lev` 0..1 levanta as mãos em louvor) */
export const Fiel: React.FC<{ a: number; i: number; x: number; y: number; s: number; lev?: number; extra?: Partial<Pessoa2Props & { rot: number }> }> = ({ a, i, x, y, s, lev = 0, extra }) => {
  const f = i * 1.37;
  const levE = lev * (0.5 + 0.5 * Math.sin(a * 5 + f));
  return (
    <Ps id={`fiel${i}`} a={a} k={i + 1} x={x} y={y} s={s} ss={[1, resp(a, 2.6 + (i % 3) * 0.3, 0.014)]} rot={1.6 * Math.sin(a * 2.2 + f)}
      {...presetFiel(i)} expr="fala" boca={0.5 + 0.5 * Math.sin(a * 6.5 + f)}
      maoE={[-66, lerp(-128, -290, levE)]} maoD={[66, lerp(-128, -290, lev * (0.5 + 0.5 * Math.sin(a * 5 + f + 2)))]} {...extra} />
  );
};

// ================================================================== quarto da gripe
/** quarto à noite, janela com chuva (1920×1080) */
export const QuartoFundo: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1000} fill="#cfc9dc" />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={30} height={1000} fill="#bdb6cf" opacity={0.35} />)}
    <rect x={-200} y={780} width={2320} height={22} fill="#a8793f" stroke={L} strokeWidth={4} />
    <rect x={-200} y={802} width={2320} height={500} fill="#b98a5e" />
    <path d="M-200 930 L2120 930 M-200 1070 L2120 1070" stroke={L} strokeWidth={2.6} opacity={0.2} />
    {/* janela com chuva */}
    <g filter="url(#t2)">
      <rect x={1330} y={150} width={330} height={400} fill="#8fa3b8" stroke={L} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => {
        const yy = 160 + ((a * 260 + i * 83) % 380), xx = 1346 + ((i * 53) % 300);
        return <path key={i} d={`M${xx} ${yy} l-6 26`} stroke="#e7f0f7" strokeWidth={3.4} strokeLinecap="round" />;
      })}
      <path d="M1495 150 L1495 550 M1330 350 L1660 350" stroke={L} strokeWidth={6} />
      <rect x={1312} y={550} width={366} height={22} rx={6} fill="#8b5a35" stroke={L} strokeWidth={5} />
      <path d="M1290 130 Q1330 360 1300 600 L1360 600 Q1350 360 1380 130 Z" fill="#d98f87" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d="M1700 130 Q1660 360 1690 600 L1630 600 Q1640 360 1610 130 Z" fill="#d98f87" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    </g>
    {/* criado-mudo com abajur e remédio */}
    <g filter="url(#t2)" transform="translate(1100 800)">
      <rect x={-80} y={-150} width={160} height={150} rx={8} fill="#8b5a35" stroke={L} strokeWidth={5} />
      <path d="M-70 -80 L70 -80" stroke={L} strokeWidth={3.4} /><circle cx={0} cy={-115} r={7} fill="#e6c36b" stroke={L} strokeWidth={3} />
      <path d="M0 -150 L0 -230" stroke={L} strokeWidth={6} />
      <path d="M-46 -226 L46 -226 L34 -296 L-34 -296 Z" fill="#f4d58d" stroke={L} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-240} r={150} fill="#fff3c4" opacity={0.18} />
      <rect x={-64} y={-182} width={30} height={32} rx={5} fill="#fffaf0" stroke={L} strokeWidth={3.4} /><rect x={-60} y={-196} width={22} height={14} rx={3} fill="#c2513a" stroke={L} strokeWidth={3} />
    </g>
  </g>
);
/** cama: parte de trás (cabeceira + travesseiros), para desenhar ANTES da ovelha */
export const CamaTras: React.FC = () => (
  <g filter="url(#t2)">
    <path d="M250 330 Q250 280 300 280 L1010 280 Q1060 280 1060 330 L1060 800 L250 800 Z" fill="#8b5a35" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M290 340 L1020 340 M290 400 L1020 400" stroke={L} strokeWidth={3.4} opacity={0.35} />
    <path d="M300 520 Q330 440 420 450 L620 450 Q650 520 620 590 L330 600 Z" fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
    <path d="M700 520 Q730 440 820 450 L1000 450 Q1020 520 1000 590 L730 600 Z" fill="#f6edd8" stroke={L} strokeWidth={5} strokeLinejoin="round" />
  </g>
);
/** cama: cobertor e a frente da cama, para desenhar DEPOIS da ovelha (cobre da barriga pra baixo) */
export const CamaFrente: React.FC<{ a: number }> = ({ a }) => (
  <g filter="url(#t2)">
    <path d={`M230 ${730 + Math.sin(a * 1.4) * 2} Q640 ${690 + Math.sin(a * 1.4) * 4} 1090 ${730 + Math.sin(a * 1.4) * 2} L1090 900 L230 900 Z`} fill="#8fb3c9" stroke={L} strokeWidth={6} strokeLinejoin="round" />
    <path d="M250 760 Q640 720 1070 760" fill="none" stroke="#fffaf0" strokeWidth={10} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${290 + i * 115} 800 l0 70`} stroke="#6f8ea6" strokeWidth={5} strokeDasharray="12 10" strokeLinecap="round" />)}
    <rect x={200} y={880} width={920} height={110} rx={12} fill="#8b5a35" stroke={L} strokeWidth={6} />
    <rect x={230} y={900} width={860} height={70} rx={8} fill="#a86b3c" stroke={L} strokeWidth={4} />
  </g>
);
/** termômetro (origem = ponta da boca; fica na diagonal) */
export const Termometro: React.FC<{ nivel?: number }> = ({ nivel = 1 }) => (
  <g transform="rotate(-24)" filter="url(#t2)">
    <rect x={0} y={-6} width={96} height={12} rx={6} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
    <rect x={4} y={-3} width={Math.max(2, 76 * nivel)} height={6} rx={3} fill="#c2513a" />
    <circle cx={98} cy={0} r={10} fill="#c2513a" stroke={L} strokeWidth={3.4} />
  </g>
);

// ================================================================== calendário
const MESES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT"];
const DIAS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31];
const INI = [3, 6, 6, 2, 4, 0, 2, 5, 1, 3]; // dia da semana do dia 1 (0 = domingo)
const CEL = 56;
/** uma folha de mês: grade 7×5, coluna dos domingos em destaque, X vermelhos nos domingos (`xs` = quantos já foram marcados) */
const Folha: React.FC<{ m: number; xs: number; a: number }> = ({ m, xs, a }) => {
  const dom: [number, number][] = [];
  for (let d = 1; d <= DIAS[m % 10]; d++) { const p = INI[m % 10] + d - 1; if (p % 7 === 0) dom.push([d, Math.floor(p / 7)]); }
  return (
    <g>
      <path d="M-206 -250 L206 -254 L210 276 L-210 280 Z" fill="#fffaf0" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-206 -250 L206 -254 L208 -168 L-208 -164 Z" fill="#b4452f" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <text x={0} y={-186} fontFamily={FONTE.titulo} fontSize={78} fill="#fffaf0" textAnchor="middle" letterSpacing={4}>{MESES[m % 10]}</text>
      <rect x={-196 + 0 * CEL} y={-150} width={CEL} height={CEL * 5 + 36} fill="#f4d58d" opacity={0.55} />
      {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => <text key={i} x={-168 + i * CEL} y={-122} fontFamily={FONTE.titulo} fontSize={30} fill={i ? L : "#b4452f"} textAnchor="middle">{d}</text>)}
      {Array.from({ length: DIAS[m % 10] }, (_, i) => {
        const p = INI[m % 10] + i;
        return <text key={i} x={-168 + (p % 7) * CEL} y={-82 + Math.floor(p / 7) * CEL} fontFamily={FONTE.titulo} fontSize={28} fill={p % 7 === 0 ? "#b4452f" : L} textAnchor="middle" opacity={0.85}>{i + 1}</text>;
      })}
      {dom.slice(0, Math.min(xs, dom.length)).map(([, row], i) => {
        const cx = -168, cy = -92 + row * CEL;
        return <path key={i} d={`M${cx - 22} ${cy - 22} L${cx + 22} ${cy + 22} M${cx + 22} ${cy - 22} L${cx - 22} ${cy + 22}`} stroke="#b4452f" strokeWidth={10} strokeLinecap="round" />;
      })}
    </g>
  );
};
/** calendário que vira as folhas rápido (uma a cada `dt` s a partir de `t0`); cada folha ganha os X nos domingos. Origem = centro da folha. */
export const Calendario: React.FC<{ a: number; t0: number; dt?: number; s?: number }> = ({ a, t0, dt = 0.5, s = 1 }) => {
  const k = Math.max(0, (a - t0) / dt);
  const idx = Math.floor(k), p = k - idx;
  const folhas = [idx + 2, idx + 1, idx];
  return (
    <g transform={`scale(${s})`} filter="url(#t2)">
      {/* argola */}
      <rect x={-60} y={-286} width={120} height={26} rx={8} fill="#6b4329" stroke={L} strokeWidth={5} />
      {folhas.map((m, j) => {
        const topo = j === 2;
        const voa = topo ? c01((p - 0.78) / 0.22) : 0;
        const xs = topo ? Math.min(5, Math.floor(p / 0.15)) : 0;
        return (
          <g key={m} transform={`translate(${j === 0 ? 10 : j === 1 ? 5 : 0} ${j === 0 ? -10 : j === 1 ? -5 : 0}) translate(${voa * 90} ${-voa * voa * 520}) rotate(${-voa * 32} 0 -250)`} opacity={1 - voa * 0.6}>
            <Folha m={m} xs={xs} a={a} />
          </g>
        );
      })}
    </g>
  );
};
