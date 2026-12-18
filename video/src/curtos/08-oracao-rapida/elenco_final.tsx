// Curto 08 — peças do MÓDULO FINAL (cenasFinal.tsx): balança (rolo comprido × bilhetinho), Jesus ajoelhado no monte à noite
// (céu em time-lapse), a porta do cadeado com o campo de SENHA, o carro parado na chuva em frente ao hospital (limpador, gotas),
// o café de dia (Carneiro + Ovelhinha) e o celular grande com a placa das 3 palavras.
// Visual v2: linha única #3b2416, cor chapada, cabeça grande. Ids de SVG com prefixo "f8" (ou o `id` passado).
// Precisa de <TintaDefs/> + <Defs2/> no svg raiz (a Montagem já põe).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Pessoa2, JESUS2 } from "../../estilo/v2/pessoa2";
import { Lua2, Morro2, Tufos, Nuvem2 } from "../../estilo/v2/cenario2";
import { Glow, Cintila, Coracao, Carneiro } from "./elenco";
import type { CasalProps } from "./elenco";

export type Pt = [number, number];
const L = "#3b2416";
const SW = 4;
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
/** hash determinístico 0..1 */
export const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixCor = (c1: string, c2: string, t: number) => {
  const [r1, g1, b1] = hex(c1), [r2, g2, b2] = hex(c2);
  const h = (v: number) => Math.round(v).toString(16).padStart(2, "0");
  const k = c01(t);
  return `#${h(mix(r1, r2, k))}${h(mix(g1, g2, k))}${h(mix(b1, b2, k))}`;
};
const st = (sw = SW) => ({ stroke: L, strokeWidth: sw, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const OURO = { c: "#f2c14e", claro: "#fbe3a0", luz: "#fff3c4", escuro: "#b9852a" } as const;

// ================================================================== BALANÇA
const LATAO = "#e0b354", LATAO_E = "#b9852a", LATAO_C = "#f6dc8f";
export const BALANCA = { altura: 560, braco: 250, corrente: 200 } as const;
/** ponta do braço (lado −1 esquerda, +1 direita) e centro do prato, coords locais (origem = base no chão) */
export const pratoBalanca = (lado: number, incl: number): Pt => {
  const r = (incl * Math.PI) / 180, B = BALANCA.braco * lado;
  return [B * Math.cos(r), -BALANCA.altura + B * Math.sin(r) + BALANCA.corrente];
};
/** Balança de dois pratos. `incl` (graus): positivo = prato da DIREITA desce. `esq`/`dir` vão dentro de cada prato (origem = fundo do prato). */
export const Balanca: React.FC<{ incl: number; esq?: React.ReactNode; dir?: React.ReactNode; brilho?: number }> = ({ incl, esq, dir, brilho = 0 }) => {
  const H = BALANCA.altura, B = BALANCA.braco;
  const r = (incl * Math.PI) / 180;
  const ponta = (l: number): Pt => [l * B * Math.cos(r), -H + l * B * Math.sin(r)];
  const prato = (l: number, cont?: React.ReactNode) => {
    const [px, py] = ponta(l);
    const [cx, cy] = pratoBalanca(l, incl);
    return (
      <g key={l}>
        {/* correntes */}
        {[-82, 0, 82].map((dx, i) => <path key={i} d={`M${f1(px)} ${f1(py + 8)} L${f1(cx + dx)} ${f1(cy - 6)}`} stroke={L} strokeWidth={3} strokeDasharray="9 5" fill="none" />)}
        <g transform={`translate(${f1(cx)} ${f1(cy)})`}>
          <ellipse cx={0} cy={-4} rx={104} ry={14} fill={LATAO_E} stroke={L} strokeWidth={SW} />
          {cont && <g transform="translate(0 6)">{cont}</g>}
          <path d="M-106 -6 C-100 30 -56 46 0 46 C56 46 100 30 106 -6 C70 8 -70 8 -106 -6 Z" fill={LATAO} {...st()} />
          <path d="M-74 14 C-40 26 20 28 60 18" stroke={LATAO_C} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
        </g>
      </g>
    );
  };
  return (
    <g filter="url(#t2)">
      {brilho > 0.01 && <Glow id="f8balG" cx={0} cy={-H} rx={340} ry={260} cor={OURO.luz} op={0.7 * brilho} miolo={0.3} />}
      <ellipse cx={6} cy={4} rx={150} ry={16} fill={L} opacity={0.14} />
      {/* pé */}
      <path d="M-120 0 C-110 -30 -60 -46 -26 -52 L26 -52 C60 -46 110 -30 120 0 Z" fill={LATAO} {...st()} />
      <path d="M-80 -14 C-40 -30 40 -30 80 -14" stroke={LATAO_C} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* haste */}
      <rect x={-15} y={-H + 6} width={30} height={H - 56} rx={10} fill={LATAO} {...st()} />
      <path d={`M-4 ${-H + 40} L-4 -70`} stroke={LATAO_C} strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      {[-200, -380].map((y) => <rect key={y} x={-22} y={y} width={44} height={18} rx={8} fill={LATAO_E} {...st(3.4)} />)}
      {/* braço */}
      <g transform={`translate(0 ${-H}) rotate(${f1(incl)})`}>
        <path d={`M${-B} -7 C${-B / 2} -14 ${B / 2} -14 ${B} -7 L${B} 7 C${B / 2} 12 ${-B / 2} 12 ${-B} 7 Z`} fill={LATAO} {...st()} />
        {[-1, 1].map((l) => <circle key={l} cx={l * B} cy={0} r={13} fill={LATAO_E} {...st(3.4)} />)}
      </g>
      {prato(-1, esq)}
      {prato(1, dir)}
      {/* pivô + ponteiro */}
      <path d={`M0 ${-H - 8} L-8 ${-H - 66} L8 ${-H - 66} Z`} fill={LATAO_E} {...st(3.4)} transform={`rotate(${f1(incl)} 0 ${-H})`} />
      <circle cx={0} cy={-H} r={24} fill={LATAO} {...st()} />
      <circle cx={-6} cy={-H - 6} r={6} fill={LATAO_C} />
    </g>
  );
};

// ================================================================== ROLO COMPRIDO e BILHETINHO
const PAPEL = "#fbf1d8", PAPEL_S = "#ead7ae";
/** Rolo de oração comprido: cilindro deitado (origem = centro) com a tira de papel caindo até `cauda` px (ondula com `a`).
 *  `cola` 0..1 encolhe a tira (rolo enrolado). Texto floreado miúdo em Caveat. */
export const RoloLongo: React.FC<{ a: number; cauda?: number; larg?: number; amassa?: number; id?: string; texto?: boolean }> = ({ a, cauda = 420, larg = 120, amassa = 0, texto = true }) => {
  const hw = larg / 2, n = Math.max(2, Math.round(cauda / 30));
  const onda = (y: number, lado: number) => 14 * Math.sin(y * 0.022 - a * 3.2) * c01(y / 80) + lado * hw * (1 - 0.12 * c01(y / cauda));
  const esq = Array.from({ length: n + 1 }, (_, i) => { const y = (i / n) * cauda; return `${f1(onda(y, -1))} ${f1(y)}`; });
  const dir = Array.from({ length: n + 1 }, (_, i) => { const y = cauda - (i / n) * cauda; return `${f1(onda(y, 1))} ${f1(y)}`; });
  const linhas = Math.floor((cauda - 40) / 26);
  const palavras = ["Ó Altíssimo,", "Sublime,", "Excelso,", "Onipotente…", "Bendito,", "Glorioso,", "Eterno…", "Santíssimo,"];
  return (
    <g>
      {cauda > 4 && (
        <g>
          <path d={`M${esq.join(" L")} L${dir.join(" L")} Z`} fill={PAPEL} {...st(3.6)} />
          {Array.from({ length: linhas }, (_, i) => {
            const y = 34 + i * 26;
            const x0 = onda(y, -1) + 14, x1 = onda(y, 1) - 14;
            return texto && i % 3 === 0 && i < 24 ? (
              <text key={i} x={f1((x0 + x1) / 2)} y={f1(y + 7)} textAnchor="middle" fontFamily={FONTE.mao} fontSize={Math.min(22, larg * 0.19)} fill="#6b4a33">{palavras[(i / 3) % palavras.length]}</text>
            ) : (
              <path key={i} d={`M${f1(x0)} ${f1(y)} q${f1((x1 - x0) / 4)} -4 ${f1((x1 - x0) / 2)} 0 t${f1((x1 - x0) / 2)} 0`} stroke="#8a6c58" strokeWidth={2.4} fill="none" opacity={0.75} strokeLinecap="round" />
            );
          })}
          {/* ponta enrolada embaixo */}
          <g transform={`translate(${f1(onda(cauda, 0))} ${f1(cauda)})`}>
            <rect x={-hw * 0.95} y={-12} width={larg * 0.95} height={24} rx={12} fill={PAPEL_S} {...st(3.4)} />
          </g>
        </g>
      )}
      {/* cilindro de cima */}
      <g transform={`scale(${f1(1 + 0.12 * amassa)} ${f1(1 - 0.18 * amassa)})`}>
        <rect x={-hw - 16} y={-24} width={larg + 32} height={48} rx={24} fill={PAPEL} {...st()} />
        <path d={`M${-hw} -8 L${hw} -8`} stroke={PAPEL_S} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${-hw + 6} 12 L${hw - 6} 12`} stroke={L} strokeWidth={2.4} opacity={0.3} strokeLinecap="round" />
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * (hw + 22)} 0)`}>
            <rect x={-10} y={-30} width={20} height={60} rx={8} fill="#a8703f" {...st(3.4)} />
            <circle cx={0} cy={-34} r={8} fill="#c99363" {...st(3)} />
            <circle cx={0} cy={34} r={8} fill="#c99363" {...st(3)} />
          </g>
        ))}
      </g>
    </g>
  );
};
/** bilhetinho curto (origem = centro): papel dobrado com uma linha rabiscada e um coraçãozinho */
export const Bilhete: React.FC<{ rot?: number; s?: number }> = ({ rot = -6, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <path d="M-54 -36 L44 -38 L56 -26 L54 36 L-52 38 Z" fill={PAPEL} {...st(3.6)} />
    <path d="M44 -38 L44 -26 L56 -26" fill={PAPEL_S} {...st(3)} />
    <path d="M-38 -10 q12 -6 24 0 t24 0" stroke="#8a6c58" strokeWidth={3} fill="none" strokeLinecap="round" />
    <g transform="translate(26 14) scale(0.3)"><Coracao /></g>
  </g>
);

// ================================================================== JESUS AJOELHADO + CÉU EM TIME-LAPSE
/** Jesus (JESUS2) ajoelhado de frente, mãos juntas orando. Origem = joelhos no chão. Altura ≈ 300. */
export const JesusAjoelhado: React.FC<{ id: string; expr?: "olhos-fechados" | "calmo" | "sorri"; incl?: number; luz?: number }> = ({ id, expr = "olhos-fechados", incl = 4, luz = 1 }) => (
  <g>
    {luz > 0.01 && <Glow id={`${id}au`} cx={0} cy={-200} rx={210} ry={230} cor={OURO.luz} op={0.55 * luz} miolo={0.3} />}
    <ellipse cx={4} cy={3} rx={104} ry={12} fill={L} opacity={0.2} />
    <defs><clipPath id={`${id}cl`}><rect x={-260} y={-520} width={520} height={418} /></clipPath></defs>
    <g transform="translate(0 72)" filter="url(#t2)">
      <g clipPath={`url(#${id}cl)`}>
        <Pessoa2 id={`${id}J`} {...JESUS2} aureola={false} expr={expr} incl={incl} maoE={[-12, -192]} maoD={[12, -192]} />
      </g>
    </g>
    <g filter="url(#t2)">
      {/* solas das sandálias aparecendo atrás */}
      {[-1, 1].map((l) => <ellipse key={l} cx={l * 70} cy={-10} rx={20} ry={13} fill="#a8703f" {...st(3.4)} transform={`rotate(${l * 16} ${l * 70} -10)`} />)}
      {/* túnica dobrada sobre os joelhos */}
      <path d="M-88 0 C-96 -34 -80 -56 -56 -62 C-24 -54 24 -54 56 -62 C80 -56 96 -34 88 0 C46 8 -46 8 -88 0 Z" fill={JESUS2.tunica} {...st()} />
      <path d="M-40 -40 q8 18 2 36 M34 -44 q-6 18 0 38" stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d="M-70 -50 C-40 -36 0 -40 30 -56" stroke={JESUS2.manto!.cor} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-70 -50 C-40 -36 0 -40 30 -56" stroke={L} strokeWidth={2.6} fill="none" opacity={0.0} />
    </g>
  </g>
);

/** céu noturno com estrelas girando (rastros de time-lapse) em volta do polo e a lua atravessando. `t` = tempo do time-lapse (s). */
export const CeuNoiteLapso: React.FC<{ a: number; t: number; id: string; polo?: Pt; lua?: Pt }> = ({ a, t, id, polo = [540, 240], lua }) => {
  const w = 0.62; // rad/s
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-300} x2={0} y2={1600} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#141a33" />
          <stop offset={0.5} stopColor="#26304f" />
          <stop offset={0.85} stopColor="#3d4670" />
          <stop offset={1} stopColor="#56608a" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id}ceu)`} />
      {/* rastros das estrelas */}
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 64 }, (_, i) => {
          const r = 70 + hs(i, 1) * 1150, f0 = hs(i, 2) * Math.PI * 2, f = f0 + w * t;
          const lenA = Math.min(w * t, 2.6) + 0.04;
          const p0: Pt = [polo[0] + Math.cos(f - lenA) * r, polo[1] + Math.sin(f - lenA) * r];
          const p1: Pt = [polo[0] + Math.cos(f) * r, polo[1] + Math.sin(f) * r];
          const big = lenA > Math.PI ? 1 : 0;
          const op = 0.35 + 0.45 * hs(i, 3);
          return (
            <g key={i}>
              <path d={`M${f1(p0[0])} ${f1(p0[1])} A${f1(r)} ${f1(r)} 0 ${big} 1 ${f1(p1[0])} ${f1(p1[1])}`} stroke="#fdf3cf" strokeWidth={1.6 + 2.2 * hs(i, 4)} opacity={op * 0.6} />
              <circle cx={f1(p1[0])} cy={f1(p1[1])} r={f1(2.4 + 3 * hs(i, 4))} fill="#fffbe6" opacity={0.6 + 0.4 * Math.sin(a * 4 + i)} />
            </g>
          );
        })}
      </g>
      {lua && (
        <g>
          <Glow id={`${id}lg`} cx={lua[0]} cy={lua[1]} rx={230} ry={230} cor="#fdf3cf" op={0.45} miolo={0.25} />
          <Lua2 x={lua[0]} y={lua[1]} r={74} />
        </g>
      )}
    </g>
  );
};

// ================================================================== PORTA COM CADEADO + CAMPO DE SENHA
export const PORTA = { x: 400, y0: 760, y1: 1430, larg: 380 } as const;
/** porta de madeira num arco de pedra; `abre` 0..1 (gira na dobradiça esquerda), `luz` 0..1 luz dourada lá dentro, `cadeado` 0 fechado..1 aberto e caído. */
export const PortaCadeado: React.FC<{ a: number; abre: number; luz: number; cadeado: number; treme?: number; id: string }> = ({ a, abre, luz, cadeado, treme = 0, id }) => {
  const { x, y0, y1, larg } = PORTA;
  const x0 = x - larg / 2, x1 = x + larg / 2, r = larg / 2;
  const vao = `M${x0} ${y1} L${x0} ${y0 + r} A${r} ${r} 0 0 1 ${x1} ${y0 + r} L${x1} ${y1} Z`;
  const sx = 1 - 0.86 * abre;
  const tx = Math.sin(a * 60) * 3 * treme;
  return (
    <g>
      {/* arco de pedra */}
      <g filter="url(#t2)">
        <path d={`M${x0 - 70} ${y1 + 10} L${x0 - 70} ${y0 + r} A${r + 70} ${r + 70} 0 0 1 ${x1 + 70} ${y0 + r} L${x1 + 70} ${y1 + 10} Z`} fill="#cdbb9a" {...st()} />
        {Array.from({ length: 9 }, (_, i) => {
          const g = Math.PI + (i / 8) * Math.PI, ri = r + 4, ro = r + 66;
          return <path key={i} d={`M${f1(x + Math.cos(g) * ri)} ${f1(y0 + r + Math.sin(g) * ri)} L${f1(x + Math.cos(g) * ro)} ${f1(y0 + r + Math.sin(g) * ro)}`} stroke={L} strokeWidth={3} opacity={0.5} />;
        })}
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <path d={`M${x0 - 70} ${y0 + r + 90 + i * 120} L${x0 - 4} ${y0 + r + 90 + i * 120} M${x1 + 4} ${y0 + r + 60 + i * 120} L${x1 + 70} ${y0 + r + 60 + i * 120}`} stroke={L} strokeWidth={3} opacity={0.5} />
          </g>
        ))}
      </g>
      {/* vão: luz lá dentro */}
      <path d={vao} fill={mixCor("#3a2a22", "#fff1bf", luz)} />
      {luz > 0.01 && (
        <g>
          <defs><clipPath id={`${id}vao`}><path d={vao} /></clipPath></defs>
          <g clipPath={`url(#${id}vao)`}>
            <Glow id={`${id}vg`} cx={x + 40} cy={y0 + 380} rx={300} ry={420} cor="#ffffff" op={luz} miolo={0.3} />
            {Array.from({ length: 6 }, (_, i) => <Cintila key={i} r={10 + 6 * hs(i, 7)} cor="#fffbe6" op={luz * (0.5 + 0.5 * Math.sin(a * 5 + i))} />)}
          </g>
        </g>
      )}
      {/* folha da porta (gira na dobradiça esquerda) */}
      <g transform={`translate(${f1(x0 + tx)} 0) scale(${f1(sx)} 1) translate(${-x0} 0)`} filter="url(#t2)">
        <path d={vao} fill="#a8703f" {...st()} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M${x + k * 120} ${y0 + 40 + Math.abs(k) * 40} L${x + k * 120} ${y1 - 10}`} stroke={L} strokeWidth={3} opacity={0.4} />)}
        {[y0 + r + 40, y1 - 120].map((yy) => <rect key={yy} x={x0 + 10} y={yy} width={larg - 20} height={28} rx={6} fill="#7a4a2b" {...st(3.4)} />)}
        {[y0 + r + 54, y1 - 106].map((yy) => [x0 + 34, x1 - 34].map((xx) => <circle key={`${xx}${yy}`} cx={xx} cy={yy} r={6} fill="#5a3626" />))}
        {/* argola + puxador */}
        <circle cx={x1 - 50} cy={y0 + r + 260} r={18} fill="none" stroke={L} strokeWidth={8} />
        <circle cx={x1 - 50} cy={y0 + r + 260} r={18} fill="none" stroke="#d9b36a" strokeWidth={4} />
      </g>
      {/* cadeado no ferrolho (lado direito da porta) */}
      {abre < 0.5 && cadeado < 1 && (() => {
        const cx = x1 - 6, cy = y0 + r + 330;
        const cai = c01((cadeado - 0.35) / 0.65);
        const arco = Math.min(1, cadeado / 0.35);
        return (
          <g transform={`translate(${f1(cx + tx + 40 * cai)} ${f1(cy + 300 * cai * cai)}) rotate(${f1(40 * cai)})`} opacity={f1(1 - c01((cai - 0.8) / 0.2))} filter="url(#t2)">
            <path d={`M-30 ${f1(-30 - 34 * arco)} L-30 ${f1(-74 - 34 * arco)} A30 30 0 0 1 30 ${f1(-74 - 34 * arco)} L30 ${f1(-30 - 34 * arco)}`} fill="none" stroke={L} strokeWidth={22} transform={`rotate(${f1(-25 * arco)} 30 -40)`} />
            <path d={`M-30 ${f1(-30 - 34 * arco)} L-30 ${f1(-74 - 34 * arco)} A30 30 0 0 1 30 ${f1(-74 - 34 * arco)} L30 ${f1(-30 - 34 * arco)}`} fill="none" stroke="#b9c2cc" strokeWidth={12} transform={`rotate(${f1(-25 * arco)} 30 -40)`} />
            <rect x={-52} y={-40} width={104} height={92} rx={18} fill="#e0b354" {...st()} />
            <path d="M-36 -22 L36 -22" stroke="#f6dc8f" strokeWidth={6} strokeLinecap="round" />
            <circle cx={0} cy={4} r={10} fill={L} />
            <path d="M-4 8 L-6 28 L6 28 L4 8 Z" fill={L} />
          </g>
        );
      })()}
    </g>
  );
};

/** coração (forma) centrado na origem, ~ r de raio */
export const coracaoD = (r: number) => {
  const s = r / 44;
  return `M0 ${f1(40 * s)} C${f1(-44 * s)} ${f1(12 * s)} ${f1(-56 * s)} ${f1(-16 * s)} ${f1(-42 * s)} ${f1(-34 * s)} C${f1(-28 * s)} ${f1(-50 * s)} ${f1(-6 * s)} ${f1(-44 * s)} 0 ${f1(-26 * s)} C${f1(6 * s)} ${f1(-44 * s)} ${f1(28 * s)} ${f1(-50 * s)} ${f1(42 * s)} ${f1(-34 * s)} C${f1(56 * s)} ${f1(-16 * s)} ${f1(44 * s)} ${f1(12 * s)} 0 ${f1(40 * s)} Z`;
};
export const PAINEL: { c: Pt; fenda: Pt } = { c: [850, 1040], fenda: [850, 1080] };
/** painel da SENHA (coords de tela, centro em PAINEL.c): título SENHA, visor com •••, fenda em forma de coração.
 *  `estado`: 0 neutro · −1 erro (vermelho) · 1 certo (verde). `encaixe` 0..1 o coração dentro da fenda. */
export const PainelSenha: React.FC<{ a: number; estado: number; encaixe: number; id: string }> = ({ a, estado, encaixe, id }) => {
  const [cx, cy] = PAINEL.c;
  const corVisor = estado < 0 ? "#f2b1a6" : estado > 0 ? "#bfe3b0" : "#e9f1ea";
  return (
    <g transform={`translate(${cx} ${cy})`} filter="url(#t2)">
      <ellipse cx={8} cy={188} rx={110} ry={12} fill={L} opacity={0.12} />
      <rect x={-12} y={140} width={24} height={50} fill="#8f969f" {...st(3.4)} />
      <rect x={-130} y={-170} width={260} height={320} rx={26} fill="#d8dde3" {...st()} />
      <rect x={-112} y={-152} width={224} height={52} rx={12} fill="#55606e" {...st(3.4)} />
      <text x={0} y={-114} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#fffaf0" letterSpacing={3}>SENHA</text>
      <rect x={-100} y={-82} width={200} height={62} rx={12} fill={corVisor} {...st(3.4)} />
      <text x={0} y={-36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={estado < 0 ? COR.verm : estado > 0 ? "#3f7a52" : "#55606e"} letterSpacing={6}>
        {estado > 0 ? "✓" : estado < 0 ? "✗" : "• • •"}
      </text>
      {/* fenda em coração */}
      <g transform="translate(0 40)">
        <path d={coracaoD(48)} fill="#2e2a2a" {...st()} />
        <path d={coracaoD(40)} fill="none" stroke="#6b7280" strokeWidth={3} />
        {encaixe > 0.01 && <g opacity={f1(c01(encaixe * 3))}><path d={coracaoD(42 * mix(0.6, 1, encaixe))} fill={COR.verm} {...st(3)} /></g>}
        {estado > 0 && <Glow id={`${id}pg`} rx={110} ry={90} cor="#fff3c4" op={0.6 + 0.2 * Math.sin(a * 8)} miolo={0.3} />}
      </g>
    </g>
  );
};

// ================================================================== CARRO NA CHUVA (de frente) + RUA DO HOSPITAL
/** Coordenadas LOCAIS do carro (origem = chão, no meio). Para-brisa: trapézio. */
export const CARRO = {
  vidro: { y0: -650, y1: -330, xb: 380, xt: 300 },
  motorista: { x: 168, pes: -214, s: 1.45 },
  volante: { x: 168, y: -372, r: 86 },
  limp: [{ piv: [-290, -338] as Pt, comp: 300 }, { piv: [70, -338] as Pt, comp: 300 }],
} as const;
const vidroD = () => {
  const { y0, y1, xb, xt } = CARRO.vidro;
  return `M${-xb + 22} ${y1} L${xb - 22} ${y1} Q${xb} ${y1} ${xb - 4} ${y1 - 22} L${xt + 4} ${y0 + 22} Q${xt} ${y0} ${xt - 22} ${y0} L${-xt + 22} ${y0} Q${-xt} ${y0} ${-xt - 4} ${y0 + 22} L${-xb + 4} ${y1 - 22} Q${-xb} ${y1} ${-xb + 22} ${y1} Z`;
};
/** ângulo do limpador (graus a partir do eixo +x, subindo): 4 = deitado pra direita … 98 = em pé */
const T_LIMP = 1.3, ANG0 = 4, ANG1 = 98;
export const angLimpador = (a: number) => ANG0 + (ANG1 - ANG0) * (0.5 - 0.5 * Math.cos((2 * Math.PI * a) / T_LIMP));
/** tempo desde que o limpador passou por um ponto (ou ciclo próprio se fora do alcance) */
const idadeGota = (a: number, p: Pt, i: number) => {
  const dd = CARRO.limp.map((l) => Math.hypot(p[0] - l.piv[0], l.piv[1] - p[1]));
  const lim = dd[0] < CARRO.limp[0].comp - 8 && (dd[1] >= CARRO.limp[1].comp - 8 || p[0] < -110) ? CARRO.limp[0] : CARRO.limp[1];
  const dx = p[0] - lim.piv[0], dy = lim.piv[1] - p[1];
  const d = Math.hypot(dx, dy);
  const phi = (Math.atan2(dy, dx) * 180) / Math.PI; // 0 = pra direita, 90 = pra cima
  if (d > lim.comp - 8 || phi < ANG0 + 1 || phi > ANG1 - 1) { const per = 1.2 + hs(i, 9); return ((a + hs(i, 8) * per) % per + per) % per; }
  const v = (phi - ANG0) / (ANG1 - ANG0);
  const t1 = (T_LIMP / (2 * Math.PI)) * Math.acos(1 - 2 * v), t2 = T_LIMP - t1;
  const u = ((a % T_LIMP) + T_LIMP) % T_LIMP;
  const ult = u < t1 ? t2 - T_LIMP : u < t2 ? t1 : t2;
  return u - ult;
};
export type CarroProps = {
  a: number; id: string;
  /** 0..1 luz dourada (oração atendida) */
  ouro?: number;
  /** 0..1 reflexo vermelho do semáforo/hospital */
  verm?: number;
  /** props do Carneiro motorista */
  car?: Partial<CasalProps>;
  /** gotas no vidro (1 = chovendo) */
  chuva?: number;
};
/** Carrinho de frente (largura ≈ 900, altura ≈ 700), parado. Dentro: Carneiro ao volante. Limpador indo e voltando, gotas no vidro. */
export const CarroChuva: React.FC<CarroProps> = ({ a, id, ouro = 0, verm = 0.6, car = {}, chuva = 1 }) => {
  const V = CARRO.vidro, M = CARRO.motorista, VO = CARRO.volante;
  const corpo = mixCor("#e3a94b", "#f0bf5c", ouro);
  const corpoE = mixCor("#bf8634", "#d79f3f", ouro);
  const interior = mixCor("#23263b", "#6b4a2a", ouro);
  const gotaCor = mixCor("#cfe6f5", OURO.claro, ouro);
  const ang = angLimpador(a);
  const cm = { id: `${id}cn`, expr: "triste" as const, maoE: [-46, -122] as Pt, maoD: [46, -122] as Pt, orelha: 0.7, ...car };
  return (
    <g>
      <defs><clipPath id={`${id}vd`}><path d={vidroD()} /></clipPath></defs>
      <g filter="url(#t2)">
        {/* sombra no chão molhado */}
        <ellipse cx={0} cy={8} rx={470} ry={26} fill={L} opacity={0.25} />
        {/* pneus */}
        {[-1, 1].map((l) => <rect key={l} x={l * 330 - 62} y={-110} width={124} height={118} rx={30} fill="#2c2a30" {...st()} />)}
        {/* teto + colunas */}
        <path d={`M${-V.xt - 30} ${V.y0 + 10} Q${-V.xt - 20} ${V.y0 - 44} ${-V.xt + 40} ${V.y0 - 46} L${V.xt - 40} ${V.y0 - 46} Q${V.xt + 20} ${V.y0 - 44} ${V.xt + 30} ${V.y0 + 10} L${V.xb + 40} ${V.y1} L${-V.xb - 40} ${V.y1} Z`} fill={corpo} {...st()} />
        {/* retrovisores */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * (V.xb + 70)} ${V.y1 - 40})`}>
            <path d={`M${-l * 40} 10 L${-l * 8} 6`} stroke={L} strokeWidth={10} strokeLinecap="round" />
            <ellipse rx={44} ry={30} fill={corpo} {...st()} />
            <ellipse cx={l * 4} rx={28} ry={18} fill={mixCor("#5a6a8a", "#f7d98a", ouro)} {...st(3)} />
          </g>
        ))}
        {/* capô + frente */}
        <path d={`M${-V.xb - 40} ${V.y1} L${V.xb + 40} ${V.y1} C${V.xb + 80} ${V.y1 + 10} 450 -300 452 -250 L456 -120 C456 -90 440 -76 410 -76 L-410 -76 C-440 -76 -456 -90 -456 -120 L-452 -250 C-450 -300 ${-V.xb - 80} ${V.y1 + 10} ${-V.xb - 40} ${V.y1} Z`} fill={corpo} {...st()} />
        <path d="M-400 -300 C-200 -318 200 -318 400 -300" stroke={corpoE} strokeWidth={4} fill="none" opacity={0.7} />
        <path d="M-380 -322 C-200 -336 0 -338 120 -334" stroke="#fff6dc" strokeWidth={7} fill="none" opacity={0.45} strokeLinecap="round" />
        {/* faróis (apagados) */}
        {[-1, 1].map((l) => (
          <g key={l} transform={`translate(${l * 320} -214)`}>
            <circle r={58} fill={mixCor("#e9eef2", "#fff3c4", ouro)} {...st()} />
            <circle r={36} fill="none" stroke={L} strokeWidth={2.6} opacity={0.35} />
            <circle cx={-16} cy={-18} r={11} fill="#fff" opacity={0.8} />
          </g>
        ))}
        {/* grade + placa */}
        <rect x={-150} y={-250} width={300} height={74} rx={30} fill="#3a3540" {...st()} />
        {[-100, -50, 0, 50, 100].map((xx) => <path key={xx} d={`M${xx} -238 L${xx} -188`} stroke="#6b6672" strokeWidth={5} strokeLinecap="round" />)}
        <rect x={-460} y={-156} width={920} height={56} rx={26} fill={corpoE} {...st()} />
        <rect x={-96} y={-150} width={192} height={46} rx={8} fill="#f4f1ea" {...st(3.4)} />
        <text x={0} y={-114} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#3a3540" letterSpacing={3}>BÍB·3P4</text>
      </g>
      {/* ---------- para-brisa: dentro do carro ---------- */}
      <path d={vidroD()} fill={interior} />
      <g clipPath={`url(#${id}vd)`}>
        {/* encostos */}
        <g filter="url(#t2)">
          <rect x={-250} y={-600} width={170} height={150} rx={40} fill={mixCor("#3a3f5c", "#8a6a44", ouro)} {...st(3.4)} />
          <rect x={-232} y={-450} width={134} height={160} rx={20} fill={mixCor("#3a3f5c", "#8a6a44", ouro)} {...st(3.4)} />
          <rect x={M.x - 100} y={-620} width={200} height={170} rx={44} fill={mixCor("#3a3f5c", "#8a6a44", ouro)} {...st(3.4)} />
        </g>
        {ouro > 0.01 && <Glow id={`${id}ig`} cx={M.x - 20} cy={-520} rx={360} ry={260} cor={OURO.luz} op={0.85 * ouro} miolo={0.35} />}
        {/* Carneiro ao volante */}
        <g transform={`translate(${M.x} ${M.pes}) scale(${M.s})`} filter="url(#t2)">
          <Carneiro {...cm} camada="corpo" sombra={false} />
        </g>
        {/* volante */}
        <g transform={`translate(${VO.x} ${VO.y})`} filter="url(#t2)">
          <ellipse rx={VO.r} ry={VO.r * 0.62} fill="none" stroke={L} strokeWidth={26} />
          <ellipse rx={VO.r} ry={VO.r * 0.62} fill="none" stroke="#4a4552" strokeWidth={16} />
          <path d="M-30 20 L30 20 L18 50 L-18 50 Z" fill="#4a4552" {...st(3.4)} />
        </g>
        <g transform={`translate(${M.x} ${M.pes}) scale(${M.s})`} filter="url(#t2)">
          <Carneiro {...cm} camada="bracos" sombra={false} />
        </g>
        {/* painel */}
        <path d={`M${-V.xb} ${V.y1 + 4} L${-V.xb} ${V.y1 - 30} C-200 ${V.y1 - 44} 200 ${V.y1 - 44} ${V.xb} ${V.y1 - 30} L${V.xb} ${V.y1 + 4} Z`} fill={mixCor("#2f2b36", "#5b4430", ouro)} stroke={L} strokeWidth={4} filter="url(#t2)" />
        {/* reflexo vermelho (semáforo/hospital) */}
        {verm > 0.01 && <rect x={-400} y={-700} width={800} height={400} fill="#ff4a3a" opacity={0.16 * verm * (1 - ouro)} style={{ mixBlendMode: "screen" }} />}
        {/* reflexo do vidro */}
        <path d="M-260 -640 L-150 -640 L-330 -340 L-400 -340 Z" fill="#ffffff" opacity={0.07} />
        <path d="M200 -640 L240 -640 L90 -340 L50 -340 Z" fill="#ffffff" opacity={0.06} />
        {/* gotas no vidro */}
        {chuva > 0.01 && Array.from({ length: 90 }, (_, i) => {
          const p: Pt = [mix(-V.xb + 20, V.xb - 20, hs(i, 11)), mix(V.y0 + 16, V.y1 - 34, hs(i, 12))];
          const idade = idadeGota(a, p, i);
          const atraso = 0.06 + 0.7 * hs(i, 13);
          const k = c01((idade - atraso) / 0.25) * chuva;
          if (k <= 0.02) return null;
          const r = (5 + 8 * hs(i, 14)) * (0.5 + 0.5 * k);
          const escorre = hs(i, 15) > 0.82 ? c01((idade - atraso - 0.3) / 0.9) * 40 : 0;
          return (
            <g key={i} transform={`translate(${f1(p[0])} ${f1(p[1] + escorre)})`}>
              {escorre > 1 && <path d={`M0 0 L0 ${f1(-escorre)}`} stroke={gotaCor} strokeWidth={r * 0.6} opacity={0.45} strokeLinecap="round" />}
              <ellipse rx={f1(r)} ry={f1(r * 1.15)} fill={gotaCor} opacity={0.55} stroke={L} strokeWidth={1.6} />
              <circle cx={f1(-r * 0.3)} cy={f1(-r * 0.35)} r={f1(r * 0.28)} fill="#fff" opacity={0.85} />
            </g>
          );
        })}
      </g>
      {/* contorno do para-brisa */}
      <path d={vidroD()} fill="none" stroke={L} strokeWidth={5} filter="url(#t2)" />
      {/* limpadores */}
      {CARRO.limp.map((lim, j) => {
        const g = (ang * Math.PI) / 180;
        const fim: Pt = [lim.piv[0] + Math.cos(g) * lim.comp, lim.piv[1] - Math.sin(g) * lim.comp];
        return (
          <g key={j} filter="url(#t2)" clipPath={`url(#${id}vd)`}>
            <path d={`M${lim.piv[0]} ${lim.piv[1]} L${f1(fim[0])} ${f1(fim[1])}`} stroke={L} strokeWidth={14} strokeLinecap="round" />
            <path d={`M${lim.piv[0]} ${lim.piv[1]} L${f1(fim[0])} ${f1(fim[1])}`} stroke="#3a3540" strokeWidth={7} strokeLinecap="round" />
            <circle cx={lim.piv[0]} cy={lim.piv[1]} r={11} fill="#3a3540" stroke={L} strokeWidth={3.4} />
          </g>
        );
      })}
    </g>
  );
};

