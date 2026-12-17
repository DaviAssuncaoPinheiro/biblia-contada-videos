// Ep. 19 — PARTE 3, peças da PAUSA "EU QUERO" (só a TELA DO SISTEMA: prints reais do app em public/ep17/app/*.png).
// REGRA DO DONO: nada de simular comentário (sem balão digitando, teclado, contador, avião de link). Só o app + um letreiro de papel.
//   CelularV2    — celular grande com moldura no traço v2 (capinha coral, linha marrom), tela nítida
//   TelaPrint    — print real com zoom/rolagem em torno de um ponto e círculos vermelhos à mão
//   TelaApp      — a sequência de prints, trocando nas palavras da fala (passa como dedo deslizando)
//   PlacaEuQuero — letreiro de papel "COMENTA / EU QUERO" (texto de tela, preso com fita)
//   cenaApp      — cenário da pausa (biblioteca desfocada, luz quente, raios, poeira de luz)
//   MenosUm      — reserva do último quadro da parte 2 (o "menos um"), usada só se a parte 2 ainda estiver vazia
import React from "react";
import { Easing, staticFile } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { Raios } from "../../estilo/pecas";
import { amassa, balanco } from "../../estilo/dinamica";
import { T2 } from "../../estilo/v2/base";
import { Brilhos, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { F, k01, S_ } from "./comum";
import { CarimboMao, PapelPecado, VERDE } from "./elenco";
import { fimPalavra, palavra, T } from "./tempos";

type Pt = [number, number];
const sai = Easing.out(Easing.cubic);

/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
export const w3 = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
export const fw3 = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

/** palavras da pausa (P1 "Pausa rápida." · P2 "Eu fiz a Bíblia inteira contada como história, com explicação e quiz." · P3 "Comenta EU QUERO, que eu te mando. Agora volta.") */
export const MP = {
  pausa: T.P1, rapida: w3("P1", "rápida"),
  p2: T.P2, fiz: w3("P2", "fiz"), biblia: w3("P2", "Bíblia"), inteira: w3("P2", "inteira"), contada: w3("P2", "contada"), historia: w3("P2", "história"),
  explicacao: w3("P2", "explicação"), quiz: w3("P2", "quiz"), fimQuiz: fw3("P2", "quiz"),
  comenta: T.P3, eu: w3("P3", "EU"), quero: w3("P3", "QUERO"), fimQuero: fw3("P3", "QUERO"), que: w3("P3", "que"), mando: w3("P3", "mando"), fimMando: fw3("P3", "mando"),
  agora: w3("P3", "Agora"), volta: w3("P3", "volta"), fimVolta: fw3("P3", "volta"),
};

// =========================================================================================== celular (moldura v2)
/** área da tela (coordenadas de conteúdo 0..SW × 0..SH) */
export const SW = 368, SH = 788;
const CW = 404, CH = 826; // corpo
export const CAPA = "#e07a58", CAPA2 = "#b9573c";

/** Celular grande no traço v2: origem = centro; `children` nas coordenadas da tela (0..368 × 0..788). luz 0..1 = brilho da tela. */
export const CelularV2: React.FC<{ id: string; children?: React.ReactNode; luz?: number; cor?: string; cor2?: string }> = ({ id, children, luz = 1, cor = CAPA, cor2 = CAPA2 }) => {
  const x0 = -CW / 2, y0 = -CH / 2;
  const sx0 = -SW / 2, sy0 = -SH / 2;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {/* sombra projetada (aguada) */}
      <rect x={x0 + 22} y={y0 + 30} width={CW} height={CH} rx={66} fill={T2} opacity={0.2} filter="url(#sb2)" />
      <g filter="url(#t2)">
        {/* botões laterais (atrás do corpo) */}
        <rect x={x0 - 11} y={y0 + 150} width={18} height={62} rx={7} fill={cor2} stroke={T2} strokeWidth={4} />
        <rect x={x0 - 11} y={y0 + 228} width={18} height={62} rx={7} fill={cor2} stroke={T2} strokeWidth={4} />
        <rect x={CW / 2 - 7} y={y0 + 196} width={18} height={104} rx={7} fill={cor2} stroke={T2} strokeWidth={4} />
        {/* capinha */}
        <rect x={x0} y={y0} width={CW} height={CH} rx={66} fill={cor} stroke={T2} strokeWidth={6} />
        {/* sombra interna do lado direito/baixo e luz do lado esquerdo */}
        <path d={`M${CW / 2 - 14} ${y0 + 70} C${CW / 2 - 6} ${y0 + 300} ${CW / 2 - 6} ${CH / 2 - 160} ${CW / 2 - 30} ${CH / 2 - 14} L${CW / 2 - 70} ${CH / 2 - 8} C${CW / 2 - 24} ${CH / 2 - 120} ${CW / 2 - 20} ${y0 + 300} ${CW / 2 - 30} ${y0 + 70} Z`} fill={cor2} opacity={0.55} />
        <path d={`M${x0 + 12} ${y0 + 110} C${x0 + 8} ${y0 + 260} ${x0 + 8} ${CH / 2 - 260} ${x0 + 14} ${CH / 2 - 120}`} stroke="#fff3e6" strokeWidth={7} fill="none" opacity={0.55} />
        {/* moldura preta da tela */}
        <rect x={sx0 - 8} y={sy0 - 8} width={SW + 16} height={SH + 16} rx={50} fill="#1d1a22" stroke={T2} strokeWidth={3} />
      </g>
      <clipPath id={`${id}t`}><rect x={sx0} y={sy0} width={SW} height={SH} rx={44} /></clipPath>
      <g clipPath={`url(#${id}t)`}>
        <g transform={`translate(${sx0} ${sy0})`}>
          <rect x={0} y={0} width={SW} height={SH} fill="#15121a" />
          <g opacity={luz}>{children}</g>
        </g>
        {/* reflexo do vidro */}
        <path d={`M${sx0} ${sy0 + 150} L${sx0 + 190} ${sy0} L${sx0 + 262} ${sy0} L${sx0} ${sy0 + 246} Z`} fill="#ffffff" opacity={0.08} />
        <path d={`M${sx0} ${sy0 + 290} L${sx0 + 330} ${sy0} L${sx0 + 352} ${sy0} L${sx0} ${sy0 + 312} Z`} fill="#ffffff" opacity={0.05} />
      </g>
      {/* ilha da câmera */}
      <rect x={-58} y={sy0 + 12} width={116} height={30} rx={15} fill="#0f0d12" />
      <circle cx={36} cy={sy0 + 27} r={6} fill="#2f2a48" />
      <circle cx={34} cy={sy0 + 25} r={2} fill="#8f88c8" />
    </g>
  );
};

