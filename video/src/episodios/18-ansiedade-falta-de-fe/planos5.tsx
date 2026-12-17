// Planos do ep. 18 — PARTE 5 (104,90 → fim): a OBJEÇÃO ("e se eu oro e não passa?" · o espinho do Paulo · "a minha graça te basta"
// · Deus te segura debaixo do peso) e o FECHO no MESMO quarto do quadro 0 (rabiscos → X em "Deus te largou" → lança a bola de
// rabiscos, que vira luz na janela → sentinela de luz na porta, coração desacelera, ela dorme) + CTA "manda pra quem acorda ansioso".
// O último plano termina no enquadramento do quadro 0 (câmera [1.42, 990, 495]) para emendar o loop.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, congela, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { M as MO } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto, ir, mola, pisca, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { ET, F, H, k01, pk, Plano } from "./comum";
import { CamaFrente, PoeiraFeixe, Q18, RelogioCriado } from "./cenarios";
import {
  AviaoPapel, BolaRabiscos, DEITADA, maoBola, OvelhaLanca, Espinho, espinhoPaulo, Mascara, MaosLuz, OvelhaAjoelhada, OvelhaDeitada, OvelhaDeitadaProps, OvelhaPedra,
  Paulo, PedraPeso, PlacaPapel, PulsoCoracao, RaioLuz, SentinelaLuz,
} from "./elenco";
import { BalaoPensa, CartazCTA, Contador, Faisca5, Halo, JanelaOuro, Luz, LUZ5, mixMat, PalavrasOuro, pulsoVariavel, Zzz5 } from "./extra5_pecas";
import { DURACAO, T, palavra as w } from "./tempos";

type Pt = [number, number];
type N = React.ReactNode;

// ------------------------------------------------------------------ tempos (palavras da narração)
const M = {
  mas: w("O1", "Mas"), oro: w("O1", "oro"), nao1: w("O1", "não"), passa: w("O1", "passa?"),
  paulo: w("O2", "Paulo"), pediu: w("O2", "pediu"), tres: w("O2", "três"), vezes: w("O2", "vezes"), pra: w("O2", "pra"), deus2: w("O2", "Deus"),
  tirar: w("O2", "tirar"), espinho: w("O2", "espinho."), e: w("O2", "E"), ouviu: w("O2", "ouviu:"),
  a3: w("J3", "A"), minha: w("J3", "minha"), graca: w("J3", "graça"), te3: w("J3", "te"), basta: w("J3", "basta."),
  vezes3: w("O3", "vezes"), deus3: w("O3", "Deus"), nao3: w("O3", "não"), tira: w("O3", "tira"), peso: w("O3", "peso."),
  ele3: w("O3", "Ele"), segura: w("O3", "segura"), debaixo: w("O3", "debaixo"), dele: w("O3", "dele."),
  cabeca: w("F1", "Cabeça"), desliga: w("F1", "desliga"), naoF: w("F1", "não", 2), prova: w("F1", "prova"), deusF: w("F1", "Deus"), largou: w("F1", "largou."),
  lanca: w("F1", "Lança"), eleF: w("F1", "ele"), toda: w("F1", "toda"), ansiedade: w("F1", "ansiedade,"), porque: w("F1", "porque"), cuida: w("F1", "cuida"), voce: w("F1", "você."),
  manda: w("F2", "Manda"), video: w("F2", "vídeo"), quem: w("F2", "quem"), acorda: w("F2", "acorda"), ansioso: w("F2", "ansioso"),
  finge: w("F2", "finge"), tudo: w("F2", "tudo"), bem: w("F2", "bem."),
};

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpPt = (p: Pt, r: Pt, k: number): Pt => [lerp(p[0], r[0], k), lerp(p[1], r[1], k)];
const f1 = (n: number) => n.toFixed(1);
const sino = Easing.inOut(Easing.sin);
const ease = Easing.out(Easing.cubic);
/** decaimento exponencial depois de t (0 antes) */
const pulsoT = (a: number, t: number, v = 6) => (a < t ? 0 : Math.exp(-(a - t) * v));

