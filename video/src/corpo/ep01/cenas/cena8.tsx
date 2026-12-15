// CENA 8 — FECHAMENTO (76–90 s).
//  A  75,7 → 76,45: dentro do estômago (a guerra em miniatura: Gotas pulando na parede de tijolinhos, tijolo caindo e outro
//     encaixando, Glóbi de boia torcendo, Bucho acenando). Tudo isso é o conteúdo da JANELA DE RAIO-X na barriga do Você.
//  B  76,45 → 78,0: ZOOM OUT pela barriga (zoom logarítmico 24× → 1,08×, linhas radiais) até o VOCÊ sentado comendo na cozinha;
//     mordida grande em "fraco".
//  C  79,2 → 84,3: push na barriga; a janela aproxima a parede; PLACAR "RECONSTRÓI vs DESTRÓI": reconstrução sobe em
//     "reconstrói", ganha de vez em "mais rápido", leva um empurrãozinho em "destrói" e segura.
//  D  84,3 → "ferro": abre de novo; Você faz muque e o balão "eu tenho estômago de ferro" (ícone bíceps) estoura em "diz".
//  E  "ferro" → 90: CORTE pra dentro, MESMO close do gancho (CLOSE_METAL): Bucho dentro do lago exibe a BARRA DE FERRO;
//     em "Ferro ele derrete." ela amolece (mesmo vapor verde), pinga, ele dá de ombros e solta → splash → "blop!" (rima com
//     o parafuso da cena 1). Glóbi e Bucho olham pra câmera, piscadinha do Glóbi, assinatura "CORPO EM GUERRA" no canto.
import React from "react";
import { C, Cam, Camera, Em, FONTE, Pt, Risco, acao, amassa, arco, balanco, c01, camEntre, entrada, ir, lerp, mola, piscar, respira, saida, suave, tagarela, tremor } from "../../base";
import { EST, EstomagoFundo, EstomagoMeio, LagoAcido, Plataforma, Splash, Estomago, ondaEm } from "../../cenarios/estomago";
import { camCamada } from "../../cenarios/comum";
import { CozinhaFundo } from "../../cenarios/cozinha";
import { Voce } from "../../personagens/voce";
import { Bucho } from "../../personagens/bucho";
import { Gota } from "../../personagens/gota";
import { ParedeTijolinhos, TROCA_ENCAIXE, Troca } from "../../personagens/tijolinho";
import { BalaoFala, BarraFerro, CP, PlacarBalanca } from "../../props";
import { Bolhas, Brilhinho, Estrela, Flash, LinhasVelocidade, Respingo } from "../../fx";
import { palavra } from "../roteiro";
import { Blop, CLOSE_METAL, GlobiBoia, LinhaDagua, Submerso, VaporMetal, zoomLog } from "./c1_comum";

// âncoras na fala
const T_FRACO = palavra("fraco");
const T_RECON = palavra("reconstrói");
const T_RAP = palavra("rápido");
const T_DESTROI = palavra("destrói");
const T_MANDA = palavra("manda");
const T_DIZ = palavra("diz");
const CUT = palavra("ferro"); // corte pra dentro
const T_FERRO2 = palavra("ferro", 2); // "Ferro ele derrete."
const T_DERR = palavra("derrete", 5);
const Z0 = 76.45, Z1 = 78.0; // zoom out
const P0 = 79.2, P1 = 80.25; // push na barriga
const V0 = 84.25, V1 = 84.85; // abre pro muque

/* ================================================================== MINI-GUERRA (mundo do estômago) */
const WX = 700, WY = 500, BW = 124, BH = 100, WC = 4, WR = 3; // remendo de parede de tijolinhos (atrás do lago)
const celula = (c: number, r: number): Pt => [WX + (r % 2 ? -BW / 2 : 0) + c * BW + BW / 2, WY + r * BH + BH / 2];
const SEQ: [number, number][] = [[1, 1], [2, 0], [1, 2], [3, 1], [0, 0], [2, 2], [3, 0], [2, 1], [1, 0], [3, 2], [0, 2]];
type Hit = { th: number; c: number; r: number; xl: number; xl2: number; seed: number; lado: number };
const HITS: Hit[] = [];
for (let i = 0, t = 75.62; t < 90.3; i++) {
  const [c, r] = SEQ[i % SEQ.length], [cx] = celula(c, r), lado = i % 2 ? 1 : -1;
  HITS.push({ th: t, c, r, xl: cx + lado * 175, xl2: cx - lado * 70, seed: (i % 3) + 1, lado });
  t += 0.6;
}
const trocasEm = (a: number): Troca[] => {
  const m = new Map<string, Troca>();
  for (const h of HITS) if (h.th - 0.55 <= a) m.set(`${h.c},${h.r}`, { col: h.c, row: h.r, t: h.th + 0.04 });
  return [...m.values()];
};
const XGM = 600; // Glóbi de boia na miniatura

