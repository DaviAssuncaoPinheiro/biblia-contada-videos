// Ep. 32 — PARTE 7: peças do final (mãos grandes em close, trouxa pesada, porta do seu lugar, Jesus ajoelhado, telefone com a conversa com a MÃE).
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { PELE } from "../../estilo/v2/pessoa2";
import { Coracao7 } from "../31-os-livros-que-deus-tem/elenco7";
import { J27 } from "./kit32";

const L = M.linha, s_ = Math.sin;
const PL = PELE.media, BR = "#fffaf0";

/** DUAS MÃOS JUNTAS em oração, de frente, grandes. Centro x=0, punhos em y≈100, pontas em y≈−300 */
export const MaosJuntas7: React.FC = () => <g>
  {[1, -1].map((l) => <g key={l} transform={`scale(${l} 1)`}>
    <path d="M0 -300 C20 -306 36 -292 37 -268 C54 -272 68 -258 68 -236 C86 -236 98 -220 99 -196 L108 -66 C112 -12 96 40 82 96 L78 140 L0 140 Z" fill={PL} {...J27} strokeWidth={7} />
    <path d="M37 -268 C36 -230 34 -190 30 -150 M68 -236 C66 -200 62 -168 56 -132" fill="none" {...J27} strokeWidth={5} />
    <path d="M4 -128 C20 -156 46 -144 48 -112 L66 -34 C74 2 58 34 30 24 C14 14 6 -14 2 -34 Z" fill={PL} {...J27} strokeWidth={6} />
    <path d="M26 2 q14 10 28 0" fill="none" stroke="#c9906a" strokeWidth={5} strokeLinecap="round" />
    <path d="M0 110 L90 100 C140 180 200 280 236 420 L0 420 Z" fill={BR} {...J27} strokeWidth={8} />
    <path d="M50 160 C80 220 104 300 118 400 M22 200 C28 260 36 330 38 400" fill="none" stroke={L} strokeWidth={4} opacity={0.35} strokeLinecap="round" />
    <path d="M0 102 L94 92 L106 126 L0 138 Z" fill="#c2513a" {...J27} strokeWidth={6} />
  </g>)}
  <path d="M0 -296 L0 100" stroke={L} strokeWidth={7} strokeLinecap="round" />
</g>;

/** mão de perfil com a palma pra CIMA, punho em (0,0), dedos pra +x (~230). Desenhar o polegar (MaoPolegar7) depois do que ela segura */
export const MaoPalma7: React.FC<{ pele?: string }> = ({ pele = PL }) => <g><path d="M-10 -46 C40 -54 86 -50 118 -40 C148 -30 178 -36 202 -58 C222 -78 250 -62 234 -38 C216 -4 180 34 132 48 C82 60 30 52 -10 46 Z" fill={pele} {...J27} strokeWidth={4.5} /><path d="M126 8 C160 8 190 -14 214 -44 M116 28 C146 30 172 14 194 -6" fill="none" {...J27} strokeWidth={3} /></g>;
export const MaoPolegar7: React.FC<{ pele?: string }> = ({ pele = PL }) => <path d="M30 -38 C58 -86 112 -100 128 -80 C138 -60 104 -58 84 -32 C68 -18 42 -20 30 -38 Z" fill={pele} {...J27} strokeWidth={4.5} />;

/** TROUXA pesada (o que você não consegue segurar), base em (0,0), ~460×360: casinha, contas, relógio e remendos */
export const Trouxa7: React.FC = () => <g>
  <g transform="translate(-112 -268) rotate(-16)"><path d="M-60 0 L60 0 L60 -70 L0 -122 L-60 -70 Z" fill="#f6dc8e" {...J27} strokeWidth={6} /><path d="M-76 -62 L0 -132 L76 -62" fill="none" stroke="#c8674c" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><rect x={-20} y={-52} width={40} height={52} fill="#b9793f" {...J27} /></g>
  <g transform="translate(116 -300) rotate(14)"><path d="M-52 -84 L52 -84 L52 76 L34 62 L17 76 L0 62 L-17 76 L-34 62 L-52 76 Z" fill={BR} {...J27} strokeWidth={6} /><path d="M-30 -52 L30 -52 M-30 -24 L30 -24 M-30 4 L14 4" stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.6} /><text y={52} fontFamily={FONTE.titulo} fontSize={46} fill="#c8392b" textAnchor="middle">$</text></g>
  <g transform="translate(8 -330)"><circle r={60} fill="#a9d6ea" {...J27} strokeWidth={7} /><circle r={45} fill={BR} {...J27} strokeWidth={3} /><path d="M0 0 L0 -30 M0 0 L22 12" {...J27} strokeWidth={7} fill="none" /></g>
  <path d="M-200 -40 C-262 -120 -226 -236 -120 -262 C-80 -300 70 -306 120 -266 C232 -244 266 -130 204 -40 C150 10 -140 12 -200 -40 Z" fill="#d18a5e" {...J27} strokeWidth={8} />
  <path d="M-150 -200 q60 40 40 120 M160 -196 q-60 50 -36 130 M-60 -268 q30 40 62 42 q34 -2 58 -44" fill="none" stroke={L} strokeWidth={5} opacity={0.4} strokeLinecap="round" />
  {/* corda amarrada com nó */}
  <path d="M-214 -116 Q0 -66 222 -124 M-8 -286 Q-34 -170 6 -30" fill="none" stroke={L} strokeWidth={18} strokeLinecap="round" />
  <path d="M-214 -116 Q0 -66 222 -124 M-8 -286 Q-34 -170 6 -30" fill="none" stroke="#e2c27a" strokeWidth={9} strokeLinecap="round" />
  <path d="M-10 -288 C-70 -346 -92 -282 -12 -280 C68 -282 46 -346 -6 -288 M-14 -282 l-30 36 M-4 -282 l34 34" fill="none" {...J27} strokeWidth={9} />
  <path d="M-152 -92 L-82 -100 L-76 -36 L-146 -30 Z" fill="#e2c27a" {...J27} strokeWidth={4} strokeDasharray="14 8" />
