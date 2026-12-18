// Curto 06 — o ANJO de vigia e as coisas dele: Lanterna (lampião), Caneca, Banquinho e a BarracaAnjo.
// Mesmo traço do casal do curto 05 / Pessoa2: linha #3b2416 (4 px), cor chapada, cabeça grande, olho de bolinha com brilho,
// bochecha rosa. O anjo é FOFO e AMIGO: cachinhos dourados, auréola, túnica creme com faixa dourada, asinhas brancas.
// Nunca guerreiro, nunca assustador. Nunca dorme (no máximo boceja — cômico).
// Pés na origem (0,0). Todo uso leva filter="url(#t2)" no grupo de fora e precisa de <TintaDefs/> + <Defs2/> no <svg>.
import React from "react";
import { Fio, Forma, Pt, Somb, laPath, manga } from "../../estilo/v2/base";
import { estrela5 } from "./elenco_casa_filho";

const L = "#3b2416";
const SW = 4;
const BOCA = "#7a3327", LINGUA = "#ee9a8e";
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const easeOutBack = (t: number) => { const k = 1.70158; const u = t - 1; return 1 + (k + 1) * u * u * u + k * u * u; };

/** brilho suave SEM filtro (gradiente radial) — seguro dentro de grupos com filter="url(#t2)" */
export const Glow: React.FC<{ id: string; cx?: number; cy?: number; rx: number; ry?: number; cor: string; op?: number; miolo?: number }> = ({ id, cx = 0, cy = 0, rx, ry, cor, op = 1, miolo = 0.4 }) => (
  <g>
    <defs>
      <radialGradient id={id}>
        <stop offset={0} stopColor={cor} stopOpacity={1} />
        <stop offset={miolo} stopColor={cor} stopOpacity={0.5} />
        <stop offset={1} stopColor={cor} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} opacity={op} />
  </g>
);

/** paleta do anjo */
export const COR_ANJO = {
  pele: "#f8d3b4", rosa: "#f2a99a", cabelo: "#f3c862", cabeloS: "#d9a640", tunica: "#fffaf0", tunicaS: "#efe2c8",
  ouro: "#edbd4f", ouroS: "#c99538", asa: "#ffffff", asaS: "#e8eef8", aureola: "#f8dc8f",
} as const;

// ================================================================== LANTERNA
/** geometria da Lanterna (s = 1). Origem = topo da alça (onde a mão segura / onde pendura no gancho). */
export const LANTERNA = { chama: [0, 66] as Pt, altura: 112, larg: 58 } as const;

/**
 * Lanterna (lampião de acampamento de latão com chama dourada). Origem = topo da alça; o lampião PENDE pra baixo (≈ 58×112).
 * `luz` 0..1 (0 = apagada, vidro azulado), `a` = tempo (s) — chama tremula e o brilho respira. `brilho` = raio do halo (px).
 * `parte`: "objeto" (sem o halo), "luz" (só o halo, p/ camada por cima), "tudo".
 */
export const Lanterna: React.FC<{ luz?: number; a?: number; s?: number; brilho?: number; parte?: "tudo" | "objeto" | "luz"; id?: string; rot?: number }> = ({
  luz = 1, a = 0, s = 1, brilho = 170, parte = "tudo", id = "lan", rot = 0,
}) => {
  const k = c01(luz);
  const fl = 1 + 0.08 * Math.sin(a * 11) + 0.05 * Math.sin(a * 17 + 1);
  const sway = 3 * Math.sin(a * 7);
  const vidro = k > 0.02 ? `rgb(${Math.round(mix(160, 255, k))},${Math.round(mix(180, 214, k))},${Math.round(mix(205, 120, k))})` : "#a0b4cd";
  const objeto = (
    <g>
      {/* alça de arame */}
      <path d="M-21 26 C-24 -4 24 -4 21 26" fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" />
      <path d="M-21 26 C-24 -4 24 -4 21 26" fill="none" stroke="#c99538" strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={0} cy={2} r={5} fill="#c99538" stroke={L} strokeWidth={2.6} />
      {/* chapéu */}
      <path d="M-27 40 C-27 24 -12 17 0 17 C12 17 27 24 27 40 Z" fill="#d9a640" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <rect x={-6} y={10} width={12} height={9} rx={3} fill="#c99538" stroke={L} strokeWidth={2.6} />
      <path d="M-16 32 q6 -8 14 -10" stroke="#fbe7ae" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
      <rect x={-30} y={38} width={60} height={9} rx={4} fill="#c99538" stroke={L} strokeWidth={3.4} />
      {/* vidro */}
      <path d="M-22 47 C-27 62 -27 80 -22 94 L22 94 C27 80 27 62 22 47 Z" fill={vidro} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      {k > 0.02 && <Glow id={`${id}m`} cx={0} cy={74} rx={22} ry={26} cor="#fffbe6" op={0.8 * k} />}
      {/* chama */}
      {k > 0.02 && (
        <g transform={`translate(0 84) scale(${f1(fl * (0.6 + 0.4 * k))}) translate(0 -84)`}>
          <path d={`M0 ${50 + sway * 0.3} C${8 + sway} 62 14 72 10 82 C7 90 -7 90 -10 82 C-14 72 ${-6 + sway} 62 0 ${50 + sway * 0.3} Z`} fill="#f59a3c" opacity={k} />
          <path d={`M0 ${60 + sway * 0.2} C${5 + sway * 0.6} 68 8 76 6 82 C4 87 -4 87 -6 82 C-8 76 ${-3 + sway * 0.6} 68 0 ${60 + sway * 0.2} Z`} fill="#ffd45a" opacity={k} />
          <ellipse cx={0} cy={80} rx={3.4} ry={5} fill="#fffbe6" opacity={k} />
        </g>
      )}
      <rect x={-3} y={84} width={6} height={10} fill="#8a5631" />
      {/* grade */}
      <path d="M-11 48 L-12 94 M11 48 L12 94 M0 47 L0 50" stroke="#c99538" strokeWidth={4.4} />
      <path d="M-11 48 L-12 94 M11 48 L12 94" stroke={L} strokeWidth={1.4} opacity={0.6} />
      <path d="M-17 54 Q-21 66 -18 80" stroke="#fff" strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* base */}
      <path d="M-28 94 L28 94 L25 108 Q0 113 -25 108 Z" fill="#d9a640" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-20 101 L20 101" stroke={L} strokeWidth={2} opacity={0.4} />
      {/* botãozinho de regular */}
      <circle cx={30} cy={102} r={5} fill="#c99538" stroke={L} strokeWidth={2.4} />
    </g>
  );
  const halo = k > 0.01 && (
    <g>
      <defs>
        <radialGradient id={`${id}h`}>
          <stop offset="0" stopColor="#fff3c4" stopOpacity={0.95} />
          <stop offset="0.25" stopColor="#ffd77a" stopOpacity={0.55} />
          <stop offset="0.6" stopColor="#f2b44e" stopOpacity={0.16} />
          <stop offset="1" stopColor="#f2b44e" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={0} cy={68} r={brilho * (1 + 0.04 * Math.sin(a * 5))} fill={`url(#${id}h)`} opacity={k} />

    </g>
  );
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {parte !== "objeto" && halo}
      {parte !== "luz" && objeto}
    </g>
  );
};

