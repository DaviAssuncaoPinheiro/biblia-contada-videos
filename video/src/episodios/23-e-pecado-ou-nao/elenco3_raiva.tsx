// Elenco da parte 3 (Q3 raiva) do ep. 23 — Estilo Mascote v2.
// Zé furioso (vapor nas orelhas, rosto que vermelha), pátio do templo, mesa de cambista que vira + moedas, gaiola,
// pergaminho de Efésios, nuvenzinha mansa, quarto à noite com cama, monstrinho da raiva e relógio.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio } from "../../estilo/v2/base";
import { Ceu2, Nuvem2 } from "../../estilo/v2/cenario2";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { TemploFachada } from "../22-oferta-que-deus-recusa/elenco5";

const L = M.linha;
export const c01 = (x: number) => Math.max(0, Math.min(1, x));
export const mixHex = (c0: string, c1: string, k: number) => {
  const a = parseInt(c0.slice(1), 16), b = parseInt(c1.slice(1), 16), t = c01(k);
  const ch = (s: number) => Math.round(((a >> s) & 255) * (1 - t) + ((b >> s) & 255) * t);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("")}`;
};

// ------------------------------------------------------------------ personagens
/** Zé: o homem que fica com raiva (o rosto vermelha conforme `mixHex(PELE.media, "#e0654d", k)`) */
export const ZE3: Partial<Pessoa2Props> = { tunica: "#6f9a6a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "curta", pele: PELE.media };
export const peleRaiva = (k: number) => mixHex(PELE.media, "#e0654d", k);
export const CAMB3A: Partial<Pessoa2Props> = { tunica: "#c46a3a", manto: { tipo: "capa", cor: "#3f7f86", cor2: "#2f6870" }, cabeca: "turbante", cabecaCor: "#e8d9b9", barba: "cheia", barbaCor: "#3a2a22", pele: PELE.morena };
export const CAMB3B: Partial<Pessoa2Props> = { tunica: "#d9b84a", faixa: "#7a3d6a", cabeloTipo: "curto", cabelo: "#2a1d17", barba: "curta", pele: PELE.media };

// ------------------------------------------------------------------ vapor das orelhas (coords da pessoa; use em `frente`)
export const Vapor3: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k < 0.03) return null;
  return (
    <g>
      {[-1, 1].map((l) => [0, 1, 2, 3].map((i) => {
        const ph = (((a * 1.3 + i / 4 + (l > 0 ? 0.13 : 0)) % 1) + 1) % 1;
        const x = l * (62 + 26 * ph + 12 * Math.sin(ph * 7 + i * 2));
        const y = -292 - ph * (50 + 160 * k);
        const r = (9 + 28 * ph) * (0.5 + 0.5 * k);
        const op = Math.min(1, ph * 7) * (1 - ph * 0.9);
        return <circle key={`${l}${i}`} cx={x} cy={y} r={r} fill="#fffaf0" stroke={L} strokeWidth={3.4} opacity={op} />;
      }))}
    </g>
  );
};
/** veia saltada na testa (símbolo de raiva): pulsa */
export const VeiaRaiva: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k < 0.2) return null;
  const sc = (0.7 + 0.3 * k) * (1 + 0.12 * Math.sin(a * 11));
  return (
    <g transform={`translate(34 -342) scale(${sc})`} fill="#c8392b" stroke={L} strokeWidth={3} strokeLinejoin="round">
      {[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M3 -3 C3 -14 14 -19 21 -12 C14 -12 11 -8 11 -3 Z" />)}
    </g>
  );
};
/** nuvenzinha inofensiva (a fumaça mansa): bochechas e sorriso; origem = centro */
export const NuvemMansa3: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0) return null;
  const bob = Math.sin(a * 3) * 5;
  return (
    <g transform={`translate(0 ${bob}) scale(${k})`}>
      <g fill="#fffaf0" stroke={L} strokeWidth={4} strokeLinejoin="round">
        <circle cx={-30} cy={6} r={26} /><circle cx={30} cy={6} r={26} /><circle cx={0} cy={-14} r={34} /><circle cx={0} cy={10} r={30} />
      </g>
      <circle cx={-30} cy={6} r={24} fill="#fffaf0" /><circle cx={30} cy={6} r={24} fill="#fffaf0" /><circle cx={0} cy={-14} r={32} fill="#fffaf0" /><circle cx={0} cy={10} r={28} fill="#fffaf0" />
      <circle cx={-10} cy={-2} r={3.4} fill={L} /><circle cx={10} cy={-2} r={3.4} fill={L} />
      <Fio d="M-8 8 q8 8 16 0" sw={3} op={1} cor={L} />
      <ellipse cx={-20} cy={8} rx={6} ry={4} fill={M.rosa} opacity={0.7} /><ellipse cx={20} cy={8} rx={6} ry={4} fill={M.rosa} opacity={0.7} />
    </g>
  );
};

// ------------------------------------------------------------------ pátio do templo
export const PatioTemplo3: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <Ceu2 tipo="dia" id="c3t" />
    <g filter="url(#t2)">
      <Nuvem2 x={300 + a * 5} y={-60} s={1.2} />
      <Nuvem2 x={1500 - a * 4} y={30} s={0.9} espelha />
    </g>
    <TemploFachada />
  </g>
);

/** mesa de cambista (origem = centro do pé); moedas empilhadas em cima */
export const MesaCamb3: React.FC<{ moedas?: boolean }> = ({ moedas = true }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={4} cy={6} rx={160} ry={14} fill={L} opacity={0.16} />
    {[-112, 112].map((x) => (
      <g key={x}>
        <path d={`M${x} -4 L${x * 0.92} -122`} stroke={L} strokeWidth={22} />
        <path d={`M${x} -4 L${x * 0.92} -122`} stroke="#8a5631" strokeWidth={13} />
      </g>
    ))}
    <path d="M-150 -120 L150 -120 L136 -66 L118 -88 L92 -58 L66 -86 L40 -56 L14 -86 L-12 -56 L-38 -86 L-64 -56 L-90 -86 L-116 -58 L-138 -78 Z" fill="#c2513a" stroke={L} strokeWidth={4} />
    <path d="M-170 -154 L170 -154 L156 -118 L-156 -118 Z" fill="#b98448" stroke={L} strokeWidth={4.5} />
    <path d="M-150 -138 L150 -138" stroke={L} strokeWidth={2.4} opacity={0.3} />
    {moedas && [-100, -32, 44, 108].map((x, i) => (
      <g key={x}>
        {Array.from({ length: 3 + (i % 2) }, (_, k) => <ellipse key={k} cx={x} cy={-160 - k * 11} rx={26} ry={8.5} fill="#e3b150" stroke={L} strokeWidth={3.2} />)}
      </g>
    ))}
  </g>
);
/** mesa que VIRA em arco a partir de `t0` (dir +1 = voa para a direita, −1 = para a esquerda), com moedas em explosão */
export const MesaVira3: React.FC<{ a: number; t0: number; x: number; y: number; dir: 1 | -1; seed?: number }> = ({ a, t0, x, y, dir, seed = 1 }) => {
  const d = a - t0, D = 0.8;
  const p = c01(d / D);
  const pre = d < 0 ? c01((d + 0.18) / 0.18) : 0; // antecipação: inclina um pouco pra trás
  const px = x + dir * 330 * p;
  const py = y - 4 * 200 * p * (1 - p);
  const quica = d > D ? Math.exp(-(d - D) * 6) * Math.abs(Math.sin((d - D) * 14)) * 26 : 0;
  const rot = dir * (-8 * pre + 185 * p);
  return (
    <g>
      <g transform={`translate(${px} ${py - quica}) rotate(${rot})`}><MesaCamb3 moedas={d < 0} /></g>
      {d > 0 && <MoedasVoo3 d={d} x={x} y={y - 160} dir={dir} seed={seed} />}
    </g>
  );
};
const rnd = (i: number, s: number) => { const r = Math.sin((i + 1) * 12.9898 * s + s) * 43758.5453; return r - Math.floor(r); };
/** moedas em balística, quicam uma vez no chão e ficam */
export const MoedasVoo3: React.FC<{ d: number; x: number; y: number; dir: number; seed?: number; n?: number }> = ({ d, x, y, dir, seed = 1, n = 16 }) => {
  const G = 1900;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const vx = dir * (60 + rnd(i, seed) * 520) + (rnd(i + 20, seed) - 0.5) * 260, vy = -(420 + rnd(i + 40, seed) * 520);
        const gy = y + 170 + (i % 5) * 12, sx = x + (i - n / 2) * 14;
        const t1 = (-vy + Math.sqrt(vy * vy + 2 * G * (gy - y))) / G;
        const vy1 = -0.34 * (vy + G * t1), t2 = (2 * Math.abs(vy1)) / G;
        let px: number, py: number, voando = true;
        if (d < t1) { px = sx + vx * d; py = y + vy * d + 0.5 * G * d * d; }
        else if (d < t1 + t2) { const u = d - t1; px = sx + vx * d; py = gy + vy1 * u + 0.5 * G * u * u; }
        else { px = sx + vx * (t1 + t2) + vx * 0.08 * (1 - Math.exp(-(d - t1 - t2) * 5)); py = gy; voando = false; }
        const ry = voando ? 5 + 10 * Math.abs(Math.sin(d * 16 + i * 2)) : 5;
        return <ellipse key={i} cx={px} cy={py} rx={19} ry={ry} fill="#e3b150" stroke={L} strokeWidth={3.2} />;
      })}
    </g>
  );
};

/** gaiola de pombas (origem = centro da base; ~170 x 210); `aberta` 0..1 abre a portinha */
export const Gaiola3: React.FC<{ aberta: number }> = ({ aberta }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <rect x={-84} y={-22} width={168} height={24} rx={6} fill="#b98448" stroke={L} strokeWidth={4} />
    <path d="M-72 -22 L-72 -112 C-72 -200 72 -200 72 -112 L72 -22" fill="#fffaf0" fillOpacity={0.35} stroke={L} strokeWidth={4} />
    {[-44, -15, 15, 44].map((x) => <path key={x} d={`M${x} -22 L${x} ${-176 + Math.abs(x) * 0.5}`} stroke="#8a5631" strokeWidth={4} />)}
    <circle cx={0} cy={-204} r={9} fill="none" stroke={L} strokeWidth={4} />
    <g transform={`translate(72 -22) rotate(${-aberta * 72})`}>
      <path d="M0 0 L0 -96 L-4 -96 L-4 0 Z" fill="#8a5631" stroke={L} strokeWidth={3.4} />
    </g>
  </g>
);

// ------------------------------------------------------------------ pergaminho de Efésios (centro na origem)
export const PergEf3: React.FC<{ a: number; abre: number }> = ({ a, abre }) => {
  const h = 50 + 300 * c01(abre), w = 250;
  return (
    <g strokeLinejoin="round" transform={`translate(0 ${Math.sin(a * 2.2) * 5})`}>
      <ellipse cx={0} cy={0} rx={w * 0.9} ry={h * 0.8} fill="#fff3c4" opacity={0.55 * abre} filter="url(#bri2)" />
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill="#f6e7c0" stroke={L} strokeWidth={4.5} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={-w / 2 - 14} y={s * h / 2 - 14 + (s > 0 ? 0 : 0)} width={w + 28} height={28} rx={14} fill="#c08350" stroke={L} strokeWidth={4.5} />
        </g>
      ))}
      {abre > 0.5 && Array.from({ length: 7 }, (_, i) => {
        const y = -h / 2 + 46 + i * 38, ww = 160 - (i % 3) * 30;
        return i < 7 && y < h / 2 - 30 ? <Fio key={i} d={`M${-ww / 2} ${y} q${ww / 6} -8 ${ww / 3} 0 t${ww / 3} 0 t${ww / 3} 0`} sw={3.4} op={0.55} cor={L} /> : null;
      })}
      {abre > 0.7 && <path d={`M-96 ${-h / 2 + 118} L96 ${-h / 2 + 118}`} stroke="#c8392b" strokeWidth={8} strokeLinecap="round" opacity={0.45} />}
    </g>
  );
};

// ------------------------------------------------------------------ quarto à noite
export const QuartoFundo3: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1020} fill="#3b4270" />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={30} height={1020} fill="#333a66" opacity={0.5} />)}
    <rect x={-200} y={800} width={2320} height={20} fill="#2c3157" stroke={L} strokeWidth={4} />
    <rect x={-200} y={820} width={2320} height={500} fill="#4a3a52" />
    <path d="M-200 930 L2120 930 M-200 1030 L2120 1030" stroke={L} strokeWidth={2.6} opacity={0.2} />
    {/* janela com a lua */}
    <g filter="url(#t2)">
      <rect x={180} y={180} width={340} height={380} fill="#1b2445" stroke={L} strokeWidth={5} />
      <circle cx={380} cy={300} r={58} fill="#fdf3cf" stroke={L} strokeWidth={4} />
      <circle cx={402} cy={286} r={50} fill="#1b2445" />
      {[[240, 240, 6], [300, 460, 5], [470, 230, 7], [250, 380, 4], [470, 450, 5]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r * (0.7 + 0.3 * Math.abs(Math.sin(a * 2 + i)))} fill="#fdf3cf" />
      ))}
      <path d="M350 180 L350 560 M180 370 L520 370" stroke={L} strokeWidth={5} />
      <rect x={150} y={150} width={400} height={20} rx={8} fill="#8b5a35" stroke={L} strokeWidth={4} />
    </g>
    <ellipse cx={380} cy={420} rx={420} ry={360} fill="#fdf3cf" opacity={0.08} filter="url(#nev2)" />
  </g>
);
/** cama (sem cobertor): cabeceira, estrado, colchão e travesseiro; a pessoa deita em cima */
export const CamaFundo3: React.FC = () => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <path d="M640 560 C640 500 700 470 760 470 L800 470 L800 880 L640 880 Z" fill="#8b5a35" stroke={L} strokeWidth={5} />
    <path d="M660 620 L780 620 M660 700 L780 700" stroke={L} strokeWidth={3} opacity={0.3} />
    <path d="M1680 760 L1700 760 L1700 880 L1680 880 Z" fill="#8b5a35" stroke={L} strokeWidth={5} />
    <path d="M790 770 L1690 770 L1690 850 L790 850 Z" fill="#fffaf0" stroke={L} strokeWidth={5} />
    <path d="M800 850 L800 960 M1670 850 L1670 960" stroke={L} strokeWidth={14} strokeLinecap="round" />
    <path d="M800 850 L800 960 M1670 850 L1670 960" stroke="#8b5a35" strokeWidth={7} strokeLinecap="round" />
    <path d="M800 690 C800 650 880 640 940 650 C990 660 1000 700 980 770 L800 770 Z" fill="#e9e1f0" stroke={L} strokeWidth={5} />
  </g>
);
/** cobertor (por cima da pessoa deitada) */
export const CobertorFrente3: React.FC = () => (
  <g filter="url(#t2)" strokeLinejoin="round">
    <path d="M960 800 C950 720 980 668 1050 662 C1140 656 1260 676 1380 664 C1500 652 1640 676 1690 740 L1696 810 Z" fill="#c0674f" stroke={L} strokeWidth={5} />
    <path d="M1040 700 C1000 740 1000 780 1010 806 M1150 690 C1130 730 1130 780 1136 808 M1280 694 C1262 730 1262 780 1268 810" stroke={L} strokeWidth={3} opacity={0.3} fill="none" />
    <path d="M950 790 C1100 810 1500 812 1696 800" stroke="#e8a58f" strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);
/** monstrinho da raiva (fofo): base na origem, ~110 de altura; `k` = tamanho (1 = pequeno) */
export const Monstro3: React.FC<{ a: number; k?: number; ronca?: boolean }> = ({ a, k = 1, ronca = true }) => {
  const resp = 1 + 0.035 * Math.sin(a * 3.2);
  return (
    <g transform={`scale(${k * resp} ${k / resp})`} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={4} rx={62} ry={9} fill={L} opacity={0.15} />
      {[-1, 1].map((s) => <path key={s} d={`M${s * 32} -92 L${s * 46} -128 L${s * 14} -104 Z`} fill="#f0e2cc" stroke={L} strokeWidth={4} />)}
      <path d="M-56 0 C-70 -52 -42 -100 0 -100 C42 -100 70 -52 56 0 C30 8 -30 8 -56 0 Z" fill="#d8503f" stroke={L} strokeWidth={4.5} />
      <path d="M26 -92 C54 -80 64 -40 54 -4 C60 -48 52 -80 26 -92 Z" fill="#a83a2e" opacity={0.5} />
      <path d="M-58 -34 C-80 -28 -82 -8 -70 -2 M58 -34 C80 -28 82 -8 70 -2" fill="none" stroke={L} strokeWidth={9} />
      <path d="M-58 -34 C-80 -28 -82 -8 -70 -2 M58 -34 C80 -28 82 -8 70 -2" fill="none" stroke="#d8503f" strokeWidth={4} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 20} cy={-58} rx={13} ry={ronca ? 5 : 14} fill="#fffaf0" stroke={L} strokeWidth={3.4} />
          {!ronca && <circle cx={s * 20 - s * 2} cy={-56} r={5.5} fill={L} />}
          <path d={`M${s * 36} ${-80 + 0} L${s * 6} ${-72}`} stroke={L} strokeWidth={5} />
        </g>
      ))}
      <path d="M-18 -26 L-10 -34 L-2 -26 L6 -34 L14 -26 L22 -34" fill="none" stroke={L} strokeWidth={4} />
      <path d="M-10 -26 l4 8 l4 -8 M10 -26 l4 8 l4 -8" fill="#fffaf0" stroke={L} strokeWidth={2.4} />
    </g>
  );
};
/** "Z z z" subindo da cabeça de quem dorme */
export const ZZZ3: React.FC<{ a: number }> = ({ a }) => (
  <g fontFamily={FONTE.titulo} fill="#fdf3cf" stroke={L} strokeWidth={2.2}>
    {[0, 1, 2].map((i) => {
      const ph = (((a * 0.5 + i / 3) % 1) + 1) % 1;
      return <text key={i} x={ph * 50 + i * 18} y={-ph * 150} fontSize={34 + i * 12} opacity={Math.sin(ph * Math.PI)} textAnchor="middle">Z</text>;
    })}
  </g>
);
/** despertador digital (origem = base) */
export const Relogio3: React.FC<{ a: number; txt: string }> = ({ a, txt }) => {
  const [h, m] = txt.split(":");
  return (
    <g strokeLinejoin="round">
      <ellipse cx={0} cy={4} rx={86} ry={9} fill={L} opacity={0.16} />
      <path d="M-84 0 L-78 -92 C-76 -104 76 -104 78 -92 L84 0 Z" fill="#e8dcc6" stroke={L} strokeWidth={5} />
      <rect x={-62} y={-84} width={124} height={56} rx={8} fill="#2a1b15" />
      <text x={0} y={-42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#ff6b4a">{h}{Math.floor(a * 1.4) % 2 ? " " : ":"}{m}</text>
      <rect x={-16} y={-114} width={32} height={12} rx={5} fill="#c8392b" stroke={L} strokeWidth={3} />
    </g>
  );
};
/** criado-mudo (origem = base, centro) */
export const CriadoMudo3: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-110 -150 L110 -150 L110 0 L-110 0 Z" fill="#9c6a3e" stroke={L} strokeWidth={5} />
    <path d="M-110 -150 L120 -164 L120 -146 L-110 -134 Z" fill="#b98448" stroke={L} strokeWidth={4} />
    <path d="M-90 -100 L90 -100 L90 -30 L-90 -30 Z" fill="none" stroke={L} strokeWidth={3} opacity={0.4} />
    <circle cx={0} cy={-66} r={8} fill="#e3b150" stroke={L} strokeWidth={3} />
  </g>
);
