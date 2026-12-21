// Peças fixas do ep. 23 "É pecado ou não?" (feitas pelo diretor; as partes IMPORTAM, não editam).
// - PERGUNTAS: as 10 perguntas com o veredito de cada uma.
// - Tia: a "tia crente" (Pessoa2 + óculos + coque + carimbo na mão). Ela carimba PECADO em tudo, por reflexo.
// - CarimboMao: o carimbo de madeira da tia. MarcaPecado: a marca "PECADO!" que ela deixa (pode ser riscada / arrancada).
// - CarimboVeredito: o carimbo GRANDE da Bíblia (É PECADO / NÃO É PECADO / DEPENDE), o golpe principal de cada pergunta.
// - CartaoPergunta: o cartão de papel com "PERGUNTA n/10" + a pergunta (palavra-chave entre *asteriscos* fica vermelha).
// - SalaTia: a sala da casa da tia (cenário-casa do episódio: gancho, reflexo da tia em cada pergunta e final).
import React from "react";
import { interpolate } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { mola } from "../04-como-vai-ser-o-ceu/kit";
import { Ps } from "./comum";

type Pt = [number, number];
const L = M.linha;

// ------------------------------------------------------------------ perguntas
export type Vered = "PECADO" | "NAO" | "DEPENDE";
export const VER: Record<Vered, { cor: string; escuro: string; l1: string; l2?: string }> = {
  PECADO: { cor: "#b4452f", escuro: "#8f3427", l1: "É PECADO" },
  NAO: { cor: "#3f7d4c", escuro: "#2e5f39", l1: "NÃO É", l2: "PECADO" },
  DEPENDE: { cor: "#c47f12", escuro: "#9a630c", l1: "DEPENDE" },
};
export const PERGUNTAS: { n: number; curto: string; txt: string; v: Vered }[] = [
  { n: 1, curto: "CERVEJA", txt: "Tomar uma *cerveja* é pecado?", v: "DEPENDE" },
  { n: 2, curto: "RIR DO EX", txt: "Rir quando o *ex* se dá mal é pecado?", v: "PECADO" },
  { n: 3, curto: "DESABAFAR", txt: "*Desabafar* com Deus é pecado?", v: "NAO" },
  { n: 4, curto: "PEDIR SINAL", txt: "Pedir um *sinal* pra Deus é pecado?", v: "DEPENDE" },
  { n: 5, curto: "DORMIR NO CULTO", txt: "*Dormir* no culto é pecado?", v: "NAO" },
  { n: 6, curto: "MORAR JUNTO", txt: "*Morar junto* antes de casar é pecado?", v: "PECADO" },
  { n: 7, curto: "TRABALHAR DOMINGO", txt: "Trabalhar no *domingo* é pecado?", v: "NAO" },
  { n: 8, curto: "POSTAR JEJUM", txt: "Postar que tá *jejuando* é pecado?", v: "DEPENDE" },
  { n: 9, curto: "SONEGAR", txt: "*Sonegar* imposto é pecado?", v: "PECADO" },
  { n: 10, curto: "BET", txt: "Apostar na *bet* é pecado?", v: "PECADO" },
];

// ------------------------------------------------------------------ texto com *destaque*
export const TextoDestaque: React.FC<{ txt: string; x: number; y: number; tam: number; cor?: string; corD?: string; anchor?: "start" | "middle" | "end"; fonte?: string }> = ({
  txt, x, y, tam, cor = COR.tinta, corD = COR.verm, anchor = "middle", fonte = FONTE.titulo,
}) => {
  const partes = txt.split("*");
  return (
    <text x={x} y={y} fontFamily={fonte} fontSize={tam} fill={cor} textAnchor={anchor}>
      {partes.map((p, i) => <tspan key={i} fill={i % 2 ? corD : cor}>{p}</tspan>)}
    </text>
  );
};
/** largura aproximada de um texto na Londrina (para caixas) */
export const largTexto = (txt: string, tam: number) => txt.replace(/\*/g, "").length * tam * 0.47;

