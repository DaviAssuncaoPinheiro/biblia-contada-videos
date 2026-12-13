// Elenco e objetos do ep. 13 ("4 vezes que Deus NÃO respondeu"), no traço Tinta e Papel.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps } from "../../estilo/personagens";
import { rng } from "../../estilo/pecas";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;

// ------------------------------------------------------------------ personagens
export const MARTA: Pre = { tunica: "#b5654f", manto: { cor: "#e8d6b0", tipo: "xale" }, cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#7f9a8a" };
export const MARIA_B: Pre = { tunica: "#6f8ea6", manto: { cor: "#ecdcb8", tipo: "xale" }, cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#d9b3a8" };
export const LAZARO: Pre = { tunica: "#c9b68f", manto: { cor: "#7a6a4e", tipo: "xale" }, cabelo: "#3a2618", barba: "curta", barbaCor: "#3a2618", cabeloTipo: "curto" };
/** Lázaro saindo enfaixado (linho branco; as faixas por cima com <Faixas/>) */
export const LAZARO_LINHO: Pre = { tunica: "#f4efe2", tunicaSombra: true, cabelo: "#3a2618", barba: "curta", barbaCor: "#3a2618", cabeloTipo: "lenco", lenco: "#f4efe2" };
export const MENSAGEIRO: Pre = { tunica: "#c9a46a", manto: { cor: "#6b4a3a", tipo: "faixa" }, cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "curto" };
export const ANA: Pre = { tunica: "#8a6aa8", manto: { cor: "#e9dcc0", tipo: "xale" }, cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#c9b6d8" };
export const PENINA: Pre = { tunica: "#d9a03a", manto: { cor: "#b4452f", tipo: "faixa" }, cabelo: "#1f1612", barba: "nenhuma", cabeloTipo: "longo" };
export const ELI: Pre = { tunica: "#f1ead8", manto: { cor: "#4f6f9e", cor2: "#3f5a86", tipo: "faixa" }, cabelo: "#e8e2d6", barba: "longa", barbaCor: "#f1ece2", idade: 0.95, cabeloTipo: "lenco", lenco: "#f6efe0" };
export const HABACUQUE: Pre = { tunica: "#8a9a6a", manto: { cor: "#6b4a3a", tipo: "capa" }, cabelo: "#3a2a20", barba: "cheia", barbaCor: "#3a2a20", cabeloTipo: "curto", idade: 0.25 };
export const SAMUEL: Pre = { tunica: "#e0d2b0", manto: { cor: "#6f5a8a", tipo: "capa" }, cabelo: "#ece6da", barba: "longa", barbaCor: "#f1ece2", idade: 0.8, cabeloTipo: "curto" };
export const DAVI_MENINO: Pre = { tunica: "#c9a46a", manto: { cor: "#8a6a3a", tipo: "xale" }, cabelo: "#a0522d", barba: "nenhuma", cabeloTipo: "curto" };
export const OPERARIO = (i: number): Pre => ([
  { tunica: "#a59a88", cabelo: "#3a2a20", barba: "curta", cabeloTipo: "curto" },
  { tunica: "#b8a07a", cabelo: "#1f1612", barba: "cheia", cabeloTipo: "lenco", lenco: "#c9b08a" },
] as Pre[])[i % 2];

// ------------------------------------------------------------------ objetos
/** pedra redonda do túmulo; `rot` em graus (gira ao rolar) */
export const PedraRedonda: React.FC<{ r?: number; rot?: number; luz?: number }> = ({ r = 175, rot = 0, luz = 0 }) => {
  const g = rng(41);
  const riscos = Array.from({ length: 7 }, () => [g() * 360, 0.25 + g() * 0.55, 0.12 + g() * 0.18] as const);
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {luz > 0 && <circle r={r * 1.5} fill="#fff1c4" opacity={0.45 * luz} />}
      <circle r={r} fill="#9a8e7c" stroke={T} strokeWidth={7} />
      <circle r={r * 0.86} fill="none" stroke={T} strokeWidth={3} opacity={0.5} />
      <g transform={`rotate(${rot})`}>
        {riscos.map(([ang, d, l], i) => {
          const a0 = (ang * Math.PI) / 180;
          const x = Math.cos(a0) * r * d, y = Math.sin(a0) * r * d;
          return <path key={i} d={`M${x} ${y} q${r * l * 0.6} ${-r * l * 0.3} ${r * l} ${r * l * 0.1}`} stroke={T} strokeWidth={3} fill="none" opacity={0.6} />;
        })}
        <path d={`M${-r * 0.2} ${-r * 0.1} L${r * 0.25} ${-r * 0.08}`} stroke={T} strokeWidth={4} opacity={0.6} />
      </g>
      <path d={`M${-r * 0.7} ${-r * 0.45} Q${-r * 0.35} ${-r * 0.82} ${r * 0.15} ${-r * 0.82}`} stroke="#c9bea8" strokeWidth={10} fill="none" opacity={0.8} />
    </g>
  );
};

/** faixas de linho por cima de uma Pessoa (Lázaro saindo do túmulo); `solta` 0..1 afrouxa */
export const Faixas: React.FC<{ solta?: number }> = ({ solta = 0 }) => (
  <g stroke={T} strokeWidth={3} strokeLinecap="round" fill="none" opacity={1 - solta * 0.6}>
    {[-220, -180, -140, -100, -60, -24].map((y, i) => <path key={y} d={`M-80 ${y} q80 ${14 + i * 2} 160 ${-6 + solta * 20}`} />)}
    <path d="M-36 -350 q36 12 72 0 M-38 -326 q38 10 76 -2" />
    {solta > 0 && <path d={`M70 -150 q40 ${30 * solta} 30 ${110 * solta}`} stroke="#f4efe2" strokeWidth={14} />}
  </g>
);

/** pano de linho dobrado (túmulo vazio, Jo 20:7) */
export const LinhoDobrado: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <path d="M-120 0 L120 0 L110 -40 L-110 -40 Z" fill="#f6f1e4" />
    <path d="M-110 -40 L110 -40 L100 -66 L-100 -66 Z" fill="#fbf8ef" />
    <path d="M-90 -20 L90 -20 M-80 -53 L80 -53" strokeWidth={2} opacity={0.5} />
  </g>
);

/** relógio de parede; h e m em horas/minutos (pode ser fracionário para animar) */
export const Relogio: React.FC<{ h: number; m?: number; r?: number; cor?: string; aro?: string; marca?: number }> = ({ h, m = 0, r = 150, cor = COR.papelClaro, aro = COR.couro, marca }) => {
  const ah = ((h % 12) + m / 60) * 30, am = m * 6;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <circle r={r + 18} fill={aro} stroke={T} strokeWidth={6} />
      <circle r={r} fill={cor} stroke={T} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i * 30 * Math.PI) / 180, k = i % 3 === 0 ? 0.78 : 0.86;
        return <path key={i} d={`M${Math.sin(t) * r * k} ${-Math.cos(t) * r * k} L${Math.sin(t) * r * 0.94} ${-Math.cos(t) * r * 0.94}`} stroke={T} strokeWidth={i % 3 === 0 ? 7 : 4} />;
      })}
      {marca !== undefined && (() => { const t = (marca * 30 * Math.PI) / 180; return <circle cx={Math.sin(t) * r * 0.62} cy={-Math.cos(t) * r * 0.62} r={r * 0.13} fill={COR.ouro} stroke={T} strokeWidth={3} />; })()}
      <path d={`M0 0 L${Math.sin((ah * Math.PI) / 180) * r * 0.5} ${-Math.cos((ah * Math.PI) / 180) * r * 0.5}`} stroke={T} strokeWidth={12} />
      <path d={`M0 0 L${Math.sin((am * Math.PI) / 180) * r * 0.78} ${-Math.cos((am * Math.PI) / 180) * r * 0.78}`} stroke={T} strokeWidth={7} />
      <circle r={12} fill={COR.verm} stroke={T} strokeWidth={3} />
    </g>
  );
};

