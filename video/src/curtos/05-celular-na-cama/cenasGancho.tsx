// Curto 05 — MÓDULO GANCHO (a = −0,4 … 30,0): H1 · H2 · H3 · B1 · B2 · B3
// Regras: tudo ancorado na fala (w/T); casal e Terceiro sempre vivos; ids SVG com prefixo "gc".
//   H1  vista de cima: casal de costas, cada um no seu brilho; o Terceiro de touca no travesseiro do meio → abre o olho e rouba os cobertores
//       "toda noite": close no relógio 23:47, três piscadas (três noites)
//   H2  close da Ovelhinha: o Terceiro na mão dela (último) → ela apaga e ele cai no peito (plop) → amanhece e ela tateia e pega (primeiro)
//   H3  Bíblia dourada flutua; sobe o "?" e paira sobre o travesseiro do meio → carimbo "NÃO É ELE" (hit-stop) → o "?" vai pro canto (loop aberto)
//   B1  Casamento: Jesus, "1" + "1" = coração (MT 19:5); "DOIS." e o Terceiro bate na redoma: "NÃO TRÊS."
//   B2  sentados na cama: ele pula e deita no meio; cada um rola o seu vídeo; cada um no seu brilho (paredes de luz)
//   B3  vista de cima: NOITE 1·2·3·4, a cama ESTICA; fita métrica 1 m… 3 m… 10 m; o Terceiro gigante no meio
import { React, Easing, COR, FONTE, Etiqueta, Quadro, Brilhos, Impacto, Ps, JESUS2, PELE, ir, q, pk, amassa, balanco, tremor, T, TF, w, W, VERM, L, INICIO, DOURADO, AZUL_TELA } from "./comum";
import type { Plano, Pt, Cam } from "./comum";
import { acao, congela, arco, QuadroImpacto } from "../../estilo/dinamica";
import { pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import {
  QuartoDeCima, QuartoFrente, Casamento, CabecaDeitada, Carneiro, Ovelhinha, Terceiro, CelularMao, RelogioDigital, BibliaDourada,
  InterrogacaoDourada, CarimboSelo, FitaMetrica, Coracao, Cintila, Zzz, travesseirosDeCima, QF, QC,
} from "./elenco";
import type { TerceiroProps, CabecaDeitadaProps, CasalProps } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const suave = Easing.inOut(Easing.cubic);
const sai = Easing.out(Easing.cubic);
const linear = (x: number) => x;
const hs = (i: number, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 0.5) * 43758.5453; return v - Math.floor(v); };
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.1, dn = 0.25) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - suave((a - t) / dn));
/** quadro (frames absolutos) de um instante da fala, para a Etiqueta */
const fq = (t: number) => q(t + INICIO);
/** ponto da cena → ponto da tela, com a mesma trava de câmera da Montagem */
const tela = ([z, x, y]: Cam, p: Pt): Pt => {
  const cx = Math.min(Math.max(x, 540 / z), 1080 - 540 / z), cy = Math.min(Math.max(y, 960 / z), 1920 - 960 / z);
  return [540 + (p[0] - cx) * z, 960 + (p[1] - cy) * z];
};
/** boca falando nas palavras do bloco entre t0 e t1 */
const falaB = (a: number, bloco: string, t0 = -1, t1 = 999) => {
  if (a < t0 || a > t1) return 0;
  const p = W.words.find((x) => x.block === bloco && a >= x.start && a <= x.end);
  return p ? 0.3 + 0.6 * Math.abs(Math.sin((a - p.start) * 15)) : 0;
};
const respira = (a: number, f = 0.3, ph = 0) => Math.sin(a * Math.PI * 2 * f + ph);

// ------------------------------------------------------------------ marcas da fala
const M = {
  dois: w("H1", "dois"), terceiro: w("H1", "terceiro"), cama: w("H1", "cama"), toda: w("H1", "toda"), noite: w("H1", "noite"),
  ultimo: w("H2", "último"), olha: w("H2", "olha"), dormir: w("H2", "dormir"), e2: w("H2", "e", 2), primeiro: w("H2", "primeiro"), acorda: w("H2", "acorda"),
  biblia: w("H3", "bíblia"), terceiro3: w("H3", "terceiro"), tem: w("H3", "tem"), ali: w("H3", "ali"), nao: w("H3", "não"), ele3: w("H3", "ele"),
  jesus: w("B1", "jesus"), disse: w("B1", "disse"), dois1: w("B1", "dois"), tornarao: w("B1", "tornarão"), uma: w("B1", "uma"), so: w("B1", "só"), carne: w("B1", "carne"),
  dois2: w("B1", "dois", 2), naoB: w("B1", "não"), tres: w("B1", "três"),
  eleB: w("B2", "ele"), deita: w("B2", "deita"), meio: w("B2", "meio"), um: w("B2", "um"), rola1: w("B2", "rola"), video: w("B2", "vídeo"),
  outro1: w("B2", "outro"), rola2: w("B2", "rola", 2), outro2: w("B2", "outro", 2), cada: w("B2", "cada"), seu: w("B2", "seu"), brilho: w("B2", "brilho"),
  cadaB3: w("B3", "cada"), noiteB3: w("B3", "noite"), espaco: w("B3", "espaço"), entre: w("B3", "entre"), voces: w("B3", "vocês"),
  cresce: w("B3", "cresce"), mais: w("B3", "mais"), pouco: w("B3", "pouco"),
};
/** fim do módulo = começo do próximo (RAPOSAS) */
const FIM = T.R1 - 0.2;

// ------------------------------------------------------------------ defs do módulo (prefixo gc)
const DefsG: React.FC = () => (
  <defs>
    {[4, 10, 24, 48].map((s) => (
      <filter key={s} id={`gcb${s}`} x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation={s} /></filter>
    ))}
    <radialGradient id="gcAzul"><stop offset={0} stopColor="#e6f7ff" stopOpacity={0.9} /><stop offset={0.35} stopColor={AZUL_TELA} stopOpacity={0.55} /><stop offset={1} stopColor={AZUL_TELA} stopOpacity={0} /></radialGradient>
    <radialGradient id="gcOuro"><stop offset={0} stopColor="#fff6d6" stopOpacity={0.95} /><stop offset={0.4} stopColor="#ffd98a" stopOpacity={0.5} /><stop offset={1} stopColor="#f2c14e" stopOpacity={0} /></radialGradient>
    <linearGradient id="gcParedeE" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor={AZUL_TELA} stopOpacity={0.05} /><stop offset={0.8} stopColor={AZUL_TELA} stopOpacity={0.45} /><stop offset={1} stopColor="#e6f7ff" stopOpacity={0.95} /></linearGradient>
    <linearGradient id="gcParedeD" x1={1} y1={0} x2={0} y2={0}><stop offset={0} stopColor={AZUL_TELA} stopOpacity={0.05} /><stop offset={0.8} stopColor={AZUL_TELA} stopOpacity={0.45} /><stop offset={1} stopColor="#e6f7ff" stopOpacity={0.95} /></linearGradient>
  </defs>
);

// ------------------------------------------------------------------ embrulhos dos personagens (posição + tremor de tinta)
type Pos = { x: number; y: number; s: number; rot?: number; ss?: Pt };
const Ter: React.FC<Pos & TerceiroProps> = ({ x, y, s, rot = 0, ss = [1, 1], ...p }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(s * ss[0]).toFixed(4)} ${(s * ss[1]).toFixed(4)})`} filter="url(#t2)"><Terceiro {...p} /></g>
);
const Cab: React.FC<Pos & CabecaDeitadaProps> = ({ x, y, s, rot = 0, ss = [1, 1], ...p }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${(s * ss[0]).toFixed(4)} ${(s * ss[1]).toFixed(4)})`} filter="url(#t2)"><CabecaDeitada {...p} /></g>
);
const Casal: React.FC<Pos & CasalProps & { quem: "ele" | "ela"; antes?: React.ReactNode; depois?: React.ReactNode }> = ({ x, y, s, rot = 0, ss = [1, 1], quem, antes, depois, ...p }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot}) scale(${(s * ss[0]).toFixed(4)} ${(s * ss[1]).toFixed(4)})`} filter="url(#t2)">
    {antes}{quem === "ele" ? <Carneiro {...p} /> : <Ovelhinha {...p} />}{depois}
  </g>
);

/** o "?" dourado (loop aberto) */
const Interro: React.FC<{ a: number; x: number; y: number; s: number; k?: number; rot?: number }> = ({ a, x, y, s, k = 1, rot = 0 }) => (
  <g transform={`translate(${x.toFixed(1)} ${(y + 6 * Math.sin(a * 2.2)).toFixed(1)}) rotate(${(rot + 4 * Math.sin(a * 1.3)).toFixed(2)})`}>
    <InterrogacaoDourada k={k} a={a} s={s} />
  </g>
);
/** lugar do "?" no canto superior direito, do carimbo até o fim do módulo */
const CANTO: Pt = [930, 330];
const InterroCanto: React.FC<{ a: number }> = ({ a }) => <Interro a={a} x={CANTO[0]} y={CANTO[1]} s={0.4} />;

/** traços de "brrr" (frio) */
const Brrr: React.FC<{ x: number; y: number; k: number; lado: number; a: number }> = ({ x, y, k, lado, a }) => k <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${lado} 1)`} stroke="#e6f7ff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={k}>
    {[0, 1, 2].map((i) => <path key={i} d={`M${20 + i * 4} ${-30 + i * 28} q14 ${-8 + 3 * Math.sin(a * 40 + i)} 28 0 q14 8 28 0`} />)}
  </g>
);