const MiniGuerra: React.FC<{ a: number; cam: Cam }> = ({ a, cam }) => {
  const ativos = HITS.filter((h) => a > h.th - 0.45 && a < h.th + 0.66);
  const splash: Splash[] = HITS.filter((h) => Math.abs(a - h.th) < 2.5).flatMap((h) => [{ x: h.xl, t: h.th - 0.42, forca: 0.45 }, { x: h.xl2, t: h.th + 0.62, forca: 0.55 }]);
  const surf = (x: number) => ondaEm(x, a, EST.lago, 0.35, splash);
  const gotas = ativos.map((h, i) => {
    const alvo = celula(h.c, h.r);
    const t0 = h.th - 0.42, t2 = h.th + 0.22, t3 = h.th + 0.62;
    let x: number, y: number, rot = 0, sq: [number, number] = [1, 1], boca = 0.6;
    if (a < h.th) {
      const [ax, ay, ang] = arco(a, t0, h.th, [h.xl, EST.lago + 40], [alvo[0], alvo[1] + 34], 120);
      x = ax; y = ay; rot = ang * 0.3; sq = [0.86, 1.16]; boca = 0.9;
    } else if (a < t2) {
      const k = (a - h.th) / 0.22, am = amassa(a, [h.th], 0.3, 0.25);
      x = alvo[0] + h.lado * -4; y = alvo[1] + 34 + 16 * k; sq = [am[0], am[1]]; boca = 0.3 + 0.7 * Math.abs(Math.sin((a - h.th) * 30));
    } else {
      const [ax, ay, ang] = arco(a, t2, t3, [alvo[0], alvo[1] + 50], [h.xl2, EST.lago + 60], 40, (q) => q * q);
      x = ax; y = ay; rot = ang * 0.2 + 20 * h.lado; sq = [0.9, 1.12]; boca = 0.2;
    }
    return (
      <g key={i}>
        <Em x={x} y={y} rot={rot} s={0.52}>
          <Gota a={a} seed={h.seed} expr="maroto" boca={boca} s={sq} sombra={false} vira={h.lado * -0.4} olhar={[h.lado * -0.8, -0.3]} />
        </Em>
      </g>
    );
  });
  const g = {
    expr: "feliz" as const, oculos: "testa" as const, olhar: [0.9, -0.4] as Pt, pisca: piscar(a, 5), boca: 0.4 + 0.3 * Math.sin(a * 9),
    maoE: [-120 + 12 * Math.sin(a * 10), -270 + 18 * Math.sin(a * 10)] as Pt, maoD: [120 - 12 * Math.sin(a * 10 + 1), -270 + 18 * Math.sin(a * 10 + 1)] as Pt,
    fechaE: 0.9, fechaD: 0.9, vira: 0.3, incl: 6 * Math.sin(a * 5),
  };
  return (
    <g>
      <Camera cam={camCamada(cam, 0.55)}><EstomagoFundo a={a} /></Camera>
      <Camera cam={cam}>
        <EstomagoMeio a={a} />
        <g transform={`translate(${WX} ${WY})`}>
          <ParedeTijolinhos a={a} cols={WC} rows={WR} bw={BW} bh={BH} seed={3} trocando={trocasEm(a)} />
        </g>
        {gotas}
        <LagoAcido a={a} agitacao={0.35} splash={splash} />
        <GlobiBoia x={XGM} yAgua={surf(XGM) + 3 * Math.sin(a * 2.2)} s={0.62} rot={(surf(XGM + 60) - surf(XGM - 60)) * 0.3} g={g} />
        <Plataforma a={a} />
        <Em x={EST.plataforma.bucho} y={EST.plataforma.y}>
          <Bucho a={a} expr="feliz" vira={-0.3} olhar={[-0.8, 0.2]} pisca={piscar(a, 7)} maoD={[150 + 22 * Math.sin(a * 9), -300]} fechaD={0} maoE={[-130, -90]} capacete />
        </Em>
        {ativos.map((h, i) => { const [cx, cy] = celula(h.c, h.r); return <Estrela key={i} a={a} t={h.th} x={cx} y={cy + 20} r={70} quadros={3} seed={i} />; })}
        {HITS.filter((h) => Math.abs(a - (h.th + TROCA_ENCAIXE)) < 0.8).map((h, i) => { const [cx, cy] = celula(h.c, h.r); return <Brilhinho key={i} a={a} t={h.th + 0.04 + TROCA_ENCAIXE} x={cx} y={cy} tam={0.7} raio={70} seed={i + 3} />; })}
      </Camera>
    </g>
  );
};

