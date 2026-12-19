// Curto 09 — ELENCO só do MÓDULO ITEM 3 ("Três: a mentira pequena." · Ananias, At 5:3). ids SVG com prefixo "m9".
//   SalaMentira (parede quente + lambri + assoalho + abajur) · Mentirinha (papelzinho-bichinho "SÓ UMA MENTIRINHA")
//   DefsItem3 (filtro de silhueta p/ sombra projetada) · NotasAssobio · CarimboNumero (o "3" que cai e voa pro rastreador)
//   ANANIAS2 · SacoMoedas · PilhaOferta · FundoPortico (Pórtico de Salomão, de dia) · RaioXCoracao (o coração que enche de fumaça)
// Estilo Mascote v2: linha marrom #3b2416 (4), cor chapada, url(#t2) no que é desenhado ao vivo; brilhos com Glow (sem blur pequeno).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { PELE, PEDRO2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Nuvem2, Vila2 } from "../../estilo/v2/cenario2";
import { Coluna, Piso } from "../08-oracao-rapida/elenco_templo";
import { coracaoD } from "../08-oracao-rapida/elenco_final";
import { Cintila } from "../05-celular-na-cama/elenco_terceiro";
import { BRASA } from "./comum";
import type { Pt } from "./comum";

// ------------------------------------------------------------------ utilidades
const L = "#3b2416";
const LONGE = "#8a6c58";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
const cor = (c1: string, c2: string, t: number) => {
  const h = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(mix(h(c1, i), h(c2, i), c01(t))).toString(16).padStart(2, "0")).join("");
};
const ROXO_F = "#3b2d55", ROXO_L = "#6d4f9c", ROXO_A = "#7a55c0", LUA = "#f7e9bf";

// ================================================================== DEFS
/** filtro de silhueta (sombra projetada na parede): pinta tudo de uma cor só. Ponha uma vez no início da cena. */
export const DefsItem3: React.FC = () => (
  <defs>
    <filter id="m9sil" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
      <feFlood floodColor="#3a2340" floodOpacity={1} />
      <feComposite in2="SourceAlpha" operator="in" />
    </filter>
  </defs>
);

// ================================================================== SALA (close do Carneiro)
/** onde a parede encontra o assoalho (tela) */
export const SALA = { rodape: 1360, lambri: 1110, abajur: [128, 1112] as Pt, mesinha: { x0: 18, x1: 250, y: 1236 } } as const;

/**
 * Sala à noite em tela cheia (com sangria): papel de parede creme-dourado listrado com estrelinhas, quadrinho, lambri, rodapé,
 * assoalho; mesinha com ABAJUR aceso na frente-esquerda (a luz que projeta a sombra). `frio` 0..1 tinge tudo de roxo (o diabo
 * ganhou espaço); `pisca` 0..1 faz a lâmpada tremer. `parte`: "fundo" (parede+chão) | "frente" (mesinha+abajur, por cima do personagem).
 */
