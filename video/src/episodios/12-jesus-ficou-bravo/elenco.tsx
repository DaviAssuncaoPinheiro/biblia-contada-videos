// Elenco e objetos do ep. 12 ("As 4 vezes que Jesus ficou BRAVO"), no traço Tinta e Papel.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { PessoaProps } from "../../estilo/personagens";

const T = COR.tinta;
type Pre = Omit<PessoaProps, "id">;

// ------------------------------------------------------------------ personagens
export const CAMBISTA = (i: number): Pre => ([
  { tunica: "#c46a3a", manto: { cor: "#3f7f86", tipo: "capa" }, cabelo: "#1f1612", barba: "longa", cabeloTipo: "lenco", lenco: "#e8d9b9" },
  { tunica: "#d9b84a", manto: { cor: "#7a3d6a", tipo: "faixa" }, cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" },
  { tunica: "#8a9a6a", manto: { cor: "#6b4a3a", tipo: "xale" }, cabelo: "#2a1d17", barba: "curta", cabeloTipo: "lenco", lenco: "#c9b08a" },
] as Pre[])[i % 3];
export const MAO_SECA: Pre = { tunica: "#a59a88", tunicaSombra: true, cabelo: "#5a4636", barba: "curta", barbaCor: "#5a4636", cabeloTipo: "curto", idade: 0.3 };
/** criança (usar com s ≈ 0,55) */
export const CRIANCA = (i: number): Pre => ([
  { tunica: "#e8a05a", cabelo: "#3a2618", barba: "nenhuma", cabeloTipo: "curto" },
  { tunica: "#7fa6c4", cabelo: "#1f1612", barba: "nenhuma", cabeloTipo: "longo" },
  { tunica: "#c46a8a", cabelo: "#6a4a2e", barba: "nenhuma", cabeloTipo: "lenco", lenco: "#f2d98a" },
  { tunica: "#9ac48a", cabelo: "#2a1d17", barba: "nenhuma", cabeloTipo: "curto" },
] as Pre[])[i % 4];

// ------------------------------------------------------------------ objetos
/** chicote de cordas: cabo na origem, cordas balançando no ângulo `ang` (graus; 0 = para cima) */
export const Chicote: React.FC<{ ang?: number; a?: number; trancando?: number }> = ({ ang = 0, a = 0, trancando = 1 }) => {
  const ond = Math.sin(a * 9) * 14;
  const cordas = [-16, 0, 16].map((d, i) => `M${d * 0.3} -70 C${d + ond} -150 ${d * 1.6 - ond} -210 ${d * 2.2 + ond * 0.6} ${-250 - i * 12}`);
  return (
    <g transform={`rotate(${ang})`} strokeLinecap="round" strokeLinejoin="round">
      <rect x={-12} y={-74} width={24} height={90} rx={9} fill="#8a5a3a" stroke={T} strokeWidth={5} />
      <path d="M-12 -50 L12 -40 M-12 -26 L12 -16 M-12 -2 L12 8" stroke={T} strokeWidth={2.6} />
      {cordas.map((d, i) => (
        <g key={i} opacity={i < Math.ceil(trancando * 3) ? 1 : 0}>
          <path d={d} stroke={T} strokeWidth={11} fill="none" />
          <path d={d} stroke="#d9c49a" strokeWidth={6} fill="none" strokeDasharray="10 6" />
        </g>
      ))}
    </g>
  );
};

/** mesa de cambista com pilhas de moedas; `vira` 0..1 tomba a mesa para a direita (origem no pé direito) */
export const MesaCambista: React.FC<{ vira?: number; moedas?: boolean }> = ({ vira = 0, moedas = true }) => (
  <g transform={`translate(150 0) rotate(${vira * 100}) translate(-150 0)`} strokeLinejoin="round">
    <path d="M-130 0 L-120 -110 M130 0 L120 -110" stroke={T} strokeWidth={22} strokeLinecap="round" />
    <path d="M-130 0 L-120 -110 M130 0 L120 -110" stroke="#8a5a3a" strokeWidth={12} strokeLinecap="round" />
    <path d="M-170 -110 L170 -110 L164 -140 L-164 -140 Z" fill="#a8743f" stroke={T} strokeWidth={6} />
    {moedas && vira < 0.15 && [-90, -20, 60, 110].map((x, i) => (
      <g key={i}>{Array.from({ length: 3 + (i % 2) }, (_, k) => <ellipse key={k} cx={x} cy={-150 - k * 10} rx={24} ry={8} fill={COR.ouro} stroke={T} strokeWidth={3} />)}</g>
    ))}
  </g>
);

/** moedas voando (k 0..1 desde o tombo) a partir da origem */
export const MoedasVoando: React.FC<{ k: number; n?: number; seed?: number }> = ({ k, n = 12, seed = 1 }) => {
  if (k <= 0) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const r = Math.sin((i + 1) * 12.9898 * seed) * 43758.5453;
        const f = r - Math.floor(r);
        const vx = (f - 0.3) * 900, vy = -500 - ((i * 37) % 300);
        const t = Math.min(k, 1.2);
        const x = vx * t, y = Math.min(vy * t + 1300 * t * t, 150 + (i % 4) * 14);
        return <ellipse key={i} cx={x} cy={y} rx={20} ry={y >= 150 ? 7 : 12 + 8 * Math.abs(Math.sin(t * 14 + i))} fill={COR.ouro} stroke={T} strokeWidth={3} />;
      })}
    </g>
  );
};

