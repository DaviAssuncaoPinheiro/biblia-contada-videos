// Elenco da parte 2 (os sábios do oriente): de pé, de joelhos e com o rosto no chão. Reexporta o que planos2 usa do kit28.
import React from "react";
import { CRIANCA2, PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { lerp, Ps } from "./comum";
import { Bebe28, MAGOS } from "./kit28";
export { Camelo28, CasaBelem28, MAGOS, MARIA2, Menino28, Placa, Presente28, Presepio28, Raios27, Ref26, SalaVo28 } from "./kit28";

const L = "#3b2416";
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
type P = React.ComponentProps<typeof Ps>;
type Pre = Partial<Pessoa2Props>;

/** de pé → de joelhos (`kj` 0..1): o corpo desce e a túnica faz uma poça no chão */
const Joelho: React.FC<Omit<P, "y" | "x" | "s"> & { x: number; y: number; s: number; kj: number; pre: Pre }> = ({ x, y, s, kj, pre, id, ...p }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={4} cy={4} rx={130} ry={15} fill={L} opacity={0.16} />
  <clipPath id={`${id}cl`}><rect x={-400} y={-700} width={800} height={lerp(730, 674, kj)} /></clipPath>
  <g clipPath={`url(#${id}cl)`}><Ps {...pre} {...p} id={id} x={0} y={80 * kj} s={1} expr="olhos-fechados" vira={0.5} /></g>
  {kj > 0.05 && <g transform={`scale(${kj} 1)`}><path d="M-60 -44 C-76 -30 -124 -20 -118 -2 C-80 14 -30 8 0 6 C40 12 100 14 128 -2 C130 -20 82 -32 62 -44 Z" fill={pre.tunica} {...J} strokeWidth={4} /><path d="M-52 -30 C-70 -28 -96 -16 -96 -6 M18 -32 C26 -16 46 -6 78 -6" fill="none" stroke={L} strokeWidth={2.6} opacity={0.4} /></g>}
</g>;

/** o mais velho: ajoelha (`kj`) e encosta a testa no chão (`b`), virado pra direita. Origem = joelhos no chão */
const Prostrado: React.FC<{ id: string; x: number; y: number; s: number; a: number; kj: number; b: number; pre: Pre }> = ({ id, x, y, s, a, kj, b, pre }) => {
  if (b <= 0.01) return <Joelho id={id} a={a} x={x} y={y} s={s} kj={kj} pre={pre} maoE={[lerp(-66, -4, kj), -168]} maoD={[lerp(66, 34, kj), -168]} />;
  // em unidades da pessoa: quadril alto, costas descendo até o pescoço, testa no chão
  const qx = lerp(-10, -62, b), qy = lerp(-64, -96, b), nx = lerp(0, 66, b), ny = lerp(-175, -74, b), hx = lerp(0, 128, b), hy = lerp(-228, -54, b), cur = lerp(0, -54, b);
  const costas = `M${qx} ${qy} Q${(qx + nx) / 2} ${(qy + ny) / 2 + cur} ${nx} ${ny}`;
  const braco = `M${nx - 14} ${ny + 14} Q${lerp(10, 100, b)} ${lerp(-120, -2, b)} ${lerp(34, 170, b)} ${lerp(-168, -12, b)}`;
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={2} rx={190} ry={16} fill={L} opacity={0.16} />
    <path d="M-128 -2 C-138 -50 -112 -112 -56 -110 C0 -100 44 -60 50 -8 C20 10 -80 10 -128 -2 Z" fill={pre.tunica} {...J} />
    <path d={costas} fill="none" stroke={L} strokeWidth={98} strokeLinecap="round" /><path d={costas} fill="none" stroke={pre.manto?.cor} strokeWidth={90} strokeLinecap="round" />
    <path d={costas} fill="none" stroke={L} strokeWidth={3} opacity={0.35} transform="translate(0 -18)" />
    <path d="M-136 -2 C-124 -40 -90 -52 -40 -30 C-20 -20 0 -8 20 0 C-30 10 -100 10 -136 -2 Z" fill={pre.manto?.cor2} {...J} />
    <g transform={`translate(${hx} ${hy}) rotate(${24 * b}) translate(0 308)`}>
      <clipPath id={`${id}hd`}><path d="M-90 -420 L90 -420 L90 -270 Q80 -186 0 -182 Q-80 -186 -90 -270 Z" /></clipPath>
      <g clipPath={`url(#${id}hd)`}><Pessoa2 id={`${id}h`} {...pre} expr="olhos-fechados" vira={0.3} maoE={[-60, -120]} maoD={[60, -120]} /></g>
    </g>
    <path d={braco} fill="none" stroke={L} strokeWidth={40} strokeLinecap="round" /><path d={braco} fill="none" stroke={pre.tunica} strokeWidth={32} strokeLinecap="round" />
    <ellipse cx={lerp(34, 178, b)} cy={lerp(-168, -10, b)} rx={19} ry={13} fill={pre.pele ?? PELE.media} {...J} strokeWidth={4} />
  </g>;
};

export const Pessoa2Mago = Object.assign((p: P) => <Ps {...p} />, { Joelho, Prostrado, Bebe: Bebe28 });
void MAGOS;

/** o mesmo menino do kit, sem o halo (o halo do kit lava quem está perto) */
export const MeninoSemLuz: React.FC<Omit<P, "s"> & { s: number }> = ({ s, ...p }) => <Ps {...CRIANCA2} tunica="#fffaf0" faixa="#c2513a" cabeloTipo="cacheado" cabelo="#7a4a2b" pele={PELE.media} expr="sorri" {...p} s={s * 0.6} larg={1.12} />;
/** bauzinho de ouro sem o clarão (não lava o rosto de quem segura). Base y=0 */
export const Ouro: React.FC = () => <g>{[[-34, -84], [0, -96], [34, -84], [-16, -74], [18, -74]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={19} fill="#f6c945" {...J} strokeWidth={4} />)}<path d="M-66 -72 L66 -72 L58 0 L-58 0 Z" fill="#a8683a" {...J} strokeWidth={5} /><path d="M-64 -46 L64 -46" stroke="#f2c94c" strokeWidth={11} /><rect x={-13} y={-58} width={26} height={26} rx={4} fill="#f2c94c" {...J} strokeWidth={4} /></g>;
