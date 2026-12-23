// Ep. 33 — PARTE 2 (item 1, SEU PENSAMENTO): templo claro, ajoelhado, estátua do sonho, ônibus, trono e miudezas.
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";

const L = M.linha, s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** TEMPLO claro por dentro: parede creme, colunas, janelões de céu, degraus. Chão em y=860 */
export const Templo2: React.FC<{ a: number }> = ({ a }) => <g>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#fbeac0" />
  {[360, 960, 1560].map((x) => <g key={x}><path d={`M${x - 150} 760 L${x - 150} 330 Q${x - 150} 150 ${x} 150 Q${x + 150} 150 ${x + 150} 330 L${x + 150} 760 Z`} fill="#bfe0ec" {...J} strokeWidth={8} /><path d={`M${x - 80 + 14 * s_(a + x)} 330 q20 -34 52 -12 q34 -20 46 14 q-44 22 -98 -2 Z`} fill="#fffdf6" stroke={L} strokeWidth={4} /><path d={`M${x - 150} 560 Q${x} 500 ${x + 150} 570 L${x + 150} 760 L${x - 150} 760 Z`} fill="#b9d59a" {...J} /></g>)}
  <path d="M-200 -200 L2120 -200 L2120 60 L-200 60 Z" fill="#e8c98a" {...J} strokeWidth={6} />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-160 + i * 100} 60 q50 62 100 0 Z`} fill="#c8674c" {...J} />)}
  {[60, 660, 1260, 1860].map((x) => <g key={x} transform={`translate(${x} 0)`}><rect x={-62} y={150} width={124} height={660} fill="#fffaf0" {...J} strokeWidth={6} />{[-30, 0, 30].map((u) => <path key={u} d={`M${u} 190 L${u} 770`} stroke="#d9c194" strokeWidth={8} strokeLinecap="round" />)}<path d="M-100 96 L100 96 L78 160 L-78 160 Z" fill="#f2c94c" {...J} strokeWidth={6} /><path d="M-90 860 L90 860 L74 800 L-74 800 Z" fill="#f2c94c" {...J} strokeWidth={6} /></g>)}
  <rect x={-200} y={860} width={2320} height={440} fill="#e6c999" /><path d="M-200 860 L2120 860" stroke={L} strokeWidth={6} />
  <path d="M520 880 L1400 880 L1640 1300 L280 1300 Z" fill="#c8674c" {...J} strokeWidth={6} /><path d="M566 894 L1354 894 L1570 1286 L350 1286 Z" fill="none" stroke="#f2c94c" strokeWidth={10} />
</g>;

/** corta o personagem na altura das pernas e põe os joelhos dobrados no chão: use com o Ps em (0,0) lá dentro. Pés do conjunto em (0,0) */
export const Ajoelhado: React.FC<{ id: string; x: number; y: number; s: number; cor: string; children: React.ReactNode }> = ({ id, x, y, s, cor, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>
  <ellipse cx={0} cy={4} rx={118} ry={14} fill={L} opacity={0.14} />
  <clipPath id={id}><rect x={-400} y={-700} width={800} height={672} /></clipPath>
  <g clipPath={`url(#${id})`}><g transform="translate(0 34)">{children}</g></g>
  <path d="M-62 -40 C-112 -34 -118 4 -80 4 L80 4 C118 4 112 -34 62 -40 Q0 -54 -62 -40 Z" fill={cor} {...J} />
  <path d="M-72 -26 Q-40 -34 -8 -4 M72 -26 Q40 -34 8 -4" stroke={L} strokeWidth={3} fill="none" opacity={0.45} strokeLinecap="round" />
</g>;

/** a ESTÁTUA do sonho: ouro, prata, bronze, ferro. Centro x=0, y de -190 a 195. `k` 0..4 = partes que já apareceram */
export const Estatua2: React.FC<{ k: number }> = ({ k }) => { const e = (i: number) => Math.max(0, Math.min(1, k - i)); const G = (i: number, cy: number, ch: React.ReactNode) => e(i) > 0 ? <g transform={`translate(0 ${cy}) scale(${0.6 + 0.4 * e(i)}) translate(0 ${-cy})`} opacity={e(i)}>{ch}</g> : null; return <g>
  <path d="M-118 196 L-96 164 L96 164 L118 196 Z" fill="#cdb484" {...J} />
  {G(3, 110, <g>{[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M6 62 L52 62 L46 150 L14 150 Z" fill="#77828c" {...J} /><path d="M12 146 L50 146 L68 168 L10 168 Z" fill="#8d97a0" {...J} /><path d="M20 76 L24 136" stroke="#c3ccd3" strokeWidth={7} strokeLinecap="round" />{[84, 124].map((y) => <circle key={y} cx={38} cy={y} r={4.5} fill="#4e575f" />)}</g>)}</g>)}
  {G(2, 34, <g><path d="M-52 2 L52 2 L62 66 L4 66 L0 50 L-4 66 L-62 66 Z" fill="#c47a45" {...J} /><path d="M-34 14 L-42 52" stroke="#eaae7a" strokeWidth={8} strokeLinecap="round" /><path d="M-54 18 Q0 32 54 18" stroke={L} strokeWidth={4} fill="none" /></g>)}
  {G(1, -48, <g>{[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1)`}><path d="M50 -90 Q94 -84 100 -40 L108 10 L86 16 L74 -34 L54 -52 Z" fill="#cfd8de" {...J} /><circle cx={98} cy={20} r={13} fill="#cfd8de" {...J} /></g>)}<path d="M-64 -94 Q0 -112 64 -94 L52 6 L-52 6 Z" fill="#dfe7ec" {...J} /><path d="M-40 -76 Q-6 -58 -2 -84 M40 -76 Q6 -58 2 -84" stroke={L} strokeWidth={3.5} fill="none" /><path d="M-40 -60 L-34 -18" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>)}
  {G(0, -148, <g><path d="M-18 -112 L18 -112 L20 -96 L-20 -96 Z" fill="#e2ab35" {...J} /><ellipse cy={-142} rx={38} ry={36} fill="#f6c945" {...J} /><path d="M-40 -164 L-46 -196 L-22 -180 L0 -204 L22 -180 L46 -196 L40 -164 Q0 -178 -40 -164 Z" fill="#f2c94c" {...J} /><path d="M-22 -144 q8 -8 16 0 M6 -144 q8 -8 16 0 M-12 -122 q12 8 24 0" stroke={L} strokeWidth={3.6} fill="none" strokeLinecap="round" /><path d="M-28 -154 q4 -12 16 -14" stroke="#fff3bf" strokeWidth={7} fill="none" strokeLinecap="round" /></g>)}
</g>; };

/** ÔNIBUS por dentro (de dia): parede, 3 janelões com a rua passando, barra amarela. `fora` = o que aparece na janela da direita */
export const Onibus2: React.FC<{ a: number; fora?: React.ReactNode }> = ({ a, fora }) => <g>
  <rect x={-200} y={-200} width={2320} height={1500} fill="#8fc0b4" />
  {[0, 1, 2].map((i) => { const x = 90 + i * 610; return <g key={i}><clipPath id={`p2bus${i}`}><rect x={x} y={130} width={540} height={560} rx={70} /></clipPath><g clipPath={`url(#p2bus${i})`}><rect x={x} y={130} width={540} height={560} fill="#bfe0ec" />{Array.from({ length: 9 }, (_, n) => { const px = ((n * 330 - a * 520) % 2970 + 2970) % 2970 - 300, h = 190 + ((n * 67) % 150); return <g key={n} transform={`translate(${px} 690)`}><rect x={0} y={-h} width={210} height={h} fill={["#f6d27a", "#eaa48c", "#fbeed4", "#b9d59a"][n % 4]} {...J} />{[40, 130].map((u) => <rect key={u} x={u} y={-h + 40} width={44} height={54} fill="#7fa3c4" {...J} />)}<circle cx={270} cy={-92} r={56} fill="#8fb36b" {...J} /><path d="M270 -40 L270 0" stroke={L} strokeWidth={16} /></g>; })}{i === 2 && fora}</g><rect x={x} y={130} width={540} height={560} rx={70} fill="none" stroke="#fffaf0" strokeWidth={28} /><rect x={x - 14} y={116} width={568} height={588} rx={82} fill="none" {...J} strokeWidth={7} /><path d={`M${x + 50} 250 L${x + 150} 160`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} /></g>; })}
  <path d="M-200 60 L2120 60" stroke={L} strokeWidth={34} /><path d="M-200 60 L2120 60" stroke="#f2c94c" strokeWidth={22} />
  {[330, 940, 1560].map((x, i) => <g key={x} transform={`rotate(${3 * s_(a * 3 + i)} ${x} 60)`}><path d={`M${x} 66 L${x} 106`} stroke={L} strokeWidth={14} /><circle cx={x} cy={132} r={28} fill="none" stroke={L} strokeWidth={20} /><circle cx={x} cy={132} r={28} fill="none" stroke="#fffaf0" strokeWidth={9} /></g>)}
  <rect x={-200} y={900} width={2320} height={400} fill="#a9886a" /><path d="M-200 900 L2120 900" stroke={L} strokeWidth={6} />
</g>;
/** encosto de banco de ônibus, base em (0,0), 420×480 */
export const Banco2: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-200 60 L-200 -390 Q-200 -470 -120 -470 L120 -470 Q200 -470 200 -390 L200 60 Z" fill="#c8674c" {...J} strokeWidth={7} /><path d="M-150 -420 L150 -420 M-150 -360 L150 -360" stroke="#e38a6d" strokeWidth={14} strokeLinecap="round" /><path d="M-160 -470 Q0 -520 160 -470" fill="none" stroke={L} strokeWidth={22} /><path d="M-160 -470 Q0 -520 160 -470" fill="none" stroke="#f2c94c" strokeWidth={12} /></g>;

/** COPO de vidro deitado: boca em x=0 (encosta na testa), fundo em x=len (encosta no ouvido) */
export const Copo2: React.FC<{ len?: number }> = ({ len = 180 }) => <g><path d={`M0 -66 L${len} -44 Q${len + 24} 0 ${len} 44 L0 66 Z`} fill="#d9f0f8" opacity={0.85} {...J} strokeWidth={8} /><ellipse cx={0} cy={0} rx={18} ry={66} fill="#eefaff" {...J} strokeWidth={8} /><path d={`M30 -42 L${len - 24} -28`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>;

/** TRONO do rei: parte de trás (encosto) e de frente (assento e braços). Base em (0,0) */
export const TronoRei2: React.FC<{ parte: "fundo" | "frente" }> = ({ parte }) => parte === "fundo" ? <g><path d="M-250 0 L-250 -700 Q-250 -900 0 -920 Q250 -900 250 -700 L250 0 Z" fill="#f2c94c" {...J} strokeWidth={8} /><path d="M-190 -60 L-190 -690 Q-190 -840 0 -856 Q190 -840 190 -690 L190 -60 Z" fill="#b8432e" {...J} strokeWidth={6} />{[-250, 250].map((x) => <circle key={x} cx={x} cy={-712} r={44} fill="#f6c945" {...J} strokeWidth={7} />)}<circle cy={-934} r={36} fill="#7fc4d0" {...J} strokeWidth={7} /></g> : <g>{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 252} 0)`}><rect x={-58} y={-330} width={116} height={340} rx={16} fill="#e0a93a" {...J} strokeWidth={7} /><circle cy={-340} r={62} fill="#f6c945" {...J} strokeWidth={7} /><path d="M-22 -346 q10 -10 18 0 M6 -346 q10 -10 18 0 M-12 -318 q12 10 24 0" stroke={L} strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}<path d="M-204 -130 L204 -130 L204 0 L-204 0 Z" fill="#f2c94c" {...J} strokeWidth={7} /><path d="M-204 -130 L204 -130 L204 -96 L-204 -96 Z" fill="#b8432e" {...J} /></g>;

/** gotas de suor ao lado de uma cabeça */
export const Suor2: React.FC<{ a: number; x: number; y: number; s?: number; f?: number }> = ({ a, x, y, s = 1, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1].map((i) => { const p = (a * 0.9 + i * 0.5 + f) % 1; return <path key={i} transform={`translate(${i * 34} ${p * 70})`} opacity={1 - p * 0.6} d="M0 -26 C14 -6 22 6 14 18 C4 30 -16 24 -15 8 C-14 -4 -4 -14 0 -26 Z" fill="#a9d6ea" {...J} />; })}</g>;

/** plaquinha num cabo (a ovelha segura): base do cabo em (0,0) */
export const Plaquinha2: React.FC<{ txt: string; w?: number; tam?: number }> = ({ txt, w = 300, tam = 110 }) => <g><path d="M0 30 L0 -90" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M0 30 L0 -90" stroke="#a86b3c" strokeWidth={12} strokeLinecap="round" /><rect x={-w / 2} y={-90 - tam * 1.25} width={w} height={tam * 1.25} rx={14} fill="#fffaf0" {...J} strokeWidth={8} /><text y={-90 - tam * 0.28} fontFamily={FONTE.titulo} fontSize={tam} fill="#c8392b" textAnchor="middle">{txt}</text></g>;

/** GRILO no chão, ~90 de largura, com as notas "cri" */
export const Grilo2: React.FC<{ a: number }> = ({ a }) => { const q = abs(s_(a * 9)); return <g transform={`translate(0 ${-26 * q})`}><path d="M-10 0 L-34 -34 L-48 6 M18 0 L40 -30 L54 6" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx={0} cy={-10} rx={42} ry={22} fill="#8fb36b" {...J} /><circle cx={38} cy={-26} r={22} fill="#a9c77f" {...J} /><circle cx={44} cy={-30} r={6} fill={L} /><path d="M40 -46 Q48 -86 78 -84 M32 -46 Q28 -90 6 -96" stroke={L} strokeWidth={4.5} fill="none" strokeLinecap="round" />
  {[0, 1].map((i) => <path key={i} d="M0 0 a12 9 0 1 1 -0.1 0 M11 4 L11 -38 q16 2 18 18" transform={`translate(${60 + i * 50} ${-90 - 30 * i - 12 * s_(a * 6 + i)})`} fill={L} stroke={L} strokeWidth={5} />)}</g>; };