/** pomba simples de perfil (bico para a direita), voando se `voa` */
export const Pomba: React.FC<{ a?: number; voa?: boolean }> = ({ a = 0, voa }) => {
  const asa = voa ? Math.sin(a * 22) * 34 : 0;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d="M-40 0 C-40 -30 10 -36 30 -20 C44 -28 56 -26 60 -18 L72 -14 L60 -10 C56 4 30 12 0 10 C-20 10 -40 8 -54 16 Z" fill="#f4f1ea" stroke={T} strokeWidth={4.5} />
      <circle cx={48} cy={-20} r={3.5} fill={T} />
      <path d={`M-6 -10 C-20 ${-50 - asa} 20 ${-60 - asa} 24 -14 Z`} fill="#e6e1d6" stroke={T} strokeWidth={4} />
    </g>
  );
};

/** gaiola de pombas */
export const Gaiola: React.FC<{ aberta?: number; a?: number }> = ({ aberta = 0, a = 0 }) => (
  <g strokeLinejoin="round">
    {aberta < 1 && <g transform="translate(-10 -40) scale(0.8)"><Pomba a={a} /></g>}
    <path d="M-70 0 L-70 -90 C-70 -150 70 -150 70 -90 L70 0 Z" fill="none" stroke={T} strokeWidth={5} />
    {[-40, -10, 20, 50].map((x) => <path key={x} d={`M${x} 0 L${x} ${-120 + Math.abs(x) * 0.3}`} stroke="#8a5a3a" strokeWidth={4} />)}
    <path d="M-80 0 L80 0" stroke={T} strokeWidth={8} strokeLinecap="round" />
    <path d={`M70 -90 L${70 + aberta * 60} ${-90 - aberta * 40}`} stroke={T} strokeWidth={5} />
  </g>
);

