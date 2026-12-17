// CENA 2 · peças próprias (só desta cena): multidão barata de Florinhas (MiniFlora), coraçãozinho que pipoca,
// poeira do pouso do Capitão, sombra que cobre a vila, selo "AO VIVO" do Glóbi repórter.
import React from "react";
import { C, FONTE, Pt, c01, mola, saida } from "../../base";
import { Nuvem, h01, hE, mistura, TextoGrosso } from "../../fx";
import { CORES_FLORINHA, FLOR_BONE } from "../elenco_flora";

const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const n2 = (n: number) => Math.round(n * 100) / 100;

/** Florinha "de multidão": barata (≈8 nós), pés na origem, mesma silhueta/cor da Florinha (altura ≈ 190 em s=1).
 *  `pop` 0…1 (nasce com mola), `mao` 0…1 (braço levantado acenando), `olhar` (−1…1 em x/y), `pisca`. */
export const MiniFlora: React.FC<{ a: number; seed: number; pop?: number; mao?: number; olhar?: Pt; pisca?: number; boca?: number; coco?: boolean }> = ({
  a, seed, pop = 1, mao = 0, olhar = [0, 0], pisca = 0, boca = 0, coco,
}) => {
  if (pop <= 0.01) return null;
  const tipoCoco = coco ?? h01(seed, 7) > 0.5;
  const pal = CORES_FLORINHA[seed % 2 === 0 ? "amarela" : "menta"][Math.floor(h01(seed, 3) * 3) % 3];
  const [cor, corS] = pal;
  const bob = Math.sin(a * 3.2 + seed) * 3;
  const corpo = tipoCoco
    ? `M-66 -96 A66 66 0 1 1 66 -96 A66 66 0 1 1 -66 -96 Z`
    : `M-46 -130 A46 46 0 0 1 46 -130 L46 -74 A46 46 0 0 1 -46 -74 Z`;
  const yRosto = tipoCoco ? -100 : -116, yTopo = tipoCoco ? -160 : -174;
  const acena = Math.sin(a * 10 + seed * 1.7) * 14;
  const ox = olhar[0] * 5, oy = olhar[1] * 4;
  const olho = (x: number) =>
    pisca > 0.6 ? <path d={`M${x - 7} ${yRosto} Q${x} ${yRosto + 5} ${x + 7} ${yRosto}`} stroke={C.linha} strokeWidth={4} fill="none" strokeLinecap="round" />
      : <g><ellipse cx={x + ox} cy={yRosto + oy} rx={6.5} ry={8.5 * (1 - pisca * 0.7)} fill={C.linha} /><circle cx={x + ox - 2} cy={yRosto + oy - 3} r={2.4} fill="#fff" /></g>;
  const sc = pop;
  return (
    <g transform={`translate(0 ${f1(bob * 0.3)}) scale(${n2(sc)} ${n2(sc + (1 - sc) * 0.3)})`}>
      {mao > 0.02 && (
        <g>
          <path d={`M${tipoCoco ? 52 : 38} ${yRosto + 30} Q${70 + acena * 0.3} ${yRosto - 10} ${f1(58 + acena * mao)} ${f1(yRosto + 30 - 110 * mao)}`} stroke={C.linha} strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d={`M${tipoCoco ? 52 : 38} ${yRosto + 30} Q${70 + acena * 0.3} ${yRosto - 10} ${f1(58 + acena * mao)} ${f1(yRosto + 30 - 110 * mao)}`} stroke={cor} strokeWidth={9} fill="none" strokeLinecap="round" />
          <circle cx={f1(58 + acena * mao)} cy={f1(yRosto + 30 - 110 * mao)} r={13} fill={cor} stroke={C.linha} strokeWidth={4} />
        </g>
      )}
      <path d={corpo} fill={cor} stroke={C.linha} strokeWidth={5} strokeLinejoin="round" />
      <path d={tipoCoco ? `M30 -40 A66 66 0 0 0 64 -86` : `M30 -34 Q46 -40 46 -74`} stroke={corS} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M-44 ${yTopo + 18} C-44 ${yTopo - 16} 44 ${yTopo - 16} 44 ${yTopo + 18} L56 ${yTopo + 24} Q0 ${yTopo + 30} -44 ${yTopo + 18} Z`} fill={FLOR_BONE.cor} stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
      <circle cx={0} cy={yTopo + 2} r={5} fill={FLOR_BONE.estrela} stroke={C.linha} strokeWidth={2} />
      {olho(-15)}
      {olho(15)}
      <ellipse cx={-27} cy={yRosto + 17} rx={8} ry={5} fill={C.rosaBochecha} opacity={0.7} />
      <ellipse cx={27} cy={yRosto + 17} rx={8} ry={5} fill={C.rosaBochecha} opacity={0.7} />
      {boca > 0.1 || mao > 0.5
        ? <path d={`M-10 ${yRosto + 16} Q0 ${yRosto + 32 + boca * 6} 10 ${yRosto + 16} Z`} fill={C.bocaDentro} stroke={C.linha} strokeWidth={3.5} strokeLinejoin="round" />
        : <path d={`M-9 ${yRosto + 17} Q0 ${yRosto + 25} 9 ${yRosto + 17}`} stroke={C.linha} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </g>
  );
};

/** coraçãozinho que pipoca (mola), sobe balançando e some. Origem = ponto de nascimento. */
export const CoracaoPop: React.FC<{ a: number; t: number; tam?: number; seed?: number; cor?: string; sobe?: number }> = ({ a, t, tam = 1, seed = 1, cor = "#ff6f8e", sobe = 160 }) => {
  const s = a - t;
  if (s < 0 || s > 1.4) return null;
  const m = mola(a, t, 14, 6);
  const y = -sobe * saida(c01(s / 1.4)), x = Math.sin(s * 6 + seed) * 14;
  const op = 1 - c01((s - 1.0) / 0.4);
  const r = 22 * tam * m;
  return (
    <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(Math.sin(s * 5 + seed) * 12)})`} opacity={op}>
      <path d={`M0 ${f1(r * 0.9)} C${f1(-r * 1.6)} ${f1(-r * 0.1)} ${f1(-r * 0.9)} ${f1(-r * 1.3)} 0 ${f1(-r * 0.45)} C${f1(r * 0.9)} ${f1(-r * 1.3)} ${f1(r * 1.6)} ${f1(-r * 0.1)} 0 ${f1(r * 0.9)} Z`} fill={cor} stroke={C.linha} strokeWidth={4 * tam} strokeLinejoin="round" />
      <ellipse cx={f1(-r * 0.55)} cy={f1(-r * 0.45)} rx={f1(r * 0.22)} ry={f1(r * 0.14)} fill="#fff" opacity={0.85} transform={`rotate(-35 ${f1(-r * 0.55)} ${f1(-r * 0.45)})`} />
    </g>
  );
};