/** risquinhos de surpresa (3 traços) */
const Susto: React.FC<{ x: number; y: number; k: number; s?: number; esp?: boolean }> = ({ x, y, k, s = 1, esp }) => k <= 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${(esp ? -1 : 1) * s * (0.6 + 0.4 * k)} ${s * (0.6 + 0.4 * k)})`} stroke={L} strokeWidth={6} strokeLinecap="round" opacity={c01(k * 2)}>
    <path d="M0 0 l26 -20 M-24 -18 l8 -30 M30 26 l32 -4" />
  </g>
);

// ================================================================== cena DE CIMA (H1 e B3)
const DY = 120; // desce o quarto de cima pra deixar o letreiro limpo (B3)
const DY1 = 190; // no gancho (H1) desce mais: cabeças logo abaixo do letreiro
const SCAB = 1.5; // escala das cabeças na cama de cima
type TopoP = {
  a: number; id: string; larg: number; zoom?: number; puxa?: number; treme?: number; hora?: string | null;
  /** Terceiro dentro da cama (debaixo do cobertor): só no H1 */
  terDentro?: React.ReactNode; naFrente?: React.ReactNode; expr?: CabecaDeitadaProps["expr"]; dy?: number;
};
const cenaTopo = ({ a, id, larg, zoom = 1, puxa = 0, treme = 0, hora = "23:47", terDentro, naFrente, expr = "sono", dy = DY }: TopoP) => {
  const T0 = travesseirosDeCima(larg);
  const yC = T0.cobertor;
  const tr = (l: number) => treme * 3 * Math.sin(a * 47 + l);
  const cab = (quem: "ele" | "ela", camada: "cabeca" | "braco") => {
    const l = quem === "ele" ? -1 : 1;
    const x = (quem === "ele" ? T0.esq[0] : T0.dir[0]) + tr(l);
    return (
      <Cab key={quem + camada} x={x} y={yC} s={SCAB} quem={quem} id={`${id}${quem}${camada[0]}`} vista="cima" virado="frente" lado={l} expr={expr} luzTela={1}
        piscar={pisca(a, l > 0 ? 3 : 1)} bracoFora={[l * 100, -60 + 3 * respira(a, 0.3, l)]} camada={camada}
        segura={<g transform={`rotate(${-l * 20})`}><CelularMao id={`${id}cm${quem}`} w={58} rola={a * (l > 0 ? 70 : 55)} paleta={l > 0 ? "rosa" : "azul"} brilho={0.45} /></g>} />
    );
  };
  const tel = (l: number): [number, number, number] => [(l < 0 ? T0.esq[0] : T0.dir[0]) + l * 100 * SCAB, yC - 60 * SCAB, 240];
  return (
    <g transform={`translate(0 ${dy})`}>
      <QuartoDeCima a={a} id={id} larg={larg} zoom={zoom} luz="tela" puxa={puxa} hora={hora} brilhos={[tel(-1), tel(1)]}
        naCama={<g>{cab("ele", "cabeca")}{cab("ela", "cabeca")}{terDentro}</g>}
        naFrente={<g>{cab("ele", "braco")}{cab("ela", "braco")}{naFrente}</g>} />
    </g>
  );
};
/** ponto local da cama de cima → cena (antes da câmera) */
const topoTela = (p: Pt, zoom: number): Pt => [QC.centro[0] + p[0] * zoom, QC.centro[1] + DY + p[1] * zoom];

// ------------------------------------------------------------------ 1 · H1 — "Vocês não dormem mais só os dois. Tem um terceiro na cama."
const LARG1 = 820;
const cenaGancho = (a: number) => {
  // o Terceiro: finge dormir (olhos fechados, cara de anjo) → abre um olho, depois os dois, sorriso maroto pra câmera → puxa os cobertores
  const abre = ir(a, M.terceiro - 0.04, M.terceiro + 0.1, 0, 0.55) + ir(a, M.terceiro + 0.32, M.terceiro + 0.42, 0, 0.45);
  const pis = 1 - abre;
  const expr: TerceiroProps["expr"] = a < M.terceiro - 0.04 ? "sonso" : "maroto";
  const pega = ir(a, M.cama - 0.25, M.cama - 0.05, 0, 1);
  const puxa = acao(a, M.cama + 0.05, 0, 118, { prep: 0.16, dur: 0.14, recuo: 0.2, sobra: 0.12, assenta: 0.35 });
  const frio = ir(a, M.cama + 0.25, M.cama + 0.45, 0, 1);
  const ronca = 1 + 0.03 * respira(a, 0.35) * (1 - abre);
  const maoY = mix(130, 46, pega) + 6 * Math.sin(a * 2), maoX = mix(80, 58, pega) - puxa * 0.25;
  const s = 0.8;
  const ter = (
    <Ter x={0} y={-279} s={s} ss={[1, ronca]} id="gcT1" pernas="deitado" touca expr={expr} pisca={pis} brilho={0.55 + 0.25 * abre} a={a}
      olhar={[0, 2]} boca={0.4 + 0.3 * bump(a, M.cama, 0.1, 0.3)} maoE={[-maoX, maoY]} maoD={[maoX, maoY]} />
  );
  // Zzz falso saindo da touca (fingindo) até o olho abrir
  const zz = <g opacity={1 - abre} transform="translate(70 -420)"><Zzz a={a} s={0.9} /></g>;
  // brilhinho no dente quando sorri
  const dente = abre > 0.9 ? <g transform={`translate(34 ${-279 + 40}) rotate(${a * 200})`} opacity={bump(a, M.terceiro + 0.62, 0.08, 0.3)}><Cintila r={26} /></g> : null;
  const T0 = travesseirosDeCima(LARG1);
  return (
    <>
      <DefsG />
      {cenaTopo({
        a, id: "gc1", larg: LARG1, puxa, treme: frio, terDentro: ter, dy: DY1,
        naFrente: <g>{zz}{dente}
          <Brrr x={T0.esq[0] - 60} y={-170} k={frio} lado={-1} a={a} />
          <Brrr x={T0.dir[0] + 60} y={-170} k={frio} lado={1} a={a} />
        </g>,
      })}
    </>
  );
};

// ------------------------------------------------------------------ 2 · "Toda noite." — close no relógio 23:47, três piscadas
const BATIDAS = [M.toda - 0.02, M.noite - 0.02, M.noite + 0.3];
/** o Terceiro pequeno na mão dela (origem = casco) */
const TerNaMao: React.FC<{ a: number; id: string; expr?: TerceiroProps["expr"]; boca?: number; maoD?: Pt; maoE?: Pt; rot?: number }> = ({ a, id, expr = "maroto", boca = 0.5, maoD, maoE, rot = 0 }) => (
  <g transform={`translate(0 34) rotate(${(-6 + 5 * Math.sin(a * 2) + rot).toFixed(2)}) scale(0.3)`}>
    <Terceiro id={id} expr={expr} touca brilho={0.85} a={a} olhar={[7, -3]} boca={boca} pisca={pisca(a, 5) ? 1 : 0} maoD={maoD} maoE={maoE} />
  </g>
);
/** ele dormindo de costas no travesseiro da esquerda (planos de frente da cama) */
const EleDeLado: React.FC<{ a: number; id: string; camada: "cabeca" | "braco"; luz?: number; expr?: CabecaDeitadaProps["expr"]; fone?: boolean }> = ({ a, id, camada, luz = 1, expr = "sono", fone = true }) => (
  <Cab x={QF.travesseiros.esq[0]} y={QF.linhaCobertor} s={1.1} ss={[1, 1 + 0.012 * respira(a, 0.27, 2)]} quem="ele" id={id} vista="lado" virado="frente" lado={-1} expr={expr}
    luzTela={luz} camada={camada} piscar={pisca(a, 6)} bracoFora={fone ? [-92, -66] : undefined}
    segura={fone ? <g transform="rotate(14)"><CelularMao id={`${id}cm`} w={56} rola={a * 50} brilho={0.5} /></g> : undefined} />
);
const cenaTodaNoite = (a: number) => {
  const apaga = Math.max(0, ...BATIDAS.map((t) => (a >= t && a < t + 0.07 ? 1 : a >= t + 0.07 && a < t + 0.16 ? 1 - (a - t - 0.07) / 0.09 : 0)));
  const pul = Math.max(0, ...BATIDAS.map((t) => bump(a, t + 0.08, 0.04, 0.25)));
  const S = 1.1;
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc2" luz="tela"
        naCama={<g>
          <Cab x={745} y={QF.linhaCobertor} s={S} quem="ela" id="gc2ela" vista="lado" virado="frente" lado={-1} expr="sono" luzTela={1} camada="cabeca" piscar={pisca(a, 2)} />
          {/* relógio no tampo do criado-mudo direito */}
          <g transform={`translate(${QF.relogio[0] - 6} ${QF.relogio[1]}) scale(${1.05 * (1 + 0.06 * pul)})`} filter="url(#t2)">
            <RelogioDigital txt="23:47" pisca={Math.floor(a * 2) % 2 === 0} />
          </g>
        </g>}
        naFrente={<g>
          <Cab x={745} y={QF.linhaCobertor} s={S} quem="ela" id="gc2elb" vista="lado" virado="frente" lado={-1} expr="sono" luzTela={1} camada="braco"
            bracoFora={[-92, -74]} segura={<TerNaMao a={a} id="gc2Tm" />} />
          {/* brilho vermelho do relógio */}
          <ellipse cx={QF.relogio[0]} cy={QF.relogio[1] - 60} rx={190} ry={95} fill="#ff6a4a" opacity={0.22 + 0.2 * pul} filter="url(#gcb24)" style={{ mixBlendMode: "screen" }} />
          <ellipse cx={maoEla([-92, -74])[0]} cy={maoEla([-92, -74])[1]} rx={190} ry={160} fill="url(#gcAzul)" opacity={0.45} style={{ mixBlendMode: "screen" }} />
        </g>} />
      {/* piscada = uma noite passou */}
      {apaga > 0 && <rect x={-400} y={-400} width={1880} height={2720} fill="#0b0d1c" opacity={0.85 * apaga} />}
    </>
  );
};
/** três luazinhas que acendem, uma por noite (HUD) */
const Luas: React.FC<{ a: number }> = ({ a }) => (
  <g>
    {BATIDAS.map((t, i) => {
      const k = pk(a, t + 0.06, 0.3), x = 540 + (i - 1) * 120, y = 590;
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${-14 + 8 * Math.sin(a * 2 + i)})`}>
          <path d="M8 -40 A42 42 0 1 0 24 32 A32 32 0 1 1 8 -40 Z" fill={k > 0.01 ? "#fbe3a0" : "#3a3f66"} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round"
            transform={`scale(${0.8 + 0.25 * Math.min(1, k)})`} opacity={k > 0.01 ? 1 : 0.7} />
        </g>
      );
    })}
  </g>
);