export const SalaMentira: React.FC<{ a: number; frio?: number; pisca?: number; parte?: "fundo" | "frente"; id?: string }> = ({ a, frio = 0, pisca = 0, parte = "fundo", id = "m9sl" }) => {
  const fr = c01(frio);
  const tremeLuz = 1 - 0.35 * c01(pisca) * (0.5 + 0.5 * Math.sin(a * 47)) * (0.5 + 0.5 * Math.sin(a * 13.3));
  const { rodape: R, lambri: LB, abajur: AB, mesinha: MS } = SALA;
  if (parte === "frente") {
    return (
      <g>
        <g filter="url(#t2)" strokeLinejoin="round">
          {/* mesinha redonda (só o tampo e um pé aparecem, cortada na esquerda) */}
          <path d={`M${MS.x1 - 30} ${MS.y + 22} L${MS.x1 - 44} 1560 L${MS.x1 - 70} 1560 L${MS.x1 - 60} ${MS.y + 22} Z`} fill="#8a5230" stroke={L} strokeWidth={4} />
          <path d={`M-120 ${MS.y + 26} L-120 1560 L-90 1560 L-90 ${MS.y + 26} Z`} fill="#8a5230" stroke={L} strokeWidth={4} />
          <ellipse cx={(MS.x0 + MS.x1) / 2 - 60} cy={MS.y + 14} rx={(MS.x1 - MS.x0) / 2 + 70} ry={22} fill="#b97c4c" stroke={L} strokeWidth={4} />
          <ellipse cx={(MS.x0 + MS.x1) / 2 - 60} cy={MS.y + 6} rx={(MS.x1 - MS.x0) / 2 + 70} ry={18} fill="#c98d5a" stroke={L} strokeWidth={4} />
          {/* livrinho em cima */}
          <path d={`M${MS.x1 - 70} ${MS.y + 2} l60 -8 l6 14 l-60 8 Z`} fill="#4f7397" stroke={L} strokeWidth={3.4} />
          {/* pé do abajur */}
          <path d={`M${AB[0] - 40} ${MS.y + 4} C${AB[0] - 38} ${MS.y - 16} ${AB[0] + 38} ${MS.y - 16} ${AB[0] + 40} ${MS.y + 4} Z`} fill="#c18a33" stroke={L} strokeWidth={4} />
          <path d={`M${AB[0]} ${MS.y - 10} L${AB[0]} ${AB[1] + 60}`} stroke={L} strokeWidth={9} strokeLinecap="round" />
          <path d={`M${AB[0]} ${MS.y - 10} L${AB[0]} ${AB[1] + 60}`} stroke="#d9a640" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={AB[0]} cy={MS.y - 70} rx={30} ry={44} fill="#e8b86b" stroke={L} strokeWidth={4} />
          <path d={`M${AB[0] - 12} ${MS.y - 96} q-6 22 0 44`} stroke="#fff1c4" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          {/* cúpula (tronco de cone), acesa por dentro */}
          <path d={`M${AB[0] - 58} ${AB[1] + 62} L${AB[0] - 34} ${AB[1] - 34} L${AB[0] + 34} ${AB[1] - 34} L${AB[0] + 58} ${AB[1] + 62} Z`} fill={cor("#f3dfb0", "#fff4cf", tremeLuz)} stroke={L} strokeWidth={4} />
          <path d={`M${AB[0] - 48} ${AB[1] + 50} L${AB[0] + 48} ${AB[1] + 50}`} stroke="#e0a84a" strokeWidth={5} />
          <path d={`M${AB[0] - 26} ${AB[1] - 18} L${AB[0] - 40} ${AB[1] + 40}`} stroke="#fffaf0" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
        </g>
        <Glow id={`${id}ab`} cx={AB[0]} cy={AB[1] + 10} rx={120} cor="#fff1c4" op={0.75 * tremeLuz} />
        {fr > 0.01 && <rect x={-400} y={MS.y - 200} width={700} height={500} fill="#2a2147" opacity={0.18 * fr} style={{ mixBlendMode: "multiply" }} />}
      </g>
    );
  }
  return (
    <g>
      {/* parede */}
      <rect x={-400} y={-400} width={1880} height={R + 400} fill="#e6c48e" />
      <g opacity={0.5}>{Array.from({ length: 26 }, (_, i) => <rect key={i} x={-400 + i * 72} y={-400} width={26} height={LB + 400} fill="#d8b277" />)}</g>
      <g opacity={0.55}>
        {Array.from({ length: 26 }, (_, i) => (
          <path key={i} d="M0 -7 Q1.3 -1.3 7 0 Q1.3 1.3 0 7 Q-1.3 1.3 -7 0 Q-1.3 -1.3 0 -7 Z" transform={`translate(${-364 + i * 72} ${160 + (i % 2) * 280}) scale(1.1)`} fill="#f3dcae" />
        ))}
      </g>
      {/* quadrinho na parede (ovelhinha no pasto) — à esquerda, longe da sombra grande */}
      <g filter="url(#t2)" strokeLinejoin="round" transform="translate(-776 -40)">
        <rect x={812} y={560} width={150} height={190} rx={6} fill="#a8693f" stroke={L} strokeWidth={4} />
        <rect x={830} y={578} width={114} height={154} rx={3} fill="#cfe6ef" stroke={L} strokeWidth={3} />
        <path d="M830 690 C870 670 910 676 944 664 L944 732 L830 732 Z" fill="#a7c98a" stroke={L} strokeWidth={2.6} />
        <ellipse cx={884} cy={690} rx={20} ry={14} fill="#fffaf0" stroke={L} strokeWidth={2.6} />
        <circle cx={898} cy={682} r={8} fill="#fffaf0" stroke={L} strokeWidth={2.4} />
        <path d="M887 560 L887 520 M887 520 L850 560 M887 520 L924 560" stroke={L} strokeWidth={2.6} fill="none" />
      </g>
      {/* lambri + rodapé */}
      <g filter="url(#t2)">
        <rect x={-400} y={LB} width={1880} height={R - LB} fill="#b97c4c" stroke={L} strokeWidth={4} />
        <path d={Array.from({ length: 33 }, (_, i) => `M${-400 + i * 58} ${LB + 20} L${-400 + i * 58} ${R - 28}`).join(" ")} stroke={L} strokeWidth={2.4} opacity={0.35} />
        <rect x={-400} y={LB - 14} width={1880} height={22} rx={4} fill="#f1e2c2" stroke={L} strokeWidth={4} />
        <rect x={-400} y={R - 30} width={1880} height={30} fill="#8a5230" stroke={L} strokeWidth={4} />
      </g>
      {/* assoalho */}
      <g filter="url(#t2)">
        <rect x={-400} y={R} width={1880} height={2320 - R} fill="#a8693f" stroke={L} strokeWidth={4} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y = R + 40 + i * (60 + i * 18);
          return <path key={i} d={`M-400 ${y} L1480 ${y}`} stroke={L} strokeWidth={2.6} opacity={0.35} />;
        })}
        {Array.from({ length: 14 }, (_, i) => {
          const y0 = R + 40 + (i % 6) * (60 + (i % 6) * 18);
          const x = -300 + ((i * 197) % 1500);
          return <path key={`j${i}`} d={`M${x} ${y0} l0 ${60 + (i % 6) * 18}`} stroke={L} strokeWidth={2.4} opacity={0.3} />;
        })}
      </g>
      {/* poça de luz quente do abajur na parede e no chão */}
      <Glow id={`${id}lq`} cx={AB[0] + 40} cy={AB[1] - 40} rx={720} ry={760} cor="#ffd98a" op={0.5 * tremeLuz * (1 - 0.5 * fr)} miolo={0.25} />
      <Glow id={`${id}lc`} cx={AB[0] + 260} cy={R + 140} rx={560} ry={160} cor="#ffd98a" op={0.35 * tremeLuz * (1 - 0.4 * fr)} />
      {/* frio roxo tomando o lado direito (onde a sombra cresce) */}
      {fr > 0.01 && (
        <g>
          <rect x={-400} y={-400} width={1880} height={2720} fill="#3b2d6a" opacity={0.2 * fr} style={{ mixBlendMode: "multiply" }} />
          <Glow id={`${id}fr`} cx={720} cy={720} rx={520} ry={640} cor={ROXO_A} op={0.28 * fr} />
        </g>
      )}
    </g>
  );
};

