// Curto 09 — peças SÓ do GANCHO (ids SVG com prefixo "g9").
//   Cadeado      · cadeadinho dourado que estala e abre (H4: "você abre quatro")
//   MarcaAbertura · contorno roxo pulsando + número + cadeado abrindo + fumaça entrando numa abertura da casa (H4)
//   JanelaPorao  · janelinha do porão no rodapé da casa (fecha/abre), pra 4ª abertura do H4
//   FlashHit     · clarão branco de HIT dentro de um plano (HUD)
//   CarneiroPorta · o Carneiro DE COSTAS (pijama listrado, cabeça fofa) estendendo o casco até a maçaneta (H2/H3)
// Estilo Mascote v2: linha marrom #3b2416, cor chapada, url(#t2).
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Glow } from "../06-anjo-na-casa/elenco_casa_anjo";
import { FumacaRoxa } from "./elenco_portas";
import { Carneiro, ESCALA_ELE } from "../05-celular-na-cama/elenco_casal";
import type { Pt } from "./comum";
import { DOURADO, BRASA } from "./comum";

const L = "#3b2416";
const f1 = (n: number) => n.toFixed(1);
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const eo = (t: number) => 1 - Math.pow(1 - c01(t), 3);
const back = (t: number) => { const k = 2.2, u = c01(t) - 1; return 1 + (k + 1) * u * u * u + k * u * u; };
const ROXO_M = "#9a6cff", ROXO_C = "#d6c2ff";

/**
 * Cadeado dourado (centro do corpo na origem, ~56×48 com s = 1).
 * abre 0..1: a alça estala pra cima e gira (0–.35), o cadeado pula e cai girando (.35–1) e some.
 */
