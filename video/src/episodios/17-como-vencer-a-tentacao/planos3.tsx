// Planos do ep. 17 — PARTE 3 (102,3 → 144,8 s): item 3 "RESPONDE COM A PALAVRA" (Jesus no deserto, Mt 4:4; as três propostas;
// argumento × resposta) e a objeção O1–O2 ("sentir a tentação já é pecado?" → Hb 4:15, "sentir não é cair").
// O HUD (letreiro + rastreador) fica ligado a parte inteira: nada importante em x < 840, y < 300.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, QuadroImpacto, Rastro, SS, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, pisca, Poeira, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Coroa, Livro } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Interroga, pk } from "../07-juizo-final/fx";
import { ET, F, Gloria, H, Ov, OndaVoz, Plano, push, S_ } from "./comum";
import { HaloRolo, JesusDeserto, PedraPao, PortaGrande, RoloEscrito, Tentador17 } from "./elenco2";
import {
  Balanca, Calor, CarimboCartao, CartaoProposta, Cartaz, Diferente, Migalhas, NuvemPensa, Odometro, OndaLuz, PaoMiragem, Pedregulho, Peso,
  RaiosGira, RoloVersiculo, Ronco, RotuloColuna,
} from "./extra3";
import { fala, T, palavra as w } from "./tempos";

const M = {
  tres: T.I3a, responde: w("I3a", "responde"), palavra: w("I3a", "palavra."),
  jesus: T.I3b, quarenta: w("I3b", "quarenta"), dias: w("I3b", "dias"), deserto: w("I3b", "deserto,"), fome: w("I3b", "fome."),
  e: w("I3b", "E"), diabo: w("I3b", "diabo"), propos: w("I3b", "propôs:"), manda: w("I3b", "manda"), pedra: w("I3b", "pedra"), virar: w("I3b", "virar"), pao: w("I3b", "pão."),
  esta: T.J1, escrito: w("J1", "escrito:"), nem: w("J1", "nem"), paoJ: w("J1", "pão"), homem: w("J1", "homem,"), mas: w("J1", "mas"), toda: w("J1", "toda"),
  palavraJ: w("J1", "palavra"), sai: w("J1", "sai"), boca: w("J1", "boca"), deus: w("J1", "Deus."),
  foram: T.I3c, tresC: w("I3c", "três"), propostas: w("I3c", "propostas."), jesusC: w("I3c", "Jesus"), nao: w("I3c", "não"), discutiu: w("I3c", "discutiu"),
  nenhuma: w("I3c", "nenhuma."), respondeu: w("I3c", "Respondeu:"), estaC: w("I3c", "está"), escritoC: w("I3c", "escrito."),
  tentacao: w("I3d", "tentação"), sempre: w("I3d", "sempre"), chega: w("I3d", "chega"), argumento: w("I3d", "argumento."), voce: w("I3d", "Você"),
  chegar: w("I3d", "chegar"), resposta: w("I3d", "resposta."),
  masO: T.O1, pera: w("O1", "pera."), ate: w("O1", "até"), jesusO: w("O1", "Jesus"), tentado: w("O1", "tentado…"), sentir: w("O1", "sentir"),
  tentacaoO: w("O1", "tentação"), ja: w("O1", "já"), pecado: w("O1", "pecado?"),
  naoO: T.O2, hebreus: w("O2", "Hebreus"), quatro: w("O2", "quatro,"), quinze: w("O2", "quinze:"), ele: w("O2", "ele"), tudo: w("O2", "tudo,"),
  masO2: w("O2", "mas"), pecadoO: w("O2", "pecado."), sentirO: w("O2", "Sentir"), naoE: w("O2", "não", 2), cair: w("O2", "cair."),
};

const ease = Easing.out(Easing.cubic);
const CHAO = 990;
type P2 = [number, number];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
/** mão (coord. local de um personagem em x,y,s) que alcança um ponto da tela; esp = espelhado */
const loc = (x: number, y: number, s: number, P: P2, esp = false): P2 => [((P[0] - x) / s) * (esp ? -1 : 1), (P[1] - y) / s];
const lerp2 = (p: P2, q: P2, k: number): P2 => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];

// ------------------------------------------------------------------ atalhos de personagem
type JzP = React.ComponentProps<typeof JesusDeserto> & { a: number; x: number; y: number; s?: number; ss?: [number, number]; rot?: number; k?: number; frente?: React.ReactNode };
/** Jesus no deserto posicionado (pés em x,y) */
const Jz: React.FC<JzP> = ({ a, x, y, s = 1, ss = [1, 1], rot = 0, k = 0, frente, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot}><SS s={ss}><JesusDeserto piscar={pisca(a, k)} {...p} />{frente}</SS></Em>
);
/** Jesus segurando o rolo "ESTÁ ESCRITO" na altura do peito (yR), deixando a boca à mostra para a fala */
const JzRolo: React.FC<JzP & { yR?: number }> = ({ a, x, y, s = 1, ss = [1, 1], rot = 0, k = 0, frente, brilho = 0, abre = 1, ref_, yR = -160, expr = "calmo", ...p }) => {
  const hw = 150 * Math.max(0.08, c01(abre));
  return (
    <Em x={x} y={y} s={s} rot={rot}><SS s={ss}>
      <g transform={`translate(0 ${yR})`}><HaloRolo w={300} brilho={brilho} /></g>
      <JesusDeserto piscar={pisca(a, k)} pose="calmo" expr={expr} {...p} maoE={[-hw, yR + 4]} maoD={[hw, yR + 4]} />
      <g transform={`translate(0 ${yR})`}><RoloEscrito abre={abre} brilho={brilho} w={300} ref_={ref_} halo={false} /></g>
      <circle cx={-hw} cy={yR + 4} r={15} fill={COR.pele} stroke={COR.tinta} strokeWidth={4} />
      <circle cx={hw} cy={yR + 4} r={15} fill={COR.pele} stroke={COR.tinta} strokeWidth={4} />
      {frente}
    </SS></Em>
  );
};
type TzP = React.ComponentProps<typeof Tentador17> & { x: number; y: number; s?: number; ss?: [number, number]; rot?: number; esp?: boolean };
/** Tentador posicionado (ponta do rabo em x,y); esp = olha para a esquerda */
const Tz: React.FC<TzP> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp = true, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}><Tentador17 {...p} /></SS></Em>
);
/** fator de escala da Sombra do Tentador (1.15 interno) */
const TS = 1.15;