// ================================================================== CANECA
/** Caneca esmaltada (creme com estrelinha dourada) com vapor. Origem = alça (onde a mão segura); o corpo fica pra +x. ≈ 56×52.
 *  `espelha` põe o corpo pra −x. `vapor` 0..1 (com `a`). */
export const Caneca: React.FC<{ a?: number; vapor?: number; s?: number; espelha?: boolean; rot?: number }> = ({ a = 0, vapor = 1, s = 1, espelha, rot = 0 }) => (
  <g transform={`rotate(${rot}) scale(${espelha ? -s : s} ${s})`}>
    <path d="M6 -16 C-10 -16 -10 12 6 12" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" />
    <path d="M6 -16 C-10 -16 -10 12 6 12" fill="none" stroke="#f4ead6" strokeWidth={5} strokeLinecap="round" />
    <path d="M6 -26 L46 -26 L44 18 Q26 24 8 18 Z" fill="#f4ead6" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <ellipse cx={26} cy={-26} rx={20} ry={5} fill="#8a5631" stroke={L} strokeWidth={3} />
    <path d="M8 12 Q26 18 44 12" stroke="#3f6f9a" strokeWidth={4} fill="none" />
    <path d={estrela5(26, -4, 9)} fill={COR_ANJO.ouro} stroke={L} strokeWidth={2} strokeLinejoin="round" />
    {vapor > 0.01 && [0, 1, 2].map((i) => {
      const ph = (a * 0.6 + i / 3) % 1;
      return <path key={i} d={`M${18 + i * 8} ${-34 - ph * 40} q-7 -9 0 -18 q7 -9 0 -18`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={vapor * Math.sin(ph * Math.PI) * 0.8} />;
    })}
  </g>
);

// ================================================================== BANQUINHO
/** Banquinho de madeira de 3 pés. Origem = centro da base (no chão); tampo em y −64 (BANQUINHO.assento). */
export const BANQUINHO = { assento: -64 } as const;
export const Banquinho: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={3} rx={62} ry={8} fill={L} opacity={0.14} />
    <path d="M-38 -56 L-52 0 L-40 0 L-26 -56 Z M38 -56 L52 0 L40 0 L26 -56 Z" fill="#8f5c38" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-6 -56 L-5 -6 L7 -6 L6 -56 Z" fill="#a8714a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <path d="M-38 -24 L38 -24" stroke={L} strokeWidth={9} strokeLinecap="round" />
    <path d="M-38 -24 L38 -24" stroke="#a8714a" strokeWidth={4} strokeLinecap="round" />
    <path d="M-54 -62 C-54 -71 54 -71 54 -62 L54 -54 C54 -46 -54 -46 -54 -54 Z" fill="#c99363" stroke={L} strokeWidth={SW} strokeLinejoin="round" />
    <ellipse cx={0} cy={-64} rx={54} ry={8} fill="#d8ac7c" stroke={L} strokeWidth={3} />
    <Fio d="M-30 -65 q16 -2 30 0 M10 -63 q12 2 22 0" sw={2} op={0.35} cor={L} />
  </g>
);

// ================================================================== ANJO
export type ExprAnjo = "atento" | "arregalado" | "sorri" | "feliz" | "pisca" | "boceja" | "sono" | "fala" | "doce" | "firme";
export type PoseAnjo = "pe" | "sentado";