/* ================================================================== A–D · FORA (cozinha + janela) */
const K = 1 / 36; // mundo do estômago → janela (raio 44 do Você em escala 1,5 × câmera 24 = tela cheia)
const VS = 1.5, VX = 960, VY = 1010; // Você (pés) no mundo da cozinha
const VIRA = 0.08;
const CAM_COZ: Cam = { z: 1.08, x: 960, y: 720 };
const CAM_BARRIGA: Cam = { z: 2.0, x: 1080, y: 785 };
const CAM_MUQUE: Cam = { z: 1.15, x: 940, y: 690 };
const IN0: Cam = { z: 1.06, x: 930, y: 560 }, IN1: Cam = { z: 3.1, x: 930, y: 660 }, IN2: Cam = { z: 4.6, x: 935, y: 680 };

const PlanoFora: React.FC<{ a: number }> = ({ a }) => {
  // respiração do Você (desligada durante o zoom, senão a janela "respira" em tela cheia)
  const ampR = 0.012 * c01((a - (Z1 - 0.4)) / 0.5);
  const morde = acao(a, T_FRACO - 0.16, 0, 1, { prep: 0.3, dur: 0.16, recuo: 0.12, sobra: 0.05, assenta: 0.2 });
  const kBoca = a < T_FRACO ? morde : 1 - ir(a, T_FRACO + 0.25, T_FRACO + 0.9, 0, 1);
  const sqV = amassa(a, [T_FRACO, T_RAP], 0.05, 0.3);
  const sx = sqV[0], sy = sqV[1] * respira(a, 1, ampR);
  const WIN: Pt = [VX + VS * 18 * VIRA * sx, VY - VS * 100 * sy];
  // câmera de fora
  let cam: Cam;
  if (a < Z1) {
    const k = suave(c01((a - Z0) / (Z1 - Z0)));
    const z = zoomLog(k, 24, CAM_COZ.z!);
    const fim: Pt = [960 + (WIN[0] - CAM_COZ.x!) * CAM_COZ.z!, 540 + (WIN[1] - CAM_COZ.y!) * CAM_COZ.z!];
    const S: Pt = [lerp(960, fim[0], k), lerp(540, fim[1], k)];
    cam = { z, x: WIN[0] - (S[0] - 960) / z, y: WIN[1] - (S[1] - 540) / z };
  } else if (a < V0) {
    const deriva: Cam = { z: CAM_COZ.z! + 0.03 * c01((a - Z1) / 1.2), x: 960, y: 720 };
    cam = camEntre(a, P0, P1, deriva, CAM_BARRIGA);
    if (a > P1) cam = { ...cam, z: cam.z! + 0.025 * (a - P1), x: cam.x! - 3 * (a - P1) };
  } else {
    cam = camEntre(a, V0, V1, { ...CAM_BARRIGA, z: CAM_BARRIGA.z! + 0.025 * (V0 - P1), x: CAM_BARRIGA.x! - 3 * (V0 - P1) }, CAM_MUQUE);
    cam = { ...cam, z: cam.z! + 0.02 * c01((a - V1) / 2) };
  }
  // câmera de dentro (miniatura)
  const camIn = a < Z0 ? { ...IN0, x: IN0.x! + 6 * (a - 75.7) } : a < P0 ? camEntre(a, Z0, Z1 + 0.3, IN0, IN1) : camEntre(a, P0, P1 + 0.2, IN1, IN2);
  // Você
  const leva = kBoca;
  const descanso: Pt = [84, -122], naBoca: Pt = [46, -176];
  const muque = acao(a, T_DIZ - 0.25, 0, 1, { prep: 0.22, dur: 0.16, recuo: 0.1, sobra: 0.08, assenta: 0.3 });
  const maoD: Pt = [lerp(descanso[0], naBoca[0], leva), lerp(descanso[1], naBoca[1], leva)];
  const maoE: Pt = [lerp(-84, -215, muque), lerp(-118, -232, muque) + 6 * Math.sin(a * 7) * muque];
  const mordidas = a >= T_FRACO ? 2 : 1;
  const masti = a < T_FRACO - 0.4 ? (a > 76.3 && a < 77.9 ? 1 : 0) : a < T_FRACO + 0.1 ? 0 : a < T_FRACO + 2.2 ? 1 : a > 83.7 && a < 84.6 ? 1 : 0;
  const abre = a > T_FRACO - 0.35 && a < T_FRACO ? 0.9 : 0;
  const olhaJanela = a > 79.75 && a < T_RAP - 0.05;
  const orgulho = a >= T_RAP - 0.05 && a < T_DESTROI + 0.4;
  const exprV = abre > 0 ? "surpresa" : a > T_MANDA - 0.1 ? (muque > 0.5 ? "determinado" : "maroto") : orgulho ? "ri" : olhaJanela ? "surpresa" : "feliz";
  const olharV: Pt = leva > 0.3 ? [0.6, 0.3] : olhaJanela ? [-0.25, 1] : [0, 0];
  const inclV = (olhaJanela ? 5 : 0) + (a > T_MANDA ? -4 * muque : 0) + balanco(a, [T_RAP, T_DIZ], 4, 2.5);
  const pisca = masti > 0.5 ? 1 : piscar(a, 4);
  const janela = (
    <g>
      <g transform={`scale(${K}) translate(-960 -540)`}><MiniGuerra a={a} cam={camIn} /></g>
      {/* raio-X: leve tom ciano + linha de varredura (aparecem quando a janela já é pequena) */}
      <g opacity={c01((14 - (cam.z ?? 1)) / 8)}>
        <circle r={44} fill="#8fe8ff" opacity={0.1} />
        <rect x={-44} y={-44 + ((a * 0.7) % 1) * 88 - 3} width={88} height={6} fill="#dffaff" opacity={0.35} />
      </g>
    </g>
  );
  const voce = (
    <Em x={VX} y={VY} s={VS}>
      <g transform={`scale(${sx} ${sy})`}>
        <Voce sentado mesa hamburguer={mordidas} mastiga={masti} a={a} expr={exprV} pisca={pisca} boca={abre} olhar={olharV} vira={VIRA} incl={inclV}
          maoD={maoD} maoE={maoE} fechaE={lerp(0.6, 1, muque)} dobraE={lerp(0.16, 0.45, muque)} janela={janela} />
      </g>
    </Em>
  );
  // migalhas da mordida
  const mig = a > T_FRACO && a < T_FRACO + 0.45 ? [0, 1, 2, 3].map((i) => {
    const [x, y] = arco(a, T_FRACO, T_FRACO + 0.45, [VX + 70, VY - 270 * VS + 60], [VX + 110 + i * 40, VY - 100 + i * 14], 70);
    return <circle key={i} cx={x} cy={y} r={7} fill="#f5ad52" stroke={C.linha} strokeWidth={3} opacity={1 - (a - T_FRACO) / 0.45} />;
  }) : null;
  // músculo: brilho e risquinhos
  const ombro: Pt = [VX + VS * -215, VY + VS * -232];
  // placar (tela)
  const pPlacar = mola(a, T_RECON - 0.35, 11, 6) * (1 - saida(c01((a - (V0 - 0.05)) / 0.3)));
  const ladoP = acao(a, T_RECON, 0, 0.35, { prep: 0.1, dur: 0.18, sobra: 0.08, assenta: 0.3 }) + acao(a, T_RAP - 0.1, 0, 0.65, { prep: 0.12, dur: 0.2, sobra: 0.12, assenta: 0.4 })
    - 0.28 * Math.sin(Math.PI * c01((a - T_DESTROI) / 0.55)) * (1 - c01((a - T_DESTROI) / 0.55));
  const tr = tremor(a, [T_FRACO], 6, 0.2);
  return (
    <g>
      <Camera cam={cam} tremor={tr}>
        <CozinhaFundo a={a} />
        {voce}
        {mig}
        {muque > 0.6 && a < CUT && <Risco d={`M${ombro[0] - 70} ${ombro[1] - 40} L${ombro[0] - 100} ${ombro[1] - 62} M${ombro[0] - 80} ${ombro[1] + 10} L${ombro[0] - 118} ${ombro[1] + 6} M${ombro[0] - 30} ${ombro[1] - 70} L${ombro[0] - 40} ${ombro[1] - 104}`} sw={6} />}
        <Brilhinho a={a} t={T_DIZ - 0.05} x={ombro[0] + 6} y={ombro[1] - 4} tam={1.1} />
      </Camera>
      {a > Z0 && a < Z1 && <LinhasVelocidade a={a} tipo="radial" x={960} y={540} r={420} n={40} cor="#fff6dc" op={0.5 * Math.sin(Math.PI * c01((a - Z0) / (Z1 - Z0)))} de={Z0} ate={Z1} vel={-2600} />}
      {pPlacar > 0.001 && (
        <g transform={`translate(1565 815) scale(${0.95 * pPlacar}) rotate(${4 * Math.sin(a * 1.7)})`}>
          <PlacarBalanca a={a} lado={ladoP} />
        </g>
      )}
      <Brilhinho a={a} t={T_RAP} x={1565 - 205} y={815 - 380} tam={1.3} />
      <Brilhinho a={a} t={T_RECON + 0.05} x={1565 - 195} y={815 - 350} tam={0.9} seed={4} />
      <g transform="translate(540 250)">
        <BalaoFala texto={"eu tenho estômago\nde ferro"} a={a} t={T_DIZ - 0.05} rabo={[330, 215]} tam={46} icone="musculo" />
      </g>
    </g>
  );
};