// ------------------------------------------------------------------ 3 · H2a — "Ele é o último que você olha antes de dormir…"
const S_ELA = 1.1;
const ELA: Pt = [745, QF.linhaCobertor];
/** posição da mão dela (cena) para um bracoFora */
const maoEla = (b: Pt): Pt => [ELA[0] + b[0] * S_ELA, ELA[1] + b[1] * S_ELA];
const PEITO: Pt = [672, 1196];
const BRACO_UP: Pt = [-92, -74];
const cenaUltimo = (a: number) => {
  const dorme = a >= M.dormir + 0.08;
  const pesado = ir(a, M.olha, M.dormir, 0, 1);
  const cai0 = M.dormir + 0.12, cai1 = cai0 + 0.32;
  const solta = a >= cai0;
  // braço desce e some debaixo do cobertor
  const bDesce = ir(a, cai0 - 0.05, cai1, 0, 1);
  const braco: Pt = [mix(BRACO_UP[0], -50, bDesce), mix(BRACO_UP[1], 8, bDesce)];
  const temBraco = a < cai1 + 0.05;
  // o Terceiro: sorri pra ela, se inclina (olha), e cai no peito
  const sorri = 0.5 + 0.4 * bump(a, M.ultimo, 0.1, 0.4);
  const terNaMao = <TerNaMao a={a} id="gc3Tm" expr={a > M.olha ? "feliz" : "maroto"} boca={sorri} rot={10 * ir(a, M.olha, M.olha + 0.3, 0, 1)}
    maoD={a > M.ultimo && a < M.ultimo + 0.6 ? [110, -250 + 20 * Math.sin(a * 18)] : undefined} />;
  const pMao = maoEla(BRACO_UP);
  const queda = solta ? arco(a, cai0, cai1, [pMao[0], pMao[1] + 34 * S_ELA], [PEITO[0], PEITO[1] + 28], 70, Easing.in(Easing.quad)) : null;
  const pousou = a >= cai1;
  const [sx, sy] = amassa(a, [cai1], 0.35, 0.4);
  const exprEla = dorme ? "dorme" : "sono";
  const luzE = solta ? mix(1, 0.45, ir(a, cai0, cai1, 0, 1)) : 1;
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc3" luz="tela"
        naCama={<g>
          <Cab x={ELA[0]} y={ELA[1]} s={S_ELA} ss={[1, 1 + 0.012 * respira(a, 0.25)]} quem="ela" id="gc3ela" vista="lado" virado="frente" lado={-1} expr={exprEla}
            luzTela={luzE} camada="cabeca" piscar={!dorme && pesado < 0.6 && pisca(a, 2)} olhar={[-3, -1]} incl={-14 + 6 * pesado} />
          <EleDeLado a={a} id="gc3ele" camada="cabeca" />
          <g transform={`translate(${QF.relogio[0]} ${QF.relogio[1]}) scale(${0.78 * (1 + 0.1 * bump(a, M.ultimo + 0.05, 0.05, 0.3))})`} filter="url(#t2)">
            <RelogioDigital txt="23:59" pisca={a > M.ultimo && Math.floor(a * 3) % 2 === 0} />
          </g>
        </g>}
        naFrente={<g>
          <EleDeLado a={a} id="gc3elf" camada="braco" />
          {temBraco && <Cab x={ELA[0]} y={ELA[1]} s={S_ELA} quem="ela" id="gc3elb" vista="lado" virado="frente" lado={-1} expr={exprEla} luzTela={luzE} camada="braco"
            bracoFora={braco} segura={solta ? undefined : terNaMao} />}
          {queda && !pousou && (
            <Ter x={queda[0]} y={queda[1]} s={0.33} rot={-90 * ir(a, cai0, cai1, 0, 1)} id="gc3Tq" expr="susto" touca brilho={0.8} a={a} maoE={[-110, -250]} maoD={[110, -250]} />
          )}
          {pousou && (
            <g>
              <Ter x={PEITO[0]} y={PEITO[1]} s={0.33} rot={-90} ss={[sy, sx]} id="gc3Tp" pernas="deitado" touca expr={a < cai1 + 0.35 ? "susto" : "feliz"} brilho={0.8} a={a}
                boca={0.3} pisca={a > cai1 + 0.6 && pisca(a, 7) ? 1 : 0} />
              <Impacto a={a} de={cai1} x={PEITO[0]} y={PEITO[1] - 10} r={50} n={7} />
            </g>
          )}
          {dorme && <g transform={`translate(${ELA[0] + 40} ${ELA[1] - 150})`}><Zzz a={a} s={0.9} /></g>}
          {/* luz da tela no rosto dela */}
          <ellipse cx={pousou ? PEITO[0] : pMao[0]} cy={pousou ? PEITO[1] - 60 : pMao[1]} rx={200} ry={170} fill="url(#gcAzul)" opacity={0.5} style={{ mixBlendMode: "screen" }} />
        </g>} />
    </>
  );
};

// ------------------------------------------------------------------ 4 · H2b — "…e o primeiro quando acorda."
const cenaPrimeiro = (a: number) => {
  const sol = ir(a, M.e2 - 0.05, M.e2 + 0.35, 0, 1);
  // a mão tateia de olhos fechados, acha, pega e levanta
  const t0 = M.e2 + 0.1, achou = M.primeiro + 0.12, ergue = achou + 0.3;
  const tat = Math.sin((a - t0) * 11);
  const pTat: Pt = [-30 + 22 * tat, 40 + 10 * Math.cos((a - t0) * 7)];
  const pPeito: Pt = [(PEITO[0] - ELA[0]) / S_ELA + 4, (PEITO[1] - ELA[1]) / S_ELA - 8];
  const ka = ir(a, achou - 0.15, achou, 0, 1), ke = ir(a, achou + 0.05, ergue, 0, 1, sai);
  const braco: Pt = a < t0 ? [-40, 30] : [mix(mix(pTat[0], pPeito[0], ka), BRACO_UP[0], ke), mix(mix(pTat[1], pPeito[1], ka), BRACO_UP[1], ke)];
  const naMao = a >= achou;
  const acena = a > ergue + 0.05;
  const oi = <TerNaMao a={a} id="gc4Tm" expr="feliz" boca={acena ? 0.6 + 0.4 * Math.abs(Math.sin(a * 9)) : 0.3}
    maoD={acena ? [110 + 20 * Math.sin(a * 16), -250] : undefined} maoE={acena ? [-96, -150] : undefined} />;
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc4" luz="tela" para="amanhecer" k={sol}
        naCama={<g>
          <Cab x={ELA[0]} y={ELA[1]} s={S_ELA} ss={[1, 1 + 0.012 * respira(a, 0.25)]} quem="ela" id="gc4ela" vista="lado" virado="frente" lado={-1} expr="dorme"
            luzTela={naMao ? ir(a, achou, ergue, 0.3, 1) : 0.25} camada="cabeca" incl={-10} />
          <EleDeLado a={a} id="gc4ele" camada="cabeca" expr="dorme" luz={0} fone={false} />
          <g transform={`translate(${QF.relogio[0]} ${QF.relogio[1]}) scale(${0.78 * (1 + 0.1 * bump(a, M.primeiro + 0.1, 0.05, 0.3))})`} filter="url(#t2)">
            <RelogioDigital txt={a < M.e2 + 0.2 ? "23:59" : "06:30"} cor={a < M.e2 + 0.2 ? "#ff6a4a" : AZUL_TELA} />
          </g>
        </g>}
        naFrente={<g>
          {!naMao && <Ter x={PEITO[0]} y={PEITO[1]} s={0.33} rot={-90} id="gc4Tp" pernas="deitado" touca expr="feliz" brilho={0.8} a={a} boca={0.3}
            olhar={[0, -4]} pisca={pisca(a, 7) ? 1 : 0} />}
          {a >= t0 && <Cab x={ELA[0]} y={ELA[1]} s={S_ELA} quem="ela" id="gc4elb" vista="lado" virado="frente" lado={-1} expr="dorme" luzTela={0.5} camada="braco"
            bracoFora={braco} segura={naMao ? oi : undefined} />}
          {naMao && <ellipse cx={maoEla(braco)[0]} cy={maoEla(braco)[1]} rx={190} ry={160} fill="url(#gcAzul)" opacity={0.45} style={{ mixBlendMode: "screen" }} />}
          <Brilhos a={a} cor="#fff3c4" pts={([[620, 920, 18], [880, 880, 14], [560, 1010, 12]] as [number, number, number][]).map(([x, y, r], i) => [x, y, r * pk(a, ergue + 0.1 + i * 0.08, 0.3) * (acena ? 1 : 0)] as [number, number, number])} />
        </g>} />
    </>
  );
};