// ================================================================== MENTIRINHA (papelzinho-bichinho)
/**
 * O papelzinho "SÓ UMA / MENTIRINHA": bilhete creme com o canto dobrado, carinha fofa e perninhas. Origem = centro.
 * Tamanho ≈ 132×96 (s = 1). `mau` 0..1: os olhinhos viram brasa, o sorriso entorta e sai um fiapo de fumaça roxa.
 * `vira` espelha só a carinha (para olhar pro lado). Já traz url(#t2).
 */
export const Mentirinha: React.FC<{ a: number; mau?: number; s?: number; rot?: number; anda?: number; id?: string }> = ({ a, mau = 0, s = 1, rot = 0, anda = 0, id = "m9mt" }) => {
  const m = c01(mau);
  const pe = (l: number) => {
    const sw = Math.sin(a * 14 + (l > 0 ? Math.PI : 0)) * 6 * anda;
    return <path key={l} d={`M${l * 22} 44 L${f1(l * 24 + sw)} 62`} stroke={L} strokeWidth={4.4} strokeLinecap="round" />;
  };
  const respira = 1 + 0.025 * Math.sin(a * 5.2);
  return (
    <g transform={`rotate(${f1(rot)}) scale(${f1(s)} ${f1(s * respira)})`}>
      {m > 0.01 && <Glow id={`${id}g`} cx={0} cy={-10} rx={110} ry={90} cor={ROXO_A} op={0.45 * m} />}
      <g filter="url(#t2)" strokeLinejoin="round" strokeLinecap="round">
        {pe(-1)}{pe(1)}
        {[-1, 1].map((l) => <ellipse key={`p${l}`} cx={f1(l * 25 + Math.sin(a * 14 + (l > 0 ? Math.PI : 0)) * 6 * anda)} cy={63} rx={9} ry={5} fill={L} />)}
        {/* sombra do bilhete */}
        <path d="M-60 -40 L44 -46 L66 -24 L62 44 L-58 48 Z" fill={L} opacity={0.18} transform="translate(5 7)" />
        {/* bilhete */}
        <path d="M-60 -40 L44 -46 L66 -24 L62 44 L-58 48 Z" fill={cor("#fbf3dc", "#e9dcc4", m * 0.5)} stroke={L} strokeWidth={4} />
        {/* canto dobrado */}
        <path d="M44 -46 L46 -22 L66 -24 Z" fill="#e6d7b5" stroke={L} strokeWidth={3.4} />
        {/* linhas do papel */}
        <path d="M-48 -12 L50 -16 M-48 40 L50 36" stroke="#9fb4d8" strokeWidth={2} opacity={0.6} />
        {/* carinha (em cima do texto) */}
        <g transform="translate(-2 -28)">
          {m < 0.5 ? (
            <g>
              <circle cx={-14} cy={0} r={4.6} fill={L} /><circle cx={14} cy={-1} r={4.6} fill={L} />
              <circle cx={-15.4} cy={-1.6} r={1.5} fill="#fff" /><circle cx={12.6} cy={-2.6} r={1.5} fill="#fff" />
              <path d="M-6 6 q6 5 12 0" stroke={L} strokeWidth={2.8} fill="none" />
              <ellipse cx={-25} cy={6} rx={5} ry={3} fill="#f4a9a0" opacity={0.8} /><ellipse cx={25} cy={5} rx={5} ry={3} fill="#f4a9a0" opacity={0.8} />
            </g>
          ) : (
            <g>
              {[-1, 1].map((l) => (
                <g key={l} transform={`translate(${l * 14} 0) scale(${l} 1)`}>
                  <path d="M-9 2 Q0 -4 9 -6 Q10 3 3 5 Q-5 6 -9 2 Z" fill={BRASA} stroke={L} strokeWidth={2.4} />
                  <circle cx={2} cy={0} r={1.6} fill="#ffd98a" />
                </g>
              ))}
              <path d="M-12 6 Q0 15 14 3 Q2 9 -12 6 Z" fill={LUA} stroke={L} strokeWidth={2.2} />
            </g>
          )}
        </g>
        <text x={2} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={19} fill={COR.tinta} letterSpacing={0.5} transform="rotate(-2.5)">SÓ UMA</text>
        <text x={2} y={33} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={18.5} fill={COR.verm} letterSpacing={0.3} transform="rotate(-2.5)">MENTIRINHA</text>
      </g>
      {m > 0.01 && [0, 1, 2].map((i) => {
        const u = (a * 0.9 + i / 3) % 1;
        return <circle key={i} cx={f1(30 + Math.sin(a * 3 + i * 2) * 8 + u * 16)} cy={f1(-50 - u * 90)} r={f1(7 + u * 12)} fill={ROXO_F} stroke={L} strokeWidth={2.4} opacity={m * Math.sin(Math.PI * u)} />;
      })}
    </g>
  );
};

