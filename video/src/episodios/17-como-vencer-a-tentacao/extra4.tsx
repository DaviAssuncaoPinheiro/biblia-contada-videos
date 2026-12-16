// Peças extras da PARTE 4 do ep. 17 (item 4 "CONTA" + porta de Caim + final). Mesmo traço Tinta e Papel; origem indicada em cada uma.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import type { Pt } from "../../estilo/personagens";

const T = COR.tinta;
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);

/** barra de força (callback do gancho): origem = centro; k 0..1 = cheio; pisca 0..1 deixa vermelho piscando (a = tempo). */
export const BarraForca: React.FC<{ k: number; rotulo?: string; w?: number; a?: number; pisca?: number; cor?: string; pct?: boolean }> = ({ k, rotulo = "FORÇA DE VONTADE", w = 620, a = 0, pisca = 0, cor = "#6f9a4e", pct = true }) => {
  const h = 64, kk = c01(k);
  const verm = pisca > 0 && Math.floor(a * 6) % 2 === 0;
  const fill = verm ? COR.verm : kk < 0.3 ? "#d98a3a" : cor;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2 - 14} ${-h / 2 - 66} L${w / 2 + 14} ${-h / 2 - 70} L${w / 2 + 16} ${-h / 2 + 4} L${-w / 2 - 12} ${-h / 2 + 8} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      <text x={-w / 2} y={-h / 2 - 16} fontFamily={FONTE.titulo} fontSize={46} fill={T}>{rotulo}</text>
      {pct && <text x={w / 2} y={-h / 2 - 16} textAnchor="end" fontFamily={FONTE.titulo} fontSize={46} fill={kk < 0.3 ? COR.verm : T}>{Math.round(kk * 100)}%</text>}
      <path d={`M${-w / 2 - 6} ${-h / 2 - 4} L${w / 2 + 6} ${-h / 2 - 8} L${w / 2 + 8} ${h / 2 + 4} L${-w / 2 - 4} ${h / 2 + 6} Z`} fill={COR.papelClaro} stroke={T} strokeWidth={7} />
      {kk > 0.005 && <path d={`M${-w / 2 + 6} ${-h / 2 + 6} L${-w / 2 + 6 + (w - 12) * kk} ${-h / 2 + 5} L${-w / 2 + 6 + (w - 12) * kk} ${h / 2 - 5} L${-w / 2 + 6} ${h / 2 - 6} Z`} fill={fill} />}
      {[0.25, 0.5, 0.75].map((m) => <path key={m} d={`M${f1(-w / 2 + w * m)} ${-h / 2 + 2} l0 12 M${f1(-w / 2 + w * m)} ${h / 2 - 2} l0 -12`} stroke={T} strokeWidth={3} />)}
    </g>
  );
};