/** camada SVG 1920x1080 (sem filtro; o desenho vivo leva t2 por dentro) */
const V: React.FC<{ children: N }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** grupo posicionado com o tremor de tinta v2 */
const G: React.FC<{ x: number; y: number; s?: number; rot?: number; sx?: number; sy?: number; op?: number; children: N }> = ({ x, y, s = 1, rot = 0, sx = 1, sy = 1, op, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})`} filter="url(#t2)" opacity={op}>{children}</g>
);
const resp = (a: number, k = 2.4, amp = 0.012) => 1 + amp * Math.sin(a * k);

// ------------------------------------------------------------------ QUARTO (mesma composição do quadro 0)
const HX = Q18.cx, HY = Q18.linhaCobertor; // origem da OvelhaDeitada (escala 1, como no quadro 0)
const JAN = Q18.jan;
/** a máscara sorridente do item 1, deitada no criado-mudo (encostada no pé do abajur) */
const MASC = { x: 1340, y: 468, s: 0.58, rot: -18 };

const Quarto5: React.FC<{
  a: number; id: string; paz?: number; janela?: number; flash?: number; hora?: string; mascara?: number;
  atras?: N; cabeca?: N; cama?: boolean; frente?: N; cima?: N;
}> = ({ a, id, paz = 0, janela = 0, flash = 0, hora, mascara = 1, atras, cabeca, cama = true, frente, cima }) => (
  <>
    <F n="quartoMadrugada" />
    {paz > 0.002 && <F n="quartoMadrugadaPaz" style={{ opacity: c01(paz) }} />}
    <V>
      <JanelaOuro k={janela} flash={flash} a={a} x={JAN.x} y={JAN.y} w={JAN.w} h={JAN.h} id={`${id}j`} />
      {hora && <g transform={`translate(${Q18.relogio[0]} ${Q18.relogio[1]})`} filter="url(#t2)"><RelogioCriado hora={hora} brilho={lerp(1, 0.75, paz)} /></g>}
      {mascara > 0 && (
        <Luz id={`${id}mL`} m={mixMat(LUZ5.noite, LUZ5.paz, paz)}>
          <g transform={`translate(${MASC.x} ${MASC.y}) rotate(${f1(MASC.rot + (mascara < 1 ? 0 : 0))})`}><Mascara s={MASC.s} /></g>
        </Luz>
      )}
      {atras}
      {cabeca}
      {cama && <CamaFrente k={paz} id={`${id}cf`} />}
      {frente}
      {cima}
    </V>
  </>
);

/** cabeça da ovelha deitada (camada de trás) */
const CabecaDeitada: React.FC<Omit<OvelhaDeitadaProps, "camada"> & { dy?: number }> = ({ dy = 0, ...p }) => (
  <G x={HX} y={HY + dy}><OvelhaDeitada {...p} camada="fundo" travesseiro={false} /></G>
);
/** mãos no cobertor + coração (bpm variável sem pular) */
const FrenteDeitada: React.FC<{ id: string; a: number; dorme?: boolean; bpm: [number, number, number, number] | number; tum?: boolean; maos?: boolean; bracos?: N }> = ({ id, a, dorme, bpm, tum = true, maos = true, bracos }) => {
  const [b0, b1, t0, t1] = typeof bpm === "number" ? [bpm, bpm, 0, 1] : bpm;
  const [aE, b] = pulsoVariavel(a, b0, b1, t0, t1);
  const r = Math.sin(a * (dorme ? 1.6 : 2.6)) * 5;
  return (
    <G x={HX} y={HY}>
      <OvelhaDeitada id={id} camada="frente" a={a} dorme={dorme} cobertor={false} bpm={null} maos={maos} />
      <g transform={`translate(0 ${f1(DEITADA.peito[1] - r * 0.6)})`}><PulsoCoracao a={aE} bpm={b} s={0.85} texto={tum} /></g>
      {bracos}
    </G>
  );
};

/** centro dos rabiscos (pensamentos) acima da cabeça */
const RB: Pt = [905, 438];
const sv = (x: number) => { const t = c01(x); return t * t * (3 - 2 * t); };
/** rabiscos girando com um halo claro atrás (pra ler em cima da cabeceira escura) */
/** pedra do peso com o rótulo ACIMA da cabeça da ovelha (o rótulo de PedraPeso fica escondido atrás da touca) */
const PedraRot: React.FC = () => (
  <g>
    <PedraPeso w={290} h={190} />
    <text x={0} y={-128} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill="#fff3d6" stroke="#4a3a2e" strokeWidth={7} strokeLinejoin="round" style={{ paintOrder: "stroke" }}>PESO</text>
  </g>
);
const Rabiscos: React.FC<{ a: number; x: number; y: number; s: number; ang: number; junta: number; seed?: number; halo?: number }> = ({ a, x, y, s, ang, junta, seed = 3, halo = 1 }) => (
  <g transform={`translate(${f1(x)} ${f1(y)})`}>
    <ellipse cx={0} cy={0} rx={175 * s} ry={128 * s} fill="#eef0ff" opacity={0.42 * halo} filter="url(#bri2)" />
    <g transform={`rotate(${f1(ang % 360)}) scale(${f1(s)})`} filter="url(#t2)">
      <BolaRabiscos r={46} junta={junta} a={a} n={6} seed={seed} />
    </g>
  </g>
);

// ------------------------------------------------------------------ CELA (Paulo)
const PX = 700, PY = 880, PS = 1.5; // Paulo sentado no banco do PNG
const KX = 760, KY = 905; // Paulo de joelhos (no feixe)
/** contadores de pedidos (1, 2, 3) em fila, no canto de cima à direita: vazios → acendem com pop */
const T_CONT = [M.pediu, M.tres, M.vezes];
const Contadores: React.FC<{ a: number; sai?: number }> = ({ a, sai = 0 }) => (
  <g opacity={1 - sai} filter="url(#t2)">
    {[0, 1, 2].map((i) => {
      const t = T_CONT[i], x = 1250 + i * 178, y = 205;
      const aceso = a >= t - 0.04;
      const k = aceso ? mola(a, t - 0.04, { damping: 9, stiffness: 280 }) : 1;
      const s = aceso ? 2.1 - 1.1 * k : 0.86;
      const ent = mola(a, M.paulo - 0.1 + i * 0.06, { damping: 12, stiffness: 200 });
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 1) * 4}) scale(${f1(ent)})`}>
          <Contador n={i + 1} r={66} k={s} aceso={aceso} />
        </g>
      );
    })}
    {T_CONT.map((t, i) => <Impacto key={i} a={a} de={t} x={1250 + i * 178} y={205} r={95} n={10} />)}
  </g>
);

// ------------------------------------------------------------------ ESTRADA (o peso)
const OX = 990, OY = 830, OS = 1.4; // ovelha com a pedra
const OY2 = 760; // no plano das mãos de luz (mais alta, pra as mãos ficarem acima da faixa)
const AJX = 1300, AJY = 886; // ovelha de joelhos no tapete (O1)