/** chuva diagonal (coords de tela); `ouro` 0..1 deixa a chuva dourada */
export const Chuva: React.FC<{ a: number; n?: number; ouro?: number; op?: number; seed?: number; comp?: number; vel?: number }> = ({ a, n = 90, ouro = 0, op = 0.6, seed = 1, comp = 70, vel = 1500 }) => {
  const cor = mixCor("#c9dcef", OURO.claro, ouro);
  return (
    <g stroke={cor} strokeLinecap="round" opacity={op}>
      {Array.from({ length: n }, (_, i) => {
        const x0 = -300 + hs(i, seed) * 1700, ph = hs(i, seed + 2);
        const y = ((a * vel * (0.8 + 0.4 * hs(i, seed + 3)) + ph * 2400) % 2400) - 300;
        const x = x0 - y * 0.18;
        return <path key={i} d={`M${f1(x)} ${f1(y)} l${f1(-comp * 0.18)} ${comp}`} strokeWidth={2.4 + 1.6 * hs(i, seed + 4)} />;
      })}
    </g>
  );
};

/** rua à noite em frente ao hospital (coords de tela): prédio com letreiro HOSPITAL e cruz vermelha, semáforo vermelho à esquerda, chão molhado com poças. */
export const RuaHospital: React.FC<{ a: number; id: string; ouro?: number; chao?: number }> = ({ a, id, ouro = 0, chao = 1500 }) => {
  const pisca = 0.85 + 0.15 * Math.sin(a * 9) * Math.sin(a * 3.1);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={-300} x2={0} y2={chao} gradientUnits="userSpaceOnUse">
          <stop offset={0} stopColor="#151a30" />
          <stop offset={0.7} stopColor="#2b3354" />
          <stop offset={1} stopColor="#3b4366" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={chao + 400} fill={`url(#${id}ceu)`} />
      {ouro > 0.01 && <Glow id={`${id}cg`} cx={560} cy={200} rx={700} ry={700} cor="#ffe9a8" op={0.6 * ouro} miolo={0.25} />}
      {/* prédios ao fundo */}
      <g filter="url(#t2)">
        <rect x={-120} y={560} width={300} height={chao - 560} fill="#323a5a" stroke="#1d2238" strokeWidth={3} />
        {[0, 1, 2, 3, 4].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-60 + c * 110} y={620 + r * 120} width={60} height={70} rx={6} fill={(r + c) % 3 ? "#f2d58a" : "#454e72"} opacity={0.75} />))}
        {/* hospital */}
        <rect x={360} y={380} width={820} height={chao - 380} fill="#e8e4dc" {...st()} />
        <rect x={360} y={380} width={820} height={chao - 380} fill="#5a6896" opacity={0.55} />
        {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2, 3].map((c) => (
          <rect key={`${r}${c}`} x={420 + c * 180} y={560 + r * 130} width={110} height={80} rx={8} fill={(r * 4 + c) % 5 === 1 ? "#45507a" : "#f6e3a6"} stroke={L} strokeWidth={3} opacity={0.9} />
        )))}
        {/* letreiro com a cruz vermelha */}
        <rect x={430} y={410} width={480} height={110} rx={20} fill="#f6f1e7" {...st()} />
        <text x={720} y={488} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={66} fill={COR.verm} letterSpacing={3}>HOSPITAL</text>
        <g transform="translate(490 465)">
          <path d="M-12 -38 L12 -38 L12 -12 L38 -12 L38 12 L12 12 L12 38 L-12 38 L-12 12 L-38 12 L-38 -12 L-12 -12 Z" fill="#e5463a" {...st(3.4)} />
        </g>
      </g>
      <Glow id={`${id}hg`} cx={640} cy={465} rx={420} ry={200} cor="#ff6a55" op={0.42 * pisca * (1 - ouro)} miolo={0.3} />
      {/* semáforo vermelho */}
      <g filter="url(#t2)">
        <rect x={136} y={700} width={22} height={chao - 700} fill="#3a3540" {...st(3.4)} />
        <rect x={98} y={500} width={98} height={240} rx={22} fill="#2c2a30" {...st()} />
        <circle cx={147} cy={556} r={30} fill="#ff4a3a" {...st(3.4)} />
        <circle cx={147} cy={622} r={30} fill="#5a4a2a" {...st(3.4)} />
        <circle cx={147} cy={688} r={30} fill="#2f4a36" {...st(3.4)} />
      </g>
      <Glow id={`${id}sg`} cx={147} cy={556} rx={190} ry={190} cor="#ff4a3a" op={0.75 * (1 - ouro)} miolo={0.2} />
      {/* chão molhado + poças com o reflexo vermelho */}
      <rect x={-400} y={chao} width={1880} height={900} fill="#2a2f45" />
      <path d={`M-400 ${chao} L1480 ${chao}`} stroke={L} strokeWidth={4} />
      <ellipse cx={150} cy={chao + 120} rx={240} ry={34} fill="#ff5a48" opacity={0.3 * (1 - ouro)} />
      <ellipse cx={760} cy={chao + 170} rx={300} ry={30} fill="#ff8a6a" opacity={0.18 * (1 - ouro)} />
      <ellipse cx={540} cy={chao + 140} rx={420} ry={40} fill={OURO.claro} opacity={0.4 * ouro} />
      {Array.from({ length: 14 }, (_, i) => {
        const per = 0.6 + 0.4 * hs(i, 21), u = (((a + hs(i, 22) * per) % per) / per);
        const x = -200 + hs(i, 23) * 1500, y = chao + 30 + hs(i, 24) * 300;
        return <ellipse key={i} cx={f1(x)} cy={f1(y)} rx={f1(8 + 40 * u)} ry={f1(3 + 10 * u)} fill="none" stroke={mixCor("#c9dcef", OURO.claro, ouro)} strokeWidth={2.4} opacity={f1(0.6 * (1 - u))} />;
      })}
    </g>
  );
};