</g>;

/** PORTA DO SEU LUGAR no céu: batente de pérola, porta azul arredondada entreaberta com luz, vasos. Base em (0,0), ~640×940 */
export const PortaLugar7: React.FC<{ a: number }> = ({ a }) => <g>
  <ellipse cy={-440} rx={520} ry={560} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />
  <path d="M-340 0 L-340 -620 Q-340 -940 0 -940 Q340 -940 340 -620 L340 0 Z" fill={BR} {...J27} strokeWidth={8} />
  <path d="M-290 0 L-290 -618 Q-290 -888 0 -888 Q290 -888 290 -618 L290 0 Z" fill="#6f9fc0" {...J27} strokeWidth={7} />
  {[-190, -95, 95, 190].map((x) => <path key={x} d={`M${x} -20 L${x} ${-780 + Math.abs(x) * 0.5}`} stroke="#5a86a6" strokeWidth={8} strokeLinecap="round" />)}
  <path d="M0 -884 L0 -590" stroke="#5a86a6" strokeWidth={8} />
  <circle cx={208} cy={-250} r={30} fill="#f2c94c" {...J27} strokeWidth={6} />
  {[-290, -190].map((y) => <path key={y} d={`M-290 ${y * 2} L-214 ${y * 2}`} stroke={L} strokeWidth={14} strokeLinecap="round" />)}
  {[-1, 1].map((l) => <g key={l} transform={`translate(${l * 420} 0)`}>
    {[-40, 0, 40].map((x, i) => <g key={x}><path d={`M0 -90 Q${x * 0.5} -150 ${x} ${-190 - (i % 2) * 34 + 6 * s_(a * 2 + i + l)}`} stroke="#6b9a5f" strokeWidth={8} fill="none" />{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={x + 17 * Math.cos(r / 57.3)} cy={-190 - (i % 2) * 34 + 6 * s_(a * 2 + i + l) + 17 * Math.sin(r / 57.3)} r={14} fill={["#e2a0b8", "#f2c94c", BR][i]} stroke={L} strokeWidth={3} />)}<circle cx={x} cy={-190 - (i % 2) * 34 + 6 * s_(a * 2 + i + l)} r={10} fill="#c98f5a" stroke={L} strokeWidth={3} /></g>)}
    <path d="M-66 -100 L66 -100 L48 0 L-48 0 Z" fill="#e2705a" {...J27} strokeWidth={7} />
  </g>)}
</g>;

/** pano de polir, na mão */
export const Pano7: React.FC = () => <path d="M-40 -30 Q-6 -52 34 -34 Q52 -6 34 26 Q14 14 -2 34 Q-24 20 -44 26 Q-56 -6 -40 -30 Z" fill="#8fc0a9" {...J27} strokeWidth={5} />;

/** manga branca + mão ABERTA de frente (oferecida a quem olha), palma em (0,0), ~190 */
export const PalmaAberta7: React.FC = () => <g>
  <path d="M-58 -16 C-78 -44 -100 -38 -92 -12 C-86 14 -66 40 -50 52 C-30 84 40 86 62 52 C80 26 84 -10 82 -44 C80 -68 56 -66 54 -44 L50 -24 L48 -82 C46 -108 20 -108 20 -82 L18 -32 L12 -96 C9 -122 -17 -120 -16 -94 L-15 -30 L-24 -78 C-30 -104 -56 -96 -51 -72 L-40 -6 Z" fill={PL} {...J27} strokeWidth={6} />
  <path d="M-34 8 q26 -14 56 -2 M-22 40 q24 10 50 -4" fill="none" stroke="#c9906a" strokeWidth={5} strokeLinecap="round" />