/** deserto de sol duro (fundo + brilho do sol + calor) */
const Deserto: React.FC<{ a: number; luz?: number; children?: React.ReactNode; filtro?: string }> = ({ a, luz = 0, children, filtro }) => (
  <>
    <F n="ep5/deserto" style={filtro ? { filter: filtro } : undefined} />
    <S_>
      <Brilho cx={1500} cy={190} rx={420 + 30 * Math.sin(a * 3)} ry={300} cor="#fff1c4" op={0.75} />
      {luz > 0 && <Brilho cx={960} cy={520} rx={1100} ry={640} cor="#fff1c4" op={0.5 * luz} />}
      <Calor a={a} x0={60} x1={1860} y0={760} y1={420} n={10} op={0.32} />
      {children}
    </S_>
  </>
);

/** palavrinhas douradas descendo da glória até o rolo */
const Palavras: React.FC<{ a: number; t0: number; n: number; de: P2; ate: P2 }> = ({ a, t0, n, de, ate }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const ti = t0 + i * 0.34, p = (a - ti) / 1.0;
      if (p <= 0 || p >= 1) return null;
      const [x, y, ang] = arco(a, ti, ti + 1.0, de, ate, 110, Easing.inOut(Easing.quad));
      const fs = 34 + 26 * Math.sin(Math.PI * p);
      return (
        <g key={i} transform={`translate(${x} ${y}) rotate(${ang * 0.15})`} opacity={Math.sin(Math.PI * p)}>
          <ellipse rx={fs * 2.4} ry={fs * 0.9} fill="#fff1c4" opacity={0.6} />
          <text x={0} y={fs * 0.35} textAnchor="middle" fontFamily="Lon" fontSize={fs} fill={COR.ouro} stroke={COR.tinta} strokeWidth={2.2} paintOrder="stroke" letterSpacing={2}>PALAVRA</text>
        </g>
      );
    })}
  </g>
);

// ------------------------------------------------------------------ as três propostas (I3c)
const SetaPula: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round" fill="none">
    <path d="M-30 -70 C30 -50 40 0 10 46" stroke={COR.tinta} strokeWidth={16} strokeDasharray="20 14" />
    <path d="M-30 -70 C30 -50 40 0 10 46" stroke={COR.verm} strokeWidth={8} strokeDasharray="20 14" />
    <path d="M-12 30 L10 56 L34 30" stroke={COR.tinta} strokeWidth={16} />
    <path d="M-12 30 L10 56 L34 30" stroke={COR.verm} strokeWidth={8} />
  </g>
);
const CARTOES = [
  { x: 560, y: 500, rot: -4, t: M.foram, img: "ep5/fundos/deserto.png", titulo: "PEDRA EM PÃO", icone: <PedraPao k={0.55} s={1.25} /> },
  { x: 960, y: 486, rot: 3, t: M.tresC, img: "ep5/fundos/templo.png", titulo: "PULA DAQUI", icone: <SetaPula /> },
  { x: 1360, y: 500, rot: -2, t: M.propostas, img: "ep5/fundos/montanha.png", titulo: "OS REINOS", icone: <Coroa s={1.05} /> },
];
const CARIMBOS = [M.respondeu + 0.1, M.estaC, M.escritoC + 0.15];

const Propostas: React.FC<{ a: number; responde: boolean }> = ({ a, responde }) => {
  const nSt = CARIMBOS.reduce((s, t) => s + mola(a, t, { damping: 12, stiffness: 200 }), 0);
  const batidos = CARIMBOS.filter((t) => a >= t).length;
  const fala1 = a > M.foram && a < M.propostas + 0.6;
  const fala2 = !responde && a > M.jesusC - 0.1;
  const bocaT = fala1 || fala2 ? 0.3 + 0.45 * Math.abs(Math.sin(a * 13)) : undefined;
  const tx = 1700 + 22 * nSt, ts = 1.1 * (1 - 0.12 * nSt);
  const balJ = pk(a, M.nao - 0.05, 0.3);
  const balT = pk(a, M.jesusC - 0.1, 0.3);
  const nega = !responde && a > M.discutiu && a < M.nenhuma + 0.6;
  return (
    <Deserto a={a} filtro="brightness(0.88) saturate(0.85)">
      {CARTOES.map((c, i) => {
        if (a < c.t - 0.02) return null;
        const pousa = c.t + 0.3;
        const [x, y] = arco(a, c.t - 0.02, pousa, [c.x + (i - 1) * 80, -260], [c.x, c.y], 0, Easing.in(Easing.quad));
        const rot = ir(a, c.t, pousa, c.rot - 30 * (i % 2 ? -1 : 1), c.rot, Easing.out(Easing.quad));
        const ss = amassa(a, [pousa], 0.16, 0.3);
        const apaga = c01((a - CARIMBOS[i] - 0.2) / 0.4);
        return (
          <g key={i}>
            <Em x={x} y={y} rot={rot}><SS s={ss} py={150}><CartaoProposta id={`cp3_${i}`} img={c.img} titulo={c.titulo} n={i + 1} apaga={apaga}>{c.icone}</CartaoProposta></SS></Em>
            <Em x={c.x + 6} y={c.y - 10}><CarimboCartao a={a} de={CARIMBOS[i]} rot={c.rot - 12} s={0.74} /></Em>
            <Impacto a={a} de={CARIMBOS[i]} x={c.x} y={c.y - 10} r={170} n={10} />
          </g>
        );
      })}
      {responde ? (
        <JzRolo id="jz3p" a={a} x={320} y={CHAO} s={1.2} k={2} abre={ir(a, M.respondeu - 0.1, M.respondeu + 0.25, 0.1, 1, ease)}
          brilho={ir(a, M.respondeu, M.respondeu + 0.4, 0, 1)} expr="calmo" olho={[12, 0]} />
      ) : (
        <Jz id="jz3p" a={a} x={260} y={CHAO} s={1.25} k={2} pose="calmo" olho={nega ? [12 * Math.sin((a - M.discutiu) * 14), 2] : [12, 0]} />
      )}
      <Tz x={tx} y={CHAO} s={ts} esp a={a} fase={a * 5} expr={batidos > 0 ? "derrotado" : bocaT !== undefined ? "fala" : "falso"} boca={batidos > 0 ? undefined : bocaT}
        maoD={batidos > 0 ? undefined : fala1 ? [170, -190] : [120, -70]} pedra={false} />
      {!responde && (
        <>
          <Balao x={500} y={770} texto="MAS…" k={balJ} tam={56} cauda={[-150, 96]} rot={3} />
          {balJ > 0 && <Xis a={a} de={M.nenhuma} cx={500} cy={760} tam={170} sw={16} />}
          <Balao x={1330} y={790} texto={"MAS SE VOCÊ\nÉ O FILHO…"} k={balT} tam={46} cauda={[250, 110]} rot={-2} />
        </>
      )}
      {responde && <Brilhos a={a} pts={batidos >= 3 ? [[560, 300, 20], [960, 290, 24], [1360, 300, 20], [320, 480, 18]] : []} />}
    </Deserto>
  );
};