export const Cadeado: React.FC<{ abre: number; s?: number }> = ({ abre, s = 1 }) => {
  const k = c01(abre);
  if (k >= 0.999) return null;
  const alca = eo(k / 0.3);
  const cai = c01((k - 0.35) / 0.65);
  const dy = cai > 0 ? -40 * Math.sin(Math.PI * Math.min(1, cai * 1.6)) + 260 * cai * cai : 0;
  const rot = cai * 70;
  const op = 1 - c01((cai - 0.55) / 0.45);
  return (
    <g transform={`translate(0 ${f1(dy)}) rotate(${f1(rot)}) scale(${s})`} opacity={op} filter="url(#t2)">
      {/* alça: sobe e gira em volta da perna direita */}
      <g transform={`translate(0 ${f1(-14 * alca)}) rotate(${f1(-38 * alca)} 16 -22)`}>
        <path d="M-16 -18 L-16 -34 C-16 -56 16 -56 16 -34 L16 -18" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
        <path d="M-16 -18 L-16 -34 C-16 -56 16 -56 16 -34 L16 -18" fill="none" stroke="#c7cbd8" strokeWidth={7} strokeLinecap="round" />
      </g>
      <rect x={-28} y={-22} width={56} height={46} rx={10} fill={DOURADO} stroke={L} strokeWidth={5} />
      <path d="M-20 -14 L20 -14" stroke="#fff1b8" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      <circle cx={0} cy={0} r={6} fill={L} />
      <path d="M0 2 L0 13" stroke={L} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/**
 * Marca de uma abertura da casa sendo "aberta" (coordenadas da cena). rect = vão (x0,y0,x1,y1).
 * k = segundos desde o estalo (negativo = ainda fechada, nada aparece). num = número da portinha (1–4).
 * Clarão roxo + contorno tracejado pulsando + etiqueta com o número + cadeado estalando + fumaça roxa entrando.
 */
export const MarcaAbertura: React.FC<{ a: number; k: number; rect: [number, number, number, number]; num: number; arco?: boolean; etq?: [number, number]; id: string }> = ({
  a, k, rect, num, arco = false, etq, id,
}) => {
  if (k < -0.12) return null;
  const [x0, y0, x1, y1] = rect;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, w = x1 - x0, h = y1 - y0;
  const on = c01(k / 0.12);
  const pop = back(k / 0.3);
  const pul = 0.75 + 0.25 * Math.sin(a * 9 + num);
  const clarao = c01(1 - k / 0.35);
  const [ex, ey] = etq ?? [cx, y0 - 46];
  const d = arco
    ? `M${x0} ${y1} L${x0} ${y0 + w / 2} A${w / 2} ${w / 2} 0 0 1 ${x1} ${y0 + w / 2} L${x1} ${y1} Z`
    : `M${x0} ${y0} L${x1} ${y0} L${x1} ${y1} L${x0} ${y1} Z`;
  return (
    <g>
      {k >= 0 && <Glow id={`${id}gl`} cx={cx} cy={cy} rx={w * 1.25 + 40} ry={h * 0.95 + 40} cor={ROXO_M} op={(0.5 + 0.9 * clarao) * on} miolo={0.35} />}
      {k >= 0 && (
        <g opacity={on}>
          <path d={d} fill="#2a1840" opacity={0.55} />
          <path d={d} fill="none" stroke={ROXO_C} strokeWidth={7} strokeDasharray="16 11" strokeDashoffset={f1(-a * 40)} opacity={pul} />
          <path d={d} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.5 * pul} />
          {/* olhinhos de brasa lá dentro */}
          <g transform={`translate(${f1(cx)} ${f1(cy + h * 0.08)})`} opacity={c01((k - 0.15) / 0.2)}>
            {[-1, 1].map((sx) => (
              <g key={sx}>
                <ellipse cx={sx * Math.min(16, w * 0.16)} cy={0} rx={6.5} ry={4.5} fill={BRASA} />
                <ellipse cx={sx * Math.min(16, w * 0.16)} cy={-0.5} rx={2.6} ry={1.8} fill="#ffd98a" />
              </g>
            ))}
          </g>
          <FumacaRoxa a={a + num * 0.7} x={cx} y={y1 - 6} k={0.9 * on} s={Math.min(1, w / 110)} n={4} sobe={Math.min(190, h * 1.3)} espalha={w * 0.35} id={`${id}fm`} />
        </g>
      )}
      {/* etiqueta com o número */}
      {k >= 0 && (
        <g transform={`translate(${f1(ex)} ${f1(ey)}) scale(${f1(pop)}) rotate(${f1(-6 + 4 * Math.sin(a * 5 + num))})`} filter="url(#t2)">
          <circle r={30} fill={L} transform="translate(4 6)" opacity={0.35} />
          <circle r={30} fill="#fdf3cf" stroke={L} strokeWidth={5} />
          <circle r={23} fill="none" stroke={COR.verm} strokeWidth={3} />
          <text x={0} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>{num}</text>
        </g>
      )}
      {/* cadeado estala (antes do estalo ele treme) */}
      <g transform={`translate(${f1(cx + (k < 0 ? Math.sin(a * 60) * 3 : 0))} ${f1(cy)})`}>
        <Cadeado abre={c01(k / 0.6)} s={Math.min(1, w / 90)} />
      </g>
    </g>
  );
};

/** janelinha do porão (centro na origem, ~86×44): grade + vidro escuro; abre 0..1 → a portinhola cai pra frente */
export const JanelaPorao: React.FC<{ abre: number }> = ({ abre }) => {
  const k = eo(abre);
  return (
    <g filter="url(#t2)">
      <rect x={-50} y={-28} width={100} height={56} rx={6} fill="#8f5c38" stroke={L} strokeWidth={4.5} />
      <rect x={-38} y={-18} width={76} height={36} rx={3} fill="#1d1730" stroke={L} strokeWidth={3.5} />
      {/* portinhola de madeira (gira pra baixo) */}
      <g transform={`translate(0 18) scale(1 ${f1(1 - 1.9 * k)}) translate(0 -18)`}>
        <rect x={-38} y={-18} width={76} height={36} rx={3} fill="#c99363" stroke={L} strokeWidth={3.5} />
        <path d="M-38 -6 L38 -6 M-38 6 L38 6" stroke="#8f5c38" strokeWidth={3} />
      </g>
    </g>
  );
};

/** clarão branco de HIT dentro de um plano (vai no hud) */
export const FlashHit: React.FC<{ a: number; t: number; op?: number; dur?: number }> = ({ a, t, op = 0.32, dur = 0.14 }) => {
  if (a < t || a > t + dur) return null;
  return <rect x={0} y={0} width={1080} height={1920} fill="#fffaf0" opacity={f1(op * (1 - (a - t) / dur))} />;
};

/**
 * Carneiro de costas na frente da porta (coordenadas da cena do PortaClose). base = pés (tela), S = escala.
 * alvo = ponto da TELA onde o casco direito vai (a maçaneta) ou undefined (braço baixado). O braço alcança ≤ 132·S·1,05 a partir do ombro.
 * incl = inclinação (graus, negativo = pra trás/esquerda). treme = tremedeira de susto (px).
 */
export const CarneiroPorta: React.FC<{ base: Pt; S: number; alvo?: Pt; incl?: number; treme?: number; a: number; id: string }> = ({ base, S, alvo, incl = 0, treme = 0, a, id }) => {
  const k = S * ESCALA_ELE;
  const loc: Pt | undefined = alvo ? [(alvo[0] - base[0]) / k, (alvo[1] - base[1]) / k] : undefined;
  // respiração (o corpo sobe e desce de leve) + tremedeira
  const resp = Math.sin(a * 3.1) * 1.2;
  const tx = base[0] + Math.sin(a * 53) * treme, ty = base[1] + resp;
  return (
    <g transform={`translate(${f1(tx)} ${f1(ty)}) scale(${S})`} filter="url(#t2)">
      <Carneiro id={id} pose="costas" maoD={loc} maoE={[-74, -60]} incl={incl} sombra={false} />
    </g>
  );
};