/** chifre de azeite (1Sm 16:13) */
export const ChifreAzeite: React.FC<{ derrama?: number }> = ({ derrama = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-20 30 C-60 0 -70 -60 -40 -110 C-30 -90 -10 -40 30 -10 Z" fill="#e9d9b0" stroke={T} strokeWidth={5} />
    <path d="M-34 -10 q14 -8 28 0 M-46 -50 q12 -8 22 0" stroke={T} strokeWidth={3} fill="none" opacity={0.6} />
    {derrama > 0 && <path d={`M-40 -110 q-6 ${60 * derrama} -2 ${140 * derrama}`} stroke={COR.ouro} strokeWidth={10} fill="none" />}
  </g>
);

/** prato com pão intocado */
export const Prato: React.FC = () => (
  <g stroke={T} strokeWidth={4} strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={110} ry={34} fill="#d9c7a2" />
    <ellipse cx={0} cy={-6} rx={80} ry={22} fill="#e9dcbc" strokeWidth={3} />
    <path d="M-50 -14 C-50 -54 50 -54 50 -14 Z" fill="#c98a4a" />
    <path d="M-24 -36 l10 -8 M0 -40 l10 -8 M22 -36 l10 -8" strokeWidth={3} />
  </g>
);

/** figueira seca (Hc 3:17): só galhos */
export const FigueiraSeca: React.FC<{ folhas?: number }> = ({ folhas = 0 }) => (
  <g stroke={T} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M0 0 C-6 -80 4 -160 -4 -240" stroke={T} strokeWidth={34} />
    <path d="M0 0 C-6 -80 4 -160 -4 -240" stroke="#8a6a4a" strokeWidth={24} />
    {[["M-2 -150 C-60 -190 -110 -200 -150 -260", 14], ["M-4 -200 C40 -250 90 -260 130 -320", 14], ["M-4 -240 C-20 -300 -10 -340 -30 -390", 12], ["M-110 -200 C-130 -230 -160 -230 -190 -220", 8], ["M80 -262 C100 -290 130 -300 160 -290", 8]].map(([d, w], i) => (
      <g key={i}><path d={d as string} stroke={T} strokeWidth={(w as number) + 8} /><path d={d as string} stroke="#8a6a4a" strokeWidth={w as number} /></g>
    ))}
    {folhas > 0 && [[-150, -262], [130, -322], [-30, -392], [-190, -222], [160, -292]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={26 * folhas} ry={14 * folhas} fill={COR.salvia} stroke={T} strokeWidth={3} transform={`rotate(${-30 + i * 20} ${x} ${y})`} />
    ))}
  </g>
);

