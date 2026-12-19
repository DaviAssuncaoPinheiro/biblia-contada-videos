// Planos do ep. 18 — PARTE 4 (T.I3a ≈ 92,0 → T.I4a ≈ 116,2 s): item 3 "SABER DE COR".
//  I3a  a Ovelha de terno recita de olhos fechados, fitas de versículo girando em volta (orgulho)
//  I3b  sala de pergaminhos até o teto: o FARISEU lê DE COSTAS; Jesus, atrás dele, de braços abertos. O rolo cai e rola até os pés
//       de Jesus (as Escrituras apontam pra ele, Jo 5:39) e o fariseu nem vira. "não querem vir a mim": Jesus baixa os braços. JO 5:39-40
//  I3c  deserto: a Bíblia aberta numa pedra, uma garra de fumaça pega os óculos… silêncio… "O DIABO" (hit-stop + tremor)
//  I3d  o diabo lê o Salmo 91 pra Jesus (balão), o templo com o pináculo ao longe; Jesus firme, não se impressiona. MT 4:6 · SL 91
//  I3e  a Bíblia do diabo fecha com um estalo e cai; cartão-tese "SABER ≠ CONHECER" (≠ carimbado em "não é"), batida final
// Item 3 mais dessaturado que o item 2 (filtro); o laranja do deserto fica contido; nada de dourado vivo (guardado pra parte 5).
// HUD do item: nada importante em x < 800, y < 300 nem na chave (x 760–1010, y < 300); faixa de apoio y 950–1030.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR, Etiqueta } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, SS, tremor } from "../../estilo/dinamica";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Cam3, camEntre, Em, Impacto, ir, mola, pisca, q, Risco } from "../04-como-vai-ser-o-ceu/kit";
import { Fariseu } from "../../curtos/08-oracao-rapida/elenco_templo";
import { FumacaRoxa, Sombra, SOMBRA_REF } from "../../curtos/09-portas/elenco_portas";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { OvelhaTerno } from "./terno";
import { Escuro, ET, H, Plano, Ps, pulso, T, w, wf } from "./comum";
import {
  Balao4, BibliaGrande4, BracoFumaca, Deserto4, Diferente4, FariseuCostas, FitaVerso, FundoBiblioteca, Oculos4, PedraMesa, PoseS4,
  Rolete, RoloH, rostoSombra, TiraRolo,
} from "./elenco4";

type Pt = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const mix = (x: number, y: number, k: number) => x + (y - x) * k;
const io = Easing.inOut(Easing.cubic);
const eo = Easing.out(Easing.cubic);

const M = {
  tres: w("I3a", "Três:"), saber: w("I3a", "saber"), biblia: w("I3a", "Bíblia"), cor: w("I3a", "cor."),
  jesus: T.I3b, falou: w("I3b", "falou"), fariseus: w("I3b", "fariseus:"), fimFariseus: wf("I3b", "fariseus:"), voces: w("I3b", "vocês"), estudam: w("I3b", "estudam"),
  escrituras: w("I3b", "Escrituras"), achando: w("I3b", "achando"), vida: w("I3b", "vida."), mas: w("I3b", "Mas"), vir: w("I3b", "vir"), mim: w("I3b", "mim."),
  joao: w("I3b", "João"),
  conhece: w("I3c", "conhece"), bibliaC: w("I3c", "Bíblia"), melhor: w("I3c", "melhor"), crente: w("I3c", "crente?"), o: w("I3c", "O"), diabo: w("I3c", "diabo."),
  deserto: w("I3d", "deserto,"), citou: w("I3d", "citou"), salmo: w("I3d", "Salmo"), jesusD: w("I3d", "Jesus."),
  saberE: T.I3e, ta: w("I3e", "tá"), escrito: w("I3e", "escrito"), naoE: w("I3e", "não"), conhecer: w("I3e", "conhecer"), quem: w("I3e", "quem"), escreveu: w("I3e", "escreveu."),
  fim: wf("I3e", "escreveu."),
};
// inícios dos planos
const P = {
  p1: T.I3a - 0.12, p2: T.I3b - 0.1, p3: M.voces - 0.09, p4: M.achando - 0.08, p5: M.mas - 0.08,
  p6: T.I3c - 0.12, p7: M.o - 0.1, p8: T.I3d - 0.05, p9: T.I3e - 0.17, p10: M.naoE - 0.03, fim: T.I4a,
};
// golpes
const G = {
  diabo: M.diabo + 0.03, snap: M.escrito - 0.03, nao: M.naoE + 0.04, batida: M.escreveu + 0.02,
  // o rolo escorrega da mão do fariseu e rola até os pés de Jesus
  cai: M.estudam, pousa: M.estudam + 0.28, chega: M.estudam + 1.05,
  // garra pega os óculos
  agarra: M.crente + 0.12, ergue: M.crente + 0.5,
};

const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
/** empurra devagar até t2 e dá um soco curto de câmera em t2 */
const camSoco = (a: number, t0: number, t1: number, c0: Cam3, c1: Cam3, t2: number, c2: Cam3): Cam3 =>
  a < t2 - 0.03 ? camEntre(a, t0, t1, c0, c1) : camEntre(a, t2 - 0.03, t2 + 0.16, camEntre(t2 - 0.03, t0, t1, c0, c1), c2, eo);
const filtroBib = () => "saturate(0.8) sepia(0.06)";
const filtroDes = () => "saturate(0.86)";

/** camada desenhada ao vivo com o tremor de tinta v2 */
const T2: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;

