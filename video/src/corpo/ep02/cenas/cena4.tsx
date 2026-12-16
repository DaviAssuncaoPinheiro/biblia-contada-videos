// EP. 02 · CENA 4 — 2: TAMANHO (29–40,5 s) · PALCO DO GLÓBI (modo normal).
// Plano D (28,8–31,0) "fichamento de delegacia": a câmera sobe junto com a FITA DE ALTURA que cresce entre os dois;
//                     bandeirinhas ELE / ELA marcam a altura; Carimbo "2 · TAMANHO" (topo direito). Glóbi de TRENA mede a
//                     largura da barriga dele; ELE faz pose de fortão (`forte`), a barriga estufa, a trena ESTALA de volta
//                     e acerta o Glóbi (tonto). ELA de braços cruzados, revira os olhos.
// Plano E (31,0–33,9) "Corpo maior": os dois se agacham e PUF → viram TANQUES com o rosto (topete / rabo de cavalo).
//                     Câmera fecha no medidor DELE: o ponteiro despenca, bolhas descendo ("gasta mais"), suor, pânico em
//                     "existir"; chicote pro DELA: o ponteiro mal mexe, ela faz cara de quem já sabia. Glóbi espia atrás.
// Plano F (33,9–37,6) "o mesmo prato": câmera alta, dois pratos IGUAIS descem e pousam sobre os bocais em "mesmo", tampas
//                     abrem, pratos tombam e despejam; o dele enche ~1/3, o dela sobe até a boca e transborda uma
//                     gotinha (zoom-soco nos olhos arregalados em "tanque"); "1/3" e "QUASE CHEIO" à mão.
// Plano G (37,6–40,6) blecaute de palco → luz: BALANÇA grande (dele) e pequena (dela) com o MESMO prato; o dela afunda
//                     tudo (estrela, tremor, câmera mergulha); título "PRATO IGUAL ≠ PORÇÃO IGUAL" (≠ vermelho desenhado).
import React from "react";
import {
  C, Camera, Em, Pt, acao, amassa, balanco, c01, congela, ir, lerp, mola, piscar, respira, saida, suave, tremor, Suor, Risquinhos,
} from "../../base";
import { Brilhinho, Carimbo, Estrela, RotuloMao, TituloImpacto, largTexto } from "../../fx";
import { Palco, PalcoFrente } from "../../cenarios/palco";
import { Ele } from "../../personagens/ele";
import { Ela } from "../../personagens/ela";
import { Globi } from "../../personagens/globi";
import { PratoCheio, SinalDiferente } from "../../props2";
import { BalancaPrato, FitaAltura, PratoDespeja, Tanque } from "../../props2b";
import { CENAS, palavra } from "../roteiro";
import { Puf, RaboTanque, TopeteTanque, Trena, camKeys } from "./c4_pecas";

const T = {
  dois: palavra("Dois:", 1), // 29.20
  tam: palavra("tamanho.", 1), // 29.78
  corpo: palavra("Corpo", 3), // 31.00
  gasta: palavra("gasta", 2), // 31.74
  mais: palavra("mais", 2), // 32.10
  existir: palavra("existir.", 1), // 32.76
  mesmo: palavra("mesmo", 2), // 34.46
  prato: palavra("prato", 1), // 34.85
  tanque: palavra("tanque", 1), // 36.37
  dela: palavra("dela.", 1), // 36.84
  prato2: palavra("Prato", 2), // 37.80
  igual: palavra("igual", 1), // 38.18
  nao: palavra("não", 3), // 38.56
  porcao: palavra("porção", 1), // 38.94
};
const PUF = T.corpo + 0.02;
const BLEC = 37.6;