// ------------------------------------------------------------------ 5/6 · H3 — Bíblia dourada, o "?" e "NÃO É ELE"
const CASAL_Y = QF.linhaCobertor;
const TER_MEIO: Pt = [540, 1100];
const INT_PAIRA: Pt = [540, 760];
const BIB: Pt = [540, 600];
const T_CARIMBO = M.nao + 0.05; // instante em que o carimbo bate
const T_VOA = M.ele3 + 0.12; // o "?" sai pro canto
/** posição do "?" na cena (até voar) */
const interroPos = (a: number): Pt => {
  const sobe = ir(a, M.terceiro3 - 0.05, M.terceiro3 + 0.35, 0, 1, sai);
  const desce = ir(a, M.terceiro3 + 0.35, M.tem + 0.25, 0, 1, suave);
  return [mix(BIB[0], INT_PAIRA[0], desce) + 18 * Math.sin(a * 1.7) * desce, mix(mix(BIB[1] - 10, BIB[1] - 150, sobe), INT_PAIRA[1], desce)];
};
const cenaBiblia = (a: number, close: boolean) => {
  const aL = congela(a, [T_CARIMBO], 3);
  const luzB = ir(a, M.biblia - 0.15, M.biblia + 0.4, 0, 1);
  const kBib = ir(a, T.H3 - 0.15, T.H3 + 0.3, 0, 1, sai) * (1 - ir(a, M.ali - 0.2, M.ali + 0.2, 0, 1));
  const kInt = ir(a, M.terceiro3 - 0.05, M.terceiro3 + 0.45, 0, 1);
  const olhaCima = ir(a, M.biblia - 0.1, M.biblia + 0.2, 0, 1);
  const olhaTer = ir(a, M.tem, M.tem + 0.2, 0, 1);
  // o Terceiro se exibe: levanta, aponta pra si, braços pra cima debaixo do "?"; depois do carimbo, murcha
  const levanta = ir(a, M.tem - 0.1, M.tem + 0.2, 0, 1, sai);
  const murcha = ir(aL, T_CARIMBO + 0.12, T_CARIMBO + 0.45, 0, 1);
  const pos = a >= M.tem - 0.1 ? "pe" : "sentado";
  const kCar = a < T_CARIMBO - 0.12 ? 0 : a < T_CARIMBO ? 0.55 * c01((a - (T_CARIMBO - 0.12)) / 0.12) : a < T_CARIMBO + 3 / 30 ? 0.55 : 0.55 + 0.45 * c01((a - T_CARIMBO - 0.1) / 0.3);
  const exibe = a > M.ali - 0.15 && murcha < 0.5;
  const exprT: TerceiroProps["expr"] = murcha > 0.3 ? "abandonado" : a > M.tem - 0.1 ? "feliz" : "maroto";
  const maos: [Pt | undefined, Pt | undefined] = murcha > 0.3 ? [[-60, -60], [60, -60]] : exibe ? [[-120, -270 + 12 * Math.sin(aL * 14)], [120, -270 - 12 * Math.sin(aL * 14)]] : a > M.tem - 0.1 ? [[-90, -120], [40, -170]] : [undefined, undefined];
  const ssT: Pt = murcha > 0 ? [1 + 0.06 * murcha, 1 - 0.16 * murcha] : levanta > 0 && levanta < 1 ? [1, 1 + 0.08 * Math.sin(levanta * Math.PI)] : [1, 1];
  const yTer = pos === "pe" ? 1082 : TER_MEIO[1];
  const cas = (quem: "ele" | "ela", camada: "cabeca" | "braco") => {
    const l = quem === "ele" ? -1 : 1;
    const x = quem === "ele" ? QF.travesseiros.esq[0] : QF.travesseiros.dir[0];
    const susto = bump(a, T_CARIMBO, 0.02, 0.5);
    const expr = susto > 0.2 ? "surpresa" : a > M.tem ? "desconfia" : olhaCima > 0.5 ? "surpresa" : "sono";
    return (
      <Cab key={quem + camada} x={x} y={CASAL_Y} s={1.1} quem={quem} id={`gc5${quem}${camada[0]}${close ? "c" : ""}`} vista="lado" virado={olhaCima > 0.4 ? "cima" : "frente"} lado={l}
        expr={expr} luzTela={0.35} camada={camada} piscar={pisca(a, l > 0 ? 4 : 6)} olhar={[-l * 4 * olhaTer, -4 * olhaCima * (1 - olhaTer) + 2 * olhaTer]} incl={-l * 8 * olhaTer} />
    );
  };
  const ip = interroPos(a);
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id={close ? "gc6" : "gc5"} luz="tela"
        naCama={<g>
          {cas("ele", "cabeca")}{cas("ela", "cabeca")}
          <Ter x={TER_MEIO[0]} y={yTer} s={0.55} ss={ssT} id={`gc5T${close ? "c" : ""}`} pernas={pos} touca expr={exprT} brilho={0.7} a={aL} olhar={exibe ? [0, -5] : [0, -3]}
            maoE={maos[0]} maoD={maos[1]} boca={exibe ? 0.9 : 0.5} estica={1 - 0.15 * murcha} />
        </g>}
        naFrente={<g>
          {cas("ele", "braco")}{cas("ela", "braco")}
          {/* luz dourada vindo de cima */}
          <ellipse cx={BIB[0]} cy={BIB[1] + 120} rx={520} ry={520} fill="url(#gcOuro)" opacity={0.5 * luzB * Math.max(kBib, 0.5 * kInt)} style={{ mixBlendMode: "screen" }} />
          {kBib > 0.01 && (
            <g transform={`translate(${BIB[0]} ${BIB[1] - 30 * (1 - kBib) + 10 * Math.sin(a * 2)}) rotate(${3 * Math.sin(a * 1.4)}) scale(${0.95 * kBib})`} opacity={kBib} filter="url(#t2)">
              <BibliaDourada luz={luzB} a={a} />
            </g>
          )}
          {a < T_VOA && kInt > 0 && <Interro a={a} x={ip[0]} y={ip[1]} s={0.72} k={kInt} />}
          {/* carimbo NÃO É ELE */}
          {kCar > 0 && (
            <g transform={`translate(${TER_MEIO[0]} ${TER_MEIO[1] - 10})`}>
              <CarimboSelo txt="NÃO É ELE" k={kCar} rot={-10} w={360} />
            </g>
          )}
          <QuadroImpacto a={a} t={T_CARIMBO} x={TER_MEIO[0]} y={TER_MEIO[1] - 10} r={300} />
          <Susto x={QF.travesseiros.esq[0] + 70} y={940} k={bump(a, T_CARIMBO + 0.05, 0.05, 0.6)} />
          <Susto x={QF.travesseiros.dir[0] - 70} y={940} k={bump(a, T_CARIMBO + 0.05, 0.05, 0.6)} esp />
        </g>} />
    </>
  );
};
const camBiblia: Plano["cam"] = (a, de, ate) => {
  const p = ir(a, de, ate, 0, 1, linear);
  const o = ir(a, M.biblia - 0.1, M.biblia + 0.4, 0, 1);
  return [mix(1.42, 1.54, p), 540, mix(920, 890, o)];
};
const camNaoE = (a: number): Cam => {
  const p = ir(a, M.ali - 0.25, M.ali + 0.3, 0, 1, sai);
  const [tx, ty] = tremor(a, [T_CARIMBO], 22, 0.45);
  const z = mix(1.75, 2.05, p) + 0.08 * bump(a, T_CARIMBO, 0.02, 0.3);
  return [z, 540 + tx, mix(895, 910, p) + ty];
};