/** referências do Anjo (px, escala 1). Pés na origem. No "sentado" a cabeça/tronco descem ANJO_REF.sentadoDesce. */
export const ANJO_REF = {
  altura: 296, // até o alto dos cachos (auréola vai até ≈ −318)
  cabeca: [0, -214] as Pt, olhosY: -206, bocaY: -178,
  aureola: [0, -300] as Pt,
  ombroY: -146, ombroX: 44,
  alcance: 120,
  sentadoDesce: 20,
  /** envergadura com asasAbertas = 1 (meia) */
  asaMeia: 250,
  /** mãos prontas (pé). No sentado some ANJO_REF.sentadoDesce no y. */
  maos: {
    parado: [[-66, -96], [66, -96]] as [Pt, Pt],
    acena: [[-66, -96], [118, -222]] as [Pt, Pt],
    lanterna: [[-66, -96], [92, -128]] as [Pt, Pt], // segura a lanterna pela alça do lado (objD={<Lanterna/>})
    lanternaAlto: [[-66, -96], [92, -236]] as [Pt, Pt], // ergue a lanterna (iluminando)
    caneca: [[-30, -112], [66, -96]] as [Pt, Pt], // caneca na mão esquerda, na altura do peito (objE={<Caneca espelha/>})
    gole: [[-22, -168], [66, -96]] as [Pt, Pt], // caneca na boca
    boceja: [[-44, -168], [66, -96]] as [Pt, Pt], // mão do lado da boca (expr="boceja")
    guarda: [[-74, -100], [74, -100]] as [Pt, Pt], // mãos na cintura, peito estufado (de guarda)
    bracosAbertos: [[-118, -200], [118, -200]] as [Pt, Pt],
    joinha: [[-66, -96], [96, -150]] as [Pt, Pt],
  },
} as const;

const ALC = ANJO_REF.alcance;
const alcanca = (de: Pt, ate: Pt): Pt => {
  const dx = ate[0] - de[0], dy = ate[1] - de[1], d = Math.hypot(dx, dy);
  return d <= ALC ? ate : [de[0] + (dx / d) * ALC, de[1] + (dy / d) * ALC];
};

const ROSTO = "M0 -268 C34 -268 58 -248 58 -214 C58 -182 36 -160 0 -160 C-36 -160 -58 -182 -58 -214 C-58 -248 -34 -268 0 -268 Z";
const CABELO_TRAS = laPath(0, -226, 72, 58, 14, 5, 0.22);
const FRANJA = laPath(0, -258, 54, 22, 10, 17, 0.35);
const TUNICA = "M-38 -158 C-54 -152 -62 -136 -62 -116 C-66 -80 -76 -42 -82 -12 C-40 0 40 0 82 -12 C76 -42 66 -80 62 -116 C62 -136 54 -152 38 -158 C18 -150 -18 -150 -38 -158 Z";
// sentado: colo largo (joelhos pra frente) e a barra caindo até o tornozelo
const TUNICA_SENT = "M-38 -138 C-54 -132 -62 -116 -62 -96 C-64 -86 -68 -80 -72 -74 C-82 -66 -84 -54 -78 -46 C-74 -42 -70 -40 -66 -38 C-30 -30 30 -30 66 -38 C70 -40 74 -42 78 -46 C84 -54 82 -66 72 -74 C68 -80 64 -86 62 -96 C62 -116 54 -132 38 -138 C18 -130 -18 -130 -38 -138 Z";

/** asa direita (a esquerda é espelhada). Base na origem, aponta pra +x. */
const ASA = "M0 -12 C34 -66 120 -92 196 -62 C212 -54 210 -38 194 -34 C206 -22 200 -4 182 -4 C190 10 178 24 160 20 C162 36 144 44 128 36 C116 50 94 48 84 36 C56 42 22 30 0 14 Z";
const Asa: React.FC<{ abre: number; bate?: number }> = ({ abre, bate = 0 }) => {
  // fechada: aponta pra baixo-fora, pequena; aberta: pra cima-fora, grande
  const ang = mix(64, -28, abre) + bate * 10, sc = mix(0.58, 1.22, abre);
  return (
    <g transform={`translate(26 -142) rotate(${f1(ang)}) scale(${f1(sc)})`}>
      <path d={ASA} fill={COR_ANJO.asa} stroke={L} strokeWidth={SW / sc} strokeLinejoin="round" />
      <path d="M20 4 C60 -30 120 -48 176 -40 C150 -20 110 -2 60 14 Z" fill={COR_ANJO.asaS} opacity={0.9} />
      <Fio d="M60 -40 C100 -60 150 -62 186 -48 M54 -14 C96 -30 140 -30 172 -18 M50 10 C84 2 116 4 140 16" sw={2.6 / sc} op={0.5} cor={L} />
      <Fio d="M12 -6 C30 -28 52 -40 76 -46" sw={2.4 / sc} op={0.4} cor={L} />
    </g>
  );
};

const OlhoA: React.FC<{ x: number; sx: number; expr: ExprAnjo; olhar: Pt; lado: number; fecha: boolean }> = ({ x, sx, expr, olhar, lado, fecha }) => {
  const y = -206;
  if (fecha || expr === "doce") return <Fio d={`M${x - 9 * sx} ${y - 1} q${9 * sx} 8 ${18 * sx} 0`} sw={3.8} op={1} cor={L} />;
  if (expr === "sorri") return <Fio d={`M${x - 9 * sx} ${y + 3} q${9 * sx} -13 ${18 * sx} 0`} sw={3.8} op={1} cor={L} />;
  if (expr === "boceja") return <Fio d={`M${x - lado * 10 * sx} ${y - 5} l${lado * 10 * sx} 5 l${-lado * 10 * sx} 5`} sw={3.6} op={1} cor={L} />;
  const big = expr === "arregalado" ? 1.35 : expr === "atento" ? 1.15 : 1;
  const rx = 7.6 * sx * big, ry = expr === "firme" ? 7.4 : 9.4 * big;
  const cx = x + olhar[0], cy = y + olhar[1];
  if (expr === "sono") {
    return (
      <g>
        <path d={`M${cx - rx} ${cy - 1} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy - 1} Z`} fill={L} />
        <circle cx={cx - 2.2 * sx} cy={cy + 3} r={1.8} fill="#fff" />
        <Fio d={`M${cx - rx - 3} ${cy - 2} Q${cx} ${cy - 5} ${cx + rx + 3} ${cy - 2}`} sw={3.8} op={1} cor={L} />
      </g>
    );
  }
  return (
    <g>
      {expr === "arregalado" && <ellipse cx={cx} cy={cy} rx={rx + 5} ry={ry + 5} fill="#fff" stroke={L} strokeWidth={2.6} />}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={L} />
      <circle cx={cx - 2.4 * sx} cy={cy - 3.4} r={big > 1 ? 3 : 2.4} fill="#fff" />
      <circle cx={cx + 2.6 * sx} cy={cy + 3.4} r={1.4} fill="#fff" opacity={0.9} />
    </g>
  );
};

