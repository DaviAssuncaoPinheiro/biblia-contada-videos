// EP. 02 · peças auxiliares da CENA 4 (tamanho): TRENA (acessório novo do Glóbi nesta cena), puff de transformação,
// cabelo dos TANQUES (topete dele / rabo de cavalo dela, pra cada tanque ter "o rosto do dono") e câmera por keyframes.
import React from "react";
import { C, Cam, Massa, Pt, SW, SWD, c01, lerp, suave } from "../../base";
import { Nuvem } from "../../fx";
import { COR_ELE } from "../../personagens/ele";
import { COR_ELA } from "../../personagens/ela";

/** câmera por keyframes [t, cam] com suave entre vizinhos (dois keyframes quase no mesmo t = corte) */
export const camKeys = (a: number, ks: [number, Cam][]): Cam => {
  if (a <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [t1, c1] = ks[i], [t0, c0] = ks[i - 1];
    if (a <= t1) {
      const k = suave(c01((a - t0) / Math.max(1e-3, t1 - t0)));
      return { z: lerp(c0.z ?? 1, c1.z ?? 1, k), x: lerp(c0.x ?? 960, c1.x ?? 960, k), y: lerp(c0.y ?? 540, c1.y ?? 540, k) };
    }
  }
  return ks[ks.length - 1][1];
};

/**
 * TRENA amarela (caixa redonda com botão de trava). Origem = centro da caixa (Ø 74). A fita metálica sai para +x
 * (`ext` px, com risquinhos e números) e termina no gancho. `lado` −1 espelha. `vibra` 0…1 a fita chicoteia.
 */
export const Trena: React.FC<{ ext?: number; lado?: number; vibra?: number; a?: number }> = ({ ext = 0, lado = 1, vibra = 0, a = 0 }) => {
  const L = Math.max(0, ext);
  const onda = (x: number) => vibra * 14 * Math.sin(x * 0.05 - a * 40) * (x / Math.max(1, L));
  const pts = Array.from({ length: 12 }, (_, i) => { const x = 30 + (i / 11) * L; return [x, 18 + onda(x - 30)] as Pt; });
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
  return (
    <g transform={`scale(${lado} 1)`}>
      {L > 2 && (
        <g>
          <path d={d} fill="none" stroke={C.linha} strokeWidth={22} strokeLinecap="butt" />
          <path d={d} fill="none" stroke="#ffe066" strokeWidth={15} strokeLinecap="butt" />
          {Array.from({ length: Math.floor(L / 16) }, (_, i) => {
            const x = 38 + i * 16, y = 18 + onda(x - 30);
            return <path key={i} d={`M${x} ${y - 7} L${x} ${y - (i % 5 ? 2 : -3)}`} stroke={C.linha} strokeWidth={i % 5 ? 1.6 : 2.6} />;
          })}
          {/* gancho */}
          <g transform={`translate(${30 + L} ${18 + onda(L)})`}>
            <path d="M0 -9 L8 -9 L8 16" fill="none" stroke={C.linha} strokeWidth={9} strokeLinejoin="round" />
            <path d="M0 -9 L8 -9 L8 16" fill="none" stroke={C.metal} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </g>
      )}
      <Massa d="M-34 -30 Q-37 -37 -30 -37 L30 -37 Q37 -37 37 -30 L37 30 Q37 37 30 37 L-30 37 Q-37 37 -37 30 Z" cor={C.amarelo} sombra={C.amareloS} luz={8} brilho={[-14, -20, 12, 6, -20]} corBrilho={C.amareloB} />
      <circle cx={0} cy={0} r={20} fill={C.borracha} stroke={C.linha} strokeWidth={SWD} />
      <circle cx={0} cy={0} r={7} fill={C.metal} stroke={C.linha} strokeWidth={2.4} />
      <rect x={26} y={10} width={14} height={18} rx={3} fill={C.metalS} stroke={C.linha} strokeWidth={2.4} />
      <rect x={-12} y={-46} width={24} height={12} rx={5} fill={C.verm} stroke={C.linha} strokeWidth={3} />
    </g>
  );
};

/** nuvem de "puf" da transformação: bolas incham (0 → 0,35) e somem (0,35 → 1). Centro = meio do corpo. */
export const Puf: React.FC<{ k: number; r?: number; seed?: number }> = ({ k, r = 150, seed = 1 }) => {
  if (k <= 0 || k >= 1) return null;
  const inc = suave(c01(k / 0.3)), some = c01((k - 0.35) / 0.65);
  const bolas: [number, number, number][] = Array.from({ length: 9 }, (_, i) => {
    const g = (i / 9) * Math.PI * 2 + seed;
    const d = r * (0.45 + 0.35 * some);
    return [Math.cos(g) * d * (1 + 0.15 * (i % 2)), Math.sin(g) * d * 0.9, r * (0.42 + 0.12 * ((i * 7) % 3)) * inc * (1 - some * 0.7)];
  });
  bolas.push([0, 0, r * 0.7 * inc * (1 - some)]);
  return <Nuvem bolas={bolas.filter((b) => b[2] > 1)} cor="#fff6f8" sombra="#f2c9d2" op={1 - some * some} />;
};

/** TOPETE do ELE no canto de cima/direita do tanque (coords do tanque, antes do tam). `bal` graus de balanço. */
export const TopeteTanque: React.FC<{ bal?: number }> = ({ bal = 0 }) => (
  <g transform={`translate(92 -272) rotate(${bal})`}>
    <Massa d="M-30 6 C-34 -20 -12 -46 16 -44 C34 -42 40 -26 30 -18 C24 -30 6 -30 0 -18 C14 -16 18 -2 8 8 Z" cor={COR_ELE.cabelo} sombra={COR_ELE.cabeloS} luz={6} brilho={[4, -34, 10, 4, -20]} corBrilho={COR_ELE.cabeloB} sw={SW * 0.9} />
  </g>
);

/** RABO DE CAVALO da ELA saindo do lado direito do tanque, com xuxinha menta. `bal` graus. */
export const RaboTanque: React.FC<{ bal?: number }> = ({ bal = 0 }) => (
  <g transform={`translate(110 -250) rotate(${bal})`}>
    <Massa d="M0 -10 C40 -30 76 -6 70 40 C66 74 48 96 30 104 C42 76 40 44 20 24 C12 16 4 12 0 10 Z" cor={COR_ELA.cabelo} sombra={COR_ELA.cabeloS} luz={8} brilho={[44, 4, 8, 16, -20]} corBrilho={COR_ELA.cabeloB} sw={SW * 0.9} />
    <Massa d="M-8 -16 A14 18 0 1 1 -8 16 A14 18 0 1 1 -8 -16 Z" cor={COR_ELA.menta} sombra={COR_ELA.mentaS} luz={4} brilho={null} sw={SW * 0.85} />
  </g>
);
