// EP. 02 · CENA 2 — A VIRADA + O MAPA (6–15,8 s) · PALCO DO GLÓBI.
// Plano A (5,8–8,6)  Glóbi de CARTOLA entra deslizando de joelhos-quase, freia; a FORNALHINHA "METABOLISMO DELA" ralando
//                    com fogo vivo; a placa "PREGUIÇOSO?" desce da vara do palco e balança; Glóbi abana o dedo "não";
//                    varinha → CARIMBO "FALSO" (hit-stop + tremor), placa racha e despenca; a fornalha ri e solta faíscas;
//                    a câmera mergulha na portinhola da fornalha…
// Plano B (8,6–12,1) …VARREDURA de raio-X: corte casado — a mesma fornalha agora é miniatura DENTRO da barriga DELA no
//                    raio-X, e a câmera abre (zoom log 8×→1×) revelando ELE e ELA em silhueta de raio-X com esqueleto.
//                    "≠" cai girando entre os dois em "mesmo" e BATE em "corpo." (estrela, tremor, os dois se afastam);
//                    título "NÃO É O MESMO CORPO". Gag: o raio-X mostra um COELHO escondido na cartola do Glóbi.
// Plano C (12,0–15,8) varredura volta ao palco normal: Glóbi tira a cartola, bate a varinha e as 3 CARTAS saltam dela
//                    em arco e pousam em leque (12,6 / 12,9 / 13,2); em "terceira" a corrente + CADEADO prendem a carta 3
//                    (cai com peso, afunda, treme), câmera fecha nela; Glóbi faz "shhh"; "quase ninguém conta" à mão;
//                    15,15–15,56 as cartas encolhem e voam até o HUD (x≈88/176/266, y≈70) e somem quando ele aparece.
import React from "react";
import {
  Cam, Camera, Em, Pt, amassa, arco, balanco, c01, camEntre, congela, entrada, ir, lerp, mola, piscar, respira,
  saida, suave, tagarela, tremor, useUid,
} from "../../base";
import { Brilhinho, Estrela, Faiscas, RotuloMao, TituloImpacto, Vapor, Carimbo } from "../../fx";
import { PALCO, Palco, PalcoFrente } from "../../cenarios/palco";
import { Ele } from "../../personagens/ele";
import { Ela } from "../../personagens/ela";
import { CartaNum, Fornalhinha, PlacaPergunta, SinalDiferente } from "../../props2";
import { CENAS, FALAS, palavra } from "../roteiro";
import { Esqueleto, FiltroRaiox, GlobiMago, naTela, zLog } from "./c2_pecas";

const T = {
  nao: palavra("Não", 1), // 6.00
  preg: palavra("preguiçoso.", 1), // 7.56
  e: palavra("É", 5), // 8.70
  voces: palavra("vocês", 1), // 9.09
  mesmo: palavra("mesmo", 1), // 10.89
  corpo: palavra("corpo.", 1), // 11.28
  tres: palavra("três", 1), // 12.48
  terc: palavra("terceira", 1), // 13.77
  quase: palavra("quase", 1), // 14.26
};
const F2 = FALAS[2], F3 = FALAS[3], F4 = FALAS[4];
const W1: [number, number] = [T.e - 0.08, T.e + 0.14]; // varredura A → B
const W2: [number, number] = [12.0, 12.2]; // varredura B → C
const POUSO = [T.tres + 0.12, T.tres + 0.42, T.tres + 0.72]; // 12.6 / 12.9 / 13.2
const HUD: Pt[] = [[88, 70], [176, 70], [266, 70]];
const VOO = [15.16, 15.19, 15.22], VOO_D = 0.3;

/* ================================================================== PLANO A */
const FORN: Pt = [760, 905], FS = 1.25;
const camA = (a: number): Cam =>
  a < 7.9 ? camEntre(a, 5.8, 7.5, { z: 1.3, x: 1000, y: 650 }, { z: 1.38, x: 985, y: 640 })
    : camEntre(a, 7.95, W1[0], { z: 1.38, x: 985, y: 640 }, { z: 1.9, x: FORN[0], y: FORN[1] - 150 * FS }, (x) => x * x * (1.6 - 0.6 * x));