// ================================================================== PLANOS
export const PLANOS5: Plano[] = [
  // 1 · O1 "Mas e se eu oro e não passa?" — de joelhos ao lado da cama, orando; balão com o coração ainda disparado;
  //     em "não" ela abre UM olho e espia o relógio (04:11 → 04:12: passou uma hora); etiqueta E SE NÃO PASSA?
  {
    de: T.O1 - 0.08, virada: true,
    cam: (a, de) => camEntre(a, de, M.passa + 0.45, [1.04, 1010, 560], [1.26, 1190, 610], sino),
    tremor: (a) => tremor(a, [M.nao1 + 0.25], 4, 0.25),
    cena: (a) => {
      const espia = a > M.nao1 - 0.03;
      const nod = c01(acao(a, M.oro + 0.02, 0, 1, { prep: 0.14, dur: 0.12, recuo: 0.35, sobra: 0.25, assenta: 0.35 }));
      const solta = k01(a, M.nao1 - 0.1, M.nao1 + 0.1);
      const incl = espia ? -3 : 4 * nod + 1.5 * Math.sin(a * 2.1);
      const maos: Pt = [0, -112 - 12 * nod * (1 - solta)];
      const vira = espia ? -0.22 : 0.05 * Math.sin(a * 1.4);
      const flip = M.nao1 + 0.25;
      const [bA, bB] = pulsoVariavel(a, 150, 176, M.passa - 0.1, M.passa + 0.3);
      const kb = mola(a, T.O1 + 0.05, { damping: 12, stiffness: 170 });
      const susto = pulsoT(a, M.passa, 7);
      return (
        <Quarto5 a={a} id="p51" cama={false} hora={a < flip ? "04:11" : "04:12"}
          cima={(
            <>
              <Impacto a={a} de={flip} x={Q18.relogio[0]} y={Q18.relogio[1] - 40} r={70} n={8} />
              {/* a ovelha de joelhos no tapete, mãos juntas */}
              <G x={AJX} y={AJY} s={1.4} sy={resp(a) * (1 - 0.03 * nod)} sx={1 + 0.02 * nod}>
                <OvelhaAjoelhada id="p51o" expr={espia ? "medo" : "reza"} maoE={[maos[0] - 12, maos[1]]} maoD={[maos[0] + 12, maos[1]]} incl={incl} vira={vira}
                  olhar={espia ? [-3.4, -3.6] : [0, 0]} orelha={espia ? 0.25 + 0.2 * susto : 0.1} />
                {/* um olho só: o da direita continua fechado */}
                {espia && (
                  <g transform={`translate(${f1(25 + vira * 16)} ${-189 + 22})`}>
                    <ellipse cx={0} cy={0} rx={12} ry={15} fill={MO.la} />
                    <path d="M-9 -1 q9 8 18 0" stroke={MO.linha} strokeWidth={4} fill="none" strokeLinecap="round" />
                  </g>
                )}
              </G>
              {/* balão de pensamento: o coração continua disparado */}
              <g transform={`translate(1590 ${f1(395 + 6 * Math.sin(a * 1.8))})`}>
                <BalaoPensa k={kb} rx={150} ry={112} cauda={[-205, 230]}>
                  <g transform={`translate(0 18) scale(${f1(0.92 + 0.1 * susto)})`}><PulsoCoracao a={bA} bpm={bB} s={1} /></g>
                </BalaoPensa>
              </g>
            </>
          )}
        />
      );
    },
    hud: () => <H>{ET("E SE NÃO PASSA?", M.nao1 - 0.06, 1590, 610, 64, -3, COR.verm)}</H>,
  },

  // 2 · O2 "Paulo pediu…" — a cela; Paulo sentado ORANDO com o espinho no ombro; em "pediu" acende o contador 1
  {
    de: M.paulo - 0.1, virada: false,
    cam: (a, de) => camEntre(a, de, M.tres, [1.0, 920, 540], [1.1, 830, 560], sino),
    tremor: (a) => tremor(a, [M.pediu], 5, 0.25),
    cena: (a) => {
      const dor = pulsoT(a, M.paulo + 0.05, 5);
      const curva = c01(acao(a, M.pediu, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.3, sobra: 0.2, assenta: 0.3 }));
      return (
        <>
          <F n="celaRomana" />
          <V>
            <PoeiraFeixe a={a} />
            <G x={PX} y={PY} s={PS} sy={resp(a, 2.2, 0.01)}>
              <Paulo id="p52" pose="ora" a={a} espinho assento="nenhum" incl={-5 * dor + 5 * curva} vira={-0.1 * dor} />
            </G>
          </V>
        </>
      );
    },
    hud: (a) => <H><Contadores a={a} /></H>,
  },
  // 3 · "…três…" — corte seco: de joelhos, braços pro alto, CLAMANDO; contador 2
  {
    de: M.tres - 0.06,
    cam: (a, de) => camEntre(a, de, M.vezes, [1.36, 790, 575], [1.4, 780, 570], sino),
    tremor: (a) => tremor(a, [M.tres], 6, 0.22),
    cena: (a) => {
      const tr = Math.sin(a * 34) * 4;
      return (
        <>
          <F n="celaRomana" />
          <V>
            <PoeiraFeixe a={a} />
            <G x={KX} y={KY} s={PS}>
              <Paulo id="p53" pose="clama" a={a} espinho maoE={[-116 + tr, -300 - Math.abs(tr)]} maoD={[116 - tr, -302 + Math.abs(tr)]} incl={-4} />
            </G>
          </V>
        </>
      );
    },
    hud: (a) => <H><Contadores a={a} /></H>,
  },
  // 4 · "…vezes pra Deus tirar um espinho." — de joelhos, mãos juntas; contador 3; câmera entra no ESPINHO (pulsa de dor)
  {
    de: M.vezes - 0.06,
    cam: (a, de) => {
      if (a < M.tirar - 0.1) return camEntre(a, de, M.tirar - 0.1, [1.22, 880, 600], [1.26, 860, 600], sino);
      return camEntre(a, M.tirar - 0.1, M.espinho + 0.35, [1.26, 860, 600], [1.85, 720, 640], Easing.inOut(Easing.cubic));
    },
    tremor: (a) => tremor(a, [M.vezes, M.espinho + 0.05], 6, 0.25),
    cena: (a) => {
      const ai = espinhoPaulo("ajoelha");
      const ex = KX + ai[0] * PS, ey = KY + ai[1] * PS;
      const ai2 = pulsoT(a, M.espinho, 4);
      return (
        <>
          <F n="celaRomana" />
          <V>
            <PoeiraFeixe a={a} />
            <G x={KX} y={KY} s={PS} sy={resp(a, 2.2, 0.01)}>
              <Paulo id="p54" pose="ajoelha" a={a} espinho={false} expr={a > M.espinho - 0.05 ? "triste" : "olhos-fechados"} incl={2 + 4 * ai2} vira={0.08} />
              <g transform={`translate(${ai[0]} ${ai[1]})`}><Espinho a={a} rot={-90} s={0.72 * (1 + 0.18 * ai2)} dor={1} /></g>
            </G>
            {a > M.espinho - 0.05 && (
              <g transform={`translate(${f1(ex)} ${f1(ey)})`}>
                {[0, 1, 2, 3, 4].map((i) => {
                  const g = (-30 - i * 32) * Math.PI / 180, r0 = 40 + 26 * (1 - ai2), r1 = r0 + 22 * (0.4 + ai2);
                  return <path key={i} d={`M${f1(Math.cos(g) * r0)} ${f1(Math.sin(g) * r0)} L${f1(Math.cos(g) * r1)} ${f1(Math.sin(g) * r1)}`} stroke="#c8372d" strokeWidth={6} strokeLinecap="round" opacity={0.3 + 0.7 * ai2} />;
                })}
              </g>
            )}
            {ET("ESPINHO", M.espinho - 0.05, ex + 150, ey + 74, 38, -4, COR.verm)}
          </V>
        </>
      );
    },
    hud: (a) => <H><Contadores a={a} /></H>,
  },
  // 5 · "E ouviu:" — luz dourada desce da janelinha sobre Paulo; ele levanta o rosto
  {
    de: M.e - 0.08,
    cam: (a, de) => camEntre(a, de, T.J3, [1.14, 880, 560], [1.24, 840, 520], sino),
    cena: (a) => {
      const k = ir(a, M.ouviu - 0.05, M.ouviu + 0.45, 0, 1, ease);
      const olha = c01(acao(a, M.ouviu + 0.1, 0, 1, { prep: 0.12, dur: 0.14, recuo: 0.25, sobra: 0.15, assenta: 0.35 }));
      return (
        <>
          <F n="celaRomana" style={{ filter: `brightness(${f1(1 + 0.08 * k)})` }} />
          <V>
            <PoeiraFeixe a={a} />
            <Halo x={KX} y={KY - 260} rx={420} ry={460} op={0.55 * k} id="p55h" />
            <g transform={`translate(${KX} ${KY}) rotate(17.8)`}><RaioLuz id="p55r" a={a} k={k} w={440} h={700} topo={150} /></g>
            <G x={KX} y={KY} s={PS} sy={resp(a, 2.2, 0.01)}>
              <Luz id="p55L" m={mixMat([1, 1, 1], LUZ5.ouro, k)}>
                <Paulo id="p55" pose="ajoelha" a={a} espinho expr={olha > 0.4 ? "espanto" : "olhos-fechados"} incl={-9 * olha} vira={0.08 - 0.1 * olha} piscar={false} />
              </Luz>
            </G>
            <Faisca5 a={a} x={KX} y={KY - 40} w={360} h={560} n={9} op={k} seed={2} />
          </V>
        </>
      );
    },
    hud: (a) => <H><Contadores a={a} sai={k01(a, M.e - 0.08, M.e + 0.25)} /></H>,
  },
  // 6 · J3 (voz do Senhor) "A minha graça te basta." — a luz enche a cela; Paulo sereno (o espinho FICA, mas a dor passa);
  //     as palavras entram em ouro, uma por vez. Carimbo 2 CO 12:9.
  {
    de: T.J3 - 0.06,
    cam: (a, de) => camEntre(a, de, M.basta + 0.6, [1.08, 900, 545], [1.15, 860, 520], sino),
    tremor: (a) => tremor(a, [M.basta], 5, 0.3),
    cena: (a) => {
      const ai = espinhoPaulo("ajoelha");
      const dor = 1 - k01(a, M.graca, M.graca + 0.5);
      const burst = pulsoT(a, M.basta, 3.5);
      return (
        <>
          <F n="celaRomana" style={{ filter: "brightness(1.1) saturate(1.05)" }} />
          <V>
            <rect x={-100} y={-100} width={2120} height={1280} fill="#ffd877" opacity={0.18} style={{ mixBlendMode: "screen" }} />
            <g transform={`rotate(${f1(a * 5)} 970 200)`}><Raios cx={970} cy={200} de={0} ate={360} n={40} r0={160} r1={1300} op={0.18} achata={1} cor={COR.ouro} /></g>
            <PoeiraFeixe a={a} />
            <Halo x={KX} y={KY - 280} rx={520 + 60 * burst} ry={560} op={0.7} id="p56h" />
            <g transform={`translate(${KX} ${KY}) rotate(17.8)`}><RaioLuz id="p56r" a={a} k={1} w={520} h={700} topo={170} /></g>
            <G x={KX} y={KY} s={PS} sy={resp(a, 1.8, 0.012)}>
              <Luz id="p56L" m={LUZ5.ouro}>
                <Paulo id="p56" pose="ajoelha" a={a} espinho={false} expr="sorri" incl={-6 + 2 * Math.sin(a * 1.5)} vira={0} maoE={[-16, -212]} maoD={[16, -208]} />
                <g transform={`translate(${ai[0]} ${ai[1]})`}><Espinho a={a} rot={-90} s={0.72} dor={dor} /></g>
              </Luz>
            </G>
            <Faisca5 a={a} x={KX} y={KY - 20} w={520} h={680} n={12} seed={4} />
            <Brilhos a={a} pts={a > M.basta ? [[560, 420, 20], [960, 520, 24], [610, 760, 16], [930, 330, 18]] : []} cor="#fff6c8" />
          </V>
        </>
      );
    },
    hud: (a) => (
      <H>
        <PalavrasOuro a={a} id="p56w" x={1340} y={262} fs={[132, 196]} dy={190}
          linhas={[[["A", M.a3], ["MINHA", M.minha], ["GRAÇA", M.graca]], [["TE", M.te3], ["BASTA", M.basta]]]} />
        <Carimbo texto="2 CO 12:9" de={Math.round(T.J3 * 30)} />
      </H>
    ),
  },

  // 7 · O3 "Às vezes Deus não tira o peso." — a ovelha com a PEDRA nas costas, tremendo; em "não tira" tenta empurrar
  //     a pedra pra cima… em "peso" ela cai de volta (amassa, poeira, tremor): o peso FICA.
  {
    de: T.O3 - 0.08,
    cam: (a, de) => camEntre(a, de, M.peso + 0.5, [1.1, 990, 560], [1.22, 990, 545], sino),
    tremor: (a) => tremor(a, [M.peso + 0.1], 11, 0.4),
    cena: (a) => {
      const queda = M.peso + 0.1;
      const b = congela(a, [queda], 3);
      const sobe = b < M.peso ? c01(acao(b, M.tira, 0, 1, { prep: 0.2, dur: 0.16, recuo: 0.3, sobra: 0.08, assenta: 0.25 })) : 1 - ir(b, M.peso, queda, 0, 1, Easing.in(Easing.quad));
      const lift = 46 * sobe;
      const [sx, sy] = amassa(b, [queda], 0.14, 0.4);
      const olhaCima = k01(b, M.deus3 - 0.1, M.deus3 + 0.15) * (1 - k01(b, M.peso, queda));
      const expr = b > queda ? "triste" : sobe > 0.15 ? "firme" : olhaCima > 0.5 ? "surpresa" : "medo";
      return (
        <>
          <F n="estradaTarde" style={{ filter: "brightness(0.86) saturate(0.85)" }} />
          <V>
            <G x={OX} y={OY} s={OS} sx={sx} sy={sy}>
              <Luz id="p57L" m={LUZ5.tarde}>
                <OvelhaPedra id="p57" a={b} treme={b > queda ? 1 : 0.8 * (1 - sobe * 0.6)} peso={b > queda ? 1 : 0.8 - 0.4 * sobe} suor={0.8} expr={expr}
                  olhar={olhaCima > 0.3 ? [0, -4] : [0, 1]} piscar={pisca(a, 5)} maoE={[-92, -220 - lift]} maoD={[92, -220 - lift]}
                  pedra={<g transform={`translate(0 ${f1(-lift)})`}><PedraRot /></g>} />
              </Luz>
            </G>
            <Poeira a={a} de={queda} x={OX} y={OY + 4} s={1.3} />
            <Impacto a={a} de={queda} x={OX} y={OY - 520} r={120} n={10} />
          </V>
        </>
      );
    },
    hud: () => <H>{ET("O PESO FICA", M.peso + 0.12, 1470, 470, 64, 3, COR.verm)}</H>,
  },
  // 8 · "Ele te segura debaixo dele." — MÃOS DE LUZ sobem por baixo e a sustentam: ela para de tremer, firme, em paz
  {
    de: M.ele3 - 0.1,
    cam: (a, de) => camEntre(a, de, T.F1, [1.02, 990, 505], [1.1, 990, 480], sino),
    cena: (a) => {
      const km = ir(a, M.segura - 0.2, M.segura + 0.3, 0, 1, ease);
      const sobe = ir(a, M.segura + 0.05, M.debaixo + 0.25, 0, 1, Easing.inOut(Easing.cubic));
      const firme = ir(a, M.segura + 0.1, M.debaixo + 0.15, 0, 1);
      const y = OY2 - 50 * sobe;
      const luz = k01(a, M.segura - 0.1, M.dele);
      const expr = firme > 0.85 ? "doce" : firme > 0.2 ? "surpresa" : "medo";
      return (
        <>
          <F n="estradaTarde" style={{ filter: `brightness(${f1(0.86 + 0.16 * luz)}) saturate(${f1(0.85 + 0.2 * luz)})` }} />
          <V>
            <rect x={-100} y={-100} width={2120} height={1280} fill="#ffd877" opacity={0.16 * luz} style={{ mixBlendMode: "screen" }} />
            <Halo x={OX} y={y - 240} rx={520} ry={480} op={0.75 * luz} id="p58h" />
            <g transform={`translate(${OX} ${f1(y)})`}><MaosLuz id="p58m" k={km} a={a} s={1.1} /></g>
            <G x={OX} y={y} s={OS}>
              <Luz id="p58L" m={mixMat(LUZ5.tarde, LUZ5.ouro, luz)}>
                <OvelhaPedra id="p58" a={a} treme={1 - firme} peso={lerp(0.9, 0.45, firme)} suor={0.8 * (1 - firme)} expr={expr}
                  olhar={firme > 0.2 && firme < 0.85 ? [0, 4] : [0, 0]} piscar={firme < 0.85 && pisca(a, 6)}
                  pedra={<PedraRot />} />
              </Luz>
            </G>
            <Faisca5 a={a} x={OX} y={y + 20} w={560} h={520} n={10} op={luz} seed={6} />
            <Brilhos a={a} pts={a > M.dele ? [[OX - 330, y - 300, 20], [OX + 320, y - 360, 24], [OX + 360, y - 80, 16], [OX - 360, y - 60, 18]] : []} cor="#fff6c8" />
          </V>
        </>
      );
    },
  },

  // 9 · F1 "Cabeça que não desliga…" — VOLTA AO QUADRO 0: mesmo quarto, mesma câmera, olhos arregalados, coração disparado;
  //     os rabiscos (pensamentos) giram sobre a cabeça; em "desliga" giram mais rápido e se multiplicam
  {
    de: T.F1 - 0.1, virada: true,
    cam: (a, de) => camEntre(a, de, M.naoF, [1.42, 990, 495], [1.55, 950, 545], sino),
    cena: (a) => {
      const gira = k01(a, M.desliga - 0.1, M.desliga + 0.25);
      const olhar: Pt = [3.2 * Math.sin(a * (1.1 + 2.4 * gira)), -4.5];
      return (
        <Quarto5 a={a} id="p59"
          atras={(
            <>
              <Rabiscos a={a} x={RB[0]} y={RB[1]} s={0.78 + 0.18 * gira} ang={40 * a + 260 * Math.max(0, a - M.desliga - 0.07)} junta={0.34 - 0.12 * gira + 0.08 * Math.sin(a * 2)} />
              {gira > 0 && <Rabiscos a={-a * 1.3} x={RB[0] - 210} y={RB[1] + 10} s={0.5 * gira} ang={-150 * a} junta={0.1} seed={8} halo={0.6} />}
              {gira > 0 && <Rabiscos a={a * 1.1} x={RB[0] + 190} y={RB[1] + 40} s={0.42 * gira} ang={170 * a} junta={0.1} seed={5} halo={0.6} />}
            </>
          )}
          cabeca={<CabecaDeitada id="p59o" a={a} rosto="teto" expr="surpresa" olhar={olhar} piscar={pisca(a, 2)} orelha={-0.45} />}
          frente={<FrenteDeitada id="p59f" a={a} bpm={140} />}
        />
      );
    },
  },
  // 10 · "…não prova que Deus te largou." — a placa "DEUS TE LARGOU" cai sobre a cama; em "largou" um X vermelho risca
  {
    de: M.naoF - 0.1,
    cam: (a, de) => camEntre(a, de, M.lanca, [1.2, 870, 455], [1.3, 850, 470], sino),
    tremor: (a) => tremor(a, [M.largou + 0.3], 12, 0.4),
    cena: (a) => {
      const hit = M.largou + 0.3;
      const b = congela(a, [hit], 3);
      const kp = pk(b, M.deusF - 0.05, 0.4);
      const risco = ir(b, M.largou, hit, 0, 1, Easing.inOut(Easing.quad));
      const balanca = b > M.deusF ? 5 * Math.exp(-(b - M.deusF) * 3) * Math.sin((b - M.deusF) * 9) : 0;
      const ve = b > M.deusF - 0.05;
      const alivio = b > hit;
      return (
        <Quarto5 a={a} id="p510"
          atras={<Rabiscos a={b * 1.5} x={RB[0]} y={RB[1]} s={0.84} ang={70 * b - 30 * Math.max(0, b - hit)} junta={0.3 + 0.08 * Math.sin(b * 2)} />}
          cabeca={<CabecaDeitada id="p510o" a={b} rosto="teto" expr={alivio ? "surpresa" : ve ? "medo" : "surpresa"} olhar={ve ? [0, -5] : [3 * Math.sin(b * 3), -4.5]}
            piscar={pisca(b, 4) || (b > hit && b < hit + 0.1)} lagrima={ve && !alivio ? 0.55 : 0} reacao={alivio && b < hit + 0.6} orelha={alivio ? -0.1 : -0.45} />}
          frente={<FrenteDeitada id="p510f" a={b} bpm={140} />}
          cima={(
            <>
              {kp > 0 && (
                <G x={800} y={232} s={kp} rot={-3 + balanca}>
                  <PlacaPapel texto="DEUS TE LARGOU" tam={66} risco={risco} />
                </G>
              )}
              <Impacto a={a} de={hit} x={800} y={232} r={200} n={12} />
            </>
          )}
        />
      );
    },
  },
  // 11 · "Lança sobre ele toda a tua ansiedade," — ela SENTA na cama, junta os rabiscos numa bola, arma e LANÇA em arco:
  //      a bola vira luz dourada e acende a janela
  {
    de: M.lanca - 0.1,
    cam: (a, de) => camEntre(a, de, M.ansiedade + 0.6, [1.3, 830, 520], [1.18, 820, 470], sino),
    tremor: (a) => tremor(a, [M.ansiedade], 7, 0.35),
    cena: (a) => {
      const SENTA = M.lanca, ARMA = M.eleF - 0.04, SOLTA = M.toda + 0.02, CHEGA = M.ansiedade;
      const sit = acao(a, SENTA + 0.04, 0, 1, { prep: 0.08, dur: 0.12, recuo: 0.12, sobra: 0.12, assenta: 0.3 });
      const sentada = a >= SENTA - 0.04;
      const dySit = 235 * (1 - sit);
      const k = a < ARMA ? 0 : a < SOLTA - 0.08 ? 0.5 * ir(a, ARMA, SOLTA - 0.08, 0, 1, ease) : 0.5 + 0.5 * ir(a, SOLTA - 0.08, SOLTA + 0.04, 0, 1, Easing.in(Easing.quad));
      const rot = k < 0.5 ? lerp(0, -7, sv(k / 0.5)) : lerp(-7, 5, sv((k - 0.5) / 0.5));
      const SX = HX, SY = HY + 40 + dySit; // pés da ovelha sentada (escondidos debaixo do cobertor)
      const naMao = (kk: number): Pt => { const m = maoBola(kk), r = (rot * Math.PI) / 180; return [SX + m[0] * Math.cos(r) - m[1] * Math.sin(r), SY + m[0] * Math.sin(r) + m[1] * Math.cos(r)]; };
      const jan: Pt = [JAN.x + JAN.w / 2, JAN.y + JAN.h / 2];
      const p0 = naMao(1);
      const voo = (t: number): Pt => arco(t, SOLTA, CHEGA, p0, jan, 150, Easing.in(Easing.sin)).slice(0, 2) as Pt;
      const j = ir(a, SENTA + 0.1, SENTA + 0.55, 0.2, 1, ease);
      const bola: Pt = a < SENTA + 0.55 ? lerpPt(RB, naMao(0), ir(a, SENTA + 0.1, SENTA + 0.55, 0, 1, ease)) : a < SOLTA ? naMao(k) : voo(a);
      const voando = a >= SOLTA && a < CHEGA;
      const luzB = ir(a, SOLTA, CHEGA, 0, 1);
      const flash = pulsoT(a, CHEGA, 3);
      const olhaJan = a > SOLTA + 0.05;
      const expr = a > CHEGA + 0.3 ? "feliz" : olhaJan ? "surpresa" : "firme";
      return (
        <Quarto5 a={a} id="p511" janela={k01(a, CHEGA, CHEGA + 0.5)} flash={flash}
          cabeca={(
            <>
              {sentada && (
                <G x={SX} y={SY} sy={resp(a, 3, 0.012)}>
                  <OvelhaLanca id="p511l" k={k} a={a} bola={false} expr={expr} vira={olhaJan ? -0.4 : undefined} olhar={olhaJan ? [-3.6, -2] : [0.5, -3]}
                    piscar={!voando && pisca(a, 3)} orelha={0.05}
                    objPeito={<g transform="translate(14 -100) scale(0.4)"><PulsoCoracao a={a} bpm={lerp(136, 112, k01(a, CHEGA, CHEGA + 0.8))} texto={false} /></g>} />
                </G>
              )}
              {(!sentada || sit < 0.75) && <CabecaDeitada id="p511o" a={a} rosto="teto" expr="firme" olhar={[0.5, -5]} piscar={false} orelha={-0.3} />}
            </>
          )}
          frente={!sentada || sit < 0.75 ? <FrenteDeitada id="p511f" a={a} bpm={136} /> : undefined}
          cima={(
            <>
              {a < SENTA + 0.1 && <Rabiscos a={a * 1.5} x={RB[0]} y={RB[1]} s={0.84} ang={70 * a} junta={0.3} />}
              {voando && <Rastro a={a} pos={voo} larg={34} cor="#f2c14e" min={20} />}
              {a >= SENTA + 0.1 && a < CHEGA && (
                <g transform={`translate(${f1(bola[0])} ${f1(bola[1])}) rotate(${f1(a * (voando ? 600 : 60))}) scale(${f1(lerp(0.84, 0.58, j) + 0.34 * ir(k, 0.3, 0.55, 0, 1) - (voando ? 0.25 * luzB : 0))})`} filter="url(#t2)">
                  <BolaRabiscos r={46} junta={j} a={a * 1.5} n={6} seed={3} luz={luzB} />
                </g>
              )}
              <Faisca5 a={a} x={jan[0]} y={jan[1] + 120} w={240} h={300} n={8} op={k01(a, CHEGA, CHEGA + 0.4)} seed={9} />
              {a > CHEGA && <Brilhos a={a} pts={[[jan[0] - 120, jan[1] - 120, 22], [jan[0] + 130, jan[1] - 60, 18], [jan[0] + 90, jan[1] + 140, 16]]} cor="#fff6c8" />}
            </>
          )}
        />
      );
    },
    hud: () => <H><Carimbo texto="1 PE 5:7" de={Math.round(M.lanca * 30)} /></H>,
  },
  // 12 · "…porque ele cuida de você." — a SENTINELA de luz aparece de guarda na porta; o quarto esquenta (madrugada → paz);
  //     o coração desacelera; ela vira pra porta, sorri e fecha os olhos
  {
    de: M.porque - 0.1,
    cam: (a, de) => camEntre(a, de, M.voce + 0.9, [1.0, 960, 540], [1.08, 1010, 555], sino),
    cena: (a) => {
      const ks = ir(a, M.cuida - 0.1, M.cuida + 0.45, 0, 1, ease);
      const firme = pulsoT(a, M.cuida + 0.3, 5);
      const paz = ir(a, M.cuida, M.voce + 0.6, 0, 1, Easing.inOut(Easing.quad));
      const dorme = a > M.voce + 0.55;
      const olhaPorta = a > M.porque + 0.05 && !dorme;
      const sorri = a > M.voce - 0.05;
      return (
        <Quarto5 a={a} id="p512" paz={paz} janela={1}
          atras={(
            <>
              <Halo x={Q18.sentinela[0]} y={Q18.sentinela[1] - 220} rx={360} ry={420} op={0.75 * ks} id="p512h" />
              <rect x={-100} y={-100} width={2120} height={1280} fill="#ffcf73" opacity={0.08 * ks} style={{ mixBlendMode: "screen" }} />
              <g transform={`translate(${Q18.sentinela[0]} ${Q18.sentinela[1]})`}><SentinelaLuz id="p512s" a={a} k={ks} firme={firme} /></g>
              {a > M.cuida + 0.3 && <Impacto a={a} de={M.cuida + 0.3} x={Q18.sentinela[0]} y={Q18.sentinela[1]} r={110} n={10} />}
            </>
          )}
          cabeca={<CabecaDeitada id="p512o" a={a} rosto={olhaPorta ? "camera" : "teto"} dorme={dorme} expr={dorme ? "doce" : sorri ? "feliz" : olhaPorta ? "surpresa" : "surpresa"}
            olhar={olhaPorta ? [4.5, -1] : [0, -4]} vira={olhaPorta ? 0.45 : 0} piscar={!dorme && pisca(a, 7)} orelha={sorri ? 0 : -0.3} />}
          frente={<FrenteDeitada id="p512f" a={a} dorme={dorme} bpm={[132, 56, M.cuida, M.voce + 0.9]} />}
        />
      );
    },
    hud: () => <H><Carimbo texto="1 PE 5:7" de={Math.round(M.lanca * 30)} /></H>,
  },

  // 13 · F2 "Manda esse vídeo pra quem acorda ansioso…" — ela dorme em paz; um avião de papel sai do criado-mudo e voa
  //      pela janela; letreiro MANDA PRA QUEM ACORDA ANSIOSO
  {
    de: T.F2 - 0.1,
    cam: (a, de) => camEntre(a, de, M.finge, [1.0, 960, 540], [1.05, 940, 530], sino),
    cena: (a) => {
      const P0: Pt = [1262, 452], JC: Pt = [JAN.x + JAN.w / 2, JAN.y + JAN.h / 2];
      const t0 = M.manda + 0.05, t1 = M.video + 0.05, t2 = M.ansioso + 0.1;
      const kp = pk(a, t0, 0.35);
      const voo = (t: number): [number, number, number] => arco(t, t1, t2, P0, JC, -110, Easing.inOut(Easing.sin));
      const [vx, vy, ang] = a < t1 ? [P0[0], P0[1] - 22 * Math.sin(c01((a - t0) / 0.5) * Math.PI / 2) + 4 * Math.sin(a * 6), 200] : voo(a);
      const u = c01((a - t1) / (t2 - t1));
      const op = a < t2 ? 1 - k01(a, t2 - 0.2, t2) : 0;
      const trilha = a > t1 ? Array.from({ length: 22 }, (_, i) => voo(Math.max(t1, a - i * 0.04))) : [];
      return (
        <Quarto5 a={a} id="p513" paz={1} janela={1} flash={0.25 * pulsoT(a, t2, 4)}
          atras={(
            <>
              <Halo x={Q18.sentinela[0]} y={Q18.sentinela[1] - 220} rx={360} ry={420} op={0.75} id="p513h" />
              <g transform={`translate(${Q18.sentinela[0]} ${Q18.sentinela[1]})`}><SentinelaLuz id="p513s" a={a} k={1} /></g>
            </>
          )}
          cabeca={<CabecaDeitada id="p513o" a={a} rosto="teto" dorme expr="doce" orelha={0} />}
          frente={<FrenteDeitada id="p513f" a={a} dorme bpm={56} />}
          cima={(
            <>
              <g transform={`translate(${HX + 90} ${HY - 150})`}><Zzz5 a={a} /></g>
              {trilha.length > 1 && op > 0 && (
                <path d={trilha.map((p, i) => `${i ? "L" : "M"}${f1(p[0])} ${f1(p[1])}`).join(" ")} stroke={MO.linha} strokeWidth={5} fill="none"
                  strokeDasharray="14 12" strokeLinecap="round" opacity={0.55 * op} />
              )}
              {kp > 0 && op > 0 && (
                <g transform={`translate(${f1(vx)} ${f1(vy)}) rotate(${f1(a < t1 ? -8 + 6 * Math.sin(a * 5) : ang - 180)}) scale(${f1(-0.85 * kp * (1 - 0.55 * u))} ${f1(0.85 * kp * (1 - 0.55 * u))})`} opacity={op} filter="url(#t2)">
                  <AviaoPapel a={a} />
                </g>
              )}
            </>
          )}
        />
      );
    },
    hud: (a) => <H><g transform="translate(960 196)"><CartazCTA a={a} l1="MANDA PRA QUEM" l2="ACORDA ANSIOSO" t1={M.manda} t2={M.acorda} /></g></H>,
  },
  // 14 · "…e finge que tá tudo bem." — a câmera vai até a MÁSCARA largada no criado-mudo e termina no enquadramento
  //      do quadro 0 (emenda o loop). Nada para: respiração, Zzz, coração calmo, sentinela brilhando.
  {
    de: M.finge - 0.12,
    cam: (a, de) => camEntre(a, de, DURACAO - 0.05, [1.05, 940, 530], [1.42, 990, 495], Easing.inOut(Easing.quad)),
    cena: (a) => {
      const brilha = pulsoT(a, M.finge + 0.05, 2.2);
      const ping = pulsoT(a, M.bem, 3);
      return (
        <Quarto5 a={a} id="p514" paz={1} janela={1}
          atras={(
            <>
              <Halo x={Q18.sentinela[0]} y={Q18.sentinela[1] - 220} rx={360} ry={420} op={0.75} id="p514h" />
              <g transform={`translate(${Q18.sentinela[0]} ${Q18.sentinela[1]})`}><SentinelaLuz id="p514s" a={a} k={1} /></g>
              <Halo x={MASC.x} y={MASC.y} rx={110 + 30 * brilha} ry={90 + 30 * brilha} op={0.25 + 0.55 * Math.max(brilha, ping)} id="p514m" />
            </>
          )}
          cabeca={<CabecaDeitada id="p514o" a={a} rosto="teto" dorme expr="doce" orelha={0} />}
          frente={<FrenteDeitada id="p514f" a={a} dorme bpm={56} />}
          cima={(
            <>
              <g transform={`translate(${HX + 90} ${HY - 150})`}><Zzz5 a={a} /></g>
              <Brilhos a={a} pts={a > M.finge ? [[MASC.x - 52, MASC.y - 42, 14 * (0.5 + brilha)], [MASC.x + 50, MASC.y - 30, 11 * (0.5 + brilha)], [MASC.x + 6, MASC.y - 66, 9]] : []} cor="#fff6c8" />
            </>
          )}
        />
      );
    },
    hud: (a) => <H><g transform="translate(960 196)"><CartazCTA a={a} l1="MANDA PRA QUEM" l2="ACORDA ANSIOSO" t1={M.manda} t2={M.acorda} /></g></H>,
  },
];