const CAM: [number, { z: number; x: number; y: number }][] = [
  [28.8, { z: 1.45, x: 960, y: 800 }], [29.8, { z: 1.2, x: 960, y: 575 }], [31.0, { z: 1.1, x: 960, y: 590 }],
  [31.85, { z: 1.06, x: 975, y: 600 }], [32.25, { z: 1.5, x: 770, y: 660 }], [32.95, { z: 1.54, x: 775, y: 652 }],
  [33.18, { z: 1.56, x: 1245, y: 700 }], [33.5, { z: 1.58, x: 1245, y: 695 }],
  [34.25, { z: 1.0, x: 960, y: 450 }], [35.6, { z: 1.05, x: 960, y: 575 }], [36.22, { z: 1.3, x: 1150, y: 615 }],
  [T.tanque + 0.04, { z: 1.46, x: 1205, y: 640 }], [36.75, { z: 1.05, x: 990, y: 585 }], [BLEC, { z: 1.08, x: 990, y: 580 }],
  [BLEC + 0.02, { z: 1.12, x: 960, y: 650 }], [37.98, { z: 1.12, x: 960, y: 650 }], [38.18, { z: 1.42, x: 1150, y: 735 }],
  [38.45, { z: 1.44, x: 1150, y: 732 }], [38.9, { z: 1.0, x: 960, y: 650 }], [40.7, { z: 1.045, x: 960, y: 640 }],
];

const ELE_P: Pt = [700, 905], ELA_P: Pt = [1240, 905], HS = 1.1;
const TQ_ELE = 1.2, TQ_ELA = 0.85;
const bocal = (p: Pt, tam: number): Pt => [p[0] - 62 * tam, p[1] - 318 * tam];

/** Glóbi com trena na mão direita */
const GlobiT: React.FC<{ a: number; ext?: number; vibra?: number } & React.ComponentProps<typeof Globi>> = ({ a, ext = 0, vibra = 0, ...g }) => (
  <Globi {...g} objD={<Trena ext={ext} vibra={vibra} a={a} />} />
);

/* ================================================================== PLANO D */
const PlanoD: React.FC<{ a: number }> = ({ a }) => {
  const sobe = ir(a, T.dois - 0.05, T.tam - 0.05, 0, 1) * (1 - ir(a, T.corpo - 0.15, T.corpo + 0.1, 0, 1));
  const forte = acao(a, 30.3, 0, 1, { prep: 0.22, dur: 0.1, recuo: 0.25, sobra: 0.15 });
  const estala = 30.42;
  const ext = a < estala ? ir(a, 29.35, 29.95, 0, 300 / 0.85, saida) + (a > 30.3 ? 26 * c01((a - 30.3) / 0.1) : 0) : (300 / 0.85 + 26) * (1 - c01((a - estala) / 0.09));
  const tonto = a > estala + 0.08;
  const recoil = a > estala + 0.08 ? balanco(a, [estala + 0.08], -20, 2.2, 3) : 0;
  const ag = ir(a, 30.82, 30.98, 0, 1);
  const sq: [number, number] = [1 + 0.12 * ag, 1 - 0.2 * ag];
  const olhaEle: Pt = forte > 0.4 ? [0, 0] : [0.7, -0.1];
  const revira = a > 30.45 && a < 30.9;
  return (
    <g>
      <Palco a={a} holofote={[965, 905]} />
      <Em x={965} y={905}>
        <FitaAltura sobe={sobe} alt={560} larg={140} pxPorMetro={245}
          marcas={[{ h: 451, texto: "ELE", cor: "#1f7a80", vis: ir(a, 29.85, 30.05, 0, 1) }, { h: 381, texto: "ELA", cor: "#ff7a5c", vis: ir(a, 30.0, 30.2, 0, 1) }]} />
      </Em>
      {/* tracejado da cabeça dele até a fita */}
      {a > 29.85 && <path d={`M${ELE_P[0]} ${905 - 451} L${895} ${905 - 451}`} stroke="#1f7a80" strokeWidth={4} strokeDasharray="8 7" opacity={ir(a, 29.85, 30.05, 0, 0.9)} />}
      <Em x={ELE_P[0]} y={ELE_P[1]} s={HS}>
        <g transform={`scale(${sq[0]} ${sq[1]})`}>
          <Ele a={a} expr={forte > 0.4 ? "maroto" : "feliz"} olhar={olhaEle} pisca={piscar(a, 5)} forte={c01(forte)} s={[1, respira(a, 2)]} vira={0.15} />
        </g>
      </Em>
      <Brilhinho a={a} t={30.4} x={ELE_P[0] - 132 * HS} y={ELE_P[1] - 298 * HS} tam={0.8} n={4} />
      <Brilhinho a={a} t={30.45} x={ELE_P[0] + 132 * HS} y={ELE_P[1] - 298 * HS} tam={0.8} n={4} seed={4} />
      <Em x={ELA_P[0]} y={ELA_P[1]} s={HS}>
        <g transform={`scale(${sq[0]} ${sq[1]})`}>
          <Ela a={a} expr="fulminante" olhar={revira ? [0.3, -1] : [-0.6, 0]} pisca={revira ? 0 : piscar(a, 8)} bracosCruzados s={[1, respira(a, 4)]}
            rabo={balanco(a, [29.4, 30.45], 10, 1.7, 2.4)} vira={-0.15} />
        </g>
      </Em>
      {/* Glóbi mede a barriga com a trena */}
      <Em x={455} y={905} s={0.85}>
        <GlobiT a={a} ext={ext} vibra={a > estala ? 1 - c01((a - estala) / 0.3) : 0} vira={0.4} incl={recoil} expr={tonto ? "tonto" : a > 30.0 ? "surpresa" : "determinado"}
          olhar={[1, -0.3]} pisca={tonto ? 0 : piscar(a, 3)} maoD={[118, -175]} maoE={tonto ? [-130, -250] : [-120, -110]} s={[1, respira(a, 1)]} />
      </Em>
      <Estrela a={a} t={estala + 0.08} x={455 + 100} y={905 - 175 * 0.85} r={70} quadros={2} />
      {tonto && <Risquinhos x={455 + 10} y={905 - 300 * 0.85} r={50} n={3} />}
      <PalcoFrente a={a} />
    </g>
  );
};

