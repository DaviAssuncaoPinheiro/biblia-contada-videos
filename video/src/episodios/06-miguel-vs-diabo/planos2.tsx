// Planos do ep. 6 — item 2 (Judas 9: o corpo de Moisés) e item 3 (Apocalipse 12: a guerra no céu).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, Nota } from "../../estilo/tintaPapel";
import { DISCIPULO, JESUS, JOAO, MOISES } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, Rastro, SS, tremor, Velocidade } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Em, Impacto, ir, Lua, mola, Poeira, Sol, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { MaoGrande, Sombra } from "../05-teste-dinamica/elenco";
import { Megafone, Pergaminho, RoloAcusacao } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Balao, ET, F, Gloria, H, Mg, Ov, Plano, Ps, push, S_, Sb } from "./comum";
import { ColunaLuz, Diabinho, Dragao, Faiscas, Lupa, Pa, popK, POVO, Tumulo } from "./elenco";
import { T, fala, palavra as w } from "./tempos";

export const M2_ = {
  dois: T.I2a, briga: w("I2a", "briga"), corpo: w("I2a", "corpo"), moises: w("I2a", "Moisés."),
  quando: T.I2b, morreu: w("I2b", "morreu,"), estranha: w("I2b", "estranha:"), proprio: w("I2b", "próprio"), deus: w("I2b", "Deus"), enterrou: w("I2b", "enterrou"), eHoje: w("I2b", "E"), ninguem: w("I2b", "ninguém"), onde: w("I2b", "onde"), tumulo: w("I2b", "túmulo."),
  mas: T.I2c, diabo: w("I2c", "diabo"), atras: w("I2c", "atrás"), corpoC: w("I2c", "corpo."),
  carta: T.I2d, judas: w("I2d", "Judas"), arcanjo: w("I2d", "arcanjo"), miguel: w("I2d", "Miguel"), disputou: w("I2d", "disputou"), corpoD: w("I2d", "corpo"),
  pra: T.I2e, que: w("I2e", "quê?"), naoDiz: w("I2e", "diz."), muita: w("I2e", "Muita"), acredita: w("I2e", "acredita"), transformar: w("I2e", "transformar"), altar: w("I2e", "altar,"), adorar: w("I2e", "adorar"), lugar: w("I2e", "lugar"), deusE: w("I2e", "Deus."),
  agora: T.I2f, fez: w("I2f", "fez."), ele: w("I2f", "Ele"), xingou: w("I2f", "xingou."), discutiu: w("I2f", "discutiu."), usou: w("I2f", "usou"), forca: w("I2f", "força."), so: w("I2f", "Só"), disse: w("I2f", "disse:"),
  senhor: w("MG1", "Senhor"), repreenda: w("MG1", "repreenda!"),
  acabou: w("I2g", "acabou"), ali: w("I2g", "ali."),
  nem: T.I2h, proprioH: w("I2h", "próprio"), nomeH: w("I2h", "nome."), usa: w("I2h", "usa"), deusH: w("I2h", "Deus."), esse: w("I2h", "esse"), voce: w("I2h", "você"), usar: w("I2h", "usar."),
  tres: T.I3a, expulso: w("I3a", "expulso"), ceuA: w("I3a", "céu."),
  joao: w("I3b", "João,"), patmos: w("I3b", "Patmos,"), visao: w("I3b", "visão."), um: w("I3b", "Um"), grande: w("I3b", "grande"), dragao: w("I3b", "dragão"), vermelho: w("I3b", "vermelho."), sete: w("I3b", "Sete"), dez: w("I3b", "Dez"), aCauda: w("I3b", "A"), cauda: w("I3b", "cauda"), arrastou: w("I3b", "arrastou"), terco: w("I3b", "terço"), estrelas: w("I3b", "estrelas"),
  eAi: T.I3c, escreve: w("I3c", "escreve:"), houve: w("I3c", "houve"), guerra: w("I3c", "guerra"), miguelC: w("I3c", "Miguel"), lutaram: w("I3c", "lutaram"), dragaoC: w("I3c", "dragão."), eDrag: w("I3c", "E", 3), lutaram2: w("I3c", "lutaram", 2), tambem: w("I3c", "também."),
  masD: T.I3d, venceram: w("I3d", "venceram."),
  perderam: w("I3e", "perderam"), lugarE: w("I3e", "lugar"), ceuE: w("I3e", "céu."), oGrande: w("I3e", "O", 2), grandeE: w("I3e", "grande"), dragaoE: w("I3e", "dragão,"), serpente: w("I3e", "serpente,"), diaboE: w("I3e", "diabo,"), jogado: w("I3e", "jogado"), terra: w("I3e", "terra."), eAnjos: w("I3e", "E", 2), anjos: w("I3e", "anjos"), junto: w("I3e", "junto."),
  jesus: T.I3f, disseJ: w("I3f", "disse:"), eu: T.J1, satanas: w("J1", "Satanás"), caindo: w("J1", "caindo"), raio: w("J1", "raio."),
  eVoz: T.I3g, voz: w("I3g", "voz"), anunciou: w("I3g", "anunciou:"),
  foi: T.D1, expulsoD: w("D1", "expulso"), acusador: w("D1", "acusador"), acusa: w("D1", "acusa"), dia: w("D1", "dia"), noite: w("D1", "noite"), diante: w("D1", "diante"),
};
const M = M2_;
export const GOLPE_REPREENDA = M.senhor;
export const GOLPE_FINAL = M.venceram + 0.05;
export const QUEDA_TERRA = M.terra;

const k01 = (a: number, t0: number, t1: number) => ir(a, t0, t1, 0, 1);
const NOITE = { filter: "brightness(0.62) saturate(0.8) hue-rotate(-10deg)" };
const TEMPESTADE = { filter: "brightness(0.7) saturate(0.85)" };

