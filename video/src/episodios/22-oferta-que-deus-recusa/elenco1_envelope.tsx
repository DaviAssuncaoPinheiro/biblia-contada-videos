// Ep. 22 — o símbolo do episódio: o ENVELOPE DE OFERTA (Estilo Mascote v2).
// Envelope branco-creme (#fbf3e2), contorno #3b2416, selo de coração vermelho (#c2513a) e "OFERTA" escrito à mão.
// Centro na origem; 240 × 160 com s = 1. Use dentro de um grupo com filter="url(#t2)".
//   a       tempo (s): faz piscar as estrelinhas do brilho
//   amassa  squash & stretch: 0 normal · > 0 achata (impacto, até ~0,7) · < 0 estica (voo rápido, até ~−0,5)
//   brilho  0..1 halo dourado + estrelinhas (oferta "acesa")
//   aberto  0..1 abre a aba (a aba vai para trás quando passa do meio)
//   s       escala · id: sufixo único (reservado p/ clipPath) · n: número no canto (1..4) · selo: carimbo pequeno no envelope (ex.: "NÃO")
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";

const L = "#3b2416";
export const ENV = { papel: "#fbf3e2", aba: "#f1e3c4", dentro: "#dcc49a", linha: L, coracao: "#c2513a", coracaoS: "#9e3c2b", ouro: "#ffe39a", verm: "#b4452f" } as const;
export const ENV_W = 240;
export const ENV_H = 160;

const CORPO = "M-120 -80 L120 -82 L121 79 L-121 81 Z";
const CORACAO = "M0 16 C-30 -2 -27 -28 -11 -28 C-4 -28 0 -22 0 -17 C0 -22 4 -28 11 -28 C27 -28 30 -2 0 16 Z";

export type EnvelopeOfertaProps = {
  a?: number; amassa?: number; brilho?: number; aberto?: number; s?: number; id?: string;
  n?: number | string; selo?: string; seloK?: number; rot?: number; sombra?: boolean; apaga?: number;
};

const Estrela: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path d={`M${x} ${y - r} Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r} Z`}
    fill="#fff7d8" stroke={L} strokeWidth={2.4} strokeLinejoin="round" />
);

export const EnvelopeOferta: React.FC<EnvelopeOfertaProps> = ({ a = 0, amassa = 0, brilho = 0, aberto = 0, s = 1, n, selo, seloK = 1, rot = 0, sombra = true, apaga = 0 }) => {
  const m = Math.max(-0.6, Math.min(0.85, amassa));
  const sx = 1 + 0.55 * m, sy = 1 - 0.45 * m;
  const ab = Math.max(0, Math.min(1, aberto));
  const tipFrente = 14 + (-82 - 14) * Math.min(1, ab * 2); // aba fechando a frente: da ponta (y 14) até a borda de cima
  const tipTras = -82 - 118 * Math.max(0, ab * 2 - 1); // aba aberta, atrás: sobe até y −200
  const ruga = Math.max(0, Math.abs(m) - 0.25);
  return (
    <g key={`q${Math.round(a * 30)}`} transform={`rotate(${rot}) scale(${s})`}>
      {brilho > 0.01 && (
        <g>
          <ellipse cx={0} cy={0} rx={200} ry={150} fill={ENV.ouro} opacity={0.75 * brilho} filter="url(#bri2)" />
          {[[-150, -92, 20], [154, -70, 16], [130, 98, 13], [-140, 84, 11]].map(([x, y, r], i) => (
            <Estrela key={i} x={x} y={y} r={r * brilho * (0.55 + 0.45 * Math.abs(Math.sin(a * 4 + i * 1.7)))} />
          ))}
        </g>
      )}
      <g transform={`scale(${sx} ${sy})`} strokeLinejoin="round">
        {sombra && <path d={CORPO} transform="translate(10 12)" fill={L} opacity={0.18} />}
        {/* aba aberta (por trás do corpo) */}
        {ab > 0.5 && <path d={`M-120 -80 L0 ${tipTras} L120 -82 Z`} fill={ENV.dentro} stroke={L} strokeWidth={5} />}
        <path d={CORPO} fill={ENV.papel} stroke={L} strokeWidth={5} />
        {/* abas de baixo (dobras) */}
        <path d="M-117 77 L-14 6 M117 77 L14 6" stroke={L} strokeWidth={3} opacity={0.32} fill="none" strokeLinecap="round" />
        {ab > 0.5 && <path d="M-116 -78 L116 -80 L116 -66 L-116 -64 Z" fill={ENV.dentro} opacity={0.7} />}
        {/* aba da frente */}
        {ab <= 0.5 && <path d={`M-120 -80 L0 ${tipFrente} L120 -82`} fill={ENV.aba} stroke={L} strokeWidth={4.4} />}
        {/* selo de coração */}
        <g transform={`translate(0 ${ab > 0.5 ? 4 : Math.max(-60, tipFrente - 8)}) scale(1.15)`}>
          <path d={CORACAO} fill={ENV.coracao} stroke={L} strokeWidth={4} />
          <path d="M-16 -16 q4 -6 10 -4" stroke="#f2a493" strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </g>
        {/* OFERTA à mão */}
        <text x={0} y={64} textAnchor="middle" fontFamily={FONTE.mao} fontSize={42} fill={L} transform="rotate(-3 0 52)" letterSpacing={1}>OFERTA</text>
        {ruga > 0 && (
          <g stroke={L} strokeWidth={3} opacity={Math.min(0.6, ruga * 1.6)} fill="none" strokeLinecap="round">
            <path d="M-96 -40 L-60 -10 L-84 30 M70 -56 L92 -12 L60 22 M-20 40 L14 30" />
          </g>
        )}
        {selo && seloK > 0.01 && (
          <g transform={`translate(52 -26) rotate(-14) scale(${seloK})`} opacity={0.92}>
            <path d="M-74 -34 L74 -38 L77 34 L-76 37 Z" fill="none" stroke={ENV.verm} strokeWidth={7} />
            <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={ENV.verm} letterSpacing={3}>{selo}</text>
          </g>
        )}
        {n !== undefined && (
          <g transform="translate(-92 -50)">
            <circle r={27} fill="#fffdf6" stroke={L} strokeWidth={4.4} />
            <text x={0} y={13} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={38} fill={L}>{n}</text>
          </g>
        )}
        {apaga > 0.01 && <path d={CORPO} fill="#efe1c3" opacity={0.6 * apaga} />}
      </g>
    </g>
  );
};
