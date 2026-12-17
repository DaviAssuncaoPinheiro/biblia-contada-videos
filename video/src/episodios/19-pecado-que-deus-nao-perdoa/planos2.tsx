// Ep. 19 — PARTE 2 (14,45 → 35,27): item 1 "DEUS PERDOA QUASE TUDO" (decupagem: claude/roteiro-19-pecado-que-deus-nao-perdoa.md).
//  1  "Um: Deus perdoa quase tudo."  montanha de papéis de pecado no campo; a luz de Deus abre; chuva de carimbos PERDOADO;
//                                    em "tudo" o carimbo grande bate no topo e a montanha inteira fica verde (menos um papel escuro lá embaixo)
//  2  "Jesus disse:"                 Jesus ensinando no campo; a multidão sentada olhando pra ele (a ovelha no meio)
//  3  "Todo pecado e"                os papéis sobem da multidão e os carimbos batem um a um no ar (cascata)
//  4  "blasfêmia será perdoado"      close: até o papel BLASFÊMIA é carimbado (hit-stop, estouro)
//  5  "aos homens."                  chove PERDOADO sobre a multidão em festa; um papel escuro cai junto
//  6  "Mas a blasfêmia contra o Espírito"  tudo congela e fica cinza; só o papel escuro vem pra frente e se escreve
//  7  "não será perdoada."           o carimbo bate e QUICA (clank, faísca, hit-stop) duas vezes; o cabo racha · MT 12:31
//  8–10 Pedro / Paulo / Davi        galeria dos perdoados (extra2_galeria.tsx): a câmera entra em cada quadro, recua, carimbo cada vez maior
//  11 "Menos um."                    corte seco: a galeria cinza; só o papel escuro em cor, o carimbo pairando em cima, tremendo
import React from "react";
import { Easing } from "remotion";
import { Carimbo, COR } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { ANA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Cam3, camEntre, Em, Impacto, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { Jesus18, JOAO18, MAE18, PessoaSentada, TIAGO18, TRABALHADOR18, VELHO18 } from "../18-ansiedade-falta-de-fe/elenco";
import { boca, F, Gloria, H, Ov, Plano } from "./comum";
import { CarimboMao, MarcaCarimbo, PapelPecado, VERDE } from "./elenco";
import { carimbada, Confete19, Faiscas19, Halo19, Onoma, PapelEscuro, rnd } from "./extra2_pecas";
import { CAM_QUADRO, G, Mural } from "./extra2_galeria";
import { palavra, T, WORDS } from "./tempos";

type Pt = [number, number];
const w = (b: string, t: string, n = 1) => { try { return palavra(b, t, n); } catch { return T[b]; } };
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const suave = (x: number) => { const t = c01(x); return t * t * (3 - 2 * t); };
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;

const M = {
  inicio: T.I1a, deus: w("I1a", "Deus"), perdoa: w("I1a", "perdoa"), quase: w("I1a", "quase"), tudo: w("I1a", "tudo"),
  jesus: w("I1a", "Jesus"), disse: w("I1a", "disse"),
  todo: T.J1, pecado: w("J1", "pecado"), blas1: w("J1", "blasfêmia", 1), sera1: w("J1", "será", 1), perdoado: w("J1", "perdoado"),
  aos: w("J1", "aos"), homens: w("J1", "homens"), mas: w("J1", "Mas"), blas2: w("J1", "blasfêmia", 2), contra: w("J1", "contra"),
  espirito: w("J1", "Espírito"), nao: w("J1", "não"), sera2: w("J1", "será", 2), perdoada: w("J1", "perdoada"),
  menos: T.I1c, um: w("I1c", "um"),
};
const FIM = T.P1 - 0.1; // a parte 3 começa em T.P1 (congela o último quadro daqui)
/** começos de palavra da voz de Jesus (anéis de voz) */
const VOZ_J = WORDS.words.filter((x) => x.block === "J1").map((x) => x.start);

// ================================================================== 1 · a montanha de papéis
const NOMES = ["MENTIRA", "INVEJA", "ÓDIO", "ROUBO", "ORGULHO", "RAIVA", "FOFOCA", "GULA", "PREGUIÇA", "COBIÇA", "TRAIÇÃO", "VINGANÇA", "CIÚME",
  "MALDADE", "IRA", "VÍCIO", "AMARGURA", "LUXÚRIA", "IDOLATRIA", "BRIGA", "ENGANO", "AVAREZA", "HIPOCRISIA", "FURTO", "MÁGOA", "PALAVRÃO"];
type Folha = { x: number; y: number; r: number; txt: string; s: number; tm: number; escuro?: boolean };
const LINHAS: [number, number[]][] = [
  [452, [905, 1045]], [560, [770, 910, 1050, 1185]], [668, [650, 795, 945, 1090, 1240]],
  [776, [545, 690, 835, 985, 1135, 1285, 1420]], [884, [460, 605, 755, 905, 1055, 1205, 1355, 1495]],
];
/** golpes visíveis (carimbo de mão) e em quem batem: [instante, linha, coluna] */
const GOLPES: [number, number, number][] = [
  [M.perdoa, 1, 1], [M.perdoa + 0.19, 2, 3], [M.perdoa + 0.36, 3, 1], [M.quase, 1, 3], [M.quase + 0.11, 4, 5], [M.quase + 0.22, 2, 0], [M.quase + 0.3, 3, 4],
];
const T_TUDO = M.tudo + 0.02;
const ESCURO_POS: [number, number] = [3, 5];
const PILHA: Folha[] = (() => {
  const r = rnd(11);
  const l: Folha[] = [];
  let n = 0;
  LINHAS.forEach(([y, xs], li) => xs.forEach((x, ci) => {
    const g = GOLPES.find((gg) => gg[1] === li && gg[2] === ci);
    const escuro = li === ESCURO_POS[0] && ci === ESCURO_POS[1];
    l.push({ x: x + (r() - 0.5) * 34 + (escuro ? 10 : 0), y: y + (r() - 0.5) * 30 + (escuro ? 46 : 0), r: escuro ? 24 : (r() - 0.5) * 46, txt: escuro ? "" : NOMES[n++ % NOMES.length], s: 0.5 + r() * 0.06, escuro,
      tm: escuro ? 99 : g ? g[0] : T_TUDO + 0.06 + (li === 0 ? 0 : li * 0.045) + r() * 0.04 });
  }));
  return l;
})();
const TOPO: Pt = [975, 470];

const cenaMontanha = (a: number) => {
  const kd = k01(a, M.deus - 0.05, M.deus + 0.35);
  const pul = GOLPES.reduce((s, g) => s + (a > g[0] ? Math.exp(-8 * (a - g[0])) : 0), 0) + (a > T_TUDO ? 2 * Math.exp(-5 * (a - T_TUDO)) : 0);
  const pulo = a > T_TUDO + 0.05 ? Math.max(0, Math.sin(Math.PI * k01(a, T_TUDO + 0.05, T_TUDO + 0.5))) * 60 : 0;
  const ri = a > T_TUDO;
  const [osx, osy] = amassa(a, [GOLPES[0][0], T_TUDO + 0.5], 0.14, 0.3);
  return (
    <>
      <F n="ep14/ceuClaro" />
      <H>
        {/* a luz de Deus abrindo lá em cima */}
        <g opacity={kd}>
          <Halo19 id="m1h" x={960} y={-60} rx={900} ry={520} cor="#ffe9a8" op={0.75 + 0.2 * Math.min(1, pul)} />
          <Gloria a={a} x={960} y={-150} r={250} pulso={Math.min(1, pul)} />
        </g>
        {/* a pilha */}
        <V>
          {PILHA.map((p, i) => {
            const [sx, sy] = amassa(a, [p.tm], 0.14, 0.26);
            const trem = p.escuro && a > T_TUDO ? Math.sin(a * 40) * 1.2 : 0;
            return (
              <g key={i} transform={`translate(${p.x + trem} ${p.y}) rotate(${p.r}) scale(${(p.s * sx).toFixed(3)} ${(p.s * sy).toFixed(3)})`}>
                <PapelPecado texto={p.txt} escuro={p.escuro} />
              </g>
            );
          })}
          {/* as marcas PERDOADO por cima de tudo (a chuva de PERDOADO) */}
          {PILHA.map((p, i) => {
            if (p.escuro || a < p.tm) return null;
            const k = 0.55 + 0.45 * k01(a, p.tm, p.tm + 0.09);
            return <g key={i} transform={`translate(${p.x} ${p.y + 6}) rotate(${p.r * 0.6 - 6}) scale(${p.s})`}><MarcaCarimbo texto="PERDOADO" k={k} tam={0.44} rot={0} /></g>;
          })}
          {/* o carimbo grande do "tudo" deixa a marca no topo */}
          {a >= T_TUDO && <g transform={`translate(${TOPO[0]} ${TOPO[1] + 30})`}><MarcaGrande a={a} t={T_TUDO} /></g>}
        </V>
        {/* carimbos de mão chovendo da luz */}
        <V>
          {GOLPES.map(([t, li, ci], i) => {
            const p = PILHA.find((_, j) => j === idx(li, ci))!;
            const off = carimbada(a, t, { chega: 0.36, alto: 170, longe: 900, fica: 0.08, sai: 0.32 });
            if (off <= -899) return null;
            const ox = p.x, oy = p.y + 6;
            return <g key={i} transform={`translate(${ox} ${oy + off}) rotate(${p.r * 0.6 - 6}) scale(0.44)`}><CarimboMao /></g>;
          })}
          {(() => {
            const off = carimbada(a, T_TUDO, { chega: 0.4, alto: 260, longe: 1300, fica: 0.16, sai: 0.5 });
            if (off <= -1299) return null;
            const [sx, sy] = amassa(a, [T_TUDO], 0.18, 0.3);
            return <g transform={`translate(${TOPO[0]} ${TOPO[1] + 30 + off}) rotate(-8) scale(${(1.45 * sx).toFixed(3)} ${(1.45 * sy).toFixed(3)})`}><CarimboMao /></g>;
          })()}
        </V>
        {GOLPES.map(([t, li, ci], i) => { const p = PILHA[idx(li, ci)]; return <Impacto key={i} a={a} de={t + 0.01} x={p.x} y={p.y + 30} r={70} n={8} />; })}
        <QuadroImpacto a={a} t={T_TUDO} x={TOPO[0]} y={TOPO[1] + 30} r={330} />
        <Impacto a={a} de={T_TUDO + 0.04} x={TOPO[0]} y={TOPO[1] + 30} r={260} n={14} />
        <Confete19 a={a} t={T_TUDO + 0.08} x={960} y={560} w={1100} n={40} seed={5} />
        {a > T_TUDO + 0.1 && <Brilhos a={a} cor="#fff4c8" pts={[[560, 520, 20], [1390, 480, 16], [700, 360, 14], [1250, 330, 18], [980, 300, 12]]} />}
        {/* a ovelha olhando a montanha */}
        <V>
          <Ov a={a} k={3} x={1700} y={1062} s={1.45} ss={[osx, osy]} pulo={pulo / 1.45} expr={ri ? "ri" : a > GOLPES[0][0] ? "surpresa" : "feliz"} olho={[-22, -16]}
            reacao={a > GOLPES[0][0] && a < GOLPES[0][0] + 0.5} maoD={ri ? [96, -160] : [70, -62]} maoE={ri ? [-96, -160] : [-44, -150]} />
        </V>
      </H>
    </>
  );
};
const idx = (li: number, ci: number) => LINHAS.slice(0, li).reduce((s, [, xs]) => s + xs.length, 0) + ci;
/** a marca grande do "tudo" (entra grande e assenta) */
const MarcaGrande: React.FC<{ a: number; t: number }> = ({ a, t }) => <MarcaGrandeTxt k={0.5 + 0.5 * k01(a, t, t + 0.1)} />;
const MarcaGrandeTxt: React.FC<{ k: number }> = ({ k }) => {
  const s = 1 + 0.5 * (1 - k);
  return (
    <g transform={`rotate(-8) scale(${s.toFixed(3)})`} opacity={Math.min(1, k * 2)}>
      <path d="M-300 -66 L300 -72 L306 66 L-306 72 Z" fill={COR.papelClaro} opacity={0.82} />
      <path d="M-300 -66 L300 -72 L306 66 L-306 72 Z" fill="none" stroke={VERDE} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-282 -50 L282 -55 L288 50 L-288 55 Z" fill="none" stroke={VERDE} strokeWidth={4} />
      <text x={0} y={34} fontFamily="Lon" fontSize={100} fill={VERDE} textAnchor="middle" letterSpacing={6}>PERDOADO</text>
    </g>
  );
};

// ================================================================== 2/3/5 · Jesus e a multidão no campo
const JX = 1420, JY = 905, JS = 1.7;
const BOCA_J: Pt = [JX - 10, JY - 266 * JS];
type Gente = { x: number; y: number; s: number; pre: object; k: number };
const GENTE: Gente[] = [
  { x: 150, y: 792, s: 0.8, pre: VELHO18, k: 1 }, { x: 360, y: 800, s: 0.8, pre: ANA2, k: 2 }, { x: 575, y: 795, s: 0.8, pre: TRABALHADOR18, k: 3 },
  { x: 235, y: 1012, s: 1.02, pre: MAE18, k: 4 }, { x: 505, y: 1020, s: 1.02, pre: TIAGO18, k: 5 }, { x: 775, y: 1015, s: 1.02, pre: JOAO18, k: 6 },
];
/** papéis carimbados caindo sobre a multidão ("aos homens") */
const CHUVA = (() => {
  const r = rnd(21);
  return Array.from({ length: 16 }, (_, i) => ({ x: 80 + i * 72 + (r() - 0.5) * 50, t0: M.aos - 0.3 + r() * 0.35, v: 520 + r() * 260, fase: r() * 6, s: 0.32 + r() * 0.1, txt: NOMES[(i * 5) % NOMES.length] }));
})();
const ESC_X = 1120, ESC_T0 = M.aos - 0.25, ESC_V = 300;
const posEscuro = (a: number): [number, number, number] => {
  const dt = Math.max(0, a - ESC_T0);
  return [ESC_X + Math.sin(dt * 3.2) * 46, -160 + dt * ESC_V, Math.sin(dt * 3.2 + 1) * 16];
};

const Multidao: React.FC<{ a: number; festa?: number; semEscuro?: boolean; papeis?: boolean }> = ({ a, festa = 0, semEscuro, papeis }) => (
  <g>
    {GENTE.map((g, i) => {
      const f = festa > 0 ? suave(k01(a, M.aos + 0.06 * i, M.aos + 0.06 * i + 0.3)) * festa : 0;
      const pulo = f > 0 ? Math.abs(Math.sin((a - M.aos) * 9 + i)) * 10 * f : 0;
      return (
        <React.Fragment key={i}>
        {i === 3 && <OvelhaMultidao a={a} festa={festa} />}
        <Em x={g.x} y={g.y - pulo} s={g.s}>
          <PessoaSentada id={`gm${i}`} {...(g.pre as object)} assento={i < 3 ? "nenhum" : "rocha"} expr={f > 0.5 ? "sorri" : "calmo"} vira={0.55} piscar={pisca(a, g.k)}
            maoE={f > 0 ? [lerp(-30, -110, f), lerp(-150, -300, f)] : [-30, -150]} maoD={f > 0 ? [lerp(30, 110, f), lerp(-150, -300, f)] : [30, -150]} />
        </Em>
        </React.Fragment>
      );
    })}
    {papeis && CHUVA.map((p, i) => {
      const dt = a - p.t0;
      if (dt < 0) return null;
      const y = -120 + dt * p.v;
      if (y > 1200) return null;
      return <g key={i} transform={`translate(${p.x + Math.sin(dt * 3 + p.fase) * 40} ${y}) rotate(${Math.sin(dt * 2.6 + p.fase) * 26}) scale(${p.s})`}><PapelPecado texto={p.txt} marca="PERDOADO" k={1} /></g>;
    })}
    {papeis && !semEscuro && (() => { const [x, y, r] = posEscuro(a); return <g transform={`translate(${x} ${y}) rotate(${r}) scale(0.42)`}><PapelPecado texto="" escuro /></g>; })()}
  </g>
);
const OvelhaMultidao: React.FC<{ a: number; festa?: number }> = ({ a, festa = 0 }) => {
  const pulo = festa > 0 && a > M.aos ? Math.abs(Math.sin((a - M.aos) * 8)) * 40 * festa : 0;
  return <Ov a={a} k={7} x={800} y={812} s={0.92} sentada={festa === 0} pulo={pulo} expr={festa > 0 ? "ri" : "doce"} olho={[18, -10]}
    maoE={festa > 0 ? [-96, -170] : undefined} maoD={festa > 0 ? [96, -170] : undefined} />;
};
const JesusFala: React.FC<{ a: number; pose?: "fala" | "acolhe" }> = ({ a, pose = "fala" }) => {
  const bc = boca(a, "J1");
  const gesto = pose === "fala" ? Math.sin(a * 3.2) * 10 : 0;
  return (
    <Em x={JX} y={JY} s={JS}>
      <Jesus18 id="jz" pose={pose} vira={-0.45} boca={bc} expr={pose === "acolhe" ? "sorri" : bc > 0.3 ? "fala" : "calmo"} piscar={pisca(a, 0)}
        maoE={pose === "fala" ? [-104, -232 + gesto] : undefined} maoD={pose === "fala" ? [66, -128] : undefined} incl={Math.sin(a * 1.8) * 2} />
    </Em>
  );
};
/** ondas da voz de Jesus: arcos dourados saindo pra esquerda (pra multidão), um por palavra */
const VozJ: React.FC<{ a: number; x?: number; y?: number; s?: number }> = ({ a, x: x0 = BOCA_J[0], y: y0 = BOCA_J[1], s = 1 }) => (
  <g fill="none" strokeLinecap="round">
    {VOZ_J.filter((t) => a >= t && a < t + 0.75).map((t) => {
      const k = (a - t) / 0.75;
      return [0, 1].map((j) => {
        const r = (150 + k * 190 + j * 46) * s, d = r * 0.6, x = x0 + 40 * s, y = y0;
        return <path key={`${t}${j}`} d={`M${x - d} ${y - d} A${r} ${r} 0 0 0 ${x - d} ${y + d}`} stroke={COR.ouro} strokeWidth={(9 - j * 3) * (1 - k)} opacity={(1 - k) * 0.95} />;
      });
    })}
  </g>
);
const Campo: React.FC<{ a: number; children: React.ReactNode }> = ({ children }) => (
  <>
    <F n="ep14/campo" />
    <H>{children}</H>
  </>
);

// 3 · cascata: uma fila de papéis passa por baixo do carimbo, que bate em metralhadora (um por papel)
const N_CASC = 8, DT_CASC = 0.1, V_CASC = 1500;
const X0 = 820, Y0 = 560;
const CASC = Array.from({ length: N_CASC }, (_, i) => ({ ta: M.todo + 0.06 + i * DT_CASC, txt: NOMES[(i * 3 + 2) % NOMES.length], r: ((i * 37) % 11) - 5 }));
/** papel i: anda na fila da esquerda pra direita; depois do carimbo sobe em curva e sai por cima */
const posCasc = (c: (typeof CASC)[number], a: number): [number, number, number] => {
  const u = a - c.ta;
  const x = X0 + V_CASC * u;
  const sobe = Math.max(0, u - 0.03);
  return [x, Y0 + Math.sin(a * 7 + c.r) * 6 - 1700 * sobe * sobe - 620 * sobe, c.r - 90 * sobe];
};
/** o carimbo-pistão: desce em cada papel; antes do 1º chega de cima, depois do último sobe e sai */
const pistao = (a: number) => {
  const t0 = CASC[0].ta, tN = CASC[N_CASC - 1].ta;
  if (a < t0 - 0.05) return carimbada(a, t0, { chega: 0.32, alto: 150, longe: 900 });
  if (a > tN + 0.03) return carimbada(a, tN, { chega: 0.32, alto: 150, longe: 900, fica: 0.03, sai: 0.3 });
  const j = Math.round((a - t0) / DT_CASC), t = t0 + j * DT_CASC, d = a - t;
  if (d < -0.045) return -150;
  if (d < 0) return lerp(-150, 0, Easing.in(Easing.quad)((d + 0.045) / 0.045));
  if (d < 0.02) return 0;
  return lerp(0, -150, Easing.out(Easing.quad)(c01((d - 0.02) / 0.035)));
};
const JX3 = 1470, JY3 = 1240, JS3 = 2.55;

// ================================================================== 4 · BLASFÊMIA carimbado (close)
const BL_C: Pt = [960, 500], BL_S = 1.45;
const BL_T = M.perdoado;
const posBlas = (a: number): [number, number, number] => {
  if (a < M.blas1 + 0.25) { const [x, y] = arco(a, M.blas1 - 0.12, M.blas1 + 0.25, [260, 1300], BL_C, 260, Easing.out(Easing.cubic)); return [x, y, lerp(-40, 4, k01(a, M.blas1 - 0.12, M.blas1 + 0.25))]; }
  if (a < BL_T + 0.2) return [BL_C[0] + (a < BL_T ? Math.sin(a * 37) * 3 * k01(a, M.sera1, BL_T) : 0), BL_C[1], 4 + Math.sin((a - M.blas1) * 8) * 3 * Math.exp(-3 * (a - M.blas1 - 0.25))];
  const [x, y] = arco(a, BL_T + 0.2, BL_T + 0.75, BL_C, [1300, -500], 120, Easing.in(Easing.quad));
  return [x, y, lerp(4, 30, k01(a, BL_T + 0.2, BL_T + 0.75))];
};

// ================================================================== 6/7 · o papel escuro
const LINHAS_ESC = ["BLASFÊMIA", "CONTRA O", "ESPÍRITO", "SANTO"];
const T_LIN = [M.blas2, M.contra, M.espirito, M.espirito + 0.28];
const camHomens = (a: number): Cam3 => camEntre(a, M.aos - 0.1, M.mas, [1.08, 820, 560], [1.13, 840, 560]);
/** mundo → tela, com a mesma trava do camCss */
const toTela = ([z, x, y]: Cam3, p: Pt): Pt => {
  const cx = Math.min(Math.max(x, 960 / z), 1920 - 960 / z), cy = Math.min(Math.max(y, 540 / z), 1080 - 540 / z);
  return [(p[0] - cx) * z + 960, (p[1] - cy) * z + 540];
};
const PE_C: Pt = [960, 548];

// 7 · o carimbo quica (clank) duas vezes
const CL1 = M.nao, CL2 = M.perdoada;
const HS = 4 / 30;
const CONTATO: Pt = [960, 640];
const offQuica = (a: number): [number, number] => {
  // [deslocamento vertical, rotação]
  if (a < CL1 - 0.08) return [lerp(-300, -350, k01(a, M.nao - 0.12, CL1 - 0.08)), 0];
  if (a < CL1) return [lerp(-350, 0, Easing.in(Easing.quad)(k01(a, CL1 - 0.08, CL1))), 0];
  if (a < CL1 + HS) return [0, 0];
  const b = a - CL1 - HS;
  if (a < M.sera2 + 0.06) { const p = k01(b, 0, M.sera2 + 0.06 - CL1 - HS); return [-430 * Math.sin((Math.PI / 2) * Easing.out(Easing.quad)(p)), 16 * Math.exp(-4 * b) * Math.sin(b * 26)]; }
  if (a < CL2 - 0.07) return [lerp(-430, -520, Easing.out(Easing.quad)(k01(a, M.sera2 + 0.06, CL2 - 0.07))), 3 * Math.sin(a * 30)];
  if (a < CL2) return [lerp(-520, 0, Easing.in(Easing.quad)(k01(a, CL2 - 0.07, CL2))), 0];
  if (a < CL2 + HS + 1 / 30) return [0, 0];
  const b2 = a - CL2 - HS - 1 / 30;
  if (b2 < 0.32) return [-400 * Math.sin((Math.PI / 2) * Easing.out(Easing.quad)(b2 / 0.32)), 24 * Math.exp(-3.5 * b2) * Math.sin(b2 * 22)];
  return [-400 + 50 * Math.sin((b2 - 0.32) * 3) + Math.sin(a * 23) * 4, 6 * Math.exp(-3.5 * b2) * Math.sin(b2 * 22) + Math.sin(a * 31) * 1.5];
};

// ================================================================== a galeria (câmera por quadro)
const RECUA = 0.3;
const camGaleria = (i: number, a: number, de: number): Cam3 => {
  const tm = [G.perd1, G.perd2, G.perd3][i];
  const t0 = tm - 0.14;
  const longe: Cam3 = i === 0 ? [1.55, 330, 540] : i === 1 ? [1.55, 960, 545] : [1.32, 1450, 545];
  if (a < t0) { const [z, x, y] = CAM_QUADRO(i); return camEntre(a, de, t0, [z, x, y], [z + 0.22, x + (i === 1 ? 0 : 10), y + 12], Easing.inOut(Easing.sin)); }
  if (i < 2 || a < G.perd3 + 0.5) return camEntre(a, t0, t0 + RECUA, [CAM_QUADRO(i)[0] + 0.22, QX(i) + 10, 552], longe, Easing.out(Easing.cubic));
  return camEntre(a, G.perd3 + 0.5, G.perd3 + 1.15, longe, [1.0, 960, 540], Easing.inOut(Easing.cubic));
};
const QX = (i: number) => [330, 960, 1590][i];

// ================================================================== planos
export const PLANOS2: Plano[] = [
  // 1 · "Um: Deus perdoa quase tudo."
  {
    de: T.I1a - 0.1,
    virada: true,
    cam: (a) => camEntre(a, T.I1a - 0.1, M.jesus, [1.0, 960, 560], [1.1, 960, 590]),
    tremor: (a) => somaT(tremor(a, GOLPES.map((g) => g[0]), 5, 0.18), tremor(a, [T_TUDO], 20, 0.45)),
    cena: cenaMontanha,
  },
  // 2 · "Jesus disse:" — Jesus ensinando no campo, multidão olhando
  {
    de: M.jesus - 0.1,
    cam: (a) => camEntre(a, M.jesus - 0.1, M.todo, [1.0, 960, 540], [1.1, 1080, 560]),
    cena: (a) => (
      <Campo a={a}>
        <V>
          <Multidao a={a} />
          <JesusFala a={a} />
        </V>
        <VozJ a={a} />
      </Campo>
    ),
  },
  // 3 · "Todo pecado e" — Jesus fala (perto); uma fila de papéis passa e o carimbo bate em metralhadora: PERDOADO, PERDOADO…
  {
    de: M.todo - 0.1,
    cam: (a) => camEntre(a, M.todo - 0.1, M.blas1, [1.0, 960, 540], [1.06, 930, 540]),
    tremor: (a) => tremor(a, CASC.map((c) => c.ta), 3, 0.08),
    cena: (a) => {
      const bc = boca(a, "J1");
      const [sx, sy] = amassa(a, CASC.map((c) => c.ta), 0.1, 0.12);
      return (
        <>
          <F n="ep14/campo" style={{ transform: "translate(-760px, -330px) scale(1.55)", transformOrigin: "0 0", filter: "blur(2.5px)" }} />
          <H>
            <V>
              <Em x={JX3} y={JY3} s={JS3}>
                <Jesus18 id="j3" pose="fala" vira={-0.5} boca={bc} expr={bc > 0.3 ? "fala" : "calmo"} piscar={pisca(a, 0)} maoE={[-108, -236 + Math.sin(a * 3.2) * 8]} maoD={[66, -128]} />
              </Em>
            </V>
            <VozJ a={a} x={JX3 - 20} y={JY3 - 266 * JS3} s={1.4} />
            <V>
              {CASC.map((c, i) => {
                const [x, y, r] = posCasc(c, a);
                if (x < -200 || y < -300) return null;
                const [px, py] = amassa(a, [c.ta], 0.18, 0.2);
                const k = a >= c.ta ? 0.55 + 0.45 * k01(a, c.ta, c.ta + 0.06) : 0;
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${(0.52 * px).toFixed(3)} ${(0.52 * py).toFixed(3)})`}>
                    <PapelPecado texto={c.txt} />
                    {k > 0 && <MarcaCarimbo texto="PERDOADO" k={k} tam={0.46} rot={-6} />}
                  </g>
                );
              })}
              {(() => {
                const off = pistao(a);
                if (off <= -899) return null;
                return <g transform={`translate(${X0} ${Y0 + off}) rotate(-6) scale(${(0.56 * sx).toFixed(3)} ${(0.56 * sy).toFixed(3)})`}><CarimboMao /></g>;
              })()}
            </V>
            {CASC.map((c, i) => <Impacto key={i} a={a} de={c.ta + 0.005} x={X0} y={Y0} r={120} n={8} />)}
          </H>
        </>
      );
    },
  },
  // 4 · "blasfêmia será perdoado" — close: até a BLASFÊMIA é carimbada
  {
    de: M.blas1 - 0.1,
    cam: (a) => camEntre(a, M.blas1 - 0.1, M.aos, [1.0, 960, 540], [1.08, 960, 520]),
    tremor: (a) => tremor(a, [BL_T], 18, 0.4),
    cena: (a) => {
      const [x, y, r] = posBlas(a);
      const [sx, sy] = amassa(a, [BL_T], 0.2, 0.3);
      const k = a >= BL_T ? 0.55 + 0.45 * k01(a, BL_T, BL_T + 0.1) : 0;
      const off = carimbada(a, BL_T, { chega: 0.55, alto: 300, longe: 1400, fica: 0.16, sai: 0.45 });
      const [csx, csy] = amassa(a, [BL_T], 0.18, 0.3);
      const cy = BL_C[1] + 380 * 0.18 * BL_S;
      return (
        <>
          <F n="ep14/campo" style={{ transform: "translate(-560px, -380px) scale(1.6)", transformOrigin: "0 0", filter: "blur(5px) brightness(1.02)" }} />
          <H>
            <Halo19 id="b4h" x={960} y={520} rx={700} ry={520} cor="#fff6dc" op={0.7} />
            <V>
              <g transform={`translate(${x} ${y}) rotate(${r}) scale(${(BL_S * sx).toFixed(3)} ${(BL_S * sy).toFixed(3)})`}>
                <PapelPecado texto="BLASFÊMIA" marca="PERDOADO" k={k} />
              </g>
              {off > -1399 && (
                <g transform={`translate(${BL_C[0]} ${cy + off}) rotate(-8) scale(${(1.25 * csx).toFixed(3)} ${(1.25 * csy).toFixed(3)})`}><CarimboMao /></g>
              )}
            </V>
            <QuadroImpacto a={a} t={BL_T} x={BL_C[0]} y={cy} r={300} />
            <Impacto a={a} de={BL_T + 0.03} x={BL_C[0]} y={cy} r={250} n={14} />
            <Confete19 a={a} t={BL_T + 0.06} x={960} y={600} w={900} n={30} seed={9} />
            {a > BL_T + 0.08 && <Brilhos a={a} cor="#fff4c8" pts={[[620, 360, 22], [1310, 330, 18], [1340, 700, 14], [590, 720, 16]]} />}
          </H>
        </>
      );
    },
  },
  // 5 · "aos homens." — chove PERDOADO sobre a multidão em festa (um papel escuro cai junto)
  {
    de: M.aos - 0.1,
    cam: (a) => camHomens(a),
    cena: (a) => cenaHomens(a),
  },
  // 6 · "Mas a blasfêmia contra o Espírito" — congela, fica cinza; só o papel escuro vem pra frente
  {
    de: M.mas - 0.03,
    cam: () => camHomens(M.mas),
    tremor: (a) => tremor(a, [M.mas], 8, 0.25),
    cena: (a) => {
      const kg = k01(a, M.mas, M.mas + 0.14), kd = k01(a, M.mas + 0.05, M.mas + 0.6);
      return (
        <div style={{ position: "absolute", inset: 0, filter: `grayscale(${kg.toFixed(3)}) brightness(${(1 - 0.45 * kd).toFixed(3)}) contrast(${(1 - 0.15 * kd).toFixed(3)})` }}>
          {cenaHomens(Math.min(a, M.mas), true)}
        </div>
      );
    },
    hud: (a) => {
      const kd = k01(a, M.mas + 0.05, M.mas + 0.6);
      const [x0, y0, r0] = posEscuro(M.mas);
      const cam = camHomens(M.mas);
      const p0 = toTela(cam, [x0, y0]);
      const s0 = (0.42 * 300 * cam[0]) / 440;
      const km = suave(k01(a, M.mas + 0.08, M.blas2 + 0.12));
      const x = lerp(p0[0], PE_C[0], km), y = lerp(p0[1], PE_C[1], km) - Math.sin(Math.PI * km) * 60;
      const s = lerp(s0, 1, km) * (1 + 0.05 * k01(a, M.blas2, M.nao));
      const r = lerp(r0, -2, km);
      return (
        <H>
          <rect x={0} y={0} width={1920} height={1080} fill="#1f1b1e" opacity={0.68 * kd} />
          <defs><radialGradient id="p6v"><stop offset={0.45} stopColor="#000" stopOpacity={0} /><stop offset={1} stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
          <rect x={0} y={0} width={1920} height={1080} fill="url(#p6v)" opacity={kd} />
          <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s.toFixed(3)})`} filter="url(#t2)">
            <PapelEscuro a={a} linhas={LINHAS_ESC} ks={T_LIN.map((t) => k01(a, t, t + 0.14))} brilho={k01(a, M.blas2, M.contra)} id="p6e" />
          </g>
        </H>
      );
    },
  },
  // 7 · "não será perdoada." — o carimbo bate e QUICA duas vezes (clank, faísca, hit-stop); o cabo racha
  {
    de: M.nao - 0.1,
    cam: (a) => camEntre(a, M.nao - 0.1, T.I1b, [1.0, 960, 540], [1.1, 960, 560]),
    tremor: (a) => somaT(tremor(a, [CL1], 16, 0.35), tremor(a, [CL2], 26, 0.5)),
    cena: (a) => {
      const [off, rot] = offQuica(a);
      const racha = a < CL1 ? 0 : a < CL2 ? 0.45 : 1;
      const [psx, psy] = amassa(a, [CL1, CL2], 0.05, 0.25);
      const pul = (a > CL1 ? Math.exp(-5 * (a - CL1)) : 0) + (a > CL2 ? Math.exp(-4 * (a - CL2)) : 0);
      return (
        <H>
          <defs><radialGradient id="p7f" cx="50%" cy="55%" r="70%"><stop offset={0} stopColor="#5b4b4c" /><stop offset={0.6} stopColor="#352d30" /><stop offset={1} stopColor="#1b1719" /></radialGradient></defs>
          <rect x={-100} y={-100} width={2120} height={1280} fill="url(#p7f)" />
          {pul > 0.02 && <circle cx={CONTATO[0]} cy={CONTATO[1]} r={260 + (1 - Math.min(1, pul)) * 400} fill="none" stroke="#b4452f" strokeWidth={10 * Math.min(1, pul)} opacity={Math.min(1, pul) * 0.8} />}
          <g transform={`translate(${PE_C[0]} ${PE_C[1] + 60}) scale(${(1.05 * psx).toFixed(3)} ${(1.05 * psy).toFixed(3)})`} filter="url(#t2)">
            <PapelEscuro a={a} linhas={LINHAS_ESC} brilho={0.8 + 0.6 * Math.min(1, pul)} id="p7e" />
          </g>
          <g transform={`translate(${CONTATO[0]} ${CONTATO[1] + off}) rotate(${-4 + rot}) scale(1.45)`} filter="url(#t2)">
            <CarimboMao racha={racha} />
          </g>
          <Faiscas19 a={a} t={CL1} x={CONTATO[0]} y={CONTATO[1]} n={16} seed={3} forca={1} />
          <Faiscas19 a={a} t={CL2} x={CONTATO[0]} y={CONTATO[1]} n={24} seed={8} forca={1.4} />
          <Onoma a={a} t={CL1} x={1350} y={520} texto="CLANK!" tam={110} rot={-10} />
          <Onoma a={a} t={CL2} x={560} y={470} texto="CLANK!" tam={140} rot={8} dur={0.8} />
        </H>
      );
    },
    hud: () => <H><Carimbo texto="MT 12:31" de={Math.round((CL2 + 0.12) * 30)} /></H>,
  },
  // 8 · "Pedro negou Jesus: perdoado." — quadro 1 da galeria
  {
    de: G.pedro - 0.1,
    cam: (a) => camGaleria(0, a, G.pedro - 0.1),
    tremor: (a) => tremor(a, [G.perd1], 12, 0.35),
    cena: (a) => <H><Mural a={a} id="g8" so={a < G.perd1 - 0.2 ? 0 : undefined} /></H>,
    hud: () => <H><Carimbo texto="LC 22:61" de={Math.round((G.perd1 + 0.1) * 30)} /></H>,
  },
  // 9 · "Paulo perseguia cristãos: perdoado." — quadro 2
  {
    de: G.paulo - 0.1,
    cam: (a) => camGaleria(1, a, G.paulo - 0.1),
    tremor: (a) => tremor(a, [G.perd2], 16, 0.4),
    cena: (a) => <H><Mural a={a} id="g9" so={a < G.perd2 - 0.2 ? 1 : undefined} /></H>,
    hud: () => <H><Carimbo texto="1 TM 1:13" de={Math.round((G.perd2 + 0.1) * 30)} /></H>,
  },
  // 10 · "Davi, adultério e assassinato: perdoado." — quadro 3, o PERDOADO maior; recua pra galeria inteira
  {
    de: G.davi - 0.1,
    cam: (a) => camGaleria(2, a, G.davi - 0.1),
    tremor: (a) => tremor(a, [G.perd3], 26, 0.55),
    cena: (a) => <H><Mural a={a} id="g10" so={a < G.perd3 - 0.2 ? 2 : undefined} /></H>,
    hud: () => <H><Carimbo texto="2 SM 12:13" de={Math.round((G.perd3 + 0.1) * 30)} /></H>,
  },
  // 11 · "Menos um." — corte seco: a galeria cinza; só o papel escuro em cor; o carimbo paira em cima, tremendo
  //      (este quadro é congelado em cinza pela parte 3 a partir de T.P1: tudo que importa está na cena)
  {
    de: M.menos - 0.1,
    cam: (a) => camEntre(a, M.menos - 0.1, FIM, [1.0, 960, 540], [1.07, 960, 520], Easing.out(Easing.sin)),
    cena: (a) => {
      const tr = Math.sin(a * 41) * 3 + Math.sin(a * 67) * 1.5;
      const jolt = a > M.um ? 34 * Math.exp(-7 * (a - M.um)) * Math.sin(Math.PI * Math.min(1, (a - M.um) / 0.12)) : 0;
      const pul = 0.75 + 0.25 * Math.sin(a * 5) + (a > M.um ? 0.6 * Math.exp(-4 * (a - M.um)) : 0);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, filter: "grayscale(1) brightness(0.78) contrast(0.9)" }}>
            <H>
              <Mural a={a} id="g11" />
            </H>
          </div>
          <H>
            <defs><radialGradient id="p11v" cx="50%" cy="52%" r="65%"><stop offset={0.3} stopColor="#000" stopOpacity={0} /><stop offset={1} stopColor="#0f0c0d" stopOpacity={0.75} /></radialGradient></defs>
            <rect x={-100} y={-100} width={2120} height={1280} fill="url(#p11v)" />
            <rect x={-100} y={-100} width={2120} height={1280} fill="#1a1618" opacity={0.25} />
            <defs><linearGradient id="p11l" x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#fff1d6" stopOpacity={0.5} /><stop offset={1} stopColor="#fff1d6" stopOpacity={0.05} /></linearGradient></defs>
            <path d="M840 -40 L1080 -40 L1290 900 L630 900 Z" fill="url(#p11l)" opacity={0.55} style={{ mixBlendMode: "screen" }} />
            <Halo19 id="p11r" x={960} y={640} rx={430} ry={400} cor="#8f2620" op={0.55 * pul} screen={false} />
            <g transform={`translate(${PE_C[0]} ${PE_C[1] + 90}) rotate(-2) scale(0.88)`} filter="url(#t2)">
              <PapelEscuro a={a} linhas={LINHAS_ESC} brilho={pul} id="p11e" />
            </g>
            <g transform={`translate(${960 + tr} ${312 + jolt + Math.sin(a * 2.2) * 8}) rotate(${-3 + Math.sin(a * 53) * 1.4}) scale(1.05)`} filter="url(#t2)">
              <g style={{ filter: "saturate(0.55)" }}><CarimboMao racha={1} /></g>
            </g>
          </H>
        </>
      );
    },
  },
];

