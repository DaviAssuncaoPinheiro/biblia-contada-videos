// Planos do ep. 22 — PARTE 6 (T.O1 − 0,12 → fim): objeção "Deus quer o teu dinheiro? Não." (comentário do Instagram + carimbo NÃO),
// a viúva e as duas moedinhas (Mc 12:41-44, J2 com a voz de Jesus e a balança), a calculadora que conta o coração,
// a oferta que Deus nunca recusa (Sl 51:17: o coração kintsugi ACEITO, primeiro dourado vivo do vídeo), o envelope perfeito que se desfaz,
// a cruz ao amanhecer (Ef 5:2), o envio do vídeo na porta da igreja e o LOOP para o quadro 0.
// Todos os instantes vêm das palavras da narração (w/wf); nada de segundo solto.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import { JESUS2, Pao2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, mola, pisca, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { OT } from "../18-nunca-te-conheci/elenco1";
import { Aviao } from "../08-o-que-deus-nao-pode/elenco";
import { DURACAO, H, INICIO_PARTE, Ov, Plano, Ps, boca, pulso, push, T, w, wf } from "./comum";
import { CAM_Q0, CenaQuadro0, TituloQuadro0 } from "./quadro0";
import { Altar22, Igreja22, Salva22 } from "./elenco1";
import { Bengala5, CalendarioSemana, FolhaCal, ORFAO5, Remendo, RuaCinza, Tigela, VIUVA5 } from "./elenco5";
import { Coracoes } from "../17-como-vencer-a-tentacao/extra2";
import {
  Balanca6, Cachecol6, Calculadora6, Celular6, ColinaCruz, CofreTrombeta, ComentarioIG, CoracaoKintsugi, CoracaoPixel, EnvelopeOferta6, FachadaIgreja6,
  JesusSentado, L, mixCor, Moeda6, Notificacao6, PatioTemplo, RICO_A, RICO_B, SacoCifrao, SaquinhoRico, VIUVA,
  BolsinhaViuva, EtiquetaCinza, MontanhaSacos, OURO_VIVO as OURO_VIVO6,
} from "./elenco6";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const lp = (a: number, t0: number, t1: number, p0: Pt, p1: Pt, e?: (x: number) => number): Pt => [ir(a, t0, t1, p0[0], p1[0], e), ir(a, t0, t1, p0[1], p1[1], e)];
/** camada SVG da cena (o filtro de tinta v2 vai em cada grupo desenhado) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** câmera: empurra devagar até o golpe t, soco curto, depois continua devagar até `fim` */
const camGolpe = (t: number, fim: number, c0: Cam3, c1: Cam3, c2: Cam3, c3: Cam3, de: number) => (a: number): Cam3 =>
  a < t - 0.04 ? camEntre(a, de, t, c0, c1) : a < t + 0.16 ? camEntre(a, t - 0.04, t + 0.16, camEntre(t - 0.04, de, t, c0, c1), c2, Easing.out(Easing.cubic)) : camEntre(a, t + 0.16, fim, c2, c3);
/** chicote: a câmera chega rápido de lado (dx px) e assenta; borrão nos primeiros quadros */
const chicote = (de: number, c: (a: number) => Cam3, dx = 420, dur = 0.3) => (a: number): Cam3 => {
  const [z, x, y] = c(a);
  return [z, x + dx * (1 - Easing.out(Easing.cubic)(k01(a, de, de + dur))), y];
};
const borrao = (de: number, px = 14, dur = 0.16) => (a: number) => (a < de + dur ? `blur(${(px * (1 - k01(a, de, de + dur))).toFixed(1)}px)` : undefined);
const resp = (a: number, f = 3.2, amp = 0.012) => 1 + amp * Math.sin(a * f);

// ================================================================== âncoras
const M = {
  entao: w("O1", "Então"), deus: w("O1", "Deus"), dinheiro: w("O1", "dinheiro?"), fimDinheiro: wf("O1", "dinheiro?"), nao: w("O1", "Não."),
  jesus: w("O2", "Jesus"), sentou: w("O2", "sentou"), frente: w("O2", "frente"), cofre: w("O2", "cofre"), templo: w("O2", "templo."),
  os: w("O2", "Os"), ricos: w("O2", "ricos"), davam: w("O2", "davam"), muito: w("O2", "muito."),
  ai: w("O2", "Aí"), chegou: w("O2", "chegou"), viuva: w("O2", "viúva"), duas: w("O2", "duas"), moedinhas: w("O2", "moedinhas."), e: w("O2", "E"), disse: w("O2", "disse:"),
  essa: w("J2", "Essa"), pobre: w("J2", "pobre"), deu: w("J2", "deu"), mais: w("J2", "mais"), todos: w("J2", "todos."), fimJ2: wf("J2", "todos."),
  porque: w("J3", "Porque"), deram: w("J3", "deram"), sobrava: w("J3", "sobrava."), mas: w("J3", "Mas"), pobreza: w("J3", "pobreza,"), deuJ3: w("J3", "deu"), tudo: w("J3", "tudo"), tinha: w("J3", "tinha."), fimJ3: wf("J3", "tinha."),
  segunda: w("O4", "Segunda"), sete: w("O4", "sete:"), deusO4: w("O4", "Deus"), ama: w("O4", "ama"), da: w("O4", "dá"), alegria: w("O4", "alegria."),
  naoC: w("O4", "Não", 1), culpa: w("O4", "culpa."), naoM: w("O4", "Não", 2), medo: w("O4", "medo."),
  por: w("F2b", "Por"), paulo: w("F2b", "Paulo"), agora: w("F2b", "agora"), voceB: w("F2b", "você"), inteiro: w("F2b", "inteiro."), romanos: w("F2b", "Romanos"),
  teu: w("F2b", "Teu"), domingo: w("F2b", "domingo,"), tambem: w("F2b", "também"), segundaF: w("F2b", "segunda-feira."),
  marcos: w("O3", "Marcos"), tres: w("O3", "três."), ele: w("O3", "Ele"), naoO: w("O3", "não"), conta: w("O3", "conta"), valor: w("O3", "valor."), conta2: w("O3", "conta", 2), coracao: w("O3", "coração."),
  oferta: w("F1", "oferta"), deusF: w("F1", "Deus"), nunca: w("F1", "nunca"), recusa: w("F1", "recusa."), salmo: w("F1", "Salmo"), um2: w("F1", "um", 2),
  coracaoF: w("F1", "coração"), quebrantado: w("F1", "quebrantado"), tu: w("F1", "tu"), despr: w("F1", "desprezarás."),
  voce: w("F2", "Você"), precisa: w("F2", "precisa"), perfeita: w("F2", "perfeita."), ela: w("F2", "Ela"), entregue: w("F2", "entregue"), porVoce: w("F2", "você.", 2),
  jesusF: w("F2", "Jesus"), deuF: w("F2", "deu"), oferta2: w("F2", "oferta", 2), deusF2: w("F2", "Deus."), efesios: w("F2", "Efésios"),
  manda: w("F3", "Manda"), video: w("F3", "vídeo"), alguem: w("F3", "alguém"), antes: w("F3", "antes"), proxima: w("F3", "próxima"), ofertaF: w("F3", "oferta."),
};
const INICIO = INICIO_PARTE[6];
const DUR = DURACAO;
const T_LOOP = DUR - 0.8; // começa a transição pro quadro 0
const T_Q0 = DUR - 0.55; // corte para o quadro 0 (envelope em tela cheia sai voando)

// ================================================================== O1 · o comentário + saco + NÃO
const SAC_X = 1430, SAC_Y = 965;
const POUSO_SACO = M.deus + 0.32;
const cenaObjecao = (a: number) => {
  const aL = congela(a, [M.nao], 5);
  // comentário entra (mola) e é "digitado" junto com a fala
  const kc = mola(aL, M.entao - 0.12, { damping: 12, stiffness: 190 });
  const n = ir(aL, M.entao, M.fimDinheiro - 0.05, 0, 30, (x) => x);
  const [csx, csy] = amassa(aL, [M.nao + 0.04], 0.3, 0.4);
  const apaga = k01(aL, M.nao + 0.1, M.nao + 0.3);
  // saco cai em arco e quica
  const [sx0, sy0, sg] = arco(aL, M.deus - 0.06, POUSO_SACO, [1900, 80], [SAC_X, SAC_Y], 140, Easing.in(Easing.quad));
  const caiu = aL >= POUSO_SACO;
  const balanca = caiu ? balanco(aL, [POUSO_SACO, M.dinheiro], 6, 3) : 0;
  const [ssx, ssy] = amassa(aL, [POUSO_SACO, M.dinheiro + 0.05, M.nao + 0.04], 0.24, 0.38);
  const murcha = k01(aL, M.nao + 0.04, M.nao + 0.4);
  // ovelha de terno com o envelope: desconfia → assusta → alívio
  const susto = aL > POUSO_SACO && aL < POUSO_SACO + 0.5;
  const exprO = aL < POUSO_SACO ? "doce" : aL < M.nao - 0.08 ? (susto ? "surpresa" : "medo") : aL < M.nao + 0.35 ? "surpresa" : "ri";
  const abraca = k01(aL, POUSO_SACO, POUSO_SACO + 0.25) * (1 - k01(aL, M.nao + 0.4, M.nao + 0.7));
  const pulo = aL > M.nao + 0.35 ? Math.abs(Math.sin((aL - M.nao - 0.35) * 8)) * 26 * Math.exp(-(aL - M.nao - 0.35) * 2.4) : 0;
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f3e6c8" />
      <circle cx={980} cy={460} r={620} fill="#fff7e2" opacity={0.85} filter="url(#nev2)" />
      {/* raios suaves de fundo girando */}
      <g opacity={0.18} transform={`rotate(${(a * 5).toFixed(1)} 980 460)`}>
        {Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2; return <path key={i} d={`M980 460 L${980 + Math.cos(g - 0.08) * 1500} ${460 + Math.sin(g - 0.08) * 1500} L${980 + Math.cos(g + 0.08) * 1500} ${460 + Math.sin(g + 0.08) * 1500} Z`} fill="#e9d3a4" />; })}
      </g>
      <rect x={-200} y={985} width={2320} height={300} fill="#e4d2ac" />
      <path d="M-200 985 L2120 985" stroke={L} strokeWidth={4} opacity={0.5} />
      {/* saco */}
      {aL > M.deus - 0.06 && (
        <g transform={`translate(${(caiu ? SAC_X : sx0).toFixed(1)} ${(caiu ? SAC_Y : sy0).toFixed(1)}) rotate(${(caiu ? balanca : sg * 0.3).toFixed(1)}) scale(${(ssx * (1 + 0.08 * murcha)).toFixed(3)} ${(ssy * (1 - 0.14 * murcha)).toFixed(3)})`}>
          <SacoCifrao s={0.9} brilho={pulso(aL, [M.dinheiro], 3)} />
        </g>
      )}
      {/* moedas pulando do saco (no pouso, no "dinheiro", no NÃO) */}
      {[POUSO_SACO, M.dinheiro + 0.05, M.nao + 0.04].flatMap((t0, j) => Array.from({ length: j === 2 ? 7 : 4 }, (_, i) => {
        const dur = 0.55 + 0.1 * (i % 3), lado = i % 2 ? 1 : -1;
        if (aL < t0 || aL > t0 + dur) return null;
        const [x, y, g] = arco(aL, t0, t0 + dur, [SAC_X + lado * 10, SAC_Y - 320], [SAC_X + lado * (120 + 70 * i), SAC_Y - 6], 160 + 40 * (i % 2));
        return <g key={`${j}${i}`} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(g * 3).toFixed(1)})`} filter="url(#t2)"><Moeda6 r={18} /></g>;
      }))}
      <Poeira a={aL} de={POUSO_SACO} x={SAC_X} y={SAC_Y} s={1.4} />
      {/* ovelha de terno (você), segurando o envelope */}
      <g filter="url(#t2)">
        <OT id="ot6a" a={a} x={500 - 30 * abraca} y={985 - pulo} s={2.05} ss={amassa(aL, [POUSO_SACO + 0.02], 0.1)} rot={-4 * abraca}
          expr={exprO} olho={aL < M.nao ? [22, -8] : [8, -16]} reacao={susto || (aL > M.nao && aL < M.nao + 0.35)} orelha={0.6 * abraca}
          maoE={abraca > 0.5 ? [-16, -118] : [-70, -70]} maoD={[36 - 20 * abraca, -118 + 6 * abraca]}
          objD={<g transform="translate(-6 -2) rotate(-8) scale(0.34)"><EnvelopeOferta6 /></g>} />
      </g>
      {/* comentário (figurinha de resposta do Instagram) */}
      <g transform={`translate(900 ${(330 + 40 * (1 - kc)).toFixed(1)}) rotate(${(-3 + 2 * (1 - kc)).toFixed(1)}) scale(${csx.toFixed(3)} ${csy.toFixed(3)})`}>
        <ComentarioIG texto="Então Deus quer meu dinheiro?" n={n} k={kc} />
        {apaga > 0 && <rect x={-500} y={-130} width={1000} height={270} rx={44} fill="#f3e6c8" opacity={0.35 * apaga} />}
      </g>
      {/* NÃO */}
      <CarimboGrande texto="NÃO" a={a} de={M.nao} x={920} y={360} s={1.05} rot={-9} />
      <QuadroImpacto a={a} t={M.nao} x={920} y={360} r={330} />
      <Impacto a={a} de={M.nao} x={920} y={360} r={260} n={14} />
    </V>
  );
};

// ================================================================== O2 · pátio do templo
const C1: Pt = [700, 905], C2: Pt = [1180, 905]; // cofres (chão)
const CS = 0.9; // escala dos cofres
const bocal = (c: Pt): Pt => [c[0] - 6 * CS, c[1] - 288 * CS];
const JX = 1600, JY = 975, JS = 1.28; // Jesus sentado
const VS = 0.92; // escala da viúva
/** Jesus sentado observando (pátio) */
const jesusPatio = (a: number, o: { olho?: Pt; expr?: "calmo" | "sorri" | "fala"; incl?: number; maoD?: Pt; maoE?: Pt; boca?: number; dy?: number; colo?: boolean } = {}) => (
  <g transform={`translate(${JX} ${JY + (o.dy ?? 0)}) scale(${JS})`}>
    <JesusSentado id="js6" a={a} expr={o.expr ?? "calmo"} olho={o.olho ?? [-22, 4]} incl={o.incl ?? 0} maoD={o.maoD} maoE={o.maoE} boca={o.boca} maosColo={o.colo ?? (!o.maoD && !o.maoE)} />
  </g>
);
/** fluxo de moedas caindo de um ponto até o bocal */
const FluxoMoedas: React.FC<{ a: number; t0: number; t1: number; de: Pt; ate: Pt; n?: number }> = ({ a, t0, t1, de, ate, n = 10 }) => (
  <g filter="url(#t2)">
    {Array.from({ length: n }, (_, i) => {
      const ti = t0 + ((t1 - t0) * i) / n, p = k01(a, ti, ti + 0.3);
      if (p <= 0 || p >= 1) return null;
      const x = lerp(de[0], ate[0], p) + Math.sin(i * 2.3) * 8, y = de[1] + (ate[1] - de[1]) * p * p;
      return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(i * 47 + p * 200).toFixed(0)})`}><Moeda6 r={11} lado={i % 3 === 0} /></g>;
    })}
  </g>
);
const cenaPatio = (a: number, o: { px?: number; frente?: React.ReactNode; meio?: React.ReactNode; jesus?: React.ReactNode; treme1?: number; treme2?: number; semCofres?: boolean }) => (
  <V>
    <PatioTemplo a={a} px={o.px ?? 0} />
    {o.meio}
    {!o.semCofres && <g transform={`translate(${C1[0]} ${C1[1]})`}><CofreTrombeta s={CS} treme={o.treme1 ?? 0} /></g>}
    {!o.semCofres && <g transform={`translate(${C2[0]} ${C2[1]})`}><CofreTrombeta s={CS} treme={o.treme2 ?? 0} /></g>}
    <g filter="url(#t2)">{o.jesus ?? jesusPatio(a)}</g>
    {o.frente}
    {/* luz quente de fim de tarde */}
    <rect x={-200} y={-200} width={2320} height={1480} fill="#ffcf8a" opacity={0.1} style={{ mixBlendMode: "multiply" }} />
  </V>
);