/** videira seca numa estaca */
export const VideiraSeca: React.FC = () => (
  <g stroke={T} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M0 0 L0 -230 M-70 -200 L70 -200" stroke="#8a6a4a" strokeWidth={12} />
    <path d="M0 0 L0 -230 M-70 -200 L70 -200" strokeWidth={3} />
    <path d="M-4 -10 C-40 -60 30 -110 -10 -160 C-40 -190 40 -210 60 -196 M-10 -160 C-60 -170 -80 -190 -70 -204" stroke="#6b4a2c" strokeWidth={8} />
  </g>
);

/** tábua de argila com texto (Hc 2:2 "escreve a visão") */
export const Tabua: React.FC<{ txt?: string; escreve?: number }> = ({ txt = "VAI CHEGAR", escreve = 1 }) => (
  <g strokeLinejoin="round">
    <path d="M-170 -120 L170 -126 L178 120 L-176 126 Z" fill="#c9a77a" stroke={T} strokeWidth={6} />
    <path d="M-150 -100 L150 -104 L156 100 L-154 104 Z" fill="#d9bb8e" stroke={T} strokeWidth={3} opacity={0.8} />
    <clipPath id="tabcl"><rect x={-160} y={-80} width={320 * escreve} height={180} /></clipPath>
    <g clipPath="url(#tabcl)">
      <text x={0} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={COR.verm2}>{txt}</text>
      <path d="M-120 60 L120 56" stroke={T} strokeWidth={3} opacity={0.5} />
    </g>
  </g>
);

/** cruz de madeira (pé na origem); `com` desenha Jesus pregado (expressão e olhar) */
export const Cruz: React.FC<{ h?: number; w?: number; cor?: string }> = ({ h = 760, w = 520, cor = "#7a5638" }) => (
  <g stroke={T} strokeWidth={8} strokeLinejoin="round">
    <rect x={-30} y={-h} width={60} height={h + 10} fill={cor} />
    <rect x={-w / 2} y={-h * 0.72} width={w} height={54} fill={cor} />
    <path d={`M-14 ${-h + 40} L-14 -20 M${-w / 2 + 30} ${-h * 0.72 + 22} L${w / 2 - 30} ${-h * 0.72 + 22}`} strokeWidth={2.4} opacity={0.45} />
    <rect x={-50} y={-h - 60} width={100} height={46} fill="#efe4cc" strokeWidth={5} />
  </g>
);

/** gotas de luz subindo (alma derramada diante de Deus, 1Sm 1:15); k 0..1 */
export const AlmaDerramada: React.FC<{ a: number; k: number; h?: number }> = ({ a, k, h = 700 }) => {
  if (k <= 0) return null;
  return (
    <g>
      <path d={`M-18 0 C-30 ${-h * 0.3} 20 ${-h * 0.6} 0 ${-h * k}`} stroke="#f6d98a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.55} />
      <path d={`M-18 0 C-30 ${-h * 0.3} 20 ${-h * 0.6} 0 ${-h * k}`} stroke="#fff6d8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.9} />
      {Array.from({ length: 9 }, (_, i) => {
        const f = ((a * 0.45 + i / 9) % 1) * k;
        const x = Math.sin(f * 9 + i) * 26;
        return <circle key={i} cx={x} cy={-f * h} r={7 + (i % 3) * 3} fill="#fff1c4" stroke={T} strokeWidth={2} opacity={1 - f} />;
      })}
    </g>
  );
};