function cenaHomens(a: number, semEscuro?: boolean) {
  return (
    <Campo a={a}>
      <V>
        <Multidao a={a} festa={1} papeis semEscuro={semEscuro} />
        <Em x={JX} y={JY} s={JS}><Jesus18 id="jh" pose="acolhe" vira={-0.4} expr="sorri" piscar={pisca(a, 0)} /></Em>
      </V>
      <VozJ a={a} />
    </Campo>
  );
}

/** frases da faixa de apoio */
export const APOIO_2: Ap[] = [
  { t: T.I1a - 0.05, txt: "1: DEUS *PERDOA QUASE TUDO*" },
  { t: M.jesus - 0.05, txt: "JESUS DISSE:" },
  { t: M.todo - 0.05, txt: "*TODO PECADO*…" },
  { t: M.blas1 - 0.05, txt: "…E *BLASFÊMIA* SERÁ PERDOADO" },
  { t: M.mas - 0.05, txt: "*MAS*…" },
  { t: M.blas2 - 0.05, txt: "A BLASFÊMIA *CONTRA O ESPÍRITO*" },
  { t: M.nao - 0.05, txt: "*NÃO* SERÁ PERDOADA" },
  { t: G.pedro - 0.05, txt: "PEDRO *NEGOU* JESUS" },
  { t: G.paulo - 0.05, txt: "PAULO *PERSEGUIA* CRISTÃOS" },
  { t: G.davi - 0.05, txt: "DAVI: *ADULTÉRIO E ASSASSINATO*" },
  { t: M.menos - 0.05, txt: "*MENOS UM*." },
];

/** o item 1 acende no rastreador em "um" (menos um) */
export const ACENDE2: number[] = [M.um];
