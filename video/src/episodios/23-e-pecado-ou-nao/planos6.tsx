// Planos do ep. 23 — PARTE 6 (Q8 → O1): Q8 "faltar no culto é pecado?" (DEPENDE) e Q9 "ter dívida é pecado?" (DEPENDE).
// Q8: cadeira vazia com RESERVADO, a tia carimba, a ovelha hesita nas plaquinhas, DEPENDE (tia e ovelha coçam a cabeça) →
//     igreja cheia com uma cadeira vazia (Hb 10:25) → os vizinhos da cadeira sentem falta → ovelha gripada (selo OK) → calendário de domingos com X,
//     cadeira com poeira e teia, mini marca PECADO.
// Q9: boleto-rolo na sala da tia, a tia carimba, ovelha chuta NÃO É, DEPENDE → boleto zera e vira coração (Rm 13:8) →
//     loja de empréstimo: o caloteiro pega a bolsa e sai de fininho (Sl 37:21) → carnê com ✓ e selo OK → casca de banana + mini marca.
// Todos os instantes vêm das palavras da narração (w/wf/T_VER); nada de segundo solto.
import type { Ap } from "../../estilo/apoio";
import { arco, balanco, congela, tremor, Velocidade } from "../../estilo/dinamica";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Cachecol6 } from "../22-oferta-que-deus-recusa/elenco6";
import { DT2, ET, INICIO_PARTE, Ov, PALPITE, Plano, Ps, push, T, T_VER, w, wf } from "./comum";
import { CarimboMao, CartaoPergunta, MarcaPecado, SalaTia, Tia } from "./quiz";
import { CenaQuiz, c01, eo, Estrelinhas, Gotas, kf, lerp, Nota, Pt, resp, Selo, V, win } from "./elenco6_base";
import { Banco, Cadeira8, CamaFrente, CamaTras, Calendario, Fiel, IgrejaCasca, QuartoFundo, Termometro } from "./elenco6_igreja";
import { Balcao, Banana, BoletoRolo, BolsaMoedas, Carne, CoracaoBol, LojaFundo } from "./elenco6_divida";

const I6 = INICIO_PARTE[6];
const TV8 = T_VER[8], TV9 = T_VER[9];
const PAL8 = (PALPITE[8] as [number, number])[0], PAL9 = (PALPITE[9] as [number, number])[0];
const lin = (x: number) => x;

// ================================================================== âncoras e cortes
const BATE8 = w("Q8", "faltar") + 0.12; // a tia bate na cadeira
const BATE9 = w("Q9", "dívida") - 0.02; // a tia bate no boleto
const C = {
  q8b: (144.45 + DT2), r8a: w("R8", "Hebreus") - 0.1, r8b: w("R8", "congregar,") - 0.05, r8c: w("R8", "Um") - 0.1, r8d: w("R8", "Virar") - 0.08,
  q9a: T.Q9 - 0.12, q9b: (158.85 + DT2), r9a: w("R9", "Romanos") - 0.1, r9b: w("R9", "devendo") - 0.06, r9c: w("R9", "a", 2) - 0.03, r9d: w("R9", "E") - 0.07,
  r9e: w("R9", "pega") - 0.07, r9f: w("R9", "Parcela,") - 0.07,
};

// ================================================================== hud (cartão da pergunta e etiquetas ficam fora da câmera)
const hudQ = (n: number, de: number, tVer: number) => (a: number) => (
  <V><CartaoPergunta n={n} a={a} de={de} sai={tVer + 0.75} x={1330} /></V>
);
const hudET = (txt: string, t: number, x = 1500, y = 170) => () => <V>{ET(txt, t, x, y, 58, -2)}</V>;