const PlanoA: React.FC<{ a: number }> = ({ a }) => {
  const aL = congela(a, [T.preg], 4);
  const cam = camA(a);
  const tr = tremor(a, [T.preg], 20, 0.45);
  // Glóbi desliza da direita e freia
  const pS = c01((a - 5.82) / 0.42);
  const gx = 1250 + 900 * (1 - saida(pS));
  const desl = 1 - pS;
  const inclG = 16 * desl + balanco(aL, [6.24], -9, 2.2, 4) + (aL > T.preg ? balanco(aL, [T.preg + 0.1], 5, 2.6, 4) : 0);
  const pula = aL > 6.24 ? 30 * Math.exp(-6 * (aL - 6.24)) * Math.abs(Math.sin((aL - 6.24) * 9)) : 0;
  const incCh = -8 + balanco(aL, [6.24], 16, 2.2, 3.2) - 10 * desl;
  // braços: dedo "não-não" (esq.), varinha (dir.)
  const wag = aL > 6.3 && aL < 7.05 ? 1 : 0;
  const levE = ir(aL, 6.22, 6.38, 0, 1) * (1 - ir(aL, 6.95, 7.15, 0, 1));
  const maoE: Pt = [lerp(-128, -118 + 14 * Math.sin(aL * 22) * wag, levE), lerp(-110, -262, levE)];
  const prepV = ir(aL, 7.2, 7.44, 0, 1), dispV = ir(aL, T.preg - 0.08, T.preg + 0.02, 0, 1, saida);
  const volta = ir(aL, 7.95, 8.3, 0, 1);
  const maoD: Pt = [lerp(lerp(lerp(126, 150, prepV), -40, dispV), 120, volta), lerp(lerp(lerp(-118, -300, prepV), -250, dispV), -150, volta)];
  const angVar = lerp(lerp(lerp(-20, -70, prepV), -168, dispV), -40, volta);
  const olharG: Pt = aL > 6.7 && aL < 7.0 ? [-0.9, -0.6] : aL > 7.3 && aL < 7.75 ? [-1, -0.4] : [0, 0];
  const exprG = aL > T.preg + 0.05 && aL < 8.45 ? "ri" : aL > 6.3 && aL < 7.1 ? "maroto" : "feliz";
  // placa desce da vara, balança; FALSO; racha; despenca
  const yP = aL < 6.35 ? -400 : 470 - 870 * (1 - mola(aL, 6.35, 11, 5.5));
  const racha = ir(aL, T.preg + 0.04, T.preg + 0.3, 0, 1);
  const cai = ir(aL, T.preg + 0.4, T.preg + 1.0, 0, 1, (x) => x);
  // fornalha
  const sqF = amassa(aL, [T.preg + 0.05], 0.14, 0.4);
  const exprF = aL < 6.75 ? "determinado" : aL < T.preg ? "bravo" : "ri";
  const olharF: Pt = aL > 6.6 && aL < T.preg + 0.1 ? [0.1, -1] : [0.35, -0.1];
  const pisF = piscar(aL, 21);
  return (
    <Camera cam={cam} tremor={tr}>
      <Palco a={a} holofote={[FORN[0], FORN[1]]} />
      {/* fornalha */}
      <Em x={FORN[0]} y={FORN[1]} s={FS}>
        <g transform={`scale(${sqF[0]} ${sqF[1]})`}>
          <Fornalhinha a={aL} fogo={1} esforco={aL < T.preg ? 0.75 : 0.35} rotulo="METABOLISMO DELA" expr={exprF} olhar={olharF} pisca={exprF === "ri" ? 0 : pisF} boca={exprF === "ri" ? 0.4 + 0.3 * Math.abs(Math.sin(aL * 14)) : 0} />
        </g>
      </Em>
      <Vapor a={a} x={FORN[0] + 30} y={FORN[1] - 330 * FS} n={7} alt={260} larg={70} tam={0.9} t={5.6} cor="#efe4ee" />
      <Faiscas a={a} t={T.preg + 0.08} x={FORN[0]} y={FORN[1] - 80 * FS} n={18} tam={1.1} ang={-90} abre={120} />
      <Faiscas a={a} t={T.preg + 0.3} x={FORN[0] + 40} y={FORN[1] - 330 * FS} n={12} tam={0.9} ang={-80} abre={70} seed={8} />
      {/* placa */}
      {yP > -380 && (
        <Em x={FORN[0]} y={yP}>
          <PlacaPergunta texto="PREGUIÇOSO?" a={aL} racha={racha} cai={cai} corda={760} balanca={1 + 2 * Math.exp(-3 * Math.max(0, aL - 6.5))} />
        </Em>
      )}
      <Carimbo a={a} t={T.preg} texto="FALSO" x={FORN[0] + 10} y={455} rot={-11} tam={1.35} sai={8.5} />
      <Estrela a={a} t={T.preg} x={FORN[0] - 120} y={430} r={120} quadros={3} />
      {/* poeira do deslize */}
      {a > 5.82 && a < 6.9 && Array.from({ length: 9 }, (_, i) => {
        const tn = 5.84 + i * 0.045, s = a - tn;
        if (s < 0 || s > 0.55) return null;
        const xg = 1250 + 900 * (1 - saida(c01((tn - 5.82) / 0.42)));
        const r = 18 + 40 * saida(s / 0.55);
        return <circle key={i} cx={xg + 60 + i * 6} cy={FORN[1] - 10 - 30 * s} r={r} fill="#e9c39a" opacity={0.75 * (1 - s / 0.55)} />;
      })}
      {/* Glóbi */}
      <Em x={gx} y={905} s={1.0}>
        <GlobiMago a={aL} vira={-0.3} incl={inclG} agacha={0.35 * desl} passo={0.6 * desl} lenco={10 * Math.sin(aL * 5) - 30 * desl}
          expr={exprG} olhar={olharG} pisca={piscar(aL, 3)} boca={tagarela(a, F2.de, F2.ate)} s={[1, respira(aL, 1)]}
          maoE={maoE} dedoE={wag > 0} maoD={maoD} varinha angVar={angVar} brilhoVar={c01(1 - Math.abs(aL - T.preg) * 8)}
          pulaCh={pula} incCh={incCh} />
      </Em>
      <Brilhinho a={a} t={T.preg - 0.04} x={gx - 40 - 150 * 0.95} y={905 - 250 - 50} tam={0.8} />
      <PalcoFrente a={a} />
    </Camera>
  );
};