// =========================================================================================== telas do app (prints reais)
const PW = (SH - 40) * (1170 / 2532); // largura do print na tela (encaixa a altura sob a barra de status)
const PX0 = (SW - PW) / 2;
const U = PW / 390; // print em unidades 390×844 → tela
/** ponto do print (390×844) → coordenada da tela */
export const pr = (x: number, y: number): Pt => [PX0 + x * U, 40 + y * U];

type Marca = { c: Pt; r: Pt; k: number };
/** círculo vermelho à mão (com marca-texto amarela por baixo) em torno de um ponto do print */
const Circulo: React.FC<Marca> = ({ c, r, k }) => {
  if (k <= 0) return null;
  const [mx, my] = pr(c[0], c[1]);
  const rx = r[0] * U, ry = r[1] * U;
  const comp = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.2;
  return (
    <g>
      <rect x={mx - rx * 0.96} y={my - ry * 0.9} width={rx * 1.92} height={ry * 1.8} rx={ry * 0.9} fill="#f6d55c" opacity={0.42 * Math.min(1, k * 2)} />
      <path d={`M${mx + rx * 0.9} ${my - ry * 0.95} C${mx + rx * 1.28} ${my + ry * 0.2} ${mx + rx * 0.62} ${my + ry * 1.4} ${mx} ${my + ry * 1.3} C${mx - rx * 0.92} ${my + ry * 1.24} ${mx - rx * 1.32} ${my + ry * 0.2} ${mx - rx * 1.02} ${my - ry * 0.72} C${mx - rx * 0.62} ${my - ry * 1.55} ${mx + rx * 0.62} ${my - ry * 1.6} ${mx + rx * 1.14} ${my - ry * 0.36}`}
        fill="none" stroke={COR.verm} strokeWidth={4.5} strokeLinecap="round" strokeDasharray={comp} strokeDashoffset={comp * (1 - Math.min(1, k))} />
    </g>
  );
};