// ------------------------------------------------------------------ Jesus (Pessoa2) com piscar
type JP = { id: string; a: number; x: number; y: number; s: number; maoE?: Pt; maoD?: Pt; expr?: "calmo" | "sorri" | "fala" | "firme" | "triste"; olho?: Pt; vira?: number; incl?: number; boca?: number; k?: number };
const Jesus: React.FC<JP> = ({ id, a, x, y, s, k = 2, ...p }) => (
  <Ps id={id} a={a} x={x} y={y} s={s} k={k} {...JESUS2} ss={[1 + 0.006 * Math.sin(a * 2), 1 - 0.006 * Math.sin(a * 2)]} {...p} />
);

// ------------------------------------------------------------------ a Sombra lendo (Bíblia, óculos)
type SL = {
  a: number; x: number; y: number; s: number; pose: PoseS4; olhos?: number; sorriso?: number; garra?: number; ss?: [number, number];
  livro?: { fecha?: number; folha?: number } | null; oculos?: boolean; brilho?: number; aura?: number; id: string;
};
/** Sombra (vira pra direita) segurando a Bíblia: "pe" = aberta na cintura, com as duas garras; "estende" = estendida na garra da frente */
const SombraLe: React.FC<SL> = ({ a, x, y, s, pose, olhos = 1, sorriso = 1, garra = 0, ss = [1, 1], livro = { fecha: 0, folha: 0 }, oculos = true, brilho = 0, aura = 0.55, id }) => {
  const mao = SOMBRA_REF.mao[pose];
  const livroEl = livro && (pose === "pe" ? (
    <g transform="translate(0 -196)">
      <BibliaGrande4 w={400} h={250} fecha={livro.fecha} folha={livro.folha} />
      {/* pontas das garras por cima da capa */}
      {[-1, 1].map((l) => (
        <path key={l} transform={`translate(${l * 204} -30) scale(${l} 1)`} d="M8 -16 C-8 -12 -20 -2 -30 14 C-14 8 -4 6 10 8 Z" fill="#1d1726" stroke="#3b2416" strokeWidth={3.4} strokeLinejoin="round" />
      ))}
    </g>
  ) : (
    <g transform={`translate(${mao[0] + 24} ${mao[1] - 92}) rotate(-8)`}>
      <BibliaGrande4 w={300} h={196} fecha={livro.fecha} folha={livro.folha} />
      <path transform="translate(-40 96)" d="M0 -10 C10 -24 28 -26 40 -16 C30 -8 16 -4 0 -10 Z" fill="#1d1726" stroke="#3b2416" strokeWidth={3.2} strokeLinejoin="round" />
    </g>
  ));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <SS s={ss}>
        <Sombra a={a} pose={pose} olhos={olhos} sorriso={sorriso} garra={garra} aura={aura} id={id} />
        <T2>{livroEl}</T2>
        {oculos && <g transform={rostoSombra(a, pose)}><T2><Oculos4 brilho={brilho} /></T2></g>}
      </SS>
    </g>
  );
};