/** poeira do pouso: bolotas que saem rente ao chão para os dois lados, crescem e somem. Origem = ponto de contato. */
export const PoeiraPouso: React.FC<{ a: number; t: number; tam?: number; seed?: number }> = ({ a, t, tam = 1, seed = 3 }) => {
  const s = a - t;
  if (s < 0 || s > 1.1) return null;
  const op = 1 - c01((s - 0.55) / 0.55);
  return (
    <g opacity={op}>
      {Array.from({ length: 10 }, (_, i) => {
        const lado = i % 2 ? 1 : -1, k = Math.floor(i / 2);
        const d = (90 + k * 70) * tam * saida(c01(s / 0.6)) * hE(i, seed, 0.8, 1.2);
        const r = (34 + k * 6) * tam * (0.5 + 0.6 * saida(c01(s / 0.5)));
        const y = -r * 0.6 - k * 10 * tam * s;
        return (
          <g key={i} transform={`translate(${f1(lado * d)} ${f1(y)})`}>
            <Nuvem bolas={[[0, 0, r], [-r * 0.6, r * 0.2, r * 0.7], [r * 0.6, r * 0.25, r * 0.65]]} cor="#f6dcd6" sombra="#dcb3ac" sw={4 * tam} />
          </g>
        );
      })}
      {s < 0.3 && <ellipse cx={0} cy={0} rx={f1(60 + 700 * tam * saida(s / 0.3))} ry={f1((60 + 700 * tam * saida(s / 0.3)) * 0.14)} fill="none" stroke="#fffaf3" strokeWidth={f1(14 * (1 - s / 0.3))} />}
    </g>
  );
};

/** selo "AO VIVO" do repórter (canto da tela). */
export const SeloAoVivo: React.FC<{ a: number; t: number; sai: number; x: number; y: number }> = ({ a, t, sai, x, y }) => {
  if (a < t || a > sai + 0.3) return null;
  const m = mola(a, t, 14, 7) * (1 - c01((a - sai) / 0.3));
  const pisca = Math.sin(a * 7) > 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${n2(m)})`}>
      <rect x={0} y={-30} width={392} height={60} rx={30} fill={C.linha} />
      <rect x={4} y={-26} width={186} height={52} rx={26} fill="#ff3b3b" />
      <circle cx={34} cy={0} r={11} fill={pisca ? "#fff" : "#ffb0b0"} />
      <text x={56} y={11} fontFamily={FONTE.legenda} fontWeight={800} fontSize={28} fill="#fff">AO VIVO</text>
      <text x={204} y={11} fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill="#fffaf3">VILA FLORA</text>
    </g>
  );
};

/** onomatopeia pequena (pula com mola e some) */
export const Onoma: React.FC<{ a: number; t: number; texto: string; x: number; y: number; tam?: number; rot?: number; cor?: string; dur?: number }> = ({ a, t, texto, x, y, tam = 70, rot = -8, cor = C.amarelo, dur = 0.7 }) => {
  const s = a - t;
  if (s < 0 || s > dur) return null;
  const m = mola(a, t, 16, 7) * (1 - c01((s - dur + 0.18) / 0.18));
  return (
    <g transform={`translate(${f1(x)} ${f1(y - s * 30)}) rotate(${rot}) scale(${n2(m)})`}>
      <TextoGrosso tam={tam} cor={cor} contorno={0.2} sombra={0.1}>{texto}</TextoGrosso>
    </g>
  );
};

export { mistura };
