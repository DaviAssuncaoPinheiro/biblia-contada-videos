// CENA 2 — A PERGUNTA (6–13 s).
//  6,0 → "então": Bucho exibido na plataforma com o FRASCO borbulhando; em "ácido" mergulha a COLHER, mexe; em "corrói" puxa
//        e a colher sai derretendo (pinga, chia). Glóbi de boia na frente fala pra câmera e aponta (Bucho → colher).
//  "Então…": o orgulho para no meio, o sorriso cai, os olhos vão pra parede → a câmera segue o olhar (pan pela caverna) até a
//        parede de carne, onde uma Gota olha a parede lambendo os beiços (e outras espiam).
//  "derrete": chicote de volta: Bucho em pânico, suando, segura o frasco longe do corpo.
//  "VOCÊ?": zoom brusco no Glóbi apontando pra câmera (escorço) + "POR QUE NÃO TE DERRETE?" (TE em vermelho).
import React from "react";
import { C, Cam, Em, Pt, Suor, acao, amassa, arco, balanco, c01, camEntre, ir, lerp, mola, piscar, respira, suave, tagarela, tremor } from "../../base";
import { EST, Estomago, ondaEm } from "../../cenarios/estomago";
import { Colher, Frasco } from "../../props";
import { Flash, LinhasVelocidade, TituloImpacto } from "../../fx";
import { Gota } from "../../personagens/gota";
import { Bucho } from "../../personagens/bucho";
import { palavra } from "../roteiro";
import { DedoCamera, GlobiBoia, LinguaGota, LinhaDagua, Submerso, VaporMetal } from "./c1_comum";

const T_ACIDO = palavra("ácido");
const T_CORROI = palavra("corrói");
const T_METAL = palavra("metal");
const T_ENTAO = palavra("então");
const T_DERR = palavra("derrete");
const T_VOCE = palavra("você");
const FALA1: [number, number] = [6.2, 9.6], FALA2: [number, number] = [10.0, 12.7];

const BX = 1400, BY = EST.plataforma.y, GX = 1075, GS = 0.9;
const PAN0 = T_ENTAO + 0.36, PAN1 = T_ENTAO + 1.05; // pan até a parede
const W0 = T_DERR + 0.14, W1 = W0 + 0.24; // chicote de volta
const CAM_BASE0: Cam = { z: 1.35, x: 1290, y: 600 }, CAM_BASE1: Cam = { z: 1.47, x: 1276, y: 592 };
const CAM_FRASCO: Cam = { z: 2.0, x: 1430, y: 470 };
const CAM_PAREDE: Cam = { z: 1.62, x: 470, y: 650 }, CAM_PAREDE2: Cam = { z: 1.74, x: 455, y: 655 };
const CAM_VOLTA: Cam = { z: 1.5, x: 1240, y: 612 };
const CAM_ZOOM: Cam = { z: 2.35, x: 1110, y: 690 };

const lerpCam = (c0: Cam, c1: Cam, k: number): Cam => ({ z: lerp(c0.z ?? 1, c1.z ?? 1, k), x: lerp(c0.x ?? 960, c1.x ?? 960, k), y: lerp(c0.y ?? 540, c1.y ?? 540, k), rot: lerp(c0.rot ?? 0, c1.rot ?? 0, k) });
const camera = (a: number): Cam => {
  // plano aberto (Glóbi + Bucho) → close no frasco/colher ("ácido… corrói") → abre de novo antes do "Então"
  const aberto = (t: number) => camEntre(t, 5.8, PAN0, CAM_BASE0, CAM_BASE1, (k) => k);
  const base = (t: number) => {
    const ent = suave(c01((t - (T_ACIDO - 0.42)) / 0.3)), sai = suave(c01((t - (FALA1[1] - 0.15)) / 0.4));
    const close = camEntre(t, T_ACIDO - 0.4, FALA1[1], CAM_FRASCO, { ...CAM_FRASCO, z: (CAM_FRASCO.z ?? 1) + 0.15 }, (k) => k);
    return lerpCam(aberto(t), close, ent * (1 - sai));
  };
  if (a < PAN0) return base(a);
  if (a < PAN1) return lerpCam(base(PAN0), CAM_PAREDE, suave(c01((a - PAN0) / (PAN1 - PAN0))) * 1.0 + 0.03 * Math.sin(Math.PI * c01((a - PAN0) / (PAN1 - PAN0))));
  if (a < W0) return camEntre(a, PAN1, W0, CAM_PAREDE, CAM_PAREDE2, (k) => k);
  if (a < T_VOCE - 0.08) return lerpCam(CAM_PAREDE2, CAM_VOLTA, suave(c01((a - W0) / (W1 - W0))));
  const k = acao(a, T_VOCE, 0, 1, { prep: 0.08, dur: 0.09, recuo: 0.08, sobra: 0.07, assenta: 0.3 });
  const c = lerpCam(CAM_VOLTA, CAM_ZOOM, k);
  return { ...c, z: (c.z ?? 1) + 0.12 * c01((a - T_VOCE - 0.3) / 0.8) };
};