// ---- P2 "Jesus sentou na frente do cofre do templo."
const cenaSentou = (a: number) => {
  const assenta = amassa(a, [M.sentou + 0.12], 0.06, 0.4);
  const dy = -26 * (1 - Easing.out(Easing.back(1.6))(k01(a, M.sentou - 0.1, M.sentou + 0.2)));
  const olho: Pt = a < M.cofre - 0.15 ? [-6, 2] : [-24, 6];
  return cenaPatio(a, {
    px: ir(a, M.jesus, M.templo + 0.6, 30, -40),
    treme2: a > M.cofre && a < M.cofre + 0.5 ? 2 * Math.sin((a - M.cofre) * 40) * (1 - (a - M.cofre) / 0.5) : 0,
    jesus: <g transform={`translate(${JX} ${JY}) scale(${(assenta[0]).toFixed(3)} ${(assenta[1]).toFixed(3)}) translate(${-JX} ${-JY})`}>{jesusPatio(a, { olho, dy, maoD: a < M.sentou + 0.3 ? [70, -170] : undefined, colo: a >= M.sentou + 0.3 })}</g>,
    frente: <>{a > M.cofre && <Brilhos a={a} pts={[[bocal(C2)[0] + 30, bocal(C2)[1] - 10, 16], [bocal(C1)[0] - 40, bocal(C1)[1] + 6, 12]]} />}</>,
  });
};

// ---- P3 "Os ricos davam muito."
const RA = 500, RB = 1000, RY = 990, RS = 1.12;
const DESPEJA_A = M.ricos, DESPEJA_B = M.muito;
const cenaRicos = (a: number) => {
  const kA = k01(a, DESPEJA_A - 0.2, DESPEJA_A + 0.15) * (1 - k01(a, M.davam + 0.55, M.davam + 0.8));
  const kB = k01(a, DESPEJA_B - 0.2, DESPEJA_B + 0.1);
  const mA: Pt = [lerp(70, 150, kA), lerp(-150, -390, kA)];
  const mB: Pt = [lerp(-90, 150, kB), lerp(-300 - 20 * Math.abs(Math.sin(a * 9)) * (1 - kB), -390, kB)];
  const xB = RB;
  const sacA = (
    <g transform={`rotate(${(lerp(0, 160, kA) + 6 * Math.sin(a * 18) * kA).toFixed(1)})`}><SaquinhoRico cor="#8f5aa0" s={0.95} /></g>
  );
  const sacB = (
    <g transform={`rotate(${(lerp(-10, 160, kB) + (kB < 0.1 ? 10 * Math.sin(a * 14) : 0)).toFixed(1)})`}><SaquinhoRico cor="#c46a3a" s={1.15} /></g>
  );
  const mbA = bocal(C1), mbB = bocal(C2);
  return cenaPatio(a, {
    px: ir(a, M.os, M.muito + 0.6, -30, 20),
    treme1: pulso(a, [DESPEJA_A + 0.1], 4) * 2 * Math.sin(a * 50),
    treme2: pulso(a, [DESPEJA_B + 0.1], 4) * 2 * Math.sin(a * 50),
    meio: (
      <g filter="url(#t2)">
        {/* rico B (barba branca) primeiro se exibe com o saco pro alto, depois vai ao 2º cofre */}
        <Ps id="rb6" a={a} k={4} {...RICO_B} x={xB} y={RY - (a < M.davam + 0.6 ? Math.abs(Math.sin(a * 7)) * 6 : 0)} s={RS} expr="sorri" incl={-5}
          olho={a < M.davam ? [-24, -6] : [24, -10]} vira={a < M.davam ? -0.5 : 0.3} maoD={mB} maoE={[-70, -150]} objD={sacB} />
        <Ps id="ra6" a={a} k={1} {...RICO_A} x={RA} y={RY} s={RS} expr={a > DESPEJA_A + 0.2 ? "sorri" : "calmo"} incl={-6 * kA}
          olho={a < M.davam + 0.3 ? [26, -14] : [24, -4]} maoD={mA} maoE={[-80, -170 - 30 * pulso(a, [M.muito], 3)]} objD={sacA} />
      </g>
    ),
    frente: (
      <>
        <FluxoMoedas a={a} t0={DESPEJA_A + 0.05} t1={M.davam + 0.6} de={[RA + mA[0] * RS + 6, RY + mA[1] * RS + 10]} ate={mbA} n={12} />
        <FluxoMoedas a={a} t0={DESPEJA_B + 0.05} t1={DESPEJA_B + 0.9} de={[xB + mB[0] * RS + 6, RY + mB[1] * RS + 20]} ate={mbB} n={12} />
        {a > M.muito && <Brilhos a={a} pts={[[RB + 40, 560, 12], [RA - 40, 520, 10]]} />}
      </>
    ),
    jesus: jesusPatio(a, { olho: [-24, 2], colo: true }),
  });
};

// ---- P4 "Aí chegou uma viúva com duas moedinhas." (os ricos saem; ela chega devagar)
const VIUVA_PARA = 508;
const viuvaX = (a: number) => (a < M.duas - 0.3 ? ir(a, M.ai - 0.1, M.duas - 0.3, 40, VIUVA_PARA, (x) => 1 - Math.pow(1 - x, 1.6)) : VIUVA_PARA);
const viuva = (a: number, o: { x?: number; expr?: "calmo" | "sorri" | "espanto" | "triste" | "olhos-fechados"; olho?: Pt; maoD?: Pt; maoE?: Pt; moedas?: number; brilho?: number; incl?: number; anda?: boolean; s?: number; vira?: number; obj?: React.ReactNode }) => {
  const anda = o.anda ? Math.abs(Math.sin(a * 6.5)) : 0;
  const x = o.x ?? VIUVA_PARA;
  const moedas = o.moedas ?? 0;
  return (
    <g filter="url(#t2)">
      <Ps id="vi6" a={a} k={3} {...VIUVA} x={x} y={990 - anda * 7} s={o.s ?? VS} rot={o.anda ? 2 + Math.sin(a * 6.5) * 2 : 3} expr={o.expr ?? "calmo"} incl={o.incl ?? 6}
        olho={o.olho ?? [20, 4]} vira={o.vira} maoE={o.maoE ?? [-40, -170]} maoD={o.maoD ?? [50, -168]}
        objD={o.obj ? o.obj : moedas > 0 ? <g transform="translate(4 -16)">{Array.from({ length: Math.ceil(moedas) }, (_, i) => <g key={i} transform={`translate(${i * 16 - 8} ${-i * 4})`}><Moeda6 r={10} cobre brilho={o.brilho ?? 0} /></g>)}</g> : undefined} />
    </g>
  );
};
const cenaViuva = (a: number) => {
  const sai = k01(a, M.ai - 0.1, M.viuva + 0.2);
  const abre = k01(a, M.duas - 0.1, M.duas + 0.2);
  return cenaPatio(a, {
    px: ir(a, M.ai, M.moedinhas, 10, -20),
    meio: (
      <g>
        <g filter="url(#t2)">
          <Ps id="rb6" a={a} k={4} {...RICO_B} x={lerp(1000, -260, sai)} y={RY - Math.abs(Math.sin(a * 7)) * 8} s={RS} expr="sorri" incl={-6} olho={[-26, 10]} vira={-0.6} maoD={[70, -130]} maoE={[-80, -150]} />
          <Ps id="ra6" a={a} k={1} {...RICO_A} x={lerp(560, -420, sai)} y={RY - Math.abs(Math.sin(a * 7 + 1)) * 8} s={RS} expr="sorri" incl={-6} olho={[-26, -8]} vira={-0.6} maoD={[80, -140]} maoE={[-80, -150]} />
        </g>
        {viuva(a, { x: viuvaX(a), anda: a < M.duas - 0.3, olho: a < M.viuva ? [-20, 8] : [20, 6], expr: a < M.viuva ? "triste" : "calmo",
          maoD: [lerp(40, 96, abre), lerp(-150, -200, abre)], moedas: 2, brilho: abre })}
      </g>
    ),
    frente: <>{abre > 0.3 && <Brilhos a={a} pts={[[VIUVA_PARA + 92 * VS + 10, 990 - 214 * VS - 8, 14]]} />}</>,
    jesus: jesusPatio(a, { olho: a < M.viuva + 0.2 ? [-24, 2] : [-26, 8], colo: true, incl: a > M.duas ? -4 : 0 }),
  });
};