/** notinhas musicais de assobio subindo (origem = boca). `k` 0..1 */
export const NotasAssobio: React.FC<{ a: number; k: number; dir?: number }> = ({ a, k, dir = -1 }) => {
  if (k <= 0.01) return null;
  return (
    <g filter="url(#t2)">
      {[0, 1, 2].map((i) => {
        const u = (a * 0.75 + i / 3) % 1;
        const x = dir * (30 + u * 190) + Math.sin(a * 4 + i * 2.1) * 10, y = -u * 120;
        const op = k * Math.sin(Math.PI * u);
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-12 + 18 * Math.sin(a * 3 + i))}) scale(${f1(0.8 + 0.4 * u)})`} opacity={op}>
            <ellipse cx={0} cy={0} rx={11} ry={8} transform="rotate(-24)" fill={L} />
            <path d="M9 -3 L9 -38 q10 4 16 14" stroke={L} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================== CARIMBO DO NÚMERO (cai e voa pro rastreador)
/**
 * Carimbo redondo vermelho com o número: cai grande, amassa e assenta em `bate`; depois de `voo` s voa até `alvo`
 * (o slot do rastreador) e chega em `chega` s, encolhendo para o tamanho da portinha. Centro em (x, y), raio r.
 */
export const CarimboNumero: React.FC<{ a: number; bate: number; n: string; x: number; y: number; r?: number; rot?: number; alvo: Pt; voo?: number; chega?: number; ini?: number }> = ({
  a, bate, n, x, y, r = 110, rot = -10, alvo, voo = 0.22, chega = 0.46, ini = 2.2,
}) => {
  if (a < bate - 0.14 || a > bate + chega) return null;
  const kk = c01((a - (bate - 0.14)) / 0.5);
  const s0 = kk < 0.28 ? mix(ini, 0.9, (kk / 0.28) ** 2) : kk < 0.6 ? mix(0.9, 1.05, (kk - 0.28) / 0.32) : mix(1.05, 1, (kk - 0.6) / 0.4);
  const sq = 0.12 * Math.sin(Math.PI * c01((kk - 0.26) / 0.3));
  const vRaw = c01((a - bate - voo) / (chega - voo));
  const v = vRaw < 0.5 ? 4 * vRaw ** 3 : 1 - Math.pow(-2 * vRaw + 2, 3) / 2;
  const tx = mix(x, alvo[0], v), ty = mix(y, alvo[1], v) - Math.sin(v * Math.PI) * 90;
  const s = s0 * mix(1, 30 / r, v);
  const op = c01(kk * 4) * (v > 0.9 ? 1 - (v - 0.9) / 0.1 : 1);
  const resp = c01((kk - 0.26) / 0.3);
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) rotate(${f1(rot * (1 - v))}) scale(${f1(s * (1 + sq))} ${f1(s * (1 - sq))})`} opacity={op}>
      {resp > 0 && resp < 1 && v < 0.05 && Array.from({ length: 8 }, (_, i) => {
        const g = (i * 45 + 20) * (Math.PI / 180), d = r + 30 + 40 * eo(resp);
        return <circle key={i} cx={f1(Math.cos(g) * d)} cy={f1(Math.sin(g) * d)} r={f1(6 * (1 - resp) + 2)} fill={COR.verm} opacity={1 - resp} />;
      })}
      <g filter="url(#tintaFixa)">
        <circle r={r} fill="#fffaf0" opacity={0.94} />
        <circle r={r} fill="none" stroke={COR.verm} strokeWidth={14} />
        <circle r={r - 22} fill="none" stroke={COR.verm} strokeWidth={5} />
        <text y={r * 0.46} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 1.3} fill={COR.verm}>{n}</text>
        {[0, 1, 2, 3, 4].map((i) => {
          const g = -Math.PI / 2 + (i - 2) * 0.42;
          return <g key={i} transform={`translate(${f1(Math.cos(g) * (r - 11))} ${f1(Math.sin(g) * (r - 11))})`}><Cintila r={9} cor={COR.verm} /></g>;
        })}
      </g>
    </g>
  );
};

// ================================================================== ATOS 5 — gente e objetos
type Pre = Omit<Pessoa2Props, "id">;
/** Ananias: roupa simples (túnica cor de barro, faixa marrom), cabelo e barba curtos escuros */
/** Ananias: homem de posses — túnica vinho viva, faixa dourada, TURBANTE dourado, barba cheia ruivo-castanha, pele clara, mais largo.
 *  Use junto com `BordadoRico` (barra e listras bordadas) para não parecer o mesmo boneco do Pedro. */
export const ANANIAS2: Pre = {
  tunica: "#a3405a", faixa: "#edbd4f", cabeloTipo: "curto", cabelo: "#7a3f22", cabeca: "turbante", cabecaCor: "#f0c768",
  barba: "cheia", barbaCor: "#8a4524", pele: PELE.clara, larg: 1.1,
};
/** Pedro com barba e cabelo GRISALHOS (o apóstolo mais velho), túnica verde-água do PEDRO2 */
export const PEDRO_GRISALHO: Pre = { ...PEDRO2, cabelo: "#9b958a", barba: "cheia", barbaCor: "#e6e0d4" };

/** bordado dourado da roupa rica (coords LOCAIS da Pessoa2, por cima dela): barra com losangos e duas listras (clavi). `larg` = o da Pessoa2. */
export const BordadoRico: React.FC<{ larg?: number }> = ({ larg = 1.1 }) => (
  <g transform={`scale(${larg} 1)`} strokeLinecap="round" strokeLinejoin="round">
    <path d="M-70 -46 C-40 -34 40 -34 70 -46" stroke={L} strokeWidth={11} fill="none" />
    <path d="M-70 -46 C-40 -34 40 -34 70 -46" stroke="#f0c768" strokeWidth={6} fill="none" />
    {[-52, -26, 0, 26, 52].map((x) => <path key={x} d={`M${x} ${-46 + Math.abs(x) * 0.12 + 4} l5 -6 l5 6 l-5 6 Z`} transform="translate(-5 0)" fill="#2f6b8a" stroke={L} strokeWidth={1.8} />)}
    {[-1, 1].map((l) => (
      <g key={l}>
        <path d={`M${l * 30} -150 L${l * 38} -60`} stroke={L} strokeWidth={9} fill="none" />
        <path d={`M${l * 30} -150 L${l * 38} -60`} stroke="#f0c768" strokeWidth={4.5} fill="none" />
      </g>
    ))}
  </g>
);