/* ================================================================== PLANOS E + F (tanques) */
const PlanoEF: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [T.tanque], 3);
  const pop = (t: number) => mola(aL, t, 12, 6);
  // níveis
  const gastaE = suave(c01((aL - T.gasta) / 1.55)), gastaA = suave(c01((aL - T.gasta) / 1.9));
  const fill = suave(c01((aL - 35.25) / 0.95));
  const nivE = 0.5 - 0.44 * gastaE + 0.3 * fill;
  const nivA = 0.5 - 0.18 * gastaA + 0.7 * fill;
  const pontE = nivE + 0.03 * Math.sin(aL * 23) * (gastaE > 0 && gastaE < 1 ? 1 : 0);
  const tampa = ir(aL, 34.5, 34.68, 0, 1, saida);
  const desp = ir(aL, T.prato, 36.25, 0, 1, (x) => x);
  const transb = ir(aL, 36.1, 36.9, 0, 1);
  // pratos descem e pousam sobre os bocais
  const yPrato = 330;
  const pratoY = (k: number) => lerp(-260, yPrato, saida(c01((aL - 34.1) / 0.36))) + (aL > T.mesmo ? -18 * Math.exp(-6 * (aL - T.mesmo)) * Math.sin((aL - T.mesmo) * 16) : 0) + 4 * Math.sin(aL * 2.2 + k)
    - 900 * Math.pow(c01((aL - 36.35 - k * 0.05) / 0.5), 2);
  const bE = bocal(ELE_P, TQ_ELE), bA = bocal(ELA_P, TQ_ELA);
  // expressões
  const exprE = aL < 32.35 ? "feliz" : aL < T.existir ? "medo" : aL < 34.6 ? "panico" : desp > 0.3 ? "ri" : "surpresa";
  const exprA = aL < 33.0 ? "neutro" : aL < 34.5 ? "maroto" : aL < 35.6 ? "neutro" : aL < T.tanque ? "surpresa" : "panico";
  const olhE: Pt = aL > 32.0 && aL < 34.0 ? [0.8, -1] : aL > 34.0 ? [-0.4, -1] : [0.5, 0];
  const olhA: Pt = aL > 34.0 && aL < 35.8 ? [-0.4, -1] : aL > 35.8 ? [0.6, -1] : [-0.6, 0];
  const sE = pop(PUF + 0.06), sA = pop(PUF + 0.1);
  const pulo = (t: number) => (aL > t ? -24 * Math.exp(-5 * (aL - t)) * Math.abs(Math.sin((aL - t) * 12)) : 0);
  const sqA = amassa(aL, [T.tanque], 0.12, 0.4);
  // Glóbi: espia atrás do tanque dela (E) → na frente, à esquerda (F)
  const emF = aL > 33.9;
  return (
    <g>
      <Palco a={a} holofote={[960, 905]} />
      {!emF && (
        <Em x={1372} y={905} s={0.8}>
          <GlobiT a={aL} ext={0} vira={-0.45} incl={-14 + 3 * Math.sin(aL * 2)} expr={aL > T.existir - 0.1 ? "surpresa" : "feliz"} olhar={[-1, -0.6]} pisca={piscar(aL, 7)}
            maoE={[-130, -200]} maoD={[120, -120]} s={[1, respira(aL, 6)]} />
        </Em>
      )}
      {/* tanque DELE */}
      <Em x={ELE_P[0]} y={ELE_P[1] + pulo(32.76)}>
        <g transform={`scale(${sE} ${sE})`}>
          <Tanque tam={TQ_ELE} cor="#3f9fae" rotulo="ELE" a={aL} nivel={nivE} ponteiro={pontE} suga={aL > T.gasta - 0.1 && aL < 34.4 ? 1 : 0} tampa={tampa}
            expr={exprE} olhar={olhE} pisca={exprE === "panico" ? 0 : piscar(aL, 15)} boca={desp > 0.35 && desp < 0.95 ? 0.3 + 0.4 * Math.abs(Math.sin(aL * 11)) : 0} />
          <g transform={`scale(${TQ_ELE})`}><TopeteTanque bal={balanco(aL, [PUF + 0.06, 32.76], 10, 2, 3)} /></g>
        </g>
      </Em>
      {aL > 32.6 && aL < 34.3 && <Suor x={ELE_P[0] - 110} y={ELE_P[1] - 300} s={1.4} rot={-20} />}
      {/* tanque DELA */}
      <Em x={ELA_P[0]} y={ELA_P[1]}>
        <g transform={`scale(${sA * sqA[0]} ${sA * sqA[1]})`}>
          <Tanque tam={TQ_ELA} cor="#ff8a7a" rotulo="ELA" a={aL} nivel={nivA} suga={aL > T.gasta && aL < 34.4 ? 0.4 : 0} tampa={tampa} transborda={transb}
            expr={exprA} olhar={olhA} pisca={exprA === "panico" || exprA === "surpresa" ? 0 : piscar(aL, 18)} />
          <g transform={`scale(${TQ_ELA})`}><RaboTanque bal={balanco(aL, [PUF + 0.1, T.tanque], 14, 1.6, 2.4) + 4 * Math.sin(aL * 2)} /></g>
        </g>
      </Em>
      {aL > T.tanque && <Suor x={ELA_P[0] - 100} y={ELA_P[1] - 270} s={1.1} rot={-20} />}
      {/* puf da transformação */}
      <Em x={ELE_P[0]} y={ELE_P[1] - 230}><Puf k={(a - PUF + 0.04) / 0.55} r={190} /></Em>
      <Em x={ELA_P[0]} y={ELA_P[1] - 200}><Puf k={(a - PUF + 0.03) / 0.55} r={160} seed={2} /></Em>
      <Brilhinho a={a} t={PUF + 0.15} x={ELE_P[0]} y={ELE_P[1] - 250} tam={1.2} />
      <Brilhinho a={a} t={PUF + 0.2} x={ELA_P[0]} y={ELA_P[1] - 200} tam={1} seed={5} />
      {/* pratos que despejam */}
      {aL > 34.08 && (
        <g>
          <Em x={bE[0] + 2} y={pratoY(0)}><PratoDespeja despeja={desp} a={aL} queda={bE[1] - 6 - yPrato} /></Em>
          <Em x={bA[0] + 2} y={pratoY(1.3)}><PratoDespeja despeja={desp} a={aL} queda={bA[1] - 6 - yPrato} seed={5} /></Em>
        </g>
      )}
      {aL > T.tanque && aL < T.tanque + 0.6 && <Risquinhos x={ELA_P[0] - 36 * TQ_ELA} y={ELA_P[1] - 186 * TQ_ELA} r={62} n={5} ang={-90} />}
      <RotuloMao a={a} t={T.mais} texto="gasta mais!" x={940} y={470} alvo={[792, 515]} tam={60} sai={33.0} />
      <RotuloMao a={a} t={T.tanque + 0.16} texto="1/3" x={890} y={690} alvo={[800, 760]} tam={76} sai={37.5} />
      <RotuloMao a={a} t={T.dela} texto="QUASE CHEIO" x={1490} y={560} alvo={[1310, 690]} tam={60} sai={37.5} rot={3} />
      {emF && (
        <Em x={265} y={1000} s={0.85}>
          <GlobiT a={aL} ext={0} vira={0.5} incl={4 * Math.sin(aL * 1.7)} expr={aL > T.tanque ? "surpresa" : "feliz"} olhar={aL > 35.6 ? [1, -0.7] : [0.6, -1]}
            pisca={piscar(aL, 9)} maoD={aL > T.tanque ? [60, -215] : [120, -130]} maoE={aL > T.tanque ? [-60, -215] : [-120, -120]} s={[1, respira(aL, 6)]} />
        </Em>
      )}
      <PalcoFrente a={a} />
    </g>
  );
};