// ================================================================== Q8: cadeira vazia, tia carimba, ovelha palpita
const FIEIS_FUNDO_A = [330, 560, 790, 1030, 1260, 1490, 1720];
const FIEIS_FUNDO_B = [160, 420, 680, 1240, 1500, 1760];
const cenaQ8 = (a: number) => {
  const ac = congela(a, [TV8], 4);
  const k = mola(a, I6 + 0.05, { damping: 11, stiffness: 190 });
  const fundo = (
    <g>
      <IgrejaCasca a={ac} luz={0.9} />
      <g filter="url(#t2)">
        {FIEIS_FUNDO_A.map((x, i) => <Fiel key={i} a={ac} i={i + 2} x={x} y={712} s={0.46} lev={0.4} />)}
        <Banco x={960} y={712} w={5600} s={0.46} />
        {FIEIS_FUNDO_B.map((x, i) => <Fiel key={i} a={ac} i={i + 5} x={x} y={805} s={0.6} lev={0.3} />)}
        <Banco x={960} y={805} w={4300} s={0.6} />
      </g>
    </g>
  );
  const objeto = (
    <g transform={`translate(860 ${1010 + (1 - k) * 560})`} filter="url(#t2)">
      <Cadeira8 s={1.75} a={ac} balanca={balanco(ac, [BATE8, TV8], 6, 2.2, 3)} />
    </g>
  );
  return (
    <CenaQuiz a={a} n={8} fundo={fundo} objeto={objeto} tBate={BATE8} tVer={TV8} tPal={PAL8} alvo={[900, 752]} marcaS={0.75}
      mao={[130, -268]} tiaX={[1340, 1200]} ovX={470} ovEntra={(143.75 + DT2)} chute="hesita" />
  );
};

// ================================================================== R8a / R8b: igreja cheia, uma cadeira vazia
const FRENTE_X = [320, 520, 720, 1080, 1280, 1480, 1680];
const FUNDO_X = [330, 560, 790, 1030, 1260, 1490, 1720];
const CAD_X = 900, FY = 940, FS = 0.85;
const cenaIgreja = (a: number) => {
  const A_OLHA = w("R8", "deixemos") - 0.12, A_TOCA = w("R8", "congregar,") - 0.05, A_ALG = w("R8", "alguns.") - 0.1;
  const oc = ir(a, A_OLHA, A_OLHA + 0.3, 0, 1, eo);
  const toca = ir(a, A_TOCA, A_TOCA + 0.25, 0, 1, eo) * (1 - ir(a, A_ALG, A_ALG + 0.2, 0, 1, eo));
  const shr = ir(a, A_ALG + 0.05, A_ALG + 0.3, 0, 1, eo);
  const triste = a > A_OLHA + 0.15;
  const viz = (i: number, lado: 1 | -1) => ({
    expr: triste ? ("triste" as const) : ("fala" as const),
    vira: lado * 0.7 * oc,
    rot: lado * -1.2 * shr * Math.sin(a * 5),
    ...(lado === 1
      ? { maoE: [lerp(-66, -104, shr), lerp(-128, -168, shr)] as Pt, maoD: [lerp(lerp(66, 112, toca), 104, shr), lerp(lerp(-128, -262, toca), -168, shr)] as Pt }
      : { maoD: [lerp(66, 104, shr), lerp(-128, -168, shr)] as Pt, maoE: [lerp(lerp(-66, -112, toca), -104, shr), lerp(lerp(-128, -262, toca), -168, shr)] as Pt }),
  });
  const glance = (lado: 1 | -1) => ({ vira: lado * 0.45 * oc });
  return (
    <g>
      <IgrejaCasca a={a} luz={1} foco={[CAD_X, 930]} />
      <g filter="url(#t2)">
        {FUNDO_X.map((x, i) => <Fiel key={i} a={a} i={i + 2} x={x} y={722} s={0.52} lev={a < A_OLHA ? 0.8 : 0.2} />)}
        <Banco x={960} y={722} w={5000} s={0.52} />
      </g>
      <g filter="url(#t2)">
        {FRENTE_X.map((x, i) => (
          <Fiel key={i} a={a} i={i} x={x} y={FY} s={FS} lev={a < A_OLHA ? 0.9 : 0}
            extra={i === 2 ? viz(i, 1) : i === 3 ? viz(i, -1) : i === 1 ? glance(1) : i === 4 ? glance(-1) : undefined} />
        ))}
        <Banco x={350} y={FY} w={900 / FS} s={FS} />
        <Banco x={1510} y={FY} w={1020 / FS} s={FS} />
      </g>
      <g transform={`translate(${CAD_X} ${FY + 4})`}><Cadeira8 s={0.95} a={a} /></g>
      {[[(147.3 + DT2), 520], [(147.7 + DT2), 1280], [(148.1 + DT2), 720], [(148.4 + DT2), 1480]].map(([t, x], i) => <Nota key={i} a={a} t0={t} x={x} y={640} s={0.9} cor={i % 2 ? "#3f7d4c" : "#c2513a"} />)}
    </g>
  );
};