// ---- P5 close: as duas moedinhas caem no bocal
const CAI1 = M.moedinhas + 0.08, CAI2 = M.moedinhas + 0.48;
const cenaMoedinhas = (a: number) => {
  const mb = bocal(C1);
  const sobe = k01(a, M.duas - 0.2, CAI1 - 0.1);
  const VX5 = 590, VS5 = 1.0;
  const mao: Pt = [lerp(80, 100, sobe), lerp(-220, -346, sobe)];
  const restam = a < CAI1 ? 2 : a < CAI2 ? 1 : 0;
  const maoTela: Pt = [VX5 + mao[0] * VS5 + 4, 990 + mao[1] * VS5 - 16];
  return cenaPatio(a, {
    frente: (
      <g>
        {viuva(a, { x: VX5, s: VS5, maoD: mao, moedas: restam, brilho: 1, olho: [24, -14], vira: 0.4, expr: a > CAI2 + 0.2 ? "sorri" : "calmo", incl: 2 })}
        {[CAI1, CAI2].map((t0, i) => {
          if (a < t0 || a > t0 + 0.34) return null;
          const p = k01(a, t0, t0 + 0.34);
          const x = lerp(maoTela[0] + (1 - i) * 16 - 8, mb[0], p), y = lerp(maoTela[1], mb[1] + 4, p * p);
          return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(p * 260).toFixed(0)})`} filter="url(#t2)"><Moeda6 r={10} cobre brilho={1} lado={p > 0.5} /></g>;
        })}
        {[CAI1, CAI2].map((t0, i) => a > t0 + 0.32 && a < t0 + 0.9 ? <g key={`b${i}`}>
          <circle cx={mb[0]} cy={mb[1]} r={40 + 40 * k01(a, t0 + 0.32, t0 + 0.9)} fill="#fff1c4" opacity={0.6 * (1 - k01(a, t0 + 0.32, t0 + 0.9))} filter="url(#bri2)" />
          <Brilhos a={a} pts={[[mb[0] + 20, mb[1] - 30, 16 * (1 - k01(a, t0 + 0.32, t0 + 0.9))]]} />
        </g> : null)}
      </g>
    ),
    jesus: jesusPatio(a, { olho: [-26, 6], colo: true, incl: -4 }),
  });
};

// ---- P6 "E ele disse:" — Jesus se inclina e sorri pra ela; ela olha pra ele
const cenaNota = (a: number) => {
  const inc = ir(a, M.e - 0.05, M.disse + 0.2, 0, -10, Easing.out(Easing.back(1.4)));
  const vira = k01(a, M.e + 0.05, M.e + 0.35);
  return cenaPatio(a, {
    meio: viuva(a, { olho: [lerp(10, 26, vira), lerp(4, -10, vira)], vira: 0.2 + 0.5 * vira, expr: a > M.disse ? "sorri" : "calmo", maoD: [40, -170], maoE: [-30, -180] }),
    jesus: jesusPatio(a, { olho: [-26, 4], expr: a > M.e + 0.1 ? "sorri" : "calmo", incl: inc, maoD: [lerp(40, -20, vira), lerp(-150, -200, vira)], maoE: [-40, -150] }),
  });
};

// ================================================================== J2 · Jesus fala + balança
const BAL_X = 960, BAL_Y = 1000, BAL_S = 1.05;
const ENTRA_BAL = M.deu - 0.1;
const angBal = (a: number) => {
  const aL = congela(a, [M.mais + 0.12], 4);
  return acao(aL, M.mais, -15, 19, { prep: 0.18, recuo: 0.18, dur: 0.12, sobra: 0.22, assenta: 0.7 });
};
const conteudoEsq = (
  <g filter="url(#t2)" transform="scale(1.3)">
    <g transform="translate(-50 -96)"><SaquinhoRico cor="#8f5aa0" s={0.95} /></g>
    <g transform="translate(48 -110)"><SaquinhoRico cor="#c46a3a" s={1.1} /></g>
    <g transform="translate(-4 -8)"><Moeda6 r={14} /></g><g transform="translate(26 -4)"><Moeda6 r={13} /></g>
  </g>
);
const conteudoDir = (br: number) => (
  <g filter="url(#t2)" transform="scale(1.3)"><g transform="translate(-14 -10)"><Moeda6 r={15} cobre brilho={br} /></g><g transform="translate(16 -14) rotate(10)"><Moeda6 r={15} cobre brilho={br} /></g></g>
);
const cenaBalanca = (a: number, o: { viuvaOlha?: number } = {}) => {
  const e = mola(a, ENTRA_BAL, { damping: 10, stiffness: 170 });
  const ang = angBal(a);
  const pos = a > M.mais;
  const br = k01(a, M.mais + 0.1, M.mais + 0.5);
  const viuExpr = a < M.mais + 0.05 ? "calmo" : a < M.mais + 0.75 ? "espanto" : "sorri";
  const fala = a < M.fimJ2 + 0.1;
  const acena = a > M.marcos ? Math.sin(Math.min(1, (a - M.marcos) / 0.9) * Math.PI * 2) * 4 * (1 - k01(a, M.marcos, M.tres + 0.4)) : 0;
  return (
    <V>
      <PatioTemplo a={a} px={ir(a, ENTRA_BAL, M.valor, 0, -40)} />
      {/* balança sobe do chão */}
      <g transform={`translate(${BAL_X} ${(BAL_Y + 700 * (1 - Math.min(1, e))).toFixed(1)}) scale(${(BAL_S * (0.7 + 0.3 * e)).toFixed(3)})`}>
        <Balanca6 ang={ang} esq={conteudoEsq} dir={conteudoDir(br)} brilhoD={br} />
      </g>
      {pos && <Impacto a={a} de={M.mais + 0.12} x={BAL_X + 300 * BAL_S} y={BAL_Y - 260} r={110} n={10} />}
      {pos && <Poeira a={a} de={M.mais + 0.12} x={BAL_X} y={BAL_Y} s={1.2} />}
      {br > 0.5 && <Brilhos a={a} pts={[[BAL_X + 260, BAL_Y - 360, 18], [BAL_X + 340, BAL_Y - 300, 12], [BAL_X + 300, BAL_Y - 420, 10]]} />}
      {/* viúva à esquerda reage */}
      {viuva(a, { x: 330, s: 1.0, expr: viuExpr, olho: a < M.mais ? [24, -10] : a < M.marcos ? [24, -16] : [26, -6], vira: 0.5,
        maoE: viuExpr === "espanto" ? [-50, -290] : viuExpr === "sorri" ? [-16, -200] : [-40, -170], maoD: viuExpr === "espanto" ? [50, -290] : viuExpr === "sorri" ? [16, -200] : [50, -168],
        incl: a > M.marcos ? 8 * k01(a, M.marcos, M.marcos + 0.4) * (1 - k01(a, M.tres, M.tres + 0.4)) : 4 })}
      {/* Jesus à direita, falando */}
      <g filter="url(#t2)">
        <g transform={`translate(1650 ${JY}) scale(${JS})`}>
          <JesusSentado id="js6b" a={a} expr={fala ? "fala" : "sorri"} boca={fala ? boca(a, "J2") : undefined} olho={o.viuvaOlha && a > M.marcos ? [-26, 6] : [-24, -4]}
            incl={-4 + acena} maoD={[20, -200]} maoE={fala ? [-130, -230 + 20 * Math.sin(a * 4)] : [-90, -170]} />
        </g>
      </g>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#ffcf8a" opacity={0.1} style={{ mixBlendMode: "multiply" }} />
    </V>
  );
};
/** P7 close de Jesus falando "Essa viúva pobre…" (ela pequenina à esquerda, olhando pra ele) */
const cenaJesusFala = (a: number) => cenaPatio(a, {
  meio: viuva(a, { olho: [26, -14], vira: 0.6, expr: "sorri", maoD: [20, -190], maoE: [-20, -190], incl: 4 }),
  jesus: jesusPatio(a, { expr: "fala", boca: boca(a, "J2"), olho: [-26, 2], incl: -8, maoE: [-140 + 10 * Math.sin(a * 3), -220], maoD: [40, -160] }),
});


// ================================================================== J3 · "do que sobrava" × "tudo o que tinha"
/** P9 "Porque todos deram do que sobrava.": atrás dos ricos sobe a montanha de sacos que ficou em casa; Jesus fala (J3) */
const cenaSobrava = (a: number) => {
  const k = ir(a, M.sobrava - 0.2, M.sobrava + 0.8, 0, 1, (x) => x);
  const olha = a > M.sobrava + 0.35;
  return cenaPatio(a, {
    px: ir(a, T.J3, M.mas, 0, -30),
    meio: (
      <g>
        <g transform="translate(400 915) scale(1.25)"><MontanhaSacos k={k} a={a} /></g>
        <g filter="url(#t2)">
          <Ps id="rb6" a={a} k={4} {...RICO_B} x={260} y={RY} s={RS} expr={olha ? "espanto" : "sorri"} incl={olha ? 0 : -6} olho={olha ? [-12, -22] : [24, -6]} vira={olha ? -0.2 : 0.5}
            maoD={[60, -150]} maoE={[-60, -150]} objD={<g transform="scale(0.6)"><SaquinhoRico cor="#c46a3a" /></g>} />
          <Ps id="ra6" a={a} k={1} {...RICO_A} x={530} y={RY} s={RS} expr={olha ? "espanto" : "sorri"} incl={olha ? 0 : -6} olho={olha ? [-16, -22] : [26, -8]} vira={olha ? -0.3 : 0.5}
            maoD={[70, -170 - 20 * pulso(a, [M.deram], 3)]} maoE={[-70, -140]} objD={<g transform="scale(0.6)"><SaquinhoRico cor="#8f5aa0" /></g>} />
        </g>
      </g>
    ),
    frente: <>{olha && <Brilhos a={a} pts={[[410, 330, 16], [180, 520, 12], [660, 470, 12]]} />}</>,
    jesus: jesusPatio(a, { expr: "fala", boca: boca(a, "J3"), olho: [-26, -6], incl: -4, maoE: [-150 + 10 * Math.sin(a * 3), -232], maoD: [40, -160] }),
  });
};
/** P10–P11 "Mas ela, da sua pobreza, deu tudo o que tinha.": ela vira a bolsinha do avesso, vazia, e sorri; Jesus fala olhando nos olhos dela */
const VTX = 930;
const cenaTernura = (a: number) => {
  const av = k01(a, M.pobreza - 0.05, M.pobreza + 0.45);
  const sorri = a > M.tudo - 0.12;
  const mostra = k01(a, M.pobreza - 0.4, M.pobreza - 0.05);
  return cenaPatio(a, {
    px: ir(a, M.mas, T.O3, 0, -24), semCofres: true,
    meio: viuva(a, {
      x: VTX, s: 1.12, expr: sorri ? "sorri" : a > M.pobreza ? "calmo" : "triste", olho: a < M.mas + 0.2 ? [10, 10] : [24, -14], vira: 0.55, incl: sorri ? -5 : 7,
      maoD: [lerp(50, 112, mostra), lerp(-168, -246, mostra)], maoE: sorri ? [-20, -200] : [-40, -170], obj: <BolsinhaViuva avesso={av} />,
    }),
    frente: (
      <g>
        {av > 0.5 && <Poeira a={a} de={M.pobreza + 0.3} x={VTX + 112 * 1.12} y={990 - 246 * 1.12 - 10} s={0.45} />}
        {sorri && <Brilhos a={a} pts={[[VTX - 60, 560, 12], [VTX + 210, 520, 10], [1240, 470, 12]]} />}
        {sorri && <ellipse cx={(VTX + JX) / 2} cy={640} rx={520} ry={320} fill="#fff1c4" opacity={0.28 * k01(a, M.tudo - 0.1, M.tudo + 0.6)} filter="url(#nev2)" />}
      </g>
    ),
    jesus: jesusPatio(a, { expr: a < M.fimJ3 ? "fala" : "sorri", boca: boca(a, "J3"), olho: [-26, 8], incl: -10, maoE: [-120 + 8 * Math.sin(a * 2.4), -196], maoD: [40, -160] }),
  });
};

// ================================================================== O3 · calculadora
const CALC_X = 1210, CALC_Y = 470, CALC_S = 0.95;
const NUMS = ["R$ 50", "R$ 800", "R$ 4.300", "R$ 25.000", "R$ 99.999"];
const visorCalc = (a: number) => {
  const risco = k01(a, M.valor - 0.05, M.valor + 0.2);
  const embaralha = a >= M.conta2 - 0.12 && a < M.coracao - 0.04;
  const cor = a >= M.coracao - 0.04;
  if (cor) {
    const p = 1 + 0.12 * Math.max(0, Math.sin((a - M.coracao) * 9));
    return <g transform={`scale(${(mola(a, M.coracao - 0.04, { damping: 9, stiffness: 240 }) * p).toFixed(3)})`}><CoracaoPixel s={1.4} /></g>;
  }
  const i = Math.min(NUMS.length - 1, Math.floor(ir(a, M.ele - 0.1, M.valor - 0.1, 0, NUMS.length - 0.01, (x) => x)));
  const txt = embaralha ? ["R$ 7?.8", "?$ 3..1", "R? ?..?", "– – –"][Math.floor(a * 15) % 4] : NUMS[i];
  return (
    <g>
      <text x={170} y={30} textAnchor="end" fontFamily={FONTE.titulo} fontSize={92} fill="#2e3a2c" opacity={0.92}>{txt}</text>
      {risco > 0 && !embaralha && (
        <g>
          <path d={`M-178 -40 L${(-178 + 150 * risco).toFixed(0)} ${(-40 + 90 * risco).toFixed(0)}`} stroke={COR.verm} strokeWidth={16} strokeLinecap="round" />
          <path d={`M-178 50 L${(-178 + 150 * risco).toFixed(0)} ${(50 - 90 * risco).toFixed(0)}`} stroke={COR.verm} strokeWidth={16} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};
const cenaCalc = (a: number) => {
  const e = mola(a, M.ele - 0.12, { damping: 11, stiffness: 200 });
  const aperta = a > M.ele && a < M.valor - 0.1 ? Math.floor(a * 11) % 16 : a > M.conta2 - 0.1 && a < M.coracao ? 14 : -1;
  const risco = a > M.valor;
  const cor = a > M.coracao;
  const exprO = !risco ? "fala" : !cor ? "surpresa" : "ri";
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#efe2c4" />
      <circle cx={CALC_X} cy={CALC_Y} r={560} fill="#fff8e6" opacity={0.8} filter="url(#nev2)" />
      {/* números flutuando ao fundo */}
      <g opacity={0.14} fontFamily={FONTE.titulo} fontSize={70} fill={L}>
        {["R$", "+", "$", "×", "R$", "="].map((t, i) => <text key={i} x={(180 + i * 300 + Math.sin(a + i) * 20).toFixed(0)} y={((180 + (i % 3) * 260 - a * 30 + 2000) % 900 + 60).toFixed(0)}>{t}</text>)}
      </g>
      <rect x={-200} y={985} width={2320} height={300} fill="#e2cfa8" />
      <g transform={`translate(${CALC_X} ${(CALC_Y + 900 * (1 - Math.min(1, e))).toFixed(1)}) rotate(${(4 * (1 - Math.min(1, e)) + balanco(a, [M.valor + 0.05], 2, 3)).toFixed(2)}) scale(${CALC_S})`}>
        <Calculadora6 visor={visorCalc(a)} aperta={aperta} luz={cor ? 0.6 : 0} />
      </g>
      {risco && <Impacto a={a} de={M.valor + 0.05} x={CALC_X - 120} y={CALC_Y - 200} r={120} n={10} />}
      {cor && <Impacto a={a} de={M.coracao} x={CALC_X} y={CALC_Y - 200} r={140} n={12} />}
      <g filter="url(#t2)">
        <OT id="ot6c" a={a} x={480} y={985 - (cor ? Math.abs(Math.sin((a - M.coracao) * 7)) * 22 * Math.exp(-(a - M.coracao) * 2) : 0)} s={2.0}
          ss={amassa(a, [M.valor + 0.06], 0.1)} expr={exprO} boca={undefined} olho={[24, -12]} reacao={risco && !cor && a < M.valor + 0.5}
          maoE={cor ? [-40, -150] : [-70, -70]} maoD={cor ? [30, -140] : [lerp(40, 90, k01(a, M.ele, M.ele + 0.3)), lerp(-110, -160, k01(a, M.ele, M.ele + 0.3))]}
          objD={<g transform="translate(-6 -2) rotate(-8) scale(0.34)"><EnvelopeOferta6 /></g>} />
      </g>
    </V>
  );
};


// ================================================================== O4 · 2Co 9:7 — Deus ama quem dá com alegria (não com culpa, não com medo)
const ALT_X = 1330, ALT_Y = 700; // tampo do altar
const SALVA: Pt = [ALT_X, ALT_Y - 14];
const O4X0 = 560, O4X = 960, O4Y = 1010, O4S = 2.0;
const ERGUE4 = M.ama - 0.14;
const JOGA0 = M.da - 0.34, POUSA = M.da + 0.08;
const PULA = M.alegria;
const ETQ_C0 = M.naoC - 0.14, ETQ_M0 = M.naoM - 0.3;
const xO4 = (a: number) => ir(a, T.O4 - 0.1, M.deusO4 - 0.2, O4X0, O4X, Easing.out(Easing.quad));
const maoO4 = (a: number): Pt => {
  const e = ir(a, ERGUE4, ERGUE4 + 0.22, 0, 1, Easing.out(Easing.back(1.6)));
  const j = k01(a, JOGA0, JOGA0 + 0.14);
  return [lerp(lerp(50, 96, e), 132, j), lerp(lerp(-150, -262, e), -196, j)];
};
/** ponto do envelope na mão (mundo) */
const envMaoO4 = (a: number): Pt => { const m = maoO4(a); return [xO4(a) + m[0] * O4S, O4Y + (m[1] - 22) * O4S]; };
const ENV_SALVA: Pt = [SALVA[0] + 4, SALVA[1] - 104];
/** etiqueta cinza: entra de longe (dir = de onde vem), aperta a mão dela (empurrão em `emp`), é riscada e cai */
const etiqueta = (a: number, txt: string, t0: number, tr: number, alvo: Pt, de: Pt, emp: Pt) => {
  if (a < t0) return null;
  const ent = ir(a, t0, t0 + 0.3, 0, 1, Easing.out(Easing.back(1.5)));
  const e = a < tr ? Math.max(0, Math.sin((a - t0 - 0.25) * 16)) : 0;
  const cai = Math.max(0, a - (tr + 0.28));
  const x = lerp(alvo[0] + de[0], alvo[0], ent) + emp[0] * e - cai * 140;
  const y = lerp(alvo[1] + de[1], alvo[1], ent) + emp[1] * e + 900 * cai * cai + 8 * Math.sin((a - t0) * 3);
  const rot = lerp(-20, -6, ent) + 4 * e - cai * 140;
  const op = 1 - k01(a, tr + 0.6, tr + 0.85);
  if (op <= 0) return null;
  return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(0.92)`} opacity={op}><EtiquetaCinza texto={txt} risco={k01(a, tr - 0.06, tr + 0.16)} /></g>;
};
const empurra = (a: number, t0: number, tr: number) => (a > t0 + 0.25 && a < tr ? Math.max(0, Math.sin((a - t0 - 0.25) * 16)) : 0);
const MAO_ETQ: Pt = [O4X + 132 * O4S, O4Y - 196 * O4S]; // mão dela parada depois de dar
const cenaO4 = (a: number) => {
  const x = xO4(a);
  const anda = a < M.deusO4 - 0.2 ? Math.sin((a - T.O4) * 8.5) : 0;
  const voa = a >= JOGA0 + 0.1 && a < POUSA;
  const pousou = a >= POUSA;
  const [ex, ey, eg] = arco(a, JOGA0 + 0.1, POUSA, envMaoO4(JOGA0 + 0.1), ENV_SALVA, 190, Easing.inOut(Easing.quad));
  const hop = pousou ? Math.abs(Math.sin((a - PULA) * 9)) * 26 * Math.exp(-Math.max(0, a - PULA) * 2.4) * (a > PULA ? 1 : 0) : 0;
  const ssSalva = amassa(a, [POUSA], 0.14);
  const pulo = k01(a, PULA - 0.02, PULA + 0.55);
  const coracaoY = -150 * Math.sin(Math.PI * pulo);
  const etq = a > ETQ_C0 - 0.1;
  const eC = empurra(a, ETQ_C0, M.culpa), eM = empurra(a, ETQ_M0, M.medo);
  const emp = eC + eM;
  const m = maoO4(a);
  const expr = a < ERGUE4 ? "feliz" : a < ETQ_C0 + 0.2 ? "ri" : a < M.culpa + 0.1 ? "doce" : a < ETQ_M0 + 0.2 ? "ri" : a < M.medo + 0.1 ? "doce" : "ri";
  return (
    <V>
      <Igreja22 a={a} vit={[520, 1640]} />
      <g transform={`translate(${ALT_X} ${ALT_Y})`} filter="url(#t2)"><Altar22 w={460} /></g>
      {/* envelope pousado (atrás da borda da salva) */}
      {pousou && (
        <g transform={`translate(${ENV_SALVA[0]} ${(ENV_SALVA[1] + 6 * Math.max(0, 1 - (a - POUSA) * 5)).toFixed(1)}) rotate(-7)`}>
          <EnvelopeOferta6 s={0.58} />
        </g>
      )}
      <g transform={`translate(${SALVA[0]} ${SALVA[1]})`} filter="url(#t2)"><Salva22 ss={ssSalva} mola={pulso(a, [POUSA + 0.05], 4)} /></g>
      {/* o coraçãozinho do envelope pula de alegria */}
      {pulo > 0 && pulo < 1 && (
        <g transform={`translate(${ENV_SALVA[0]} ${(ENV_SALVA[1] - 10 + coracaoY).toFixed(1)}) scale(${(1.6 + 0.4 * Math.sin(Math.PI * pulo)).toFixed(2)}) rotate(${(14 * Math.sin(pulo * 12)).toFixed(1)})`} filter="url(#t2)">
          <path d="M0 16 C-30 -2 -27 -28 -11 -28 C-4 -28 0 -22 0 -17 C0 -22 4 -28 11 -28 C27 -28 30 -2 0 16 Z" fill="#c2513a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M-14 -18 q5 -6 11 -4" stroke="#f2a08a" strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      )}
      <Coracoes a={a} t0={PULA + 0.1} x={ENV_SALVA[0]} y={ENV_SALVA[1] - 40} n={6} alt={420} s={0.55} />
      <g filter="url(#t2)">
        <OT id="ot6o4" a={a} k={4} x={x} y={O4Y - Math.abs(anda) * 10 - hop} s={O4S} rot={anda * 2.4 + (etq ? -2.5 * emp : 0)} ss={amassa(a, [M.deusO4 - 0.2, PULA + 0.02], 0.08)}
          passo={anda} expr={expr} olho={a < JOGA0 ? [18, -14] : [26, -6]} incl={a < ERGUE4 ? 2 * Math.sin(a * 3) : etq ? -5 + 3 * emp : -6}
          maoE={[-62, -150 + 6 * Math.sin(a * 3)]} maoD={[m[0] - 4 * eC - 10 * eM, m[1] + 12 * eC - 10 * eM]}
          objD={a < JOGA0 + 0.1 ? <g transform="translate(0 -22) rotate(-10) scale(0.4)"><EnvelopeOferta6 /></g> : undefined} />
      </g>
      {voa && <g transform={`translate(${ex.toFixed(1)} ${ey.toFixed(1)}) rotate(${(eg * 0.5 - 10).toFixed(1)})`}><EnvelopeOferta6 s={lerp(0.8, 0.58, k01(a, JOGA0 + 0.1, POUSA))} /></g>}
      {pousou && a < POUSA + 0.5 && <Poeira a={a} de={POUSA} x={SALVA[0]} y={SALVA[1] - 60} s={0.5} />}
      {a > PULA && a < PULA + 1.3 && <Brilhos a={a} pts={[[ENV_SALVA[0] - 120, ENV_SALVA[1] - 160, 14], [ENV_SALVA[0] + 130, ENV_SALVA[1] - 120, 12], [x + 30, O4Y - 560, 12]]} />}
      {/* "Não com culpa. Não com medo.": duas etiquetas cinzas empurram a mão dela; são riscadas uma de cada vez e caem */}
      {etiqueta(a, "CULPA", ETQ_C0, M.culpa, [MAO_ETQ[0] + 10, MAO_ETQ[1] - 150], [-120, -520], [0, 22])}
      {etiqueta(a, "MEDO", ETQ_M0, M.medo, [MAO_ETQ[0] - 70, MAO_ETQ[1] + 150], [-640, 160], [14, -16])}
    </V>
  );
};

// ================================================================== F1 · a oferta que Deus nunca recusa
const OVX = 800, OVY = 990, OVS = 2.15;
/** ambiente do final: claro e calmo; `ouro` 0..1 acende a luz dourada (só a partir do "desprezarás") */
const FundoFinal: React.FC<{ a: number; ouro: number }> = ({ a, ouro }) => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill={mixCor("#e6dccb", "#f7e7bf", ouro)} />
    <rect x={-200} y={-200} width={2320} height={600} fill={mixCor("#cfd3de", "#fbe3a6", ouro)} opacity={0.6} filter="url(#nev2)" />
    {/* feixe de luz de cima (pálido; dourado vivo depois) */}
    <path d="M1180 -200 L1560 -200 L1500 1100 L700 1100 Z" fill={mixCor("#fffaf0", "#ffe9a0", ouro)} opacity={0.38 + 0.3 * ouro + 0.04 * Math.sin(a * 1.6)} filter="url(#bri2)" />
    {ouro > 0.02 && <circle cx={1150} cy={520} r={700} fill="#ffe08a" opacity={0.35 * ouro} filter="url(#nev2)" />}
    <rect x={-200} y={990} width={2320} height={300} fill={mixCor("#d6c9b3", "#e8cf96", ouro)} />
    <path d="M-200 990 L2120 990" stroke={L} strokeWidth={4} opacity={0.4} />
    {/* poeira de luz */}
    {Array.from({ length: 14 }, (_, i) => {
      const t = (a * 0.07 + i * 0.131) % 1;
      const x = 760 + (i % 4) * 190 + Math.sin(a * 0.8 + i) * 40, y = 980 - t * 900;
      return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={3 + (i % 3)} fill={ouro > 0.5 ? "#fff3b8" : "#fffaf0"} opacity={(0.5 + 0.3 * ouro) * Math.sin(Math.PI * t)} />;
    })}
  </g>
);
/** ovelha sem terno, de joelhos, com o coração no peito (os cascos seguram o coração por cima) */
const ovelhaCoracao = (a: number, o: { x?: number; expr?: "doce" | "triste" | "chora" | "reza" | "feliz" | "ri" | "surpresa"; olho?: Pt; ergue?: number; lagrima?: number; coracao?: boolean; ouro?: number; incl?: number; maos?: [Pt, Pt]; pulso?: number }) => {
  const er = o.ergue ?? 0;
  const cy = -104 - 40 * er;
  const maos = o.maos ?? [[-58, cy + 8], [58, cy + 8]];
  return (
    <g filter="url(#t2)">
      <Ov id="ov6f" a={a} k={2} x={o.x ?? OVX} y={OVY} s={OVS} ss={[1, resp(a, 2.6, 0.014)]} sentada expr={o.expr ?? "doce"} olho={o.olho ?? [8, -10]} incl={o.incl ?? 0}
        lagrima={o.lagrima ?? 0} orelha={0.35} maoE={maos[0]} maoD={maos[1]}
        objFrente={o.coracao !== false ? <g transform={`translate(${(6 * er).toFixed(1)} ${cy.toFixed(1)})`}><CoracaoKintsugi s={0.4} ouro={o.ouro ?? 0} pulso={o.pulso ?? 0} /></g> : undefined} />
    </g>
  );
};
const batida = (a: number, ts: number[]) => Math.min(1, pulso(a, ts, 9));

// ---- P12 "E tem uma oferta que Deus nunca recusa." (abre do coração para a ovelha de joelhos)
const cenaOferta = (a: number) => (
  <V>
    <FundoFinal a={a} ouro={0} />
    {ovelhaCoracao(a, {
      expr: a < M.nunca - 0.1 ? "triste" : "doce", olho: a < M.nunca - 0.1 ? [0, 10] : [18, -18], incl: a < M.nunca ? 6 : -4,
      ergue: ir(a, M.oferta - 0.1, M.oferta + 0.35, 0, 0.5, Easing.out(Easing.back(1.5))) * (1 - 0.4 * k01(a, M.recusa, M.recusa + 0.6)),
      pulso: batida(a, [M.oferta, M.recusa + 0.1]),
    })}
  </V>
);
// ---- P13 "Salmo cinquenta e um:" — close, lágrima
const cenaSalmo = (a: number) => (
  <V>
    <FundoFinal a={a} ouro={0} />
    {ovelhaCoracao(a, { expr: "chora", lagrima: ir(a, M.salmo, M.salmo + 0.9, 0, 0.7), olho: [4, 6], incl: 8, ergue: 0.25, pulso: batida(a, [M.salmo + 0.3, M.um2 - 0.4]) })}
  </V>
);
// ---- P14 "um coração quebrantado tu não desprezarás." — Jesus chega e recebe o coração: ACEITA (dourado vivo)
const JFX = 1330, JFS = 1.62;
const PASSE0 = M.despr - 0.04, PASSE1 = M.despr + 0.46; // o coração vai das mãos dela às dele
const ACEITA = PASSE1;
const ouroF = (a: number) => ir(a, ACEITA - 0.05, ACEITA + 0.55, 0, 1, Easing.out(Easing.quad));
const maosJesus: Pt[] = [[-150, -168], [-84, -176]];
const ptJesus = (x: number): Pt => [x + ((maosJesus[0][0] + maosJesus[1][0]) / 2) * JFS + 6, JY - 4 + ((maosJesus[0][1] + maosJesus[1][1]) / 2) * JFS - 20];
const ptOvelha = (er: number): Pt => [OVX + 6 * er * OVS, OVY + (-104 - 40 * er) * OVS];
const cenaRecebe = (a: number) => {
  const jx = a < M.coracaoF + 0.6 ? ir(a, M.um2 - 0.1, M.coracaoF + 0.6, 2160, JFX, Easing.out(Easing.quad)) : JFX;
  const anda = a < M.coracaoF + 0.6 ? Math.abs(Math.sin(a * 7)) : 0;
  const estende = k01(a, M.quebrantado, M.tu + 0.1);
  const er = ir(a, M.tu - 0.1, M.despr - 0.04, 0.2, 1, Easing.out(Easing.back(1.4)));
  const passou = a >= PASSE1;
  const viaja = a >= PASSE0 && a < PASSE1;
  const ouro = ouroF(a);
  const pO = ptOvelha(er), pJ = ptJesus(jx);
  const [hx, hy] = arco(a, PASSE0, PASSE1, pO, pJ, 120, Easing.inOut(Easing.cubic));
  const hs = 0.4 * OVS * (viaja ? lerp(1, 0.92, k01(a, PASSE0, PASSE1)) : 1);
  const jesusExpr = a < M.tu ? "calmo" : a < ACEITA ? "sorri" : "sorri";
  return (
    <V>
      <FundoFinal a={a} ouro={ouro} />
      {ovelhaCoracao(a, {
        expr: a < M.tu ? "triste" : a < ACEITA + 0.25 ? "chora" : "feliz", lagrima: a < ACEITA + 0.25 ? 0.5 : ir(a, ACEITA + 0.25, ACEITA + 1, 0.5, 0.2),
        olho: [24, a < ACEITA ? -14 : -18], incl: -4, ergue: er, coracao: !viaja && !passou, ouro: 0, pulso: batida(a, [M.coracaoF + 0.05, M.quebrantado + 0.3]),
        maos: viaja || passou ? [[-60 + 20 * k01(a, PASSE1, PASSE1 + 0.4), -180], [60 - 20 * k01(a, PASSE1, PASSE1 + 0.4), -180]] : undefined,
      })}
      <g filter="url(#t2)">
        <Ps id="jf6" a={a} k={2} {...JESUS2} x={jx} y={JY - anda * 8} s={JFS} expr={jesusExpr} olho={[-26, 10]} vira={-0.55} incl={lerp(0, -10, estende)}
          maoE={[lerp(-70, maosJesus[0][0], estende), lerp(-130, maosJesus[0][1], estende)]} maoD={[lerp(70, maosJesus[1][0], estende), lerp(-130, maosJesus[1][1], estende)]} />
      </g>
      {(viaja || passou) && (
        <g transform={`translate(${(viaja ? hx : pJ[0]).toFixed(1)} ${(viaja ? hy : pJ[1] + 2 * Math.sin(a * 2)).toFixed(1)})`}>
          <CoracaoKintsugi s={hs} ouro={ouro} pulso={passou ? 0.5 + 0.5 * Math.sin(a * 5) : 0} />
        </g>
      )}
      {passou && <Brilhos a={a} pts={[[pJ[0] - 120, pJ[1] - 110, 20], [pJ[0] + 110, pJ[1] - 70, 16], [pJ[0] - 40, pJ[1] - 190, 14], [pJ[0] + 60, pJ[1] + 90, 12]]} cor="#fff3b8" />}
      {a >= ACEITA && a < ACEITA + 2 / 30 && <rect x={-200} y={-200} width={2320} height={1480} fill="#fff4cc" opacity={0.45} />}
    </V>
  );
};

// ================================================================== F2 · o envelope perfeito se desfaz → a cruz → Ef 5:2
const OV2X = 640;
const cenaPerfeita = (a: number) => {
  const d = ir(a, M.perfeita - 0.02, M.perfeita + 1.05, 0, 1, (x) => x);
  const brilha = 0.4 + 0.25 * Math.sin(a * 6);
  const nega = a > M.precisa - 0.1 && a < M.perfeita ? Math.sin((a - M.precisa) * 10) * 0.25 : 0;
  const alivio = a > M.perfeita + 0.3;
  const envMao: Pt = [OV2X + 118, OVY - 222];
  return (
    <V>
      <FundoFinal a={a} ouro={1} />
      <g filter="url(#t2)">
        <Ov id="ov6g" a={a} k={2} x={OV2X} y={OVY} s={2.1} ss={[1, resp(a)]} expr={a < M.perfeita ? "medo" : alivio ? "ri" : "surpresa"} reacao={a > M.perfeita && !alivio}
          olho={a < M.perfeita ? [24, -6] : [14, -24]} maoE={a < M.perfeita + 0.2 ? [20, -106] : [-60, -150]} maoD={a < M.perfeita + 0.2 ? [92, -106] : [60, -150]} />
      </g>
      <g transform={`translate(${envMao[0]} ${(envMao[1] - 6 * Math.sin(a * 3)).toFixed(1)}) rotate(${(-4 + 3 * Math.sin(a * 2)).toFixed(1)})`}>
        <EnvelopeOferta6 s={0.8} laco={ir(a, T.F2 - 0.1, M.voce + 0.3, 0.6, 1)} desfaz={d} brilho={d < 0.1 ? brilha : 0} />
      </g>
      {d < 0.1 && <Brilhos a={a} pts={[[envMao[0] - 150, envMao[1] - 120, 14], [envMao[0] + 160, envMao[1] - 80, 12]]} />}
      <g filter="url(#t2)">
        <Ps id="jf6" a={a} k={2} {...JESUS2} x={1460} y={JY} s={1.6} expr="sorri" olho={[-26, 6]} vira={-0.5 + nega} incl={-4}
          maoE={[-36, -146]} maoD={[36, -146]} frente={<g transform="translate(0 -150)"><CoracaoKintsugi s={0.36} ouro={1} pulso={0.5 + 0.5 * Math.sin(a * 5)} /></g>} />
      </g>
    </V>
  );
};
const cenaCruz = (a: number, fase: 1 | 2) => (
  <V>
    <ColinaCruz a={a} sol={fase === 1 ? ir(a, M.ela - 0.1, M.jesusF, 0, 0.25) : ir(a, M.jesusF - 0.1, M.deusF2 + 0.4, 0.25, 1)}
      ouro={fase === 1 ? 0 : ir(a, M.deuF - 0.15, M.oferta2 + 0.5, 0, 1)} luzes={fase === 1 ? ir(a, M.ela - 0.1, M.porVoce + 0.4, 0, 1, (x) => x) : 0} />
  </V>
);
/** P18 "Efésios cinco, dois.": no dourado, Jesus devolve o coração inteiro dourado; ela abraça; a mão dele na cabeça dela */
const cenaDevolve = (a: number) => {
  const OX = 900, JX2 = 1360;
  const dev = k01(a, M.efesios - 0.1, M.efesios + 0.45);
  const abraca = a > M.efesios + 0.45;
  return (
    <V>
      <FundoFinal a={a} ouro={1} />
      <g filter="url(#t2)">
        <Ps id="jf6" a={a} k={2} {...JESUS2} x={JX2} y={JY} s={1.62} expr="sorri" olho={[-26, 10]} vira={-0.55} incl={-6}
          maoE={abraca ? [-170, -230] : [lerp(-120, -170, dev), lerp(-180, -200, dev)]} maoD={[60, -150]} />
      </g>
      <g filter="url(#t2)">
        <Ov id="ov6g" a={a} k={2} x={OX} y={OVY} s={2.1} ss={[1, resp(a, 2.4, 0.016)]} expr={abraca ? "ri" : "doce"} olho={[22, -16]} incl={abraca ? -6 + 2 * Math.sin(a * 2) : 0} orelha={abraca ? 0.3 : 0}
          maoE={[-40, -120]} maoD={[40, -120]}
          objPeito={<g transform={`translate(${lerp(120, 0, dev).toFixed(1)} ${lerp(-150, -112, dev).toFixed(1)})`}><CoracaoKintsugi s={0.36} ouro={1} pulso={0.5 + 0.5 * Math.sin(a * 4)} /></g>} />
      </g>
      <Brilhos a={a} pts={[[OX - 160, 520, 16], [OX + 170, 470, 14], [JX2 + 80, 360, 16], [1100, 300, 12]]} cor="#fff3b8" />
    </V>
  );
};


// ================================================================== F2b · Rm 12:1 — a oferta é você inteiro; teu domingo e tua segunda-feira
const INX = 960, INY = 1000, INS = 2.25;
const ABRE = M.inteiro - 0.06;
const cenaInteiro = (a: number) => {
  const abre = c01(acao(a, ABRE, 0, 1, { prep: 0.2, dur: 0.18, recuo: 0.06, sobra: 0.1, assenta: 0.4 }));
  const funde = k01(a, ABRE - 0.05, ABRE + 0.35); // o coração entra no peito
  const anel = k01(a, ABRE, ABRE + 1.2);
  const sobe = ir(a, T.F2b - 0.1, M.agora, 0, 1, Easing.out(Easing.cubic));
  const fecha = a < M.agora + 0.2;
  const maoE: Pt = [lerp(-48, -150, abre), lerp(-150, -250, abre)];
  const maoD: Pt = [lerp(48, 150, abre), lerp(-150, -250, abre)];
  return (
    <V>
      <FundoFinal a={a} ouro={1} />
      {/* raios girando devagar atrás dela */}
      <g transform={`translate(${INX} ${INY - 300}) rotate(${(a * 6).toFixed(1)})`} opacity={0.35 + 0.25 * abre}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M-40 0 L40 0 L0 -900 Z" transform={`rotate(${i * 30})`} fill="#fff1b8" filter="url(#bri2)" />)}
      </g>
      <circle cx={INX} cy={INY - 300} r={lerp(240, 460, sobe) + 40 * abre} fill="#ffe08a" opacity={0.42} filter="url(#nev2)" />
      {anel > 0 && anel < 1 && <circle cx={INX} cy={INY - 290} r={120 + 900 * Easing.out(Easing.cubic)(anel)} fill="none" stroke={OURO_VIVO6} strokeWidth={26 * (1 - anel)} opacity={0.9 * (1 - anel)} filter="url(#bri2)" />}
      <g filter="url(#t2)">
        <Ov id="ov6i" a={a} k={2} x={INX} y={INY - 14 * Math.sin(a * 1.8) * abre} s={INS} ss={[1 + 0.03 * pulso(a, [ABRE + 0.18], 5), resp(a, 2.4, 0.016)]}
          expr={fecha ? "reza" : abre > 0.5 ? "ri" : "doce"} olho={[0, -18]} incl={abre > 0.5 ? 3 * Math.sin(a * 2) : 0} orelha={0.3 + 0.3 * abre}
          maoE={maoE} maoD={maoD}
          objPeito={funde < 1 ? <g transform={`translate(0 ${lerp(-120, -96, funde).toFixed(1)}) scale(${lerp(1, 0.55, funde).toFixed(2)})`} opacity={1 - funde}><CoracaoKintsugi s={0.38} ouro={1} pulso={0.5 + 0.5 * Math.sin(a * 5)} /></g> : undefined} />
      </g>
      {/* o brilho do coração fica no peito dela */}
      <circle cx={INX} cy={INY - 100 * INS} r={60 + 30 * funde + 6 * Math.sin(a * 5)} fill="#fff1b8" opacity={0.55 * funde} filter="url(#bri2)" />
      <Brilhos a={a} pts={[[INX - 330, 380, 18], [INX + 340, 330, 16], [INX - 200, 220, 12], [INX + 230, 560, 12]]} cor="#fff3b8" />
      <Coracoes a={a} t0={ABRE + 0.25} x={INX} y={INY - 520} n={7} alt={460} s={0.6} />
    </V>
  );
};
/** "Teu domingo, e também a tua segunda-feira.": calendário na parede; a folha DOM é arrancada e aparece SEG */
const CAL6X = 1150, CAL6Y = 440;
const VIRA6 = M.tambem - 0.04;
const cenaCalendario = (a: number) => {
  const arrancou = a >= VIRA6;
  const aponta = k01(a, M.domingo - 0.2, M.domingo + 0.1);
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#f3dfb8" />
      <circle cx={CAL6X} cy={CAL6Y} r={520} fill="#fff6dc" opacity={0.7} filter="url(#nev2)" />
      <rect x={-200} y={880} width={2320} height={400} fill="#d9b98c" />
      <path d="M-200 880 L2120 880" stroke={L} strokeWidth={5} opacity={0.6} />
      <g transform={`translate(${CAL6X} ${CAL6Y}) rotate(${balanco(a, [VIRA6], 3, 4, 5).toFixed(2)}) scale(1.35)`} filter="url(#t2)">
        <path d="M0 -206 L0 -186" stroke={L} strokeWidth={4} />
        <circle cx={0} cy={-210} r={8} fill={L} />
        <CalendarioSemana dia={arrancou ? "SEG" : "DOM"} vermelho={!arrancou} />
      </g>
      {arrancou && a < VIRA6 + 0.8 && (() => {
        const [x, y, g] = arco(a, VIRA6, VIRA6 + 0.8, [CAL6X, CAL6Y + 10], [CAL6X + 640, CAL6Y + 760], 260, Easing.out(Easing.quad));
        return <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a - VIRA6) * 420 + g * 0.1).toFixed(1)}) scale(${(1.35 * (1 - (a - VIRA6) * 0.3)).toFixed(3)})`} filter="url(#t2)"><FolhaCal dia="DOM" vermelho /></g>;
      })()}
      {arrancou && <Brilhos a={a} pts={[[CAL6X - 230, CAL6Y - 220, 14], [CAL6X + 240, CAL6Y - 180, 12]]} />}
      <g filter="url(#t2)">
        <Ov id="ov6c" a={a} k={3} x={560} y={985} s={1.75} ss={amassa(a, [VIRA6 + 0.05], 0.06)} expr={arrancou ? "ri" : "feliz"} olho={[26, -16]} incl={arrancou ? -6 : -2}
          maoE={[-60, -150]} maoD={[lerp(50, 120, aponta), lerp(-150, -250, aponta)]} reacao={arrancou && a < VIRA6 + 0.3} />
      </g>
    </V>
  );
};
/** a segunda-feira na rua: a mão que estava fechada no bolso (parte 5) agora se abre: pão na tigela do órfão, a viúva sorri */
const PAO0 = M.segundaF - 0.12, PAO1 = M.segundaF + 0.22;
const OTRX = 1300, OTRY = 960, OTRS = 1.3;
const TIGELA6: Pt = [1060 + 70 * 0.82 + 2, 945 - 236 * 0.82 - 6];
const cenaRuaAjuda = (a: number) => {
  const est = ir(a, M.segundaF - 0.42, PAO0, 0, 1, Easing.out(Easing.back(1.4)));
  const mao: Pt = [lerp(-70, -128, est), lerp(-140, -196, est)];
  const maoW: Pt = [OTRX + mao[0] * OTRS, OTRY + (mao[1] - 10) * OTRS];
  const caiu = a >= PAO1;
  const [px, py, pg] = arco(a, PAO0, PAO1, maoW, [TIGELA6[0], TIGELA6[1] - 12], 70, Easing.in(Easing.quad));
  const feliz = a > PAO1 + 0.05;
  return (
    <V>
      <RuaCinza a={a} calor={ir(a, PAO1 - 0.1, PAO1 + 0.9, 0.15, 0.75)} cx={1060} cy={640} />
      <g filter="url(#t2)">
        <Ps id="r6v" a={a} k={3} x={840} y={850} s={1.15} rot={-3} {...VIUVA5} expr={feliz ? "sorri" : "calmo"} olho={[24, -6]} incl={feliz ? -8 : -5}
          maoE={[-76, -110]} objE={<Bengala5 />} maoD={feliz ? [70, -190] : [60, -150]} />
        <Ps id="r6c" a={a} k={5} x={1060} y={945} s={0.82} {...ORFAO5} expr={feliz ? "sorri" : "espanto"} olho={[24, -14]} incl={feliz ? -6 : -2}
          maoE={[-40, -150]} maoD={[70, -236]} objD={<g><Tigela />{caiu && <g transform="translate(4 -16) scale(0.9)"><Pao2 /></g>}</g>} frente={<Remendo />} />
        <OT id="r6ot" a={a} k={2} x={OTRX} y={OTRY} s={OTRS} ss={amassa(a, [PAO1], 0.05)} expr={feliz ? "ri" : "doce"} vira={-0.6} olho={[-26, 8]} incl={-8 * est}
          maoE={mao} maoD={[60, -150]} objE={a < PAO0 ? <Pao2 /> : undefined} />
      </g>
      {a >= PAO0 && !caiu && <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(pg * 0.4).toFixed(1)}) scale(${OTRS})`} filter="url(#t2)"><Pao2 /></g>}
      {feliz && <Brilhos a={a} pts={[[TIGELA6[0] - 60, TIGELA6[1] - 70, 14], [TIGELA6[0] + 70, TIGELA6[1] - 40, 12], [880, 560, 12], [OTRX, 640, 12]]} />}
      <Coracoes a={a} t0={PAO1 + 0.15} x={1000} y={620} n={5} alt={300} s={0.45} />
    </V>
  );
};

