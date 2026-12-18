// Curto 08 — elenco do MÓDULO CRUZ (Lc 23:39-43): o ladrão arrependido, a cruz de madeira, a ampulheta, o cronômetro de bolso
// e o vislumbre do paraíso. BOM GOSTO: nada de sangue, feridas ou pregos — braços abertos, rostos serenos/cansados, luz dourada.
// ids SVG com prefixo "x8".
import React from "react";
import { Pessoa2, PELE } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { Arvore2, Flores2, Morro2, Tufos } from "../../estilo/v2/cenario2";
import { FONTE } from "./comum";

const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
type Pt = [number, number];

// ------------------------------------------------------------------ cruz de madeira
export const MADEIRA = "#8f5c38";
/** cruz: poste em x (de topo até base), trave em travY de trav0 a trav1. `pe` = bloquinho de apoio dos pés (y). */
export const Cruz: React.FC<{ x: number; topo: number; base: number; larg: number; travY: number; trav0: number; trav1: number; travA: number; pe?: number; cor?: string; sw?: number }> = ({
  x, topo, base, larg, travY, trav0, trav1, travA, pe, cor = MADEIRA, sw = 5,
}) => (
  <g strokeLinejoin="round">
    <rect x={x - larg / 2} y={topo} width={larg} height={base - topo} fill={cor} stroke={L} strokeWidth={sw} />
    <rect x={trav0} y={travY - travA / 2} width={trav1 - trav0} height={travA} fill={cor} stroke={L} strokeWidth={sw} />
    <path d={`M${f1(x - larg * 0.16)} ${f1(topo + larg * 0.6)} L${f1(x - larg * 0.12)} ${f1(base - larg)} M${f1(trav0 + travA * 0.7)} ${f1(travY - travA * 0.12)} L${f1(trav1 - travA)} ${f1(travY - travA * 0.08)}`}
      stroke={L} strokeWidth={sw * 0.5} opacity={0.38} fill="none" strokeLinecap="round" />
    {pe !== undefined && <rect x={x - larg * 0.8} y={pe} width={larg * 1.6} height={larg * 0.45} fill={cor} stroke={L} strokeWidth={sw * 0.8} />}
  </g>
);

