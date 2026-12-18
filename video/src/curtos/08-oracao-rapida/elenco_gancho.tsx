// Curto 08 — peças só do MÓDULO GANCHO (ids SVG com prefixo "g8"):
//   RoloOracao      rolo "ORAÇÃO PERFEITA" que desenrola das mãos até o chão (e segue no chão, em perspectiva)
//   CartaOracao     carta 1·2·3 com ilustração (1 mão na água · 2 cabeça baixa · 3 colina com 3 cruzes ao entardecer)
//   RastreadorG8    rastreador 1·2·3 do curto 08 (mesmo visual/ícones do cenasTemplo) com os 3 slots apagados + brilho no 3
//   Luzinha         bolinha de luz dourada (o "peteleco" de Deus)
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Passaros2 } from "../../estilo/v2/cenario2";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { MaoAberta } from "./elenco_mar";
import { Publicano } from "./elenco_templo";
import { Cruz } from "./elenco_cruz";

type Pt = [number, number];
const L = "#3b2416";
const TINTA = COR.tinta;
const VERM = COR.verm;
const DOURADO = "#f2c14e";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const st = (sw = 4) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
const PAPEL = "#fbf1d8", PAPEL2 = "#efe0bd";

// ================================================================== ROLO "ORAÇÃO PERFEITA"
export type RoloOracaoProps = {
  /** 0 = enrolado nas mãos · 1 = desenrolado inteiro (pendurado + no chão) */
  rola: number;
  /** comprimento pendurado (px, da borda de cima até o chão) */
  pendura: number;
  /** comprimento no chão (px de tela, vindo pra frente/baixo) */
  chao: number;
  /** largura da tira */
  larg?: number;
  a?: number;
  id?: string;
};
/** linhas escritas (só no começo da tira — o resto é rabisco, longe da faixa da legenda) */
const PALAVRAS = ["Ó Altíssimo, Sublime,", "Excelso, Inefável,", "Onipotentíssimo…"];
/**
 * Rolo de pergaminho preso pelas duas mãos (origem = meio da borda de cima). A tira desce `pendura` px, dobra no chão e segue
 * mais `chao` px vindo pra frente (alarga um pouco, perspectiva). O rolinho que sobra vai rolando na ponta.
 */