/** setinha vermelha desenhada à mão + "!" (aviso pro público). Origem = ponta da seta; vem de cima-esquerda. `k` = pop. */
export const SetaAviso: React.FC<{ a: number; k: number; s?: number }> = ({ a, k, s = 1 }) => {
  if (k <= 0.001) return null;
  const bal = Math.sin(a * 7) * 5;
  return (
    <g transform={`translate(0 ${f1(-Math.abs(Math.sin(a * 6)) * 8)}) scale(${f1(k * s)})`} filter="url(#tintaFixa)" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M-30 -170 C${f1(-60 + bal)} -110 -30 -50 -4 -8`} stroke={L} strokeWidth={15} fill="none" />
      <path d={`M-30 -170 C${f1(-60 + bal)} -110 -30 -50 -4 -8`} stroke={COR.verm} strokeWidth={8} fill="none" />
      <path d="M-30 -30 L0 0 L12 -40" stroke={L} strokeWidth={15} fill="none" />
      <path d="M-30 -30 L0 0 L12 -40" stroke={COR.verm} strokeWidth={8} fill="none" />
      <g transform={`translate(-40 -196) rotate(${f1(-8 + bal)})`}>
        <circle r={30} fill="#fffaf0" stroke={L} strokeWidth={4.5} />
        <text y={19} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={56} fill={COR.verm}>!</text>
      </g>
    </g>
  );
};

/** saquinho de moedas de pano amarrado (origem = nó/ponto de segurar; pende pra baixo, ≈ 84×96 com s = 1). `brilho` 0..1 faz uma moeda cintilar. */
export const SacoMoedas: React.FC<{ a: number; s?: number; rot?: number; brilho?: number; cor?: string; id?: string }> = ({ a, s = 1, rot = 0, brilho = 0, cor: c = "#a8784a", id = "m9sc" }) => (
  <g transform={`rotate(${f1(rot)}) scale(${f1(s)})`}>
    {brilho > 0.01 && <Glow id={`${id}gb`} cx={0} cy={44} rx={90} cor="#ffe39a" op={0.55 * c01(brilho)} />}
    <g filter="url(#t2)" strokeLinejoin="round" strokeLinecap="round">
      <path d="M-22 10 C-46 26 -50 78 -26 92 C-12 100 14 100 28 92 C52 76 46 26 22 10 Z" fill={c} stroke={L} strokeWidth={4} />
      <path d="M14 22 C30 40 32 68 22 86" stroke={L} strokeWidth={2.6} fill="none" opacity={0.3} />
      <path d="M-24 64 q22 8 44 0" stroke={L} strokeWidth={2.4} fill="none" opacity={0.3} />
      {/* boca franzida + cordão */}
      <path d="M-22 10 C-12 2 12 2 22 10 C14 16 -14 16 -22 10 Z" fill="#8a5c36" stroke={L} strokeWidth={3.4} />
      <path d="M-14 -4 L0 6 L14 -6" stroke={L} strokeWidth={4} fill="none" />
      <path d="M-14 -4 L0 6 L14 -6" stroke="#e9c98f" strokeWidth={2} fill="none" />
      {/* moedas aparecendo na boca */}
      <ellipse cx={-6} cy={4} rx={11} ry={7} fill="#edbd4f" stroke={L} strokeWidth={3} transform="rotate(-14 -6 4)" />
      <ellipse cx={9} cy={2} rx={10} ry={6.5} fill="#f5d27a" stroke={L} strokeWidth={3} transform="rotate(12 9 2)" />
    </g>
    {brilho > 0.01 && <g transform={`translate(10 -2) rotate(${f1(a * 90)}) scale(${f1(0.6 + 0.6 * c01(brilho))})`}><Cintila r={22} cor="#fff6cc" op={c01(brilho)} /></g>}
  </g>
);

/** moedas de ouro (centro na origem) */
const Moeda: React.FC<{ x: number; y: number; r?: number; rot?: number; lado?: boolean }> = ({ x, y, r = 16, rot = 0, lado }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})`}>
    {lado ? <rect x={-r} y={-r * 0.28} width={r * 2} height={r * 0.56} rx={r * 0.25} fill="#edbd4f" stroke={L} strokeWidth={3} />
      : <g><ellipse rx={r} ry={r * 0.55} fill="#edbd4f" stroke={L} strokeWidth={3} /><ellipse rx={r * 0.6} ry={r * 0.3} fill="none" stroke="#c99538" strokeWidth={2} /></g>}
  </g>
);

/** pilha de ofertas aos pés do apóstolo (origem = centro no chão): montinho de moedas, dois sacos e uma moeda em pé. */
export const PilhaOferta: React.FC<{ a: number; id?: string }> = ({ a, id = "m9po" }) => (
  <g>
    <ellipse cx={0} cy={6} rx={120} ry={16} fill={L} opacity={0.16} />
    <g transform="translate(-74 -88)"><SacoMoedas a={a} s={0.95} rot={-4} cor="#9a6a3e" id={`${id}s1`} /></g>
    <g filter="url(#t2)">
      <path d="M-40 4 C-30 -30 30 -36 46 4 Z" fill="#edbd4f" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
      {[[-24, -6], [0, -14], [22, -6], [-10, -24], [12, -26], [2, -38]].map(([x, y], i) => <Moeda key={i} x={x} y={y} r={13} rot={(i % 3) * 8 - 8} />)}
      <Moeda x={58} y={-8} r={15} rot={-70} lado />
      <Moeda x={-58} y={0} r={14} rot={6} />
    </g>
    <g transform="translate(90 -80)"><SacoMoedas a={a} s={0.85} rot={6} cor="#b88a5a" id={`${id}s2`} /></g>
  </g>
);