/** cadeado com etiqueta pendurada; origem = alça (topo). texto na plaquinha. aberto 0..1 (alça sobe). */
export const Cadeado: React.FC<{ texto?: string; aberto?: number; s?: number }> = ({ texto = "SEGREDO", aberto = 0, s = 1 }) => {
  const ab = c01(aberto);
  const w = texto.length * 22 + 40;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
      <g transform={`translate(${ab * 18} ${-ab * 26}) rotate(${ab * 20} 30 40)`}>
        <path d="M-30 40 L-30 0 A30 30 0 0 1 30 0 L30 40" fill="none" stroke={T} strokeWidth={20} />
        <path d="M-30 40 L-30 0 A30 30 0 0 1 30 0 L30 40" fill="none" stroke="#9a979c" strokeWidth={10} />
      </g>
      <path d="M-52 34 L52 30 L56 126 L-54 130 Z" fill={COR.ouro} stroke={T} strokeWidth={6} />
      <circle cx={0} cy={70} r={11} fill={T} /><path d="M0 74 L-4 100 L4 100 Z" fill={T} />
      <path d="M40 120 C60 150 70 160 80 170" stroke={T} strokeWidth={4} fill="none" />
      <g transform="translate(80 200) rotate(-8)">
        <path d={`M${-w / 2} -30 L${w / 2} -34 L${w / 2 + 4} 30 L${-w / 2 - 2} 34 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={5} />
        <text x={0} y={14} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={COR.verm}>{texto}</text>
      </g>
    </g>
  );
};

/** duas folhas de janela (venezianas) cobrindo um vão w×h; origem = centro do vão; abre 0..1 gira as folhas para fora. */
export const Venezianas: React.FC<{ w: number; h: number; abre?: number }> = ({ w, h, abre = 0 }) => {
  const ab = c01(abre);
  const folha = (lado: 1 | -1) => {
    const sx = Math.max(0.12, 1 - 0.88 * ab);
    return (
      <g transform={`translate(${lado * w / 2} 0) scale(${lado * sx} 1)`}>
        <path d={`M0 ${-h / 2} L${-w / 2} ${-h / 2 + 6} L${-w / 2} ${h / 2 - 4} L0 ${h / 2} Z`} fill="#6b4a32" stroke={T} strokeWidth={6} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-8 ${f1(-h / 2 + 30 + i * (h - 60) / 8)} L${-w / 2 + 10} ${f1(-h / 2 + 36 + i * (h - 60) / 8)}`} stroke={T} strokeWidth={4} opacity={0.75} />)}
      </g>
    );
  };
  return <g strokeLinejoin="round">{folha(-1)}{folha(1)}</g>;
};

/** feixe de luz (trapézio) da janela até o chão; de = [x,y] centro superior; ate = [x,y] centro inferior; larguras l0/l1. */
export const Feixe4: React.FC<{ de: Pt; ate: Pt; l0: number; l1: number; k?: number; cor?: string }> = ({ de, ate, l0, l1, k = 1, cor = "#fff1c4" }) => (
  k > 0.01 ? <path d={`M${de[0] - l0 / 2} ${de[1]} L${de[0] + l0 / 2} ${de[1]} L${ate[0] + l1 / 2} ${ate[1]} L${ate[0] - l1 / 2} ${ate[1]} Z`} fill={cor} opacity={0.55 * c01(k)} style={{ mixBlendMode: "screen" }} /> : null
);

