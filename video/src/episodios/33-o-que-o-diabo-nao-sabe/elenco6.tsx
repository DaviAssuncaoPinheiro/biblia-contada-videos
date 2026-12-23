// Ep. 33 — PARTE 6: peças do "SER PERDOADO" — o presente, o mato alto, o galho, a mascote nos ombros, a coroa de flor, a nuvem dos anjos e o rolo de erros.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC, Ovelha2, Expr2 } from "../../estilo/v2/ovelha2";
import { JESUS2, PELE, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { c01, lerp, Ps, Pt } from "./comum";

const L = MASC.linha, s_ = Math.sin;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** PRESENTE dourado com fita vermelha e etiqueta "PERDÃO". Base em (0,0), ~420 × 420. `abre` 0..1 levanta a tampa e solta luz */
export const Presente6: React.FC<{ a: number; s?: number; abre?: number; rot?: number }> = ({ a, s = 1, abre = 0, rot = 0 }) => { const k = c01(abre); return <g transform={`rotate(${rot}) scale(${s})`}>
  <ellipse cy={-170} rx={330 + 420 * k} ry={300 + 380 * k} fill="#fff3bf" opacity={0.75 + 0.1 * s_(a * 4) + 0.15 * k} filter="url(#bri2)" />
  {k > 0 && <g transform="translate(0 -270)">{Array.from({ length: 11 }, (_, i) => <path key={i} transform={`rotate(${-90 + i * 18 + 3 * s_(a * 3 + i)})`} d={`M0 0 L${-34 * k} ${-620 * k} L${34 * k} ${-620 * k} Z`} fill="#fffbe0" opacity={0.85} />)}</g>}
  <path d="M-190 -270 L190 -270 L180 0 L-180 0 Z" fill="#f6c945" {...J} strokeWidth={8} /><path d="M-32 -270 L32 -270 L30 0 L-30 0 Z" fill="#d8392b" {...J} strokeWidth={6} />
  {k > 0.05 && <ellipse cy={-270} rx={182} ry={26 * k} fill="#fffdf0" {...J} strokeWidth={6} />}
  <g transform={`translate(${190 * k} ${-270 - 250 * k}) rotate(${34 * k})`}><path d="M-214 -68 L214 -68 L210 6 L-210 6 Z" fill="#ffdf7a" {...J} strokeWidth={8} /><path d="M-34 -68 L34 -68 L34 6 L-34 6 Z" fill="#d8392b" {...J} strokeWidth={6} /><path d="M0 -68 C-140 -190 -190 -60 0 -68 C190 -60 140 -190 0 -68 Z" fill="#e2503f" {...J} strokeWidth={8} /><circle cy={-72} r={26} fill="#d8392b" {...J} strokeWidth={6} /></g>
  <g transform="translate(0 -130) rotate(-4)"><path d="M-164 -62 L164 -62 L164 62 L-164 62 Z" fill="#fffaf0" {...J} strokeWidth={7} /><text y={33} fontFamily={FONTE.titulo} fontSize={94} fill="#c8392b" textAnchor="middle">PERDÃO</text></g>
</g>; };

/** CERCA de madeira, de x0 a x1, base y */
export const Cerca6: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 240 }) => <g>{[0.72, 0.36].map((u) => <path key={u} d={`M${x0} ${y - h * u} L${x1} ${y - h * u - 6} L${x1} ${y - h * u + 26} L${x0} ${y - h * u + 32} Z`} fill="#b07a4c" {...J} strokeWidth={5} />)}{Array.from({ length: Math.floor((x1 - x0) / 92) }, (_, i) => <path key={i} d={`M${x0 + 24 + i * 92} ${y} L${x0 + 20 + i * 92} ${y - h + 22} L${x0 + 40 + i * 92} ${y - h} L${x0 + 62 + i * 92} ${y - h + 22} L${x0 + 58 + i * 92} ${y} Z`} fill="#c99058" {...J} strokeWidth={5} />)}</g>;