// ================================================================== R8c: domingo de gripe
const MOUTH = { x: 700, y: 585 };
const cenaGripe = (a: number) => {
  const ESP = w("R8", "gripe,") + 0.24;
  const incl = kf(a, [[ESP - 0.45, 0], [ESP - 0.05, -11], [ESP, 17], [ESP + 0.3, 8], [ESP + 0.8, 0]]);
  const esticao = kf(a, [[ESP - 0.45, 1], [ESP - 0.05, 1.06], [ESP, 0.93], [ESP + 0.32, 1]]);
  const expr = a < ESP - 0.4 ? "triste" : a < ESP + 0.12 ? "reza" : a < NAO8 + 0.15 ? "triste" : "feliz";
  const ok = ir(a, NAO8, NAO8 + 0.25, 0, 1, eo);
  const termo = a < ESP;
  const [tx, ty, tang] = arco(a, ESP, ESP + 0.55, [MOUTH.x + 8, MOUTH.y], [MOUTH.x + 380, MOUTH.y + 330], 150);
  return (
    <g>
      <QuartoFundo a={a} />
      <CamaTras />
      <g filter="url(#t2)">
        <Ov id="ovgripe" a={a} k={3} x={690} y={860} s={2.0} ss={[1, esticao * resp(a, 2.2, 0.01)]} rot={a < ESP - 0.45 ? 0.9 * Math.sin(a * 22) : 0}
          sentada expr={expr} incl={incl} vira={0.1} maoE={[-60, -84]} maoD={ok > 0.05 ? [lerp(60, 100, ok), lerp(-84, -176, ok) + Math.sin(a * 9) * 6 * ok] : [60, -84]}
          objPeito={<g transform="translate(0 18)"><Cachecol6 /></g>}
          objFrente={termo ? <g transform="translate(6 -128)"><Termometro nivel={0.6 + 0.4 * c01((a - I6) / 20) + 0.2 * Math.sin(a * 3)} /></g> : undefined} />
      </g>
      <CamaFrente a={a} />
      {!termo && <g transform={`translate(${tx} ${ty}) rotate(${tang})`}><Termometro nivel={1} /></g>}
      <Gotas a={a} de={ESP} x={MOUTH.x + 20} y={MOUTH.y - 6} dir={-8} n={7} vel={460} dur={0.8} r={10} />
      <Gotas a={a} de={ESP} x={MOUTH.x + 20} y={MOUTH.y - 6} dir={-40} n={4} vel={300} dur={0.7} r={8} />
      <Selo a={a} de={NAO8} x={1130} y={330} s={1.05} />
    </g>
  );
};