/** print REAL do app com barra de status. z = zoom (1 = inteiro) em torno do ponto f do print (390×844); marcas = círculos */
export const TelaPrint: React.FC<{ n: string; z?: number; f?: Pt; marcas?: Marca[] }> = ({ n, z = 1, f = [195, 422], marcas = [] }) => {
  const [fx, fy] = pr(f[0], f[1]);
  return (
    <g>
      <rect x={0} y={0} width={SW} height={SH} fill="#ffffff" />
      <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>
        <image href={staticFile(`ep17/app/${n}.png`)} x={PX0} y={40} width={PW} height={SH - 40} preserveAspectRatio="xMidYMin meet" />
        {marcas.map((m, i) => <Circulo key={i} {...m} />)}
      </g>
      <rect x={0} y={0} width={SW} height={40} fill="#ffffff" />
      <text x={34} y={28} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={16} fill="#111">9:41</text>
      <g transform={`translate(${SW - 66} 16)`} fill="none" stroke="#111" strokeWidth={1.8}>
        <rect x={0} y={0} width={26} height={12} rx={3} /><rect x={3} y={3} width={17} height={6} fill="#111" stroke="none" /><path d="M28 4 l0 5" />
      </g>
    </g>
  );
};

/** zoom que cresce devagar entre t0 e t1 (1 → z1) */
const zr = (a: number, t0: number, t1: number, z1: number) => 1 + (z1 - 1) * Easing.out(Easing.quad)(k01(a, t0, t1));
/** ponto que desliza (rolagem) entre t0 e t1 */
const fr = (a: number, t0: number, t1: number, p0: Pt, p1: Pt): Pt => {
  const k = Easing.inOut(Easing.quad)(k01(a, t0, t1));
  return [p0[0] + (p1[0] - p0[0]) * k, p0[1] + (p1[1] - p0[1]) * k];
};

/** os dois círculos da tela "Como você está hoje?" (Com medo · Com culpa) */
export const T_MEDO = MP.quiz + 0.06, T_CULPA = MP.quiz + 0.3;
/** "Ir para o Aprofunde" circulado */
export const T_APROF = MP.explicacao + 0.1;