// ------------------------------------------------------------------ carimbo de madeira (na mão da tia)
/** origem = centro da base de borracha; o cabo sobe em −y. `tinta` 0..1 = quanto de tinta vermelha na borracha */
export const CarimboMao: React.FC<{ s?: number; rot?: number; tinta?: number }> = ({ s = 1, rot = 0, tinta = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
    <ellipse cx={0} cy={-96} rx={26} ry={22} fill="#a86b3c" stroke={L} strokeWidth={4} />
    <ellipse cx={-8} cy={-102} rx={8} ry={5} fill="#fff" opacity={0.35} />
    <path d="M-11 -78 L11 -78 L14 -30 L-14 -30 Z" fill="#8b5a35" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-52 -32 L52 -32 L56 -6 L-56 -6 Z" fill="#c08350" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-50 -6 L50 -6 L50 6 L-50 6 Z" fill={tinta > 0.5 ? "#b4452f" : "#7a5a48"} stroke={L} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

// ------------------------------------------------------------------ marca da tia ("PECADO!")
/** a marca vermelha torta que a tia deixa. `de` = instante do golpe. `risca` 0..1 risca a marca (quando a Bíblia discorda);
 * `cai` 0..1 = a marca descola e cai (alternativa ao risco). */
export const MarcaPecado: React.FC<{ a: number; de: number; x: number; y: number; s?: number; rot?: number; risca?: number; cai?: number }> = ({
  a, de, x, y, s = 1, rot = -9, risca = 0, cai = 0,
}) => {
  if (a < de) return null;
  const k = mola(a, de, { damping: 12, stiffness: 300 });
  const sc = s * interpolate(k, [0, 1], [1.7, 1]);
  const dy = cai * cai * 900, dr = cai * 40;
  const c = "#b4452f";
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot + dr}) scale(${sc})`} opacity={Math.min(1, k * 3) * (1 - cai * 0.3)} filter="url(#tinta)">
      <path d="M-178 -62 L180 -70 L186 62 L-184 68 Z" fill="none" stroke={c} strokeWidth={10} />
      <text x={0} y={34} fontFamily={FONTE.titulo} fontSize={96} fill={c} textAnchor="middle" letterSpacing={4}>PECADO!</text>
      {[[-150, -80, 7], [168, 70, 6], [190, -40, 4], [-196, 40, 5]].map(([px, py, r], i) => <circle key={i} cx={px} cy={py} r={r} fill={c} />)}
      {risca > 0 && (
        <path d="M-200 50 L200 -40" stroke="#2b1d17" strokeWidth={16} strokeLinecap="round" strokeDasharray={460} strokeDashoffset={460 * (1 - Math.min(1, risca))} />
      )}
    </g>
  );
};

// ------------------------------------------------------------------ carimbo grande da Bíblia (veredito)
/** O GOLPE de cada pergunta. Bate em escala 2,4 → 1 com mola, espirra tinta. Sempre legível (cartão de papel por trás). */
export const CarimboVeredito: React.FC<{ tipo: Vered; a: number; de: number; x?: number; y?: number; s?: number; rot?: number }> = ({
  tipo, a, de, x = 960, y = 520, s = 1, rot = -6,
}) => {
  if (a < de) return null;
  const v = VER[tipo];
  const k = mola(a, de, { damping: 11, stiffness: 240 });
  const sc = s * interpolate(k, [0, 1], [2.4, 1]);
  const duas = !!v.l2;
  const w = Math.max(v.l1.length, v.l2?.length ?? 0) * 74 + 150;
  const h = duas ? 300 : 210;
  const resp = a - de;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 2.5)}>
      <g filter="url(#tinta)">
        <path d={`M${-w / 2 - 10} ${-h / 2 - 8} L${w / 2 + 12} ${-h / 2 - 14} L${w / 2 + 18} ${h / 2 + 10} L${-w / 2 - 16} ${h / 2 + 14} Z`} fill={COR.papelClaro} opacity={0.94} />
        <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 6} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`} fill="none" stroke={v.cor} strokeWidth={16} />
        <path d={`M${-w / 2 + 22} ${-h / 2 + 20} L${w / 2 - 22} ${-h / 2 + 15} L${w / 2 - 16} ${h / 2 - 20} L${-w / 2 + 16} ${h / 2 - 15} Z`} fill="none" stroke={v.cor} strokeWidth={5} />
        {duas ? (
          <>
            <text x={0} y={-16} fontFamily={FONTE.titulo} fontSize={130} fill={v.cor} textAnchor="middle" letterSpacing={6}>{v.l1}</text>
            <text x={0} y={110} fontFamily={FONTE.titulo} fontSize={110} fill={v.cor} textAnchor="middle" letterSpacing={6}>{v.l2}</text>
          </>
        ) : (
          <text x={tipo === "DEPENDE" ? 40 : 0} y={50} fontFamily={FONTE.titulo} fontSize={140} fill={v.cor} textAnchor="middle" letterSpacing={6}>{v.l1}</text>
        )}
        {tipo === "DEPENDE" && (
          // balancinha
          <g transform={`translate(${-w / 2 + 92} 6) rotate(${8 * Math.sin(resp * 5) * Math.exp(-resp * 1.2)})`} stroke={v.cor} strokeWidth={8} fill="none" strokeLinecap="round">
            <path d="M0 -58 L0 50 M-38 50 L38 50 M-52 -40 L52 -40" />
            <path d="M-52 -40 L-70 0 M-52 -40 L-34 0 M-74 0 Q-52 22 -30 0" />
            <path d="M52 -40 L34 0 M52 -40 L70 0 M30 0 Q52 22 74 0" />
          </g>
        )}
      </g>
      {/* respingos de tinta no impacto */}
      {resp < 0.6 && [[-1, -1], [1, -0.7], [1.1, 0.8], [-1.05, 0.9], [0.2, -1.2], [-0.3, 1.25]].map(([dx, dy], i) => {
        const p = Math.min(1, resp / 0.25);
        return <circle key={i} cx={dx * (w / 2 + 30 + 40 * p)} cy={dy * (h / 2 + 20 + 30 * p)} r={(9 - i) * (1 - resp / 0.6)} fill={v.cor} />;
      })}
    </g>
  );
};