// ================================================================== R8d: virou costume (calendário de domingos com X, cadeira com poeira, mini marca)
const NAO8 = w("R8", "não", 2);
const BATE_M = w("R8", "sim.") - 0.05;
const cenaCostume = (a: number) => {
  const T0 = C.r8d;
  const poeira = ir(a, T0 + 0.05, BATE_M + 0.6, 0, 1, lin);
  const tx = kf(a, [[BATE_M - 0.6, 1660], [BATE_M - 0.04, 1440], [BATE_M + 0.6, 1440], [BATE_M + 1.1, 1500]]);
  const mx = kf(a, [[BATE_M - 0.42, 96], [BATE_M - 0.1, 92], [BATE_M, 117], [BATE_M + 0.5, 117], [BATE_M + 0.95, 96]]);
  const my = kf(a, [[BATE_M - 0.42, -250], [BATE_M - 0.1, -322], [BATE_M, -202], [BATE_M + 0.5, -202], [BATE_M + 0.95, -250]]);
  const marcaBal = balanco(a, [BATE_M], 6, 2.4, 3);
  return (
    <g>
      <IgrejaCasca a={a} luz={0.45} />
      <g transform="translate(500 590)"><Calendario a={a} t0={T0 + 0.05} dt={0.5} s={1} /></g>
      <g transform="translate(1130 1004)" filter="url(#t2)"><Cadeira8 s={1.5} a={a} poeira={poeira} balanca={marcaBal} /></g>
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={1000 + ((i * 97) % 280) + Math.sin(a * 1.3 + i) * 10} cy={780 - ((a * 30 + i * 60) % 220)} r={4 + (i % 3)} fill="#a59a90" opacity={0.65 * poeira} />)}
      <MarcaPecado a={a} de={BATE_M} x={1170} y={775} s={0.42} rot={-9 + marcaBal} />
      <g filter="url(#t2)">
        <Tia id="tia8d" a={a} x={tx} y={1030} s={1.45} esp ss={[1, resp(a, 2.4, 0.012)]} expr={a < T0 + 0.2 ? "firme" : "sorri"} vira={0.5}
          maoD={[mx, my]} carimboRot={a < BATE_M - 0.5 ? 5 * Math.sin(a * 4) : 0} />
      </g>
    </g>
  );
};

// ================================================================== Q9: boleto comprido, tia carimba, ovelha chuta NÃO É
const cenaQ9 = (a: number) => {
  const ac = congela(a, [TV9], 4);
  const hBol = kf(a, [[C.q9a + 0.03, 0], [C.q9a + 0.6, 900]], eo);
  const fundo = <SalaTia a={ac} />;
  const objeto = (
    <g transform={`translate(900 -40) rotate(${balanco(ac, [BATE9, TV9], 1.6, 2, 3)})`}>
      <BoletoRolo h={hBol} a={ac} />
    </g>
  );
  return (
    <CenaQuiz a={a} n={9} fundo={fundo} objeto={objeto} tBate={BATE9} tVer={TV9} tPal={PAL9} alvo={[960, 610]} marcaS={0.75}
      mao={[153, -290]} tiaX={[1450, 1230]} ovX={420} chute="firme" />
  );
};

// ================================================================== R9a/b/c: Romanos 13:8 (o boleto zera e vira coração)
const OVB = 380;
const cenaBoleto = (a: number) => {
  const T_ZERA0 = w("R9", "devendo") + 0.05, T_ZERA1 = wf("R9", "ninguém,") - 0.1;
  const T_AMOR = w("R9", "amor."), T_DESF = w("R9", "a", 2);
  const zera = ir(a, T_ZERA0, T_ZERA1, 0, 4.2, lin);
  const desf = ir(a, T_DESF, T_AMOR - 0.05, 0, 1, Easing3);
  const coracao = mola(a, T_AMOR - 0.04, { damping: 9, stiffness: 200 });
  const alivio = a > T_ZERA1 - 0.2;
  const feliz = a > T_AMOR - 0.1;
  const susto = a < T_ZERA0;
  const cx = 1010, cy = 470;
  const sc = 1 - 0.93 * desf;
  return (
    <g>
      <SalaTia a={a} semSofa luz={0.1} />
      <g transform={`translate(${cx} ${cy}) rotate(${desf * 38}) scale(${sc}) translate(${-cx + 0} ${-cy})`} opacity={1 - desf * 0.5}>
        <g transform="translate(1010 -40)"><BoletoRolo h={900} a={a} zera={zera} /></g>
      </g>
      {coracao > 0.01 && <g transform={`translate(${cx} ${cy}) rotate(${(1 - coracao) * -25})`}><CoracaoBol s={1.45 * coracao} a={a} brilho={feliz ? 1 : 0} /></g>}
      {feliz && <Brilhos a={a} pts={[[760, 270, 30], [1280, 300, 26], [1210, 700, 24], [820, 690, 28], [1010, 200, 22]]} />}
      <g filter="url(#t2)">
        <Ov id="ovbol" a={a} k={3} x={OVB} y={1040} s={1.7} ss={[1, resp(a, 2.6, 0.015)]} expr={feliz ? "ri" : alivio ? "feliz" : "medo"} vira={0.45}
          maoE={feliz ? [-40, -108] : [-70, -62]} maoD={feliz ? [40, -108] : [70, -62]} orelha={susto ? 0.4 : 0} reacao={susto && a > T_ZERA0 - 0.7} />
      </g>
      <Gotas a={a} de={C.r9a + 0.35} x={OVB + 90} y={1040 - 300 * 1.7 + 60} dir={-30} n={3} vel={140} dur={0.8} r={9} />
      <Gotas a={a} de={C.r9a + 1.15} x={OVB + 90} y={1040 - 300 * 1.7 + 60} dir={-30} n={3} vel={140} dur={0.8} r={9} />
    </g>
  );
};
const Easing3 = (x: number) => x * x * (3 - 2 * x);

