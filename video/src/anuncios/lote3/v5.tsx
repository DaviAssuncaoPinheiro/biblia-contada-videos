// Anúncio V5 "O toque" — cena 2D (Jesus encosta no homem com lepra) → tela real de Marcos → quadro "Você sabia?" → 66 livros → oferta.
// Roteiro: episodios/anuncio-v5-leproso/roteiro.json. Telas: capturas reais do site em public/anuncios/lote3/telas.
import React from "react";
import { Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import words from "../../../episodios/anuncio-v5-leproso/audio/words.json";
import { Defs2, Fio, manga, type Pt } from "../../estilo/v2/base";
import { Ceu2, Morro2, Nuvem2, Pedra2, Tufos, Vila2 } from "../../estilo/v2/cenario2";
import { ANA2, CRIANCA2, JESUS2, MARTA2, PEDRO2, PELE, Pessoa2, PROFETA2, type ExprP2, type Pessoa2Props } from "../../estilo/v2/pessoa2";
import { C, Celular, Chamada, FPS, Legenda, Moldura, Oferta, Titulo, arte, back, c01, clipe, eo, f1, f3, mix, quadros, suave, tela, tempos, trechos, type PropsAnuncio } from "./comum";

export const TV5 = tempos(words);
export const QUADROS_V5 = quadros(TV5);
const { w, T } = TV5;
const TR = trechos(TV5.palavras);
const q = (s: number) => Math.round(s * FPS);
const L = C.linha;

// cortes (s)
const S2 = w("H1", "que", 2) - 0.02, S3 = T.H2 - 0.08, TOQUE = w("H2", "encostou") + 0.22, APP = T.P1 - 0.06;
const PASSA = w("P1", "passa") - 0.04, P2 = T.P2 - 0.06, LEI = w("P2", "a", 2) - 0.1, MORAR = w("P2", "morar") - 0.05;
const P3 = T.P3 - 0.06, DAVI = w("P3", "Cena") - 0.05, LEV = w("P3", "em") - 0.12, OF = T.O1 - 0.12;

// ------------------------------------------------------------------ personagens
type Lep = { a: number; expr: ExprP2; incl?: number; vira?: number; cura?: number; maos?: [Pt, Pt]; lagrima?: number; piscar?: boolean; emPe?: boolean; id: string };
const TUNICA = "#c9a276", DESCE = 70;
/** homem com lepra: mesma figura do avatar do app (cabelo e barba curtos, túnica parda), de joelhos, roupa rasgada e manchas discretas que somem com `cura` */
const Leproso: React.FC<Lep> = ({ expr, incl = 8, vira = 0, cura = 0, maos = [[-15, -188], [15, -186]], lagrima = 0, piscar, emPe, id }) => {
  const mancha = (x: number, y: number, rx: number, ry: number, r = 0) => <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(${r} ${x} ${y})`} fill="#b9705f" opacity={0.62 * (1 - cura)} />;
  const mao = (l: number) => <g>{mancha(l * -5, -9, 4.6, 3.4, 20)}</g>;
  const corpo = (
    <g>
      <Pessoa2 id={id} tunica={TUNICA} faixa={null} pele={PELE.morena} cabeloTipo="curto" cabelo="#2e1f17" barba="curta" expr={expr} incl={incl} vira={vira} maoE={maos[0]} maoD={maos[1]} lagrima={lagrima} piscar={piscar} objE={mao(-1)} objD={mao(1)} />
      <g transform={`rotate(${incl} 0 -246)`}><g transform={`translate(${vira * 10} 0)`}>{mancha(-38, -309, 6.4, 5, -20)}{mancha(39, -306, 5, 6.4, 10)}{mancha(6, -320, 7.4, 4.4, 8)}</g></g>
      {/* rasgo na gola e remendo */}
      <path d="M22 -238 L36 -236 L33 -214 L27 -221 L22 -206 L19 -224 Z" fill={PELE.morena} stroke={L} strokeWidth={3} strokeLinejoin="round" />
      {emPe && <g transform="rotate(-7 -30 -140)"><rect x={-46} y={-152} width={27} height={25} rx={3} fill="#b0885c" stroke={L} strokeWidth={2.8} /><Fio d="M-42 -156 l0 8 M-34 -156 l0 8 M-26 -156 l0 8 M-42 -131 l0 8 M-34 -131 l0 8 M-26 -131 l0 8" sw={2.2} op={0.8} cor={L} /></g>}
    </g>
  );
  if (emPe) return corpo;
  return (
    <g>
      <ellipse cx={4} cy={2} rx={122} ry={13} fill={L} opacity={0.17} />
      <clipPath id={`${id}cp`}><rect x={-200} y={-460} width={400} height={450} /></clipPath>
      <g clipPath={`url(#${id}cp)`}><g transform={`translate(0 ${DESCE})`}>{corpo}</g></g>
      {/* joelhos dobrados no chão, barra desfiada */}
      <path d="M-50 -80 C-54 -66 -88 -56 -98 -26 C-102 -12 -100 -4 -96 0 L-84 -6 L-72 4 L-58 -4 L-44 5 L-30 -3 L-14 5 L2 -3 L18 5 L32 -4 L46 4 L60 -4 L74 4 L86 -5 L97 0 C101 -8 102 -16 98 -26 C88 -56 54 -66 50 -80 Z" fill={TUNICA} />
      <path d="M-49 -84 C-54 -66 -88 -56 -98 -26 C-102 -12 -100 -4 -96 0 L-84 -6 L-72 4 L-58 -4 L-44 5 L-30 -3 L-14 5 L2 -3 L18 5 L32 -4 L46 4 L60 -4 L74 4 L86 -5 L97 0 C101 -8 102 -16 98 -26 C88 -56 54 -66 49 -84" fill="none" stroke={L} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
      <Fio d="M-78 -18 C-66 -40 -36 -46 -14 -28 M78 -18 C66 -40 38 -46 16 -28 M-30 -72 C-34 -62 -40 -56 -48 -52 M26 -74 C30 -62 38 -56 46 -52 M0 -60 C-2 -48 0 -38 0 -18" sw={2.8} op={0.42} cor={L} />
      <g transform="translate(-28 112) rotate(6 -30 -140)"><rect x={-46} y={-152} width={27} height={25} rx={3} fill="#b0885c" stroke={L} strokeWidth={2.8} /><Fio d="M-42 -156 l0 8 M-34 -156 l0 8 M-26 -156 l0 8 M-42 -131 l0 8 M-34 -131 l0 8 M-26 -131 l0 8" sw={2.2} op={0.8} cor={L} /></g>
      <path d="M50 -34 L68 -30 L62 -23 L68 -13 L55 -18 L47 -25 Z" fill={PELE.morena} stroke={L} strokeWidth={3} strokeLinejoin="round" />
    </g>
  );
};
/** mão aberta de Jesus (4 dedos e polegar), na ponta da manga; gira com o braço */
const MaoAberta: React.FC<{ ang: number; abre: number }> = ({ ang, abre }) => {
  const dedos = [-1.5, -0.5, 0.5, 1.5].map((d) => { const r = ((d * 9 * abre) * Math.PI) / 180, y = d * 6.2, c = 23 - Math.abs(d) * 2; return `M12 ${f1(y)} L${f1(12 + Math.cos(r) * c)} ${f1(y + Math.sin(r) * c)}`; });
  return (
    <g transform={`rotate(${f1(ang)})`} strokeLinecap="round" fill="none">
      <path d="M8 -8 L17 -20" stroke={L} strokeWidth={14} />
      {dedos.map((d, i) => <path key={i} d={d} stroke={L} strokeWidth={13} />)}
      <circle cx={10} r={14} fill={PELE.media} stroke={L} strokeWidth={4} />
      <path d="M8 -8 L17 -20" stroke={PELE.media} strokeWidth={6.6} />
      {dedos.map((d, i) => <path key={i} d={d} stroke={PELE.media} strokeWidth={5.6} />)}
      <circle cx={10} r={11.6} fill={PELE.media} />
    </g>
  );
};
/** Jesus com o braço articulado: `mao` é o alvo da mão e a manga é recalculada a cada quadro */
const Jesus: React.FC<{ id: string; mao: Pt; abre?: number; expr?: ExprP2; incl?: number; vira?: number; piscar?: boolean }> = ({ id, mao, abre = 0, expr = "calmo", incl = 0, vira = 0.5, piscar }) => {
  const ang = manga([46, -222], mao, mao[1] < -232 ? 0.16 : 0.1, 1, 15, 19).ang;
  return <Pessoa2 id={id} {...JESUS2} expr={expr} incl={incl} vira={vira} piscar={piscar} maoE={[-62, -130]} maoD={mao} objD={abre > 0 ? <MaoAberta ang={ang} abre={abre} /> : undefined} />;
};
/** gente do povo indo embora: anda para o lado `vai`, tapando o nariz ou puxando a criança */
const Povo: React.FC<{ a: number; id: string; x: number; y: number; s: number; vai: number; vel: number; f?: number; p: Omit<Pessoa2Props, "id">; nariz?: boolean }> = ({ a, id, x, y, s, vai, vel, f = 0, p, nariz }) => {
  const fase = a * 9 + f, anda = Math.sin(fase);
  const ap: Pt = [vai * 72, -140 + anda * 14], cara: Pt = [vai * -14, -262];
  const esq = vai < 0 ? ap : nariz ? cara : [-64, -134 - anda * 12] as Pt, dir = vai < 0 ? (nariz ? cara : [64, -134 - anda * 12] as Pt) : ap;
  return (
    <g transform={`translate(${f1(x + vai * vel * a)} ${f1(y - Math.abs(anda) * 9 * s)}) rotate(${f1(vai * 4 + anda * 1.6)}) scale(${s})`} filter="url(#t2)">
      <Pessoa2 id={id} {...p} expr="espanto" vira={vai * -0.7} incl={vai * -5} maoE={esq} maoD={dir} />
    </g>
  );
};

// ------------------------------------------------------------------ cenário
const Fundo: React.FC<{ id: string; chao?: number }> = ({ id, chao = 960 }) => (
  <g>
    <g transform="translate(-220 -60) scale(1.15 1.2)"><Ceu2 tipo="aurora" id={id} /></g>
    <Nuvem2 x={170} y={chao - 470} s={1} /><Nuvem2 x={930} y={chao - 560} s={0.8} />
    <Morro2 longe d={`M-300 ${chao - 60} C-60 ${chao - 250} 150 ${chao - 250} 330 ${chao - 120} C520 ${chao - 290} 760 ${chao - 270} 900 ${chao - 130} C1050 ${chao - 220} 1240 ${chao - 200} 1400 ${chao - 90} L1400 ${chao + 200} L-300 ${chao + 200} Z`} cor="#d8c39c" />
    <Vila2 x={820} y={chao - 55} s={0.9} />
    <Morro2 d={`M-300 ${chao} C0 ${chao - 74} 420 ${chao - 40} 640 ${chao - 30} C900 ${chao - 18} 1180 ${chao - 64} 1400 ${chao - 20} L1400 2400 L-300 2400 Z`} cor="#dcc08c" />
    <Morro2 d={`M-300 ${chao + 330} C100 ${chao + 260} 640 ${chao + 330} 1400 ${chao + 270} L1400 2400 L-300 2400 Z`} cor="#cfae78" />
    <Pedra2 x={110} y={chao + 210} s={1} /><Pedra2 x={985} y={chao + 270} s={1.2} />
    <Tufos pts={[[230, chao + 120, 1.3], [860, chao + 150, 1.4], [70, chao + 420, 1.8], [1010, chao + 450, 1.8]]} />
  </g>
);
const raios = (x: number, y: number, r0: number, r1: number, n: number, giro: number) => Array.from({ length: n }, (_, i) => {
  const t = (i / n) * Math.PI * 2 + giro, d = Math.PI / n * 0.52, p = (r: number, o: number) => `${f1(x + Math.cos(t + o) * r)} ${f1(y + Math.sin(t + o) * r)}`;
  return `M${p(r0, -d * 0.35)} L${p(r1, -d)} L${p(r1, d)} L${p(r0, d * 0.35)}Z`;
}).join("");

const HOMENS = { a: { ...PEDRO2, tunica: "#7f9fb4" }, b: PROFETA2, c: { ...PEDRO2, tunica: "#a9b57f", cabeca: "turbante" as const, cabecaCor: "#f3e6c8" } };

/** gancho: três planos (rosto dele com todos indo embora e só Jesus vindo · sozinho no meio · o toque) */
const Gancho: React.FC<{ a: number }> = ({ a }) => {
  const pisca = (t: number) => (a > t && a < t + 0.13);
  let z = 1, cx = 540, cy = 960, dx = 0, dy = 0, cena: React.ReactNode;
  if (a < S2) {
    const k = a / S2; z = mix(1.03, 1.15, k); cx = 548; cy = 890;
    const chora = 0.3 + 0.7 * c01((a - 0.3) / 1.2);
    cena = <>
      <Fundo id="g1" chao={900} />
      <circle cx={262 + 10 * a} cy={640} r={250} fill="#fff3c8" opacity={0.6} filter="url(#nev2)" />
      <Povo a={a} id="p1" x={70} y={962} s={1.12} vai={-1} vel={78} p={MARTA2} nariz />
      <Povo a={a} id="p2" x={1000} y={990} s={1.2} vai={1} vel={84} f={2} p={HOMENS.b} />
      <Povo a={a} id="p3" x={860} y={950} s={1.08} vai={1} vel={96} f={1} p={HOMENS.a} nariz />
      {/* só um vem na direção dele */}
      <g transform={`translate(${f1(250 + 16 * a)} ${f1(1000 + 12 * a - Math.abs(Math.sin(a * 6)) * 7)}) scale(${f3(1.3 + 0.06 * a)}) rotate(${f1(Math.sin(a * 6) * 1.2)})`} filter="url(#t2)"><Jesus id="j1" mao={[70, -134 + Math.sin(a * 6) * 8]} expr="calmo" /></g>
      <g transform={`translate(588 ${f1(1655 + Math.sin(a * 7) * 4)}) rotate(${f1(3 + Math.sin(a * 3.4) * 1.1)}) scale(3.15)`} filter="url(#t2)"><Leproso a={a} id="l1" expr="triste" incl={9 + Math.sin(a * 3.4)} vira={0.25} lagrima={chora} piscar={pisca(1.0)} /></g>
    </>;
  } else if (a < S3) {
    const t = a - S2, k = t / (S3 - S2); z = mix(1.12, 1.0, eo(k)); cx = 540; cy = 860;
    const roda = eo(c01((t - 0.1) / 0.7)), jes = eo(c01((t - 0.95) / 0.8));
    cena = <>
      <Fundo id="g2" chao={800} />
      <ellipse cx={560} cy={1072} rx={330 * roda} ry={74 * roda} fill="#f1ddae" opacity={0.75} /><ellipse cx={560} cy={1072} rx={330 * roda} ry={74 * roda} fill="none" stroke={L} strokeWidth={5} strokeDasharray="20 18" opacity={0.65} />
      <Povo a={t} id="p4" x={230} y={975} s={1.18} vai={-1} vel={215} p={ANA2} nariz />
      <Povo a={t} id="p5" x={120} y={1000} s={0.82} vai={-1} vel={215} f={1.5} p={CRIANCA2} />
      <Povo a={t} id="p6" x={860} y={975} s={1.2} vai={1} vel={150} f={2} p={HOMENS.c} nariz />
      <Povo a={t} id="p7" x={985} y={1010} s={1.24} vai={1} vel={170} f={0.7} p={HOMENS.b} />
      {jes > 0 && <g transform={`translate(${f1(mix(-190, 200, jes))} ${f1(1050 - Math.abs(Math.sin(t * 8)) * 9)}) scale(1.36)`} filter="url(#t2)"><Jesus id="j2" mao={[72, -138 + Math.sin(t * 8) * 9]} /></g>}
      <g transform={`translate(568 ${f1(1078 + Math.sin(a * 6) * 2)}) scale(1.75)`} filter="url(#t2)"><Leproso a={a} id="l2" expr="triste" incl={12 + Math.sin(a * 3)} lagrima={0.8} piscar={t > 0.7 && t < 0.9} vira={jes > 0.4 ? -0.6 : 0} /></g>
    </>;
  } else {
    const t = a - S3, tq = a - TOQUE, k = c01((a - (S3 + 0.05)) / (TOQUE - S3 - 0.05)), luz = eo(c01(tq / 0.3)), cura = suave(c01((tq - 0.15) / 0.55));
    // o braço sobe de lado, abre a mão e desce no ombro
    const e = suave(k), mao: Pt = [mix(66, 133, e), mix(-128, -166, e) - Math.sin(k * Math.PI) * 52 + (tq > 0 ? Math.sin(Math.min(1, tq / 0.25) * Math.PI) * 5 : 0)];
    z = mix(1.0, 1.05, c01(t / (TOQUE - S3))) + 0.13 * eo(c01(tq / 0.22)) + 0.03 * c01(tq / 1.4); cx = 580; cy = 905;
    if (tq > 0 && tq < 0.36) { const m = 15 * (1 - tq / 0.36); dx = Math.sin(tq * 95) * m; dy = Math.cos(tq * 80) * m; }
    const PX = 626, PY = 1040;
    cena = <>
      <Fundo id="g3" chao={900} />
      <Povo a={0.4} id="p8" x={985} y={905} s={0.82} vai={1} vel={0} p={HOMENS.b} /><Povo a={0.2} id="p9" x={1065} y={915} s={0.84} vai={1} vel={0} p={MARTA2} nariz />
      {luz > 0 && <><rect x={-300} y={-300} width={1700} height={2500} fill="#fbe2a0" opacity={0.55 * luz} /><path d={raios(PX, PY - 60, 90, 1700, 18, a * 0.12)} fill="#fff6d8" opacity={0.75 * luz} /></>}
      <g transform={`translate(${f1(752 + (tq > 0 ? 7 * Math.sin(Math.min(1, tq / 0.3) * Math.PI) : 0))} 1452) rotate(${f1(mix(3, -2, luz))}) scale(2.55)`} filter="url(#t2)">
        <Leproso a={a} id="l3" cura={cura} incl={mix(9, -9, eo(c01((tq - 0.1) / 0.5)))} vira={-0.7} expr={tq < 0 ? "triste" : tq < 0.62 ? "espanto" : "sorri"} lagrima={tq < 0 ? 0.6 : 0} />
      </g>
      <g transform={`translate(296 ${f1(1452 + Math.sin(a * 2.4) * 2)}) scale(2.55) rotate(${f1(2.2 * e)})`} filter="url(#t2)"><Jesus id="j3" mao={mao} abre={Math.max(0.05, e)} incl={5 * e} vira={0.75} expr={tq > 0.5 ? "sorri" : "calmo"} /></g>
      {tq > 0 && tq < 0.55 && <g opacity={1 - c01((tq - 0.2) / 0.35)}>
        <circle cx={PX} cy={PY} r={60 + 420 * eo(tq / 0.55)} fill="none" stroke="#fffaf0" strokeWidth={26 * (1 - tq / 0.55) + 2} />
        <path d={raios(PX, PY, 74 + 150 * eo(tq / 0.5), 150 + 230 * eo(tq / 0.5), 11, 0.2)} fill={C.amarelo} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      </g>}
      {tq > 0 && <circle cx={PX} cy={PY} r={170} fill="#fff8dc" opacity={0.5 * (1 - c01(tq / 0.8))} filter="url(#bri2)" />}
      {tq > 0.2 && Array.from({ length: 9 }, (_, i) => { const v = c01((tq - 0.2 - i * 0.05) / 1.1), x = i % 2 ? 930 + ((i * 37) % 90) : 520 + ((i * 41) % 90), y = 1300 - ((i * 61) % 200) - 420 * v; return v > 0 ? <path key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${f3(1.5 * Math.sin(v * Math.PI))})`} d="M0 -14 Q2 -2 14 0 Q2 2 0 14 Q-2 2 -14 0 Q-2 -2 0 -14Z" fill={C.amarelo} stroke={L} strokeWidth={2.4} strokeLinejoin="round" /> : null; })}
    </>;
  }
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
      <Defs2 />
      <g transform={`translate(${f1(540 + dx + (cx - 540) * 0)} ${f1(cy + dy)}) scale(${z.toFixed(4)}) translate(${f1(-cx + (cx - 540))} ${f1(-cy)})`}>{cena}</g>
    </svg>
  );
};

// ------------------------------------------------------------------ telas
const Chao: React.FC<{ cor: string; morro: string; children?: React.ReactNode }> = ({ cor, morro, children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0 }}>
    <Defs2 />
    <rect width={1080} height={1920} fill={cor} />
    <path d="M-20 1390 C220 1310 420 1330 620 1370 C800 1400 960 1340 1100 1320 L1100 1940 L-20 1940 Z" fill={morro} stroke={L} strokeWidth={6} />
    {children}
  </svg>
);
/** dedo que rola a tela (ponta em x,y) */
const Dedo: React.FC<{ x: number; y: number; op?: number; aperta?: number }> = ({ x, y, op = 1, aperta = 0 }) => op <= 0.01 ? null : (
  <svg width={420} height={620} viewBox="0 0 420 620" style={{ position: "absolute", left: x - 70, top: y - 30, opacity: op, overflow: "visible" }}>
    {aperta > 0 && <circle cx={70} cy={40} r={56} fill={C.verm} opacity={0.28 * aperta} />}
    <g stroke={L} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform="rotate(-24 70 40)">
      <path d="M46 330 C20 300 22 250 40 214 L40 56 C40 16 100 16 100 56 L100 176 C116 150 158 154 160 186 C178 166 214 174 214 206 C234 194 262 206 260 238 L258 330 C256 380 238 412 226 440 L226 640 L78 640 L78 420 C70 384 58 352 46 330 Z" fill={PELE.media} />
      <path d="M100 176 L100 236 M160 186 L160 240 M214 206 L214 248" fill="none" strokeWidth={6} />
      <path d="M54 62 C56 44 84 44 86 62" fill="none" strokeWidth={5} opacity={0.6} />
      <path d="M58 452 L246 452 L254 660 L50 660 Z" fill={C.verm} />
    </g>
  </svg>
);
/** círculo vermelho desenhado à mão; k = 0→1 */
const Circulo: React.FC<{ x: number; y: number; rx: number; ry: number; k: number; sw?: number }> = ({ x, y, rx, ry, k, sw = 9 }) => k <= 0 ? null : (
  <path pathLength={1} d={`M${x - rx * 0.6} ${y - ry * 0.86} C${x + rx * 0.3} ${y - ry * 1.25} ${x + rx * 1.08} ${y - ry * 0.7} ${x + rx} ${y + ry * 0.1} C${x + rx * 0.9} ${y + ry * 1.1} ${x - rx * 0.4} ${y + ry * 1.2} ${x - rx * 0.88} ${y + ry * 0.62} C${x - rx * 1.2} ${y + ry * 0.1} ${x - rx * 0.95} ${y - ry * 0.7} ${x - rx * 0.36} ${y - ry * 1.06}`} fill="none" stroke={C.verm} strokeWidth={sw} strokeLinecap="round" strokeDasharray={`${f3(k)} 1`} />
);

// telas reais em 1280 px de largura; a 2ª captura continua a 1ª (encaixe exato em y 2869)
const CEL = { x: 90, y: 292, w: 900, h: 1046, b: 16 }, U = (CEL.w - CEL.b * 2) / 1280, EMENDA = 2869, BARRA = 56;
// trecho a destacar (px da captura, medidos nela): [x, y, largura, quando acende, quando termina]
const GRIFOS: [number, number, number, number, number][] = [
  [780, 1098, 226, w("P2", "morar") - 0.04, w("P2", "sozinho") - 0.04],
  [160, 1226, 584, w("P2", "sozinho") - 0.04, w("P2", "do") + 0.06],
  [160, 1354, 540, w("P2", "acampamento") - 0.04, w("P2", "acampamento") + 0.62],
];
const TelaMarcos: React.FC<{ a: number }> = ({ a }) => {
  const passa = suave(c01((a - PASSA) / 0.62)), volta = suave(c01((a - P2 - 0.05) / 0.62));
  let dy = 150 * suave(c01((a - APP - 0.5) / 0.9));
  dy = mix(dy, 3900, passa); dy = mix(dy, EMENDA + 585, volta);
  const z1 = suave(c01((a - w("P2", "explicação") + 0.1) / 0.5)), z2 = suave(c01((a - LEI) / 0.6));
  const z = 1 + 0.02 * c01((a - APP) / 2) + 0.1 * z1 + 0.34 * z2 + 0.03 * c01((a - MORAR) / 2.6);
  const yTela = (y: number) => CEL.y + CEL.b + BARRA + (y - dy) * U;
  // ponto da captura que fica parado na tela durante a aproximação
  const foco = { x: CEL.x + CEL.b + 618 * U, y: yTela(EMENDA + 1250) }, alvoY = mix(foco.y - 30 * z1, 655, z2), alvoX = mix(foco.x, 540, z2);
  const ent = back(c01((a - APP) / 0.34)), rola = Math.abs(passa - 0.5) < 0.499 || Math.abs(volta - 0.5) < 0.499;
  const desce = c01((a - PASSA) / 0.5), sobe = c01((a - P2 - 0.05) / 0.5);
  const dedoY = a < PASSA - 0.25 ? 1010 - 130 * suave(c01((a - APP - 0.5) / 0.9)) : a < P2 - 0.1 ? mix(mix(880, 1080, c01((a - PASSA + 0.25) / 0.22)), 560, suave(desce)) : mix(620, 960, suave(sobe));
  const dedoOp = c01((a - APP - 0.25) / 0.2) * (1 - c01((a - P2 - 0.72) / 0.2));
  return (
    <>
      <Chao cor={C.ceu} morro="#dcc08c" />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${f1(alvoX)}px, ${f1(alvoY + (1 - ent) * 900)}px) scale(${z.toFixed(4)}) translate(${f1(-foco.x)}px, ${f1(-foco.y)}px)` }}>
        <Celular x={CEL.x} y={CEL.y} w={CEL.w} h={CEL.h} borda={CEL.b}>
          <div style={{ position: "absolute", left: 0, top: BARRA - dy * U, width: CEL.w - CEL.b * 2, filter: rola ? "blur(1.6px)" : undefined }}>
            <Img src={tela("historia-marcos-leproso-320-bloco.png")} style={{ position: "absolute", left: 0, top: 0, width: 1280 * U, display: "block" }} />
            <Img src={tela("sabia-leproso-320.png")} style={{ position: "absolute", left: 0, top: EMENDA * U, width: 1280 * U, display: "block" }} />
            {GRIFOS.map(([x, y, l, de, ate], i) => <div key={i} style={{ position: "absolute", left: x * U, top: (EMENDA + y) * U, width: l * U * c01((a - de) / (ate - de)), height: 94 * U, background: "#f5cf74", borderRadius: 8, mixBlendMode: "multiply" }} />)}
            <svg width={1280 * U} height={2560 * U} viewBox="0 0 1280 2560" style={{ position: "absolute", left: 0, top: EMENDA * U, overflow: "visible" }}>
              <Circulo x={372} y={888} rx={292} ry={66} k={suave(c01((a - w("P2", "explicação")) / 0.45)) * (a < LEI + 0.3 ? 1 : 0)} sw={13} />
              <Circulo x={432} y={1402} rx={300} ry={68} k={suave(c01((a - w("P2", "acampamento") - 0.5) / 0.4))} sw={13} />
            </svg>
          </div>
          <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: BARRA, background: "#fff" }}><div style={{ position: "absolute", left: "50%", top: 16, width: 190, height: 26, marginLeft: -95, borderRadius: 20, background: C.tinta }} /></div>
        </Celular>
      </div>
      <Dedo x={800} y={dedoY} op={dedoOp} aperta={rola ? 1 : 0.6} />
    </>
  );
};