type Tela = { t: number; el: (a: number) => React.ReactNode };
// home ("fiz") → biblioteca ("Bíblia", rola) → criação ("contada") → conversa de José ("história", rola)
// → travessia do mar com "Ir para o Aprofunde" circulado ("explicação") → "Como você está hoje?" com "Com medo"/"Com culpa" ("quiz")
// → na pausa "comenta": volta pro início; em "mando" passam os capítulos (Mateus, Apocalipse)
const TELAS: Tela[] = [
  { t: MP.fiz - 0.04, el: (a) => <TelaPrint n="home" z={zr(a, MP.fiz, MP.biblia + 0.2, 1.14)} f={[195, 400]} /> },
  { t: MP.biblia - 0.04, el: (a) => <TelaPrint n="biblioteca" z={1.22} f={fr(a, MP.biblia, MP.contada, [195, 140], [195, 700])} /> },
  { t: MP.contada - 0.04, el: (a) => <TelaPrint n="criacao" z={zr(a, MP.contada, MP.historia + 0.2, 1.2)} f={[200, 420]} /> },
  { t: MP.historia - 0.06, el: (a) => <TelaPrint n="conversa_jose" z={1.2} f={fr(a, MP.historia, MP.explicacao, [195, 160], [195, 640])} /> },
  {
    t: MP.explicacao - 0.06,
    el: (a) => <TelaPrint n="exodo_mar" z={zr(a, MP.explicacao - 0.05, MP.explicacao + 0.4, 1.4)} f={[205, 292]}
      marcas={[{ c: [254, 292], r: [100, 22], k: k01(a, T_APROF, T_APROF + 0.32) }]} />,
  },
  {
    t: MP.quiz - 0.08,
    el: (a) => <TelaPrint n="sentir" z={zr(a, MP.quiz - 0.05, MP.quiz + 0.4, 1.3)} f={[196, 408]}
      marcas={[{ c: [231, 352], r: [80, 25], k: k01(a, T_MEDO, T_MEDO + 0.26) }, { c: [250, 465], r: [74, 25], k: k01(a, T_CULPA, T_CULPA + 0.26) }]} />,
  },
  { t: MP.eu - 0.06, el: (a) => <TelaPrint n="home" z={zr(a, MP.eu, MP.mando, 1.1)} f={[195, 330]} /> },
  { t: MP.mando - 0.05, el: (a) => <TelaPrint n="mateus_sermao" z={zr(a, MP.mando, MP.mando + 0.4, 1.12)} f={[195, 380]} /> },
  { t: MP.mando + 0.32, el: (a) => <TelaPrint n="apoc_nova" z={zr(a, MP.mando + 0.32, MP.agora + 0.4, 1.16)} f={[195, 380]} /> },
];

/** tela apagada antes do "fiz" (vidro escuro com reflexo) */
const TelaApagada: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={0} y={0} width={SW} height={SH} fill="#1a1720" />
    <circle cx={SW / 2} cy={SH * 0.42} r={120} fill="#3a3346" opacity={0.25 + 0.1 * Math.sin(a * 6)} />
  </g>
);

/** a tela do app no instante a (troca deslizando, como passar o dedo; a 1ª acende com clarão) */
export const TelaApp: React.FC<{ a: number }> = ({ a }) => {
  let i = -1;
  TELAS.forEach((x, j) => { if (a >= x.t) i = j; });
  if (i < 0) return <TelaApagada a={a} />;
  const dur = 0.2;
  const p = ir(a, TELAS[i].t, TELAS[i].t + dur, 0, 1, sai);
  const cur = TELAS[i].el(a);
  if (p >= 1) return <>{cur}</>;
  if (i === 0) return <g>{cur}<rect x={0} y={0} width={SW} height={SH} fill="#ffffff" opacity={1 - p} /></g>;
  return (
    <g>
      <g transform={`translate(${-SW * p} 0)`}>{TELAS[i - 1].el(a)}</g>
      <g transform={`translate(${SW * (1 - p)} 0)`}>{cur}</g>
    </g>
  );
};
/** instantes de troca de tela (para efeito sonoro de deslize) */
export const TROCAS = TELAS.map((x) => x.t);

// =========================================================================================== letreiro de papel
/**
 * Letreiro "COMENTA / EU QUERO" (papel creme preso com fita). Origem = centro, ~780×430.
 * kEu 0..1 = "EU QUERO" carimbado (entra grande e assenta); risco 0..1 = sublinhado vermelho à mão.
 */