// ================================================================== F3 · porta da igreja: manda o vídeo
const OTX = 600, OTY = 985, OTS = 1.75;
const AMX0 = 1760, AMX = 1340, AMY = 985, AMS = 1.68;
const TOQUE = M.manda + 0.02;
const VOO0 = M.manda + 0.1, VOO1 = M.video + 0.1;
const NOTIF = VOO1 + 0.02;
const OLHA_CEL = NOTIF + 0.12, OLHA_ENV = M.antes - 0.05, PENSA = M.proxima + 0.1;
const celOT: Pt = [OTX + 50 * OTS, OTY - 138 * OTS];
const celAM: Pt = [AMX - 58 * AMS, AMY - 150 * AMS];
const envAM: Pt = [AMX + 78 * AMS, AMY - 124 * AMS];
const cenaEnvio = (a: number) => {
  const amx = a < NOTIF ? ir(a, T.F3 - 0.12, NOTIF, AMX0, AMX, Easing.out(Easing.quad)) : AMX;
  const anda = a < NOTIF - 0.05 ? Math.abs(Math.sin(a * 7.5)) : 0;
  const [ax, ay, ag] = arco(a, VOO0, VOO1, [celOT[0] + 20, celOT[1] - 40], [celAM[0] + (amx - AMX), celAM[1] - 30], 180, Easing.inOut(Easing.quad));
  const olhaCel = a >= OLHA_CEL && a < OLHA_ENV;
  const olhaEnv = a >= OLHA_ENV && a < PENSA;
  const pensa = a >= PENSA;
  const olhoAm: Pt = a < NOTIF ? [-22, -6] : olhaCel ? [-20, 14] : olhaEnv ? [20, 14] : [4, -20];
  const vibra = a > NOTIF && a < NOTIF + 0.3 ? Math.sin(a * 90) * 5 * (1 - (a - NOTIF) / 0.3) : 0;
  const ergueEnv = k01(a, OLHA_ENV - 0.05, OLHA_ENV + 0.2) * (1 - 0.5 * k01(a, PENSA, PENSA + 0.3));
  const enviou = a > TOQUE + 0.05;
  return (
    <V>
      <FachadaIgreja6 a={a} abre={0.35 + 0.05 * Math.sin(a * 1.4)} />
      {/* ovelha de terno (você): toca em enviar, sorri e acompanha */}
      <g filter="url(#t2)">
        <OT id="ot6f" a={a} x={OTX} y={OTY} s={OTS} ss={amassa(a, [TOQUE], 0.05)} expr={!enviou ? "doce" : a < NOTIF ? "ri" : "feliz"} olho={!enviou ? [10, 14] : [24, -6]}
          incl={a > NOTIF + 0.2 ? 4 * Math.sin((a - NOTIF) * 3) : 0} maoE={[lerp(-36, -10, k01(a, TOQUE - 0.2, TOQUE)), lerp(-110, -130, k01(a, TOQUE - 0.2, TOQUE))]} maoD={[50, -138]}
          objD={<g transform="translate(0 -6) rotate(-6)"><Celular6 s={0.62} tela={a < TOQUE + 0.15 ? "video" : "envia"} toque={k01(a, TOQUE, TOQUE + 0.35)} brilho={pulso(a, [TOQUE], 5)} /></g>} />
      </g>
      {a >= VOO0 && a < VOO1 && <g transform={`translate(${ax.toFixed(1)} ${ay.toFixed(1)}) rotate(${(ag + 15).toFixed(1)})`} filter="url(#t2)"><Aviao s={0.32} /></g>}
      {/* amigo (outra ovelha, de cachecol) chega com o envelope; recebe, olha o celular, olha o envelope e para pensando */}
      <g filter="url(#t2)">
        <Em x={amx} y={AMY - anda * 8} s={AMS}>
          <g transform={`scale(${amassa(a, [NOTIF + 0.02], 0.06)[0].toFixed(3)} ${amassa(a, [NOTIF + 0.02], 0.06)[1].toFixed(3)})`}>
            <Ovelha2 id="am6" piscar={pensa ? false : pisca(a, 5)} passo={anda > 0 ? Math.sin(a * 7.5) : 0}
              expr={a < NOTIF ? "feliz" : olhaCel ? "surpresa" : olhaEnv ? "doce" : "doce"} reacao={a > NOTIF && a < NOTIF + 0.3}
              olhar={[olhoAm[0] * 0.16, olhoAm[1] * 0.16]} vira={pensa ? 0 : olhoAm[0] / 40} incl={pensa ? -5 : olhaEnv ? 5 : 0}
              maoE={[-58 + vibra * 0.2, -150 + vibra * 0.4]} maoD={[72, -96 - 40 * ergueEnv]}
              objPeito={<Cachecol6 />}
              objE={<g transform={`translate(0 -8) rotate(${(8 + vibra).toFixed(1)})`}><Celular6 s={0.6} tela={a > NOTIF ? "notif" : "video"} brilho={pulso(a, [NOTIF], 4)} /></g>}
              objD={<g transform="translate(4 -10) rotate(8) scale(0.4)"><EnvelopeOferta6 /></g>} />
          </g>
        </Em>
      </g>
      {a > NOTIF && <g transform={`translate(${(celAM[0] - 30).toFixed(0)} ${(celAM[1] - 70).toFixed(0)})`}><Notificacao6 k={mola(a, NOTIF, { damping: 11, stiffness: 260 }) * (1 - k01(a, OLHA_ENV, OLHA_ENV + 0.25))} /></g>}
      {pensa && (
        <g fontFamily={FONTE.titulo} fill={L}>
          {[0, 1, 2].map((i) => <circle key={i} cx={AMX + 40 + i * 34} cy={AMY - 400 * AMS / 1.68 - 10 - i * 26} r={9 + i * 4} fill="#fffaf0" stroke={L} strokeWidth={4} opacity={k01(a, PENSA + i * 0.12, PENSA + i * 0.12 + 0.1)} />)}
        </g>
      )}
    </V>
  );
};
/** câmera do F3: começa nela, segue o aviãozinho, encosta no amigo e mergulha no envelope (transição do loop) */
const camEnvio = (a: number): Cam3 => {
  const base = a < VOO0 ? camEntre(a, T.F3 - 0.12, VOO0, [1.12, 820, 560], [1.14, 860, 560])
    : a < VOO1 + 0.15 ? camEntre(a, VOO0, VOO1 + 0.15, [1.14, 860, 560], [1.2, 1180, 580], Easing.inOut(Easing.cubic))
    : camEntre(a, VOO1 + 0.15, T_LOOP, [1.2, 1180, 580], [1.34, 1290, 640]);
  if (a < T_LOOP) return base;
  const k = Easing.in(Easing.cubic)(k01(a, T_LOOP, T_Q0));
  const c = camEntre(T_LOOP, VOO1 + 0.15, T_LOOP, [1.2, 1180, 580], [1.34, 1290, 640]);
  return [lerp(c[0], 9, k), lerp(c[1], envAM[0], Math.min(1, k * 1.6)), lerp(c[2], envAM[1], Math.min(1, k * 1.6))];
};