/** balão de fala vazio, com 3 pontinhos (oração sem voz); `k` 0..1 entra */
export const BalaoMudo: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g transform={`scale(${k})`} strokeLinejoin="round">
    <path d="M-120 -60 C-120 -100 120 -100 120 -60 L120 30 C120 60 -40 60 -60 60 L-100 96 L-90 60 C-120 56 -120 40 -120 30 Z" fill="#fbf8f1" stroke={T} strokeWidth={5} />
    {[0, 1, 2].map((i) => <circle key={i} cx={-50 + i * 50} cy={-14} r={14} fill={T} opacity={0.3 + 0.7 * Math.max(0, Math.sin(a * 6 - i * 0.9))} />)}
    <path d="M-80 70 L80 -90" stroke={COR.verm} strokeWidth={0} />
  </g>
);

/** jarra de vinho com "?" (o sacerdote achou que Ana estava bêbada) */
export const Jarra: React.FC = () => (
  <g stroke={T} strokeWidth={5} strokeLinejoin="round">
    <path d="M-40 -110 L40 -110 L34 -80 C80 -60 80 40 40 70 L-40 70 C-80 40 -80 -60 -34 -80 Z" fill="#b5654f" />
    <path d="M40 -60 C80 -60 80 0 50 10" fill="none" strokeWidth={8} />
    <path d="M-50 -20 C-20 -6 20 -6 50 -20" fill="none" strokeWidth={3} opacity={0.6} />
  </g>
);

/** coração de luz (Habacuque alegre mesmo sem fruto) */
export const CoracaoLuz: React.FC<{ k?: number }> = ({ k = 1 }) => (
  <g transform={`scale(${k})`}>
    <circle r={90} fill="#fff1c4" opacity={0.6} />
    <path d="M0 40 C-60 0 -70 -40 -40 -56 C-20 -66 -4 -54 0 -40 C4 -54 20 -66 40 -56 C70 -40 60 0 0 40 Z" fill={COR.verm} stroke={T} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-34 -40 q10 -10 22 -6" stroke="#f0a090" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

/** página de calendário de dia da semana (SEXTA / SÁBADO / DOMINGO) */
export const DiaSemana: React.FC<{ dia: string; cor?: string; brilho?: number }> = ({ dia, cor = COR.verm, brilho = 0 }) => (
  <g strokeLinejoin="round">
    {brilho > 0 && <circle cx={0} cy={0} r={260} fill="#fff1c4" opacity={0.6 * brilho} />}
    <rect x={-190} y={-200} width={380} height={380} rx={18} fill={COR.papelClaro} stroke={T} strokeWidth={6} />
    <rect x={-190} y={-200} width={380} height={80} rx={18} fill={cor} stroke={T} strokeWidth={6} />
    {[-100, 100].map((x) => <rect key={x} x={x - 12} y={-226} width={24} height={56} rx={9} fill="#8b8b8b" stroke={T} strokeWidth={4} />)}
    <text x={0} y={50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={dia.length > 6 ? 88 : 104} fill={T}>{dia}</text>
  </g>
);

/** retrato oval (moldura de papel) para lembrar personagens */
export const Moldura: React.FC<{ children: React.ReactNode; id: string; r?: number }> = ({ children, id, r = 150 }) => (
  <g>
    <defs><clipPath id={`mol${id}`}><ellipse rx={r * 0.92} ry={r * 1.1} /></clipPath></defs>
    <ellipse rx={r} ry={r * 1.18} fill={COR.papelClaro} stroke={T} strokeWidth={7} />
    <g clipPath={`url(#mol${id})`}>{children}</g>
    <ellipse rx={r * 0.92} ry={r * 1.1} fill="none" stroke={T} strokeWidth={3} />
  </g>
);

/** selo de cera com referência bíblica em duas linhas ("JO 11:6" → JO / 11:6), sem vazar da cera */
export const SeloRef: React.FC<{ txt: string; r?: number; rot?: number }> = ({ txt, r = 110, rot = 0 }) => {
  const [livro, ...resto] = txt.split(" ");
  const num = resto.join(" ");
  return (
    <g transform={`rotate(${rot})`}>
      <Selo n="" r={r} />
      <text x={0} y={-r * 0.08} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * 0.46} fill="#f6e2c8">{livro}</text>
      <text x={0} y={r * 0.42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={r * (num.length > 4 ? 0.42 : 0.5)} fill="#f6e2c8">{num}</text>
    </g>
  );
};