/** baú de madeira com ferragens e a plaquinha; origem = base no centro; ~220×150. */
export const Bau: React.FC<{ texto?: string; w?: number; tampa?: number }> = ({ texto = "SEGREDO", w = 220, tampa = 0 }) => {
  const h = 130;
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} 0 L${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2} 0 Z`} fill="#8a5a34" stroke={T} strokeWidth={6} />
      <g transform={`rotate(${-tampa * 25} ${-w / 2} ${-h})`}>
        <path d={`M${-w / 2 - 6} ${-h} C${-w / 2 - 6} ${-h - 70} ${w / 2 + 6} ${-h - 70} ${w / 2 + 6} ${-h} Z`} fill="#9a6a40" stroke={T} strokeWidth={6} />
        <path d={`M${-w / 2 + 30} ${-h} C${-w / 2 + 30} ${-h - 56} ${-w / 2 + 50} ${-h - 62} ${-w / 2 + 50} ${-h - 62} M${w / 2 - 30} ${-h} C${w / 2 - 30} ${-h - 56} ${w / 2 - 50} ${-h - 62} ${w / 2 - 50} ${-h - 62}`} stroke="#5d5a5e" strokeWidth={10} fill="none" />
      </g>
      {[-w / 2 + 30, w / 2 - 30].map((x) => <path key={x} d={`M${x} 0 L${x} ${-h}`} stroke="#5d5a5e" strokeWidth={14} />)}
      <path d={`M-24 ${-h + 4} L24 ${-h + 4} L24 ${-h + 46} L-24 ${-h + 46} Z`} fill={COR.ouro} stroke={T} strokeWidth={4} />
      <circle cx={0} cy={-h + 24} r={6} fill={T} />
      <g transform={`translate(0 ${-h * 0.36}) rotate(-3)`}>
        <path d={`M${-w * 0.38} -24 L${w * 0.38} -26 L${w * 0.39} 22 L${-w * 0.38} 24 Z`} fill={COR.papelClaro} stroke={T} strokeWidth={4} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill={COR.verm}>{texto}</text>
      </g>
    </g>
  );
};

/** coração remendado com curativo em X; origem = centro; brilho 0..1; cura 0..1 (o curativo some e o coração fica inteiro). */
export const CoracaoRemendado: React.FC<{ brilho?: number; cura?: number; s?: number }> = ({ brilho = 0, cura = 0, s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {brilho > 0 && <circle r={150} fill="#fff1c4" opacity={0.55 * brilho} />}
    <path d="M0 70 C-60 30 -110 -10 -100 -60 C-90 -110 -30 -110 0 -66 C30 -110 90 -110 100 -60 C110 -10 60 30 0 70 Z" fill={COR.verm} stroke={T} strokeWidth={7} />
    <path d="M-60 -70 C-74 -60 -78 -44 -72 -30" stroke="#f3b2a8" strokeWidth={9} fill="none" />
    {cura < 1 && <path d="M-8 -60 L6 -30 L-6 -6 L8 22 L0 50" stroke={T} strokeWidth={5} fill="none" opacity={1 - cura} />}
    {cura < 1 && (
      <g opacity={1 - cura}>
        {[-30, 30].map((r) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d="M-56 -16 L56 -16 L56 16 L-56 16 Z" fill="#f1d9b8" stroke={T} strokeWidth={4.5} />
            <path d="M-14 -16 L14 -16 L14 16 L-14 16 Z" fill="#e8c9a0" stroke={T} strokeWidth={3} />
            {[-36, -26, 26, 36].map((x) => <circle key={x} cx={x} cy={0} r={2.4} fill={T} opacity={0.6} />)}
          </g>
        ))}
      </g>
    )}
  </g>
);

/** botão "SEGUIR" (aperta 0..1 = afunda; seguindo: vira "SEGUINDO ✓"); origem = centro. */
export const BotaoSeguir: React.FC<{ aperta?: number; seguindo?: boolean; s?: number }> = ({ aperta = 0, seguindo, s = 1 }) => {
  const d = c01(aperta) * 10;
  const txt = seguindo ? "SEGUINDO" : "SEGUIR";
  const w = 420;
  return (
    <g transform={`scale(${s})`} strokeLinejoin="round">
      <path d={`M${-w / 2} -50 L${w / 2} -56 L${w / 2 + 6} 64 L${-w / 2 - 4} 68 Z`} fill={T} />
      <g transform={`translate(0 ${d})`}>
        <path d={`M${-w / 2} -62 L${w / 2} -68 L${w / 2 + 6} 52 L${-w / 2 - 4} 56 Z`} fill={seguindo ? "#6f9a4e" : COR.verm} stroke={T} strokeWidth={7} />
        <text x={seguindo ? -24 : 0} y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill="#fff6e6" letterSpacing={3}>{txt}</text>
        {seguindo && <path d="M140 -4 L162 18 L196 -26" stroke="#fff6e6" strokeWidth={12} fill="none" strokeLinecap="round" />}
      </g>
    </g>
  );
};

/** cursor de mão (dedo apontando para cima-esquerda); origem = ponta do dedo. */
export const DedoCursor: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M0 0 C-6 -4 -18 4 -14 14 L-2 70 C-20 60 -40 64 -34 82 L4 132 C20 150 70 152 86 128 C100 104 98 80 92 62 C88 48 70 46 64 56 C62 40 44 38 38 50 C36 34 18 32 14 46 L10 10 C8 2 4 0 0 0 Z" fill="#fffaf0" stroke={T} strokeWidth={6} />
    <path d="M38 50 L42 78 M64 56 L66 82 M14 46 L18 78" stroke={T} strokeWidth={3} fill="none" />
  </g>
);

/** parede de pedra de uma casinha antiga com telhado de palha, com um vão para a PortaGrande (w×h do vão).
 *  Origem = soleira (centro do vão). wl/wr = quanto a parede vai para a esquerda/direita. */
export const CasaPedra: React.FC<{ wl?: number; wr?: number; alto?: number; vao?: number }> = ({ wl = 340, wr = 560, alto = 700, vao = 420 }) => (
  <g strokeLinejoin="round">
    <path d={`M${-wl} 10 L${-wl} ${-alto} L${wr} ${-alto} L${wr} 10 Z`} fill="#b3a589" stroke={T} strokeWidth={7} />
    {Array.from({ length: 7 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
      const x = -wl + 20 + c * ((wl + wr) / 9) + (r % 2) * 40, y = -60 - r * 92;
      if (Math.abs(x + 45) < vao / 2 + 60 && y > -alto + 40) return null;
      if (x > wr - 60 || y < -alto + 30) return null;
      return <path key={`${r}${c}`} d={`M${x} ${y} l70 -4 l4 56 l-72 4 Z`} fill="none" stroke={T} strokeWidth={2.6} opacity={0.45} />;
    }))}
    {/* telhado de palha */}
    <path d={`M${-wl - 70} ${-alto + 20} L${-wl + 20} ${-alto - 150} L${wr - 20} ${-alto - 160} L${wr + 80} ${-alto + 14} Z`} fill="#c9a45a" stroke={T} strokeWidth={7} />
    {Array.from({ length: 16 }, (_, i) => {
      const x = -wl - 40 + i * ((wl + wr + 100) / 16);
      return <path key={i} d={`M${x} ${-alto + 14} q8 -70 26 -150`} stroke="#8a6a2c" strokeWidth={3} fill="none" />;
    })}
  </g>
);

/** braço de ovelha (lã + casco) do ponto `de` até `ate` (coordenadas do quadro); larg = espessura. */
export const BracoOvelha: React.FC<{ de: Pt; ate: Pt; larg?: number; cor?: string }> = ({ de, ate, larg = 52, cor = COR.la }) => {
  const mx = (de[0] + ate[0]) / 2, my = (de[1] + ate[1]) / 2 + 30;
  const d = `M${de[0]} ${de[1]} Q${f1(mx)} ${f1(my)} ${ate[0]} ${ate[1]}`;
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={T} strokeWidth={larg + 12} />
      <path d={d} stroke={cor} strokeWidth={larg} />
      <circle cx={ate[0]} cy={ate[1]} r={larg * 0.62} fill={COR.casco} stroke={T} strokeWidth={6} />
    </g>
  );
};

/** “TOC TOC” de batida: origem = centro; k 0..1 (entra e sai) */
export const TocToc: React.FC<{ k: number; rot?: number; tam?: number }> = ({ k, rot = -8, tam = 70 }) => (
  k > 0.01 && k < 0.99 ? (
    <g transform={`rotate(${rot}) scale(${0.7 + 0.5 * Math.sin(Math.PI * k)})`} opacity={Math.sin(Math.PI * k)}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={tam} fill={T} stroke={COR.papelClaro} strokeWidth={10} paintOrder="stroke">TOC TOC</text>
    </g>
  ) : null
);

/** reticências de espera num balãozinho; origem = centro; a = tempo (os pontos pulsam). */
export const BalaoEspera: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  k > 0.01 ? (
    <g transform={`scale(${0.6 + 0.4 * c01(k)})`} opacity={c01(k * 2)} strokeLinejoin="round">
      <path d="M-90 -50 C-60 -80 60 -80 90 -50 C112 -20 100 30 60 40 L30 44 L0 80 L4 44 L-60 40 C-104 30 -112 -20 -90 -50 Z" fill={COR.papelClaro} stroke={T} strokeWidth={5} />
      {[-40, 0, 40].map((x, i) => <circle key={x} cx={x} cy={-6 - Math.max(0, Math.sin(a * 6 - i * 0.9)) * 10} r={11} fill={T} />)}
    </g>
  ) : null
);