// ================================================================== PÓRTICO DE SALOMÃO (de dia)
/**
 * Cenário de Atos 5 em tela cheia (com sangria): céu quente de dia, Jerusalém lavada ao fundo, mureta com colunata longe,
 * piso de pedra clara (horizonte em `chao`), duas colunas grandes enquadrando e a viga de pedra no alto. Degrau de pedra à
 * direita (onde o apóstolo fica). `sombra` 0..1 escurece e arroxeia (o coração enchendo).
 */
export const PORTICO = { chao: 1150, degrau: { x0: 500, x1: 1000, y: 1218, h: 110 } } as const;
export const FundoPortico: React.FC<{ a: number; sombra?: number; degrau?: boolean; id?: string }> = ({ a, sombra = 0, degrau = true, id = "m9pt" }) => {
  const ch = PORTICO.chao, D = PORTICO.degrau;
  const sb = c01(sombra);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}ceu`} x1={0} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor="#9fd0ea" /><stop offset={0.6} stopColor="#d9eef2" /><stop offset={1} stopColor="#fbe9c2" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-400} width={1880} height={ch + 400} fill={`url(#${id}ceu)`} />
      <Glow id={`${id}sol`} cx={760} cy={520} rx={520} cor="#fff6d6" op={0.7} />
      <g filter="url(#t2)">
        <Nuvem2 x={300 + ((a * 6) % 60)} y={470} s={1.1} op={0.9} />
        <Nuvem2 x={880 - ((a * 5) % 50)} y={620} s={0.8} op={0.85} espelha />
        {/* Jerusalém lavada ao fundo */}
        <path d="M-400 960 C-100 900 200 930 540 905 C820 885 1100 930 1480 900 L1480 1010 L-400 1010 Z" fill="#e9d7ae" stroke={LONGE} strokeWidth={2.6} />
        <Vila2 x={300} y={960} s={1.05} />
        <Vila2 x={860} y={950} s={0.9} />
        {/* mureta com colunata longe */}
        <rect x={-400} y={1000} width={1880} height={ch - 1000} fill="#eadcbc" stroke={LONGE} strokeWidth={2.6} />
        <path d={`M-400 1030 L1480 1030`} stroke={LONGE} strokeWidth={2.4} opacity={0.6} />
        {Array.from({ length: 9 }, (_, i) => <Coluna key={i} x={-300 + i * 220} y={1004} w={26} h={170} longe />)}
        <rect x={-400} y={812} width={1880} height={24} fill="#efe2c3" stroke={LONGE} strokeWidth={2.6} />
      </g>
      <g filter="url(#t2)">
        <Piso y0={ch} vx={540} />
        {/* faixas de sol entrando entre as colunas */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${-100 + i * 420} ${ch} L${120 + i * 420} ${ch} L${260 + i * 460} 1920 L${-60 + i * 460} 1920 Z`} fill="#fff6d6" opacity={0.22} />)}
        {degrau && (
          <g strokeLinejoin="round">
            <path d={`M${D.x0} ${D.y} L${D.x1} ${D.y} L${D.x1} ${D.y + D.h} L${D.x0} ${D.y + D.h} Z`} fill="#e5d3ac" stroke={L} strokeWidth={4} />
            <path d={`M${D.x0 + 14} ${D.y - 22} L${D.x1} ${D.y - 22} L${D.x1} ${D.y} L${D.x0} ${D.y} Z`} fill="#f2e5c7" stroke={L} strokeWidth={4} />
            <path d={`M${D.x0} ${D.y + D.h * 0.5} L${D.x1} ${D.y + D.h * 0.5} M${D.x0 + 120} ${D.y + 6} l0 ${D.h * 0.5 - 8} M${D.x0 + 300} ${D.y + 6} l0 ${D.h * 0.5 - 8} M${D.x0 + 200} ${D.y + D.h * 0.5 + 4} l0 ${D.h * 0.5 - 8}`} stroke={L} strokeWidth={2.4} opacity={0.3} />
            {/* degrau de baixo, na frente */}
            <path d={`M${D.x0 - 70} ${D.y + D.h - 44} L${D.x0} ${D.y + D.h - 44} L${D.x0} ${D.y + D.h} L${D.x0 - 70} ${D.y + D.h} Z`} fill="#e5d3ac" stroke={L} strokeWidth={4} />
            <path d={`M${D.x0 - 60} ${D.y + D.h - 58} L${D.x0} ${D.y + D.h - 58} L${D.x0} ${D.y + D.h - 44} L${D.x0 - 70} ${D.y + D.h - 44} Z`} fill="#f2e5c7" stroke={L} strokeWidth={4} />
          </g>
        )}
        {/* colunas grandes enquadrando + viga */}
        <Coluna x={-30} y={1500} w={150} h={1900} />
        <Coluna x={1110} y={1500} w={150} h={1900} />
        <rect x={-400} y={-400} width={1880} height={560} fill="#f2e5c7" stroke={L} strokeWidth={4} />
        <rect x={-400} y={120} width={1880} height={40} fill="#e5d3ac" stroke={L} strokeWidth={4} />
        <path d="M-400 70 L1480 70" stroke={L} strokeWidth={2.4} opacity={0.3} />
      </g>
      {sb > 0.01 && (
        <rect x={-400} y={-400} width={1880} height={2720} fill="#4a3a78" opacity={0.32 * sb} style={{ mixBlendMode: "multiply" }} />
      )}
    </g>
  );
};

// ================================================================== RAIO-X DO CORAÇÃO
/**
 * Visor de "raio-X fofo" (centro na origem, ≈ 300×300 com s = 1): moldura creme com parafusinhos, tela azul-noite com grade,
 * costelinhas e um CORAÇÃO que bate. `enche` 0..1 = fumaça roxa subindo dentro do coração até a borda (≥ .96 transborda um
 * pouquinho). `olhos` 0..1 acende dois olhinhos de brasa na fumaça. `k` = pop de entrada (escala). Já traz url(#t2) nos traços.
 */
export const RaioXCoracao: React.FC<{ a: number; enche: number; olhos?: number; k?: number; s?: number; id?: string }> = ({ a, enche, olhos = 0, k = 1, s = 1, id = "m9rx" }) => {
  if (k <= 0.001) return null;
  const e = c01(enche);
  const W = 150, H = 150;
  const R = 100; // raio do coração
  const batida = 1 + 0.06 * Math.pow(Math.max(0, Math.sin(a * Math.PI * (e > 0.9 ? 1.6 : 2.4))), 8);
  const cd = coracaoD(R);
  // o coração (coracaoD) vai de y −1,14R (lobos) a +0,91R (ponta)
  const yTopo = -R * 1.14, yBase = R * 0.91;
  const nivel = mix(yBase + 4, yTopo - 6, e);
  const onda = (x: number, i: number) => nivel + Math.sin(x * 0.06 + a * 5 + i) * 7 + Math.sin(x * 0.11 - a * 3.4) * 4;
  let sup = `M${-R * 1.4} ${f1(onda(-R * 1.4, 0))}`;
  for (let x = -R * 1.4 + 14; x <= R * 1.4; x += 14) sup += ` L${f1(x)} ${f1(onda(x, 0))}`;
  const fum = `${sup} L${R * 1.4} ${R * 1.4} L${-R * 1.4} ${R * 1.4} Z`;
  return (
    <g transform={`scale(${f1(k * s)})`}>
      <defs>
        <clipPath id={`${id}tl`}><rect x={-W + 14} y={-H + 14} width={(W - 14) * 2} height={(H - 14) * 2} rx={26} /></clipPath>
        <clipPath id={`${id}cc`}><path d={cd} transform={`translate(0 6) scale(${f1(batida)})`} /></clipPath>
      </defs>
      {/* moldura */}
      <g filter="url(#t2)" strokeLinejoin="round">
        <rect x={-W - 4} y={-H + 8} width={W * 2 + 8} height={H * 2} rx={40} fill={L} opacity={0.25} transform="translate(8 10)" />
        <rect x={-W} y={-H} width={W * 2} height={H * 2} rx={38} fill="#f2e4c6" stroke={L} strokeWidth={5} />
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x * (W - 18)} ${y * (H - 18)})`}><circle r={6} fill="#d9c49a" stroke={L} strokeWidth={2.6} /><path d="M-3 -3 L3 3" stroke={L} strokeWidth={2} /></g>
        ))}
      </g>
      {/* tela */}
      <g clipPath={`url(#${id}tl)`}>
        <rect x={-W} y={-H} width={W * 2} height={H * 2} fill={cor("#1f3552", "#241a38", e)} />
        <g stroke="#7fd3ff" strokeWidth={2} opacity={0.14}>
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-W + i * 30} ${-H} L${-W + i * 30} ${H}`} />)}
          {Array.from({ length: 11 }, (_, i) => <path key={`h${i}`} d={`M${-W} ${-H + i * 30} L${W} ${-H + i * 30}`} />)}
        </g>
        {/* costelinhas e esterno (fofos) */}
        <g stroke="#cfe9f7" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.28}>
          {[-70, -25, 20, 65].map((y, i) => <path key={i} d={`M-12 ${y} C-60 ${y - 18} -110 ${y - 4} -128 ${y + 28} M12 ${y} C60 ${y - 18} 110 ${y - 4} 128 ${y + 28}`} />)}
          <path d="M0 -120 L0 110" strokeWidth={10} />
        </g>
        {/* varredura do raio-X */}
        <rect x={-W} y={f1(-H + ((a * 160) % (H * 2 + 40)) - 20)} width={W * 2} height={10} fill="#bfefff" opacity={0.18} />
      </g>
      {/* o coração */}
      <g>
        <path d={cd} transform={`translate(0 6) scale(${f1(batida)})`} fill={cor("#f6b9bd", "#c98aa0", e * 0.6)} opacity={0.9} />
        {e > 0.001 && (
          <g clipPath={`url(#${id}cc)`}>
            <path d={fum} fill={ROXO_F} />
            <path d={sup} fill="none" stroke={ROXO_L} strokeWidth={10} opacity={0.9} />
            {/* bolhas de fumaça dentro */}
            {Array.from({ length: 7 }, (_, i) => {
              const u = (a * 0.7 + hs(i, 3)) % 1;
              const x = (hs(i, 4) - 0.5) * R * 1.6, y = mix(yBase, nivel, u);
              return <circle key={i} cx={f1(x)} cy={f1(y)} r={f1(6 + 8 * hs(i, 5))} fill={ROXO_L} opacity={0.5 * Math.sin(Math.PI * u)} />;
            })}
            {olhos > 0.01 && (
              <g transform={`translate(0 ${f1(mix(30, 4, c01(olhos)))})`} opacity={c01(olhos * 1.5)}>
                {[-1, 1].map((l) => (
                  <g key={l} transform={`translate(${l * 30} 0) scale(${l} ${f1(0.4 + 0.6 * c01(olhos))})`}>
                    <path d="M-17 4 Q-3 -6 17 -10 Q19 4 6 9 Q-10 11 -17 4 Z" fill={BRASA} stroke={L} strokeWidth={2.8} strokeLinejoin="round" />
                    <ellipse cx={3} cy={1} rx={6} ry={4.4} fill="#ffd98a" />
                  </g>
                ))}
                <path d="M-26 26 Q0 42 28 20 Q4 32 -26 26 Z" fill={LUA} stroke={L} strokeWidth={2.4} strokeLinejoin="round" opacity={c01(olhos * 2 - 1)} />
              </g>
            )}
          </g>
        )}
        {olhos > 0.01 && <Glow id={`${id}og`} cx={0} cy={10} rx={90} ry={50} cor={BRASA} op={0.35 * c01(olhos)} />}
        <g filter="url(#t2)">
          <path d={cd} transform={`translate(0 6) scale(${f1(batida)})`} fill="none" stroke={L} strokeWidth={10} strokeLinejoin="round" />
          <path d={cd} transform={`translate(0 6) scale(${f1(batida)})`} fill="none" stroke="#ffd7d2" strokeWidth={4.5} strokeLinejoin="round" />
          <path d={`M${-R * 0.62} ${-R * 0.7} q-14 18 -10 40`} stroke="#fffaf0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75 * (1 - e)} />
        </g>
        {/* transbordando pela borda de cima */}
        {e > 0.9 && [-1, 1].map((l) => {
          const t = c01((e - 0.9) / 0.1);
          return [0, 1].map((i) => {
            const u = (a * 0.8 + i * 0.5 + (l > 0 ? 0.25 : 0)) % 1;
            return (
              <circle key={`${l}${i}`} cx={f1(l * R * 0.48 + Math.sin(a * 3 + i) * 8)} cy={f1(yTopo + 10 - u * 70)} r={f1(12 + u * 16)}
                fill={ROXO_F} stroke={L} strokeWidth={3} opacity={t * Math.sin(Math.PI * u)} />
            );
          });
        })}
      </g>
      {/* reflexo do vidro */}
      <path d={`M${-W + 30} ${-H + 60} Q${-W + 40} ${-H + 30} ${-W + 80} ${-H + 26}`} stroke="#fffaf0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
    </g>
  );
};