// ------------------------------------------------------------------ cartão da pergunta
/** cartão de papel com "PERGUNTA n/10" e a pergunta; entra caindo com mola em `de`; `sai` (instante) recolhe pra cima. */
export const CartaoPergunta: React.FC<{ n: number; a: number; de: number; sai?: number; x?: number; y?: number; s?: number; rot?: number; txt?: string }> = ({
  n, a, de, sai, x = 1230, y = 150, s = 1, rot = -1.5, txt,
}) => {
  if (a < de - 0.01) return null;
  const P = PERGUNTAS[n - 1];
  const t = txt ?? P.txt;
  const k = mola(a, de, { damping: 12, stiffness: 190 });
  const ks = sai !== undefined && a > sai ? Math.min(1, (a - sai) / 0.3) : 0;
  const tam = t.replace(/\*/g, "").length > 30 ? 70 : 84;
  const w = Math.max(largTexto(t, tam) + 110, 520);
  const yy = y + interpolate(k, [0, 1], [-260, 0]) - ks * ks * 420;
  return (
    <g transform={`translate(${x} ${yy}) rotate(${rot + (1 - k) * 6}) scale(${s})`} filter="url(#tinta)">
      <path d={`M${-w / 2} -78 L${w / 2} -86 L${w / 2 + 8} 74 L${-w / 2 - 6} 82 Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 30} -82 L${-w / 2 + 210} -88 L${-w / 2 + 214} -128 L${-w / 2 + 26} -124 Z`} fill={COR.tinta} />
      <text x={-w / 2 + 120} y={-96} fontFamily={FONTE.titulo} fontSize={38} fill={COR.papel} textAnchor="middle" letterSpacing={2}>{`PERGUNTA ${n}/10`}</text>
      <TextoDestaque txt={t} x={0} y={tam * 0.36} tam={tam} />
    </g>
  );
};

// ------------------------------------------------------------------ a tia
/** Tia crente: vestido azul, xale rosa, cabelo grisalho em coque, óculos redondos. Pés na origem (altura ≈ 372·s).
 * `carimbo` = segura o CarimboMao na mão direita (maoD). `bate` 0..1 = carimbo descendo (use com `maoD` vindo de cima). */