/** MATO ALTO: touceira de capim comprido, base em (x,y). `abre` empurra as folhas pro lado `l` */
export const Mato6: React.FC<{ x: number; y: number; h?: number; n?: number; a?: number; abre?: number; l?: number; cor?: string; w?: number }> = ({ x, y, h = 220, n = 9, a = 0, abre = 0, l = 1, cor = "#8fb06a", w = 190 }) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => { const u = i / (n - 1) - 0.5, bx = u * w, hh = h * (0.7 + 0.3 * Math.abs(s_(i * 2.3))), tx = bx + u * 90 + 9 * s_(a * 2.2 + i) + abre * l * (160 + 60 * s_(i)); return <path key={i} d={`M${bx - 17} 6 Q${bx - 12} ${-hh * 0.6} ${tx} ${-hh * (1 - abre * 0.45)} Q${bx + 18} ${-hh * 0.5} ${bx + 17} 6 Z`} fill={i % 2 ? cor : "#a7c47c"} {...J} strokeWidth={4} />; })}</g>;

/** GALHO seco enroscado (origem = ponto onde prende) */
export const Galho6: React.FC<{ s?: number; rot?: number }> = ({ s = 1, rot = 0 }) => <g transform={`rotate(${rot}) scale(${s})`}><path d="M-34 24 L12 -6 L62 -30 M12 -6 L20 -44 M36 -18 L70 -4" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><path d="M-34 24 L12 -6 L62 -30 M12 -6 L20 -44 M36 -18 L70 -4" fill="none" stroke="#a8693c" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />{[[22, -50, -20], [70, -34, 55], [76, -2, 100]].map(([x, y, r], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 8 C-16 0 -12 -20 0 -26 C12 -20 16 0 0 8 Z" fill="#8fb36b" {...J} strokeWidth={3.6} />)}</g>;

/** COROA DE FLOR (centro na testa/touca da ovelha) */
export const Coroa6: React.FC = () => <g>{[[-60, 6], [-40, -8], [-14, -15], [14, -15], [40, -8], [60, 6]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={-10} cy={6} rx={12} ry={6} fill="#8fb36b" stroke={L} strokeWidth={2.6} />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={10 * Math.cos(r / 57.3)} cy={10 * Math.sin(r / 57.3)} r={8} fill={["#e2705a", "#fffaf0", "#f2c94c", "#e2a0b8"][i % 4]} stroke={L} strokeWidth={2.4} />)}<circle r={5.5} fill="#c98f3c" stroke={L} strokeWidth={2} /></g>)}</g>;

/** braço/perna de lã: tufos do ombro até o casco (mesmo desenho do braço da Ovelha2) */
const MembroLa: React.FC<{ de: Pt; ate: Pt; dobra?: Pt; r?: number }> = ({ de, ate, dobra, r = 17 }) => { const c: Pt = dobra ?? [(de[0] + ate[0]) / 2, (de[1] + ate[1]) / 2]; const cs = Array.from({ length: 6 }, (_, i) => { const t = (i / 5) * 0.86, u = 1 - t; return [u * u * de[0] + 2 * u * t * c[0] + t * t * ate[0], u * u * de[1] + 2 * u * t * c[1] + t * t * ate[1], r - i * 0.7] as const; }); return <g><g fill={L} stroke={L} strokeWidth={7}>{cs.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} />)}</g><g fill={MASC.la}>{cs.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={q} />)}</g><circle cx={ate[0]} cy={ate[1]} r={r * 0.78} fill={MASC.casco} stroke={L} strokeWidth={3.6} /><path d={`M${ate[0] - 6} ${ate[1] - 5} q5 -5 11 -3`} stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" /></g>; };

/** JESUS com a MASCOTE NOS OMBROS (coordenadas do Jesus: pés em (x,y), escala s): o corpo de lã atrás do pescoço, o queixo dela no alto da cabeça dele,
 *  um bracinho fazendo carinho no cabelo e as perninhas caindo nos ombros, seguras pelas mãos dele. O rosto dele fica INTEIRO. `sobe` 0..1 = assentando no ombro */