/* ================================================================== PLANO B (raio-X) */
const ELE_P = PALCO.esquerda, ELA_P = PALCO.direita;
const FM_ELA = 0.27, FM_ELE = 0.34;
const centroFM: Pt = [ELA_P.x, ELA_P.y - (92 + 150 * FM_ELA) * ELA_P.s];
const camB = (a: number): Cam => {
  if (a < 10.2) {
    const k = c01((a - W1[1] + 0.06) / 1.35), e = 1 - Math.pow(1 - suave(k), 1.6);
    return { z: zLog(e, 1.9 * FS / (FM_ELA * ELA_P.s), 1.12), x: lerp(centroFM[0], 960, e), y: lerp(centroFM[1], 600, e) };
  }
  return camEntre(a, 10.2, 12.2, { z: 1.12, x: 960, y: 600 }, { z: 1.19, x: 960, y: 592 });
};

const PlanoB: React.FC<{ a: number; rx: string }> = ({ a, rx }) => {
  const cam = camB(a);
  const tr = tremor(a, [T.corpo], 22, 0.5);
  const aL = congela(a, [T.corpo], 4);
  const olhamSe = ir(aL, T.voces, T.voces + 0.25, 0, 1) * (1 - ir(aL, 10.6, 10.85, 0, 1));
  const susto = ir(aL, T.corpo, T.corpo + 0.12, 0, 1) * (1 - ir(aL, 11.8, 12.1, 0, 1) * 0.6);
  const afasta = 7 * susto + balanco(aL, [T.corpo], 4, 2.4, 4);
  // ≠ cai girando e bate
  const pd = c01((aL - T.mesmo) / (T.corpo - T.mesmo));
  const yD = aL < T.corpo ? lerp(-260, 640, entrada(pd)) : 640;
  const rotD = aL < T.corpo ? 1080 * (1 - saida(pd)) : balanco(aL, [T.corpo], 30, 1.8, 3);
  const sqD = amassa(aL, [T.corpo], 0.3, 0.45);
  const fogo = (x: number, y: number, s: number, seed: number, rot: string) => (
    <Em x={x} y={y} s={s}>
      <circle cx={0} cy={-90} r={120} fill="#ff9a3c" opacity={0.55 + 0.1 * Math.sin(a * 9 + seed)} filter="url(#glow)" />
      <Fornalhinha a={a + seed} fogo={1} esforco={0.5} rotulo={rot} expr="determinado" pisca={piscar(a, 30 + seed)} bracos={false} sombra={false} />
    </Em>
  );
  const exprEle = susto > 0.5 ? "surpresa" : olhamSe > 0.5 ? "feliz" : "neutro";
  const exprEla = susto > 0.5 ? "surpresa" : olhamSe > 0.5 ? "fulminante" : "neutro";
  const coelho = ir(a, 9.4, 9.8, 0, 1);
  const gNota = a > 9.9;
  return (
    <Camera cam={cam} tremor={tr}>
      <Palco a={a} modo="raiox" holofote={[960, 905]} />
      {/* ELE */}
      <Em x={ELE_P.x} y={ELE_P.y} s={ELE_P.s} rot={-afasta}>
        <g filter={`url(#${rx})`}>
          <Ele a={aL} expr={exprEle} olhar={[olhamSe * 0.9, 0]} pisca={piscar(aL, 5)} s={[1, respira(aL, 2)]} sombra={false} />
        </g>
        <Esqueleto tipo="ele" />
        {fogo(0, -92, FM_ELE, 2, "METABOLISMO DELE")}
      </Em>
      {/* ELA */}
      <Em x={ELA_P.x} y={ELA_P.y} s={ELA_P.s} rot={afasta}>
        <g filter={`url(#${rx})`}>
          <Ela a={aL} expr={exprEla} olhar={[-olhamSe * 0.9, 0]} pisca={piscar(aL, 8)} s={[1, respira(aL, 4)]} rabo={balanco(aL, [T.corpo], 14, 1.6, 2.5)} sombra={false} />
        </g>
        <Esqueleto tipo="ela" />
        {fogo(0, -92, FM_ELA, 5, "METABOLISMO DELA")}
      </Em>
      {/* molduras de leitura do scanner em volta de cada corpo (antecipam o "tamanho") */}
      {([[ELE_P.x, ELE_P.y, 118, 470, 9.75, "#5ae8ff"], [ELA_P.x, ELA_P.y, 96, 420, 9.95, "#5ae8ff"]] as [number, number, number, number, number, string][]).map(([x, y, w, h, t, cor], i) => {
        const k = saida(c01((a - t) / 0.3)), fora = 1 - c01((a - 10.75) / 0.2);
        if (k <= 0 || fora <= 0) return null;
        const W = w * ELE_P.s * (1.4 - 0.4 * k), H = h * ELE_P.s, cx = x + (i ? -10 : 0), cy = y - H / 2 + 6;
        const c = 34;
        return (
          <g key={i} opacity={fora * (0.65 + 0.35 * Math.abs(Math.sin(a * 9)))} stroke={cor} strokeWidth={6} fill="none" strokeLinecap="round">
            {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], j) => (
              <path key={j} d={`M${cx + sx * W} ${cy + sy * H / 2 - sy * c} L${cx + sx * W} ${cy + sy * H / 2} L${cx + sx * W - sx * c} ${cy + sy * H / 2}`} />
            ))}
            <path d={`M${cx - W} ${cy - H / 2 + H * ((a * 0.9 + i * 0.4) % 1)} L${cx + W} ${cy - H / 2 + H * ((a * 0.9 + i * 0.4) % 1)}`} strokeWidth={3} opacity={0.7} />
          </g>
        );
      })}
      {/* ≠ */}
      {aL > T.mesmo && (
        <Em x={960} y={yD} s={0.85}>
          <g transform={`translate(0 120) scale(${sqD[0]} ${sqD[1]}) translate(0 -120)`}>
            <SinalDiferente rot={rotD} incl={aL < T.corpo ? -10 + 10 * pd : 0} />
          </g>
        </Em>
      )}
      <Estrela a={a} t={T.corpo} x={960} y={720} r={170} />
      {/* Glóbi no raio-X (com o coelho escondido na cartola) */}
      <Em x={1690} y={985} s={0.92}>
        <g filter={`url(#${rx})`}>
          <GlobiMago a={a} vira={-0.35} expr={gNota ? "surpresa" : "feliz"} olhar={gNota ? [0.2, -1] : [-0.8, -0.2]} pisca={piscar(a, 11)}
            boca={gNota ? 0 : tagarela(a, F3.de, F3.ate)} s={[1, respira(a, 3)]} coelho={coelho} incCh={-8 + 4 * Math.sin(a * 6) * coelho}
            maoE={gNota ? [-110, -230] : [-120, -110]} maoD={[118, -120]} />
        </g>
      </Em>
      <PalcoFrente a={a} modo="raiox" />
    </Camera>
  );
};