</g>;

/** TELEFONE grande (740×990, centro na origem) com a conversa com a MÃE. n = letras digitadas; enviado 0..1; digitando e resposta 0..1 */
export const TXT7 = ["ELE TÁ ORANDO", "POR VOCÊ"];
export const Fone7: React.FC<{ a: number; n: number; enviado: number; azul: boolean; digitando: number; resposta: number; aperto: number }> = ({ a, n, enviado, azul, digitando, resposta, aperto }) => {
  const foi = enviado > 0, l1 = TXT7[0].slice(0, n), l2 = TXT7[1].slice(0, Math.max(0, n - TXT7[0].length));
  const cx = 2;
  return <g>
    <rect x={-370} y={-495} width={740} height={990} rx={84} fill="#2f2a3a" {...J27} strokeWidth={9} />
    <rect x={-342} y={-466} width={684} height={932} rx={58} fill="#f1e8d2" stroke={L} strokeWidth={5} />
    {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={-264 + (i % 4) * 170 + (i % 8 > 3 ? 80 : 0)} cy={-280 + Math.floor(i / 4) * 74} r={8} fill="#e2d3ad" />)}
    <path d="M-342 -408 Q-342 -466 -284 -466 L284 -466 Q342 -466 342 -408 L342 -322 L-342 -322 Z" fill="#4f8a6c" stroke={L} strokeWidth={5} />
    <g transform="translate(-242 -392)"><circle r={54} fill="#d8a077" {...J27} /><path d="M-52 -4 C-56 -74 56 -74 52 -4 C30 -40 -30 -40 -52 -4 Z" fill="#d8d2c8" {...J27} /><circle cx={-17} cy={4} r={6} fill={L} /><circle cx={17} cy={4} r={6} fill={L} /><path d="M-18 24 q18 16 36 0" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
    <text x={-160} y={-362} fontFamily={FONTE.titulo} fontSize={88} fill={BR}>MÃE</text>
    {foi && <g transform={`translate(312 ${-190 + 280 * (1 - Math.min(1, enviado))}) scale(${0.55 + 0.45 * enviado})`}>
      <path d="M-570 -110 L0 -110 L26 -128 L12 -90 L12 96 Q12 122 -16 122 L-570 122 Q-596 122 -596 96 L-596 -84 Q-596 -110 -570 -110 Z" fill="#d6f2bd" {...J27} strokeWidth={6} />
      {TXT7.map((t, i) => <text key={t} x={-566} y={-24 + i * 88} fontFamily={FONTE.titulo} fontSize={84} fill={L}>{t}</text>)}
      {[0, 32].map((d) => <path key={d} d={`M${-100 + d} 82 l20 20 l38 -46`} fill="none" stroke={azul ? "#2f9be0" : "#8d8478"} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />)}</g>}
    {digitando > 0 && resposta <= 0 && <g transform={`translate(-296 40) scale(${digitando})`}><rect x={0} y={-12} width={200} height={104} rx={48} fill={BR} {...J27} strokeWidth={6} />{[0, 1, 2].map((i) => <circle key={i} cx={52 + i * 48} cy={40 - 18 * Math.max(0, s_(a * 12 - i))} r={15} fill="#4f8a6c" />)}</g>}
    {resposta > 0 && <g transform={`translate(-296 90) scale(${resposta})`}><path d="M0 -96 L250 -96 Q280 -96 280 -66 L280 66 Q280 96 250 96 L0 96 L-22 116 L-10 76 L-10 -66 Q-10 -96 0 -96 Z" fill={BR} {...J27} strokeWidth={6} /><Coracao7 x={134} y={6} s={1.65 * (1 + 0.09 * Math.max(0, s_(a * 16)))} /></g>}
    <rect x={-318} y={216} width={500} height={168} rx={54} fill={BR} {...J27} strokeWidth={5} />
    {!foi && <g><text x={-286} y={288} fontFamily={FONTE.titulo} fontSize={66} fill={L}>{l1}</text><text x={-286} y={356} fontFamily={FONTE.titulo} fontSize={66} fill={L}>{l2}</text>{Math.floor(a * 3) % 2 === 0 && <path d={`M${-278 + (l2 || l1).length * 29} ${l2 ? 304 : 236} l0 56`} stroke="#4f8a6c" strokeWidth={7} />}</g>}
    <g transform={`translate(${262 + cx} 300) scale(${1 - 0.16 * aperto})`}><circle r={62} fill="#4f8a6c" {...J27} strokeWidth={6} /><path d="M-24 -30 L36 0 L-24 30 L-11 0 Z" fill={BR} {...J27} strokeWidth={4} /></g>
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-300 + i * 68} y={402} width={56} height={44} rx={10} fill={!foi && n > 0 && n < 22 && i === (n * 4) % 9 ? "#f2c94c" : BR} stroke={L} strokeWidth={3} />)}
  </g>;
};