export const TIA_PRE: Partial<Pessoa2Props> = {
  mulher: true, tunica: "#6f8fbf", faixa: null as unknown as string, manto: { tipo: "xale", cor: "#e3a4a8" }, cabeloTipo: "curto", cabelo: "#a59a90", pele: PELE.clara,
};
type TiaProps = Partial<Pessoa2Props> & { id: string; x: number; y: number; s?: number; a: number; olho?: Pt; esp?: boolean; rot?: number; ss?: Pt; carimbo?: boolean; carimboRot?: number };
export const Tia: React.FC<TiaProps> = ({ carimbo = true, carimboRot = 0, vira = 0, ...p }) => {
  const dxF = (vira ?? 0) * 3;
  const exE = -20 * (1 - 0.15 * Math.max(0, -(vira ?? 0))) + dxF, exD = 20 * (1 - 0.15 * Math.max(0, vira ?? 0)) + dxF;
  return (
    <Ps
      {...TIA_PRE}
      {...p}
      vira={vira}
      objD={carimbo ? <g transform="translate(6 30)"><CarimboMao s={0.62} rot={carimboRot} /></g> : p.objD}
      atras={<g><circle cx={dxF * 2} cy={-372} r={30} fill="#a59a90" stroke={L} strokeWidth={4} /><path d={`M${dxF * 2 - 16} -384 q16 -10 32 0`} fill="none" stroke={L} strokeWidth={2.6} opacity={0.5} /></g>}
      frente={
        <g fill="none" stroke={L} strokeWidth={3.6}>
          <circle cx={exE} cy={-298} r={17} fill="#ffffff" fillOpacity={0.18} />
          <circle cx={exD} cy={-298} r={17} fill="#ffffff" fillOpacity={0.18} />
          <path d={`M${exE + 17} -300 Q${(exE + exD) / 2} -306 ${exD - 17} -300`} />
        </g>
      }
    />
  );
};