export const NoOmbro6: React.FC<{ id: string; a: number; x: number; y: number; s: number; sobe?: number; expr?: Expr2; coroa?: boolean; jexpr?: Pessoa2Props["expr"]; boca?: number; incl?: number; aceno?: boolean }> = ({ id, a, x, y, s, sobe = 1, expr = "reza", coroa, jexpr = "sorri", boca, incl = 0, aceno }) => {
  const k = c01(sobe), dy = lerp(-55, 0, k) + 2.5 * s_(a * 2.2), rot = lerp(-4, 9, k) + 1.4 * s_(a * 1.7);
  const t = `translate(${x} ${y}) scale(${s})`;
  const mE: Pt = [-100, -184 + dy * 0.5], mD: Pt = [100, -184 + dy * 0.5];
  const lado = [[-1, mE], [1, mD]] as [number, Pt][];
  const corpo = [[-128, -262, 30], [-104, -286, 34], [-70, -300, 36], [-30, -296, 40], [20, -292, 40], [66, -286, 36], [100, -270, 32], [118, -246, 26], [-112, -238, 32], [-70, -240, 40], [0, -248, 50], [70, -238, 40]];
  return <g>
    <g transform={t}><circle cx={0} cy={-300} r={100} fill="#f8dc8f" stroke="#c99538" strokeWidth={4} /><circle cx={0} cy={-300} r={86} fill="none" stroke="#c99538" strokeWidth={2.6} strokeDasharray="2 10" strokeLinecap="round" />
      {/* corpo de lã atravessado nos ombros (atrás dele) */}
      <g transform={`translate(0 ${dy})`}>
        <g fill={L} stroke={L} strokeWidth={8}>{corpo.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}</g><g fill={MASC.la}>{corpo.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}</g>
        <path d="M-152 -268 Q-116 -246 -70 -250 L-70 -230 Q-118 -224 -156 -248 Z M70 -250 Q108 -246 140 -262 L144 -242 Q112 -224 70 -230 Z" fill={MASC.faixa} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </g>
    <Ps id={`${id}j`} a={a} k={2} x={x} y={y} s={s} {...JESUS2} aureola={false} expr={jexpr} boca={boca} vira={0} incl={incl} maoE={mE} maoD={mD} />
    <g transform={t}>
      {/* perninhas caindo nos ombros, com as mãos dele segurando */}
      {lado.map(([l, m]) => <g key={l}><MembroLa de={[l * 68, -246 + dy]} dobra={[l * 110, -236 + dy]} ate={[m[0] + l * 2, m[1] + 20]} r={20} /><circle cx={m[0]} cy={m[1]} r={15} fill={PELE.media} {...J} strokeWidth={4} /><path d={`M${m[0] - 6} ${m[1] - 2} l13 0 M${m[0] - 5} ${m[1] + 6} l11 0`} stroke={L} strokeWidth={2.6} strokeLinecap="round" opacity={0.55} /></g>)}
      <g transform={`translate(0 ${dy})`}>
        {aceno && <MembroLa de={[-60, -382]} dobra={[-132, -384]} ate={[-138 + 10 * s_(a * 9), -450]} r={16} />}
        <g transform={`translate(-16 -402) rotate(${rot}) scale(0.84) translate(0 192)`}>
          <clipPath id={`${id}cab`}><path d="M-140 -340 L140 -340 L140 -112 L44 -112 Q0 -122 -44 -132 L-140 -150 Z" /></clipPath>
          <g clipPath={`url(#${id}cab)`}><Ovelha2 id={`${id}o`} expr={expr} vira={0.15} maoE={[-30, -80]} maoD={[30, -80]} /></g>
          {coroa && <g transform="translate(0 -250)"><Coroa6 /></g>}
        </g>
        {/* os bracinhos pelos lados da cabeça dele (por cima do cabelo, longe dos olhos) */}
        {!aceno && <MembroLa de={[-62, -372]} dobra={[-96, -356]} ate={[-70, -322]} r={15} />}
        <MembroLa de={[34, -368]} dobra={[80, -362]} ate={[66, -322]} r={15} />
      </g>
    </g>
  </g>;
};