/* ================================================================== PLANO G (balanças) */
const BAL_ELE: Pt = [760, 905], BAL_ELA: Pt = [1160, 905];
const PlanoG: React.FC<{ a: number }> = ({ a }) => {
  const pouso = 37.98;
  const aL = congela(a, [pouso + 0.1], 3);
  const p = c01((aL - (pouso - 0.26)) / 0.26);
  const drop = -760 * (1 - p) * (1 - p);
  const afE = 0.13 * mola(aL, pouso, 14, 6);
  const afA = Math.min(1, 0.97 * mola(aL, pouso, 9, 4.2));
  const sqP = amassa(aL, [pouso], 0.2, 0.35);
  const prato = (tam: number, seed: number) => (
    aL > pouso - 0.3 && (
      <g transform={`translate(0 ${drop / tam}) scale(${(0.62 / tam) * sqP[0]} ${(0.62 / tam) * sqP[1]})`}>
        <PratoCheio a={aL} vapor={1} seed={seed} />
      </g>
    )
  );
  const susto = aL > pouso && aL < 38.6;
  const cruza = aL > 38.55;
  const apontaG = ir(aL, T.porcao - 0.2, T.porcao, 0, 1);
  return (
    <g>
      <Palco a={a} holofote={[960, 905]} />
      <Em x={470} y={905} s={HS}>
        <Ele a={aL} expr={aL > 38.3 ? "semgraca" : "maroto"} olhar={aL > 38.3 ? [1, 0.4] : [0.8, 0.7]} pisca={piscar(aL, 25)} s={[1, respira(aL, 2)]} vira={0.25}
          maoD={aL > 38.3 ? [96, -170] : undefined} dedoD={aL > 38.3} />
      </Em>
      <Em x={BAL_ELE[0]} y={BAL_ELE[1]}><BalancaPrato tam={1.25} afunda={afE} a={aL}>{prato(1.25, 2)}</BalancaPrato></Em>
      <Em x={BAL_ELA[0]} y={BAL_ELA[1]}><BalancaPrato tam={0.85} afunda={afA} a={aL} cor="#ffb3a7">{prato(0.85, 2)}</BalancaPrato></Em>
      <Estrela a={a} t={pouso + 0.1} x={BAL_ELA[0]} y={BAL_ELA[1] - 140} r={120} quadros={3} />
      {aL > pouso + 0.1 && aL < 38.8 && <Risquinhos x={BAL_ELA[0] + 4} y={BAL_ELA[1] - 150} r={110} ang={-90} n={5} />}
      <Em x={1450} y={905} s={HS}>
        <Ela a={aL} expr={susto ? "surpresa" : cruza ? "fulminante" : "neutro"} olhar={susto ? [-1, 0.8] : cruza ? [0, 0] : [-0.8, 0.5]} pisca={susto ? 0 : piscar(aL, 28)}
          bracosCruzados={cruza} s={[1, respira(aL, 4)]} vira={-0.2} rabo={balanco(aL, [pouso + 0.1, 38.55], 16, 1.6, 2.4)} olhoTreme={cruza ? 0.6 : 0} />
      </Em>
      <Em x={1740} y={1005} s={0.85}>
        <GlobiT a={aL} ext={0} vira={-0.45} expr={apontaG > 0.5 ? "ri" : susto ? "surpresa" : "feliz"} olhar={apontaG > 0.5 ? [-0.6, -1] : [-1, -0.2]} pisca={piscar(aL, 9)}
          maoE={[lerp(-125, -150, apontaG), lerp(-120, -300, apontaG)]} dedoE={apontaG > 0.5} maoD={[118, -120]} s={[1, respira(aL, 6)]} />
      </Em>
      <PalcoFrente a={a} />
    </g>
  );
};