// ================================================================== R9d/e/f: a loja de empréstimo (Salmo 37:21)
const BAG_T = w("R9", "pega") + 0.05; // a bolsa muda de mãos
const SLIP = w("R9", "Calote,") + 0.28;
const EMP = { x: 690, y: 815, s: 1.3 };
const CAL_Y = 1015, CAL_S = 1.3;
const calX = (a: number) => kf(a, [[C.r9d - 0.5, 1330], [C.r9d + 0.9, 960], [BAG_T + 0.5, 960], [BAG_T + 0.95, 975], [C.r9f, 1290], [SLIP - 0.5, 1335], [SLIP, 1585]], lin);
const cenaLoja = (a: number) => {
  const cx = calX(a);
  const andando = a < C.r9d + 0.9 || (a > BAG_T + 0.5 && a < C.r9f) || (a > SLIP - 0.5 && a < SLIP);
  const corre = (a > BAG_T + 0.95 && a < C.r9f) || (a > SLIP - 0.5 && a < SLIP);
  const f = corre ? 15 : 8;
  const bob = andando ? Math.abs(Math.sin(a * f)) * (corre ? 22 : 11) : 0;
  const pegou = a >= BAG_T;
  // queda na casca de banana
  const cyBase = kf(a, [[C.r9f + 0.2, CAL_Y], [SLIP, 955]], lin);
  const voo = a >= SLIP ? arco(a, SLIP, SLIP + 0.42, [1585, 955], [1760, 947], 190) : null;
  const caiu = a >= SLIP + 0.42;
  const rotQ = a < SLIP ? (corre ? 7 : 0) : a < SLIP + 0.42 ? ir(a, SLIP, SLIP + 0.42, 0, -96, lin) : -96 + 2 * Math.sin((a - SLIP) * 9) * Math.exp(-(a - SLIP - 0.42) * 3);
  const cxF = voo ? voo[0] : cx, cyF = voo ? voo[1] : cyBase - bob;
  const olhaTras = a > BAG_T + 0.2 && a < BAG_T + 0.9 ? 0.7 * Math.sign(Math.sin((a - BAG_T) * 6)) : a > C.r9f - 1 && a < SLIP - 0.5 ? 0 : 0;
  // emprestador
  const chega = a > C.r9d + 0.7;
  const oferece = win(a, w("R9", "ímpio") - 0.5, BAG_T + 0.1, 0.2);
  const grita = a > BAG_T + 0.55 && a < C.r9f - 0.1;
  const exprE = a < BAG_T + 0.45 ? (a > w("R9", "chama") ? "sorri" : "calmo") : grita ? "clama" : "sorri";
  const maoE: Pt = a > BAG_T + 0.5 && grita ? [-100, -204] : [-66, -128];
  const maoDE: Pt = [lerp(66, 118, oferece) * 1, lerp(-128, -204, oferece)];
  const emprRot = grita ? 2 * Math.sin(a * 14) : 0;
  const passou = a > C.r9f - 0.1; // carnê
  const ck = ir(a, C.r9f + 0.1, C.r9f + 1.0, 0, 6, lin);
  const marcaT = w("R9", "sim.") - 0.0;
  const carDesce = ir(a, marcaT - 0.2, marcaT, -520, 0, (x) => x * x) + ir(a, marcaT + 0.25, marcaT + 0.7, 0, -600, (x) => x * x);
  return (
    <g>
      <LojaFundo a={a} />
      <g filter="url(#t2)">
        <Ps id="emprest" a={a} k={4} x={EMP.x} y={EMP.y} s={EMP.s} ss={[1, resp(a, 2.3, 0.012)]} rot={emprRot} tunica="#6b8f71" cabelo="#e9e3d6" cabeloTipo="curto" barba="cheia" barbaCor="#e9e3d6" pele={PELE.clara}
          expr={exprE} boca={0.5 + 0.5 * Math.sin(a * 14)} vira={chega ? 0.25 : 0} maoE={maoE} maoD={a > BAG_T + 0.5 && grita ? [120 + Math.sin(a * 16) * 6, -300 + Math.cos(a * 16) * 8] : passou ? [118, -230] : maoDE} />
      </g>
      <Balcao x={480} y={1010} w={760} />
      {!pegou && <g transform="translate(800 748)"><BolsaMoedas s={0.9} a={a} moedas={3} /></g>}
      {pegou && a < BAG_T + 0.25 && <g transform={`translate(${lerp(800, cx - 110, ir(a, BAG_T, BAG_T + 0.22, 0, 1, eo))} 700)`}><BolsaMoedas s={0.9} a={a} moedas={3} /></g>}
      <g filter="url(#t2)">
        <Ps id="calote" a={a} k={6} x={cxF} y={cyF} s={CAL_S} rot={rotQ} ss={[1, a < SLIP ? resp(a, 2.7, 0.012) * (a > BAG_T + 0.9 && !corre ? 0.96 : 1) : 1]}
          tunica="#5b5f73" faixa="#3a3a4a" cabelo="#2c2018" cabeloTipo="curto" barba="curta" pele={PELE.media} cabeca="touca" cabecaCor="#3a3a4a" cabecaCor2="#2b2b38"
          expr={caiu ? "olhos-fechados" : a > w("R9", "ímpio") ? (pegou ? "sorri" : "firme") : "calmo"} vira={a < BAG_T ? -0.6 : olhaTras}
          maoE={pegou && !caiu ? [-70, corre ? -196 + 20 * Math.sin(a * f) : -150] : a > BAG_T - 0.55 ? [-106, -206] : [-66, -128]}
          maoD={corre || (a > SLIP - 0.5 && a < SLIP) ? [70, -150 + 40 * Math.sin(a * f + 3)] : [66, -128]}
          objE={a >= BAG_T + 0.22 && !caiu ? <g transform="translate(-6 8)"><BolsaMoedas s={0.62} a={a} moedas={0} balanca={corre ? 14 * Math.sin(a * f) : 0} /></g> : undefined} />
      </g>
      {a >= SLIP - 0.02 && <g transform="translate(1585 964)"><Banana s={1.25} rot={a > SLIP ? -14 : 0} /></g>}
      <Estrelinhas a={a} de={SLIP + 0.45} ate={SLIP + 1.7} x={1400} y={930} r={90} />
      {a > marcaT - 0.25 && a < marcaT + 0.75 && <g transform={`translate(1480 ${880 + carDesce})`}><CarimboMao s={1.5} /></g>}
      <MarcaPecado a={a} de={marcaT} x={1480} y={918} s={0.5} rot={-9} />
      {/* carnê com ✓ e selo OK (só entra no último plano) */}
      {a >= C.r9f - 0.02 && a < SLIP - 0.4 && (
        <g transform="translate(410 640)">
          <Carne ck={ck} s={0.82} rot={-4 + 1.5 * Math.sin(a * 2)} />
        </g>
      )}
      <Selo a={a} de={w("R9", "não", 4) + 0.04} x={545} y={500} s={0.85} />
      <Velocidade a={a} de={BAG_T + 0.55} ate={C.r9f - 0.1} x={EMP.x + 40} y={EMP.y - 300 * EMP.s} r={50} n={5} abre={90} />
    </g>
  );
};