// ================================================================== LOOP · envelope em tela cheia sai voando e revela o quadro 0
const hudLoop = (a: number) => {
  const k = k01(a, T_Q0, T_Q0 + 0.32);
  const e = Easing.in(Easing.cubic)(k);
  const s = lerp(7.2, 0.2, e), x = lerp(960, 1820, e), y = lerp(560, -80, e), r = lerp(8, -40, e);
  return (
    <H>
      {k < 1 && <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`} opacity={1 - k01(a, T_Q0 + 0.26, T_Q0 + 0.32)}><EnvelopeOferta6 s={s} /></g>}
      <TituloQuadro0 k={ir(a, T_Q0 + 0.12, DUR - 0.08, 0, 1, Easing.out(Easing.cubic))} />
    </H>
  );
};

// ================================================================== planos
export const PLANOS_6: Plano[] = [
  // 1 · O1 "Então Deus quer o teu dinheiro?": o comentário (figurinha de resposta do Instagram) salta e é digitado;
  //     o saco de dinheiro cai em arco ao lado da ovelha de terno, que abraça o envelope. "Não.": carimbo NÃO em cima do comentário (golpe)
  {
    de: INICIO,
    cam: camGolpe(M.nao, T.O2, [1.0, 960, 540], [1.03, 960, 520], [1.1, 940, 470], [1.08, 950, 480], INICIO),
    cena: (a) => cenaObjecao(a),
    tremor: (a) => somaT(tremor(a, [M.nao + 0.02], 22, 0.5), tremor(a, [POUSO_SACO], 6, 0.2)),
  },
  // 2 · O2 "Jesus sentou na frente do cofre do templo.": chicote para o pátio quente; Jesus senta à direita; a câmera corre até os cofres-trombeta
  {
    de: M.jesus - 0.12,
    cam: chicote(M.jesus - 0.12, (a) => (a < M.cofre - 0.1 ? camEntre(a, M.jesus - 0.12, M.cofre - 0.1, [1.12, 1380, 560], [1.16, 1360, 560]) : camEntre(a, M.cofre - 0.1, M.templo + 0.3, [1.16, 1360, 560], [1.22, 980, 590], Easing.inOut(Easing.cubic))), -520),
    filtro: borrao(M.jesus - 0.12),
    cena: (a) => cenaSentou(a),
  },
  // 3 · "Os ricos davam muito.": dois ricos de roupa chique se exibem e despejam os sacos (moedas tilintando); Jesus observa da direita
  { de: M.os - 0.1, cam: push(1.22, 1.28, 900, 600, 960, 590), cena: (a) => cenaRicos(a) },
  // 4 · "Aí chegou uma viúva…": os ricos saem se achando (um olha ela de cima); a velhinha de xale chega devagar e abre a mão: 2 moedinhas
  { de: M.ai - 0.06, cam: (a) => camEntre(a, M.ai - 0.06, M.moedinhas, [1.3, 760, 640], [1.5, 700, 640]), cena: (a) => cenaViuva(a) },
  // 5 · "…duas moedinhas.": close no bocal: as duas moedinhas caem, uma de cada vez, brilhando
  { de: M.duas - 0.12, cam: (a) => camEntre(a, M.duas - 0.12, M.e, [2.0, 700, 620], [2.15, 712, 630]), cena: (a) => cenaMoedinhas(a) },
  // 6 · "E ele disse:": dois planos num: Jesus se inclina e sorri pra ela; ela vira e olha pra ele (interação)
  { de: M.e - 0.08, cam: (a) => camEntre(a, M.e - 0.08, T.J2, [1.2, 1100, 580], [1.26, 1160, 580]), cena: (a) => cenaNota(a) },
  // 7 · J2 "Essa viúva pobre…": Jesus FALA (boca sincronizada), mão aberta pra ela
  { de: T.J2 - 0.12, cam: (a) => camEntre(a, T.J2 - 0.12, M.deu, [1.7, 1440, 620], [1.82, 1470, 610]), cena: (a) => cenaJesusFala(a) },
  // 8 · "…deu mais do que todos.": a balança sobe do chão; os sacos dos ricos de um lado, as 2 moedinhas do outro: DESCE do lado das moedinhas (golpe em "mais")
  {
    de: M.deu - 0.12,
    cam: camGolpe(M.mais + 0.12, T.O3, [1.04, 980, 560], [1.06, 990, 560], [1.12, 1040, 540], [1.1, 1030, 545], M.deu - 0.12),
    cena: (a) => cenaBalanca(a),
    tremor: (a) => tremor(a, [M.mais + 0.12], 16, 0.42),
  },
  // 9 · J3 "Porque todos deram do que sobrava.": chicote de volta ao pátio; Jesus fala; atrás dos ricos sobe a MONTANHA de sacos que ficou em casa
  {
    de: T.J3 - 0.12,
    cam: chicote(T.J3 - 0.12, (a) => camEntre(a, T.J3 - 0.12, M.mas, [1.0, 960, 540], [1.1, 860, 520]), 460),
    filtro: borrao(T.J3 - 0.12),
    cena: (a) => cenaSobrava(a),
  },
  // 10 · "Mas ela, da sua pobreza,": dois-planos terno: a viúva vira a bolsinha do avesso (vazia); Jesus se inclina e fala olhando nos olhos dela
  { de: M.mas - 0.12, cam: (a) => camEntre(a, M.mas - 0.12, M.tudo - 0.3, [1.15, 1250, 600], [1.24, 1240, 590]), cena: (a) => cenaTernura(a) },
  // 11 · "…deu tudo o que tinha.": a câmera chega mais perto; ela sorri com a bolsinha vazia; luz quente entre os dois
  { de: M.tudo - 0.3, cam: (a) => camEntre(a, M.tudo - 0.3, T.O3, [1.45, 1260, 560], [1.56, 1250, 550]), cena: (a) => cenaTernura(a) },
  // 12 · O3 "Marcos doze, quarenta e três.": a câmera chega nas moedinhas brilhando; a viúva agradece, Jesus acena com a cabeça
  {
    de: T.O3 - 0.1, cam: (a) => camEntre(a, T.O3 - 0.1, M.ele, [1.1, 1030, 545], [1.24, 1060, 560]), cena: (a) => cenaBalanca(a, { viuvaOlha: 1 }),
    hud: () => <H><Carimbo texto="MC 12:43" de={Math.round(M.marcos * 30)} x={1650} y={150} /></H>,
  },
  // 13 · "Ele não conta o valor.": a calculadora cai; os números sobem; "R$" RISCADO no "valor". A ovelha de terno assusta
  { de: M.ele - 0.12, cam: (a) => camEntre(a, M.ele - 0.12, M.conta2, [1.0, 960, 540], [1.08, 1060, 520]), cena: (a) => cenaCalc(a), tremor: (a) => tremor(a, [M.valor + 0.05], 8, 0.25) },
  // 14 · "Conta o coração.": close no visor: embaralha e mostra um CORAÇÃO; a câmera mergulha nele (vira o coração do envelope no próximo plano)
  {
    de: M.conta2 - 0.12,
    cam: (a) => (a < M.coracao + 0.3 ? camEntre(a, M.conta2 - 0.12, M.coracao + 0.3, [2.0, CALC_X, CALC_Y - 160], [2.3, CALC_X, CALC_Y - 190]) : camEntre(a, M.coracao + 0.3, T.O4 - 0.1, [2.3, CALC_X, CALC_Y - 190], [6.5, CALC_X - 4, CALC_Y - 200], Easing.in(Easing.cubic))),
    cena: (a) => cenaCalc(a),
  },
  // 15 · O4 "Segunda Coríntios nove, sete:": do coraçãozinho do visor para o coração do envelope: a câmera abre na igreja; a ovelha de terno vai ao altar feliz; carimbo 2CO 9:7
  {
    de: T.O4 - 0.1,
    cam: (a) => { const k = Easing.out(Easing.cubic)(k01(a, T.O4 - 0.1, M.sete)); const e = envMaoO4(a); return [lerp(3.0, 1.1, k) * (a > M.sete ? 1 + 0.02 * k01(a, M.sete, M.deusO4) : 1), lerp(e[0], 1010, k), lerp(e[1], 560, k)]; },
    cena: (a) => cenaO4(a),
    hud: () => <H><Carimbo texto="2CO 9:7" de={Math.round(M.segunda * 30)} x={1650} y={150} /></H>,
  },
  // 16 · "Deus ama quem dá com alegria.": ela ergue o envelope, joga em arco na salva (boing); o coraçãozinho do envelope PULA de alegria
  {
    de: M.deusO4 - 0.1,
    cam: camGolpe(POUSA, M.naoC - 0.1, [1.15, 1060, 560], [1.22, 1120, 540], [1.3, 1150, 520], [1.26, 1130, 530], M.deusO4 - 0.1),
    cena: (a) => cenaO4(a),
    tremor: (a) => tremor(a, [POUSA], 5, 0.2),
  },
  // 17 · "Não com culpa. Não com medo.": close: as etiquetas cinzas CULPA e MEDO tentam empurrar a mão dela; cada uma é riscada e cai; ela sorri
  {
    de: M.naoC - 0.1, cam: (a) => camEntre(a, M.naoC - 0.1, T.F1 - 0.1, [1.5, 1080, 580], [1.62, 1090, 570]), cena: (a) => cenaO4(a),
    tremor: (a) => tremor(a, [M.culpa + 0.05, M.medo + 0.05], 6, 0.2),
  },
  // 18 · F1 "E tem uma oferta que Deus nunca recusa.": do coração para trás: a ovelha SEM terno, de joelhos, com o coração rachado (kintsugi) nas mãos
  {
    de: T.F1 - 0.1,
    cam: (a) => (a < M.deusF ? camEntre(a, T.F1 - 0.1, M.deusF, [3.6, OVX, OVY - 128 * OVS], [1.3, 880, 640], Easing.out(Easing.cubic)) : camEntre(a, M.deusF, M.salmo, [1.3, 880, 640], [1.38, 900, 620])),
    cena: (a) => cenaOferta(a),
  },
  // 19 · "Salmo cinquenta e um:": close no rosto e no coração; lágrima; carimbo SL 51:17
  {
    de: M.salmo - 0.1, cam: (a) => camEntre(a, M.salmo - 0.1, M.um2, [1.85, 820, 600], [1.98, 810, 590]), cena: (a) => cenaSalmo(a),
    hud: () => <H><Carimbo texto="SL 51:17" de={Math.round(M.salmo * 30)} x={1650} y={150} /></H>,
  },
  // 20 · "…um coração quebrantado tu não desprezarás.": Jesus chega e estende as duas mãos; ela entrega; ele RECEBE: primeira oferta aceita (dourado vivo)
  { de: M.um2 - 0.1, cam: (a) => camEntre(a, M.um2 - 0.1, T.F2, [1.08, 1020, 560], [1.18, 1040, 540]), cena: (a) => cenaRecebe(a) },
  // 21 · F2 "Você não precisa chegar com a oferta perfeita.": ela estende um envelope perfeito, de laço; Jesus balança a cabeça sorrindo; o envelope se desfaz em luz
  { de: T.F2 - 0.1, cam: (a) => (a < M.perfeita + 0.2 ? camEntre(a, T.F2 - 0.1, M.perfeita + 0.2, [1.04, 960, 560], [1.1, 900, 540]) : camEntre(a, M.perfeita + 0.2, M.ela, [1.1, 900, 540], [1.3, 920, 420], Easing.in(Easing.quad))), cena: (a) => cenaPerfeita(a) },
  // 22 · "Ela já foi entregue por você.": a câmera desce do céu: amanhecer, cruz pequena e distante na colina; as luzinhas do envelope vão até ela
  { de: M.ela - 0.1, cam: (a) => camEntre(a, M.ela - 0.1, M.jesusF, [1.3, 1120, 400], [1.18, 1150, 520], Easing.out(Easing.cubic)), cena: (a) => cenaCruz(a, 1) },
  // 23 · "Jesus se deu como oferta a Deus.": o sol nasce atrás da cruz; luz dourada
  { de: M.jesusF - 0.1, cam: (a) => camEntre(a, M.jesusF - 0.1, M.efesios, [1.18, 1150, 520], [1.55, 1150, 450]), cena: (a) => cenaCruz(a, 2) },
  // 24 · "Efésios cinco, dois.": no dourado, Jesus devolve o coração inteiro dourado; ela abraça; carimbo EF 5:2
  {
    de: M.efesios - 0.1, virada: true, cam: (a) => camEntre(a, M.efesios - 0.1, T.F2b, [1.02, 1080, 560], [1.12, 1100, 540]), cena: (a) => cenaDevolve(a),
    hud: () => <H><Carimbo texto="EF 5:2" de={Math.round(M.efesios * 30)} x={1670} y={150} /></H>,
  },
  // 25 · F2b "Por isso Paulo diz:": a ovelha (sem terno) de pé dentro da luz dourada, olhos fechados, o coração dourado no peito; a luz cresce
  { de: T.F2b - 0.1, cam: (a) => camEntre(a, T.F2b - 0.1, M.agora, [1.02, 960, 560], [1.16, 960, 500]), cena: (a) => cenaInteiro(a) },
  // 26 · "agora a oferta é você inteiro.": mais perto; em "inteiro" ela ABRE os braços, o coração entra no peito e um anel de luz se espalha (golpe)
  {
    de: M.agora - 0.1,
    cam: camGolpe(ABRE + 0.18, M.romanos - 0.1, [1.36, 960, 470], [1.44, 960, 455], [1.24, 960, 480], [1.2, 960, 490], M.agora - 0.1),
    cena: (a) => cenaInteiro(a),
    tremor: (a) => tremor(a, [ABRE + 0.18], 8, 0.3),
  },
  // 27 · "Romanos doze, um.": a câmera abre; corações sobem; carimbo RM 12:1
  {
    de: M.romanos - 0.1, cam: (a) => camEntre(a, M.romanos - 0.1, M.teu, [1.16, 960, 500], [1.0, 960, 540], Easing.out(Easing.quad)), cena: (a) => cenaInteiro(a),
    hud: () => <H><Carimbo texto="RM 12:1" de={Math.round(M.romanos * 30)} x={1650} y={150} /></H>,
  },
  // 28 · "Teu domingo, e também…": chicote para o calendário DOM (vermelho); ela aponta; em "também" a folha é ARRANCADA: SEG
  {
    de: M.teu - 0.1,
    cam: chicote(M.teu - 0.1, (a) => camEntre(a, M.teu - 0.1, M.segundaF - 0.4, [1.2, 1000, 520], [1.3, 1050, 500]), 440),
    filtro: borrao(M.teu - 0.1),
    cena: (a) => cenaCalendario(a),
  },
  // 29 · "…a tua segunda-feira.": a rua cinza da parte 5, ao contrário: a ovelha de terno agora ABRE a mão e põe o pão na tigela do órfão; a viúva sorri; a rua esquenta
  {
    de: M.segundaF - 0.4,
    cam: chicote(M.segundaF - 0.4, (a) => camEntre(a, M.segundaF - 0.4, T.F3, [1.32, 1060, 620], [1.42, 1080, 630]), -440),
    filtro: borrao(M.segundaF - 0.4),
    cena: (a) => cenaRuaAjuda(a),
  },
  // 30 · F3 "Manda esse vídeo pra alguém antes da próxima oferta.": na porta da igreja, a ovelha de terno manda o vídeo; o amigo chega com o envelope,
  //      recebe, olha o celular, olha o envelope e para pensando. A câmera mergulha no envelope (começo do loop)
  { de: T.F3 - 0.12, cam: camEnvio, cena: (a) => cenaEnvio(a) },
  // 31 · LOOP: o envelope em tela cheia sai voando e revela o quadro 0 (CenaQuadro0 + TituloQuadro0), que emenda no começo do vídeo
  { de: T_Q0, cam: () => CAM_Q0, cena: (a) => <CenaQuadro0 t={a - DUR} />, hud: (a) => hudLoop(a) },
];

export const APOIO_6: Ap[] = [
  { t: M.entao - 0.1, txt: "DEUS QUER O TEU *DINHEIRO*?" },
  { t: M.nao - 0.08, txt: "*NÃO.*" },
  { t: M.jesus - 0.1, txt: "JESUS NA FRENTE DO *COFRE*" },
  { t: M.os - 0.1, txt: "OS RICOS DAVAM *MUITO*" },
  { t: M.ai - 0.1, txt: "UMA VIÚVA: *DUAS MOEDINHAS*" },
  { t: M.essa - 0.1, txt: "“ELA DEU *MAIS* DO QUE TODOS”" },
  { t: M.porque - 0.1, txt: "TODOS DERAM *O QUE SOBRAVA*" },
  { t: M.mas - 0.1, txt: "ELA DEU *TUDO* O QUE TINHA" },
  { t: M.marcos - 0.1, txt: "TÁ ESCRITO: *MC 12:43*" },
  { t: M.ele - 0.1, txt: "NÃO CONTA O *VALOR*" },
  { t: M.conta2 - 0.1, txt: "CONTA O *CORAÇÃO*" },
  { t: M.segunda - 0.1, txt: "TÁ ESCRITO: *2CO 9:7*" },
  { t: M.deusO4 - 0.1, txt: "DEUS AMA QUEM DÁ COM *ALEGRIA*" },
  { t: M.naoC - 0.1, txt: "NÃO COM *CULPA*. NÃO COM *MEDO*." },
  { t: T.F1 - 0.05, txt: "A OFERTA QUE DEUS *NUNCA* RECUSA" },
  { t: M.salmo - 0.1, txt: "TÁ ESCRITO: *SL 51:17*" },
  { t: M.um2 - 0.1, txt: "UM CORAÇÃO *QUEBRANTADO*" },
  { t: M.tu - 0.1, txt: "ELE *NÃO DESPREZA*" },
  { t: M.voce - 0.1, txt: "NÃO PRECISA SER *PERFEITA*" },
  { t: M.ela - 0.1, txt: "JÁ FOI *ENTREGUE* POR VOCÊ" },
  { t: M.jesusF - 0.1, txt: "JESUS SE DEU COMO *OFERTA*" },
  { t: M.efesios - 0.1, txt: "TÁ ESCRITO: *EF 5:2*" },
  { t: M.agora - 0.1, txt: "A OFERTA É *VOCÊ INTEIRO*" },
  { t: M.romanos - 0.1, txt: "TÁ ESCRITO: *RM 12:1*" },
  { t: M.teu - 0.1, txt: "TEU DOMINGO… E A TUA *SEGUNDA*" },
  { t: M.manda - 0.1, txt: "*MANDA* PRA ALGUÉM" },
  { t: M.antes - 0.1, txt: "ANTES DA PRÓXIMA *OFERTA*" },
];

/** a parte 6 não acende item no rastreador (fora dos itens) */
export const ACENDE_6: number[] = [];

export const SFX_6: { t: number; sfx: string; forca?: number }[] = [
  { t: M.entao - 0.1, sfx: "pop", forca: 0.45 },
  { t: M.deus - 0.06, sfx: "whoosh", forca: 0.35 },
  { t: POUSO_SACO, sfx: "tum", forca: 0.5 },
  { t: POUSO_SACO + 0.05, sfx: "moedas", forca: 0.4 },
  { t: M.dinheiro + 0.05, sfx: "moedas", forca: 0.35 },
  { t: M.nao, sfx: "carimbo", forca: 1 },
  { t: M.nao + 0.06, sfx: "moedas", forca: 0.3 },
  { t: M.jesus - 0.12, sfx: "whoosh", forca: 0.5 },
  { t: M.sentou + 0.12, sfx: "tum", forca: 0.2 },
  { t: M.cofre, sfx: "brilho", forca: 0.2 },
  { t: DESPEJA_A + 0.05, sfx: "moedas", forca: 0.6 },
  { t: DESPEJA_B + 0.05, sfx: "moedas", forca: 0.65 },
  { t: M.chegou, sfx: "vento", forca: 0.15 },
  { t: M.duas, sfx: "brilho", forca: 0.3 },
  { t: CAI1 + 0.32, sfx: "plim", forca: 0.35 },
  { t: CAI2 + 0.32, sfx: "plim", forca: 0.4 },
  { t: M.e, sfx: "pop", forca: 0.15 },
  { t: ENTRA_BAL, sfx: "whoosh", forca: 0.4 },
  { t: M.mais + 0.12, sfx: "baque", forca: 0.9 },
  { t: M.mais + 0.25, sfx: "brilho", forca: 0.4 },
  { t: T.J3 - 0.12, sfx: "whoosh", forca: 0.35 },
  { t: M.sobrava - 0.15, sfx: "pop", forca: 0.4 },
  { t: M.sobrava + 0.2, sfx: "moedas", forca: 0.45 },
  { t: M.sobrava + 0.55, sfx: "pop", forca: 0.3 },
  { t: M.mas - 0.12, sfx: "whoosh", forca: 0.2 },
  { t: M.pobreza + 0.05, sfx: "papel", forca: 0.4 },
  { t: M.tudo, sfx: "brilho", forca: 0.35 },
  { t: M.marcos, sfx: "carimbo", forca: 0.5 },
  { t: M.ele - 0.12, sfx: "whoosh", forca: 0.4 },
  { t: M.ele + 0.1, sfx: "tum", forca: 0.3 },
  { t: M.valor + 0.05, sfx: "papel", forca: 0.55 },
  { t: M.coracao, sfx: "plim", forca: 0.5 },
  { t: M.coracao + 0.35, sfx: "whoosh", forca: 0.4 },
  { t: T.O4 - 0.1, sfx: "whoosh", forca: 0.3 },
  { t: M.segunda, sfx: "carimbo", forca: 0.45 },
  { t: JOGA0 + 0.1, sfx: "whoosh", forca: 0.3 },
  { t: POUSA, sfx: "tum", forca: 0.45 },
  { t: PULA, sfx: "pop", forca: 0.35 },
  { t: PULA + 0.1, sfx: "plim", forca: 0.5 },
  { t: ETQ_C0, sfx: "papel", forca: 0.35 },
  { t: M.culpa, sfx: "carimbo", forca: 0.4 },
  { t: ETQ_M0, sfx: "papel", forca: 0.35 },
  { t: M.medo, sfx: "carimbo", forca: 0.45 },
  { t: M.oferta, sfx: "tum", forca: 0.2 },
  { t: M.salmo, sfx: "carimbo", forca: 0.4 },
  { t: M.um2 - 0.05, sfx: "vento", forca: 0.2 },
  { t: PASSE0, sfx: "whoosh", forca: 0.25 },
  { t: ACEITA, sfx: "brilho", forca: 0.8 },
  { t: ACEITA + 0.02, sfx: "coral", forca: 0.6 },
  { t: M.perfeita, sfx: "papel", forca: 0.5 },
  { t: M.perfeita + 0.25, sfx: "brilho", forca: 0.35 },
  { t: M.ela - 0.1, sfx: "vento", forca: 0.3 },
  { t: M.deuF, sfx: "brilho", forca: 0.6 },
  { t: M.efesios - 0.1, sfx: "papel", forca: 0.35 },
  { t: M.efesios, sfx: "carimbo", forca: 0.4 },
  { t: ABRE + 0.18, sfx: "brilho", forca: 0.55 },
  { t: ABRE + 0.2, sfx: "coral", forca: 0.35 },
  { t: M.romanos, sfx: "carimbo", forca: 0.4 },
  { t: M.teu - 0.1, sfx: "whoosh", forca: 0.35 },
  { t: VIRA6, sfx: "papel", forca: 0.5 },
  { t: M.segundaF - 0.4, sfx: "whoosh", forca: 0.35 },
  { t: PAO1, sfx: "pop", forca: 0.4 },
  { t: PAO1 + 0.1, sfx: "brilho", forca: 0.3 },
  { t: TOQUE, sfx: "pop", forca: 0.35 },
  { t: VOO0, sfx: "whoosh", forca: 0.4 },
  { t: NOTIF, sfx: "plim", forca: 0.55 },
  { t: T_LOOP + 0.05, sfx: "whoosh", forca: 0.45 },
  { t: T_Q0 + 0.05, sfx: "whoosh", forca: 0.35 },
];
void [lp, Impacto];