export const RoloOracao: React.FC<RoloOracaoProps> = ({ rola, pendura, chao, larg = 300, a = 0, id = "g8ro" }) => {
  const k = c01(rola);
  const total = pendura + chao;
  const s = k * total; // comprimento já desenrolado
  const hw = larg / 2;
  const r = mix(30, 18, k);
  const balanco = Math.sin(a * 1.6) * 3;
  // largura e x da tira ao longo dela (no chão alarga e entorta um pouco pra direita)
  const hwAt = (d: number) => (d <= pendura ? hw : hw * (1 + 0.28 * c01((d - pendura) / Math.max(1, chao))));
  const xAt = (d: number) => (d <= pendura ? balanco * (d / pendura) : balanco + 40 * Math.sin(Math.PI * 0.5 * c01((d - pendura) / Math.max(1, chao))));
  const yAt = (d: number) => d; // de frente: pendurado desce; no chão "vem pra frente" = desce na tela
  const n = 16;
  const amostra = (d0: number, d1: number) => Array.from({ length: n + 1 }, (_, i) => d0 + ((d1 - d0) * i) / n);
  const ds = amostra(0, Math.max(1, s));
  const esq = ds.map((d) => [xAt(d) - hwAt(d), yAt(d)] as Pt);
  const dir = ds.map((d) => [xAt(d) + hwAt(d), yAt(d)] as Pt);
  const tira = "M" + [...esq, ...dir.reverse()].map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L") + " Z";
  const cid = `${id}cl`;
  const dF = s; // ponta (onde está o rolinho)
  const xF = xAt(dF), yF = yAt(dF), hwF = hwAt(dF);
  const linhas: number[] = [];
  for (let y = 186; y < total; y += 30) linhas.push(y);
  return (
    <g filter="url(#t2)">
      {s > 2 && (
        <g>
          <path d={tira} fill={PAPEL} {...st(4)} />
          <clipPath id={cid}><path d={tira} /></clipPath>
          <g clipPath={`url(#${cid})`}>
            {/* sombra da dobra no chão */}
            {s > pendura && <rect x={-hw * 2} y={pendura - 6} width={hw * 4} height={26} fill={L} opacity={0.1} />}
            <path d={`M${-hw * 2} ${pendura} L${hw * 2} ${pendura}`} stroke={L} strokeWidth={3} opacity={0.35} />
            {/* cabeçalho */}
            <text x={xAt(30)} y={46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={35} fill={VERM} letterSpacing={0.5}>ORAÇÃO PERFEITA</text>
            <path d={`M${-hw + 30} 60 Q0 ${66} ${hw - 30} 60`} stroke={DOURADO} strokeWidth={4} fill="none" />
            {PALAVRAS.map((t, i) => (
              <text key={i} x={xAt(90 + i * 32) - hw + 24} y={92 + i * 32} fontFamily={FONTE.mao} fontSize={27} fill="#4a3a2c">{t}</text>
            ))}
            {/* rabiscos de letra floreada (o resto da tira) */}
            {linhas.map((y, i) => {
              const w0 = hwAt(y) - 26, x0 = xAt(y);
              const len = (0.55 + 0.4 * hs(i, 2)) * 2 * w0;
              let d = `M${f1(x0 - w0)} ${f1(y)}`;
              for (let j = 0; j < 9; j++) d += ` q${f1(len / 18)} ${f1(-9 - 4 * hs(i, j))} ${f1(len / 9)} 0`;
              return <path key={i} d={d} stroke="#6b5a48" strokeWidth={3} fill="none" opacity={0.55} strokeLinecap="round" />;
            })}
            {/* margem dourada */}
            <path d={"M" + ds.map((d) => `${f1(xAt(d) - hwAt(d) + 12)} ${f1(yAt(d))}`).join(" L")} stroke={DOURADO} strokeWidth={4} fill="none" opacity={0.8} />
            <path d={"M" + ds.map((d) => `${f1(xAt(d) + hwAt(d) - 12)} ${f1(yAt(d))}`).join(" L")} stroke={DOURADO} strokeWidth={4} fill="none" opacity={0.8} />
          </g>
          <path d={tira} fill="none" {...st(4)} />
        </g>
      )}
      {/* rolinho na ponta */}
      <g transform={`translate(${f1(xF)} ${f1(yF)})`}>
        <rect x={-hwF - 8} y={-r} width={2 * hwF + 16} height={2 * r} rx={r * 0.4} fill="#f3e6c6" {...st(4)} />
        <path d={`M${-hwF - 8} ${f1(r * 0.25)} L${hwF + 8} ${f1(r * 0.25)} L${hwF + 8} ${f1(r)} L${-hwF - 8} ${f1(r)} Z`} fill="#7a6c94" opacity={0.16} />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${f1(l * (hwF + 10))} 0)`}>
            <ellipse rx={f1(r * 0.45)} ry={f1(r)} fill={PAPEL2} {...st(3.4)} />
            <circle r={f1(r * 0.25)} fill={DOURADO} {...st(2.6)} />
          </g>
        ))}
      </g>
      {/* varinha de cima (onde as mãos seguram) */}
      <rect x={-hw - 16} y={-12} width={larg + 32} height={18} rx={9} fill="#c99363" {...st(3.6)} />
      {[-1, 1].map((l) => <circle key={l} cx={l * (hw + 20)} cy={-3} r={13} fill={DOURADO} {...st(3)} />)}
    </g>
  );
};

// ================================================================== CARTAS 1 · 2 · 3
export const CARTA_W = 560, CARTA_H = 760;
/** janela da ilustração (coordenadas da carta) */
const JAN = { x: -236, y: -330, w: 472, h: 500 };
const REF = ["MT 14:30", "LC 18:13", "LC 23:42"];

/** 1 · mão saindo da água em tempestade (coordenadas da janela: centro 0,0; 472×500) */
const Ilustra1: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}c`} x1={0} y1={-250} x2={0} y2={250} gradientUnits="userSpaceOnUse">
        <stop offset={0} stopColor="#2a2f5a" /><stop offset={0.55} stopColor="#4a5a8c" /><stop offset={1} stopColor="#1e3358" />
      </linearGradient>
    </defs>
    <rect x={-260} y={-270} width={520} height={540} fill={`url(#${id}c)`} />
    {[[-150, -190, 1.3], [60, -210, 1.6], [190, -150, 1.1]].map(([x, y, s], i) => (
      <ellipse key={i} cx={x} cy={y} rx={120 * s} ry={42 * s} fill="#39406c" opacity={0.9} />
    ))}
    <path d="M-120 -250 L-150 -170 L-118 -172 L-160 -80" stroke="#fff3b0" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <g stroke="#b9c8ea" strokeWidth={3} opacity={0.5} strokeLinecap="round">
      {Array.from({ length: 14 }, (_, i) => { const x = -240 + i * 36 + ((a * 260 + i * 53) % 40), y = -240 + ((a * 520 + i * 97) % 480); return <path key={i} d={`M${f1(x)} ${f1(y)} l-10 34`} />; })}
    </g>
    {/* braço + mão */}
    <g transform={`translate(${f1(10 + 4 * Math.sin(a * 2.2))} 150) rotate(-96)`}>
      <path d="M-170 -26 L-20 -24 C-14 -10 -14 10 -20 24 L-170 26 Z" fill="#6f9c97" {...st(6)} />
      <g transform="scale(2.3)"><MaoAberta pele={PELE.morena} lw={2.6} abre={1} lado={1} molhada={1} /></g>
    </g>
    {/* ondas por cima */}
    <path d={`M-260 ${f1(120 + 6 * Math.sin(a * 3))} q40 -30 80 0 q40 30 80 0 q40 -30 80 0 q40 30 80 0 q40 -30 80 0 q40 30 80 0 q40 -30 80 0 L300 280 L-260 280 Z`} fill="#2c4a78" {...st(5)} />
    <path d={`M-260 ${f1(170 - 5 * Math.sin(a * 2.6))} q50 -24 100 0 q50 24 100 0 q50 -24 100 0 q50 24 100 0 q50 -24 100 0 q50 24 100 0 L300 280 L-260 280 Z`} fill="#1f3a63" {...st(5)} />
    {[-160, -40, 80, 200].map((x, i) => <circle key={i} cx={x} cy={f1(116 + 5 * Math.sin(a * 3 + i))} r={9} fill="#e8f2ff" {...st(3)} />)}
  </g>
);