const SobrA: React.FC<{ x: number; lado: number; expr: ExprAnjo }> = ({ x, lado, expr }) => {
  const fora = x + lado * 10, dentro = x - lado * 8, y = expr === "arregalado" ? -232 : -226;
  let d: string | null = null;
  if (expr === "atento" || expr === "arregalado") d = `M${fora} ${y + 2} Q${x} ${y - 6} ${dentro} ${y - 1}`;
  else if (expr === "firme") d = `M${fora} ${y - 3} Q${x} ${y} ${dentro} ${y + 4}`;
  else if (expr === "sono") d = `M${fora} ${y + 4} Q${x} ${y + 1} ${dentro} ${y + 2}`;
  else if (expr === "boceja") d = `M${fora} ${y + 1} Q${x} ${y - 4} ${dentro} ${y + 2}`;
  if (!d) return null;
  return <Fio d={d} sw={3.2} op={0.9} cor={COR_ANJO.cabeloS} />;
};

const BocaA: React.FC<{ expr: ExprAnjo; boca?: number }> = ({ expr, boca }) => {
  const y = -180;
  const aberta = (a: number) => {
    const h = 3 + 13 * a, w = 7 + 3 * a;
    return (
      <g>
        <path d={`M${-w} ${y} Q0 ${y + 3} ${w} ${y} Q${w - 1} ${y + h} 0 ${y + h} Q${-w + 1} ${y + h} ${-w} ${y} Z`} fill={BOCA} stroke={L} strokeWidth={3} strokeLinejoin="round" />
        {a > 0.45 && <path d={`M-5 ${y + h - 2} Q0 ${y + h - 7} 5 ${y + h - 2} Q0 ${y + h} -5 ${y + h - 2} Z`} fill={LINGUA} />}
      </g>
    );
  };
  if (boca !== undefined && boca > 0.12 && expr !== "boceja") return aberta(Math.min(1, boca));
  switch (expr) {
    case "feliz": return aberta(0.7);
    case "fala": return aberta(0.5);
    case "boceja": return (
      <g>
        <ellipse cx={0} cy={y + 9} rx={13} ry={17} fill={BOCA} stroke={L} strokeWidth={3} />
        <path d={`M-8 ${y + 18} Q0 ${y + 10} 8 ${y + 18} Q0 ${y + 25} -8 ${y + 18} Z`} fill={LINGUA} />
      </g>
    );
    case "arregalado": return <Fio d={`M-6 ${y + 2} L6 ${y + 2}`} sw={3.2} op={1} cor={L} />;
    case "firme": return <Fio d={`M-9 ${y} q9 5 18 0`} sw={3.2} op={1} cor={L} />;
    case "sono": return <Fio d={`M-6 ${y + 2} Q-3 ${y} 0 ${y + 2} Q3 ${y + 4} 6 ${y + 2}`} sw={3} op={1} cor={L} />;
    case "pisca": return <Fio d={`M-10 ${y - 2} q10 11 20 -1`} sw={3.2} op={1} cor={L} />;
    default: return <Fio d={`M-10 ${y - 2} q10 10 20 0`} sw={3.2} op={1} cor={L} />;
  }
};

export type AnjoProps = {
  /** obrigatório e único na tela */
  id: string;
  expr?: ExprAnjo;
  pose?: PoseAnjo;
  /** posição da mão (px, escala 1). Ver ANJO_REF.maos. Alcance máx. 120 do ombro. */
  maoE?: Pt; maoD?: Pt;
  objE?: React.ReactNode; objD?: React.ReactNode;
  /** 0..1: 0 = asas fechadinhas atrás das costas; 1 = abertas por cima (envergadura ≈ ±250) */
  asasAbertas?: number;
  /** −1..1: batida das asas (somada ao ângulo) */
  bate?: number;
  vira?: number; incl?: number; olhar?: Pt;
  boca?: number;
  piscar?: boolean;
  /** desenha a banquetinha embaixo no "sentado" (padrão true) */
  banquinho?: boolean;
  /** tempo (s): auréola flutua e cintila */
  a?: number;
  /** 0..1 brilho dourado suave em volta (presença) */
  brilho?: number;
  sombra?: boolean;
  /** risquinhos de "acordei!" (depois do bocejo) */
  reacao?: boolean;
};

/**
 * ANJO de vigia. Pés na origem; altura ≈ 296 (auréola até ≈ −318). Mais ou menos do tamanho do Carneiro.
 * Poses: "pe" (de guarda / acenando) e "sentado" (na banquetinha — o tronco desce 20).
 * Expressões: atento (olhos BEM abertos) · arregalado (DEUS NÃO!) · sorri · feliz · pisca (piscadela) · boceja · sono · fala · doce · firme.
 * Ex.: vigia → pose="sentado" expr="atento" maoD={ANJO_REF.maos.lanterna[1]} objD={<Lanterna a={a}/>}
 */