/** fio de fumaça roxa que serpenteia de p0 até p1 (curva quadrática com controle c). `k` 0..1 = até onde a ponta chegou; `some` 0..1 recolhe a cauda. */
export const FioFumaca: React.FC<{ a: number; p0: Pt; c: Pt; p1: Pt; k: number; some?: number; r?: number; n?: number }> = ({ a, p0, c, p1, k, some = 0, r = 26, n = 18 }) => {
  const kk = c01(k), sm = c01(some);
  if (kk <= 0.001 || sm >= 0.999) return null;
  const pt = (t: number): Pt => [
    (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
    (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
  ];
  const bolas = Array.from({ length: n }, (_, i) => {
    const t = (i / (n - 1)) * kk;
    if (t < sm * kk) return null;
    const [x, y] = pt(t);
    const rr = r * (0.55 + 0.45 * Math.sin(Math.PI * (i / (n - 1)))) * (1 + 0.15 * Math.sin(a * 5 + i * 1.3));
    return { x: x + Math.sin(a * 3 + i) * 6, y: y + Math.cos(a * 2.6 + i * 1.7) * 6, r: rr };
  }).filter((b): b is { x: number; y: number; r: number } => !!b);
  return (
    <g filter="url(#t2)">
      {bolas.map((b, i) => <circle key={`l${i}`} cx={f1(b.x)} cy={f1(b.y)} r={f1(b.r + 4)} fill={L} />)}
      {bolas.map((b, i) => <circle key={`f${i}`} cx={f1(b.x)} cy={f1(b.y)} r={f1(b.r)} fill={i % 3 === 0 ? ROXO_L : ROXO_F} />)}
      {bolas.map((b, i) => <circle key={`b${i}`} cx={f1(b.x - b.r * 0.3)} cy={f1(b.y - b.r * 0.35)} r={f1(b.r * 0.3)} fill={ROXO_A} opacity={0.5} />)}
    </g>
  );
};

/** gotinha de suor (centro na origem) */
export const Suor: React.FC<{ s?: number; op?: number }> = ({ s = 1, op = 1 }) => (
  <path transform={`scale(${s})`} d="M0 -13 C5 -6 9 -1 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 -1 -5 -6 0 -13 Z" fill="#bfe3f5" stroke={L} strokeWidth={2.6} opacity={op} />
);

/** risquinhos de movimento (3 traços curtos), origem no centro, apontando pra +x */
export const Risquinhos: React.FC<{ k: number; s?: number }> = ({ k, s = 1 }) =>
  k > 0.01 ? (
    <g transform={`scale(${s})`} opacity={c01(k)} stroke={L} strokeWidth={5} strokeLinecap="round">
      <path d="M0 -26 L36 -34" /><path d="M6 0 L48 0" /><path d="M0 26 L36 34" />
    </g>
  ) : null;