/* ================================================================== E · A BARRA DE FERRO */
const T_SOLTA = T_DERR + 0.2, T_AGUA = T_SOLTA + 0.22, T_BLOP = T_AGUA + 0.3, T_OLHA = T_BLOP + 0.04, T_PISCA = T_OLHA + 0.28;
const BS = 0.9, BXW = 1020; // Bucho no lago
const XG = 950 + (CLOSE_METAL.globiTela - 960) / CLOSE_METAL.z;
const PINGOS = [0, 1, 2, 3, 4, 5].map((i) => ({ t: T_FERRO2 + 0.35 + i * 0.13, lado: i % 2 ? 1 : -1, dx: 60 + (i * 23) % 40 }));

const PlanoFerro: React.FC<{ a: number }> = ({ a }) => {
  const xQ = BXW + 190; // onde a barra cai (embaixo do centro da barra)
  const splash: Splash[] = [{ x: xQ, t: T_AGUA, forca: 0.9 }];
  const surf = (x: number) => ondaEm(x, a, EST.lago, 0.35, splash);
  const z = CLOSE_METAL.z + 0.1 * c01((a - CUT) / 0.9) - 0.4 * suave(c01((a - (T_SOLTA - 0.25)) / 0.45)) + 0.12 * suave(c01((a - T_OLHA) / 0.8));
  const cam: Cam = { z, x: 965 + 4 * (a - CUT), y: EST.lago - (CLOSE_METAL.lagoTela - 540) / z, rot: 0 };
  const derrete = ir(a, T_FERRO2 + 0.05, T_SOLTA - 0.05, 0, 1, (q) => q);
  // Bucho
  const BY = surf(BXW) + 95 + 3 * Math.sin(a * 2);
  const exibe = acao(a, CUT + 0.04, 0, 1, { prep: 0.001, dur: 0.14, sobra: 0.1, assenta: 0.3 });
  const ombros = acao(a, T_SOLTA, 0, 1, { prep: 0.14, dur: 0.12, sobra: 0.1, assenta: 0.3 }) * (1 - ir(a, T_OLHA + 0.3, T_OLHA + 0.7, 0, 1));
  const segura = a < T_SOLTA;
  const maoDseg: Pt = [lerp(70, 150, exibe), lerp(-140, -240, exibe)];
  const maoD: Pt = segura ? maoDseg : [lerp(110, 168, ombros), lerp(-110, -214, ombros)];
  const maoE: Pt = segura ? [-150, -110 + 4 * Math.sin(a * 3)] : [lerp(-150, -190, ombros), lerp(-110, -190, ombros)];
  const olhaBarra = a > T_FERRO2 - 0.1 && a < T_SOLTA;
  const exprB = a > T_OLHA ? "ri" : ombros > 0.3 ? "maroto" : olhaBarra ? (derrete > 0.55 ? "neutro" : "surpresa") : "maroto";
  const sqB = amassa(a, [CUT + 0.04, T_SOLTA], 0.05, 0.3);
  const barraMao = (
    <g transform={`rotate(${-6 + 4 * derrete + 2 * Math.sin(a * 3)}) scale(0.8) translate(50 -32)`}><BarraFerro derrete={derrete} a={a} /></g>
  );
  const bucho = (
    <Em x={BXW} y={BY} s={BS}>
      <g transform={`scale(${sqB[0]} ${sqB[1]})`}>
        <Bucho a={a} capacete expr={exprB} olhar={olhaBarra ? [0.7, -0.7] : a > T_OLHA ? [-0.1, 0] : [-0.3, 0.1]} pisca={olhaBarra && derrete > 0.55 ? 0.45 : piscar(a, 9)}
          vira={a > T_OLHA ? -0.1 : -0.25} incl={-5 * ombros + balanco(a, [T_SOLTA], 4, 2.4)} maoD={maoD} maoE={maoE} fechaD={segura ? 0.9 : 0} fechaE={segura ? 0.6 : 0}
          objD={segura ? barraMao : undefined} />
      </g>
    </Em>
  );
  // ponto da mão (mundo) — para o vapor, os pingos e a queda
  const mao: Pt = [BXW + BS * sqB[0] * (maoDseg[0] + 40), BY + BS * sqB[1] * (maoDseg[1] - 26)]; // centro da barra
  const sag = 125 * suave(c01((derrete - 0.22) / 0.78)) * 0.8 * BS;
  // barra caindo / afundando
  let barraSolta: React.ReactNode = null;
  if (!segura) {
    const [bx, by] = a < T_AGUA ? arco(a, T_SOLTA, T_AGUA, mao, [xQ, EST.lago + 10], 30, (q) => q * q) : [xQ, EST.lago + 10 + 200 * entrada(c01((a - T_AGUA) / (T_BLOP - T_AGUA - 0.04)))];
    const rot = a < T_AGUA ? lerp(-2, 34, c01((a - T_SOLTA) / (T_AGUA - T_SOLTA))) : 34 + 30 * c01((a - T_AGUA) / 0.3);
    if (a < T_BLOP) barraSolta = <Em x={bx} y={by} rot={rot} s={0.8 * BS}><BarraFerro derrete={1} a={a} /></Em>;
  }
  // pingos de ferro quente
  const pingos = PINGOS.map((p, i) => {
    const s = a - p.t;
    if (s < 0 || a > T_SOLTA + 0.4) return null;
    const x0 = mao[0] + p.lado * p.dx * BS, y0 = mao[1] + sag * 0.9 + 14;
    const y = y0 + 0.5 * 2600 * s * s;
    const yS = surf(x0);
    if (y > yS + 4) {
      const sc = s - Math.sqrt((2 * (yS - y0)) / 2600);
      return sc < 0.35 ? <LinhaDagua key={i} a={a} x={x0} y={yS} rx={26 + 50 * sc} seed={i} op={1 - sc / 0.35} /> : null;
    }
    return <path key={i} d={`M${x0} ${y - 18} C${x0 + 9} ${y - 2} ${x0 + 9} ${y + 8} ${x0} ${y + 8} C${x0 - 9} ${y + 8} ${x0 - 9} ${y - 2} ${x0} ${y - 18} Z`} fill={CP.quente} stroke={C.linha} strokeWidth={3} />;
  });
  // Glóbi
  const fala = tagarela(a, T_FERRO2, 89.3);
  const aponta = a > T_FERRO2 - 0.15 && a < T_DERR + 0.1;
  const kAp = mola(a, T_FERRO2 - 0.15, 12, 6);
  const piscou = a > T_PISCA;
  const sqG = amassa(a, [T_PISCA, T_AGUA], 0.1, 0.35);
  const g = {
    expr: (piscou ? "piscadinha" : a > T_OLHA ? "ri" : a > T_FERRO2 - 0.1 ? "fala" : "surpresa") as "fala",
    olhar: (a < T_FERRO2 - 0.1 ? [1, -0.5] : a < T_SOLTA + 0.1 ? [0.2, 0] : a < T_OLHA ? [1, 0.6] : [0, 0]) as Pt,
    pisca: piscou ? 0 : piscar(a, 3), boca: piscou ? 0 : fala, oculos: "testa" as const,
    maoE: (piscou ? [-140, -150] : [-130, -118 + 6 * Math.sin(a * 4)]) as Pt,
    maoD: (aponta ? [lerp(130, 182, kAp), lerp(-120, -212, kAp)] : piscou ? [lerp(150, 120, 0), -262 + 8 * Math.sin(a * 6)] : [130, -120]) as Pt,
    dedoD: aponta || piscou, fechaD: aponta || piscou ? 1 : 0.4, fechaE: 0.4, vira: a < T_OLHA ? 0.3 : 0.05,
    incl: (piscou ? -8 : 0) + balanco(a, [T_FERRO2, T_PISCA], 5, 2.4), lenco: 14 * Math.sin(a * 3.2),
  };
  const yG = surf(XG) + 4 * Math.sin(a * 2.2 + 1);
  const rotG = (surf(XG + 60) - surf(XG - 60)) * 0.3;
  const trem = tremor(a, [T_AGUA], 9, 0.3);
  const noLago = (
    <g>
      <VaporMetal a={a} x={mao[0]} y={mao[1] + sag * 0.5 - 10} int={c01(derrete * 1.6) * (segura ? 1 : 0)} tam={0.7} seed={21} t={T_FERRO2} ate={T_SOLTA} />
      <VaporMetal a={a} x={xQ} y={EST.lago - 10} int={0.8 * (1 - c01((a - T_BLOP - 0.2) / 0.6))} tam={0.62} seed={13} t={T_AGUA} />
      <Bolhas a={a} x={xQ} y={EST.lago + 170} larg={60} alt={160} n={7} t={T_AGUA + 0.05} ate={T_BLOP} tam={0.7} vel={2.2} />
      <Submerso surf={surf} x0={XG - 260} x1={XG + 260} op={0.3}>
        <GlobiBoia x={XG} yAgua={yG} s={0.75} rot={rotG} sq={sqG} g={g} />
      </Submerso>
      <LinhaDagua a={a} x={XG} y={yG} rx={118} seed={3} />
      {piscou && <Brilhinho a={a} t={T_PISCA} x={XG + 30} y={yG - 250} tam={0.9} seed={8} />}
    </g>
  );
  const sobre = (
    <g>
      <Submerso surf={surf} x0={BXW - 260} x1={BXW + 260} op={0.3}>{bucho}</Submerso>
      <LinhaDagua a={a} x={BXW - 10} y={surf(BXW)} rx={130} seed={5} />
      {pingos}
      <Submerso surf={surf} x0={xQ - 200} x1={xQ + 200} op={0.28}>{barraSolta}</Submerso>
      <Respingo a={a} t={T_AGUA} x={xQ} y={EST.lago} tam={0.75} seed={4} />
      <Estrela a={a} t={T_AGUA} x={xQ} y={EST.lago - 20} r={120} quadros={2} />
      <Blop a={a} t={T_BLOP} x={xQ} y={EST.lago} tam={1.15} />
    </g>
  );
  // assinatura
  const pAss = mola(a, 89.0, 12, 6);
  return (
    <g>
      <g transform={`translate(${trem[0]} ${trem[1]})`}>
        <Estomago a={a} cam={cam} agitacao={0.35} splash={splash} noLago={noLago} naPlataforma={sobre} />
      </g>
      {pAss > 0.001 && (
        <g transform={`translate(1690 1028) rotate(-3) scale(${pAss})`}>
          <rect x={-190} y={-40} width={380} height={64} rx={14} fill={C.linha} opacity={0.85} />
          <text x={0} y={8} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={C.branco}>CORPO EM <tspan fill={C.acido}>GUERRA</tspan></text>
        </g>
      )}
      <Flash a={a} t={CUT} quadros={2} op={0.5} />
    </g>
  );
};

export const Cena8: React.FC<{ a: number }> = ({ a: aG }) => {
  const a = Math.min(90, Math.max(75.7, aG));
  return a < CUT ? <PlanoFora a={a} /> : <PlanoFerro a={a} />;
};