// ------------------------------------------------------------------ o ladrão (barba curta, cabelo desgrenhado, túnica gasta)
export const LADRAO: Omit<Pessoa2Props, "id"> = {
  tunica: "#b49b7d", faixa: "#7a5a3e", pele: PELE.morena, cabeloTipo: "curto", cabelo: "#3a2618", barba: "curta", barbaCor: "#3a2618",
};
/** pés na origem (altura ≈ 372). `cansado` 0..1 = pálpebras pesadas; `vento` balança os fios do cabelo. */
export const Ladrao: React.FC<Pessoa2Props & { cansado?: number; vento?: number }> = ({ cansado = 0, vento = 0, ...p }) => {
  const incl = p.incl ?? 0, vira = p.vira ?? 0, dx = vira * 10, dxF = vira * 3;
  const exE = -20 * (1 - 0.15 * Math.max(0, -vira)), exD = 20 * (1 - 0.15 * Math.max(0, vira));
  const sxE = 1 - 0.25 * Math.max(0, -vira), sxD = 1 - 0.25 * Math.max(0, vira);
  const expr = p.expr ?? "calmo";
  const olhoAberto = !p.piscar && expr !== "olhos-fechados" && expr !== "sorri";
  const ry = expr === "espanto" || expr === "clama" ? 9.6 : 7.8;
  const v = vento;
  // fios desgrenhados (picos irregulares) por cima do cabelo curto
  const picos = `M-56 -306 C-64 -322 -66 -334 ${f1(-74 + v * 3)} -340 C-62 -340 -58 -344 ${f1(-60 + v * 4)} -360 C-46 -352 -40 -356 ${f1(-34 + v * 5)} -374
    C-24 -362 -16 -364 ${f1(-6 + v * 6)} -384 C2 -368 10 -368 ${f1(22 + v * 6)} -380 C26 -364 34 -362 ${f1(48 + v * 5)} -368 C46 -354 52 -348 ${f1(68 + v * 4)} -346
    C60 -336 60 -322 56 -306 C46 -326 26 -336 0 -336 C-26 -336 -46 -326 -56 -306 Z`;
  return (
    <g>
      <Pessoa2 {...LADRAO} {...p} />
      <g transform={`rotate(${f1(incl)} 0 -246)`}>
        <path d={picos} fill={LADRAO.cabelo} stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <Fio d={`M-30 -350 C-26 -342 -24 -336 -20 -332 M10 -360 C12 -350 12 -342 10 -336 M36 -350 C34 -342 32 -336 30 -332`} sw={2.4} op={0.5} cor="#f6dcbc" />
        {/* pálpebras pesadas (cansaço) */}
        {cansado > 0.01 && olhoAberto && (
          <g transform={`translate(${f1(dx)} 0)`}>
            {[[exE, sxE], [exD, sxD]].map(([x, sx], i) => {
              const rx = 7.6 * sx, h = ry * 2 * 0.62 * cansado;
              return (
                <g key={i}>
                  <path d={`M${f1(x - rx - 1)} -${f1(298 + ry + 2)} L${f1(x + rx + 1)} -${f1(298 + ry + 2)} L${f1(x + rx + 1)} ${f1(-298 - ry + h)} L${f1(x - rx - 1)} ${f1(-298 - ry + h)} Z`} fill={LADRAO.pele} />
                  <Fio d={`M${f1(x - rx - 2)} ${f1(-298 - ry + h)} q${f1(rx + 2)} 3 ${f1(2 * rx + 4)} 0`} sw={3.4} op={1} cor={L} />
                </g>
              );
            })}
          </g>
        )}
      </g>
      {/* rugas de cansaço */}
      <g transform={`rotate(${f1(incl)} 0 -246) translate(${f1(dxF)} 0)`} opacity={0.5 * c01(cansado * 1.5)}>
        <Fio d="M-46 -286 l-6 4 M46 -286 l6 4" sw={2.4} op={0.6} cor={L} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ ampulheta (centro na origem, altura ≈ 240)
/** `cima` 0..1 = areia que resta em cima; `caindo` 0..1 = fio de areia; `brilho` 0..1 = ampulheta dourada parada (paraíso). */
export const Ampulheta: React.FC<{ id: string; cima: number; caindo: number; brilho?: number; a: number }> = ({ id, cima, caindo, brilho = 0, a }) => {
  const VID = "M-62 -96 C-62 -40 -14 -22 -8 0 C-14 22 -62 40 -62 96 L62 96 C62 40 14 22 8 0 C14 -22 62 -40 62 -96 Z";
  const areia = brilho > 0.5 ? "#f6d27a" : "#e7b866";
  const yTop = -4 - 86 * c01(cima); // superfície da areia de cima (baixa conforme acaba)
  const hB = 86 * c01(1 - cima * 0.9); // altura do monte de baixo
  return (
    <g>
      {brilho > 0.01 && (
        <g opacity={brilho}>
          <circle r={190} fill="#fff1b8" opacity={0.35} filter="url(#nev2)" />
          {Array.from({ length: 10 }, (_, i) => {
            const g = (i / 10) * Math.PI * 2 + a * 0.6;
            return <path key={i} d={`M${f1(Math.cos(g) * 140)} ${f1(Math.sin(g) * 140)} L${f1(Math.cos(g) * 200)} ${f1(Math.sin(g) * 200)}`} stroke="#fff3c4" strokeWidth={9} strokeLinecap="round" opacity={0.8} />;
          })}
        </g>
      )}
      <defs><clipPath id={`${id}v`}><path d={VID} /></clipPath></defs>
      {/* vidro */}
      <path d={VID} fill="#eaf4f6" opacity={0.75} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <g clipPath={`url(#${id}v)`}>
        {/* areia de cima */}
        <path d={`M-70 ${f1(yTop)} Q0 ${f1(yTop + 8)} 70 ${f1(yTop)} L70 2 L-70 2 Z`} fill={areia} />
        {/* monte de baixo */}
        <path d={`M-70 96 L-70 ${f1(96 - hB * 0.55)} Q0 ${f1(96 - hB * 1.25)} 70 ${f1(96 - hB * 0.55)} L70 96 Z`} fill={areia} />
        {/* fio de areia caindo */}
        {caindo > 0.01 && (
          <g opacity={caindo}>
            <rect x={-2.5} y={-2} width={5} height={f1(96 - hB * 1.1)} fill={areia} />
            {[0, 1, 2, 3].map((i) => {
              const u = (a * 2.4 + i / 4) % 1;
              return <circle key={i} cx={f1(Math.sin(i * 2.1) * 1.5)} cy={f1(u * (96 - hB * 1.1))} r={3} fill="#c9963e" />;
            })}
          </g>
        )}
      </g>
      <Fio d="M-44 -82 C-44 -52 -26 -36 -18 -26" sw={4} op={0.7} cor="#ffffff" />
      {/* tampas e colunas de madeira */}
      {[-1, 1].map((l) => <rect key={l} x={-84} y={l < 0 ? -114 : 96} width={168} height={18} rx={6} fill={brilho > 0.5 ? "#e0a93e" : "#9a6a40"} stroke={L} strokeWidth={4} />)}
      {[-1, 1].map((l) => <rect key={l} x={l * 72 - 6} y={-98} width={12} height={196} rx={5} fill={brilho > 0.5 ? "#e0a93e" : "#9a6a40"} stroke={L} strokeWidth={3.4} />)}
    </g>
  );
};

// ------------------------------------------------------------------ cronômetro de bolso dourado (centro na origem, r ≈ 46)
/** `volta` 0..1 = posição do ponteiro (1 volta); `txt` = etiqueta ao lado ("2 s"). */
export const CronometroBolso: React.FC<{ volta: number; txt: string; kTxt?: number }> = ({ volta, txt, kTxt = 1 }) => {
  const g = volta * Math.PI * 2 - Math.PI / 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={6} cy={10} rx={50} ry={50} fill={L} opacity={0.18} />
      {/* argola e coroa */}
      <circle cx={0} cy={-66} r={13} fill="none" stroke={L} strokeWidth={9} />
      <circle cx={0} cy={-66} r={13} fill="none" stroke="#edbd4f" strokeWidth={4.5} />
      <rect x={-10} y={-58} width={20} height={14} rx={4} fill="#d9a43a" stroke={L} strokeWidth={3.6} />
      <circle r={50} fill="#edbd4f" stroke={L} strokeWidth={5} />
      <circle r={40} fill="#fffaf0" stroke="#c99538" strokeWidth={3} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i / 12) * Math.PI * 2;
        const r0 = i % 3 ? 33 : 29;
        return <path key={i} d={`M${f1(Math.cos(t) * r0)} ${f1(Math.sin(t) * r0)} L${f1(Math.cos(t) * 37)} ${f1(Math.sin(t) * 37)}`} stroke={L} strokeWidth={i % 3 ? 2 : 3.4} />;
      })}
      <path d={`M0 0 L${f1(Math.cos(g) * 30)} ${f1(Math.sin(g) * 30)}`} stroke="#c8372d" strokeWidth={4.5} />
      <circle r={5} fill={L} />
      <path d="M-30 -22 C-22 -32 -10 -38 2 -38" stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} />
      {kTxt > 0.01 && (
        <g transform={`translate(72 8) rotate(4) scale(${f1(kTxt)})`}>
          <path d="M-8 -30 L70 -34 L74 26 L-4 30 Z" fill="#fffaf0" stroke={L} strokeWidth={4.5} />
          <text x={33} y={13} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#3b2416">{txt}</text>
        </g>
      )}
    </g>
  );
};