/** NUVEM macia (beirada onde os anjos se debruçam). Centro do topo em (x,y), largura w */
export const Nuvem6: React.FC<{ x: number; y: number; w?: number; a?: number; h?: number }> = ({ x, y, w = 1000, a = 0, h = 120 }) => { const n = Math.max(5, Math.round(w / 150)); const cs = Array.from({ length: n }, (_, i) => [x - w / 2 + (w * i) / (n - 1), y + 44 + 14 * s_(i * 2.2) + 4 * s_(a * 1.4 + i), 66 + 26 * Math.abs(s_(i * 1.7 + 1)) - (i === 0 || i === n - 1 ? 14 : 0)] as const); const base = <rect x={x - w / 2} y={y + 50} width={w} height={h - 40} rx={50} />; return <g><g fill={L} stroke={L} strokeWidth={10}>{cs.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}{base}</g><g fill="#fffdf6">{cs.map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} />)}{base}</g><g fill="none" stroke={L} strokeWidth={3.4} opacity={0.25} strokeLinecap="round">{cs.filter((_, i) => i % 2).map(([cx, cy], i) => <path key={i} d={`M${cx - 46} ${cy + 34} q22 -24 46 0 q22 -22 44 0`} />)}</g></g>; };

/** ROLO comprido de erros que o Diabinho segura: topo em (0,0), largura 420, desce `h` e enrola no chão. `apaga` 0..1 = a luz passa e limpa (de cima pra baixo); `verso` mostra o lado de trás (liso) */
export const Rolo6: React.FC<{ h?: number; apaga?: number; verso?: boolean }> = ({ h = 620, apaga = 0, verso }) => { const k = c01(apaga), yk = 30 + k * (h - 20), n = Math.floor((h - 90) / 62); return <g>
  <path d={`M-200 0 L200 -6 L206 ${h} L-204 ${h + 6} Z`} fill={verso ? "#f6ead0" : "#fffaf0"} {...J} strokeWidth={6} />
  {!verso && Array.from({ length: n }, (_, i) => { const y = 92 + i * 62; return y < yk ? null : <g key={i}><path d={`M-156 ${y - 24} l30 30 M-126 ${y - 24} l-30 30`} stroke="#d8392b" strokeWidth={11} strokeLinecap="round" /><path d={`M-92 ${y - 8} q22 -12 44 0 t44 0 t44 0 t${20 + (i % 3) * 18} 0`} fill="none" stroke={L} strokeWidth={8} strokeLinecap="round" opacity={0.75} /></g>; })}
  <path d={`M-236 -34 L236 -40 L236 14 L-236 20 Z`} fill="#c98f5a" {...J} strokeWidth={6} />
  <path d={`M-204 ${h - 6} Q-250 ${h + 70} -120 ${h + 66} L300 ${h + 56} Q370 ${h + 40} 330 ${h - 6} Q300 ${h - 26} 270 ${h + 2} Q290 ${h + 24} 310 ${h + 12} L206 ${h} Z`} fill={verso ? "#f6ead0" : "#fffaf0"} {...J} strokeWidth={6} />
  {k > 0 && k < 1 && <g transform={`translate(0 ${yk})`}><ellipse rx={330} ry={80} fill="#fff7c2" opacity={0.95} filter="url(#bri2)" /><path d="M-260 0 q65 -34 130 0 t130 0 t130 0 t130 0" fill="none" stroke="#8fc8e8" strokeWidth={18} strokeLinecap="round" /><path d="M-230 30 q65 -30 130 0 t130 0 t130 0" fill="none" stroke="#fffdf6" strokeWidth={14} strokeLinecap="round" /></g>}
</g>; };