// ================================================================== PLANOS
const hudQ8 = hudQ(8, I6 + 0.25, TV8);
const hudQ9 = hudQ(9, T.Q9 - 0.12 + 0.25, TV9);
const hudHB = hudET("HB 10:25", w("R8", "Hebreus") + 0.05);
const hudRM = hudET("RM 13:8", w("R9", "Romanos") + 0.05);
const hudSL = hudET("SL 37:21", w("R9", "Salmo") + 0.05);
/** câmera que chega num ponto com um solavanco curto (chicote) em t0 */
const chicote = (t0: number, c0: Cam3, c1: Cam3, dur = 0.3) => (a: number): Cam3 => camEntre(a, t0, t0 + dur, c0, c1, (x) => 1 - Math.pow(1 - x, 3));
const camLoja = (a: number, de: number, ate: number): Cam3 => {
  if (a < C.r9f) return camEntre(a, de, ate, [1.5, 700, 640], [1.5, 640, 640]);
  if (a < SLIP - 0.55) return [1.5, 640, 650];
  return chicote(SLIP - 0.55, [1.5, 640, 650], [1.45, 1300, 720], 0.35)(a);
};

export const PLANOS_6: Plano[] = [
  { de: I6, cam: push(1.0, 1.1, 960, 540, 900, 520), cena: (a) => <V>{cenaQ8(a)}</V>, hud: hudQ8 },
  { de: C.q8b, cam: push(1.08, 1.2, 900, 560, 880, 580), tremor: (a) => tremor(a, [TV8], 14, 0.4), cena: (a) => <V>{cenaQ8(a)}</V>, hud: hudQ8 },
  { de: C.r8a, cam: push(1.0, 1.25, 960, 540, 900, 740), cena: (a) => <V>{cenaIgreja(a)}</V>, hud: hudHB },
  { de: C.r8b, cam: push(2.0, 2.1, 900, 745, 900, 755), cena: (a) => <V>{cenaIgreja(a)}</V>, hud: hudHB },
  { de: C.r8c, cam: push(1.15, 1.3, 760, 580, 740, 610), cena: (a) => <V>{cenaGripe(a)}</V> },
  { de: C.r8d, cam: push(1.0, 1.1, 960, 560, 1040, 580), cena: (a) => <V>{cenaCostume(a)}</V> },
  { de: C.q9a, cam: push(1.0, 1.1, 960, 540, 920, 520), cena: (a) => <V>{cenaQ9(a)}</V>, hud: hudQ9 },
  { de: C.q9b, cam: push(1.08, 1.18, 940, 560, 900, 540), tremor: (a) => tremor(a, [TV9], 14, 0.4), cena: (a) => <V>{cenaQ9(a)}</V>, hud: hudQ9 },
  { de: C.r9a, cam: push(1.0, 1.1, 960, 540, 1000, 520), cena: (a) => <V>{cenaBoleto(a)}</V>, hud: hudRM },
  { de: C.r9b, cam: push(1.55, 1.7, 1010, 330, 1010, 360), cena: (a) => <V>{cenaBoleto(a)}</V>, hud: hudRM },
  { de: C.r9c, cam: push(1.12, 1.25, 1000, 600, 1000, 610), cena: (a) => <V>{cenaBoleto(a)}</V>, hud: hudRM },
  { de: C.r9d, cam: push(1.15, 1.25, 760, 600, 820, 640), cena: (a) => <V>{cenaLoja(a)}</V>, hud: hudSL },
  { de: C.r9e, cam: push(1.25, 1.2, 820, 650, 1120, 700), cena: (a) => <V>{cenaLoja(a)}</V>, hud: hudSL },
  { de: C.r9f, cam: camLoja, cena: (a) => <V>{cenaLoja(a)}</V> },
];