// ================================================================== I3a — fitas de versículo
const FITAS = ["JOÃO 3:16", "SALMO 23", "GÊNESIS 1:1", "ROMANOS 8:28", "MATEUS 5:3", "PROVÉRBIOS 3:5"];
const OV = { x: 880, y: 1060, s: 1.75 };
const fitaPos = (a: number, i: number) => {
  const ta = M.tres + 0.18 + i * 0.3;
  if (a < ta) return null;
  const extra = a > M.cor ? 2.2 * (a - M.cor) - 2.2 * 0.25 * (1 - Math.exp(-(a - M.cor) / 0.25)) : 0;
  const th = i * ((Math.PI * 2) / FITAS.length) + 0.35 + 0.95 * (a - ta) + extra;
  const abre = 1 + 0.12 * pulso(a, [M.cor], 3);
  const cx = OV.x, cy = 730, rx = 470 * abre, ry = 112 * abre;
  const alvo: Pt = [cx + rx * Math.cos(th), cy + ry * Math.sin(th) - 30 * Math.cos(th)];
  const B: Pt = [OV.x - 84 * OV.s, OV.y - 70 * OV.s];
  const e = eo(c01((a - ta) / 0.42));
  const x = mix(B[0], alvo[0], e), y = mix(B[1], alvo[1], e) + 40 * Math.sin(Math.PI * e);
  const prof = Math.sin(th);
  return { x, y, s: (0.55 + 0.45 * e) * (0.84 + 0.16 * prof), rot: -7 * Math.cos(th) + 3 * Math.sin(a * 2.3 + i), frente: prof > 0 };
};
const Fitas: React.FC<{ a: number; frente: boolean }> = ({ a, frente }) => (
  <T2>
    {FITAS.map((t, i) => {
      const p = fitaPos(a, i);
      if (!p || p.frente !== frente) return null;
      return <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(1)}) scale(${p.s.toFixed(3)})`} opacity={frente ? 1 : 0.88}><FitaVerso txt={t} tam={50} /></g>;
    })}
  </T2>
);

const cenaRecita = (a: number) => {
  const orgulho = acao(a, M.cor - 0.02, 0, 1, { prep: 0.18, recuo: 0.2, dur: 0.14, sobra: 0.15, assenta: 0.45 });
  const [sx, sy] = amassa(a, [M.cor + 0.12], 0.07, 0.34);
  const resp = Math.sin(a * 2.4) * 0.012;
  const bocaK = 0.3 + 0.55 * Math.abs(Math.sin(a * 11)) * (a < M.cor + 0.6 ? 1 : 0.4);
  return (
    <H>
      <FundoBiblioteca a={a} modo="parede" lavado={0.5} escada={false} />
      <Glow id="p4spot" cx={OV.x} cy={640} rx={560} ry={560} cor="#fff3d6" op={0.75} />
      <Fitas a={a} frente={false} />
      <Em x={OV.x} y={OV.y} s={OV.s}>
        <SS s={[sx * (1 + resp), sy * (1 - resp)]}>
          <T2>
            <OvelhaTerno id="ot4" biblia expr="fala" piscar boca={bocaK} incl={-5 - 7 * orgulho} vira={0.12}
              maoD={[86 + 8 * orgulho, -150 - 16 * orgulho]} orelha={0} />
          </T2>
        </SS>
      </Em>
      <Fitas a={a} frente />
    </H>
  );
};

// ================================================================== I3b — biblioteca
// plano geral: fariseu de costas (meio-esq.), Jesus em primeiro plano à direita, de braços abertos
const FAR = { x: 720, y: 900, s: 1.15 };
const JG = { x: 1400, y: 1078, s: 1.5 };
/** tira do rolo no chão (plano geral): do pé do fariseu até os pés de Jesus */
const TRILHA: [number, number, number][] = [[800, 902, 20], [880, 930, 25], [990, 968, 31], [1110, 1004, 36], [1220, 1036, 41], [1300, 1060, 44]];

const cenaGeral = (a: number, fase: "fala" | "espera") => {
  const lendo = -4 + 2.2 * Math.sin(a * 0.8);
  // fase "espera" (I3b final): estende a mão em "vir", baixa os braços depois de "mim"
  const estende = fase === "espera" ? acao(a, M.vir - 0.05, 0, 1, { prep: 0.2, recuo: 0.12, dur: 0.16, sobra: 0.1, assenta: 0.4 }) : 0;
  const baixa = fase === "espera" ? ir(a, M.mim + 0.22, M.mim + 0.85, 0, 1, io) : 0;
  const triste = fase === "espera" && a > M.mim - 0.1;
  const virou = fase === "espera" ? ir(a, M.vir, M.vir + 0.5, 0, 1, io) : 0; // o fariseu rola o texto (não vira)
  const bocaJ = fase === "fala" && a > M.falou - 0.05 && a < M.fimFariseus ? 0.25 + 0.5 * Math.abs(Math.sin(a * 13)) : 0;
  const maoE: Pt = fase === "fala" ? [-100, -186] : [mix(mix(-104, -134, estende), -84, baixa), mix(mix(-196, -226, estende), -150, baixa)];
  const maoD: Pt = fase === "fala" ? [96, -170] : [mix(104, 80, baixa), mix(-196, -146, baixa)];
  return (
    <H>
      <FundoBiblioteca a={a} modo="parede" />
      {fase === "espera" && <Escuro k={0.1 * baixa} cor="#3a2c22" />}
      <T2>
        {fase === "espera" && <TiraRolo pts={TRILHA} />}
        {fase === "espera" && <g transform="translate(1318 1066) rotate(84) scale(0.9)"><Rolete h={110} /></g>}
        <Em x={FAR.x} y={FAR.y} s={FAR.s}>
          <FariseuCostas id="fc4" incl={lendo + 3 * Math.sin(Math.PI * virou)} abre={Math.sin(Math.PI * virou)} giro={virou * 3} />
        </Em>
      </T2>
      <Jesus id="j4g" a={a} x={JG.x - 14 * estende} y={JG.y} s={JG.s} vira={-0.55} olho={triste ? [-12, 8] : [-18, 2]} incl={triste ? 5 * baixa : -2 * estende}
        expr={fase === "fala" ? (bocaJ > 0 ? "fala" : "calmo") : triste ? "triste" : "calmo"} boca={fase === "fala" ? bocaJ : undefined} maoE={maoE} maoD={maoD} />
      {fase === "fala" && ET("FARISEUS", M.fariseus - 0.05, FAR.x, 420, 62, -3)}
    </H>
  );
};

// contraplano: o fariseu de frente lendo; ao fundo, na porta, Jesus de braços abertos
const FF = { x: 760, y: 1075, s: 1.38, yR: -178, wR: 170 };
const JP_ = { x: 1520, y: 862, s: 0.66 };
/** onde está o rolete que caiu (tela) e quanto ele girou */
const roleteCaido = (a: number): { x: number; y: number; s: number; rot: number; giro: number } => {
  const mao: Pt = [FF.x + (FF.wR / 2) * FF.s, FF.y + FF.yR * FF.s];
  const chao: Pt = [935, 1048], fim: Pt = [JP_.x - 70, JP_.y + 8];
  if (a < G.pousa) {
    const [x, y] = arco(a, G.cai, G.pousa, mao, chao, 24, Easing.in(Easing.quad));
    return { x, y, s: FF.s, rot: 40 * c01((a - G.cai) / 0.28), giro: 0 };
  }
  const k = eo(c01((a - G.pousa - 0.04) / (G.chega - G.pousa - 0.04)));
  return { x: mix(chao[0], fim[0], k), y: mix(chao[1], fim[1], k), s: mix(FF.s, 0.62, k), rot: mix(90, 66, k), giro: k * 9 };
};

const cenaContra = (a: number) => {
  const caiu = a >= G.cai;
  const R = roleteCaido(a);
  const [rsx, rsy] = amassa(a, [G.pousa], 0.25, 0.3);
  // tira: do rolete na mão esquerda... desce até o chão e vai até o rolete caído
  const mao: Pt = [FF.x + (FF.wR / 2) * FF.s, FF.y + FF.yR * FF.s];
  const prof = (y: number) => mix(34, 76, c01((y - JP_.y) / (1060 - JP_.y)));
  const tira: [number, number, number][] = [];
  if (caiu) {
    tira.push([mao[0] - 6, mao[1], 70]);
    if (a < G.pousa) tira.push([mix(mao[0], R.x, 0.5) + 10, mix(mao[1], R.y, 0.5), 62], [R.x, R.y, 58]);
    else {
      tira.push([mao[0] + 22, mao[1] + 120, 62], [948, 1040, 58]);
      for (let j = 1; j <= 6; j++) { const x = mix(948, R.x, j / 6), y = mix(1040, R.y, j / 6); tira.push([x, y, prof(y)]); }
    }
  }
  const varre = 0.28 * Math.sin((a - P.p3) * 3.4);
  const olhaJ = c01((a - (G.chega - 0.25)) / 0.2);
  return (
    <H>
      <FundoBiblioteca a={a} modo="porta" chao={JP_.y} />
      <Jesus id="j4p" a={a} x={JP_.x} y={JP_.y} s={JP_.s} vira={-0.3} olho={olhaJ > 0.5 && a < G.chega + 0.5 ? [-6, 10] : [-14, 0]} expr="calmo" maoE={[-104, -196]} maoD={[104, -196]} />
      <rect x={1300} y={300} width={460} height={JP_.y - 296} fill="#fbf1d8" opacity={0.18} />
      <T2>
        {caiu && <TiraRolo pts={tira} />}
        {caiu && (
          <g transform={`translate(${R.x.toFixed(1)} ${R.y.toFixed(1)}) rotate(${R.rot.toFixed(1)}) scale(${(R.s * rsx).toFixed(3)} ${(R.s * rsy).toFixed(3)})`}>
            <Rolete h={136} giro={R.giro} />
          </g>
        )}
        <Em x={FF.x} y={FF.y} s={FF.s}>
          <Fariseu id="fr4" expr="firme" piscar={pisca(a, 3)} vira={varre} incl={6} maoE={[-FF.wR / 2, FF.yR]} maoD={[FF.wR / 2, FF.yR]} />
          <g transform={`translate(0 ${FF.yR})`}><RoloH w={FF.wR} h={112} soltoD={caiu} giro={(a - P.p3) * 0.4} /></g>
          {[-1, 1].map((l) => <circle key={l} cx={(l * FF.wR) / 2} cy={FF.yR + 4} r={14} fill="#f8d3b4" stroke="#3b2416" strokeWidth={3.4} />)}
        </Em>
      </T2>
    </H>
  );
};

// insert: o texto do rolo; o dedo para em "VIDA" e bate duas vezes; o fariseu sorri, satisfeito
const GLIFO = ["M0 0 q8 -14 16 0", "M0 -12 l12 0 l0 12", "M0 0 l0 -14 l10 0", "M0 -12 q10 0 10 6 q0 6 -10 6", "M0 0 l6 -12 l6 12", "M2 -14 l0 14 M8 -14 l0 14", "M0 -6 q6 -10 12 0 q-6 10 -12 0"];
const Glifos: React.FC<{ x0: number; x1: number; y: number; seed: number }> = ({ x0, x1, y, seed }) => {
  const out: React.ReactNode[] = [];
  let x = x0, i = 0;
  while (x < x1) {
    const g = GLIFO[Math.floor(((Math.sin((seed + i) * 91.7) + 1) / 2) * GLIFO.length) % GLIFO.length];
    out.push(<path key={i} transform={`translate(${x.toFixed(0)} ${y}) scale(1.9)`} d={g} />);
    x += 46 + ((seed * 7 + i * 13) % 3) * 10 + (i % 5 === 4 ? 30 : 0);
    i++;
  }
  return <g stroke="#5b4030" strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7}>{out}</g>;
};
const VIDA_P: Pt = [1050, 640];
const cenaVida = (a: number) => {
  const taps = [M.vida + 0.02, M.vida + 0.3];
  const anda = ir(a, P.p4 + 0.1, M.vida - 0.06, 0, 1, io);
  const ponta: Pt = [mix(420, VIDA_P[0] - 60, anda), 694];
  const press = taps.reduce((s, t) => s + (a >= t - 0.06 && a < t + 0.12 ? Math.sin(Math.PI * c01((a - t + 0.06) / 0.18)) : 0), 0);
  const pk = pulso(a, taps, 6);
  const feliz = a > M.vida - 0.1;
  return (
    <H>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#b8a07a" />
      <FundoBiblioteca a={a} modo="porta" lavado={0.35} chao={900} poeira={false} />
      {/* o fariseu por trás do rolo (cabeça no canto de cima à direita) */}
      <T2>
        <Em x={1600} y={800} s={2.15}>
          <Fariseu id="fr4v" expr={feliz ? "sorri" : "firme"} piscar={!feliz && pisca(a, 5)} vira={-0.55} incl={feliz ? -6 - 3 * pk : -3} maoE={[-70, -150]} maoD={[70, -150]} />
        </Em>
      </T2>
      <T2>
        {/* folha */}
        <path d="M150 330 Q960 300 1980 320 L1980 980 Q960 1000 150 970 Z" fill="#efe2c2" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
        <path d="M150 330 Q960 300 1980 320 L1980 360 Q960 340 150 370 Z" fill="#e2d1aa" opacity={0.6} />
        <Glifos x0={250} x1={1880} y={440} seed={1} />
        <Glifos x0={250} x1={1880} y={530} seed={9} />
        <Glifos x0={250} x1={VIDA_P[0] - 190} y={650} seed={4} />
        <Glifos x0={VIDA_P[0] + 200} x1={1880} y={650} seed={6} />
        <Glifos x0={250} x1={1880} y={770} seed={12} />
        <Glifos x0={250} x1={1500} y={860} seed={15} />
        <g transform={`translate(${VIDA_P[0]} ${VIDA_P[1]}) scale(${(1 + 0.1 * pk).toFixed(3)}) rotate(${(-2 + 3 * Math.sin(pk * 6)).toFixed(1)})`}>
          <text x={0} y={46} textAnchor="middle" fontFamily="Lon" fontSize={132} fill="#8f3427" letterSpacing={4}>VIDA</text>
        </g>
        {/* rolete da esquerda + a mão que segura */}
        <g transform="translate(150 650) scale(4.2)"><Rolete h={150} /></g>
        <circle cx={196} cy={640} r={52} fill="#f8d3b4" stroke="#3b2416" strokeWidth={5} />
        <path d="M168 600 q22 -20 50 -6 M160 640 q26 -14 56 0" stroke="#3b2416" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
        {/* mão com o dedo indicador (a ponta em `ponta`; vem de baixo) */}
        <g transform={`translate(${ponta[0].toFixed(1)} ${(ponta[1] + 10 * press).toFixed(1)}) rotate(-24)`}>
          <path d="M-70 640 L-78 230 Q-80 170 0 160 Q84 164 86 230 L96 640 Z" fill="#5a72b0" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
          <path d="M-62 236 Q8 250 80 230" stroke="#fbf6ea" strokeWidth={16} fill="none" />
          <ellipse cx={6} cy={170} rx={64} ry={56} fill="#f8d3b4" stroke="#3b2416" strokeWidth={5} />
          <path d="M-15 120 L-15 10 Q-15 -6 0 -6 Q15 -6 15 10 L15 120 Z" fill="#f8d3b4" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
          <path d="M-8 14 q8 -6 16 0" stroke="#3b2416" strokeWidth={2.6} fill="none" opacity={0.5} />
          <path d="M-50 150 q-20 22 4 40 q26 6 40 -14" fill="#f8d3b4" stroke="#3b2416" strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M14 150 q22 -4 40 8 M18 182 q22 -2 38 8" stroke="#3b2416" strokeWidth={3.4} fill="none" opacity={0.5} strokeLinecap="round" />
        </g>
      </T2>
    </H>
  );
};

// ================================================================== I3c — deserto: a Bíblia na pedra, a garra, o diabo
const BIB_P: Pt = [1010, 615];
const OCU_P: Pt = [690, 740];
const garraPos = (a: number): Pt => {
  if (a < M.crente) return [mix(-60, 470, io(c01((a - (M.bibliaC + 0.2)) / (M.crente - M.bibliaC - 0.2)))), mix(1000, 900, c01((a - M.bibliaC) / 1.2))];
  if (a < G.agarra) { const k = eo(c01((a - M.crente) / (G.agarra - M.crente))); return [mix(470, OCU_P[0] - 8, k), mix(900, OCU_P[1] + 4, k)]; }
  const k = io(c01((a - G.agarra - 0.06) / (G.ergue - G.agarra - 0.06)));
  return [mix(OCU_P[0] - 8, 470, k), mix(OCU_P[1] + 4, 520, k)];
};
const cenaPedra = (a: number) => {
  const silencio = a > G.ergue; // beat parado antes do "diabo"
  const at = silencio ? G.ergue : a; // tempo que congela o vento/folhas
  const vira = ir(a, M.bibliaC, M.bibliaC + 0.42, 0, 1, io);
  const folha = vira > 0 && vira < 1 ? vira : 0.1 + 0.07 * Math.sin(at * 5.3);
  const gp = garraPos(at);
  const fecha = ir(a, G.agarra - 0.02, G.agarra + 0.1, 0, 1);
  const pegou = a >= G.agarra + 0.04;
  const fum = c01((a - M.bibliaC) / 0.6);
  return (
    <H>
      <Deserto4 a={at} horizonte={560} vento={silencio ? 0 : 0.85} sol={[1600, 170]} />
      <T2>
        <g transform="translate(980 760)"><PedraMesa w={430} /></g>
        <g transform={`translate(${BIB_P[0]} ${BIB_P[1]}) rotate(-3) scale(1 0.78)`}><BibliaGrande4 w={580} h={330} folha={folha} /></g>
        {!pegou && <g transform={`translate(${OCU_P[0]} ${OCU_P[1]}) rotate(-10) scale(0.95 0.62)`}><Oculos4 corda={false} /></g>}
      </T2>
      {fum > 0 && (
        <>
          {[0, 1, 2].map((i) => <FumacaRoxa key={i} a={at} x={mix(-80, gp[0] - 160, (i + 0.5) / 3)} y={1010 - i * 30} k={fum * 0.8} s={0.7} n={4} sobe={120} espalha={80} id={`p4fm${i}`} />)}
          <T2><BracoFumaca a={at} de={[-160, 1030]} ate={gp} fecha={fecha} larg={84} /></T2>
          {pegou && <T2><g transform={`translate(${gp[0] + 26} ${gp[1] - 30}) rotate(-24) scale(0.95)`}><Oculos4 corda={false} /></g></T2>}
        </>
      )}
    </H>
  );
};

const cenaDiabo = (a: number) => {
  const la = congela(a, [G.diabo], 5);
  const liga = acao(la, M.diabo, 0, 1, { prep: 0.12, recuo: 0.1, dur: 0.1, sobra: 0.12, assenta: 0.4 });
  const [sx, sy] = amassa(la, [M.diabo + 0.02], 0.12, 0.36);
  return (
    <H>
      <Deserto4 a={a} horizonte={720} vento={a > M.diabo ? 0.5 : 0} sol={[1560, 170]} />
      <SombraLe id="sb4d" a={la} x={780} y={1090} s={0.9} pose="pe" ss={[sx, sy]} olhos={mix(0.12, 1, c01(liga))} sorriso={mix(0.25, 1, c01(liga))} brilho={pulso(la, [M.diabo + 0.05], 4)} livro={{ fecha: 0, folha: 0 }} aura={0.6} />
      {ET("O DIABO", M.diabo - 0.02, 1430, 470, 96, 3, COR.verm)}
    </H>
  );
};

// ================================================================== I3d — o diabo lê o Salmo 91 pra Jesus
const SB8 = { x: 520, y: 1000, s: 0.74 };
const JD = { x: 1480, y: 1010, s: 1.12 };
const cenaCita = (a: number) => {
  const nPal = (a - M.citou) / 0.2;
  const somePal = 1 - c01((a - M.jesusD) / 0.25);
  const kBal = mola(a, M.citou - 0.05, { damping: 13, stiffness: 190 }) * somePal;
  const lendo = a > M.citou - 0.05 && a < M.jesusD + 0.4;
  const boca = SOMBRA_REF.boca.estende;
  const bx = 1010, by = 430;
  const cauda: Pt = [SB8.x + boca[0] * SB8.s - bx + 40, SB8.y + boca[1] * SB8.s - by - 10];
  const t0 = M.jesusD + 0.35;
  const nega = a > t0 ? 5 * Math.sin((a - t0) * 10) * Math.exp(-(a - t0) * 2.2) : 0;
  return (
    <H>
      <Deserto4 a={a} horizonte={700} cidade={[1010, 700]} vento={0.35} sol={[1660, 170]} />
      <SombraLe id="sb4c" a={a} x={SB8.x} y={SB8.y} s={SB8.s} pose="estende" sorriso={lendo ? 0.55 + 0.45 * Math.abs(Math.sin(a * 12)) : 0.9} livro={{ fecha: 0, folha: 0 }} />
      <Jesus id="j4d" a={a} x={JD.x} y={JD.y} s={JD.s} vira={-0.4} olho={[-18, 0]} incl={nega} expr="firme" maoE={[-62, -122]} maoD={[64, -126]} />
      <T2>
        <g transform={`translate(${bx} ${by})`}>
          <Balao4 w={720} h={200} cauda={cauda} k={kBal} n={nPal} tam={60} linhas={[["AOS", "SEUS", "ANJOS"], ["DARÁ", "ORDENS…"]]} />
        </g>
      </T2>
    </H>
  );
};

// ================================================================== I3e — a Bíblia fecha com estalo; SABER ≠ CONHECER
const SB9 = { x: 610, y: 1080, s: 0.85 };
const cenaEstalo = (a: number) => {
  const fecha = ir(a, G.snap, G.snap + 0.09, 0, 1, Easing.in(Easing.quad));
  const solta = G.snap + 0.1;
  const recua = a >= G.snap + 0.02;
  const [sx, sy] = amassa(a, [G.snap + 0.02], 0.16, 0.34);
  // a Bíblia fechada pula das garras e cai na areia
  const cLivro: Pt = [SB9.x - 100 * SB9.s, SB9.y - 196 * SB9.s];
  const [lx, ly, lr] = arco(a, solta, solta + 0.42, cLivro, [SB9.x - 250, 1046], 150, Easing.in(Easing.quad));
  const caiuL = a > solta + 0.42;
  // os óculos voam
  const rosto: Pt = [SB9.x + 12 * SB9.s, SB9.y - 466 * SB9.s];
  const [ox, oy] = arco(a, G.snap + 0.04, G.snap + 0.5, rosto, [SB9.x + 300, 1060], 180, Easing.in(Easing.quad));
  const smug = a < G.snap ? Math.abs(Math.sin((a - P.p9) * 5)) * 0.08 : 0;
  return (
    <H>
      <Deserto4 a={a} horizonte={700} cidade={[1010, 700]} vento={0.3} sol={[1660, 170]} />
      <SombraLe id="sb4e" a={a} x={SB9.x} y={SB9.y} s={SB9.s} pose={recua ? "recua" : "pe"} ss={[sx, sy * (1 + smug)]} garra={recua ? 0.7 : 0} olhos={1}
        livro={a < solta ? { fecha, folha: 0 } : null} oculos={a < G.snap + 0.04} />
      <T2>
        {a >= solta && (
          <g transform={`translate(${(caiuL ? SB9.x - 250 : lx).toFixed(1)} ${(caiuL ? 1046 : ly).toFixed(1)}) rotate(${(caiuL ? -8 + balanco(a, [solta + 0.42], 6, 2.5, 4) : lr * 0.6 - 30).toFixed(1)}) scale(${SB9.s * 0.82})`}>
            <g transform="translate(100 -110)"><BibliaGrande4 w={400} h={250} fecha={1} /></g>
          </g>
        )}
        {a >= G.snap + 0.04 && <g transform={`translate(${ox.toFixed(1)} ${oy.toFixed(1)}) rotate(${(a - G.snap) * 600}) scale(${SB9.s * 0.9})`}><Oculos4 corda={false} /></g>}
      </T2>
      {a > G.snap && a < G.snap + 0.6 && <Impacto a={a} de={G.snap + 0.05} x={cLivro[0] + 70} y={cLivro[1]} r={90} n={9} />}
      <Jesus id="j4e" a={a} x={1450} y={1070} s={1.3} vira={-0.45} olho={[-16, 2]} expr="firme" maoE={[-62, -122]} maoD={[64, -126]} />
    </H>
  );
};

const cenaTese = (a: number) => {
  const kN = c01((a - G.nao) / 0.12);
  const sN = a < G.nao ? 0 : mix(1.9, 1, eo(kN)) * (1 + 0.08 * pulso(a, [G.batida], 6));
  const luzJ = c01((a - M.conhecer) / 0.5);
  const olhaCam = a > M.quem - 0.08;
  const bat = pulso(a, [G.batida], 6);
  return (
    <H>
      <rect x={-100} y={-100} width={2120} height={1280} fill={COR.papel} />
      <Glow id="p4tes" cx={960} cy={560} rx={1100} ry={700} cor="#f8f0dc" op={0.9} />
      {/* SABER: a Bíblia fechada do diabo, com os óculos em cima e um fio de fumaça */}
      <FumacaRoxa a={a} x={560} y={760} k={0.55} s={0.6} n={4} sobe={160} espalha={60} id="p4tf" />
      <T2>
        <g transform="translate(660 790) rotate(-6) scale(0.92 0.78)"><BibliaGrande4 w={420} h={280} fecha={1} /></g>
        <g transform="translate(570 698) rotate(12) scale(0.9 0.62)"><Oculos4 corda={false} /></g>
      </T2>
      {/* CONHECER: Jesus */}
      <Glow id="p4tesJ" cx={1400} cy={700} rx={420} ry={460} cor="#fff3d6" op={0.25 + 0.6 * luzJ} />
      <Jesus id="j4t" a={a} x={1400} y={1010} s={1.25} vira={olhaCam ? 0 : -0.3} olho={olhaCam ? [0, 0] : [-16, 0]} expr={olhaCam ? "sorri" : "calmo"} maoE={[-96, -172]} maoD={[96, -172]} />
      <g transform={`translate(0 ${-6 * bat})`}>
        <Etiqueta texto="SABER" x={560} y={430} tam={104} rot={-3} de={q(P.p10)} cor="#6b5646" />
        {a >= G.nao && <g filter="url(#t2)" transform={`translate(960 440) scale(${sN.toFixed(3)})`} opacity={c01(kN * 3)}><Diferente4 r={80} /></g>}
        <Etiqueta texto="CONHECER" x={1390} y={430} tam={104} rot={2} de={q(M.conhecer)} />
      </g>
      <Impacto a={a} de={G.nao + 0.1} x={960} y={440} r={150} n={10} />
      <Risco a={a} de={M.escreveu} x0={1160} y0={510} x1={1630} y1={500} dur={0.3} sw={12} />
    </H>
  );
};

// ================================================================== PLANOS
export const PLANOS_4: Plano[] = [
  // 1 · "Três: saber a Bíblia de cor." — a Ovelha de terno recita de olhos fechados; fitas de versículo girando (orgulho)
  {
    de: P.p1, virada: true,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.02, 960, 560], [1.08, 920, 585]),
    cena: cenaRecita, filtro: () => "saturate(0.85)",
  },
  // 2 · "Jesus falou pros fariseus:" — a câmera desce das estantes até o fariseu de costas; Jesus fala, de braços abertos
  {
    de: P.p2,
    cam: (a, de, ate) => (a < de + 1.5 ? camEntre(a, de, de + 1.5, [1.7, 1020, 250], [1.03, 980, 560], io) : camEntre(a, de + 1.5, ate, [1.03, 980, 560], [1.07, 1000, 580])),
    cena: (a) => cenaGeral(a, "fala"), filtro: filtroBib,
  },
  // 3 · "vocês estudam as Escrituras" — contraplano: o fariseu lê de frente; o rolo escapa, cai e rola até os pés de Jesus na porta
  {
    de: P.p3,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.02, 960, 560], [1.07, 1040, 580]),
    cena: cenaContra, filtro: filtroBib,
    tremor: (a) => tremor(a, [G.pousa], 6, 0.22),
  },
  // 4 · "achando que nelas tem vida." — o dedo corre o texto e bate em VIDA; o fariseu sorri, satisfeito
  {
    de: P.p4,
    cam: (a, de, ate) => camSoco(a, de, M.vida, [1.0, 960, 560], [1.08, 1000, 600], M.vida + 0.02, [1.12, 1020, 610]),
    cena: cenaVida, filtro: filtroBib,
  },
  // 5 · "Mas não querem vir a mim. João cinco." — Jesus estende a mão; o fariseu rola o texto e nem vira; Jesus baixa os braços
  {
    de: P.p5,
    cam: (a, de, ate) => camEntre(a, de, ate, [1.05, 990, 570], [1.13, 1080, 610]),
    cena: (a) => cenaGeral(a, "espera"), filtro: filtroBib,
    hud: () => <H><Carimbo texto="JO 5:39-40" de={q(M.joao)} /></H>,
  },
  // 6 · "E sabe quem conhece a Bíblia melhor que muito crente?" — deserto: a Bíblia aberta na pedra; a garra de fumaça pega os óculos; silêncio
  {
    de: P.p6,
    cam: (a, de) => camEntre(a, de, G.ergue, [1.0, 960, 560], [1.1, 900, 600]),
    cena: cenaPedra, filtro: filtroDes,
  },
  // 7 · "O diabo." — ele de óculos, Bíblia aberta, sorriso de lua (hit-stop + tremor = golpe do bloco)
  {
    de: P.p7,
    cam: (a, de, ate) => camSoco(a, de, G.diabo, [1.03, 880, 600], [1.04, 875, 600], G.diabo, [1.09, 860, 600]),
    cena: cenaDiabo, filtro: filtroDes,
    tremor: (a) => tremor(a, [G.diabo], 18, 0.45),
  },
  // 8 · "No deserto, ele citou o Salmo noventa e um pra Jesus." — balão "AOS SEUS ANJOS DARÁ ORDENS…"; o templo ao longe; câmera vai até Jesus, firme
  {
    de: P.p8,
    cam: (a, de) => (a < M.jesusD ? camEntre(a, de, M.jesusD, [1.02, 960, 545], [1.06, 960, 560]) : camEntre(a, M.jesusD, M.jesusD + 0.5, [1.06, 960, 560], [1.55, 1400, 700], io)),
    cena: cenaCita, filtro: filtroDes,
    hud: () => <H><Carimbo texto="MT 4:6 · SL 91" de={q(M.salmo)} x={1670} /></H>,
  },
  // 9 · "Saber o que tá escrito…" — a Bíblia fecha com um estalo e cai; os óculos voam; o diabo recua de careta; Jesus nem pisca
  {
    de: P.p9,
    cam: (a, de, ate) => camSoco(a, de, G.snap, [1.03, 980, 560], [1.07, 960, 570], G.snap + 0.02, [1.1, 900, 580]),
    cena: cenaEstalo, filtro: filtroDes,
    tremor: (a) => tremor(a, [G.snap + 0.02], 9, 0.28),
  },
  // 10 · "…não é conhecer quem escreveu." — cartão-tese SABER ≠ CONHECER (≠ carimbado em "não"); Jesus olha pra câmera; batida final
  {
    de: P.p10,
    cam: (a, de, ate) => camSoco(a, de, G.batida, [1.0, 960, 540], [1.05, 960, 545], G.batida, [1.08, 960, 540]),
    cena: cenaTese,
    tremor: (a) => somaT(tremor(a, [G.nao], 16, 0.4), tremor(a, [G.batida], 6, 0.25)),
  },
];

export const APOIO_4: Ap[] = [
  { t: T.I3a - 0.1, txt: "3: SABER A BÍBLIA *DE COR*" },
  { t: T.I3b - 0.1, txt: "JESUS FALOU PROS *FARISEUS*" },
  { t: M.voces - 0.1, txt: "VOCÊS *ESTUDAM* AS ESCRITURAS" },
  { t: M.achando - 0.1, txt: "ACHANDO QUE NELAS TEM *VIDA*" },
  { t: M.mas - 0.1, txt: "MAS NÃO QUEREM *VIR A MIM*" },
  { t: T.I3c - 0.1, txt: "QUEM CONHECE A *BÍBLIA*…" },
  { t: M.melhor - 0.1, txt: "…MELHOR QUE MUITO *CRENTE*?" },
  { t: M.o - 0.1, txt: "*O DIABO.*" },
  { t: T.I3d - 0.1, txt: "NO *DESERTO*, ELE CITOU…" },
  { t: M.salmo - 0.1, txt: "…O *SALMO 91* PRA JESUS" },
  { t: T.I3e - 0.1, txt: "SABER O QUE TÁ *ESCRITO*…" },
  { t: M.naoE - 0.1, txt: "…NÃO É *CONHECER* QUEM ESCREVEU" },
];

/** o item 3 acende no rastreador em "Três" */
export const ACENDE_4: number[] = [M.tres];

/** efeitos de som da parte 4 (baixos; golpes principais com força 1) */
export const SFX_4: { t: number; sfx: string; forca?: number }[] = [
  { t: P.p1, sfx: "papel", forca: 0.45 },
  { t: M.tres, sfx: "pop", forca: 0.5 },
  { t: M.cor - 0.02, sfx: "whoosh", forca: 0.35 },
  { t: M.fariseus - 0.05, sfx: "pop", forca: 0.35 },
  { t: G.cai, sfx: "whoosh", forca: 0.3 },
  { t: G.pousa, sfx: "tum", forca: 0.45 },
  { t: G.pousa + 0.05, sfx: "papel", forca: 0.4 },
  { t: M.vida + 0.02, sfx: "tum", forca: 0.4 },
  { t: M.vir, sfx: "papel", forca: 0.35 },
  { t: M.joao, sfx: "carimbo", forca: 0.6 },
  { t: P.p6, sfx: "vento", forca: 0.4 },
  { t: M.bibliaC, sfx: "papel", forca: 0.35 },
  { t: G.agarra, sfx: "whoosh", forca: 0.35 },
  { t: G.diabo, sfx: "baque", forca: 1 },
  { t: M.citou - 0.05, sfx: "pop", forca: 0.35 },
  { t: M.salmo, sfx: "carimbo", forca: 0.6 },
  { t: G.snap, sfx: "baque", forca: 0.7 },
  { t: G.snap + 0.52, sfx: "tum", forca: 0.35 },
  { t: G.nao, sfx: "carimbo", forca: 1 },
  { t: M.conhecer, sfx: "pop", forca: 0.45 },
  { t: G.batida, sfx: "tum", forca: 0.6 },
];