// ================================================================== CAFÉ DE DIA
export const CAFE = { mesa: [540, 1290] as Pt, ela: [300, 1330] as Pt, ele: [790, 1330] as Pt, s: 2.0 } as const;
/** fundo do café de dia (parede, janela grande com a rua clara, plantinha, luminária) */
export const CafeFundo: React.FC<{ a: number; id: string }> = ({ a, id }) => (
  <g>
    <rect x={-400} y={-400} width={1880} height={2720} fill="#f1dfbd" />
    <g filter="url(#t2)">
      {/* janela */}
      <rect x={70} y={330} width={940} height={640} rx={18} fill="#cfe6ee" {...st()} />
      <rect x={70} y={330} width={940} height={640} rx={18} fill="none" stroke="#a8703f" strokeWidth={22} />
      <path d="M540 340 L540 960 M80 650 L1000 650" stroke="#a8703f" strokeWidth={16} />
      <g opacity={0.7}>
        <Nuvem2 x={250 + 10 * Math.sin(a * 0.3)} y={430} s={0.8} cor="#fffaf0" linha="#9bb7c2" sw={3} />
        <Nuvem2 x={800} y={470} s={0.6} cor="#fffaf0" linha="#9bb7c2" sw={3} espelha />
        <rect x={120} y={760} width={160} height={200} fill="#e8c89a" stroke="#9bb7c2" strokeWidth={3} />
        <rect x={300} y={700} width={200} height={260} fill="#f3d6b0" stroke="#9bb7c2" strokeWidth={3} />
        <rect x={600} y={740} width={170} height={220} fill="#e3b99a" stroke="#9bb7c2" strokeWidth={3} />
        <rect x={800} y={680} width={190} height={280} fill="#f0dcc0" stroke="#9bb7c2" strokeWidth={3} />
      </g>
      <path d="M90 350 L300 350 L120 960 L90 960 Z" fill="#fff" opacity={0.18} />
      {/* toldo listrado */}
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${40 + i * 100} 260 L${140 + i * 100} 260 L${140 + i * 100} 320 Q${90 + i * 100} 344 ${40 + i * 100} 320 Z`} fill={i % 2 ? "#fffaf0" : "#3f7a52"} {...st(3.4)} />)}
      {/* lambri */}
      <rect x={-400} y={1000} width={1880} height={600} fill="#c99363" />
      <path d="M-400 1000 L1480 1000" stroke={L} strokeWidth={4} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-40 + i * 90} 1010 L${-40 + i * 90} 1600`} stroke={L} strokeWidth={2.6} opacity={0.3} />)}
      {/* plantinha */}
      <g transform="translate(990 1000)">
        <path d="M-50 0 L50 0 L38 -90 L-38 -90 Z" fill="#c96a52" {...st()} transform="translate(0 0) scale(1 -1) translate(0 0)" />
        {[-40, -14, 12, 36].map((x, i) => <path key={i} d={`M0 -86 C${x} -150 ${x * 1.6} -190 ${x * 1.2} -240`} stroke="#5f8a4e" strokeWidth={10} fill="none" strokeLinecap="round" />)}
        {[-40, -14, 12, 36].map((x, i) => <ellipse key={i} cx={x * 1.2} cy={-240} rx={22} ry={36} fill="#7fae6a" {...st(3)} transform={`rotate(${x} ${x * 1.2} -240)`} />)}
      </g>
    </g>
    <Glow id={`${id}sol`} cx={300} cy={600} rx={600} ry={500} cor="#fff4d6" op={0.5} miolo={0.3} />
  </g>
);
/** mesa redonda com toalha (coords de tela, CAFE.mesa = centro do tampo) + 2 xícaras */
export const MesaCafe: React.FC<{ a: number; vapor?: number }> = ({ a, vapor = 1 }) => {
  const [mx, my] = CAFE.mesa;
  return (
    <g filter="url(#t2)">
      <path d={`M${mx - 420} ${my} L${mx - 440} 1700 L${mx + 440} 1700 L${mx + 420} ${my} Z`} fill="#f6f1e7" {...st()} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${mx - 300 + i * 100} ${my + 50} L${mx - 310 + i * 102} 1690`} stroke="#d8604a" strokeWidth={14} opacity={0.45} />)}
      <ellipse cx={mx} cy={my} rx={430} ry={52} fill="#fffaf0" {...st()} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${mx + l * 170} ${my - 8})`}>
          <ellipse cx={0} cy={6} rx={54} ry={12} fill="#e9e2d2" {...st(3.4)} />
          <path d="M-36 -48 L36 -48 L30 0 C20 8 -20 8 -30 0 Z" fill={l < 0 ? "#f2a18f" : "#8cc4c8"} {...st(3.6)} />
          <path d={`M${l * 34} -38 C${l * 58} -38 ${l * 58} -10 ${l * 30} -12`} fill="none" {...st(3.6)} />
          <ellipse cx={0} cy={-48} rx={36} ry={8} fill="#7b4a35" {...st(3)} />
          {[0, 1].map((k) => {
            const u = ((a * 0.7 + k * 0.5 + (l > 0 ? 0.25 : 0)) % 1);
            return <path key={k} d={`M${-8 + k * 16} ${-60 - 60 * u} q10 -14 0 -28`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7 * vapor * Math.sin(Math.PI * u)} />;
          })}
        </g>
      ))}
    </g>
  );
};