/** venda nos olhos (para "guias cegos"), em coordenadas de Pessoa (rosto em 0,-318) */
export const Venda: React.FC = () => (
  <g strokeLinejoin="round">
    <path d="M-44 -334 C-20 -344 20 -344 44 -334 L44 -306 C20 -314 -20 -314 -44 -306 Z" fill="#3a3a44" stroke={T} strokeWidth={4} />
    <path d="M44 -326 L70 -336 M44 -318 L66 -304" stroke="#3a3a44" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** sepulcro caiado: bonito e branco por fora; `raio` 0..1 mostra os ossos por dentro (visão de raio-x) */
export const Sepulcro: React.FC<{ raio?: number }> = ({ raio = 0 }) => (
  <g strokeLinejoin="round" strokeLinecap="round">
    <path d="M-220 0 L-210 -260 C-210 -330 210 -330 210 -260 L220 0 Z" fill="#fbf8f1" stroke={T} strokeWidth={7} />
    <path d="M-200 -250 C-120 -300 120 -300 200 -250" stroke="#d8cfbe" strokeWidth={6} fill="none" />
    {[-150, -60, 40, 140].map((x, i) => (
      <g key={i} transform={`translate(${x} -10)`}>
        <path d="M0 0 L0 -40" stroke="#5f8a4e" strokeWidth={5} />
        <circle cx={0} cy={-48} r={14} fill={["#e0a0b8", "#f2d98a", "#c4a0e0", "#f0b48a"][i]} stroke={T} strokeWidth={3} />
      </g>
    ))}
    <path d="M-60 -120 L60 -120 M0 -170 L0 -70" stroke="#e8e1d2" strokeWidth={14} />
    {raio > 0 && (
      <g opacity={raio}>
        <path d="M-200 -14 L-196 -250 C-190 -306 190 -306 196 -250 L200 -14 Z" fill="#3a3a44" stroke={T} strokeWidth={5} />
        <g stroke="#f1ece2" strokeWidth={13} fill="none">
          <circle cx={-110} cy={-150} r={36} fill="#f1ece2" />
          <path d="M-70 -120 L80 -80 M-40 -60 L120 -150 M40 -40 L160 -40 M-150 -60 L-60 -30" />
        </g>
        <g fill="#3a3a44"><circle cx={-122} cy={-156} r={9} /><circle cx={-98} cy={-156} r={9} /></g>
        <g fill="#f1ece2" stroke="none">{[[80, -80], [120, -150], [160, -40], [-60, -30], [-150, -60], [-70, -120], [-40, -60], [40, -40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12} />)}</g>
      </g>
    )}
  </g>
);

/** víbora enrolada levantando a cabeça (olhando para a direita); `sobe` 0..1 */
export const Vibora: React.FC<{ a?: number; sobe?: number }> = ({ a = 0, sobe = 1 }) => {
  const h = 60 + sobe * 140, l = Math.sin(a * 16) * 6;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={0} cy={-20} rx={110} ry={34} fill="#6a8a3a" stroke={T} strokeWidth={6} />
      <ellipse cx={-6} cy={-40} rx={80} ry={26} fill="#7c9c46" stroke={T} strokeWidth={6} />
      <path d={`M30 -50 C60 ${-60 - h * 0.4} 10 ${-h * 0.8} 40 ${-h}`} stroke={T} strokeWidth={40} fill="none" />
      <path d={`M30 -50 C60 ${-60 - h * 0.4} 10 ${-h * 0.8} 40 ${-h}`} stroke="#7c9c46" strokeWidth={28} fill="none" />
      <g transform={`translate(40 ${-h})`}>
        <path d="M-26 -6 C-26 -40 50 -40 62 -10 C66 4 50 16 20 16 C-6 16 -26 10 -26 -6 Z" fill="#7c9c46" stroke={T} strokeWidth={5} />
        <circle cx={26} cy={-14} r={7} fill="#f2d98a" stroke={T} strokeWidth={3} />
        <path d="M24 -20 L28 -8" stroke={T} strokeWidth={3} />
        <path d={`M60 2 L86 ${4 + l} M86 ${4 + l} L96 ${-2 + l} M86 ${4 + l} L96 ${10 + l}`} stroke={COR.verm} strokeWidth={4} />
      </g>
      <path d="M-60 -50 L-40 -44 M-10 -60 L10 -54" stroke="#4f6a2a" strokeWidth={4} />
    </g>
  );
};