// ------------------------------------------------------------------ sala da tia (fundo)
/** Sala da casa da tia, de dia. 1920x1080. `luz` 0..1 escurece (0 = normal). */
export const SalaTia: React.FC<{ a: number; luz?: number; semSofa?: boolean }> = ({ a, luz = 0, semSofa }) => {
  const balanca = Math.sin(a * 1.3) * 1.5;
  return (
    <g>
      {/* parede */}
      <rect x={-200} y={-200} width={2320} height={1020} fill="#f1ddb7" />
      {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-200 + i * 92} y={-200} width={30} height={1020} fill="#e6caa0" opacity={0.35} />)}
      <rect x={-200} y={760} width={2320} height={22} fill="#d9b98c" stroke={L} strokeWidth={4} />
      {/* chão */}
      <rect x={-200} y={782} width={2320} height={520} fill="#c99a6b" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 280} 782 L${-260 + i * 300} 1300`} stroke={L} strokeWidth={2.6} opacity={0.28} />)}
      <path d="M-200 900 L2120 900 M-200 1060 L2120 1060" stroke={L} strokeWidth={2.6} opacity={0.2} />
      {/* janela */}
      <g filter="url(#t2)">
        <rect x={150} y={200} width={360} height={400} fill="#cfe4ef" stroke={L} strokeWidth={5} />
        <ellipse cx={300} cy={330} rx={90} ry={34} fill="#fffaf0" opacity={0.9} />
        <ellipse cx={420} cy={470} rx={70} ry={26} fill="#fffaf0" opacity={0.8} />
        <path d="M330 200 L330 600 M150 400 L510 400" stroke={L} strokeWidth={5} />
        <path d={`M120 180 Q160 ${400 + balanca * 3} 130 640 L210 640 Q190 400 230 180 Z`} fill="#e7a07a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M540 180 Q500 ${400 - balanca * 3} 530 640 L450 640 Q470 400 430 180 Z`} fill="#e7a07a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        <rect x={100} y={168} width={460} height={20} rx={8} fill="#8b5a35" stroke={L} strokeWidth={4} />
      </g>
      {/* quadro de ponto-cruz */}
      <g filter="url(#t2)" transform={`translate(1000 250) rotate(${balanca * 0.6})`}>
        <path d="M0 -92 L0 -60" stroke={L} strokeWidth={3} />
        <rect x={-150} y={-60} width={300} height={150} fill="#fdf6e4" stroke="#8b5a35" strokeWidth={12} />
        <rect x={-150} y={-60} width={300} height={150} fill="none" stroke={L} strokeWidth={3} />
        <text x={0} y={2} fontFamily={FONTE.mao} fontSize={44} fill="#b4452f" textAnchor="middle">Deus é fiel</text>
        <path d="M-90 40 q20 -18 40 0 q20 18 40 0 q20 -18 40 0 q20 18 40 0" fill="none" stroke="#5f8a62" strokeWidth={4} />
      </g>
      {/* planta */}
      <g filter="url(#t2)" transform="translate(1780 780)">
        <path d="M-60 0 L60 0 L46 -110 L-46 -110 Z" fill="#c46a3a" stroke={L} strokeWidth={4} strokeLinejoin="round" />
        {[-40, -14, 12, 38].map((dx, i) => (
          <path key={i} d={`M${dx * 0.3} -110 Q${dx} -200 ${dx * 2.2 + Math.sin(a * 1.6 + i) * 6} -${250 + i * 18}`} stroke="#5f8a62" strokeWidth={14} fill="none" strokeLinecap="round" />
        ))}
      </g>
      {/* sofá */}
      {!semSofa && (
        <g filter="url(#t2)" transform="translate(1340 790)">
          <path d="M-360 -250 Q-360 -300 -300 -300 L300 -300 Q360 -300 360 -250 L360 -120 L-360 -120 Z" fill="#b0563f" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-330 -130 L330 -130 L330 -40 L-330 -40 Z" fill="#c2674c" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M0 -130 L0 -40" stroke={L} strokeWidth={3} opacity={0.6} />
          <path d="M-410 -200 Q-410 -230 -380 -230 L-340 -230 Q-320 -230 -320 -200 L-320 -20 L-410 -20 Z" fill="#a14b36" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <path d="M410 -200 Q410 -230 380 -230 L340 -230 Q320 -230 320 -200 L320 -20 L410 -20 Z" fill="#a14b36" stroke={L} strokeWidth={4} strokeLinejoin="round" />
          {/* toalhinha de crochê no encosto */}
          <path d="M-90 -300 L90 -300 L80 -220 Q60 -204 40 -220 Q20 -204 0 -220 Q-20 -204 -40 -220 Q-60 -204 -80 -220 Z" fill="#fffaf0" stroke={L} strokeWidth={3} strokeLinejoin="round" />
          <path d="M-320 -20 L-320 0 M320 -20 L320 0" stroke={L} strokeWidth={8} />
        </g>
      )}
      {/* mesinha com abajur e Bíblia */}
      <g filter="url(#t2)" transform="translate(720 790)">
        <path d="M-90 -130 L90 -130 L80 -118 L-80 -118 Z" fill="#8b5a35" stroke={L} strokeWidth={4} />
        <path d="M-70 -118 L-80 0 M70 -118 L80 0" stroke={L} strokeWidth={8} />
        <path d="M-96 -136 Q-70 -120 -44 -136 Q-18 -120 8 -136 Q34 -120 60 -136 Q86 -120 96 -136" fill="#fffaf0" stroke={L} strokeWidth={3} />
        <rect x={-64} y={-168} width={74} height={30} rx={4} fill="#4a2f1e" stroke={L} strokeWidth={4} />
        <path d="M-27 -164 L-27 -142" stroke="#dcaa48" strokeWidth={4} />
        <path d="M44 -136 L44 -220" stroke={L} strokeWidth={6} />
        <path d="M4 -216 L84 -216 L70 -280 L18 -280 Z" fill="#f4d58d" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
      {luz > 0 && <rect x={-200} y={-200} width={2320} height={1480} fill="#2a2236" opacity={luz * 0.55} style={{ mixBlendMode: "multiply" }} />}
    </g>
  );
};

// ------------------------------------------------------------------ plaquinha de palpite (a ovelha = "você" segura duas)
/** placa num cabinho, pra pôr na mão da ovelha (objE/objD). Origem = mão; a placa fica acima. `on` acende. */
export const Plaquinha: React.FC<{ tipo: "PECADO" | "NAO"; on?: boolean; s?: number; rot?: number }> = ({ tipo, on = false, s = 1, rot = 0 }) => {
  const v = VER[tipo];
  const txt = tipo === "PECADO" ? "PECADO" : "NÃO É";
  return (
    <g transform={`rotate(${rot}) scale(${s})`} filter="url(#t2)">
      <path d="M-4 10 L-4 -120 L4 -120 L4 10 Z" fill="#a86b3c" stroke={L} strokeWidth={3.4} />
      <rect x={-92} y={-210} width={184} height={96} rx={14} fill={on ? v.cor : "#fffaf0"} stroke={L} strokeWidth={4} />
      <text x={0} y={-148} fontFamily={FONTE.titulo} fontSize={42} fill={on ? "#fffaf0" : v.cor} textAnchor="middle" letterSpacing={1}>{txt}</text>
    </g>
  );
};