// ================================================================== CELULAR (tela com conteúdo livre) e BALÃO
/** celular de pé (origem = centro), tela com conteúdo `children` desenhado em coords da tela (0,0 = centro, larg × alt da tela) */
export const CelularGrande: React.FC<{ w: number; h: number; id: string; brilho?: number; children?: React.ReactNode }> = ({ w, h, id, brilho = 0, children }) => {
  const b = w * 0.06, r = w * 0.14;
  const tw = w - 2 * b, th = h - 2 * b - w * 0.08;
  return (
    <g>
      {brilho > 0.01 && <Glow id={`${id}bg`} rx={w * 1.1} ry={h * 0.8} cor={OURO.luz} op={0.6 * brilho} miolo={0.35} />}
      <g filter="url(#t2)">
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2c2a30" stroke={L} strokeWidth={Math.max(3, w * 0.012)} />
        <rect x={-tw / 2} y={-th / 2 + w * 0.02} width={tw} height={th} rx={r * 0.6} fill="#fffaf0" />
      </g>
      <defs><clipPath id={`${id}tl`}><rect x={-tw / 2} y={-th / 2 + w * 0.02} width={tw} height={th} rx={r * 0.6} /></clipPath></defs>
      <g clipPath={`url(#${id}tl)`}><g transform={`translate(0 ${w * 0.02})`}>{children}</g></g>
      <rect x={-w * 0.12} y={-h / 2 + b * 0.35} width={w * 0.24} height={b * 0.4} rx={b * 0.2} fill="#141216" />
    </g>
  );
};
/** balão de fala (origem = centro), cauda até `cauda` (relativo) */
export const BalaoFala8: React.FC<{ w: number; h: number; cauda: Pt; children?: React.ReactNode }> = ({ w, h, cauda, children }) => {
  const [cx, cy] = cauda;
  const bx = Math.max(-w / 2 + 50, Math.min(w / 2 - 50, cx * 0.4));
  return (
    <g filter="url(#tintaFixa)">
      <path d={`M${-w / 2 + 40} ${-h / 2} L${w / 2 - 40} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 40} L${w / 2} ${h / 2 - 40} Q${w / 2} ${h / 2} ${w / 2 - 40} ${h / 2} L${bx + 34} ${h / 2} L${cx} ${cy} L${bx - 22} ${h / 2} L${-w / 2 + 40} ${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 40} L${-w / 2} ${-h / 2 + 40} Q${-w / 2} ${-h / 2} ${-w / 2 + 40} ${-h / 2} Z`}
        fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
      {children}
    </g>
  );
};

void Morro2; void Tufos;