// ------------------------------------------------------------------ argumento × resposta (I3d)
const SIN = [
  { txt: "SÓ HOJE!", t: M.tentacao, o: [1150, 800] as P2, haste: 200, rot: -9, h: 87.5, mao: "D" as const },
  { txt: "NINGUÉM\nVAI SABER", t: M.chega, o: [1705, 790] as P2, haste: 230, rot: 9, h: 140, mao: "E" as const },
  { txt: "VOCÊ\nMERECE", t: M.argumento, o: [1430, 640] as P2, haste: 200, rot: -3, h: 140, mao: "" as const },
];
const BATE = [M.chegar + 0.22, M.resposta - 0.02, M.resposta + 0.42];
const LIVRO: P2 = [752, 482];
const ALVO: P2 = [805, 472];
const TX = 1430, TY = CHAO, TSC = 1.2;

const Argumentos: React.FC<{ a: number }> = ({ a }) => {
  const ergue = ir(a, M.chegar - 0.25, M.chegar + 0.1, 0, 1, Easing.out(Easing.back(1.6)));
  const lc: P2 = lerp2([700, 850], LIVRO, ergue);
  const temLivro = a > M.voce - 0.1;
  const kLivro = mola(a, M.voce - 0.1, { damping: 12, stiffness: 200 });
  const flash = BATE.reduce((s, t) => s + (a >= t && a < t + 0.3 ? 1 - (a - t) / 0.3 : 0), 0);
  const brilhoL = c01(ir(a, M.chegar, M.chegar + 0.3, 0, 0.8) + flash * 0.6);
  const OS = 1.55, OX = 560 - 40 * ir(a, M.tentacao, M.argumento + 0.4, 0, 1);
  const ml = loc(OX, CHAO, OS, lc);
  const temor = a < M.chegar;
  const lancados = BATE.filter((t) => a >= t - 0.35).length;
  const derrota = a > BATE[2] + 0.15;
  const lean = balanco(a, BATE.map((t) => t - 0.35), 7, 2.4, 4);
  return (
    <>
      <F n="ep15/quarto" style={{ filter: "brightness(0.5) saturate(0.6) hue-rotate(-12deg)" }} />
      <S_>
        <rect x={-40} y={-40} width={2000} height={1160} fill="#2c2440" opacity={0.25} />
        <Brilho cx={TX} cy={700} rx={520} ry={420} cor="#4a3c5a" op={0.5} mult />
        {/* cartazes seguros (atrás do Tentador) */}
        {SIN.map((c, i) => {
          if (a < c.t - 0.02 || a >= BATE[i] - 0.35) return null;
          const k = mola(a, c.t - 0.02, { damping: 10, stiffness: 200 });
          return <Em key={i} x={c.o[0]} y={c.o[1] + 160 * (1 - k)} rot={c.rot * k + lean * 0.4}><g transform={`scale(${0.4 + 0.6 * k})`}><Cartaz texto={c.txt} haste={c.haste} /></g></Em>;
        })}
        <Tz x={TX} y={TY} s={TSC} rot={-lean} esp a={a} fase={a * 5} expr={derrota ? "derrotado" : lancados > 0 ? "irritado" : "fala"}
          boca={lancados === 0 ? 0.3 + 0.45 * Math.abs(Math.sin(a * 12)) : undefined}
          maoD={derrota ? undefined : a >= SIN[0].t && a < BATE[0] - 0.35 ? loc(TX, TY, TSC * TS, [SIN[0].o[0], SIN[0].o[1] - 10], true) : lancados > 0 && !derrota ? [150, -200] : undefined}
          maoE={derrota ? undefined : a >= SIN[1].t && a < BATE[1] - 0.35 ? loc(TX, TY, TSC * TS, [SIN[1].o[0], SIN[1].o[1] - 10], true) : undefined} pedra={false} />
        {/* cartazes voando até a Bíblia e caindo */}
        {SIN.map((c, i) => {
          const hit = BATE[i], th = hit - 0.35;
          if (a < th || a > hit + 0.9) return null;
          const centro: P2 = [c.o[0], c.o[1] - c.haste - c.h / 2];
          let x: number, y: number, r: number, ss: [number, number] = [1, 1];
          if (a < hit) {
            [x, y] = arco(a, th, hit, centro, ALVO, 90, Easing.in(Easing.quad));
            r = c.rot - 260 * (a - th);
          } else {
            [x, y] = arco(a, hit, hit + 0.9, ALVO, [ALVO[0] + 260 + i * 90, 1300], 150, Easing.in(Easing.quad));
            r = c.rot - 90 + 380 * (a - hit);
            ss = amassa(a, [hit], 0.35, 0.3);
          }
          return <Em key={`v${i}`} x={x} y={y} rot={r}><SS s={ss}><g transform={`translate(0 ${c.h / 2}) scale(0.9)`}><Cartaz texto={c.txt} haste={0} /></g></SS></Em>;
        })}
        {/* a ovelha e a Bíblia levantada como escudo */}
        {ergue > 0.3 && <g transform={`translate(${lc[0]} ${lc[1]})`}><RaiosGira a={a} r0={170} r1={420 + 80 * flash} op={0.55 * brilhoL} achata={0.8} /></g>}
        <Ov a={a} k={1} x={OX} y={CHAO} s={OS} expr={temor ? "nervosa" : a < BATE[2] + 0.2 ? "surpresa" : "feliz"}
          suor={temor} olho={temor ? [18, -8] : [16, -14]} maoE={!temLivro ? [-60, -150] : [ml[0] - 96 * (0.55 + 0.45 * ergue), ml[1] + 24]}
          maoD={!temLivro ? [40, -150] : [ml[0] + 96 * (0.55 + 0.45 * ergue), ml[1] + 24]} />
        {temLivro && <Em x={lc[0]} y={lc[1]} rot={-6 + 3 * flash}><SS s={amassa(a, BATE, 0.08, 0.25)}><Livro aberto={ergue > 0.15 ? 1 : 0} brilho={brilhoL} s={1.1 * (0.6 + 0.4 * kLivro)} /></SS></Em>}
        {BATE.map((t) => <Impacto key={t} a={a} de={t} x={ALVO[0] + 30} y={ALVO[1]} r={110} n={10} />)}
        <QuadroImpacto a={a} t={BATE[0]} x={ALVO[0] + 30} y={ALVO[1]} r={200} />
        <Brilhos a={a} pts={derrota ? [[600, 330, 22], [960, 360, 18], [780, 260, 26]] : []} />
      </S_>
    </>
  );
};