// ================================================================== APOIO
const ap = (bloco: string, palavra: string, txt: string, n = 1, d = 0.1): Ap => ({ t: w(bloco, palavra, n) - d, txt });
export const APOIO_6: Ap[] = [
  ap("Q8", "faltar", "*FALTAR* NO CULTO?"),
  ap("R8", "Depende.", "NA BÍBLIA: *DEPENDE*"),
  ap("R8", "Hebreus", "*NÃO DEIXEMOS* DE CONGREGAR"),
  ap("R8", "congregar,", "*CONGREGAR* É ESTAR JUNTO"),
  ap("R8", "Um", "DOMINGO DE *GRIPE*: SEM PECADO"),
  ap("R8", "Virar", "VIROU COSTUME: *PECADO*"),
  ap("Q9", "dívida", "TER *DÍVIDA* É PECADO?"),
  ap("R9", "Depende.", "NA BÍBLIA: *DEPENDE*"),
  ap("R9", "Romanos", "NÃO DEVA NADA, SÓ *AMOR*"),
  ap("R9", "fiquem", "NADA A *NINGUÉM*"),
  ap("R9", "ser", "SÓ O *AMOR* SE DEVE", 1, 0.2),
  ap("R9", "Salmo", "QUEM NÃO PAGA É *ÍMPIO*"),
  ap("R9", "pega", "PEGAR E *NÃO PAGAR*"),
  ap("R9", "Parcela,", "*PARCELA*: OK · *CALOTE*: NÃO"),
];