/* ================================================================== PLANO C (cartas) */
const G_C: Pt = [740, 905], GS = 1.15;
const ALVO: [number, number, number][] = [[1020, 470, -12], [1260, 440, 0], [1495, 472, 12]];
const CS = 0.85;
const tImpCad = T.terc + 0.36;
const camC = (a: number): Cam => {
  if (a < 13.62) return camEntre(a, 12.0, 13.6, { z: 1.0, x: 1000, y: 548 }, { z: 1.06, x: 1040, y: 532 });
  if (a < 15.0) {
    const c = camEntre(a, 13.62, 14.02, { z: 1.06, x: 1040, y: 532 }, { z: 1.27, x: 1240, y: 505 }, saida);
    return { ...c, z: (c.z ?? 1) + 0.02 * c01((a - 14.02) / 1) };
  }
  return camEntre(a, 15.0, 15.45, { z: 1.29, x: 1240, y: 505 }, { z: 1.02, x: 1010, y: 540 });
};
const hatMao: Pt = [-172, -158];
const bocaCartola: Pt = [G_C[0] + (hatMao[0] + 4) * GS, G_C[1] + (hatMao[1] - 14) * GS];

/** posição/escala/rotação da carta i no MUNDO (antes de voar pro HUD) */
const cartaMundo = (a: number, i: number) => {
  const tP = POUSO[i], tL = tP - 0.34;
  const [tx, ty, tr] = ALVO[i];
  if (a < tP) {
    const p = c01((a - tL) / (tP - tL));
    const [x, y] = arco(a, tL, tP, bocaCartola, [tx, ty], 240 - i * 30);
    return { x, y, s: lerp(0.18, CS, saida(p)), r: lerp(-260 - i * 40, tr, saida(p)), vis: a >= tL };
  }
  let y = ty + 5 * Math.sin(a * 2.1 + i * 1.7), x = tx, r = tr + 1.5 * Math.sin(a * 1.6 + i);
  if (i === 2 && a > tImpCad) {
    y += 26 * mola(a, tImpCad, 13, 6);
    r += 7 * mola(a, tImpCad, 9, 4);
    const tre = a < tImpCad + 0.7 ? Math.exp(-3 * (a - tImpCad)) : 0.25 * Math.max(0, Math.sin(a * 3.1)) ** 8;
    x += 6 * tre * Math.sin(a * 75);
  }
  if (i === 1 && a > tImpCad) r -= 4 * c01((a - tImpCad) / 0.3);
  return { x, y, s: CS, r, vis: true };
};