const CLIPES = [clipe("v-biblioteca", P3, 0.15, 1.75), clipe("v-historia-davi", DAVI, 2.6, 1), clipe("v-cartoes-levitico", LEV, 0.5, 1.3)];
const Passeio: React.FC<{ a: number }> = ({ a }) => {
  const i = a < DAVI ? 0 : a < LEV ? 1 : 2, c = CLIPES[i], fim = CLIPES[i + 1]?.de ?? T.O1, t = a - c.de, e = eo(c01(t / 0.3)), rot = [-1.4, 1.6, -1.2][i];
  return (
    <>
      <Chao cor={C.mel} morro="#d9b877" />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "540px 900px", transform: `translate(${f1((1 - e) * (i % 2 ? -430 : 430))}px, ${f1((1 - e) * 60)}px) scale(${f3(1 + 0.045 * c01(t / (fim - c.de)))})` }}>
        <Celular x={110} y={456} w={860} h={1700} rot={rot * (2 - e)}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 828, height: BARRA, background: "#fff" }}><div style={{ position: "absolute", left: "50%", top: 16, width: 190, height: 26, marginLeft: -95, borderRadius: 20, background: C.tinta }} /></div>
          {CLIPES.map((k, j) => j === i && <Sequence key={j} from={q(k.de)} layout="none"><OffthreadVideo src={staticFile(`${k.pasta}/${k.arq}.mp4`)} muted trimBefore={q(k.ini ?? 0)} playbackRate={k.vel ?? 1} style={{ position: "absolute", left: 0, top: BARRA, width: 828, height: (828 * 1688) / 780 }} /></Sequence>)}
        </Celular>
      </div>
    </>
  );
};
const FundoOferta: React.FC<{ a: number }> = ({ a }) => {
  const b = (f: number) => Math.sin(a * 3 + f) * 4, sobe = (1 - back(c01((a - OF - 0.1) / 0.4))) * 420;
  return (
    <Chao cor={C.ceu} morro="#dcc08c">
      <path d={raios(540, 700, 120, 1500, 20, a * 0.05)} fill="#fff" opacity={0.28} />
      <path d="M-20 1390 C220 1310 420 1330 620 1370 C800 1400 960 1340 1100 1320 L1100 1940 L-20 1940 Z" fill="#dcc08c" stroke={L} strokeWidth={6} />
      <g transform={`translate(400 ${f1(1800 + b(0) + sobe)}) scale(1.45)`} filter="url(#t2)"><Jesus id="j4" mao={[114, -196]} abre={0.6} vira={0.5} expr="sorri" /></g>
      <g transform={`translate(680 ${f1(1800 + b(1) + sobe)}) scale(1.4)`} filter="url(#t2)"><Leproso a={a} id="l4" emPe cura={1} expr="sorri" incl={-4} vira={-0.5} maos={[[-60, -132], [104, -250 + 10 * Math.sin(a * 6)]]} /></g>
      <image href={arte("ovelha-feliz.png")} x={810} y={f1(1500 + b(2) + sobe)} width={250} height={320} />
    </Chao>
  );
};