// ------------------------------------------------------------------ 7/8 · B1 — Casamento: "os dois se tornarão uma só carne" · "Dois. Não três."
const CAS_Y = 1440, CAS_S = 1.45;
const ELE_X = 380, ELA_X = 700;
const JES: Pt = [540, 1290];
const CORA: Pt = [540, 770];
/** véu (atrás dela) e coroinha de flores, em coordenadas da Ovelhinha */
const Veu: React.FC<{ a: number }> = ({ a }) => (
  <path d={`M-34 -252 C-78 -256 -100 -214 -104 -160 C-108 -120 ${-104 + 4 * Math.sin(a * 2)} -96 -92 -80 C-40 -66 40 -66 92 -80 C${104 - 4 * Math.sin(a * 2 + 1)} -96 108 -120 104 -160 C100 -214 78 -256 34 -252 Z`}
    fill="#fffaf0" opacity={0.55} stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
);
const Coroinha: React.FC = () => (
  <g>
    {[-34, -12, 12, 34].map((x, i) => (
      <g key={i} transform={`translate(${x} ${-246 - (i === 1 || i === 2 ? 6 : 0)})`}>
        {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-7} rx={5} ry={7} fill="#fffaf0" stroke={L} strokeWidth={2} transform={`rotate(${r})`} />)}
        <circle r={4} fill={DOURADO} stroke={L} strokeWidth={2} />
      </g>
    ))}
  </g>
);
const Gravata: React.FC = () => (
  <g transform="translate(0 -130)">
    <path d="M0 0 L-24 -13 L-24 13 Z M0 0 L24 -13 L24 13 Z" fill="#c2513a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
    <circle r={6} fill="#a9412e" stroke={L} strokeWidth={3} />
  </g>
);
const Buque: React.FC = () => (
  <g transform="translate(4 -14)">
    <path d="M-6 10 L0 46 L6 10 Z" fill="#7da05c" stroke={L} strokeWidth={2.6} />
    {[[-14, -4, "#e58a7a"], [12, -6, "#fbf1d6"], [0, -20, "#f0c768"], [-4, 4, "#f2b7a6"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={11} fill={c as string} stroke={L} strokeWidth={2.6} />)}
  </g>
);
/** dois dedos (V) da mão do Jesus; origem = mão */
const DoisDedos: React.FC = () => (
  <g transform="translate(9 -4)" fill="none" strokeLinecap="round">
    <path d="M-4 -6 L-10 -40 M6 -6 L14 -38" stroke={L} strokeWidth={15} />
    <path d="M-4 -6 L-10 -40 M6 -6 L14 -38" stroke={PELE.media} strokeWidth={7.6} />
  </g>
);
/** "1" num selinho redondo */
const Um: React.FC<{ s?: number; txt?: string }> = ({ s = 1, txt = "1" }) => (
  <g transform={`scale(${s})`}>
    <circle r={52} fill={COR.papelClaro} stroke={L} strokeWidth={7} />
    <text y={32} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={92} fill={VERM}>{txt}</text>
  </g>
);

const cenaCasamento = (a: number, parte: 1 | 2) => {
  const olhaUm = ir(a, M.dois1 - 0.1, M.dois1 + 0.2, 0, 1) * (1 - ir(a, M.uma - 0.1, M.uma + 0.1, 0, 1));
  // os dois "1" aparecem, voam e se fundem num coração
  const k1 = pk(a, M.dois1 - 0.05, 0.35);
  const voo = ir(a, M.uma - 0.05, M.so + 0.05, 0, 1, Easing.inOut(Easing.quad));
  const funde = a >= M.so + 0.05;
  const kCor = pk(a, M.so + 0.05, 0.4) * (1 + 0.06 * Math.sin(a * 6));
  const u1 = arco(a, M.uma - 0.05, M.so + 0.05, [ELE_X, 960], CORA, 140, Easing.inOut(Easing.quad));
  const u2 = arco(a, M.uma - 0.05, M.so + 0.05, [ELA_X, 975], CORA, 140, Easing.inOut(Easing.quad));
  // Jesus fala a frase; em "Dois." levanta dois dedos
  const ergue = parte === 2 ? acao(a, M.dois2 - 0.02, 0, 1, { prep: 0.12, dur: 0.12, recuo: 0.1, sobra: 0.15, assenta: 0.3 }) : 0;
  const bocaJ = falaB(a, "B1", M.jesus - 0.1, TF.B1 + 0.1);
  // o Terceiro pula e bate na redoma (parte 2)
  const tPulo = M.naoB - 0.12, tBate = M.naoB + 0.14;
  const kRed = parte === 2 ? ir(a, tPulo, tBate, 0, 1) : 0;
  const pisc = bump(a, tBate, 0.02, 0.5);
  const voa = parte === 2 && a >= tPulo;
  const bateu = a >= tBate;
  const pTer = !voa ? null : !bateu
    ? arco(a, tPulo, tBate, [1180, 1120], [850, 1190], 160, linear)
    : ([mix(850, 1000, ir(a, tBate + 0.15, tBate + 0.8, 0, 1)), 1190 + 260 * Math.pow(ir(a, tBate + 0.15, tBate + 0.8, 0, 1, linear), 2), 0] as [number, number, number]);
  const [, sqy] = amassa(a, [tBate], 0.4, 0.45);
  const sqx = bateu ? 1 - 0.45 * Math.exp(-6 * (a - tBate)) : 1.15;
  const reage = bump(a, tBate + 0.05, 0.05, 0.6);
  const exprC = reage > 0.3 ? "surpresa" : a > M.carne ? "ri" : "doce";
  const kTres = pk(a, M.tres - 0.05, 0.3);
  return (
    <>
      <DefsG />
      <Casamento a={a} id={`gc${6 + parte}`} naFrente={<g>
        {/* Jesus (pequeno, atrás) */}
        <g filter="url(#t2)">
          <Ps a={a} k={2} x={JES[0]} y={JES[1]} s={0.95} id={`gcJ${parte}`} {...JESUS2} expr={bocaJ > 0 ? "fala" : "sorri"} boca={bocaJ}
            olho={[0, olhaUm * -6]} maoE={[-70, -150]} maoD={ergue > 0.01 ? [mix(66, 96, ergue), mix(-128, -330, ergue)] : [66, -128]} objD={ergue > 0.6 ? <DoisDedos /> : undefined} />
        </g>
        {/* luz quente atrás do casal */}
        <ellipse cx={540} cy={1180} rx={420} ry={360} fill="url(#gcOuro)" opacity={0.35 + 0.25 * kCor} style={{ mixBlendMode: "screen" }} />
        {/* casal de mãos dadas */}
        <Casal x={ELE_X} y={CAS_Y} s={CAS_S} ss={[1, 1 + 0.01 * respira(a, 0.3)]} quem="ele" id={`gcCe${parte}`} expr={exprC} vira={0.35 + 0.2 * olhaUm} olhar={[8, -6 * olhaUm]}
          maoD={[100, -74]} maoE={[-70, -64]} piscar={pisca(a, 1)} reacao={reage > 0.3} boca={a > M.carne && reage < 0.3 ? 0.5 : undefined} depois={<g transform="scale(1.05)"><Gravata /></g>} />
        <Casal x={ELA_X} y={CAS_Y} s={CAS_S} ss={[1, 1 + 0.01 * respira(a, 0.3, 1)]} quem="ela" id={`gcCa${parte}`} expr={exprC} vira={-0.35 - 0.2 * olhaUm} olhar={[-8, -6 * olhaUm]}
          maoE={[-108, -74]} maoD={[62, -96]} piscar={pisca(a, 4)} reacao={reage > 0.3} objD={<Buque />} antes={<Veu a={a} />} depois={<Coroinha />} />
        {/* coraçãozinho entre as mãos */}
        <g transform={`translate(540 ${CAS_Y - 128 - 10 * Math.sin(a * 3)}) scale(${0.32 + 0.04 * Math.sin(a * 5)})`} filter="url(#t2)"><Coracao /></g>
        {/* os "1" */}
        {!funde && k1 > 0.01 && (
          <g>
            <g transform={`translate(${u1[0]} ${u1[1]}) rotate(${-8 + 20 * voo})`}><Um s={k1 * (1 - 0.3 * voo)} /></g>
            <g transform={`translate(${u2[0]} ${u2[1]}) rotate(${8 - 20 * voo})`}><Um s={k1 * (1 - 0.3 * voo)} /></g>
          </g>
        )}
        {funde && (
          <g>
            <g transform={`translate(${CORA[0]} ${CORA[1] + 6 * Math.sin(a * 2)}) scale(${1.5 * kCor})`} filter="url(#t2)"><Coracao /></g>
            <Brilhos a={a} cor="#fff3c4" pts={([[CORA[0] - 120, CORA[1] - 40, 22], [CORA[0] + 120, CORA[1] - 60, 26], [CORA[0] + 90, CORA[1] + 70, 16], [CORA[0] - 100, CORA[1] + 60, 14]] as [number, number, number][]).map(([x, y, r], i) => [x, y, r * pk(a, M.so + 0.1 + i * 0.07, 0.35)] as [number, number, number])} />
            <Impacto a={a} de={M.so + 0.05} x={CORA[0]} y={CORA[1]} r={110} n={10} />
          </g>
        )}
        {/* redoma dourada (dois, não três) */}
        {kRed > 0.01 && (
          <g>
            <ellipse cx={540} cy={1180} rx={310 * (0.85 + 0.15 * kRed)} ry={360 * (0.85 + 0.15 * kRed)} fill="#fff3c4" opacity={0.22 * kRed + 0.3 * pisc} />
            <ellipse cx={540} cy={1180} rx={310 * (0.85 + 0.15 * kRed)} ry={360 * (0.85 + 0.15 * kRed)} fill="none" stroke={DOURADO} strokeWidth={14 + 10 * pisc} opacity={0.95 * kRed} strokeDasharray="40 18" />
            {pisc > 0.05 && <g stroke="#fff6d6" strokeWidth={6} strokeLinecap="round" opacity={pisc}>
              {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M850 1190 l${-60 * Math.cos(i * 0.7 - 1.4)} ${-60 * Math.sin(i * 0.7 - 1.4)}`} transform={`rotate(180 850 1190)`} />)}
            </g>}
          </g>
        )}
        {pTer && (
          <g>
            <Ter x={pTer[0]} y={pTer[1]} s={0.6} rot={bateu ? 8 + 40 * ir(a, tBate + 0.15, tBate + 0.8, 0, 1) : -12} ss={bateu ? [sqx, sqy] : [1.1, 0.92]}
              id="gc8T" touca={false} expr={bateu ? (a < tBate + 0.3 ? "susto" : "abandonado") : "maroto"} brilho={0.6} a={a}
              maoE={bateu ? [-110, -250] : [-120, -200]} maoD={bateu ? [110, -250] : [60, -120]} boca={0.8} />
            {/* "3" riscado em cima dele */}
            {kTres > 0.01 && (
              <g transform={`translate(${770 + 6 * Math.sin(a * 3)} 985) rotate(-6) scale(${kTres})`}>
                <Um s={1} txt="3" />
                <path d="M-56 -56 L56 56" stroke={L} strokeWidth={22} strokeLinecap="round" transform={`scale(${c01((a - M.tres) / 0.15)})`} />
                <path d="M-56 -56 L56 56" stroke={VERM} strokeWidth={12} strokeLinecap="round" transform={`scale(${c01((a - M.tres) / 0.15)})`} />
              </g>
            )}
          </g>
        )}
        <QuadroImpacto a={a} t={tBate} x={850} y={1150} r={180} />
      </g>} />
    </>
  );
};

// ------------------------------------------------------------------ 9/10/11 · B2 — sentados na cama: deita no meio, rola o vídeo, cada um no seu brilho
const SENT_Y = QF.linhaCobertor + 88, SENT_S = 1.45;
const ELE_SX = QF.travesseiros.esq[0], ELA_SX = QF.travesseiros.dir[0];
const SEAT: Pt = [540, 1098];
/** cartões de vídeo subindo da tela do celular */
const Videos: React.FC<{ a: number; t0: number; t1: number; x: number; y: number; dir: number; paleta: string[]; id: string }> = ({ a, t0, t1, x, y, dir, paleta, id }) => {
  if (a < t0) return null;
  const n = 12;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ts = t0 + i * 0.2;
        if (ts > t1 || a < ts) return null;
        const u = (a - ts) / 1.3;
        if (u > 1) return null;
        const xx = x + dir * (90 + 230 * u + 30 * Math.sin(i * 2.1)) * (0.7 + 0.5 * hs(i, 3)), yy = y - 20 - 300 * sai(c01(u)) + 20 * hs(i, 4);
        const s = (0.5 + 0.6 * sai(c01(u * 3))) * (1 - 0.3 * u);
        const c = paleta[i % paleta.length];
        return (
          <g key={`${id}${i}`} transform={`translate(${xx.toFixed(1)} ${yy.toFixed(1)}) rotate(${(dir * (-8 + 16 * hs(i, 5))).toFixed(1)}) scale(${s.toFixed(3)})`} opacity={1 - Math.pow(u, 3)}>
            <rect x={-46} y={-32} width={92} height={64} rx={12} fill={c} stroke={L} strokeWidth={5} />
            {i % 3 === 2
              ? <path d="M0 18 C-22 4 -26 -8 -18 -16 C-10 -22 -2 -18 0 -10 C2 -18 10 -22 18 -16 C26 -8 22 4 0 18 Z" fill="#fff" />
              : <path d="M-10 -16 L18 0 L-10 16 Z" fill="#fff" stroke={L} strokeWidth={3} strokeLinejoin="round" />}
          </g>
        );
      })}
    </g>
  );
};
type SentP = { a: number; id: string; vE: number; vD: number; exprE: CasalProps["expr"]; exprD: CasalProps["expr"]; bocaE?: number; bocaD?: number; rolaE?: number; rolaD?: number; olE?: Pt; olD?: Pt; reacao?: boolean };
const casalSentado = ({ a, id, vE, vD, exprE, exprD, bocaE, bocaD, rolaE = 0, rolaD = 0, olE = [0, 0], olD = [0, 0], reacao }: SentP, camada: "corpo" | "bracos") => (
  <g>
    <Casal x={ELE_SX} y={SENT_Y} s={SENT_S} ss={[1, 1 + 0.012 * respira(a, 0.3)]} quem="ele" id={`${id}e${camada[0]}`} pose="sentado" camada={camada} expr={exprE} vira={vE} incl={-4 + 3 * vE}
      olhar={olE} luzTela={1} boca={bocaE} piscar={pisca(a, 1)} reacao={reacao}
      maoD={[18, -104]} maoE={[-34, -88]} objD={<g transform="rotate(-12)"><CelularMao id={`${id}ce${camada[0]}`} w={50} rola={rolaE} paleta="azul" brilho={0.5} /></g>} />
    <Casal x={ELA_SX} y={SENT_Y} s={SENT_S} ss={[1, 1 + 0.012 * respira(a, 0.3, 1.4)]} quem="ela" id={`${id}a${camada[0]}`} pose="sentado" camada={camada} expr={exprD} vira={vD} incl={4 + 3 * vD}
      olhar={olD} luzTela={1} boca={bocaD} piscar={pisca(a, 4)} reacao={reacao}
      maoE={[-18, -104]} maoD={[34, -88]} objE={<g transform="rotate(12)"><CelularMao id={`${id}ca${camada[0]}`} w={50} rola={rolaD} paleta="rosa" brilho={0.5} /></g>} />
  </g>
);
/** ponto do celular de cada um (cena) */
const FONE_E: Pt = [ELE_SX + 18 * SENT_S * 1.05, SENT_Y - 104 * SENT_S * 1.05];
const FONE_D: Pt = [ELA_SX - 18 * SENT_S, SENT_Y - 104 * SENT_S];

const cenaDeita = (a: number) => {
  const t0 = M.eleB - 0.06, t1 = M.deita + 0.06;
  const voando = a >= t0 && a < t1;
  const pousou = a >= t1;
  const [px, py, ang] = arco(a, t0, t1, [1200, 760], SEAT, 190, linear);
  const [sx, sy] = amassa(a, [t1], 0.4, 0.45);
  const ajeita = ir(a, M.meio - 0.1, M.meio + 0.15, 0, 1) * (1 - ir(a, M.meio + 0.45, M.meio + 0.6, 0, 1));
  const pega = ir(a, M.meio + 0.45, M.meio + 0.6, 0, 1);
  const puxa = acao(a, M.meio + 0.65, 0, 40, { prep: 0.12, dur: 0.12, recuo: 0.25, sobra: 0.15, assenta: 0.3 });
  const olham = bump(a, t1 + 0.05, 0.08, 0.55);
  const T: React.ReactNode = pousou ? (
    <Ter x={SEAT[0]} y={SEAT[1]} s={0.55} ss={[sx, sy]} id="gc9T" pernas="sentado" touca expr={a < t1 + 0.3 ? "susto" : "maroto"} brilho={0.8} a={a}
      maoD={ajeita > 0.05 ? [mix(80, 40, ajeita), mix(-150, -300, ajeita)] : pega > 0 ? [62 - puxa * 0.4, 24] : undefined}
      maoE={pega > 0 ? [-62 + puxa * 0.4, 24] : undefined} boca={0.5} olhar={[0, 2]} />
  ) : null;
  const sp: SentP = {
    a, id: "gc9", vE: mix(-0.35, 0.5, olham), vD: mix(0.35, -0.5, olham), exprE: olham > 0.3 ? "surpresa" : "feliz", exprD: olham > 0.3 ? "surpresa" : "doce",
    rolaE: a * 50, rolaD: a * 60, olE: [mix(-6, 10, olham), 8 * (1 - olham)], olD: [mix(6, -10, olham), 8 * (1 - olham)],
  };
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc9" luz="tela" puxa={puxa}
        naCama={<g>{casalSentado(sp, "corpo")}{T}</g>}
        naFrente={<g>
          {casalSentado(sp, "bracos")}
          {voando && <Ter x={px} y={py} s={0.55} rot={ang * 0.25 - 10} ss={[0.92, 1.12]} id="gc9Tv" pernas="sentado" touca expr="feliz" brilho={0.8} a={a} maoE={[-120, -220]} maoD={[120, -220]} boca={1} />}
          {pousou && <Impacto a={a} de={t1} x={SEAT[0]} y={SEAT[1] + 10} r={70} n={8} />}
          <ellipse cx={FONE_E[0]} cy={FONE_E[1] - 40} rx={200} ry={200} fill="url(#gcAzul)" opacity={0.35} style={{ mixBlendMode: "screen" }} />
          <ellipse cx={FONE_D[0]} cy={FONE_D[1] - 40} rx={200} ry={200} fill="url(#gcAzul)" opacity={0.35} style={{ mixBlendMode: "screen" }} />
        </g>} />
    </>
  );
};

const PAL_E = ["#f2c14e", "#f08a6b", "#8ad08a", "#c79bf0"], PAL_D = ["#ff9fb5", "#7fd3ff", "#f2c14e", "#8ad08a"];
const cenaRola = (a: number) => {
  const rE = a < M.rola1 ? a * 40 : M.rola1 * 40 + (a - M.rola1) * 260;
  const rD = a < M.rola2 ? a * 40 : M.rola2 * 40 + (a - M.rola2) * 300;
  const riE = a > M.video ? 0.35 + 0.5 * Math.abs(Math.sin(a * 11)) : 0;
  const riD = a > M.outro2 ? 0.35 + 0.5 * Math.abs(Math.sin(a * 12)) : 0;
  // o dedão: risquinho subindo na tela
  const dedo = (t: number, p: Pt) => a < t ? null : (
    <g transform={`translate(${p[0]} ${p[1] + 30 - ((a - t) * 140) % 60})`} opacity={0.9}>
      <path d="M0 0 l0 -34" stroke="#fffaf0" strokeWidth={6} strokeLinecap="round" />
      <path d="M-9 -26 L0 -38 L9 -26" stroke="#fffaf0" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  const sp: SentP = {
    a, id: "gc10", vE: -0.55, vD: 0.55, exprE: a > M.video ? "ri" : "feliz", exprD: a > M.outro2 ? "ri" : "doce", bocaE: riE || undefined, bocaD: riD || undefined,
    rolaE: rE, rolaD: rD, olE: [-8, 10], olD: [8, 10],
  };
  const olhaT = a < M.outro1 ? -1 : 1;
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc10" luz="tela" puxa={40}
        naCama={<g>
          {casalSentado(sp, "corpo")}
          <Ter x={SEAT[0]} y={SEAT[1]} s={0.55} id="gc10T" pernas="sentado" touca expr="maroto" brilho={0.8} a={a} olhar={[olhaT * 6, 0]} boca={0.6}
            maoE={[-62 + 16, 24]} maoD={[62 - 16, 24]} />
        </g>}
        naFrente={<g>
          {casalSentado(sp, "bracos")}
          <Videos a={a} t0={M.rola1} t1={FIM} x={FONE_E[0]} y={FONE_E[1]} dir={-1} paleta={PAL_E} id="gcve" />
          <Videos a={a} t0={M.rola2} t1={FIM} x={FONE_D[0]} y={FONE_D[1]} dir={1} paleta={PAL_D} id="gcvd" />
          {dedo(M.rola1, FONE_E)}{dedo(M.rola2, FONE_D)}
          <ellipse cx={FONE_E[0]} cy={FONE_E[1] - 40} rx={220} ry={220} fill="url(#gcAzul)" opacity={0.4} style={{ mixBlendMode: "screen" }} />
          <ellipse cx={FONE_D[0]} cy={FONE_D[1] - 40} rx={220} ry={220} fill="url(#gcAzul)" opacity={0.4} style={{ mixBlendMode: "screen" }} />
        </g>} />
    </>
  );
};
const camRola = (a: number): Cam => {
  const pan = ir(a, M.outro1 + 0.02, M.rola2 - 0.02, 0, 1, Easing.inOut(Easing.quad));
  const push = ir(a, M.um - 0.1, M.outro1, 0, 1, linear), push2 = ir(a, M.rola2, M.cada, 0, 1, linear);
  return [1.9 + 0.14 * mix(push, push2, pan) + 0.12 * bump(a, M.rola1, 0.05, 0.3) + 0.12 * bump(a, M.rola2, 0.05, 0.3), mix(420, 680, pan), mix(920, 940, pan) - 20 * push];
};

const cenaBrilho = (a: number) => {
  const esc = ir(a, M.cada - 0.1, M.cada + 0.35, 0, 1);
  const bolha = ir(a, M.cada, M.cada + 0.45, 0, 1, sai);
  const parede = ir(a, M.seu - 0.1, M.brilho + 0.2, 0, 1, suave);
  const sp: SentP = { a, id: "gc11", vE: -0.6, vD: 0.6, exprE: "ri", exprD: "ri", bocaE: 0.3 + 0.3 * Math.abs(Math.sin(a * 9)), bocaD: 0.3 + 0.3 * Math.abs(Math.sin(a * 10)), rolaE: a * 260, rolaD: a * 300, olE: [-8, 10], olD: [8, 10] };
  // bolha → parede de luz
  const luz = (l: number) => {
    const c = l < 0 ? FONE_E : FONE_D;
    const r = 260 * bolha;
    const xIn = 540 + l * 100; // borda de dentro da parede
    const x0 = mix(c[0] - r, l < 0 ? -60 : xIn, parede), x1 = mix(c[0] + r, l < 0 ? xIn : 1140, parede);
    const y0 = mix(c[1] - 40 - r, 300, parede), y1 = mix(c[1] - 40 + r, 1560, parede);
    const rr = mix(r, 30, parede);
    return (
      <g key={l} style={{ mixBlendMode: "screen" }}>
        <rect x={Math.min(x0, x1)} y={y0} width={Math.abs(x1 - x0)} height={y1 - y0} rx={rr} fill={parede > 0.5 ? `url(#gcParede${l < 0 ? "E" : "D"})` : "url(#gcAzul)"} opacity={mix(0.6, 0.42, parede)} />
        {parede > 0.3 && <path d={`M${xIn} 300 L${xIn} 1560`} stroke="#e6f7ff" strokeWidth={10} opacity={(parede - 0.3) / 0.7} filter="url(#gcb4)" />}
      </g>
    );
  };
  return (
    <>
      <DefsG />
      <QuartoFrente a={a} id="gc11" luz="tela" puxa={40}
        naCama={<g>
          {casalSentado(sp, "corpo")}
          <Ter x={SEAT[0]} y={SEAT[1]} s={0.55} id="gc11T" pernas="sentado" touca expr={a > M.brilho ? "feliz" : "maroto"} brilho={1} a={a} boca={0.8}
            maoE={a > M.brilho ? [-120, -230] : [-46, 24]} maoD={a > M.brilho ? [120, -230] : [46, 24]} olhar={[0, -2]} />
        </g>}
        naFrente={<g>
          {casalSentado(sp, "bracos")}
          <Videos a={a} t0={M.rola1} t1={FIM} x={FONE_E[0]} y={FONE_E[1]} dir={-1} paleta={PAL_E} id="gcve" />
          <Videos a={a} t0={M.rola2} t1={FIM} x={FONE_D[0]} y={FONE_D[1]} dir={1} paleta={PAL_D} id="gcvd" />
        </g>} />
      {/* escurece o quarto e cada um fica dentro do próprio brilho */}
      <rect x={-400} y={-400} width={1880} height={2720} fill="#0b0d1c" opacity={0.45 * esc} />
      {esc > 0.01 && luz(-1)}{esc > 0.01 && luz(1)}
      {/* o Terceiro no meio, aceso */}
      <ellipse cx={SEAT[0]} cy={SEAT[1] - 80} rx={150} ry={180} fill="url(#gcAzul)" opacity={0.6 * esc} style={{ mixBlendMode: "screen" }} />
      <Brilhos a={a} cor="#e6f7ff" pts={([[540, 860, 18], [470, 960, 12], [610, 940, 14]] as [number, number, number][]).map(([x, y, r], i) => [x, y, r * pk(a, M.brilho + i * 0.08, 0.35)] as [number, number, number])} />
    </>
  );
};

// ------------------------------------------------------------------ 12/13 · B3 — a cama ESTICA
/** noites que batem ("toc") */
const NOITES = [M.noiteB3, M.espaco, M.entre, M.voces + 0.25];
const LARGS = [820, 1200, 1600, 2050, 2500];
const LARGS2: [number, number][] = [[M.cresce, 3000], [M.mais, 3500], [M.pouco, 4000]];
/** degraus de largura: [instante, de, para] */
const DEGRAUS: [number, number, number][] = [
  ...NOITES.map((t, i) => [t, LARGS[i], LARGS[i + 1]] as [number, number, number]),
  ...LARGS2.map(([t, v], i) => [t, i === 0 ? LARGS[LARGS.length - 1] : LARGS2[i - 1][1], v] as [number, number, number]),
];
const largDe = (a: number) => {
  let l = LARGS[0];
  DEGRAUS.forEach(([t, v0, v1]) => { if (a >= t - 0.1) l = acao(a, t, v0, v1, { prep: 0.1, dur: 0.1, recuo: 0.05, sobra: 0.08, assenta: 0.3 }); });
  return l;
};
/** zoom do quarto acompanhando a cama, com atraso (a cama estica além do quadro e a câmera corre atrás) */
const zoomDe = (a: number) => {
  const alvo = (l: number) => Math.min(1, 880 / (l + 150));
  let z = alvo(LARGS[0]);
  DEGRAUS.forEach(([t, , v1]) => { z = mix(z, alvo(v1), ir(a, t + 0.05, t + 0.4, 0, 1)); });
  return z;
};
const cenaEstica = (a: number) => {
  const larg = largDe(a);
  const z = zoomDe(a);
  const T0 = travesseirosDeCima(larg);
  const tocs = [...NOITES, ...LARGS2.map(([t]) => t)];
  const toc = Math.max(0, ...tocs.map((t) => bump(a, t, 0.02, 0.3)));
  // o Terceiro (fora do quarto, pra não encolher com o zoom): esparrama e cresce
  const fim = ir(a, M.pouco, M.pouco + 0.5, 0, 1, sai);
  const sT = mix(0.78, 0.95, ir(a, NOITES[0], NOITES[3] + 0.4, 0, 1)) * mix(1, 1.45, ir(a, M.cresce, M.pouco + 0.4, 0, 1));
  const [cx, cy] = topoTela([0, mix(-260, -120, ir(a, NOITES[0], M.pouco, 0, 1))], z);
  const abre = ir(a, NOITES[0], NOITES[2], 0, 1);
  const balT = balanco(a, tocs, 6, 2.2, 4);
  // fita métrica entre as cabeças (a partir de "cresce")
  const kFita = ir(a, M.cresce - 0.15, M.cresce + 0.1, 0, 1, sai);
  const pE = topoTela(T0.esq, z), pD = topoTela(T0.dir, z);
  const FITA_Y = 840;
  const txt = a < M.mais - 0.05 ? "1 m" : a < M.pouco - 0.05 ? "3 m" : "10 m";
  const larF = (pD[0] - pE[0]) * kFita;
  const brrr = ir(a, NOITES[1], NOITES[2], 0, 1);
  return (
    <>
      <DefsG />
      {cenaTopo({ a, id: "gc12", larg, zoom: z, treme: 0.5 * brrr, expr: "sono" })}
      {/* poeirinha nas pontas a cada "toc" */}
      {tocs.map((t, i) => {
        const pl = topoTela([-larg / 2 - 40, 0], z), pr = topoTela([larg / 2 + 40, 0], z);
        return <g key={i}><Impacto a={a} de={t} x={pl[0]} y={pl[1]} r={60} n={6} /><Impacto a={a} de={t} x={pr[0]} y={pr[1]} r={60} n={6} /></g>;
      })}
      <Ter x={cx} y={cy + balT} s={sT} rot={balT * 0.6} id="gc12T" pernas="deitado" touca expr={fim > 0.5 ? "feliz" : "maroto"} brilho={0.9} a={a} boca={0.6 + 0.4 * fim}
        maoE={[mix(-125, -190, abre) - 40 * fim, mix(-20, -130, abre)]} maoD={[mix(125, 190, abre) + 40 * fim, mix(-20, -130, abre)]} olhar={[0, 3]} pisca={fim > 0.5 ? 0 : 0.2} />
      <ellipse cx={cx} cy={cy} rx={260 * sT} ry={260 * sT} fill="url(#gcAzul)" opacity={0.35} style={{ mixBlendMode: "screen" }} />
      {/* mãozinhas do casal tremendo de frio (setinhas de afastamento) */}
      {kFita > 0.01 && (
        <g opacity={c01(kFita * 2)}>
          {[pE, pD].map((p, i) => <path key={i} d={`M${p[0]} ${FITA_Y + 20} L${p[0]} ${p[1] - 40}`} stroke={COR.papelClaro} strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" opacity={0.85} />)}
          <g transform={`translate(${(pE[0] + pD[0]) / 2} ${FITA_Y})`}>
            <FitaMetrica larg={Math.max(140, larF)} txt={txt} />
          </g>
        </g>
      )}
      {/* toc: a cama inteira dá um tranco */}
      {toc > 0.05 && <rect x={-400} y={-400} width={1880} height={2720} fill="#fffaf0" opacity={0.06 * toc} />}
    </>
  );
};
const camEstica = (a: number): Cam => {
  const tocs = [...NOITES, ...LARGS2.map(([t]) => t)];
  const [tx, ty] = tremor(a, tocs, 10, 0.3);
  return [1.04 + 0.03 * Math.max(0, ...tocs.map((t) => bump(a, t, 0.02, 0.25))), 540 + tx, 960 + ty];
};

// ------------------------------------------------------------------ letreiros (HUD)
const LetreiroGancho: React.FC<{ a: number }> = ({ a }) => {
  // quadro 0 já com a promessa; em "terceiro" troca
  const sai1 = ir(a, M.terceiro - 0.14, M.terceiro - 0.04, 1, 0);
  const k2 = pk(a, M.terceiro - 0.06, 0.32);
  const bate = bump(a, M.dois, 0.05, 0.3);
  return (
    <>
      {sai1 > 0.01 && (
        <Quadro x={540} y={478} rot={-1.5 + 0.6 * Math.sin(a * 2)} k={sai1} larg={800} linhas={[
          { t: "VOCÊS NÃO", tam: 86 },
          { t: "DORMEM MAIS", tam: 86 },
          { t: "SÓ OS DOIS", tam: 128, cor: VERM, k: 1 + 0.12 * bate },
        ]} />
      )}
      {k2 > 0.01 && (
        <Quadro x={540} y={476} rot={1.5 + 0.5 * Math.sin(a * 2)} k={k2} larg={760} linhas={[
          { t: "TEM UM", tam: 84 },
          { t: "TERCEIRO", tam: 150, cor: VERM, k: 1 + 0.1 * bump(a, M.terceiro + 0.2, 0.05, 0.3) },
          { t: "NA CAMA", tam: 84, k: pk(a, M.cama - 0.08, 0.3) },
        ]} />
      )}
    </>
  );
};

// ================================================================== planos
const P5_DE = T.H3 - 0.12;
const P6_DE = M.ali - 0.22;
export const PLANOS_GANCHO: Plano[] = [
  // 1 · "Vocês não dormem mais só os dois. Tem um terceiro na cama." — vista de cima, quadro 0 já com a promessa
  {
    de: -INICIO,
    cam: (a) => {
      const p = ir(a, -INICIO, M.terceiro - 0.05, 0, 1, linear);
      const pu = ir(a, M.terceiro - 0.04, M.terceiro + 0.22, 0, 1, Easing.out(Easing.back(1.6)));
      const [tx, ty] = tremor(a, [M.cama + 0.12], 9, 0.35);
      return [mix(mix(1.04, 1.1, p), 1.5, pu), 540 + tx, mix(960, 964, pu) + ty];
    },
    hud: (a) => <LetreiroGancho a={a} />,
    cena: cenaGancho,
  },
  // 2 · "Toda noite." — close no relógio, três piscadas
  {
    de: M.toda - 0.1,
    cam: (a, de, ate) => {
      const p = ir(a, de, ate, 0, 1, linear);
      const j = Math.max(0, ...BATIDAS.map((t) => bump(a, t + 0.08, 0.03, 0.2)));
      return [mix(1.95, 2.2, p) + 0.1 * j, 800, mix(985, 1000, p)];
    },
    hud: (a) => (
      <>
        <Quadro x={540} y={420} rot={-2} k={pk(a, M.toda - 0.1, 0.3)} larg={620} linhas={[{ t: "TODA NOITE", tam: 112, cor: VERM, k: 1 + 0.12 * bump(a, M.noite, 0.05, 0.3) }]} />
        <Luas a={a} />
      </>
    ),
    cena: cenaTodaNoite,
  },
  // 3 · "Ele é o último que você olha antes de dormir…" — close dela com o Terceiro na mão; apaga e ele cai no peito
  {
    de: T.H2 - 0.1,
    cam: (a, de) => {
      const p = ir(a, de, M.dormir, 0, 1, linear);
      const d = ir(a, M.dormir + 0.1, M.dormir + 0.6, 0, 1);
      const [tx, ty] = tremor(a, [M.dormir + 0.44], 8, 0.3);
      return [mix(1.85, 2.25, p) - 0.1 * d, mix(780, 760, p) + tx, mix(1000, 1010, p) + 40 * d + ty];
    },
    hud: (a) => (
      <>
        {a >= M.ultimo - 0.06 && <Etiqueta texto="ÚLTIMO" de={fq(M.ultimo - 0.06)} x={540} y={400} tam={96} rot={-4} cor={COR.papelClaro} fundo={VERM} />}
      </>
    ),
    cena: cenaUltimo,
  },
  // 4 · "…e o primeiro quando acorda." — amanhece num piscar; de olhos fechados ela pega o Terceiro; ele dá bom dia
  {
    de: M.e2 - 0.1,
    cam: (a) => {
      const pu = ir(a, M.primeiro - 0.12, M.primeiro + 0.2, 0, 1, Easing.out(Easing.back(1.3)));
      const p2 = ir(a, M.primeiro + 0.2, T.H3, 0, 1, linear);
      return [mix(1.12, 2.0, pu) + 0.12 * p2, mix(540, 700, pu), mix(860, 990, pu)];
    },
    hud: (a) => (
      <>
        {a >= M.primeiro - 0.06 && <Etiqueta texto="PRIMEIRO" de={fq(M.primeiro - 0.06)} x={540} y={400} tam={96} rot={3} cor={COR.tinta} fundo="#f6d98a" />}
      </>
    ),
    cena: cenaPrimeiro,
  },
  // 5 · "E a Bíblia fala de um terceiro que tem que estar ali." — Bíblia dourada; sobe o "?" e paira no meio
  {
    de: P5_DE,
    cam: camBiblia,
    cena: (a) => cenaBiblia(a, false),
  },
  // 6 · "…ali. Não é ele." — punch no Terceiro se exibindo; carimbo NÃO É ELE (hit-stop + tremor); o "?" vai pro canto
  {
    de: P6_DE, flash: false,
    cam: camNaoE,
    hud: (a) => {
      if (a < T_VOA) return null;
      const p0 = tela(camNaoE(T_VOA), interroPos(T_VOA));
      const v = ir(a, T_VOA, T_VOA + 0.45, 0, 1, Easing.inOut(Easing.quad));
      const [x, y] = arco(a, T_VOA, T_VOA + 0.45, p0, CANTO, 120, Easing.inOut(Easing.quad));
      return <Interro a={a} x={x} y={y} s={mix(0.72 * camNaoE(T_VOA)[0], 0.4, v)} rot={-20 * Math.sin(v * Math.PI)} />;
    },
    cena: (a) => cenaBiblia(a, true),
  },
  // 7 · "Jesus disse: os dois se tornarão uma só carne." — casamento; "1" + "1" = coração
  {
    de: T.B1 - 0.15,
    cam: (a, de) => {
      const p = ir(a, de, M.dois1, 0, 1, linear);
      const c = ir(a, M.uma - 0.1, M.so + 0.2, 0, 1);
      return [mix(1.0, 1.1, p) + 0.04 * c, 540, mix(1000, 1040, p) - 30 * c];
    },
    hud: (a) => (
      <>
        <InterroCanto a={a} />
        {a >= M.disse - 0.1 && <Etiqueta texto="MT 19:5" de={fq(M.disse - 0.1)} x={540} y={305} tam={56} rot={-3} cor={COR.papelClaro} fundo={VERM} />}
        <Quadro x={520} y={470} rot={-2} k={pk(a, M.uma - 0.08, 0.3)} larg={700} linhas={[{ t: "UMA SÓ CARNE", tam: 112, cor: VERM, k: 1 + 0.1 * bump(a, M.carne, 0.05, 0.3) }]} />
      </>
    ),
    cena: (a) => cenaCasamento(a, 1),
  },
  // 8 · "Dois. Não três." — Jesus levanta dois dedos; o Terceiro bate na redoma
  {
    de: M.dois2 - 0.1,
    cam: (a, de) => {
      const p = ir(a, de, M.naoB, 0, 1, linear);
      const [tx, ty] = tremor(a, [M.naoB + 0.14], 18, 0.4);
      return [mix(1.3, 1.36, p), mix(560, 600, ir(a, M.naoB - 0.2, M.naoB + 0.1, 0, 1)) + tx, 1150 + ty];
    },
    hud: (a) => (
      <>
        <InterroCanto a={a} />
        <Quadro x={510} y={440} rot={-2} k={pk(a, M.dois2 - 0.08, 0.3)} larg={620} linhas={[
          { t: "DOIS.", tam: 140, k: 1 + 0.12 * bump(a, M.dois2 + 0.1, 0.05, 0.3) },
          { t: "NÃO TRÊS.", tam: 112, cor: VERM, k: pk(a, M.naoB - 0.06, 0.3) },
        ]} />
      </>
    ),
    cena: (a) => cenaCasamento(a, 2),
  },
  // 9 · "Só que agora ele deita no meio." — sentados na cama; o Terceiro pula e cai no meio, ajeita a touca e puxa o cobertor
  {
    de: T.B2 - 0.12,
    cam: (a, de) => {
      const p = ir(a, de, M.meio + 0.6, 0, 1, linear);
      const [tx, ty] = tremor(a, [M.deita + 0.06], 14, 0.35);
      return [mix(1.22, 1.38, p), 540 + tx, mix(980, 1010, p) + ty];
    },
    hud: (a) => <InterroCanto a={a} />,
    cena: cenaDeita,
  },
  // 10 · "Um rola um vídeo, o outro rola outro." — close nele, chicote pra ela
  {
    de: M.um - 0.1,
    cam: camRola,
    hud: (a) => <InterroCanto a={a} />,
    cena: cenaRola,
  },
  // 11 · "Cada um no seu brilho." — a câmera abre; cada um na sua bolha de luz, que vira parede; o Terceiro no meio
  {
    de: M.cada - 0.1, flash: false,
    cam: (a, de) => {
      const p = ir(a, de, M.seu, 0, 1, Easing.inOut(Easing.quad));
      return [mix(2.05, 1.06, p), mix(680, 540, p), mix(970, 960, p)];
    },
    hud: (a) => (
      <>
        <InterroCanto a={a} />
        <Quadro x={520} y={440} rot={-1.5} k={pk(a, M.cada - 0.06, 0.3)} larg={700} linhas={[
          { t: "CADA UM NO", tam: 90 },
          { t: "SEU BRILHO", tam: 128, cor: "#2f8fc0", k: pk(a, M.seu - 0.08, 0.3) },
        ]} />
      </>
    ),
    cena: cenaBrilho,
  },
  // 12/13 · "E a cada noite, o espaço entre vocês cresce mais um pouco." — a cama estica; fita métrica; o Terceiro gigante
  {
    de: T.B3 - 0.1,
    cam: camEstica,
    hud: (a) => {
      const n = NOITES.filter((t) => a >= t - 0.04).length;
      const cresce = a >= M.cresce - 0.1;
      const kN = pk(a, M.noiteB3 - 0.1, 0.3) * (1 - ir(a, M.cresce - 0.2, M.cresce - 0.08, 0, 1));
      const nums = Array.from({ length: n }, (_, i) => `${i + 1}`).join(" · ") + (n >= 4 ? "…" : "");
      return (
        <>
          <InterroCanto a={a} />
          {kN > 0.01 && <Quadro x={510} y={430} rot={-2} k={kN} larg={640} linhas={[
            { t: "NOITE", tam: 84 },
            { t: n ? nums : " ", tam: 116, cor: VERM, k: 1 + 0.15 * Math.max(0, ...NOITES.map((t) => bump(a, t, 0.03, 0.25))) },
          ]} />}
          {cresce && <Quadro x={510} y={430} rot={1.5} k={pk(a, M.cresce - 0.1, 0.3)} larg={660} linhas={[
            { t: "O ESPAÇO", tam: 96 },
            { t: "CRESCE", tam: 150, cor: VERM, k: 1 + 0.12 * Math.max(0, ...LARGS2.map(([t]) => bump(a, t, 0.03, 0.25))) },
          ]} />}
        </>
      );
    },
    cena: cenaEstica,
  },
];
void FIM;