const PlanoC: React.FC<{ a: number }> = ({ a }) => {
  const cam = camC(a);
  const tr = tremor(a, [tImpCad], 12, 0.35);
  // a cartola já está na mão (tirada durante a varredura); ela dá um giro de exibição antes da 1ª carta
  const ch = 1;
  const recuo = POUSO.reduce((s, tP) => s + (a > tP - 0.34 ? 14 * Math.exp(-9 * (a - tP + 0.34)) * Math.sin((a - tP + 0.34) * 20) : 0), 0);
  const sobeCh = Math.sin(Math.PI * ir(a, 12.0, 12.24, 0, 1, (x) => x));
  const maoE: Pt = [hatMao[0] - 10 * sobeCh, hatMao[1] - 60 * sobeCh + recuo];
  // varinha bate na cartola a cada carta
  const bate = POUSO.reduce((s, tP) => s + Math.max(0, 1 - Math.abs(a - (tP - 0.38)) / 0.08), 0);
  const shh = ir(a, T.quase - 0.12, T.quase + 0.12, 0, 1) * (1 - ir(a, 15.05, 15.2, 0, 1));
  const varOn = a < 13.9;
  const maoD: Pt = shh > 0.01 ? [lerp(lerp(-30, 120, ir(a, 13.4, 13.7, 0, 1)), 10, shh), lerp(lerp(-250, -130, ir(a, 13.4, 13.7, 0, 1)), -126, shh)] : a < 13.4 ? [-30, -250 + 18 * bate] : [lerp(-30, 120, ir(a, 13.4, 13.7, 0, 1)), lerp(-250, -130, ir(a, 13.4, 13.7, 0, 1))];
  const voa = a > 15.1;
  const exprG = shh > 0.3 ? "maroto" : voa ? "surpresa" : a > T.terc - 0.05 ? "maroto" : "feliz";
  const olharG: Pt = voa ? [-1, -1] : a > 12.4 && a < 13.4 ? [0.8, -0.8] : a > T.terc - 0.1 && shh < 0.3 ? [1, -0.4] : [0, 0];
  // cartas (desenhadas em coordenadas de TELA pra poder voar até o HUD)
  const cartas = [0, 1, 2].map((i) => {
    const m = cartaMundo(a, i);
    if (!m.vis) return null;
    const z = cam.z ?? 1;
    let [sx, sy] = naTela(cam, [m.x, m.y]);
    sx += tr[0]; sy += tr[1];
    let s = m.s * z, r = m.r, op = 1;
    const tv = VOO[i], tf = tv + VOO_D;
    if (a > tv) {
      const p = c01((a - tv) / VOO_D);
      const [x, y] = arco(a, tv, tf, [sx, sy], HUD[i], 90, (u) => suave(u));
      sx = x; sy = y; s = lerp(s, 0.14, saida(p)); r = lerp(r, 0, p);
      op = 1 - c01((a - 15.53) / 0.05);
    }
    if (op <= 0) return null;
    const sq = amassa(a, [POUSO[i]], 0.16, 0.3);
    const cad = i === 2 ? ir(a, T.terc, T.terc + 0.5, 0, 1, (x) => x) : 0;
    return (
      <g key={i} transform={`translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={op}>
        <g transform={`translate(0 180) scale(${sq[0]} ${sq[1]}) translate(0 -180)`}>
          <CartaNum num={i + 1} a={a} cadeado={cad} />
        </g>
      </g>
    );
  });
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <Palco a={a} holofote={[G_C[0] + 40, G_C[1]]} />
        <Em x={G_C[0]} y={G_C[1]} s={GS}>
          <GlobiMago a={a} vira={0.3} expr={exprG} olhar={olharG} pisca={piscar(a, 13)} boca={shh > 0.1 ? 0 : tagarela(a, F4.de, F4.ate)}
            s={[1, respira(a, 6)]} chapeu={ch} maoE={maoE} maoD={maoD} varinha={varOn} angVar={160 - 14 * bate} fechaE={0.9}
            incl={-4 * Math.sin(a * 1.3) + (voa ? -6 : 0)} lenco={8 * Math.sin(a * 4)} shh={shh} />
        </Em>
        {POUSO.map((tP, i) => <Brilhinho key={i} a={a} t={tP} x={ALVO[i][0]} y={ALVO[i][1] - 120} tam={0.9} seed={i + 3} />)}
        {POUSO.map((tP, i) => <Brilhinho key={"b" + i} a={a} t={tP - 0.36} x={bocaCartola[0]} y={bocaCartola[1] - 20} tam={0.6} n={4} raio={60} seed={i + 9} />)}
        <Estrela a={a} t={tImpCad} x={ALVO[2][0]} y={ALVO[2][1] + 30} r={120} quadros={2} />
        <RotuloMao a={a} t={T.quase + 0.2} texto="quase ninguém conta" x={1250} y={238} alvo={[1450, 300]} tam={58} sai={15.05} rot={-3} />
        <PalcoFrente a={a} />
      </Camera>
      {cartas}
    </g>
  );
};

/* ================================================================== varredura */
const Varredura: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 70} y={0} width={140} height={1080} fill="#5ae8ff" opacity={0.18} />
    <rect x={x - 22} y={0} width={44} height={1080} fill="#5ae8ff" opacity={0.6} filter="url(#glowP)" />
    <rect x={x - 5} y={0} width={10} height={1080} fill="#eaffff" />
  </g>
);

/* ================================================================== CENA */
export const Cena2: React.FC<{ a: number }> = ({ a: a0 }) => {
  const a = Math.min(Math.max(a0, CENAS.c2[0] - 0.4), CENAS.c2[1] + 0.4);
  const rx = useUid("rx2"), cA = useUid("ca2"), cB = useUid("cb2");
  const defs = (
    <defs>
      <FiltroRaiox id={rx} />
    </defs>
  );
  if (a < W1[0]) return <g>{defs}<PlanoA a={a} /></g>;
  if (a < W1[1]) {
    const x = 1920 * suave(c01((a - W1[0]) / (W1[1] - W1[0])));
    return (
      <g>
        {defs}
        <clipPath id={cA}><rect x={x} y={0} width={1920 - x + 2} height={1080} /></clipPath>
        <clipPath id={cB}><rect x={0} y={0} width={x} height={1080} /></clipPath>
        <g clipPath={`url(#${cA})`}><PlanoA a={W1[0]} /></g>
        <g clipPath={`url(#${cB})`}><PlanoB a={W1[1] - 0.06} rx={rx} /></g>
        <Varredura x={x} />
      </g>
    );
  }
  if (a < W2[0]) {
    return (
      <g>
        {defs}
        <PlanoB a={a} rx={rx} />
        <TituloImpacto a={a} t={T.corpo} texto="NÃO É O MESMO CORPO" destaque="MESMO" cor="#ff4d5e" x={960} y={200} tam={100} rot={-2} sai={11.95} />
      </g>
    );
  }
  if (a < W2[1]) {
    const x = 1920 * (1 - suave(c01((a - W2[0]) / (W2[1] - W2[0]))));
    return (
      <g>
        {defs}
        <clipPath id={cA}><rect x={x} y={0} width={1920 - x + 2} height={1080} /></clipPath>
        <clipPath id={cB}><rect x={0} y={0} width={x} height={1080} /></clipPath>
        <g clipPath={`url(#${cB})`}><PlanoB a={a} rx={rx} /></g>
        <g clipPath={`url(#${cA})`}><PlanoC a={a} /></g>
        <Varredura x={x} />
      </g>
    );
  }
  return <g>{defs}<PlanoC a={a} /></g>;
};