export const PlacaEuQuero: React.FC<{ kEu: number; risco?: number }> = ({ kEu, risco = 0 }) => {
  const w = 780, h = 430;
  const sEu = 1 + 1.1 * (1 - Math.min(1, kEu));
  const ul = 560;
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      <g filter="url(#t2)">
        <path d={`M${-w / 2 + 10} ${-h / 2 + 22} L${w / 2 - 4} ${-h / 2} L${w / 2 + 8} ${h / 2 - 10} L${-w / 2} ${h / 2 + 8} Z`} fill={T2} opacity={0.18} transform="translate(16 22)" />
        <path d={`M${-w / 2 + 10} ${-h / 2 + 22} L${w / 2 - 4} ${-h / 2} L${w / 2 + 8} ${h / 2 - 10} L${-w / 2} ${h / 2 + 8} Z`} fill={COR.papelClaro} stroke={T2} strokeWidth={6} />
        {/* fibras/linhas leves do papel */}
        <path d={`M${-w / 2 + 40} ${-h / 2 + 130} L${w / 2 - 40} ${-h / 2 + 118} M${-w / 2 + 50} ${h / 2 - 60} L${w / 2 - 60} ${h / 2 - 72}`} stroke="#d8c7a4" strokeWidth={3} opacity={0.6} />
        {/* fitas adesivas nos cantos */}
        <g transform={`translate(${-w / 2 + 30} ${-h / 2 + 22}) rotate(-38)`}><rect x={-62} y={-22} width={124} height={44} fill="#efe2b8" opacity={0.86} stroke={T2} strokeWidth={3} /></g>
        <g transform={`translate(${w / 2 - 22} ${-h / 2 + 4}) rotate(34)`}><rect x={-62} y={-22} width={124} height={44} fill="#efe2b8" opacity={0.86} stroke={T2} strokeWidth={3} /></g>
      </g>
      <text x={-6} y={-h / 2 + 128} fontFamily={FONTE.titulo} fontSize={96} fill={COR.tinta} textAnchor="middle" letterSpacing={6} transform="rotate(-1.5)">COMENTA</text>
      {kEu > 0 && (
        <g transform={`translate(0 ${h / 2 - 140}) rotate(-3) scale(${sEu})`} opacity={Math.min(1, kEu * 3)}>
          <text x={0} y={60} fontFamily={FONTE.titulo} fontSize={176} fill={COR.verm} textAnchor="middle" letterSpacing={4} stroke={T2} strokeWidth={3} paintOrder="stroke">EU QUERO</text>
        </g>
      )}
      {risco > 0 && (
        <path d={`M${-ul / 2 - 20} ${h / 2 - 38} Q0 ${h / 2 - 60} ${ul / 2 + 30} ${h / 2 - 52}`} stroke={COR.verm} strokeWidth={10} fill="none" strokeDasharray={ul + 120} strokeDashoffset={(ul + 120) * (1 - risco)} />
      )}
    </g>
  );
};