export const AnuncioV5: React.FC<PropsAnuncio> = (p) => (
  <Moldura {...p} slug="v5">
    {(a) => {
      const flash = a >= TOQUE ? 1 - c01((a - TOQUE) / 0.16) : 0;
      return (
        <>
          {a < APP ? <Gancho a={a} /> : a < P3 ? <TelaMarcos a={a} /> : a < OF ? <Passeio a={a} /> : <FundoOferta a={a} />}
          {flash > 0 && <div style={{ position: "absolute", inset: 0, background: "#fff8dc", opacity: 0.6 * flash }} />}
          <Titulo a={a} t={0} ate={S3 + 0.02} y={290} tam={101}>Olha o que <span style={{ color: C.verm }}>Jesus</span> fez</Titulo>
          <Titulo a={a} t={P3 + 0.12} ate={DAVI + 0.02} y={300} tam={86}>De Gênesis a Apocalipse</Titulo>
          <Titulo a={a} t={DAVI + 0.1} ate={LEV + 0.02} y={300} tam={86}>Davi e Golias</Titulo>
          <Titulo a={a} t={LEV + 0.1} ate={OF} y={300} tam={86}>Até Levítico</Titulo>
          <Oferta a={a} t={TV5} />
          <Chamada a={a} t={T.CTA - 0.02} />
          <Legenda a={a} tr={TR} y={a >= LEV - 0.02 && a < T.O1 ? 900 : undefined} esconde={[[-1, w("H1", "com") - 0.06], [T.O1 - 0.1, 99]]} />
        </>
      );
    }}
  </Moldura>
);