export const Cena2: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.max(5.75, Math.min(aG, 13.3));
  const cam = camera(a);
  const surf = (x: number) => ondaEm(x, a, EST.lago, 0.35, []);
  const medo = a >= T_ENTAO + 0.3;
  const voltou = a >= W0;

  /* ------------------------------------------------ BUCHO */
  // frasco (mão direita) e colher (mão esquerda)
  const desce = suave(c01((a - (T_ACIDO - 0.42)) / 0.36)); // frasco desce do alto até a barriga
  const mergulha = acao(a, T_ACIDO, 0, 1, { prep: 0.14, dur: 0.08, recuo: 0.35, sobra: 0.2, assenta: 0.25 });
  const puxa = acao(a, T_CORROI, 0, 1, { prep: 0.12, dur: 0.1, recuo: 0.25, sobra: 0.12, assenta: 0.35 });
  const mexe = a > T_ACIDO + 0.1 && a < T_CORROI - 0.12 ? 1 : 0;
  // mão ESQUERDA = frasco (alto → baixo na frente, à direita); mão DIREITA = colher (do lado → em cima da boca do frasco)
  let maoE: Pt = [lerp(-175, 95, desce), lerp(-262, -70, desce)];
  let maoD: Pt = [lerp(150, 97, desce), lerp(-170, -314, desce)];
  maoD = [maoD[0] + mexe * 6 * Math.cos(a * 16), maoD[1] + 134 * mergulha * (1 - puxa) + mexe * 5 * Math.sin(a * 16)];
  if (a >= T_CORROI - 0.12) maoD = [lerp(maoD[0], 160, c01(puxa)), lerp(maoD[1], -250, puxa)];
  let angF = lerp(8, 0, desce) + mexe * 3 * Math.sin(a * 16);
  let exprB: "ri" | "maroto" | "feliz" | "neutro" | "medo" = a < T_ACIDO - 0.4 ? "ri" : a < T_CORROI ? "maroto" : "ri";
  let olharB: Pt = a < T_ACIDO - 0.4 ? [0.1, 0.2] : a < T_CORROI ? [0.1, 0.7] : [-0.7, -0.6];
  let inclB = a < T_ACIDO - 0.4 ? -5 + 2 * Math.sin(a * 5) : a < T_CORROI ? 3 : -4 + 2.5 * Math.sin(a * 9) * c01((a - T_CORROI - 0.2) / 0.2) * (1 - c01((a - T_ENTAO) / 0.1));
  if (a >= T_ENTAO) {
    exprB = a < T_ENTAO + 0.12 ? "ri" : a < T_ENTAO + 0.3 ? "neutro" : "medo";
    olharB = a < T_ENTAO + 0.2 ? [-0.7, -0.6] : [-1, 0.35];
    inclB = -4 + 4 * c01((a - T_ENTAO - 0.2) / 0.3);
  }
  let viraB = a >= T_ENTAO + 0.2 ? -0.3 : 0.25;
  const mostra = amassa(a, [T_METAL], 0.08, 0.35);
  let sB: [number, number] = [mostra[0], mostra[1] * respira(a, 4) * (a > T_CORROI + 0.2 && a < T_ENTAO ? 1 + 0.025 * Math.abs(Math.sin(a * 9)) : 1)];
  const derreteColher = ir(a, T_ACIDO + 0.2, T_CORROI, 0, 0.32) + ir(a, T_CORROI, T_CORROI + 0.6, 0, 0.5);
  let trB: Pt = [0, 0];
  if (voltou) {
    // pânico: segura o frasco longe do corpo, treme, sua
    maoE = [-200, -170]; maoD = [205, -215]; angF = 10 + 4 * Math.sin(a * 30);
    exprB = "medo"; olharB = [0.3, 1]; viraB = 0; inclB = 2;
    trB = [3 * Math.sin(a * 60), 2 * Math.cos(a * 47)];
    sB = amassa(a, [W1], 0.12, 0.3);
  }
  const bucho = (
    <Em x={BX + trB[0]} y={BY + trB[1]}>
      <Bucho a={a} expr={exprB} olhar={olharB} vira={viraB} incl={inclB} pisca={medo ? 0 : piscar(a, 12)} s={sB}
        maoE={maoE} fechaE={0.85} maoD={maoD} fechaD={0.8}
        objE={<g>
          <g transform={`translate(${maoD[0] - maoE[0]} ${maoD[1] - maoE[1] - 4}) scale(0.85)`}><Colher derrete={derreteColher} a={a} /></g>
          <g transform={`rotate(${angF}) translate(0 60) scale(0.66)`}><Frasco a={a} vapor={0.55 + 0.45 * mergulha * (1 - puxa)} seed={9} /></g>
        </g>} />
    </Em>
  );
  // vapor verde chiando na ponta da colher derretida (o mesmo vapor do metal da cena 1)
  const pontaColher: Pt = [BX + trB[0] + maoD[0], BY + trB[1] + maoD[1] - 4 + 0.85 * (184 - 90 * Math.min(1, derreteColher))];
  const chiado = a > T_CORROI - 0.05 && a < W0 ? <VaporMetal a={a} x={pontaColher[0]} y={pontaColher[1]} int={c01((a - T_CORROI) / 0.15)} tam={0.32} seed={17} t={T_CORROI - 0.1} /> : null;
  // gotas de suor do Bucho
  const suores = (
    <g>
      {a > T_ENTAO + 0.32 && a < PAN0 + 0.3 && <Suor x={BX - 96} y={BY - 250 + 40 * c01((a - T_ENTAO - 0.32) / 0.6)} s={1.2} rot={-15} />}
      {voltou && [0, 1, 2, 3, 4].map((i) => {
        const t0 = W1 - 0.1 + i * 0.22, l = i % 2 ? 1 : -1;
        if (a < t0 || a > t0 + 0.55) return null;
        const [x, y, ang] = arco(a, t0, t0 + 0.55, [BX - 18 + l * 70, BY - 250], [BX - 18 + l * (180 + i * 20), BY - 120], 70);
        return <Suor key={i} x={x} y={y} s={1.1} rot={ang + 90} />;
      })}
    </g>
  );

  /* ------------------------------------------------ GLÓBI */
  const t2 = a < T_CORROI - 0.95 ? 0 : a < T_CORROI ? 1 : a < FALA1[1] ? 2 : 3;
  const gest = mola(a, [6.0, T_CORROI - 0.95, T_CORROI, FALA1[1]][t2], 10, 6);
  const alvoG: [Pt, Pt][] = [
    [[-128, -110], [150, -262]],
    [[-165, -225], [165, -225]],
    [[-128, -120], [150, -285]],
    [[-120, -150], [120, -150]],
  ];
  const antG: [Pt, Pt] = t2 === 0 ? [[-128, -110], [128, -120]] : alvoG[t2 - 1];
  let gE: Pt = [lerp(antG[0][0], alvoG[t2][0][0], gest), lerp(antG[0][1], alvoG[t2][0][1], gest)];
  let gD: Pt = [lerp(antG[1][0], alvoG[t2][1][0], gest), lerp(antG[1][1], alvoG[t2][1][1], gest)];
  let exprG: "fala" | "surpresa" | "medo" = t2 === 2 ? "surpresa" : "fala";
  let olharG: Pt = t2 === 2 ? [1, -0.7] : t2 === 0 && a > 6.9 && a < 7.3 ? [1, -0.5] : [0.1, 0];
  let dedoD = t2 === 0 || t2 === 2;
  let sG = GS, viraG = 0.2, rotG = (surf(GX + 60) - surf(GX - 60)) * 0.3;
  const zoomK = a >= T_VOCE - 0.1 ? acao(a, T_VOCE, 0, 1, { prep: 0.1, dur: 0.1, recuo: 0.15, sobra: 0.12, assenta: 0.35 }) : 0;
  let dedoCam: React.ReactNode = null;
  const yG = surf(GX) + 3 * Math.sin(a * 2.2);
  if (a >= T_ENTAO) {
    exprG = "fala"; olharG = a < W1 ? [1, -0.6] : [0.05, 0]; dedoD = false;
    gE = [-128, -120]; gD = [128, -120];
  }
  if (a >= W1 - 0.05) {
    // vira pra câmera e aponta: mão vem pra frente em escorço
    exprG = "surpresa"; viraG = 0; rotG = 0; dedoD = false;
    const vem = c01(zoomK);
    gD = [lerp(128, 52, vem), lerp(-120, -150, vem)];
    gE = [lerp(-128, -140, vem), lerp(-120, -200, vem)];
    sG = GS * (1 + 0.07 * zoomK);
    if (zoomK > 0.05) {
      const wx = GX + sG * gD[0], wy = yG + 62 * sG + sG * gD[1];
      const pulso = 1 + 0.35 * (1 - c01(mola(a, T_VOCE, 12, 6)));
      dedoCam = <Em x={wx} y={wy} s={sG * pulso * Math.min(1, zoomK * 1.5)}><DedoCamera r={42} ang={-12} /></Em>;
    }
  }
  const bocaG = a < FALA1[1] + 0.1 ? tagarela(a, FALA1[0], FALA1[1]) : tagarela(a, FALA2[0], FALA2[1]);
  const globi = (
    <g>
      <Submerso surf={surf} x0={GX - 230} x1={GX + 230} op={0.3}>
        <GlobiBoia x={GX} yAgua={yG} s={sG} rot={rotG} g={{
          expr: exprG, olhar: olharG, pisca: exprG === "surpresa" ? 0 : piscar(a, 5), boca: bocaG, vira: viraG, maoE: gE, maoD: gD, dedoD, fechaD: dedoD ? 0.9 : 0.4,
          incl: balanco(a, [6.0, T_CORROI - 0.95, T_CORROI, FALA1[1], T_VOCE], 4, 2) + 3 * Math.sin(a * 1.6), lenco: 14 * Math.sin(a * 3.1),
        }} />
      </Submerso>
      <LinhaDagua a={a} x={GX} y={yG} rx={150 * sG * 0.9} seed={4} />
      {dedoCam}
    </g>
  );

  /* ------------------------------------------------ GOTAS NA PAREDE */
  const lambe = c01((a - (PAN1 - 0.2)) / 0.2) * (1 - c01((a - W0 + 0.1) / 0.15));
  const gotasParede = a > PAN0 && a < W1 + 0.1 ? (
    <g>
      {[[790, 0.55, 3, 0.25], [660, 0.66, 2, 0.5], [530, 0.86, 1, 0]].map(([x, s, sd, atraso], i) => {
        const yy = surf(x) + 24 * s + 5 * Math.sin(a * 3 + i);
        const q = 0.5 + 0.5 * Math.sin((a - atraso) * 9);
        const sobe = amassa(a, [PAN1 - 0.15 + atraso], 0.18, 0.4);
        return (
          <g key={i}>
            <Em x={x} y={yy} s={s}>
              <g transform={`scale(${sobe[0]} ${sobe[1]})`}>
                <Gota a={a} seed={sd} sombra={false} vira={-0.45} olhar={[-1, -0.35]} expr="maroto" pisca={piscar(a, 30 + i)} maoE={[-66, -30]} maoD={[60, -64]} />
                {i === 2 && <LinguaGota q={q} vira={-0.45} op={lambe} />}
              </g>
            </Em>
          </g>
        );
      })}
      {lambe > 0.5 && <Suor x={530 - 30} y={surf(530) - 30 + 30 * (((a - PAN1) * 1.6) % 1)} s={0.7} />}
    </g>
  ) : null;
  const ondasG = a > PAN0 && a < W1 ? [530, 660, 790].map((x, i) => <LinhaDagua key={i} a={a} x={x} y={surf(x)} rx={50 + i * 4} seed={i + 6} />) : null;

  const trC = tremor(a, [T_VOCE], 14, 0.4);
  return (
    <g>
      <g transform={`translate(${trC[0]} ${trC[1]})`}>
        <Estomago a={a} cam={cam} agitacao={0.35} noLago={<g>{ondasG}{gotasParede}</g>} naPlataforma={<g>{bucho}{chiado}{suores}{globi}</g>} />
      </g>
      {a > PAN0 && a < PAN1 && <LinhasVelocidade a={a} tipo="paralelas" x={960} y={540} ang={0} larg={2200} alt={1100} n={14} cor="#ffe3ea" op={0.35} de={PAN0} ate={PAN1} vel={-2600} esp={0.7} />}
      {a > W0 && a < W1 + 0.05 && <LinhasVelocidade a={a} tipo="paralelas" x={960} y={540} ang={0} larg={2200} alt={1100} n={22} cor="#fff" op={0.6} de={W0} ate={W1 + 0.05} vel={3400} esp={0.9} />}
      <LinhasVelocidade a={a} x={890} y={600} r={430} n={40} cor="#fff" op={0.55} de={T_VOCE} ate={T_VOCE + 0.5} esp={0.8} />
      <Flash a={a} t={T_VOCE} quadros={2} op={0.35} />
      <TituloImpacto a={a} t={T_VOCE + 0.02} texto={"POR QUE NÃO\nTE DERRETE?"} destaque="TE" cor={C.verm} y={170} tam={112} rot={-3} />
    </g>
  );
};