// =========================================================================================== cenário da pausa
export const CEL: Pt = [700, 500];
/** poeirinha de luz que sobe devagar (pontos dourados) */
const Poeirinha: React.FC<{ a: number; cx: number; cy: number; n?: number }> = ({ a, cx, cy, n = 16 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const fase = (a * 0.18 + i * 0.137) % 1;
      const x = cx + Math.sin(i * 2.3 + a * 0.7) * 380 + ((i * 97) % 200) - 100;
      const y = cy + 420 - fase * 900;
      const op = Math.sin(fase * Math.PI) * 0.75;
      return <circle key={i} cx={x} cy={y} r={3 + (i % 4) * 1.6} fill="#fff3c4" opacity={op} />;
    })}
  </g>
);
/** cenário da pausa: biblioteca desfocada, luz quente, raios girando atrás do celular, celular grande; `ov` = a ovelha (atrás de `extra`) */
export const cenaApp = (a: number, ov: React.ReactNode, extra?: React.ReactNode, o: { cel?: Pt; s?: number; rot?: number } = {}) => {
  const cel = o.cel ?? CEL, s = o.s ?? 1;
  const ke = mola(a, T.P2 - 0.12, { damping: 15, stiffness: 130 });
  const ligado = a >= MP.fiz - 0.04;
  const trocas = TROCAS.filter((t) => t > MP.fiz);
  const rot = (o.rot ?? -3) + 1.3 * Math.sin(a * 1.2) + (ligado ? balanco(a, [MP.fiz], 3, 2.4) : 0) + balanco(a, trocas, 0.9, 3, 6);
  const [sx, sy] = amassa(a, [MP.fiz - 0.02, MP.mando], 0.08, 0.3);
  const pulso = 1 + 0.05 * Math.exp(-6 * Math.max(0, a - MP.mando)) * (a > MP.mando ? 1 : 0);
  return (
    <>
      <F n="ep14/biblioteca" style={{ filter: "brightness(0.92) saturate(0.85) blur(4px)" }} />
      <S_>
        <rect x={-60} y={-60} width={2040} height={1200} fill="#5a3a2a" opacity={0.1} />
        <Brilho cx={cel[0]} cy={cel[1]} rx={470} ry={600} cor="#fff1c4" op={ligado ? 0.8 : 0.35} />
        {ligado && <g opacity={k01(a, MP.fiz, MP.fiz + 0.5) * 0.9} transform={`rotate(${a * 5} ${cel[0]} ${cel[1]})`}><Raios cx={cel[0]} cy={cel[1]} de={0} ate={360} n={48} r0={400} r1={1100} op={0.28} achata={1} seed={5} cor="#c99a4a" /></g>}
        <Poeirinha a={a} cx={cel[0] + 200} cy={cel[1]} />
      </S_>
      <S_ tinta={false}>
        <g transform={`translate(${cel[0]} ${cel[1] + (1 - Math.min(1, ke)) * 900}) rotate(${rot}) scale(${s * sx * pulso} ${s * sy * pulso})`}>
          <CelularV2 id="cel19"><TelaApp a={a} /></CelularV2>
        </g>
        {ligado && a < MP.fiz + 0.7 && <Brilhos a={a} pts={[[cel[0] - 250, cel[1] - 380, 22], [cel[0] + 240, cel[1] - 300, 18], [cel[0] + 260, cel[1] + 330, 16], [cel[0] - 260, cel[1] + 280, 14]]} />}
      </S_>
      <S_ tinta={false}>
        <g filter="url(#t2)">{ov}</g>
        {extra}
      </S_>
    </>
  );
};

// =========================================================================================== reserva do "menos um"
/**
 * Último quadro da parte 2 desenhado aqui (só se PLANOS2 ainda estiver vazio): papéis PERDOADO espalhados,
 * o papel escuro "CONTRA O ESPÍRITO SANTO" no meio e o carimbo pairando em cima.
 */
export const MenosUm: React.FC<{ a: number }> = ({ a }) => (
  <>
    <F n="ep14/campo" />
    <S_ tinta={false}>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a2430" opacity={0.25} />
      <g filter="url(#t2)">
        {([[300, 720, -12, "MENTIRA"], [560, 820, 8, "INVEJA"], [1380, 800, -6, "ÓDIO"], [1640, 700, 10, "ORGULHO"], [420, 430, 6, "BLASFÊMIA"], [1530, 420, -9, "ROUBO"]] as [number, number, number, string][]).map(([x, y, r, t], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.62)`} opacity={0.75}><PapelPecado texto={t} marca="PERDOADO" corMarca={VERDE} k={1} /></g>
        ))}
        <g transform={`translate(960 640) rotate(-2)`}><PapelPecado texto={"CONTRA O\nESPÍRITO\nSANTO"} escuro w={380} h={440} /></g>
        <g transform={`translate(${960 + Math.sin(a * 40) * 3} ${330 + Math.sin(a * 3) * 8})`}><CarimboMao /></g>
      </g>
    </S_>
  </>
);