/** galinha (de frente, olhando para a esquerda) com asas que se abrem (`abre` 0..1) e pintinhos */
export const Galinha: React.FC<{ abre?: number; a?: number; pintos?: number }> = ({ abre = 1, a = 0, pintos = 5 }) => {
  const asa = abre * 70;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-40 -120 C${-120 - asa} -150 ${-170 - asa} -60 ${-90 - asa * 0.6} -10 L-40 -30 Z`} fill="#e2c9a0" stroke={T} strokeWidth={5} />
      <path d={`M40 -120 C${120 + asa} -150 ${170 + asa} -60 ${90 + asa * 0.6} -10 L40 -30 Z`} fill="#e2c9a0" stroke={T} strokeWidth={5} />
      <path d="M-90 -20 C-100 -150 100 -150 90 -20 C80 10 -80 10 -90 -20 Z" fill="#f2e2c2" stroke={T} strokeWidth={6} />
      <path d="M0 -150 C-50 -150 -60 -220 0 -224 C60 -220 50 -150 0 -150 Z" fill="#f2e2c2" stroke={T} strokeWidth={6} />
      <path d="M-20 -224 C-24 -250 -8 -254 -4 -238 C0 -256 18 -254 16 -236 C26 -246 36 -236 24 -222 Z" fill={COR.verm} stroke={T} strokeWidth={4} />
      <path d="M-48 -190 L-74 -182 L-48 -176 Z" fill="#e8a040" stroke={T} strokeWidth={3.5} />
      <path d="M-46 -176 C-50 -160 -36 -158 -34 -172" fill={COR.verm} stroke={T} strokeWidth={3} />
      <circle cx={-24} cy={-196} r={6} fill={T} />
      <path d="M-30 10 L-34 26 M30 10 L34 26" stroke="#e8a040" strokeWidth={6} />
      {Array.from({ length: pintos }, (_, i) => {
        const x = -120 + i * 60 + Math.sin(a * 5 + i) * 4, d = (i % 2) * 6;
        return (
          <g key={i} transform={`translate(${x} ${22 - d})`}>
            <ellipse cx={0} cy={-20} rx={22} ry={20} fill="#f6d65a" stroke={T} strokeWidth={4} />
            <circle cx={-10} cy={-42} r={14} fill="#f6d65a" stroke={T} strokeWidth={4} />
            <path d="M-22 -42 L-30 -38 L-22 -35 Z" fill="#e8a040" stroke={T} strokeWidth={2} />
            <circle cx={-14} cy={-45} r={2.6} fill={T} />
          </g>
        );
      })}
    </g>
  );
};

/** porta grande de madeira (portal do reino); `abre` 0..1 gira as folhas; luz atrás */
export const Portao: React.FC<{ abre?: number; w?: number; h?: number }> = ({ abre = 0, w = 420, h = 560 }) => {
  const fl = (w / 2) * (1 - abre * 0.85);
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2 - 50} 0 L${-w / 2 - 50} ${-h + 60} C${-w / 2 - 50} ${-h - 80} ${w / 2 + 50} ${-h - 80} ${w / 2 + 50} ${-h + 60} L${w / 2 + 50} 0 Z`} fill="#b9ad98" stroke={T} strokeWidth={7} />
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h + 80} C${-w / 2} ${-h - 30} ${w / 2} ${-h - 30} ${w / 2} ${-h + 80} L${w / 2} 0 Z`} fill="#fff3c4" stroke={T} strokeWidth={6} />
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h + 80} C${-w / 2} ${-h + 10} ${-w / 2 + fl} ${-h + 0} ${-w / 2 + fl} ${-h + 40} L${-w / 2 + fl} 0 Z`} fill="#7a4e2e" stroke={T} strokeWidth={6} />
      <path d={`M${w / 2} 0 L${w / 2} ${-h + 80} C${w / 2} ${-h + 10} ${w / 2 - fl} ${-h + 0} ${w / 2 - fl} ${-h + 40} L${w / 2 - fl} 0 Z`} fill="#7a4e2e" stroke={T} strokeWidth={6} />
      {abre < 0.5 && <path d={`M${-w / 2 + 20} ${-h * 0.45} L${w / 2 - 20} ${-h * 0.45}`} stroke="#4a3020" strokeWidth={26} strokeLinecap="round" />}
    </g>
  );
};

/** cartão com título (para o resumo das 4 vezes) */
export const CartaoVez: React.FC<{ n: number; txt: string; children?: React.ReactNode; marca?: number }> = ({ n, txt, children, marca = 0 }) => (
  <g strokeLinejoin="round">
    <path d="M-170 -150 L170 -156 L176 150 L-176 156 Z" fill={COR.papelClaro} stroke={T} strokeWidth={6} />
    <g clipPath={undefined}>{children}</g>
    <circle cx={-140} cy={-124} r={34} fill={COR.verm} stroke={T} strokeWidth={4} />
    <text x={-140} y={-110} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill="#fbf8f1">{n}</text>
    <text x={0} y={136} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={T}>{txt}</text>
    {marca > 0 && <path d={`M-120 20 L${-120 + 240 * marca} ${20 - 40 * marca}`} stroke={COR.verm} strokeWidth={14} strokeLinecap="round" />}
  </g>
);

/** sobrancelhas bravas por cima do rosto de Pessoa (rosto em 0,-318); `k` 0..1 */
export const Bravo: React.FC<{ k?: number }> = ({ k = 1 }) => (
  k <= 0.01 ? null : (
    <path d={`M-24 ${-340 - 2 * k} L-5 ${-334 + 4 * k} M5 ${-334 + 4 * k} L24 ${-340 - 2 * k}`} stroke={T} strokeWidth={4 + 2 * k} strokeLinecap="round" opacity={Math.min(1, k * 2)} />
  )
);

/** lágrima no rosto de Pessoa */
export const LagrimaP: React.FC<{ k?: number }> = ({ k = 1 }) => (
  k <= 0.01 ? null : <path d={`M16 ${-312 + 18 * k} c-6 8 -6 14 0 14 c6 0 6 -6 0 -14 z`} fill="#bfe0f0" stroke={T} strokeWidth={2} opacity={Math.min(1, k * 2)} />
);