/** bichinho de interrogação que pipoca */
const Interroga: React.FC<{ a: number; t: number; x: number; y: number; tam?: number; rot?: number }> = ({ a, t, x, y, tam = 90, rot = 0 }) => {
  const k = popK(k01(a, t, t + 0.3));
  if (k <= 0.01) return null;
  return <text x={x} y={y} transform={`rotate(${rot + Math.sin(a * 3 + x) * 4} ${x} ${y}) scale(1)`} fontFamily={FONTE.titulo} fontSize={tam * k} fill={COR.verm} stroke={COR.tinta} strokeWidth={3} textAnchor="middle">?</text>;
};
/** rachadura que se abre */
const Racha: React.FC<{ a: number; de: number; x: number; y: number; w?: number }> = ({ a, de, x, y, w = 700 }) => {
  if (a < de) return null;
  const k = k01(a, de, de + 0.35);
  const pts = [[-0.5, 0], [-0.36, 14], [-0.22, -10], [-0.08, 18], [0.06, -6], [0.2, 16], [0.34, -12], [0.5, 4]].map(([px, py]) => `${x + px * w * k} ${y + py * k}`);
  return <g><path d={`M${pts.join(" L")}`} stroke={COR.tinta} strokeWidth={12} fill="none" strokeLinejoin="round" /><path d={`M${x - 40} ${y} l-20 60 M${x + 120} ${y} l26 50 M${x - 220} ${y} l-10 44`} stroke={COR.tinta} strokeWidth={7} opacity={k} /></g>;
};
/** estrela de 5 pontas */
const Estrela: React.FC<{ r?: number }> = ({ r = 26 }) => {
  const d = Array.from({ length: 10 }, (_, i) => { const g = (i / 10) * Math.PI * 2 - Math.PI / 2, R = i % 2 ? r * 0.45 : r; return `${Math.cos(g) * R} ${Math.sin(g) * R}`; }).join(" L");
  return <path d={`M${d} Z`} fill="#f6d77a" stroke={COR.tinta} strokeWidth={3} strokeLinejoin="round" />;
};
/** lampejo de batalha ao fundo */
const Lampejos: React.FC<{ a: number; de: number; pts: [number, number][] }> = ({ a, de, pts }) => a < de ? null : (
  <g>{pts.map(([x, y], i) => { const t = ((a - de) * 1.6 + i * 0.37) % 1; return <circle key={i} cx={x} cy={y} r={30 + t * 120} fill="#fff3c4" opacity={(1 - t) * 0.55} />; })}</g>
);
/** placa de madeira */
const Placa: React.FC<{ texto: string }> = ({ texto }) => (
  <g stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round">
    <path d="M-8 0 L-8 140 M8 0 L8 140" strokeWidth={14} />
    <path d="M-200 -70 L200 -76 L206 40 L-204 46 Z" fill="#c39a63" />
    <text x={0} y={-2} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={COR.tinta} stroke="none">{texto}</text>
  </g>
);

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 · JUDAS 9
  // 32 · "Dois: a briga pelo corpo de Moisés." — Moisés idoso no alto do Nebo
  {
    de: M.dois - 0.12, virada: true, cam: push(1.0, 1.1, 960, 540, 900, 560),
    cena: (a) => (
      <>
        <F n="nebo" />
        <S_>
          <Ps id="moi" a={a} x={820} y={760} s={1.15} {...MOISES} expr="calmo" olho={[16, -4]} maoE={[-60, -120]} maoD={[80, -200]} />
          <Brilho cx={1500} cy={420} rx={320} ry={220} cor="#fff3c4" op={0.5} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("O CORPO DE MOISÉS", M.corpo, 1420, 400, 60, 3)}</H>,
  },
  // 33 · "Quando Moisés morreu, a Bíblia diz uma coisa estranha:" — fecha os olhos e vira luz suave
  {
    de: M.quando - 0.12, cam: push(1.12, 1.2, 860, 520),
    cena: (a) => {
      const luz = k01(a, M.morreu, M.morreu + 1.2);
      return (
        <>
          <F n="nebo" />
          <S_>
            <Brilho cx={820} cy={560} rx={360 * (0.3 + luz)} ry={420 * (0.3 + luz)} cor="#fff6d8" op={0.8 * luz} />
            <g opacity={1 - 0.35 * luz}><Ps id="moi2" a={a} x={820} y={760} s={1.15} {...MOISES} brilho={luz * 0.6} expr={a > M.morreu ? "olhos-fechados" : "calmo"} maoE={[-60, -120]} maoD={[80, -200]} /></g>
          </S_>
        </>
      );
    },
    hud: () => <H><Nota x={1280} y={420} grande="120 anos" de={Math.round(M.morreu * 30)} rot={-5} />{ET("ESTRANHO…", M.estranha, 1380, 720, 64, 3, COR.verm)}</H>,
  },
  // 34 · "foi o próprio Deus que enterrou ele." — mão de luz desce e deita Moisés no vale
  {
    de: M.proprio - 0.15, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const desce = ir(a, M.proprio, M.enterrou + 0.5, -260, 0, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="vale" />
          <S_>
            <Brilho cx={960} cy={500 + desce} rx={560} ry={420} cor="#fff3c4" op={0.75} />
            <g transform={`translate(760 ${720 + desce}) scale(1.6)`}>
              <MaoGrande luz fecha={0.15} />
              <g transform="translate(70 -52) rotate(-90) scale(0.34)"><Ps id="moi3" a={a} x={0} y={0} {...MOISES} brilho={0.6} expr="olhos-fechados" maoE={[-30, -150]} maoD={[30, -150]} /></g>
              <MaoGrande luz fecha={0.15} parte="frente" />
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DEUS ENTERROU", M.enterrou, 960, 160, 76, -2, COR.verm)}<Carimbo texto="DT 34:6" de={Math.round(M.deus * 30)} /></H>,
  },
  // 35 · "E até hoje ninguém sabe onde fica o túmulo." — vale cheio de "?"; ovelha com lupa
  {
    de: M.eHoje - 0.12, cam: push(1.05, 1.0, 960, 560),
    cena: (a) => {
      const pts: [number, number, number][] = [[300, 640, 0], [560, 520, 0.12], [820, 700, 0.24], [1120, 560, 0.36], [1400, 690, 0.48], [1650, 540, 0.6], [700, 820, 0.72], [1300, 840, 0.84]];
      const lx = 960 + Math.sin(a * 2.2) * 280, ly = 680 + Math.cos(a * 3.1) * 60;
      return (
        <>
          <F n="vale" />
          <S_>
            {pts.map(([x, y, d], i) => <Interroga key={i} a={a} t={M.ninguem + d} x={x} y={y} tam={110} rot={i % 2 ? 8 : -8} />)}
            <Ov a={a} x={lx - 230} y={ly + 300} s={0.9} expr="nervosa" olho={[16, -6]} maoD={[90, -170]} />
            <g transform={`translate(${lx} ${ly})`}><Lupa r={90} /></g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NINGUÉM SABE ONDE", M.ninguem, 960, 170, 72, -2)}</H>,
  },
  // 36 · "Mas o diabo foi atrás do corpo." — o diabo brota do chão com uma pá, esfregando as mãos
  {
    de: M.mas - 0.12, cam: push(1.0, 1.08, 960, 600, 1000, 600),
    cena: (a) => {
      const sobe = acao(a, M.diabo, 340, 0, { prep: 0.1, recuo: 0.06, dur: 0.22, sobra: 0.12 });
      const esfrega = Math.sin(a * 18) * 14;
      const x = ir(a, M.atras, M.corpoC + 0.6, 560, 820);
      return (
        <>
          <F n="vale" style={NOITE} />
          <S_>
            <Em x={1350} y={960}><Tumulo /></Em>
            <svg x={0} y={0} width={1920} height={980} overflow="hidden">
              <Sb x={x} y={960 + sobe} s={1.15} expr="ri" olho={[14, -2]} fase={a * 4} maoE={[-30 + esfrega, -150]} maoD={[30 - esfrega, -150]} chifre={balanco(a, [M.diabo + 0.25], 14, 3)} extra={<g transform="translate(-120 -10) rotate(-12)"><Pa /></g>} />
            </svg>
            <Poeira a={a} de={M.diabo + 0.1} x={560} y={965} s={1.6} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("FOI ATRÁS DO CORPO", M.atras, 960, 170, 70, -2, COR.verm)}</H>,
  },
  // 37 · "A carta de Judas conta:" — pergaminho JD 9
  {
    de: M.carta - 0.12, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => (
      <>
        <F n="vale" style={NOITE} />
        <S_>
          <g transform="translate(960 480) rotate(-1.5)"><Pergaminho linhas={["“O arcanjo Miguel, quando", "disputava com o diabo", "o corpo de Moisés…”"]} mostra={ir(a, M.judas, M.arcanjo + 0.2, 0, 1, (x) => x)} w={1100} /></g>
        </S_>
      </>
    ),
    hud: () => <H>{ET("CARTA DE JUDAS", M.judas, 1460, 820, 58, 3)}<Carimbo texto="JD 9" de={Math.round(M.judas * 30)} /></H>,
  },
  // 38 · "o arcanjo Miguel" — Miguel pousa entre o diabo e o túmulo · 39 · "disputou" — bate-boca
  {
    de: M.arcanjo - 0.12, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const pouso = M.miguel + 0.1;
      const [x, y] = arco(a, M.arcanjo - 0.1, pouso, [1200, -400], [1040, 980], 80, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [pouso], 0.3);
      const bote = acao(a, M.disputou, 0, 80, { prep: 0.35, recuo: 0.25, dur: 0.12, sobra: 0.1 });
      const bote2 = acao(a, M.corpoD - 0.1, 0, 60, { prep: 0.25, recuo: 0.2, dur: 0.1, sobra: 0.1 });
      return (
        <>
          <F n="vale" style={NOITE} />
          <S_>
            <Em x={1660} y={960}><Tumulo /></Em>
            <Sb x={320 + bote + bote2} y={960} s={1.15} expr={a > M.disputou - 0.2 ? "grita" : "susto"} olho={[14, -4]} fase={a * 5} boca={a > M.disputou ? 0.4 + 0.4 * Math.abs(Math.sin(a * 16)) : undefined} maoE={a > M.disputou ? [-160, -260] : [-90, -120]} maoD={a > M.disputou ? [170, -220 + Math.sin(a * 14) * 30] : [90, -120]} extra={<g transform="translate(-130 -10) rotate(-14)"><Pa /></g>} />
            <Mg a={a} x={x} y={y} s={1.15} ss={[sx, sy]} esp expr="firme" asas={a < pouso ? 0.4 : acao(a, pouso + 0.05, 0.4, 1, { recuo: 0.1, dur: 0.15, sobra: 0.15 })} bat={balanco(a, [pouso], 10, 1.6)} espada="bainha" manto={balanco(a, [pouso], 16, 2)} />
            <Poeira a={a} de={pouso} x={1040} y={985} s={2} />
            {a > M.disputou + 0.1 && <Balao x={420} y={300} texto={"#@!%&!"} k={mola(a, M.disputou + 0.1)} tam={66} cauda={[-40, 140]} cor={COR.verm} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.miguel + 0.1], 10, 0.3),
    hud: () => <H>{ET("MIGUEL", M.miguel, 960, 170, 84, -3, COR.verm)}{ET("DISPUTOU", M.disputou, 1450, 330, 62, 3)}</H>,
  },
  // 40 · "Pra quê? A Bíblia não diz." — "?" gigante; ovelha dá de ombros
  {
    de: M.pra - 0.12, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const ombro = acao(a, M.naoDiz, 0, 1, { prep: 0.08, recuo: 0.1, dur: 0.15, sobra: 0.1 });
      return (
        <>
          <F n="ceu" />
          <S_>
            <Interroga a={a} t={M.que - 0.1} x={960} y={620} tam={520} />
            <Ov a={a} x={960} y={1000} s={1.25} expr={a > M.naoDiz ? "sem-graca" : "surpresa"} olho={[0, -8]} maoE={[-130, -160 - 60 * ombro]} maoD={[130, -160 - 60 * ombro]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A BÍBLIA NÃO DIZ", M.naoDiz, 960, 400, 66, -2)}</H>,
  },
  // 41 · "Muita gente acredita que ele queria transformar o túmulo num altar…" — HIPÓTESE; túmulo vira altar; povo se curva
  {
    de: M.muita - 0.12, cam: push(1.0, 1.08, 960, 600, 960, 560),
    cena: (a) => {
      const altar = k01(a, M.transformar, M.altar + 0.2);
      const curva = k01(a, M.adorar, M.adorar + 0.5);
      return (
        <>
          <F n="vale" style={NOITE} />
          <S_>
            <Brilho cx={960} cy={600} rx={320} ry={300} cor="#f2c14e" op={0.35 * altar} />
            <Em x={960} y={900} s={1.2}><Tumulo altar={altar} /></Em>
            {[0, 1, 2, 3].map((i) => {
              const x = [360, 560, 1360, 1560][i], esp = i > 1;
              return <Em key={i} x={x} y={1000} rot={(esp ? -1 : 1) * 32 * curva * (i % 2 ? 1 : 0.85)}><Ps id={`pv${i}`} a={a} k={i} x={0} y={0} s={0.78} esp={esp} {...POVO(i)} expr="olhos-fechados" maoE={[60, -200]} maoD={[90, -210]} /></Em>;
            })}
            <Sb x={1650} y={700} s={0.6} expr="ri" olho={[-14, 4]} fase={a * 5} op={k01(a, M.adorar, M.adorar + 0.4)} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("HIPÓTESE", M.acredita, 330, 160, 58, -4, COR.tinta, "#f2e2a8")}{ET("UM ALTAR", M.altar, 1500, 200, 66, 3, COR.verm)}{ET("NO LUGAR DE DEUS", M.lugar, 960, 330, 56, -2)}</H>,
  },
  // 42 · "Agora repara no que Miguel fez." — close calmo
  {
    de: M.agora - 0.12, cam: push(1.15, 1.32, 960, 480),
    cena: (a) => (
      <>
        <F n="vale" style={NOITE} />
        <S_>
          <Brilho cx={960} cy={500} rx={520} ry={460} cor="#fff3c4" op={0.4} />
          <Mg a={a} x={960} y={1060} s={1.4} expr="calmo" espada="bainha" olho={[0, 0]} bat={Math.sin(a * 2) * 3} manto={Math.sin(a * 1.5) * 4} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("REPARA", M.agora + 0.3, 1520, 400, 70, 3, COR.verm)}</H>,
  },
  // 43 · "Ele não xingou. Não discutiu. Não usou a própria força." — 3 cartões com X
  {
    de: M.ele - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const cards: { t: number; x: number; tx: string; fx: number }[] = [
        { t: M.xingou - 0.25, x: 440, tx: "XINGAR", fx: M.xingou + 0.35 },
        { t: M.discutiu - 0.15, x: 960, tx: "DISCUTIR", fx: M.discutiu + 0.4 },
        { t: M.usou, x: 1480, tx: "FORÇA", fx: M.forca + 0.3 },
      ];
      return (
        <>
          <F n="vale" style={NOITE} />
          <S_>
            {cards.map((c, i) => {
              const k = popK(k01(a, c.t, c.t + 0.3));
              if (k <= 0.01) return null;
              return (
                <g key={i} transform={`translate(${c.x} 500) rotate(${(i - 1) * 4}) scale(${k})`}>
                  <path d="M-220 -230 L220 -236 L226 230 L-224 236 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
                  {i === 0 && <g transform="translate(0 120) scale(0.8)"><Sombra expr="grita" boca={0.9} fase={a * 4} /><Balao x={80} y={-330} texto="#@!" tam={44} cauda={[-30, 60]} /></g>}
                  {i === 1 && <g transform="translate(0 40)"><Balao x={-80} y={-60} texto="blá blá" tam={40} cauda={[30, 60]} /><Balao x={90} y={60} texto="blá!" tam={40} cauda={[-30, 60]} rot={3} /></g>}
                  {i === 2 && <g transform="translate(0 30)"><path d="M-110 40 C-130 -40 -60 -120 0 -110 C60 -120 130 -40 110 40 C80 90 -80 90 -110 40 Z" fill="#d59a72" stroke={COR.tinta} strokeWidth={6} /><path d="M-60 -60 q30 30 0 60 M0 -70 q30 30 0 70 M60 -60 q30 30 0 60" stroke={COR.tinta} strokeWidth={5} fill="none" /></g>}
                  <text x={0} y={200} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta}>{c.tx}</text>
                </g>
              );
            })}
            {cards.map((c, i) => <Xis key={i} a={a} de={c.fx} cx={c.x} cy={500} tam={360} sw={22} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO!", M.xingou, 960, 880, 66, -2, COR.verm)}</H>,
  },
  // 44 · "Só disse: O SENHOR TE REPREENDA!" — Miguel ergue a mão; coluna de luz esmaga o diabo
  {
    de: M.so - 0.12, cam: push(1.0, 1.1, 960, 560, 1000, 560),
    cena: (a) => {
      const hit = GOLPE_REPREENDA;
      const lt = congela(a, [hit], 5);
      const ergue = acao(a, M.disse, 0, 1, { prep: 0.2, recuo: 0.1, dur: 0.2, sobra: 0.1 });
      const [sx, sy] = amassa(a, [hit], 0.45);
      const esmaga = lt > hit ? Math.max(0.55, 1 - k01(lt, hit, hit + 0.15) * 0.45) : 1;
      return (
        <>
          <F n="vale" style={a > hit ? undefined : NOITE} />
          <S_>
            <Em x={1700} y={960}><Tumulo /></Em>
            <ColunaLuz x={1250} y={960} k={k01(a, hit - 0.2, hit) * (1 - k01(a, hit + 1.2, hit + 1.8)) } larg={380} />
            <Sb x={1250} y={960} s={1.1} ss={[sx * (2 - esmaga), sy * esmaga]} expr={a > hit ? "tonto" : "susto"} olho={[-10, -12]} fase={a * 6} maoE={[-150, -160]} maoD={[150, -160]} extra={a < hit ? <g transform="translate(130 -10) rotate(14)"><Pa /></g> : undefined} />
            <Mg a={a} x={560} y={980} s={1.25} expr={a > M.disse ? "grita" : "firme"} boca={a >= T.MG1 ? fala("MG1", a) : undefined} espada="bainha" maoE={[-60 + 200 * ergue, -150 - 160 * ergue]} luzMao={ergue} bat={balanco(a, [hit], 12, 2)} manto={balanco(a, [hit], 20, 2)} />
            <QuadroImpacto a={a} t={hit} x={1250} y={700} r={380} />
            <Impacto a={a} de={hit} x={1250} y={950} r={160} n={12} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [GOLPE_REPREENDA], 24, 0.55),
    hud: () => <H>{ET("O SENHOR TE REPREENDA!", M.senhor, 960, 170, 78, -2, COR.verm)}</H>,
  },
  // 45 · "E acabou ali." — o diabo foge; a pá cai e balança
  {
    de: T.I2g - 0.1, cam: push(1.0, 1.02, 960, 560),
    cena: (a) => {
      const sai = M.acabou;
      const [x, y] = arco(a, sai, sai + 0.7, [1250, 960], [2300, 700], 260, Easing.in(Easing.quad));
      const posD = (t: number): [number, number] => { const [px, py] = arco(t, sai, sai + 0.7, [1250, 960], [2300, 700], 260, Easing.in(Easing.quad)); return [px, py - 150]; };
      const cai = M.acabou + 0.15;
      const rot = a < cai ? 14 : 90 + balanco(a, [cai + 0.25], 14, 2.4);
      const py = ir(a, cai, cai + 0.25, -10, 0, Easing.in(Easing.quad));
      return (
        <>
          <F n="vale" />
          <S_>
            <Em x={1700} y={960}><Tumulo /></Em>
            {a > sai && <Rastro a={a} pos={posD} larg={70} cor="#3b3040" />}
            {a < sai + 0.7 && <Sb x={x} y={y} s={1.1} expr="susto" olho={[16, -6]} fase={a * 10} maoE={[-170, -250]} maoD={[170, -250]} />}
            <g transform={`translate(1250 ${950 + py}) rotate(${rot})`}><Pa /></g>
            <Poeira a={a} de={cai + 0.25} x={1250} y={960} s={1.2} />
            <Mg a={a} x={560} y={980} s={1.25} expr="calmo" espada="bainha" maoE={[-96, -150]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ACABOU ALI", M.acabou, 960, 170, 76, -2)}</H>,
  },
  // 46 · "Nem o arcanjo enfrenta o diabo no próprio nome. Ele usa o nome de Deus." — rótulo riscado vira rótulo de luz
  {
    de: M.nem - 0.12, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <Mg a={a} x={480} y={990} s={1.15} expr="calmo" espada="bainha" luzMao={k01(a, M.deusH - 0.2, M.deusH + 0.3)} maoE={[60, -330]} olho={[10, -6]} />
          <Brilho cx={1220} cy={600} rx={520} ry={180} cor="#fff3c4" op={0.8 * k01(a, M.deusH, M.deusH + 0.4)} />
        </S_>
        <H>
          {a < M.usa && ET("NO PRÓPRIO NOME", M.proprioH, 1220, 420, 72, -2)}
          {a < M.usa && <Xis a={a} de={M.nomeH + 0.15} cx={1220} cy={420} tam={300} sw={20} />}
          {ET("EM NOME DE DEUS", M.deusH - 0.2, 1220, 600, 82, 2, COR.ouro, "#fff6d8")}
        </H>
      </>
    ),
  },
  // 47 · "E esse nome você também pode usar." — ovelha ergue a pata com a mesma luz; diabinho foge
  {
    de: M.esse - 0.15, cam: push(1.0, 1.1, 960, 560, 860, 560),
    cena: (a) => {
      const ergue = acao(a, M.voce, 0, 1, { prep: 0.15, recuo: 0.1, dur: 0.18, sobra: 0.1 });
      const foge = M.usar;
      const [dx, dy] = a > foge ? arco(a, foge, foge + 0.6, [1300, 980], [2200, 900], 160, Easing.in(Easing.quad)) : [1300, 980];
      return (
        <>
          <F n="ceu" />
          <S_>
            <Brilho cx={760} cy={560} rx={360} ry={320} cor="#fff3c4" op={0.7 * ergue} />
            <Ov a={a} x={760} y={1000} s={1.35} expr={a > M.usar ? "feliz" : "fala"} olho={[16, -6]} maoD={[60 + 40 * ergue, -170 - 180 * ergue]} brilho={ergue > 0.5} />
            <Em x={dx} y={dy} s={1.0}><Diabinho expr={a > foge ? "susto" : "medo"} fase={a * 8} /></Em>
            <Brilhos a={a} pts={[[860, 380, 22], [700, 330, 16], [960, 470, 14]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VOCÊ TAMBÉM", M.voce, 1300, 300, 72, 3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 3 · APOCALIPSE 12
  // 48 · "Três: o dia em que o diabo foi expulso do céu." — céu de tempestade, silhueta caindo
  {
    de: M.tres - 0.12, virada: true, cam: push(1.0, 1.1, 960, 520),
    cena: (a) => {
      const [x, y] = arco(a, M.expulso, M.expulso + 1.0, [1300, 200], [1500, 1300], -60, Easing.in(Easing.quad));
      const flash = a > M.expulso && a < M.expulso + 0.12;
      return (
        <>
          <F n="guerra" style={TEMPESTADE} />
          <S_>
            <g opacity={0.22 + (flash ? 0.4 : 0)} style={{ filter: "brightness(0)" }}><Em x={700} y={980} s={1.1}><Dragao fase={a * 1.5} boca={0.2} /></Em></g>
            {flash && <rect x={0} y={0} width={1920} height={1080} fill="#fff6d8" opacity={0.6} />}
            {a > M.expulso && <Rastro a={a} pos={(t) => { const [px, py] = arco(t, M.expulso, M.expulso + 1.0, [1300, 200], [1500, 1300], -60, Easing.in(Easing.quad)); return [px, py - 100]; }} larg={50} cor="#3b3040" />}
            {a > M.expulso - 0.1 && <Sb x={x} y={y} s={0.6} rot={(a - M.expulso) * 360} expr="susto" fase={a * 8} maoE={[-150, -250]} maoD={[150, -250]} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.expulso], 10, 0.35),
  },
  // 49 · "O apóstolo João, preso na ilha de Patmos, teve uma visão." — João escrevendo
  {
    de: T.I3b - 0.12, cam: push(1.0, 1.1, 900, 560, 860, 520),
    cena: (a) => {
      const ve = k01(a, M.visao, M.visao + 0.5);
      const esc = Math.sin(a * 9) * 6;
      return (
        <>
          <F n="patmos" />
          <S_>
            <Brilho cx={1300} cy={300} rx={520 * ve + 10} ry={300 * ve + 10} cor="#fff3c4" op={0.8 * ve} />
            <Ps id="joa" a={a} x={820} y={990} s={1.3} {...JOAO} expr={a > M.visao ? "espanto" : "calmo"} olho={a > M.visao ? [16, -14] : [8, 10]} maoE={[-40, -140]} maoD={a > M.visao ? [150, -300] : [70 + esc, -140]} />
            <g transform="translate(860 860) rotate(-6) scale(0.42)"><Pergaminho linhas={["Apocalipse"]} mostra={1} w={420} /></g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("JOÃO", M.joao, 1400, 650, 70, 3)}{ET("ILHA DE PATMOS", M.patmos, 1400, 770, 56, -2)}</H>,
  },
  // 50 · "Um grande dragão vermelho. Sete cabeças. Dez chifres." — surge de baixo; cabeças pipocam; chifres
  {
    de: M.um - 0.1, cam: push(1.0, 1.08, 960, 540, 960, 500),
    cena: (a) => {
      const sobe = acao(a, M.dragao, 900, 0, { prep: 0.1, recuo: 0.05, dur: 0.35, sobra: 0.1 });
      const cab = a < M.sete ? 1 : 1 + ir(a, M.sete, M.sete + 0.75, 0, 6, (x) => x);
      return (
        <>
          <F n="guerra" style={TEMPESTADE} />
          <S_>
            <Em x={900} y={1020 + sobe} s={1.08}><Dragao cabecas={cab} fase={a * 2} boca={0.25 + 0.25 * Math.abs(Math.sin(a * 3))} expr={a < M.dragao + 0.4 ? "ruge" : "bravo"} chifres={a > M.dez} cauda={Math.sin(a * 1.5) * 20} /></Em>
            {a > M.dez && <Impacto a={a} de={M.dez} x={900} y={250} r={260} n={10} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.dragao + 0.35], 14, 0.45),
    hud: () => <H>{ET("DRAGÃO VERMELHO", M.vermelho, 1560, 400, 58, 3, COR.verm)}{ET("7 CABEÇAS", M.sete, 1560, 540, 62, -2)}{ET("10 CHIFRES", M.dez, 1560, 670, 62, 2)}</H>,
  },
  // 51 · "A cauda dele arrastou um terço das estrelas do céu." — cauda varre; estrelas caem em arco
  {
    de: M.aCauda - 0.1, cam: push(1.08, 1.0, 960, 540),
    cena: (a) => {
      const varre = M.arrastou;
      const cauda = acao(a, varre, 0, -260, { prep: 0.3, recuo: 0.15, dur: 0.25, sobra: 0.2 });
      const estrelas = Array.from({ length: 12 }, (_, i) => ({ x: 1100 + (i % 6) * 130, y: 120 + Math.floor(i / 6) * 120 + (i % 2) * 40, d: i * 0.06 }));
      return (
        <>
          <F n="guerra" style={TEMPESTADE} />
          <S_>
            {estrelas.map((e, i) => {
              const t0 = varre + 0.2 + e.d, cai = i % 3 === 0;
              const [x, y, g] = cai && a > t0 ? arco(a, t0, t0 + 1.2, [e.x, e.y], [e.x - 300 + i * 30, 1200], 120, Easing.in(Easing.quad)) : [e.x, e.y, 0];
              return (
                <g key={i}>
                  {cai && a > t0 && <Rastro a={a} pos={(t) => { const [px, py] = t > t0 ? arco(t, t0, t0 + 1.2, [e.x, e.y], [e.x - 300 + i * 30, 1200], 120, Easing.in(Easing.quad)) : [e.x, e.y]; return [px, py]; }} larg={18} cor="#f6d77a" />}
                  <g transform={`translate(${x} ${y}) rotate(${g + a * 40})`}><Estrela r={26 + (i % 3) * 6} /></g>
                </g>
              );
            })}
            <Em x={520} y={1020} s={0.95}><Dragao fase={a * 2} cauda={cauda} boca={0.3} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("1/3 DAS ESTRELAS", M.terco, 1400, 840, 64, -2, COR.verm)}</H>,
  },
  // 52 · "E aí João escreve: houve guerra no céu." — carimbo GUERRA NO CÉU; anjos × demônios entre nuvens
  {
    de: M.eAi - 0.12, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => (
      <>
        <F n="guerra" />
        <S_>
          <Lampejos a={a} de={M.houve} pts={[[400, 300], [900, 220], [1400, 340], [1650, 200], [650, 460]]} />
          {[0, 1, 2].map((i) => <Mg key={i} a={a} k={i} x={360 + i * 240} y={760 + (i % 2) * 60} s={0.5} expr="grita" espRot={-40 + Math.sin(a * 8 + i) * 50} espBrilho={0.5} bat={Math.sin(a * 7 + i) * 10} />)}
          {[0, 1, 2].map((i) => <Sb key={i} x={1180 + i * 230} y={760 + ((i + 1) % 2) * 60} s={0.55} expr="bravo" olho={[-12, 0]} fase={a * 6 + i} maoE={[-140, -200 + Math.sin(a * 9 + i) * 40]} maoD={[140, -160]} />)}
          {[M.guerra + 0.3, M.guerra + 0.8, M.guerra + 1.3].map((t, i) => <Faiscas key={i} a={a} t={t} x={850 + i * 120} y={560} r={130} />)}
        </S_>
        <H><CarimboGrande texto="GUERRA NO CÉU" a={a} de={M.guerra} x={960} y={300} s={0.55} rot={-6} /></H>
      </>
    ),
    tremor: (a) => tremor(a, [M.guerra], 14, 0.35),
  },
  // 53 · "Miguel e os anjos dele lutaram contra o dragão." — espada contra garra, hit-stop no choque
  {
    de: M.miguelC - 0.12, cam: push(1.0, 1.1, 960, 520),
    cena: (a) => {
      const hit = M.lutaram + 0.05;
      const lt = congela(a, [hit], 4);
      const [mx, my] = arco(lt, M.miguelC, hit, [300, 1000], [760, 960], 260, Easing.in(Easing.quad));
      const rot = lt < hit ? ir(lt, M.miguelC + 0.4, hit, -40, -110) : acao(a, hit, -110, 60, { prep: 0.02, recuo: 0, dur: 0.1, sobra: 0.15 });
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={1360} y={1040} s={0.95}><Dragao fase={a * 2.2} boca={a > hit ? 0.8 : 0.4} expr={a > hit ? "ruge" : "bravo"} cauda={Math.sin(a * 2) * 30} /></Em>
            <Mg a={a} x={mx} y={my} s={1.15} rot={lt < hit ? -10 : 0} expr="grita" espRot={rot} maoD={[120, -230]} espBrilho={0.9} bat={balanco(a, [hit], 14, 2) + Math.sin(a * 5) * 4} manto={balanco(a, [hit], 20, 2)} />
            <Faiscas a={a} t={hit} x={1020} y={560} r={190} />
            <QuadroImpacto a={a} t={hit} x={1020} y={560} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.lutaram + 0.05], 16, 0.4),
    hud: () => <H>{ET("MIGUEL X DRAGÃO", M.miguelC, 960, 170, 74, -2, COR.verm)}</H>,
  },
  // 54 · "E o dragão e os anjos dele lutaram também." — contra-ataque; Miguel recua
  {
    de: M.eDrag - 0.1, cam: push(1.08, 1.0, 1000, 540),
    cena: (a) => {
      const bote = M.lutaram2;
      const avanca = acao(a, bote, 0, -220, { prep: 0.35, recuo: 0.2, dur: 0.12, sobra: 0.12 });
      const recua = acao(a, bote + 0.1, 0, -180, { prep: 0.03, recuo: 0.1, dur: 0.18, sobra: 0.1 });
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={1360 + avanca} y={1040} s={0.95}><Dragao fase={a * 2.4} boca={0.5 + 0.4 * k01(a, bote - 0.1, bote + 0.1)} expr="ruge" cauda={Math.sin(a * 2) * 30} /></Em>
            <Mg a={a} x={760 + recua} y={960} s={1.15} rot={-recua * 0.06} expr="firme" espRot={-50} maoD={[110, -200]} espBrilho={0.7} bat={balanco(a, [bote + 0.1], 14, 2)} manto={balanco(a, [bote + 0.1], 22, 2)} />
            <Impacto a={a} de={bote + 0.1} x={900} y={640} r={110} n={8} />
            {a > bote && <Velocidade a={a} de={bote} ate={bote + 0.5} x={1100} y={600} r={200} n={7} abre={120} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.lutaram2 + 0.1], 12, 0.35),
  },
  // 55 · "Mas não venceram." — golpe final: hit-stop + quadro de impacto + tremor forte
  {
    de: M.masD - 0.08, cam: push(1.18, 1.05, 1000, 520),
    cena: (a) => {
      const hit = GOLPE_FINAL;
      const lt = congela(a, [hit], 5);
      const [mx, my] = lt < hit ? arco(lt, M.masD, hit, [600, 980], [880, 760], 220, Easing.in(Easing.quad)) : [880, 760];
      const rot = lt < hit ? ir(lt, M.masD, hit, -40, -150) : acao(a, hit, -150, 80, { prep: 0.01, recuo: 0, dur: 0.08, sobra: 0.15 });
      const [sx, sy] = amassa(a, [hit], 0.4);
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={1360} y={1040} s={0.95}><SS s={[sx, sy]}><Dragao fase={a * 2} boca={a > hit ? 0.9 : 0.4} expr={a > hit ? "tonto" : "bravo"} /></SS></Em>
            <Mg a={a} x={mx} y={my} s={1.15} rot={lt < hit ? -20 : 10} expr="grita" espRot={rot} maoD={[120, -240]} espBrilho={1} bat={balanco(a, [hit], 16, 2)} manto={balanco(a, [hit], 24, 2)} />
            <QuadroImpacto a={a} t={hit} x={1250} y={560} r={420} />
            <Faiscas a={a} t={hit} x={1250} y={560} r={260} n={16} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [GOLPE_FINAL], 22, 0.6),
    hud: () => <H>{ET("NÃO VENCERAM", M.venceram, 960, 170, 88, -3, COR.verm)}</H>,
  },
  // 56 · "E perderam o lugar deles no céu." — chão de nuvem racha; placa riscada
  {
    de: T.I3e - 0.08, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const afunda = ir(a, M.perderam + 0.3, M.ceuE + 0.4, 0, 120, Easing.in(Easing.quad));
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={1050} y={900 + afunda} s={0.85}><Dragao fase={a * 2} expr="medo" boca={0.4} /></Em>
            <path d={`M0 ${900} C300 870 600 930 960 900 C1300 870 1600 930 1920 900 L1920 1080 L0 1080 Z`} fill="#f6f1e4" stroke={COR.tinta} strokeWidth={6} />
            <Racha a={a} de={M.perderam} x={1050} y={905} w={900} />
            <g transform={`translate(400 ${800}) rotate(-4)`}><Placa texto="LUGAR DELES" /></g>
            <Xis a={a} de={M.ceuE} cx={400} cy={790} tam={330} sw={20} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.perderam], 10, 0.35),
  },
  // 57 · "O grande dragão, a antiga serpente, o diabo, foi jogado na terra." — cai girando; nomes trocam
  {
    de: M.oGrande - 0.1, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const t0 = M.grandeE, t1 = M.jogado + 0.6;
      const pos = (t: number): [number, number] => { const [x, y] = arco(t, t0, t1, [700, 300], [1250, 1500], 180, Easing.in(Easing.quad)); return [x, y]; };
      const [x, y] = pos(a);
      const nome = a < M.serpente ? "DRAGÃO" : a < M.diaboE ? "SERPENTE" : "DIABO";
      const tn = a < M.serpente ? M.dragaoE : a < M.diaboE ? M.serpente : M.diaboE;
      const kn = popK(k01(a, tn - 0.05, tn + 0.2));
      return (
        <>
          <F n="ceu" style={TEMPESTADE} />
          <S_>
            <Rastro a={a} pos={(t) => { const [px, py] = pos(t); return [px, py - 300]; }} larg={140} cor="#8e2a20" />
            <Em x={x} y={y} s={0.55} rot={(a - t0) * 160}><Dragao fase={a * 3} expr="medo" boca={0.6} asas={0.3} /></Em>
            <g transform={`translate(${Math.min(1640, x + 380)} ${Math.max(220, Math.min(760, y - 160))}) rotate(4) scale(${kn})`}>
              <path d="M-170 -50 L170 -56 L176 44 L-174 50 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} />
              <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={nome === "DIABO" ? COR.verm : COR.tinta}>{nome}</text>
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("JOGADO NA TERRA", M.jogado, 520, 860, 64, -3, COR.verm)}</H>,
  },
  // 58 · "na terra." — choque: cratera e poeira  · 59 · "E os anjos dele junto." — diabinhos caem e quicam
  {
    de: QUEDA_TERRA - 0.35, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const hit = QUEDA_TERRA;
      const lt = congela(a, [hit], 5);
      const [x, y] = lt < hit ? [960, ir(lt, hit - 0.35, hit, -500, 960, Easing.in(Easing.quad))] : [960, 960];
      const [sx, sy] = amassa(a, [hit], 0.45);
      const diabinhos = [[420, 0], [640, 0.18], [1300, 0.32], [1520, 0.1], [820, 0.45], [1150, 0.55]] as [number, number][];
      return (
        <>
          <F n="deserto" />
          <S_>
            {a > hit && <ellipse cx={960} cy={975} rx={460 * k01(a, hit, hit + 0.15)} ry={60} fill={COR.tinta} opacity={0.35} />}
            <Em x={x} y={y} s={0.6} rot={lt < hit ? 160 : 0}><SS s={[sx, sy]}><Dragao fase={a * 2} expr="tonto" boca={0.5} asas={0.2} /></SS></Em>
            <Poeira a={a} de={hit} x={960} y={970} s={3.2} />
            <QuadroImpacto a={a} t={hit} x={960} y={760} r={420} />
            {diabinhos.map(([dx, d], i) => {
              const t = M.anjos + d - 0.4, ch = t + 0.45;
              if (a < t) return null;
              const yy = a < ch ? ir(a, t, ch, -200, 980, Easing.in(Easing.quad)) : 980 - Math.abs(Math.sin((a - ch) * 7)) * 120 * Math.exp(-(a - ch) * 3);
              return <Em key={i} x={dx} y={yy}><SS s={amassa(a, [ch], 0.35)}><Diabinho expr={i % 2 ? "tonto" : "susto"} fase={a * 6 + i} /></SS></Em>;
            })}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [QUEDA_TERRA], 26, 0.7),
    hud: () => <H>{ET("OS ANJOS DELE JUNTO", M.anjos, 960, 170, 64, -2)}<Carimbo texto="AP 12:9" de={Math.round(QUEDA_TERRA * 30)} /></H>,
  },
  // 60 · "Jesus falou disso: Eu vi Satanás caindo do céu como um raio." — discípulos ouvindo; raio ao fundo
  {
    de: M.jesus - 0.12, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const raio = M.raio - 0.05;
      const [rx, ry] = arco(a, M.caindo, raio + 0.2, [1500, 60], [1600, 640], 0, Easing.in(Easing.quad));
      return (
        <>
          <F n="montanha" />
          <S_>
            {a > raio && a < raio + 0.18 && <rect x={0} y={0} width={1920} height={1080} fill="#fff6d8" opacity={0.55} />}
            {a > raio && a < raio + 0.6 && <path d="M1520 0 L1460 200 L1560 220 L1470 460 L1600 480 L1540 700" stroke="#f6e7a6" strokeWidth={22} fill="none" strokeLinejoin="round" opacity={1 - k01(a, raio + 0.2, raio + 0.6)} />}
            {a > M.caindo && a < raio + 0.3 && <Em x={rx} y={ry} s={0.3} rot={(a - M.caindo) * 300}><Sombra expr="susto" fase={a * 8} maoE={[-150, -250]} maoD={[150, -250]} /></Em>}
            <Ps id="jes" a={a} x={760} y={990} s={1.3} {...JESUS} expr={a >= T.J1 ? "fala" : "calmo"} boca={fala("J1", a)} maoD={a > M.caindo ? [190, -300] : [80, -150]} />
            {[0, 1, 2].map((i) => <Ps key={i} id={`dis${i}`} a={a} k={i + 1} x={1080 + i * 170} y={1000 + (i % 2) * 14} s={0.92} esp {...DISCIPULO(i)} expr={a > raio ? "surpresa" : "calmo"} olho={[-14, 0]} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("CAINDO COMO UM RAIO", M.caindo, 960, 170, 66, -2, COR.verm)}<Carimbo texto="LC 10:18" de={Math.round(T.J1 * 30)} /></H>,
  },
  // 61 · "E uma voz forte no céu anunciou:" — trono de luz, ondas da voz
  {
    de: M.eVoz - 0.12, cam: push(1.0, 1.1, 960, 480),
    cena: (a) => (
      <>
        <F n="trono" />
        <S_>
          <Gloria a={a} x={960} y={500} r={240} pulso={0.4 + 0.3 * Math.abs(Math.sin(a * 5))} />
          {[0, 1, 2].map((i) => { const t = ((a - M.voz) * 0.9 + i / 3) % 1; return a > M.voz ? <circle key={i} cx={960} cy={500} r={260 + t * 600} fill="none" stroke={COR.ouro} strokeWidth={8 * (1 - t)} opacity={1 - t} /> : null; })}
        </S_>
      </>
    ),
  },
  // 62 · "Foi expulso o acusador dos nossos irmãos. Que acusa eles dia e noite diante de Deus." — rolo rasga; megafone cai; sol/lua
  {
    de: M.foi - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const rasga = M.expulsoD + 0.05;
      const sep = a > rasga ? ir(a, rasga, rasga + 0.5, 0, 260, Easing.out(Easing.quad)) : 0;
      const [mx, my, mg] = a > rasga ? arco(a, rasga, rasga + 0.9, [1400, 360], [1500, 1300], 60, Easing.in(Easing.quad)) : [1400, 360, 0];
      const diaK = k01(a, M.dia - 0.1, M.dia + 0.2), noiteK = k01(a, M.noite - 0.1, M.noite + 0.2);
      const giro = a > M.dia ? ir(a, M.dia, M.diante, 0, 360 * 3) : 0;
      return (
        <>
          <F n="trono" style={{ filter: `brightness(${1 - 0.25 * noiteK * (1 - k01(a, M.diante, M.diante + 0.4))})` }} />
          <S_>
            <g transform={`translate(${760 - sep} 560) rotate(${-sep * 0.04})`}><svg x={-300} y={-400} width={300} height={900} overflow="hidden"><g transform="translate(300 0)"><RoloAcusacao comp={760} titulo="ACUSAÇÕES" /></g></svg></g>
            <g transform={`translate(${760 + sep} 560) rotate(${sep * 0.04})`}><svg x={0} y={-400} width={300} height={900} overflow="hidden"><RoloAcusacao comp={760} titulo="ACUSAÇÕES" /></svg></g>
            <g transform={`translate(${mx} ${my}) rotate(${mg * 0.5}) scale(1.2)`}><Megafone /></g>
            {a > M.dia - 0.1 && (
              <g transform={`translate(1560 300) rotate(${giro})`}>
                <g transform="translate(0 -110)" opacity={diaK}><Sol /></g>
                <g transform="translate(0 110) rotate(180)" opacity={noiteK}><Lua /></g>
              </g>
            )}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.expulsoD + 0.05], 10, 0.3),
    hud: () => <H>{ET("EXPULSO: O ACUSADOR", M.expulsoD, 560, 170, 62, -2, COR.verm)}{ET("DIA E NOITE", M.dia, 1560, 560, 58, 3)}<Carimbo texto="AP 12:10" de={Math.round(M.foi * 30)} /></H>,
  },
];