/** título "PRATO IGUAL ≠ PORÇÃO IGUAL" (≠ desenhado, a fonte não tem o glifo) */
const Titulo: React.FC<{ a: number }> = ({ a }) => {
  const tam = 100, cx = 1010, y = 200, gap = 160;
  const w = (s: string) => largTexto(s, "lon") * tam * 1.02 + tam * 0.12;
  const wL = w("PRATO IGUAL"), wR = w("PORÇÃO IGUAL");
  const tot = wL + gap + wR, x0 = cx - tot / 2;
  const sd = mola(a, T.nao, 12, 5);
  return (
    <g>
      <TituloImpacto a={a} t={T.igual} texto="PRATO IGUAL" x={x0 + wL / 2} y={y} tam={tam} rot={-2} />
      {a > T.nao && (
        <Em x={x0 + wL + gap / 2} y={y - tam * 0.32} s={0.48 * sd}>
          <SinalDiferente rot={360 * (1 - saida(c01((a - T.nao) / 0.35)))} incl={-6} />
        </Em>
      )}
      <TituloImpacto a={a} t={T.porcao} texto="PORÇÃO IGUAL" destaque="PORÇÃO" cor={C.amarelo} x={x0 + wL + gap + wR / 2} y={y} tam={tam} rot={-2} />
    </g>
  );
};