/** 2 · o publicano de cabeça baixa no Templo */
const Ilustra2: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <rect x={-260} y={-270} width={520} height={540} fill="#f1dfb8" />
    {/* colunas */}
    {[-200, 200].map((x) => (
      <g key={x}>
        <rect x={x - 38} y={-270} width={76} height={540} fill="#e6cf9f" {...st(5)} />
        <path d={`M${x - 14} -260 L${x - 14} 260 M${x + 14} -260 L${x + 14} 260`} stroke={L} strokeWidth={3} opacity={0.25} />
      </g>
    ))}
    <rect x={-260} y={160} width={520} height={120} fill="#d9bf8c" />
    <path d="M-260 160 L260 160" {...st(4)} />
    <Glow id={`${id}g`} cx={0} cy={-180} rx={220} ry={160} cor="#fff3c4" op={0.7} />
    <g transform={`translate(0 ${f1(300)}) scale(1.05)`} filter="url(#t2)">
      <Publicano id={`${id}pb`} a={a} baixos incl={14} expr="triste" maoD={[8 + 4 * Math.sin(a * 5), -204]} maoE={[-60, -128]} />
    </g>
  </g>
);

/** 3 · colina ao entardecer com 3 cruzes em silhueta (sem sangue). sol 0..1 = o sol descendo; halo = luz na cruz do meio */
const Ilustra3: React.FC<{ a: number; id: string; sol?: number; halo?: number }> = ({ a, id, sol = 0, halo = 0 }) => {
  const SIL = "#3a2448";
  const ys = mix(20, 90, sol);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1={0} y1={-260} x2={0} y2={200} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#5d3f78" /><stop offset={0.4} stopColor="#c8607a" /><stop offset={0.75} stopColor="#f29a5a" /><stop offset={1} stopColor="#ffd38a" />
        </linearGradient>
      </defs>
      <rect x={-260} y={-270} width={520} height={540} fill={`url(#${id}c)`} />
      {/* sol */}
      <Glow id={`${id}s`} cx={70} cy={ys} rx={230} ry={200} cor="#ffe2a0" op={0.9} />
      <circle cx={70} cy={ys} r={78} fill="#ffe7a6" stroke="#f6b860" strokeWidth={6} />
      {/* nuvens finas */}
      <path d="M-240 -150 q60 -16 140 -4 q50 6 90 -2 M40 -190 q70 -14 160 0" stroke="#f7c0a0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      <Passaros2 pts={[[-150, -120 - 6 * Math.sin(a * 2), 0.9], [-100, -150, 0.7], [140, -100, 0.6]]} cor="#4a2f50" />
      {/* colina */}
      <path d="M-270 180 C-180 90 -90 40 0 34 C90 40 180 90 270 180 L270 280 L-270 280 Z" fill={SIL} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {/* luz na cruz do meio */}
      {halo > 0.01 && <Glow id={`${id}h`} cx={0} cy={-40} rx={150} ry={170} cor="#fff1b8" op={0.85 * halo} miolo={0.3} />}
      <Cruz x={-150} topo={-20} base={96} larg={16} travY={6} trav0={-188} trav1={-112} travA={14} cor={SIL} sw={4} />
      <Cruz x={150} topo={-20} base={96} larg={16} travY={6} trav0={112} trav1={188} travA={14} cor={SIL} sw={4} />
      <Cruz x={0} topo={-140} base={40} larg={22} travY={-104} trav0={-62} trav1={62} travA={18} cor={SIL} sw={4} />
      {halo > 0.01 && [0, 1, 2, 3, 4].map((i) => {
        const g = (i / 5) * Math.PI * 2 + a * 0.8, rr = 92 + 10 * Math.sin(a * 3 + i);
        return <g key={i} transform={`translate(${f1(Math.cos(g) * rr)} ${f1(-60 + Math.sin(g) * rr)})`} opacity={halo * (0.5 + 0.5 * Math.abs(Math.sin(a * 2.4 + i)))}><Cintila r={12} /></g>;
      })}
    </g>
  );
};