export const Anjo: React.FC<AnjoProps> = ({
  id, expr = "atento", pose = "pe", maoE, maoD, objE, objD, asasAbertas = 0, bate = 0, vira = 0, incl = 0, olhar = [0, 0], boca, piscar,
  banquinho = true, a = 0, brilho = 0, sombra = true, reacao,
}) => {
  const C = COR_ANJO;
  const sent = pose === "sentado";
  const oy = sent ? ANJO_REF.sentadoDesce : 0;
  const omb = (l: number): Pt => [l * 44, -146 + oy];
  const padrao = (l: number): Pt => (sent ? [l * 62, -70] : [l * 66, -96]);
  const ajusta = (p?: Pt): Pt | undefined => (p ? [p[0], p[1] + (sent ? 0 : 0)] : undefined);
  const mE = alcanca(omb(-1), ajusta(maoE) ?? padrao(-1)), mD = alcanca(omb(1), ajusta(maoD) ?? padrao(1));
  const ab = c01(asasAbertas);
  const dx = vira * 12, dxF = vira * 4;
  const sxE = 1 - 0.25 * Math.max(0, -vira), sxD = 1 - 0.25 * Math.max(0, vira);
  const exE = -22 * (1 - 0.15 * Math.max(0, -vira)), exD = 22 * (1 - 0.15 * Math.max(0, vira));
  const fechaE = !!piscar && expr !== "sorri" && expr !== "boceja";
  const fechaD = fechaE || expr === "pisca";
  const flut = 3 * Math.sin(a * 2);
  const braco = (l: number, mao: Pt, obj?: React.ReactNode) => {
    const o = omb(l);
    const sobe = mao[1] < o[1] - 10;
    const m = manga(o, mao, sobe ? 0.16 : 0.1, l, 14, 19);
    return (
      <g key={l}>
        <g transform={`translate(${mao[0]} ${mao[1]}) rotate(${m.ang})`}>
          <circle cx={9} cy={0} r={12.5} fill={C.pele} stroke={L} strokeWidth={SW} />
          <path d={`M6 ${l * -11} q6 ${l * -8} 11 ${l * -1}`} fill={C.pele} stroke={L} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <Forma d={m.d} fill={C.tunica} linha={L} sw={SW} peso={0} pig={false} />
        <path d={`M${f1(m.punhoA[0])} ${f1(m.punhoA[1])} L${f1(m.punhoB[0])} ${f1(m.punhoB[1])}`} stroke={C.ouro} strokeWidth={5} strokeLinecap="round" />
        {obj && <g transform={`translate(${mao[0]} ${mao[1]})`}>{obj}</g>}
      </g>
    );
  };
  const bracoNaFrente = (p: Pt) => p[1] < -164 + oy || (Math.abs(p[0]) < 46 && p[1] < -90 + oy);
  const frenteE = bracoNaFrente(mE), frenteD = bracoNaFrente(mD);
  return (
    <g>
      {brilho > 0.01 && <Glow id={`${id}br`} cx={0} cy={-170} rx={260} ry={290} cor="#ffe9a8" op={0.5 * c01(brilho)} miolo={0.5} />}
      {sombra && <ellipse cx={4} cy={3} rx={sent ? 92 : 86} ry={11} fill={L} opacity={0.14} />}
      {sent && banquinho && <Banquinho />}
      {/* asas (atrás de tudo) */}
      <g transform={`translate(0 ${oy})`}>
        <Asa abre={ab} bate={bate} />
        <g transform="scale(-1 1)"><Asa abre={ab} bate={bate} /></g>
      </g>
      {/* canelinhas (sentado: as pernas pendem do banquinho) */}
      {sent && [-1, 1].map((l) => (
        <path key={`c${l}`} d={`M${l * 30 - 11} -44 L${l * 30 - 10} -12 L${l * 30 + 10} -12 L${l * 30 + 11} -44 Z`} fill={C.pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      ))}
      {/* pés (sandalinha) */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * (sent ? 30 : 26)} -8)`}>
          <ellipse rx={18} ry={10} fill={C.pele} stroke={L} strokeWidth={SW} />
          <path d={`M${-l * 5} -9 q${l * 4} 9 ${-l * 2} 18`} stroke="#b47543" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {!frenteE && braco(-1, mE, objE)}
      {!frenteD && braco(1, mD, objD)}
      {/* pescoço + túnica */}
      <path d={`M-13 ${-170 + oy} L-14 ${-150 + oy} L14 ${-150 + oy} L13 ${-170 + oy} Z`} fill={C.pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
      <g transform={sent ? undefined : undefined}>
        <Forma id={`${id}tn`} d={sent ? TUNICA_SENT : TUNICA} fill={C.tunica} linha={L} sw={SW} peso={0} pig={false}>
          <Somb d={sent ? "M24 -150 C40 -110 56 -70 80 -60 L100 -10 L100 -150 Z" : "M22 -170 C40 -120 54 -70 66 -12 L100 -12 L100 -170 Z"} op={0.13} />
          {sent
            ? <Fio d="M-46 -66 C-30 -56 -12 -54 0 -58 C12 -54 30 -56 46 -66 M-8 -96 C-6 -84 -4 -72 -2 -62" sw={2.6} op={0.4} cor={L} />
            : <Fio d="M-22 -80 C-26 -60 -32 -40 -38 -16 M20 -80 C24 -60 28 -40 34 -16 M-2 -76 C-2 -56 -4 -36 -6 -14" sw={2.6} op={0.4} cor={L} />}
          {/* barra dourada */}
          <path d={sent ? "M-90 -52 C-40 -40 40 -40 90 -52 L90 0 L-90 0 Z" : "M-96 -28 C-40 -14 40 -14 96 -28 L96 0 L-96 0 Z"} fill={C.ouro} />
          <path d={sent ? "M-90 -52 C-40 -40 40 -40 90 -52" : "M-96 -28 C-40 -14 40 -14 96 -28"} stroke={L} strokeWidth={3} fill="none" />
          {/* golinha */}
          <path d={`M-24 ${-156 + oy} C-12 ${-144 + oy} 12 ${-144 + oy} 24 ${-156 + oy}`} stroke={L} strokeWidth={3} fill="none" />
        </Forma>
        {/* faixa dourada na cintura com laço */}
        <path d={`M-62 ${-104 + oy} C-25 ${-92 + oy} 25 ${-92 + oy} 62 ${-104 + oy} L63 ${-88 + oy} C26 ${-76 + oy} -26 ${-76 + oy} -63 ${-88 + oy} Z`} fill={C.ouro} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        <g transform={`translate(16 ${-88 + oy})`}>
          <path d="M2 2 L14 0 L19 34 L7 37 Z" fill={C.ouro} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M-8 3 L4 2 L4 30 L-8 28 Z" fill={C.ouroS} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <circle cx={3} cy={0} r={7} fill={C.ouro} stroke={L} strokeWidth={3.4} />
        </g>
        {/* estrelinha bordada no peito */}
        <path d={estrela5(-26, -124 + oy, 8)} fill={C.ouro} stroke={L} strokeWidth={2} strokeLinejoin="round" />
      </g>
      {/* cabeça */}
      <g transform={`translate(0 ${oy}) rotate(${incl} 0 -160)`}>
        {/* auréola flutuando */}
        <g transform={`translate(0 ${f1(flut)})`}>
          <ellipse cx={0} cy={-300} rx={48} ry={13} fill="none" stroke={L} strokeWidth={15} />
          <ellipse cx={0} cy={-300} rx={48} ry={13} fill="none" stroke={C.aureola} strokeWidth={7.6} />
          <path d="M-30 -308 Q-8 -314 14 -312" stroke="#fffbe6" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
          <Glow id={`${id}au`} cx={0} cy={-300} rx={80} ry={34} cor="#fff1b8" op={0.45 + 0.15 * Math.sin(a * 3)} />
        </g>
        <g transform={`translate(${dxF} 0)`}>
          <Forma id={`${id}ct`} d={CABELO_TRAS} fill={C.cabelo} linha={L} sw={SW} peso={0} pig={false}>
            <Somb d="M-90 -200 C-50 -170 50 -170 90 -200 L90 -150 L-90 -150 Z" op={0.16} />
          </Forma>
          {[-1, 1].map((l) => <ellipse key={l} cx={l * 57} cy={-210} rx={8} ry={11} fill={C.pele} stroke={L} strokeWidth={SW} />)}
          <path d={ROSTO} fill={C.pele} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
        </g>
        <g transform={`translate(${dx * 0.5} 0)`}>
          <path d={FRANJA} fill={C.cabelo} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <Fio d="M-30 -262 q8 -8 16 -2 M4 -266 q8 -8 16 -1 M30 -258 q7 -6 12 1 M-46 -246 q5 -6 10 -2" sw={2.4} op={0.5} cor={L} />
          {/* cachinho na testa */}
          <path d="M-6 -240 C-14 -230 -2 -222 4 -230" fill="none" stroke={L} strokeWidth={3} strokeLinecap="round" />
        </g>
        <g transform={`translate(${dx} 0)`}>
          <g opacity={0.6}><ellipse cx={-36} cy={-186} rx={10} ry={6} fill={C.rosa} /><ellipse cx={36} cy={-186} rx={10} ry={6} fill={C.rosa} /></g>
          <OlhoA x={exE} sx={sxE} expr={expr} olhar={olhar} lado={-1} fecha={fechaE} />
          <OlhoA x={exD} sx={sxD} expr={expr} olhar={olhar} lado={1} fecha={fechaD} />
          <SobrA x={exE} lado={-1} expr={expr} />
          <SobrA x={exD} lado={1} expr={expr} />
          <g transform={`translate(${vira * 4} 0)`}>
            <Fio d="M-4 -194 q4 5 8 0" sw={3} op={0.9} cor={L} />
            <BocaA expr={expr} boca={boca} />
          </g>
          {expr === "boceja" && <g fill="#cfe6ff" stroke={L} strokeWidth={2}><path d="M-48 -214 q-4 8 0 12 q4 -4 0 -12 z" /></g>}
        </g>
        {reacao && <Fio d="M72 -268 l16 -14 M58 -290 l6 -20 M86 -244 l22 -4 M-72 -268 l-16 -14 M-58 -290 l-6 -20" sw={3.4} op={1} cor={L} />}
      </g>
      {frenteE && braco(-1, mE, objE)}
      {frenteD && braco(1, mD, objD)}
    </g>
  );
};

// ================================================================== BARRACA DO ANJO
/** geometria da BarracaAnjo (s = 1). Origem = meio da frente, no chão. */
export const BARRACA = {
  larg: 380, topo: [0, -300] as Pt,
  /** centro da porta (luz quente lá dentro) */
  porta: [0, -84] as Pt,
  /** gancho do poste (a Lanterna pendura aqui: origem da Lanterna = alça) */
  gancho: [-222, -198] as Pt,
  /** ponta da bandeirinha */
  bandeira: [6, -380] as Pt,
  estacas: [[-232, 4], [232, 4], [338, -26]] as Pt[],
  /** onde pôr o Anjo sentado de vigia (pés), do lado direito da porta, de frente pra câmera */
  anjo: [250, 34] as Pt,
} as const;

/**
 * Barraca de acampamento do anjo (em A, vista 3/4): lona creme com faixa dourada, porta aberta com abas amarradas,
 * luz quente lá dentro (almofadinha e cobertor), poste com gancho, bandeirinha com estrela no topo.
 * `monta` 0..1: 0–.22 estacas batem · .2–.45 varetas sobem · .45–.82 lona sobe (com mola) · .8–1 bandeirinha + cordas.
 * `luz` 0..1 (lá dentro + brilho no chão). `lanterna` 0..1 = lampião pendurado no gancho (aceso nesse valor; undefined = sem).
 * `a` = tempo (s): bandeirinha tremula, chama. Largura ≈ 380 (+ estacas/poste ≈ 600), altura ≈ 300 (+ bandeira ≈ 390).
 */
export const BarracaAnjo: React.FC<{ monta?: number; luz?: number; lanterna?: number; a?: number; s?: number; id?: string; poste?: boolean }> = ({
  monta = 1, luz = 1, lanterna, a = 0, s = 1, id = "bar", poste = true,
}) => {
  const m = c01(monta);
  const kE = c01(m / 0.22), kV = c01((m - 0.2) / 0.25), kL = c01((m - 0.45) / 0.37), kB = c01((m - 0.8) / 0.2);
  const k = c01(luz) * kL;
  const lona = easeOutBack(kL);
  const C = COR_ANJO;
  const LONA = "#f6e7c6", LONA_S = "#e2cfa4";
  const dentroCor = (() => {
    const a1 = [0x3d, 0x3b, 0x5e], a2 = [0xff, 0xd9, 0x8a];
    return `rgb(${a1.map((v, i) => Math.round(mix(v, a2[i], k))).join(",")})`;
  })();
  const estaca = (x: number, y: number, i: number) => {
    const t = c01(kE * 3 - i * 0.9);
    if (t <= 0) return null;
    const cai = (1 - Math.min(1, t * 1.6)) * -70;
    return (
      <g key={i} transform={`translate(${x} ${y + cai})`} opacity={Math.min(1, t * 3)}>
        <path d="M-5 -26 L5 -26 L3 6 L0 12 L-3 6 Z" fill="#a8714a" stroke={L} strokeWidth={3} strokeLinejoin="round" />
        <rect x={-8} y={-30} width={16} height={7} rx={2} fill="#c99363" stroke={L} strokeWidth={2.6} />
        {t > 0.6 && t < 0.95 && <Fio d="M-18 -10 l-10 -4 M18 -10 l10 -4 M-14 -24 l-8 -10 M14 -24 l8 -10" sw={2.6} op={1} cor={L} />}
      </g>
    );
  };
  // varetas (crescem do chão)
  const vareta = (x0: number, y0: number, x1: number, y1: number, key: string) => {
    const t = kV;
    if (t <= 0) return null;
    return <g key={key}><path d={`M${x0} ${y0} L${f1(mix(x0, x1, t))} ${f1(mix(y0, y1, t))}`} stroke={L} strokeWidth={10} strokeLinecap="round" /><path d={`M${x0} ${y0} L${f1(mix(x0, x1, t))} ${f1(mix(y0, y1, t))}`} stroke="#a8714a" strokeWidth={4.4} strokeLinecap="round" /></g>;
  };
  const frente = "M-190 0 L0 -300 L190 0 Z";
  const lado = "M0 -300 L112 -328 L300 -30 L190 0 Z";
  const porta = "M-86 0 C-60 -70 -24 -150 0 -206 C24 -150 60 -70 86 0 Z";
  const fid = `${id}f`;
  const flag = (() => {
    const w1 = 8 * Math.sin(a * 6), w2 = 6 * Math.sin(a * 6 + 1.4);
    return `M4 -376 C24 ${-372 + w1 * 0.4} 46 ${-366 + w1} 66 ${-358 + w2} C46 ${-350 + w2} 24 ${-346 + w1 * 0.4} 4 ${-340} Z`;
  })();
  return (
    <g transform={`scale(${s})`}>
      {/* brilho quente no chão (por baixo) */}
      {k > 0.01 && (
        <g>
          <Glow id={`${id}g1`} cx={0} cy={10} rx={300} ry={80} cor="#ffcf6a" op={0.5 * k} />
          <Glow id={`${id}g2`} cx={0} cy={-120} rx={330} ry={300} cor="#ffd98a" op={0.22 * k} />
        </g>
      )}
      <ellipse cx={60} cy={2} rx={290 * Math.max(0.2, kL)} ry={14} fill={L} opacity={0.16 * Math.max(0.3, kL)} />
      {/* estacas */}
      {BARRACA.estacas.map(([x, y], i) => estaca(x, y, i))}
      {/* cordas (aparecem com a lona) */}
      {kL > 0.6 && (
        <g opacity={c01((kL - 0.6) / 0.3)}>
          <path d="M-232 -20 L-120 -186 M232 -20 L120 -186 M338 -50 L220 -230" stroke={L} strokeWidth={4.6} strokeLinecap="round" />
          <path d="M-232 -20 L-120 -186 M232 -20 L120 -186 M338 -50 L220 -230" stroke="#e8dcc0" strokeWidth={2} strokeLinecap="round" />
        </g>
      )}
      {/* varetas */}
      {kL < 1 && (
        <g>
          {vareta(-180, 0, 0, -300, "v1")}{vareta(180, 0, 0, -300, "v2")}{vareta(290, -30, 112, -328, "v3")}
          {kV >= 1 && <path d="M0 -300 L112 -328" stroke={L} strokeWidth={10} strokeLinecap="round" />}
          {kV >= 1 && <path d="M0 -300 L112 -328" stroke="#a8714a" strokeWidth={4.4} strokeLinecap="round" />}
        </g>
      )}
      {/* lona (sobe do chão com mola) */}
      {kL > 0 && (
        <g transform={`translate(0 0) scale(${f1(mix(0.9, 1, Math.min(1, kL * 1.5)))} ${f1(Math.max(0.001, lona))})`}>
          <Forma id={`${id}l`} d={lado} fill={LONA_S} linha={L} sw={SW} peso={0} pig={false}>
            <path d="M0 -300 L112 -328 L134 -294 L22 -268 Z" fill={C.ouro} />
            <Fio d="M60 -280 C100 -200 150 -110 200 -40 M120 -290 C160 -210 210 -120 250 -50" sw={2.6} op={0.35} cor={L} />
            <path d="M150 -40 L290 -60 L300 -30 L190 0 Z" fill={C.ouro} opacity={0.9} />
          </Forma>
          <Forma id={fid} d={frente} fill={LONA} linha={L} sw={SW} peso={0} pig={false}>
            {/* faixas douradas nas bordas e na barra */}
            <path d="M-190 0 L0 -300 L190 0 L162 0 L0 -256 L-162 0 Z" fill={C.ouro} />
            <path d="M-190 0 L190 0 L180 -18 L-180 -18 Z" fill={C.ouro} />
            <Somb d="M0 -300 L190 0 L90 0 L0 -180 Z" op={0.1} />
          </Forma>
          <path d="M-162 0 L0 -256 L162 0" fill="none" stroke={L} strokeWidth={2.6} opacity={0.7} />
          <path d="M-180 -18 L180 -18" fill="none" stroke={L} strokeWidth={2.6} opacity={0.7} />
          {/* porta aberta: dentro quente */}
          <path d={porta} fill={dentroCor} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
          <clipPath id={`${id}p`}><path d={porta} /></clipPath>
          <g clipPath={`url(#${id}p)`}>
            {k > 0.01 && <Glow id={`${id}g3`} cx={0} cy={-60} rx={120} ry={150} cor="#fff4cc" op={0.85 * k} />}
            {/* almofadinha e cobertor lá dentro */}
            <path d="M-50 -8 C-50 -30 -10 -34 -4 -20 C-2 -8 -20 -2 -50 -8 Z" fill="#f6c8b4" stroke={L} strokeWidth={3} strokeLinejoin="round" opacity={0.95} />
            <path d="M-10 0 C-6 -20 40 -26 70 -14 L80 0 Z" fill="#9cc0de" stroke={L} strokeWidth={3} strokeLinejoin="round" />
            <path d="M6 -10 q20 -8 44 -4" stroke="#fff6e4" strokeWidth={2.4} strokeDasharray="6 5" fill="none" />
          </g>
          {/* abas amarradas */}
          {[-1, 1].map((l) => (
            <g key={l} transform={`scale(${l} 1)`}>
              <path d="M0 -206 C-26 -150 -62 -70 -86 0 L-118 0 C-104 -40 -84 -80 -70 -98 C-92 -110 -70 -160 0 -206 Z" fill={LONA_S} stroke={L} strokeWidth={SW} strokeLinejoin="round" />
              <Fio d="M-24 -168 C-46 -130 -70 -80 -90 -24" sw={2.4} op={0.4} cor={L} />
              <path d="M-96 -104 q16 6 30 -2" stroke={C.ouroS} strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx={-80} cy={-100} r={5} fill={C.ouro} stroke={L} strokeWidth={2.4} />
            </g>
          ))}
          {/* topo da vareta */}
          <path d="M0 -300 L0 -340" stroke={L} strokeWidth={9} strokeLinecap="round" />
          <path d="M0 -300 L0 -340" stroke="#a8714a" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {/* bandeirinha com estrela */}
      {kB > 0 && (
        <g transform={`translate(0 -300) scale(${f1(easeOutBack(kB))}) translate(0 300)`}>
          <path d="M0 -300 L0 -384" stroke={L} strokeWidth={8} strokeLinecap="round" />
          <path d="M0 -300 L0 -384" stroke="#c99363" strokeWidth={3.4} strokeLinecap="round" />
          <circle cx={0} cy={-388} r={6} fill={C.ouro} stroke={L} strokeWidth={2.6} />
          <path d={flag} fill="#f08a6b" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d={estrela5(26, -358 + 4 * Math.sin(a * 6), 9)} fill="#fff6d6" stroke={L} strokeWidth={1.8} strokeLinejoin="round" />
        </g>
      )}
      {/* poste com gancho (o lampião pendura aqui) */}
      {poste && kE > 0 && (
        <g transform={`translate(-246 4) scale(1 ${f1(Math.max(0.01, c01(kE * 1.6)))}) translate(246 -4)`}>
          <path d="M-246 4 L-246 -196 C-246 -214 -222 -214 -222 -196" fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" />
          <path d="M-246 4 L-246 -196 C-246 -214 -222 -214 -222 -196" fill="none" stroke="#a8714a" strokeWidth={5} strokeLinecap="round" />
          <path d="M-232 -190 L-246 -186" stroke={L} strokeWidth={0} />
        </g>
      )}
      {lanterna !== undefined && poste && kE >= 0.62 && (
        <g transform="translate(-222 -198)"><Lanterna luz={lanterna} a={a} id={`${id}ln`} s={0.85} /></g>
      )}
    </g>
  );
};