/* ================================================================== CENA */
export const Cena4: React.FC<{ a: number }> = ({ a: a0 }) => {
  const a = Math.min(Math.max(a0, CENAS.c4[0] - 0.4), CENAS.c4[1] + 0.4);
  const cam = camKeys(a, CAM);
  const tr = tremor(a, [PUF, T.tanque, 37.98 + 0.1], 14, 0.4);
  const plano = a < PUF + 0.05 ? "D" : a < BLEC + 0.02 ? "EF" : "G";
  // blecaute de palco entre F e G
  const esc = ir(a, BLEC - 0.13, BLEC, 0, 0.94) * (1 - ir(a, BLEC + 0.1, BLEC + 0.2, 0, 1));
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        {plano === "D" && <PlanoD a={a} />}
        {plano === "EF" && <PlanoEF a={a} />}
        {plano === "G" && <PlanoG a={a} />}
      </Camera>
      {esc > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#14040b" opacity={esc} />}
      {esc > 0.3 && a > BLEC && <ellipse cx={960} cy={540} rx={260 * (a - BLEC) * 8} ry={60 * (a - BLEC) * 8} fill="#fff6d8" opacity={0.25} />}
      <Carimbo a={a} t={T.tam} texto="2 · TAMANHO" x={1450} y={175} rot={-7} tam={1.1} cor={C.verm} seed={7} sai={T.corpo - 0.05} />
      {plano === "G" && <Titulo a={a} />}
    </g>
  );
};