/**
 * Carta (centro na origem), largura `larg` px. n = 1|2|3. brilho 0..1 = aura dourada em volta.
 * sol/halo só valem para a carta 3 (sol descendo, luz na cruz do meio).
 */
export const CartaOracao: React.FC<{ n: number; larg: number; a?: number; brilho?: number; id: string; sol?: number; halo?: number }> = ({ n, larg, a = 0, brilho = 0, id, sol = 0, halo = 0 }) => {
  const sc = larg / CARTA_W;
  const sw = Math.max(9, 3.4 / sc), sw2 = Math.max(6, 2.2 / sc);
  const cid = `${id}jn`;
  return (
    <g transform={`scale(${sc.toFixed(4)})`}>
      {brilho > 0.01 && <Glow id={`${id}gb`} rx={560} ry={640} cor="#ffd77a" op={0.85 * brilho} />}
      <rect x={-CARTA_W / 2} y={-CARTA_H / 2} width={CARTA_W} height={CARTA_H} rx={36} fill={L} opacity={0.3} transform="translate(14 20)" />
      <rect x={-CARTA_W / 2} y={-CARTA_H / 2} width={CARTA_W} height={CARTA_H} rx={36} fill="#fbf3df" stroke={L} strokeWidth={sw} />
      <rect x={-CARTA_W / 2 + 18} y={-CARTA_H / 2 + 18} width={CARTA_W - 36} height={CARTA_H - 36} rx={26} fill="none" stroke="#d9a63a" strokeWidth={sw2} />
      <clipPath id={cid}><rect x={JAN.x} y={JAN.y} width={JAN.w} height={JAN.h} rx={22} /></clipPath>
      <g clipPath={`url(#${cid})`}>
        <g transform={`translate(0 ${JAN.y + JAN.h / 2})`}>
          {n === 1 ? <Ilustra1 a={a} id={`${id}i`} /> : n === 2 ? <Ilustra2 a={a} id={`${id}i`} /> : <Ilustra3 a={a} id={`${id}i`} sol={sol} halo={halo} />}
        </g>
      </g>
      <rect x={JAN.x} y={JAN.y} width={JAN.w} height={JAN.h} rx={22} fill="none" stroke={L} strokeWidth={sw2 * 1.2} />
      {/* número + referência */}
      <g transform={`translate(${-CARTA_W / 2 + 74} ${CARTA_H / 2 - 92})`}>
        <circle r={56} fill={VERM} stroke={L} strokeWidth={sw2 * 1.1} />
        <text y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={72} fill="#fffaf0">{n}</text>
      </g>
      <text x={40} y={CARTA_H / 2 - 66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={68} fill={L} letterSpacing={2}>{REF[n - 1]}</text>
      {brilho > 0.01 && <rect x={-CARTA_W / 2} y={-CARTA_H / 2} width={CARTA_W} height={CARTA_H} rx={36} fill="#fff6d0" opacity={0.35 * brilho} />}
    </g>
  );
};

// ================================================================== RASTREADOR 1·2·3 (visual e ícones do cenasTemplo)
export const SLOT_X = [118, 195, 272], SLOT_Y = 330;

/** ícone do slot (centro na origem, cabe em r≈22): 0 = mãozinha saindo da água, 1 = cabeça baixa, 2 = cruz */
const IconeSlot: React.FC<{ i: number; cor: string; linha: string }> = ({ i, cor, linha }) => {
  const s = { fill: cor, stroke: linha, strokeWidth: 2.6, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  if (i === 0) {
    const ded: [number, number, number, number][] = [[-7, -2, -9, -15], [-2.4, -3, -3, -19], [2.4, -3, 3, -19], [7, -2, 9, -15]];
    return (
      <g transform="translate(0 -2)">
        {ded.map(([x0, y0, x1, y1], j) => <path key={j} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={linha} strokeWidth={7.4} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={linha} strokeWidth={7.4} strokeLinecap="round" />
        {ded.map(([x0, y0, x1, y1], j) => <path key={`b${j}`} d={`M${x0} ${y0} L${x1} ${y1}`} stroke={cor} strokeWidth={3.6} strokeLinecap="round" />)}
        <path d="M-9 4 L-17 -4" stroke={cor} strokeWidth={3.6} strokeLinecap="round" />
        <rect x={-10.5} y={-6} width={21} height={20} rx={7} {...s} />
        <path d="M-23 12 q5.75 -6 11.5 0 q5.75 6 11.5 0 q5.75 -6 11.5 0 q5.75 6 11.5 0 L23 24 L-23 24 Z" fill="#bfe3f5" stroke={linha} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    );
  }
  if (i === 1)
    return (
      <g>
        <path d="M-19 17 C-18 4 -8 -2 2 1 C11 4 17 10 19 17 Z" {...s} />
        <g transform="rotate(36 2 2)">
          <circle cx={2} cy={-9} r={10.5} {...s} />
          <path d="M11 -7 l4 3 l-4 1.5" {...s} strokeWidth={2.2} />
          <path d="M3 -8 q3 2 6 0" stroke={linha} strokeWidth={2.2} fill="none" strokeLinecap="round" />
        </g>
      </g>
    );
  return (
    <g>
      <rect x={-4.5} y={-19} width={9} height={37} rx={2} {...s} />
      <rect x={-13} y={-10} width={26} height={9} rx={2} {...s} />
    </g>
  );
};

/**
 * Rastreador do gancho: os 3 slots APAGADOS (ninguém concluído ainda). k = entrada (pop), pops = instante em que cada slot
 * aparece, brilho3 0..1 = brilho dourado no slot 3 (a carta 3 chegou), sem acender.
 */
export const RastreadorG8: React.FC<{ a: number; k?: number; pops?: number[]; brilho3?: number }> = ({ a, k = 1, pops = [], brilho3 = 0 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(195 330) rotate(-2) scale(${f1(k)}) translate(-195 -330)`} filter="url(#tintaFixa)">
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={TINTA} opacity={0.22} transform="translate(6 9)" />
      <path d="M58 286 L332 280 L336 376 L62 382 Z" fill={COR.papelClaro} stroke={TINTA} strokeWidth={5} strokeLinejoin="round" />
      {[156.5, 233.5].map((x) => <circle key={x} cx={x} cy={SLOT_Y} r={5.5} fill={TINTA} />)}
      {SLOT_X.map((x, i) => {
        const t = pops[i];
        const kp = t === undefined ? 1 : a < t ? 0 : Math.min(1.15, 1 - Math.exp(-9 * (a - t)) * Math.cos((a - t) * 14));
        if (kp <= 0.01) return null;
        const b = i === 2 ? c01(brilho3) : 0;
        const pul = 1 + 0.1 * b + 0.04 * b * Math.sin(a * 7);
        return (
          <g key={i} transform={`translate(${x} ${SLOT_Y}) scale(${f1(kp * pul)})`}>
            {b > 0.01 && <circle r={42 + 4 * Math.sin(a * 6)} fill="none" stroke={DOURADO} strokeWidth={7} opacity={0.85 * b} />}
            {b > 0.01 && <circle r={36} fill="#fff1b8" opacity={0.55 * b} />}
            <circle r={30} fill="#e6d7b8" stroke={TINTA} strokeWidth={4.5} />
            <IconeSlot i={i} cor="#cdbd9c" linha="#a8977a" />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== LUZINHA (o peteleco dourado)
export const Luzinha: React.FC<{ a: number; k?: number; id: string; r?: number }> = ({ a, k = 1, id, r = 46 }) => {
  if (k <= 0.01) return null;
  return (
    <g transform={`scale(${f1(k)})`}>
      <Glow id={`${id}g`} rx={r * 3.4} cor="#ffd98a" op={0.85} miolo={0.3} />
      <circle r={r * 0.62} fill="#fff8dc" stroke="#f2c14e" strokeWidth={5} />
      <circle r={r * 0.3} fill="#ffffff" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`rotate(${f1(a * 140 + i * 90)}) translate(${f1(r * 1.25)} 0)`} opacity={0.6 + 0.4 * Math.sin(a * 9 + i)}><Cintila r={13} /></g>
      ))}
    </g>
  );
};
