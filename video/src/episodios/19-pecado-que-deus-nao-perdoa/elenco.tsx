// Peças COMPARTILHADAS do ep. 19 (usar as mesmas em todas as partes, para o motivo visual ler igual do começo ao fim).
// Estilo Mascote v2: traço marrom uniforme (T2), cor chapada + sombra interna, papel creme. Origem e tamanho em cada doc.
// Desenhar com filter="url(#t2)" (tremor de tinta v2), como os personagens v2.
import React from "react";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { T2 } from "../../estilo/v2/base";

const T_ = T2;
/** verde-escuro do carimbo PERDOADO (lê bem sobre papel creme e não briga com o vermelho do NÃO) */
export const VERDE = "#3f7a4f";
export const OURO_NAO = "#c99a2e";

/** marca de tinta de carimbo (retângulo duplo + palavra). Centro na origem. w≈ 120+90/letra. k = 0..1 (entra com escala 1.5→1). */
export const MarcaCarimbo: React.FC<{ texto: string; cor?: string; k?: number; tam?: number; rot?: number }> = ({ texto, cor = VERDE, k = 1, tam = 1, rot = -8 }) => {
  if (k <= 0) return null;
  const w = (110 + texto.length * 62) * tam, h = 150 * tam;
  const s = 1 + 0.5 * (1 - Math.min(1, k));
  return (
    <g transform={`rotate(${rot}) scale(${s})`} opacity={Math.min(1, k * 2)}>
      <path d={`M${-w / 2} ${-h / 2} L${w / 2} ${-h / 2 - 6} L${w / 2 + 6} ${h / 2} L${-w / 2 - 6} ${h / 2 + 6} Z`} fill="none" stroke={cor} strokeWidth={11 * tam} strokeLinejoin="round" />
      <path d={`M${-w / 2 + 18 * tam} ${-h / 2 + 16 * tam} L${w / 2 - 18 * tam} ${-h / 2 + 12 * tam} L${w / 2 - 12 * tam} ${h / 2 - 16 * tam} L${-w / 2 + 12 * tam} ${h / 2 - 12 * tam} Z`} fill="none" stroke={cor} strokeWidth={4 * tam} />
      <text x={0} y={34 * tam} fontFamily={FONTE.titulo} fontSize={100 * tam} fill={cor} textAnchor="middle" letterSpacing={5 * tam}>{texto}</text>
      {/* falhas de tinta */}
      <path d={`M${-w * 0.3} ${-h * 0.1} l${w * 0.08} -3 M${w * 0.12} ${h * 0.18} l${w * 0.1} -2`} stroke={COR.papelClaro} strokeWidth={5 * tam} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/**
 * Carimbo de mão (o "objeto" do episódio). Origem = centro da BORRACHA (face que toca o papel), cabo pra cima (~-330).
 * texto = o que está gravado na borracha. racha 0..1 = o cabo racha (depois das tentativas falhas). brilho = aura dourada (F2).
 */
export const CarimboMao: React.FC<{ texto?: string; cor?: string; racha?: number; brilho?: number; dourado?: boolean }> = ({ texto = "PERDOADO", cor = VERDE, racha = 0, brilho = 0, dourado }) => {
  const madeira = dourado ? "#e7bf55" : "#9a6438", madeira2 = dourado ? "#b8862c" : "#6f4426";
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {brilho > 0 && <ellipse cx={0} cy={-160} rx={260} ry={260} fill="#fff3c4" opacity={0.55 * brilho} />}
      {/* puxador */}
      <ellipse cx={0} cy={-318} rx={58} ry={40} fill={madeira} stroke={T_} strokeWidth={6} />
      <ellipse cx={-14} cy={-330} rx={20} ry={11} fill="#fff" opacity={0.35} />
      {/* cabo */}
      <path d="M-26 -284 C-30 -230 -34 -170 -40 -120 L40 -120 C34 -170 30 -230 26 -284 Z" fill={madeira} stroke={T_} strokeWidth={6} />
      <path d="M10 -280 C12 -220 16 -170 22 -124" stroke={madeira2} strokeWidth={7} fill="none" opacity={0.7} />
      {racha > 0 && <path d={`M-8 -270 l10 ${30 * racha} l-12 ${26 * racha} l14 ${30 * racha} l-8 ${22 * racha}`} stroke={T_} strokeWidth={4} fill="none" />}
      {/* base de madeira */}
      <path d="M-170 -120 L170 -120 L176 -40 L-176 -40 Z" fill={madeira} stroke={T_} strokeWidth={6} />
      <path d="M-160 -64 L164 -64" stroke={madeira2} strokeWidth={6} opacity={0.6} />
      {/* borracha */}
      <path d="M-166 -40 L166 -40 L166 0 L-166 0 Z" fill={cor} stroke={T_} strokeWidth={6} />
      <text x={0} y={-10} fontFamily={FONTE.titulo} fontSize={36} fill={COR.papelClaro} textAnchor="middle" letterSpacing={3} transform="scale(-1 1)">{texto}</text>
    </g>
  );
};

/**
 * Papel de pecado (folha de pergaminho com o nome do pecado). Centro na origem, ~300x380.
 * marca: palavra carimbada por cima (ex. "PERDOADO"), k = 0..1 da marca. escuro: o papel "imperdoável" (cinza-chumbo, letras claras).
 */
export const PapelPecado: React.FC<{ texto: string; marca?: string; corMarca?: string; k?: number; escuro?: boolean; w?: number; h?: number }> = ({ texto, marca, corMarca = VERDE, k = 0, escuro, w = 300, h = 380 }) => {
  const fundo = escuro ? "#3b3436" : COR.papelClaro, letra = escuro ? "#e9dfcf" : T_;
  const linhas = texto.split("\n");
  return (
    <g strokeLinejoin="round">
      <path d={`M${-w / 2} ${-h / 2} L${w / 2 - 34} ${-h / 2} L${w / 2} ${-h / 2 + 34} L${w / 2} ${h / 2} L${-w / 2} ${h / 2} Z`} fill={fundo} stroke={T_} strokeWidth={6} />
      <path d={`M${w / 2 - 34} ${-h / 2} L${w / 2 - 34} ${-h / 2 + 34} L${w / 2} ${-h / 2 + 34}`} fill={escuro ? "#544b4d" : COR.papel} stroke={T_} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-w / 2 + 34} ${h * 0.1 + i * 34} L${w / 2 - 40 - (i % 2) * 40} ${h * 0.1 + i * 34}`} stroke={letra} strokeWidth={4} opacity={0.35} />)}
      {linhas.map((l, i) => (
        <text key={i} x={0} y={-h / 2 + 96 + i * 62 - (linhas.length - 1) * 10} fontFamily={FONTE.titulo} fontSize={Math.min(64, (w - 40) / Math.max(4, l.length) * 1.7)} fill={letra} textAnchor="middle" letterSpacing={1}>{l}</text>
      ))}
      {marca && k > 0 && <g transform={`translate(0 ${h * 0.18})`}><MarcaCarimbo texto={marca} cor={corMarca} k={k} tam={Math.min(1, (w - 20) / (110 + marca.length * 62))} /></g>}
    </g>
  );
};

/**
 * O OBJETO PLANTADO: papel dobrado e lacrado com cera vermelha "?" e escrito "EU JÁ COMETI?".
 * Centro na origem, ~260x200. treme 0..1 (tremidinha de nervoso, passe `a` em segundos). resposta = marca por cima (F2: "NÃO" dourado), k 0..1.
 * aberto 0..1 abre a aba de cima (opcional).
 */
export const PapelLacrado: React.FC<{ a?: number; treme?: number; resposta?: string; k?: number; corResposta?: string; texto?: string }> = ({ a = 0, treme = 0, resposta, k = 0, corResposta = OURO_NAO, texto = "EU JÁ COMETI?" }) => {
  const dx = treme * 3 * Math.sin(a * 47), dr = treme * 2.2 * Math.sin(a * 31);
  return (
    <g transform={`translate(${dx.toFixed(2)} 0) rotate(${dr.toFixed(2)})`} strokeLinejoin="round">
      <path d="M-140 -100 L140 -108 L146 104 L-146 100 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={6} />
      <path d="M-140 -100 L0 6 L140 -108" fill="none" stroke={T_} strokeWidth={4} opacity={0.55} />
      <text x={0} y={78} fontFamily={FONTE.titulo} fontSize={38} fill={T_} textAnchor="middle" letterSpacing={1}>{texto}</text>
      {/* lacre de cera */}
      <g transform="translate(0 2)">
        <path d="M-40 -6 C-46 -30 -22 -46 0 -44 C24 -48 46 -28 40 -4 C48 18 26 40 2 38 C-24 42 -48 20 -40 -6 Z" fill={COR.verm} stroke={T_} strokeWidth={5} />
        <circle cx={0} cy={-3} r={26} fill={COR.verm2} opacity={0.6} />
        <text x={0} y={12} fontFamily={FONTE.titulo} fontSize={46} fill={COR.papelClaro} textAnchor="middle">?</text>
      </g>
      {resposta && k > 0 && <g transform="translate(0 -4)"><MarcaCarimbo texto={resposta} cor={corResposta} k={k} tam={0.95} rot={-10} /></g>}
    </g>
  );
};

/** Pedra de peso nas costas, escrita "MEDO". Origem = base (encosta nas costas da ovelha), ~260 de largura, ~200 de altura. */
export const PedraMedo: React.FC<{ texto?: string; s?: number }> = ({ texto = "MEDO", s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">
    <path d="M-128 0 C-150 -60 -120 -150 -50 -190 C10 -214 90 -196 124 -140 C156 -88 146 -20 120 0 Z" fill="#8d877c" stroke={T_} strokeWidth={7} />
    <path d="M60 -170 C100 -140 120 -90 110 -20" stroke="#6c665c" strokeWidth={14} fill="none" opacity={0.7} />
    <path d="M-90 -120 C-70 -150 -40 -166 -10 -170" stroke="#b3ada2" strokeWidth={8} fill="none" opacity={0.6} />
    <text x={-6} y={-70} fontFamily={FONTE.titulo} fontSize={64} fill={COR.papelClaro} textAnchor="middle" stroke={T_} strokeWidth={2} letterSpacing={2}>{texto}</text>
  </g>
);