// ------------------------------------------------------------------ o vislumbre do paraíso (desenhado num disco de raio r em volta de c)
/** jardim com luz: céu dourado, morros verdes, árvores, flores, um riacho e raios. `k` 0..1 abre o disco. */
export const Paraiso: React.FC<{ id: string; c: Pt; r: number; k: number; a: number }> = ({ id, c, r, k, a }) => {
  if (k <= 0.001) return null;
  const rr = r * k;
  const [cx, cy] = c;
  const borda = 1 + 0.015 * Math.sin(a * 3);
  return (
    <g>
      {/* clarão suave em volta */}
      <circle cx={cx} cy={cy} r={f1(rr * 1.45)} fill="#ffe7a0" opacity={0.55 * c01(k * 1.4)} filter="url(#nev2)" />
      <defs>
        <clipPath id={`${id}d`}><ellipse cx={cx} cy={cy} rx={f1(rr * borda)} ry={f1(rr * 1.08 * borda)} /></clipPath>
        <radialGradient id={`${id}g`} cx={0.5} cy={0.42} r={0.6}>
          <stop offset={0} stopColor="#fffbe6" />
          <stop offset={0.45} stopColor="#fde9a8" />
          <stop offset={1} stopColor="#f6cf72" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id}d)`}>
        <rect x={cx - r * 1.2} y={cy - r * 1.3} width={r * 2.4} height={r * 2.6} fill={`url(#${id}g)`} />
        {/* raios girando devagar a partir do alto */}
        <g opacity={0.5}>
          {Array.from({ length: 12 }, (_, i) => {
            const g = (i / 12) * Math.PI * 2 + a * 0.12, d = 0.07, R = r * 1.6, o: Pt = [cx, cy - r * 0.25];
            return <path key={i} d={`M${o[0]} ${o[1]} L${f1(o[0] + Math.cos(g - d) * R)} ${f1(o[1] + Math.sin(g - d) * R)} L${f1(o[0] + Math.cos(g + d) * R)} ${f1(o[1] + Math.sin(g + d) * R)} Z`} fill="#fffaf0" />;
          })}
        </g>
        <g transform={`translate(${cx - 540} ${cy - 960})`}>
          <Morro2 longe d="M-100 980 C120 900 300 880 520 930 C720 970 880 890 1180 930 L1180 1500 L-100 1500 Z" cor="#cfe3b0" />
          <Arvore2 x={250} y={960} s={0.55} longe seed={2} cor="#a9c98a" />
          <Arvore2 x={840} y={950} s={0.6} longe seed={6} cor="#a9c98a" />
          <Morro2 d="M-100 1060 C200 1010 420 1030 600 1050 C800 1070 960 1010 1180 1040 L1180 1500 L-100 1500 Z" cor="#9dc47c" />
          {/* riacho */}
          <path d="M560 1050 C520 1110 640 1150 600 1220 C570 1280 660 1320 640 1400 L760 1400 C760 1320 690 1280 720 1220 C760 1150 640 1110 640 1050 Z" fill="#bfe3ef" stroke="#3b2416" strokeWidth={3} opacity={0.95} />
          <Fio d={`M${f1(600 + Math.sin(a * 2) * 6)} 1130 q20 -6 40 0 M${f1(640 + Math.sin(a * 2 + 1) * 6)} 1260 q20 -6 40 0`} sw={3} op={0.8} cor="#ffffff" />
          <Arvore2 x={330} y={1120} s={1.0} seed={3} cor="#8fbf6a" />
          <Arvore2 x={860} y={1110} s={1.1} seed={9} cor="#7fb35e" />
          <Arvore2 x={130} y={1180} s={0.85} seed={4} cor="#9dc97a" />
          <Tufos pts={[[200, 1250, 1.2], [460, 1230, 1], [900, 1260, 1.2]]} cor="#4f7a3a" />
          <Flores2 pts={[[240, 1280, 1.1], [420, 1300, 1], [820, 1290, 1.1], [960, 1250, 1], [500, 1350, 1]]} cor="#f0a0b0" />
          <Flores2 pts={[[300, 1330, 1], [740, 1330, 1.1], [180, 1340, 0.9], [880, 1350, 1]]} cor="#fbe07a" />
        </g>
        {/* cintilas no ar */}
        {Array.from({ length: 10 }, (_, i) => {
          const u = (a * 0.25 + i * 0.137) % 1;
          const x = cx + Math.sin(i * 7.3) * r * 0.8 + Math.sin(a + i) * 10, y = cy + r * 0.6 - u * r * 1.4;
          return <circle key={i} cx={f1(x)} cy={f1(y)} r={4 + (i % 3)} fill="#fffdf0" opacity={f1(0.9 * Math.sin(Math.PI * u))} />;
        })}
      </g>
      {/* aro dourado do disco */}
      <ellipse cx={cx} cy={cy} rx={f1(rr * borda)} ry={f1(rr * 1.08 * borda)} fill="none" stroke="#fff3c4" strokeWidth={22} opacity={0.6} filter="url(#nev2)" />
      <ellipse cx={cx} cy={cy} rx={f1(rr * borda)} ry={f1(rr * 1.08 * borda)} fill="none" stroke="#f6d27a" strokeWidth={6} opacity={0.85} />
    </g>
  );
};