// ------------------------------------------------------------------ papel da objeção (respiro: sem cenário, aguada azul-clara)
const PapelDuvida: React.FC<{ a: number; children?: React.ReactNode }> = ({ a, children }) => (
  <S_>
    <Brilho cx={960} cy={520} rx={1000} ry={600} cor="#d9e4ea" op={0.75} />
    <Brilho cx={1300} cy={420} rx={520} ry={380} cor="#eef3f2" op={0.6} />
    <g stroke={COR.tinta} strokeWidth={2} opacity={0.12}>
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-20 ${260 + i * 86} L1940 ${256 + i * 86 + 6 * Math.sin(i)}`} />)}
    </g>
    <path d={`M-40 ${CHAO + 4} C500 ${CHAO - 8} 1400 ${CHAO + 10} 1960 ${CHAO}`} stroke={COR.tinta} strokeWidth={4} fill="none" opacity={0.5} />
    {children}
  </S_>
);

/** a balança "SENTIR × PECADO?" (O1–O2) */
const CenaBalanca: React.FC<{ a: number }> = ({ a }) => {
  const nao = M.naoO;
  const dt = a - M.sentir;
  const indeciso = a < nao ? 13 * Math.sin(dt * 3.1) * (0.6 + 0.4 * c01(dt / 1.2)) : 13 * Math.sin((nao - M.sentir) * 3.1) * Math.exp(-5 * (a - nao)) * Math.cos((a - nao) * 9);
  const kS = pk(a, M.sentir - 0.05, 0.3), kP = pk(a, M.ja - 0.05, 0.3);
  const voa = a > nao;
  const [px, py, pr] = arco(a, nao + 0.02, nao + 0.6, [1510, 650], [1900, 1250], 160, Easing.in(Easing.quad));
  const kQ = pk(a, M.pecado - 0.05, 0.35);
  const [qx, qy] = voa ? arco(a, nao, nao + 0.55, [1180, 250], [1260, 1300], 60, Easing.in(Easing.quad)) : [1180, 250];
  return (
    <PapelDuvida a={a}>
      <Em x={1180} y={CHAO}>
        <Balanca ang={indeciso}
          esq={kS > 0 ? <g transform={`scale(${kS})`}><Peso texto="SENTIR" fundo="#e4efd8" cor="#4f7a40" /></g> : null}
          dir={kP > 0 && !voa ? <g transform={`scale(${kP})`}><Peso texto="PECADO?" fundo="#f4dcd2" cor={COR.verm} /></g> : null} />
      </Em>
      {voa && a < nao + 0.6 && <Em x={px} y={py} rot={pr * 0.6}><Peso texto="PECADO?" fundo="#f4dcd2" cor={COR.verm} /></Em>}
      {kQ > 0 && qy < 1250 && <Em x={qx} y={qy} rot={voa ? (a - nao) * 300 : 4 * Math.sin(a * 5)}><g transform={`scale(${2 * kQ})`}><Interroga /></g></Em>}
      <Ov a={a} k={2} x={430} y={CHAO} s={1.7} expr={voa ? "surpresa" : "nervosa"} suor={a > M.pecado && !voa} olho={voa ? [20, -6] : [18, -14]}
        maoD={voa ? [70, -190] : [16, -148]} maoE={[-60, -96]} />
      <CarimboGrande texto="NÃO" a={a} de={nao} x={1180} y={560} rot={-8} s={0.95} />
      <QuadroImpacto a={a} t={nao} x={1180} y={560} r={280} />
    </PapelDuvida>
  );
};

// ------------------------------------------------------------------ PLANOS
export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 3 — RESPONDE COM A PALAVRA
  // 1 · "Três: responde com a palavra." — a Bíblia cai do alto, carimbo RESPONDE, e ela se abre brilhando
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 560, 980, 580),
    cena: (a) => {
      const pousa = M.tres + 0.3;
      const [bx, by] = arco(a, M.tres - 0.08, pousa, [960, -300], [960, 690], 0, Easing.in(Easing.quad));
      const ss = amassa(a, [pousa], 0.24, 0.34);
      const abre = a > M.palavra;
      const brilho = ir(a, M.palavra, M.palavra + 0.4, 0, 1);
      const pulo = 46 * Math.sin(Math.PI * c01((a - M.palavra) / 0.45));
      return (
        <>
          <F n="ep5/deserto" style={{ filter: "blur(5px) brightness(0.82) saturate(0.8)" }} />
          <S_>
            <Brilho cx={960} cy={600} rx={720} ry={460} cor="#fff1c4" op={0.35 + 0.4 * brilho} />
            {brilho > 0 && <g transform="translate(960 640)"><RaiosGira a={a} r0={210} r1={620} op={0.6 * brilho} achata={0.75} /></g>}
            <Em x={bx} y={by} rot={ir(a, M.tres - 0.08, pousa, -22, -3)}><SS s={ss} py={150}><Livro aberto={abre ? 1 : 0} brilho={brilho} s={abre ? 1.55 + 0.15 * (1 - mola(a, M.palavra)) : 1.6} /></SS></Em>
            <Poeira a={a} de={pousa} x={960} y={840} s={1.4} />
            <Ov a={a} x={1500} y={CHAO} s={1.5} pulo={pulo} expr={a < pousa ? "feliz" : abre ? "ri" : "surpresa"} olho={[-18, -4]}
              maoE={abre ? [-120, -190] : [-70, -110]} maoD={abre ? [90, -200] : [70, -100]} />
            <Brilhos a={a} pts={abre ? [[700, 470, 22], [1230, 450, 26], [760, 820, 16], [1190, 800, 18]] : []} />
            <CarimboGrande texto="RESPONDE" a={a} de={M.responde} x={1010} y={365} rot={-6} s={0.72} />
            <QuadroImpacto a={a} t={M.responde} x={1010} y={365} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.tres + 0.3, M.responde], 12, 0.35),
  },
  // 2 · "Jesus ficou quarenta dias no deserto, com fome." — sol duro, contador de dias, a barriga ronca
  {
    de: T.I3b - 0.1, cam: (a) => camEntre(a, T.I3b, M.fome + 0.5, [1.0, 1000, 560], [1.12, 920, 600]),
    cena: (a) => {
      const n = ir(a, M.jesus + 0.1, M.dias + 0.35, 1, 40, Easing.out(Easing.cubic));
      const kOd = pk(a, M.jesus, 0.35);
      const resp = Math.sin(a * 2.2) * 0.012;
      const [sx, sy] = amassa(a, [M.fome + 0.05], 0.1, 0.4);
      const kR = c01((a - M.fome + 0.05) / 0.2) * (1 - c01((a - M.fome - 1.0) / 0.3));
      const gota = ((a * 0.8) % 1);
      return (
        <Deserto a={a}>
          <Em x={1300} y={CHAO + 10}><Pedregulho w={300} h={140} /></Em>
          <Jz id="jz3a" a={a} x={860} y={CHAO} s={1.6} ss={[1.03 * sx, (0.95 + resp) * sy]} rot={-1.5} pose="calmo" expr={a > M.fome ? "triste" : "calmo"}
            olho={a > M.fome ? [6, 12] : [0, 8]}
            frente={<>
              <g transform="translate(6 -150)"><Ronco a={a} k={kR} /></g>
              <path d={`M48 ${-352 + gota * 50} q7 12 0 18 q-7 -6 0 -18 z`} fill="#bcd6e6" stroke={COR.tinta} strokeWidth={2.4} opacity={1 - gota} />
              <path d={`M-58 ${-330 + ((gota + 0.5) % 1) * 50} q6 10 0 15 q-6 -5 0 -15 z`} fill="#bcd6e6" stroke={COR.tinta} strokeWidth={2.2} opacity={1 - ((gota + 0.5) % 1)} />
            </>} />
          {kOd > 0 && <Em x={1450} y={470} rot={3 * Math.sin(a * 2)}><g transform={`scale(${kOd})`}><Odometro n={n} tam={120} id="odo3" /></g></Em>}
          <Impacto a={a} de={M.dias + 0.35} x={1450} y={470} r={140} n={10} />
        </Deserto>
      );
    },
    hud: () => <H>{ET("COM FOME", M.fome, 1450, 690, 58, 3, COR.verm)}</H>,
  },
  // 3 · "E o diabo propôs: manda essa pedra virar pão." — o Tentador desliza, oferece a pedra; o pão aparece como miragem
  {
    de: M.e - 0.1,
    cam: (a) => a < M.manda ? camEntre(a, M.e, M.propos + 0.3, [1.06, 1140, 560], [1.0, 960, 540]) : camEntre(a, M.manda, M.pao + 0.3, [1.0, 960, 540], [1.1, 980, 520]),
    cena: (a) => {
      const chega = M.diabo + 0.3;
      const txf = (t: number) => ir(t, M.e - 0.05, chega, 2300, 1330, Easing.out(Easing.cubic));
      const tx = txf(a);
      const [sx, sy] = amassa(a, [chega], 0.18, 0.35);
      const oferece = ir(a, M.manda - 0.15, M.manda + 0.25, 0, 1, Easing.out(Easing.back(1.5)));
      const pedraK = ir(a, M.virar, M.pao + 0.25, 0, 1);
      const fala = a > M.manda - 0.05 && a < M.pao + 0.4 ? 0.25 + 0.5 * Math.abs(Math.sin(a * 14)) : undefined;
      return (
        <Deserto a={a}>
          <Em x={330} y={CHAO + 6}><Pedregulho w={300} h={150} /></Em>
          <Rastro a={a} pos={(t) => [txf(t), 820]} n={6} larg={70} cor="#3b3040" min={80} />
          <Tz x={tx} y={CHAO} s={1.3} ss={[sx, sy]} esp a={a} fase={a * 5} expr={fala !== undefined ? "fala" : "falso"} boca={fala} oferece={oferece} pedraK={pedraK} />
          <Jz id="jz3b" a={a} x={620} y={CHAO} s={1.5} ss={[1.03, 0.95 + Math.sin(a * 2.2) * 0.01]} rot={-1} pose="calmo"
            olho={pedraK > 0.2 ? [10, -10] : a > M.diabo ? [14, 0] : [0, 8]} />
          <Em x={980} y={430}><PaoMiragem a={a} k={pedraK} s={1.05} /></Em>
        </Deserto>
      );
    },
    hud: () => <H>{ET("O TENTADOR", M.diabo + 0.1, 1360, 390, 58, 3)}</H>,
  },
  // 4 · J1 "Está escrito: nem só de pão viverá o homem," — Jesus se ergue, o rolo abre e brilha; a onda de luz empurra o Tentador; a miragem estoura
  {
    de: T.J1 - 0.1,
    cam: (a) => a < M.escrito + 0.2 ? camEntre(a, T.J1 - 0.1, M.escrito, [1.32, 700, 600], [1.38, 680, 590])
      : a < M.escrito + 0.75 ? camEntre(a, M.escrito + 0.2, M.escrito + 0.75, [1.38, 680, 590], [1.0, 960, 540], ease)
        : camEntre(a, M.escrito + 0.75, M.mas, [1.0, 960, 540], [1.06, 920, 550]),
    cena: (a) => {
      const pose = a < M.escrito - 0.06 ? "firme" : "rolo";
      const ergue = ir(a, M.esta - 0.2, M.esta + 0.15, 0.94, 1.0, Easing.out(Easing.back(2)));
      const abre = ir(a, M.escrito - 0.06, M.escrito + 0.3, 0.08, 1, ease);
      const brilho = ir(a, M.escrito + 0.05, M.escrito + 0.45, 0, 1);
      const onda = M.escrito + 0.3, empurra = onda + 0.26;
      const dx = a < empurra ? 0 : 240 * (1 - Math.exp(-6 * (a - empurra))) + 14 * Math.exp(-4 * (a - empurra)) * Math.sin((a - empurra) * 20);
      const estoura = M.paoJ + 0.05;
      const exprT = a < empurra ? "falso" : a < M.homem ? "irritado" : "derrotado";
      const bocaJ = fala("J1", a);
      return (
        <Deserto a={a} luz={brilho * 0.6}>
          <Em x={330} y={CHAO + 6}><Pedregulho w={300} h={150} /></Em>
          <Tz x={1330 + dx} y={CHAO} s={1.3} rot={a > empurra ? 8 * Math.exp(-3 * (a - empurra)) : 0} esp a={a} fase={a * 5} expr={exprT}
            oferece={a < empurra ? 1 : 0} pedraK={a < empurra ? 1 : 0} pedra={a < empurra} />
          {a < estoura && <Em x={980} y={430}><PaoMiragem a={a} k={1 - 0.3 * c01((a - empurra) / 0.3)} s={1.05} /></Em>}
          <Em x={980} y={430}><Migalhas dt={a - estoura} n={16} s={1.1} /></Em>
          <Impacto a={a} de={estoura} x={980} y={430} r={130} n={12} />
          {pose === "firme"
            ? <Jz id="jz3c" a={a} x={620} y={CHAO} s={1.5} ss={[1, ergue]} pose="firme" expr="fala" boca={bocaJ} olho={[12, -2]} />
            : <JzRolo id="jz3c" a={a} x={620} y={CHAO} s={1.5} abre={abre} brilho={brilho} ref_="DT 8:3" expr="fala" boca={bocaJ} olho={[12, 0]} />}
          <Em x={620} y={CHAO - 160 * 1.5}><OndaLuz dt={a - onda} r={1200} dur={0.85} /></Em>
          <Brilhos a={a} pts={brilho > 0.5 ? [[420, 560, 20], [820, 540, 24], [600, 380, 18]] : []} />
        </Deserto>
      );
    },
    tremor: (a) => tremor(a, [M.escrito + 0.56, M.paoJ + 0.05], 12, 0.35),
    hud: () => <H><Carimbo texto="MT 4:4" de={Math.round(M.nem * 30)} /></H>,
  },
  // 5 · "…mas de toda palavra que sai da boca de Deus." — close em Jesus com o rolo; a palavra desce da glória; o Tentador some
  {
    de: M.mas - 0.12, cam: push(1.0, 1.07, 900, 560, 940, 540),
    cena: (a) => {
      const sai = ir(a, M.boca - 0.1, M.deus + 0.5, 0, 1, Easing.in(Easing.quad));
      const pulso = c01(1 - Math.abs(a - M.deus - 0.15) / 0.5);
      return (
        <Deserto a={a} luz={0.6} filtro="brightness(1.04) saturate(0.9)">
          <Gloria a={a} x={1500} y={250} r={140} pulso={pulso} />
          <OndaVoz a={a} x={1500} y={250} ts={[M.toda, M.palavraJ, M.sai, M.boca, M.deus]} r={170} />
          <Tz x={1700 + 700 * sai} y={895} s={0.9 * (1 - 0.3 * sai)} esp a={a} fase={a * 5} expr="derrotado" pedra={false} />
          <JzRolo id="jz3d" a={a} x={720} y={1150} s={1.95} k={1} yR={-168} abre={1} brilho={0.9 + 0.1 * Math.sin(a * 6)} ref_="DT 8:3" expr="fala" boca={fala("J1", a)}
            olho={a > M.sai ? [10, -10] : [6, -2]} />
          <Palavras a={a} t0={M.toda - 0.2} n={6} de={[1480, 300]} ate={[800, 820]} />
          <Brilhos a={a} pts={[[420, 660, 18], [1060, 640, 22], [1280, 420, 18], [1720, 420, 22]]} />
        </Deserto>
      );
    },
    hud: () => <H><Carimbo texto="MT 4:4" de={0} /></H>,
  },
  // 6 · "Foram três propostas. Jesus não discutiu nenhuma." — três cartões caem; o Tentador argumenta; o "MAS…" de Jesus é riscado
  {
    de: T.I3c - 0.12, cam: (a) => camEntre(a, T.I3c, M.propostas + 0.4, [1.1, 960, 520], [1.0, 960, 540]),
    cena: (a) => <Propostas a={a} responde={false} />,
  },
  // 7 · "Respondeu: está escrito." — Jesus ergue o rolo; ESTÁ ESCRITO carimba os três; o Tentador murcha a cada batida
  {
    de: M.respondeu - 0.12, cam: push(1.0, 1.06, 960, 540, 940, 520),
    cena: (a) => <Propostas a={a} responde />,
    tremor: (a) => tremor(a, CARIMBOS, 9, 0.3),
  },
  // 8 · "A tentação sempre chega com argumento." — a sombra levanta cartazes: SÓ HOJE / NINGUÉM VAI SABER / VOCÊ MERECE
  {
    de: T.I3d - 0.12, cam: (a) => camEntre(a, T.I3d, M.argumento + 0.4, [1.0, 1100, 560], [1.06, 1040, 560]),
    cena: (a) => <Argumentos a={a} />,
    hud: () => <H>{ET("ARGUMENTOS", M.sempre, 560, 430, 54, -3, COR.verm)}</H>,
  },
  // 9 · "Você precisa chegar com a resposta." — a ovelha ergue a Bíblia aberta; os cartazes batem e caem
  {
    de: M.voce - 0.12, cam: (a) => camEntre(a, M.voce, M.chegar + 0.4, [1.0, 1000, 560], [1.08, 900, 580]),
    cena: (a) => <Argumentos a={a} />,
    tremor: (a) => tremor(a, BATE, 10, 0.3),
    hud: () => <H>{ET("A RESPOSTA", M.resposta + 0.1, 1290, 250, 62, -3, COR.verm)}</H>,
  },
  // ================================================================ OBJEÇÃO — respiro: papel claro, a ovelha pensando
  // 10 · "Mas pera. Se até Jesus foi tentado…" — PERA! e a nuvem de pensamento com Jesus e o Tentador no deserto
  {
    de: T.O1 - 0.12, virada: true, cam: push(1.05, 1.0, 960, 560),
    cena: (a) => {
      const kPera = pk(a, M.pera - 0.05, 0.3) * (1 - c01((a - M.ate - 0.1) / 0.25));
      const ergue = ir(a, M.pera - 0.15, M.pera + 0.1, 0, 1, Easing.out(Easing.back(2)));
      const pensa = a > M.ate - 0.1;
      const kN = pk(a, M.jesusO - 0.35, 0.45);
      const mD: P2 = pensa ? [16, -148] : lerp2([70, -100], [110, -270], ergue);
      const tremeT = a > M.tentado ? Math.sin(a * 40) * 3 : 0;
      return (
        <PapelDuvida a={a}>
          <Ov a={a} k={3} x={620} y={CHAO} s={1.85} expr={pensa ? "nervosa" : "surpresa"} olho={pensa ? [16, -12] : [10, -6]} maoD={mD} maoE={[-70, -96]}
            ss={amassa(a, [M.pera], 0.08, 0.3)} />
          <Balao x={900} y={360} texto="PERA!" k={kPera} tam={64} cauda={[-150, 150]} rot={-4} />
          <Em x={1340} y={480}>
            <NuvemPensa rx={380} ry={250} cauda={[-560, 210]} k={kN} id="pensa3">
              <rect x={-420} y={-280} width={840} height={560} fill="#eedcb0" />
              <Brilho cx={150} cy={-150} rx={220} ry={160} cor="#fff1c4" op={0.8} />
              <path d="M-420 60 C-200 30 100 50 420 30 L420 300 L-420 300 Z" fill="#e2c48e" stroke={COR.tinta} strokeWidth={4} />
              <circle cx={190} cy={-150} r={36} fill="#f6d77a" stroke={COR.tinta} strokeWidth={4} />
              <Jz id="jz3pn" a={a} x={-130} y={200} s={0.62} k={3} pose={a > M.tentado ? "firme" : "calmo"} olho={[12, 0]} />
              <Tz x={150 + tremeT} y={205} s={0.56} esp a={a} fase={a * 5} expr="falso" oferece={1} pedraK={0.5 + 0.5 * Math.sin(a * 3)} />
              {a > M.tentado && <g stroke={COR.tinta} strokeWidth={5} strokeLinecap="round"><path d="M10 -90 l14 -26 M-2 -70 l-24 -14 M30 -64 l26 -6" /></g>}
            </NuvemPensa>
          </Em>
        </PapelDuvida>
      );
    },
    hud: () => <H>{ET("TENTADO?", M.tentado, 1340, 820, 56, 3, COR.verm)}</H>,
  },
  // 11 · "sentir a tentação já é pecado?" — a balança SENTIR × PECADO? indecisa; "?" gigante
  {
    de: M.sentir - 0.12, cam: (a) => camEntre(a, M.sentir, M.pecado + 0.6, [1.0, 900, 560], [1.07, 1000, 540]),
    cena: (a) => <CenaBalanca a={a} />,
  },
  // 12 · "Não." — carimbo NÃO; o PECADO? e o "?" saem voando
  {
    de: T.O2 - 0.1, cam: (a) => camEntre(a, T.O2 - 0.1, M.hebreus, [1.07, 1000, 540], [1.0, 960, 540]),
    cena: (a) => <CenaBalanca a={a} />,
    tremor: (a) => tremor(a, [M.naoO], 16, 0.4),
  },
  // 13 · "Hebreus quatro, quinze: ele foi tentado em tudo, mas sem pecado." — o rolo abre; "SEM PECADO" sublinhado
  {
    de: M.hebreus - 0.12,
    cam: (a) => a < M.masO2 - 0.1 ? camEntre(a, M.hebreus, M.ele, [1.0, 960, 540], [1.04, 920, 550]) : camEntre(a, M.masO2 - 0.1, M.pecadoO + 0.4, [1.04, 920, 550], [1.1, 880, 600], ease),
    cena: (a) => {
      const abre = ir(a, M.hebreus - 0.08, M.hebreus + 0.4, 0.06, 1, ease);
      const mostra = a < M.masO2 - 0.05 ? ir(a, M.ele - 0.05, M.tudo + 0.35, 0, 2) : 2 + ir(a, M.masO2 - 0.05, M.pecadoO + 0.3, 0, 1);
      const sub = ir(a, M.pecadoO + 0.1, M.pecadoO + 0.45, 0, 1);
      const sorri = a > M.pecadoO;
      return (
        <>
          <F n="ep8/escrivaninha" style={{ filter: "blur(5px) brightness(0.78) saturate(0.85)" }} />
          <S_>
            <Brilho cx={860} cy={580} rx={820} ry={480} cor="#fff1c4" op={0.4} />
            <Em x={830} y={590} rot={-0.8}><g transform={`scale(${abre} 1)`}>
              <RoloVersiculo titulo="HEBREUS 4:15" w={1080} fs={66} dy={94} mostra={mostra} sub={[2, 290, sub]}
                linhas={[{ t: "“…FOI TENTADO EM TUDO," }, { t: "COMO NÓS," }, { t: "MAS SEM PECADO.”", cor: COR.verm }]} />
            </g></Em>
            <Jz id="jz3hb" a={a} x={1570} y={CHAO} s={1.38} k={4} pose="calmo" expr={sorri ? "sorriso" : "calmo"} olho={[-14, 2]}
              maoE={a > M.ele ? [-112, -196] : [-70, -110]} />
            <Brilhos a={a} pts={sorri ? [[1460, 470, 18], [1800, 520, 20]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="HB 4:15" de={Math.round(M.quatro * 30)} /></H>,
  },
  // 14 · "Sentir não é cair." — duas colunas: a porta tremendo (SENTIR ✔) ≠ a porta sendo aberta (CAIR ✘)
  {
    de: M.sentirO - 0.12, cam: push(1.0, 1.05, 960, 560, 980, 560),
    cena: (a) => {
      const kS = pk(a, M.sentirO, 0.35), kD = pk(a, M.naoE - 0.05, 0.35), kC = pk(a, M.cair - 0.05, 0.35);
      const ab = ir(a, M.naoE + 0.05, M.cair + 0.15, 0, 0.62, Easing.inOut(Easing.quad));
      const DX = 1400, DY = 965, DS = 0.72, W = 300, HH = 520;
      const fl = W * (1 - 0.86 * ab);
      const anel: P2 = [DX + (-W / 2 + fl * 0.84) * DS, DY - HH * 0.48 * DS];
      const OX = 1660, OS = 0.98;
      const cai = ir(a, M.cair, M.cair + 0.4, 0, 1, Easing.in(Easing.quad));
      return (
        <PapelDuvida a={a}>
          <Brilho cx={500} cy={600} rx={460} ry={440} cor="#d7e8c6" op={0.8 * kS} />
          <Brilho cx={1420} cy={600} rx={460} ry={440} cor="#f1cfc2" op={0.8 * kC} />
          {/* SENTIR: a sombra bate do outro lado, a porta treme, a ovelha não abre */}
          <Em x={520} y={DY} s={DS}><PortaGrande treme={1} a={a} fresta={1} tranca={1} /></Em>
          <Ov a={a} k={5} x={250} y={CHAO} s={0.98} expr="doce" olho={[16, -4]} maoE={[-70, -96]} maoD={[60, -100]} />
          <Em x={500} y={380}><RotuloColuna texto="SENTIR" ok k={kS} /></Em>
          {/* CAIR: a mão abre a porta */}
          <Em x={DX} y={DY} s={DS}>
            <PortaGrande aberta={ab} a={a} />
            {ab > 0.2 && <g opacity={c01((ab - 0.2) / 0.2)}><ellipse cx={96} cy={-270} rx={14} ry={9} fill="#f3df72" stroke={COR.tinta} strokeWidth={3} /><ellipse cx={136} cy={-266} rx={12} ry={8} fill="#f3df72" stroke={COR.tinta} strokeWidth={3} /></g>}
          </Em>
          <Ov a={a} k={6} x={OX - 60 * cai} y={CHAO} s={OS} rot={-16 * cai} esp expr={cai > 0.2 ? "surpresa" : "nervosa"} olho={[14, -4]}
            maoD={loc(OX - 60 * cai, CHAO, OS, anel, true)} maoE={[-70, -110]} />
          <Em x={1420} y={380}><RotuloColuna texto="CAIR" ok={false} k={kC} /></Em>
          {kD > 0 && <Em x={960} y={640} rot={4}><Diferente s={kD} /></Em>}
        </PapelDuvida>
      );
    },
  },
];

/** texto de apoio da parte 3 (≤ 38 caracteres, *destaque* em vermelho) */
export const APOIO_3: Ap[] = [
  { t: T.I3a, txt: "3: RESPONDE COM *A PALAVRA*" },
  { t: T.I3b - 0.05, txt: "40 DIAS NO DESERTO, *COM FOME*" },
  { t: M.e - 0.05, txt: "“MANDA ESSA PEDRA *VIRAR PÃO*”" },
  { t: T.J1 - 0.05, txt: "“*ESTÁ ESCRITO*…”" },
  { t: M.nem - 0.05, txt: "“NEM SÓ DE *PÃO* VIVERÁ O HOMEM…”" },
  { t: M.mas - 0.05, txt: "“…MAS DE TODA *PALAVRA* DE DEUS”" },
  { t: T.I3c - 0.05, txt: "FORAM *3 PROPOSTAS*" },
  { t: M.jesusC - 0.05, txt: "JESUS *NÃO DISCUTIU*" },
  { t: M.respondeu - 0.05, txt: "RESPONDEU: *ESTÁ ESCRITO*" },
  { t: T.I3d - 0.05, txt: "A TENTAÇÃO CHEGA COM *ARGUMENTO*" },
  { t: M.voce - 0.05, txt: "CHEGA COM A *RESPOSTA*" },
  { t: T.O1, txt: "MAS PERA… *JESUS FOI TENTADO*?" },
  { t: M.sentir - 0.05, txt: "SENTIR A TENTAÇÃO *É PECADO*?" },
  { t: T.O2 - 0.05, txt: "*NÃO.* HEBREUS 4:15" },
  { t: M.ele - 0.05, txt: "TENTADO EM TUDO, *SEM PECADO*" },
  { t: M.sentirO - 0.05, txt: "SENTIR NÃO É *CAIR*" },
];

/** o item 3 acende no carimbo "RESPONDE" */
export const ACENDE3: number[] = [M.responde];

/** marcas para lista de sons e stills */
export const M3_17 = M;