/** frases da faixa de apoio desta parte */
export const APOIO_5: Ap[] = [
  { t: T.O1 - 0.02, txt: "E SE EU ORO E *NÃO PASSA*?" },
  { t: M.paulo - 0.05, txt: "PAULO PEDIU *3 VEZES*" },
  { t: T.J3 - 0.05, txt: "A MINHA GRAÇA *TE BASTA*" },
  { t: T.O3 - 0.05, txt: "DEUS NÃO TIRA *O PESO*…" },
  { t: M.ele3 - 0.05, txt: "…*TE SEGURA* DEBAIXO DELE" },
  { t: T.F1 + 0.02, txt: "CABEÇA QUE *NÃO DESLIGA*" },
  { t: M.naoF - 0.05, txt: "DEUS *NÃO TE LARGOU*" },
  { t: M.lanca - 0.05, txt: "*LANÇA* SOBRE ELE A ANSIEDADE" },
  { t: M.porque - 0.05, txt: "ELE *CUIDA* DE VOCÊ", ate: T.F2 - 0.1 },
  { t: M.finge - 0.05, txt: "…E *FINGE QUE TÁ TUDO BEM*", ate: DURACAO + 1 },
];
/** instantes em que o rastreador acende um item (só nas partes 2, 3 e 4) */
export const ACENDE5: number[] = [];