// ================================================================== SFX
export const SFX_6: { t: number; sfx: string; forca?: number }[] = [
  { t: I6 + 0.05, sfx: "pop", forca: 0.5 },
  { t: BATE8, sfx: "carimbo", forca: 0.5 },
  { t: (143.75 + DT2), sfx: "passos_corrida", forca: 0.2 },
  { t: PAL8 + 0.02, sfx: "pop", forca: 0.3 },
  { t: TV8, sfx: "carimbo_forte", forca: 1 },
  { t: TV8 + 0.35, sfx: "boing", forca: 0.4 },
  { t: w("R8", "Hebreus"), sfx: "sino", forca: 0.35 },
  { t: w("R8", "congregar,"), sfx: "pop", forca: 0.3 },
  { t: w("R8", "alguns."), sfx: "tum", forca: 0.3 },
  { t: w("R8", "gripe,") + 0.24, sfx: "whoosh", forca: 0.4 },
  { t: NAO8, sfx: "ding", forca: 0.5 },
  { t: C.r8d + 0.05, sfx: "pagina", forca: 0.3 },
  { t: C.r8d + 0.55, sfx: "pagina", forca: 0.3 },
  { t: C.r8d + 1.05, sfx: "pagina", forca: 0.3 },
  { t: BATE_M, sfx: "carimbo", forca: 0.5 },
  { t: C.q9a + 0.03, sfx: "rolo_papel", forca: 0.5 },
  { t: BATE9, sfx: "carimbo", forca: 0.5 },
  { t: PAL9 + 0.02, sfx: "pop", forca: 0.3 },
  { t: TV9, sfx: "carimbo_forte", forca: 1 },
  { t: TV9 + 0.35, sfx: "boing", forca: 0.4 },
  { t: w("R9", "Romanos"), sfx: "pop", forca: 0.3 },
  { t: w("R9", "devendo") + 0.15, sfx: "ding", forca: 0.3 },
  { t: w("R9", "devendo") + 0.55, sfx: "ding", forca: 0.3 },
  { t: w("R9", "devendo") + 0.95, sfx: "ding", forca: 0.3 },
  { t: w("R9", "amor."), sfx: "coral_brilho", forca: 0.5 },
  { t: C.r9d + 0.1, sfx: "porta", forca: 0.35 },
  { t: BAG_T, sfx: "moedas", forca: 0.55 },
  { t: BAG_T + 0.6, sfx: "chicote", forca: 0.3 },
  { t: C.r9f + 0.15, sfx: "ding", forca: 0.3 },
  { t: C.r9f + 0.4, sfx: "ding", forca: 0.3 },
  { t: C.r9f + 0.65, sfx: "ding", forca: 0.3 },
  { t: C.r9f + 0.9, sfx: "selo_cera", forca: 0.4 },
  { t: SLIP - 0.5, sfx: "whoosh", forca: 0.35 },
  { t: SLIP, sfx: "escorrega", forca: 0.6 },
  { t: SLIP + 0.42, sfx: "baque", forca: 0.5 },
  { t: w("R9", "sim."), sfx: "carimbo", forca: 0.5 },
  { t: w("R9", "sim.") + 0.2, sfx: "risadinha", forca: 0.3 },
];
