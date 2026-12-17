// Planos do ep. 18 — PARTE 1 (0 → I1a): o GANCHO H1–H4.
// H1 quarto 03:12 + título + carimbo NÃO · H2 Davi (coração dispara) → Jesus no Getsêmani (gotas, close) ·
// H3 tela dividida Davi | Jesus, medidor de FÉ despenca, selo "MAIS FRACOS DA BÍBLIA?" riscado ·
// H4 3 cartas em cascata, a 3ª treme e ganha cadeado, a ovelha faz "shhh" (loop aberto).
// Todos os instantes vêm das palavras da narração (tempos.ts); nada de segundo fixo.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { Carimbo, COR, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, Impacto, ir, mola, pisca, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { F, H, k01, Ov, Plano, pk } from "./comum";
import { CamaFrente, ChamaLamparina, EstrelasPisca, G18, LuaNuvem, P18, Q18 } from "./cenarios";
import { BolaRabiscos, CartaNumerada, Coracao, DEITADA, Davi, DiscipuloDorme, DISCIPULOS18, JesusOra, OvelhaDeitada, PEITO, PulsoCoracao } from "./elenco";
import { fimPalavra, palavra, T } from "./tempos";

type Pt = [number, number];
/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
const wf = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

const M = {
  // H1
  ansiedade: w("H1", "Ansiedade"), e1: w("H1", "é"), falta1: w("H1", "falta"), fe1: w("H1", "fé?"), nao: w("H1", "Não."),
  // H2
  davi: w("H2", "Davi"), escreveu: w("H2", "escreveu"), coracao: w("H2", "coração"), disparava: w("H2", "disparava."), fimDisparava: wf("H2", "disparava."),
  e2: w("H2", "E"), jesus: w("H2", "Jesus"), suou: w("H2", "suou"), gotas: w("H2", "gotas"), sangue: w("H2", "sangue."),
  // H3
  se: w("H3", "Se"), falta3: w("H3", "falta"), fe3: w("H3", "fé,"), dois: w("H3", "dois"), mais: w("H3", "mais"), fracos: w("H3", "fracos"), biblia: w("H3", "Bíblia."),
  // H4
  tres: w("H4", "Três"), deus: w("H4", "Deus"), ansioso: w("H4", "ansioso."), a4: w("H4", "A"), terceira: w("H4", "terceira"), quase: w("H4", "quase"),
  ninguem: w("H4", "ninguém"), conta: w("H4", "conta."), fimConta: wf("H4", "conta."),
};

// ================================================================== utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
/** camada SVG 1920x1080 sem filtro (os desenhos v2 levam filter t2 por dentro) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
/** grupo posicionado com o tremor de tinta v2 */
const G2: React.FC<{ x: number; y: number; s?: number; rot?: number; sx?: number; sy?: number; children: React.ReactNode; op?: number }> = ({ x, y, s = 1, rot = 0, sx = 1, sy = 1, children, op }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s * sy})`} filter="url(#t2)" opacity={op}>{children}</g>
);
/** fundo PNG "de perto": o ponto (cx,cy) do cenário vai para o centro da tela, ampliado z, com desfoque (profundidade) */
const fundoPerto = (cx: number, cy: number, z: number, blur = 0, extra = ""): React.CSSProperties => ({
  transform: `translate(${960 - cx}px, ${540 - cy}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px`, filter: `${blur ? `blur(${blur}px) ` : ""}${extra}`,
});
/** mesmo mapeamento para as peças vivas desenhadas por cima */
const mapa = (cx: number, cy: number, z: number) => (p: Pt): Pt => [960 + (p[0] - cx) * z, 540 + (p[1] - cy) * z];

/** gotinhas de suor azuis (de nervoso) saltando da cabeça — coordenadas locais da Ovelha2 */
const SuorNervoso: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const ph = (a * 1.3 + i * 0.37) % 1, l = i === 1 ? -1 : 1;
      const x = l * (66 + ph * 26 + i * 6), y = -236 + i * 18 + ph * ph * 60;
      return (
        <path key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${l * 25}) scale(${(0.9 + 0.3 * (1 - ph)) * k})`} opacity={Math.sin(ph * Math.PI)}
          d="M0 -12 C5 -4 9 1 9 5 C9 10 5 13 0 13 C-5 13 -9 10 -9 5 C-9 1 -5 -4 0 -12 Z" fill="#9fd0ea" stroke="#3b2416" strokeWidth={3} strokeLinejoin="round" />
      );
    })}
  </g>
);

// ================================================================== H1 — título de papel + carimbo NÃO
const TITULO: [string, number, boolean][] = [["ANSIEDADE ", M.ansiedade, false], ["É ", M.e1, false], ["FALTA ", M.falta1, true], ["DE ", M.falta1 + 0.2, true], ["FÉ?", M.fe1, true]];
const TituloPergunta: React.FC<{ a: number; hit: number }> = ({ a, hit }) => {
  const sac = balanco(a, [hit], 3.2, 2.6, 4.5);
  const sobe = balanco(a, [hit], 10, 2.6, 4.5);
  const rot = -1.6 + 0.5 * Math.sin(a * 1.9) + sac;
  const y = 122 + 3 * Math.sin(a * 1.6) + sobe;
  const ent = 0.88 + 0.12 * mola(a, 0, { damping: 12, stiffness: 200 });
  return (
    <g filter="url(#tinta)" transform={`translate(960 ${y.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${ent.toFixed(3)})`}>
      <path d="M-708 -84 L700 -94 L712 74 L-700 84 Z" fill={COR.tinta} opacity={0.28} transform="translate(12 14)" />
      <path d="M-708 -84 L700 -94 L712 74 L-700 84 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-690 -66 L-640 -70 M640 66 L690 62" stroke={COR.tinta} strokeWidth={3} opacity={0.4} />
      {/* fitas adesivas */}
      <rect x={-740} y={-104} width={110} height={40} rx={4} fill="#e9d9a8" opacity={0.85} transform="rotate(-24 -685 -84)" />
      <rect x={640} y={-114} width={110} height={40} rx={4} fill="#e9d9a8" opacity={0.85} transform="rotate(20 695 -94)" />
      <text x={0} y={40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={112} letterSpacing={2}>
        {TITULO.map(([t, t0, verm], i) => {
          const b = a >= t0 ? Math.exp(-7 * (a - t0)) * Math.sin(Math.min(Math.PI, (a - t0) * 14)) : 0;
          const prev = i > 0 ? (a >= TITULO[i - 1][1] ? Math.exp(-7 * (a - TITULO[i - 1][1])) * Math.sin(Math.min(Math.PI, (a - TITULO[i - 1][1]) * 14)) : 0) : 0;
          return <tspan key={i} dy={(-16 * b + 16 * prev).toFixed(1)} fill={verm ? COR.verm : COR.tinta}>{t}</tspan>;
        })}
      </text>
    </g>
  );
};

/** carimbo NÃO com antecipação: a sombra cresce, o carimbo paira no alto, desce num golpe, amassa e assenta; respingos de tinta */
const CarimboNao: React.FC<{ a: number; t: number; x: number; y: number; s?: number; rot?: number }> = ({ a, t, x, y, s = 1, rot = -9 }) => {
  const pre = 0.3;
  if (a < t - pre) return null;
  const W = 560, cor = COR.verm;
  const corpo = (
    <g>
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill={COR.papelClaro} opacity={0.55} />
      <path d={`M${-W / 2} -128 L${W / 2} -138 L${W / 2 + 10} 128 L${-W / 2 - 10} 138 Z`} fill="none" stroke={cor} strokeWidth={17} strokeLinejoin="round" />
      <path d={`M${-W / 2 + 28} -102 L${W / 2 - 28} -110 L${W / 2 - 18} 102 L${-W / 2 + 18} 110 Z`} fill="none" stroke={cor} strokeWidth={6} />
      <text x={0} y={72} fontFamily={FONTE.titulo} fontSize={226} fill={cor} textAnchor="middle" letterSpacing={10}>NÃO</text>
      {/* falhas de tinta */}
      <path d="M-200 -40 l60 -6 M120 30 l70 -4 M-60 96 l40 -2" stroke={COR.papelClaro} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    </g>
  );
  if (a < t) {
    const k = (a - (t - pre)) / pre, e = k * k;
    return (
      <g>
        <ellipse cx={x} cy={y + 30} rx={300 * s * (0.4 + 0.6 * e)} ry={150 * s * (0.4 + 0.6 * e)} fill={COR.tinta} opacity={0.22 * e} />
        <g transform={`translate(${x} ${y - 140 * (1 - e) - 30 * Math.sin(k * Math.PI)}) rotate(${rot - 12 * (1 - e)}) scale(${s * (1.9 - 0.75 * e)})`} opacity={0.15 + 0.45 * e} filter="url(#tinta)">{corpo}</g>
      </g>
    );
  }
  const d = a - t, sq = Math.exp(-d * 16) * Math.cos(d * 40);
  const k = mola(a, t, { damping: 10, stiffness: 420 });
  const sc = s * (1.15 - 0.15 * Math.min(k, 1.2));
  return (
    <g>
      <g fill={cor} filter="url(#tinta)">
        {[[-330, -120, 16], [310, -150, 12], [360, 90, 18], [-370, 110, 11], [-250, 170, 8], [220, 175, 9], [400, -40, 7], [-410, -10, 9]].map(([dx, dy, r], i) => {
          const kk = c01(d / 0.12);
          return <circle key={i} cx={x + dx * s * (0.7 + 0.3 * kk)} cy={y + dy * s * (0.7 + 0.3 * kk)} r={r * s * kk} opacity={0.9} />;
        })}
      </g>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(sc * (1 + 0.1 * sq)).toFixed(3)} ${(sc * (1 - 0.1 * sq)).toFixed(3)})`} filter="url(#tinta)">{corpo}</g>
    </g>
  );
};

// ================================================================== H2 — Davi no palácio
const DX = P18.almofada[0], DY = P18.almofada[1], DS = 1.35;
/** cena do palácio com Davi; `perto` = plano fechado no peito (fundo ampliado e desfocado) */
const cenaDavi = (a: number, perto: boolean) => {
  const tc = M.coracao, td = M.disparava;
  const dispara = a >= td;
  const bpm = dispara ? 168 : 84;
  // mão vai ao peito com antecipação (desce um pouco, sobe passando, assenta)
  const mY = acao(a, td + 0.02, -154, -212, { prep: 0.14, dur: 0.12, recuo: 0.12, sobra: 0.1 });
  const mX = acao(a, td + 0.02, 22, 12, { prep: 0.14, dur: 0.12 });
  const escreve = c01((a - M.davi + 0.1) / 1.1) * 0.85 + 0.15;
  const pena = a < tc - 0.1;
  const olhaPeito = a > tc + 0.12;
  const kc = pk(a, tc - 0.04, 0.4);
  const b = dispara ? 0 : 0;
  const z = perto ? 2.25 : 1, cx = perto ? 830 : 960, cy = perto ? 655 : 540;
  const mp = perto ? mapa(cx, cy, z) : (p: Pt) => p;
  const [px, py] = mp([DX, DY]);
  const [chx, chy] = mp(P18.chama);
  const flick = dispara ? 0.25 * Math.max(0, Math.sin(a * Math.PI * 2 * (bpm / 60))) : 0;
  const pulo = dispara ? 3 * Math.max(0, Math.sin(a * Math.PI * 2 * (bpm / 60))) : 0;
  const peitoL: Pt = [PEITO.sentado[0], PEITO.sentado[1]];
  return (
    <>
      <F n="palacioNoite" style={perto ? fundoPerto(cx, cy, z, 3, "brightness(0.92)") : undefined} />
      <V>
        <ChamaLamparina a={a} x={chx} y={chy} s={z} brilho={1 + flick} />
        <Brilho cx={px + 60 * z} cy={py - 300 * z} rx={420 * z} ry={360 * z} cor="#ffcf8a" op={0.22 + 0.15 * flick} />
        <G2 x={px} y={py - pulo} s={DS * z}>
          <Davi id={perto ? "dv1b" : "dv1"} pose={dispara ? "peito" : "escreve"} a={a} escreve={escreve}
            expr={dispara ? (a < td + 0.5 ? "espanto" : "triste") : olhaPeito ? "triste" : "calmo"}
            incl={olhaPeito ? 7 + (dispara ? Math.sin(a * 30) * 1.2 : 0) : 2 * Math.sin(a * 1.4)} vira={olhaPeito ? 0.15 : 0.35}
            maoD={dispara ? [mX, mY] : pena ? [22 + Math.sin(a * 14) * 4, -154 + Math.cos(a * 11) * 3] : [22, -158]} piscar={pisca(a, 3)} />
          {/* o coração aparece em "coração" e dispara em "disparava" */}
          {kc > 0 && (
            <g transform={`translate(${peitoL[0] + 6} ${peitoL[1] + 4}) scale(${(0.62 * kc).toFixed(3)})`}>
              {dispara ? <PulsoCoracao a={a} bpm={bpm} s={1} texto={perto} /> : <Coracao a={a} bpm={bpm} s={1} brilho={0.3} />}
            </g>
          )}
        </G2>
        {kc > 0 && !dispara && <Brilhos a={a} pts={[mp([DX - 60, DY - 230]), mp([DX + 90, DY - 200]), mp([DX + 20, DY - 290])].map(([x, y], i) => [x, y, [16, 12, 10][i] * z])} />}
        {b > 0 && null}
      </V>
    </>
  );
};

// ================================================================== H2 — Jesus no Getsêmani
const JX = G18.ajoelhar[0], JY = G18.ajoelhar[1], JS = 1.35;
const cenaJesus = (a: number) => {
  const gotas = ir(a, M.suou, M.gotas + 0.2, 0, 1);
  return (
    <>
      <F n="getsemani" />
      <V>
        <EstrelasPisca a={a} n={12} y1={380} x0={200} x1={1300} />
        <LuaNuvem a={a} k={ir(a, M.e2, M.sangue + 1, 0.05, 0.28)} />
        <Brilho cx={G18.lua[0]} cy={G18.lua[1]} rx={380} ry={380} cor="#e9efff" op={0.18 + 0.05 * Math.sin(a * 2)} />
        <G2 x={G18.discipulos[0] - 90} y={G18.discipulos[1]} s={0.62}><DiscipuloDorme id="dd1" pre={DISCIPULOS18[0]} a={a} lado={1} fase={a * 0.7} /></G2>
        <G2 x={G18.discipulos[0] + 90} y={G18.discipulos[1] + 6} s={0.62}><DiscipuloDorme id="dd2" pre={DISCIPULOS18[1]} a={a + 1.3} lado={-1} fase={a * 0.7 + 0.5} /></G2>
        <G2 x={JX} y={JY} s={JS}>
          <JesusOra id="jo1" a={a} gotas={gotas} pedra piscar={false} olharCima={a > M.gotas + 0.1} expr={a > M.suou ? "triste" : "olhos-fechados"} />
        </G2>
        {/* luar recortando a figura */}
        <Brilho cx={JX + 40} cy={JY - 300} rx={300} ry={260} cor="#dfe8ff" op={0.16} />
      </V>
    </>
  );
};
/** close nas gotas: Jesus grande, fundo do Getsêmani ampliado e desfocado */
const cenaGotas = (a: number) => {
  const cx = 905, cy = 610, z = 2.4;
  const mp = mapa(cx, cy, z);
  const [x, y] = mp([JX, JY]);
  const s = JS * z;
  // testa (coordenadas da JesusOra): (vira*3+4, −334+74)
  const testa: Pt = [x + (0.55 * 3 + 4) * s, y + (-334 + 74) * s];
  const brilhoT = k01(a, M.sangue + 0.05, M.sangue + 0.35);
  return (
    <>
      <F n="getsemani" style={fundoPerto(cx, cy, z, 6, "brightness(0.85)")} />
      <V>
        <Brilho cx={1560} cy={150} rx={700} ry={600} cor="#e6edff" op={0.35} />
        <G2 x={x} y={y + 6 * Math.sin(a * 1.2)} s={s}>
          <JesusOra id="jo2" a={a} gotas={1} pedra={false} olharCima piscar={pisca(a, 4)} expr="triste" />
        </G2>
        <g transform={`translate(${testa[0]} ${testa[1] + 6 * Math.sin(a * 1.2)})`}>
          {brilhoT > 0 && <Brilhos a={a} pts={[[-60, 70, 16 * brilhoT], [70, 40, 12 * brilhoT], [10, 150, 10 * brilhoT]]} cor="#f3f6ff" />}
        </g>
      </V>
    </>
  );
};

// ================================================================== H3 — tela dividida
type Quadro = { x: number; y: number; w: number; h: number; rot: number; cx: number; cy: number; z: number };
const QD: Quadro = { x: 548, y: 418, w: 620, h: 450, rot: -3.5, cx: 860, cy: 660, z: 0.8 };
const QJ: Quadro = { x: 1372, y: 418, w: 620, h: 450, rot: 3, cx: 960, cy: 680, z: 0.8 };
/** recorte de papel com uma "mini-cena" 1920x1080 dentro */
const Moldura: React.FC<{ q: Quadro; children: React.ReactNode; escuro?: number }> = ({ q: Q, children, escuro = 0 }) => (
  <div style={{ position: "absolute", left: Q.x - Q.w / 2, top: Q.y - Q.h / 2, width: Q.w, height: Q.h, transform: `rotate(${Q.rot}deg)`, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${Q.w / 2}px, ${Q.h / 2}px) scale(${Q.z}) translate(${-Q.cx}px, ${-Q.cy}px)` }}>{children}</div>
    {escuro > 0 && <div style={{ position: "absolute", inset: 0, background: "#2a1f2e", opacity: escuro }} />}
  </div>
);
const BordaMoldura: React.FC<{ q: Quadro; rotulo: string; fita?: number }> = ({ q: Q, rotulo, fita = 1 }) => {
  const B = 22;
  return (
    <g transform={`rotate(${Q.rot} ${Q.x} ${Q.y})`} filter="url(#tinta)">
      <rect x={Q.x - Q.w / 2 - B} y={Q.y - Q.h / 2 - B} width={Q.w + 2 * B} height={Q.h + 2 * B + 58} fill="none" stroke={COR.tinta} strokeWidth={6} />
      <rect x={Q.x - Q.w / 2} y={Q.y - Q.h / 2} width={Q.w} height={Q.h} fill="none" stroke={COR.tinta} strokeWidth={4} />
      <text x={Q.x} y={Q.y + Q.h / 2 + 64} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={COR.tinta} letterSpacing={2}>{rotulo}</text>
      <rect x={Q.x - 70} y={Q.y - Q.h / 2 - B - 26} width={140} height={44} rx={4} fill="#e9d9a8" opacity={0.85 * fita} transform={`rotate(${-Q.rot * 2} ${Q.x} ${Q.y - Q.h / 2 - B})`} />
    </g>
  );
};
const PapelMoldura: React.FC<{ q: Quadro }> = ({ q: Q }) => {
  const B = 22;
  return (
    <g transform={`rotate(${Q.rot} ${Q.x} ${Q.y})`}>
      <rect x={Q.x - Q.w / 2 - B + 14} y={Q.y - Q.h / 2 - B + 18} width={Q.w + 2 * B} height={Q.h + 2 * B + 58} fill={COR.tinta} opacity={0.3} />
      <rect x={Q.x - Q.w / 2 - B} y={Q.y - Q.h / 2 - B} width={Q.w + 2 * B} height={Q.h + 2 * B + 58} fill={COR.papelClaro} />
    </g>
  );
};
/** mini-cena do Davi (mão no peito, coração disparado) */
const miniDavi = (a: number) => (
  <>
    <F n="palacioNoite" />
    <V>
      <ChamaLamparina a={a} />
      <G2 x={DX} y={DY} s={DS}>
        <Davi id="dv3" pose="peito" a={a} expr="triste" incl={6 + Math.sin(a * 30) * 0.8} vira={0.15} piscar={pisca(a, 5)} />
        <g transform={`translate(${PEITO.sentado[0] + 6} ${PEITO.sentado[1] + 4}) scale(0.62)`}><PulsoCoracao a={a} bpm={160} texto={false} /></g>
      </G2>
    </V>
  </>
);
/** mini-cena do Jesus (gotas) */
const miniJesus = (a: number) => (
  <>
    <F n="getsemani" />
    <V>
      <G2 x={JX} y={JY} s={JS}><JesusOra id="jo3" a={a} gotas={1} pedra piscar={false} expr="triste" olharCima /></G2>
    </V>
  </>
);
/** medidor de FÉ (tubo de vidro), despenca em "falta de fé" */
const MedidorFe: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const t = M.falta3;
  const nivel = acao(a, t + 0.05, 1, 0.06, { prep: 0.22, dur: 0.22, recuo: 0.12, sobra: 0.35, assenta: 0.6 });
  const H_ = 380, Wt = 86;
  const verm = c01((1 - nivel) * 1.4);
  const cor = `rgb(${Math.round(lerp(122, 190, verm))},${Math.round(lerp(168, 70, verm))},${Math.round(lerp(98, 50, verm))})`;
  const topo = y - H_ / 2 + 20 + (H_ - 40) * (1 - c01(nivel));
  const kF = pk(a, M.fe3, 0.4);
  const treme = a > t && a < t + 0.6 ? Math.sin(a * 60) * 4 * (1 - (a - t) / 0.6) : 0;
  return (
    <g transform={`translate(${treme.toFixed(1)} 0)`}>
      <g filter="url(#tinta)">
        <rect x={x - Wt / 2 + 10} y={y - H_ / 2 + 12} width={Wt} height={H_} rx={Wt / 2} fill={COR.tinta} opacity={0.25} />
        <rect x={x - Wt / 2} y={y - H_ / 2} width={Wt} height={H_} rx={Wt / 2} fill="#f8f2e4" stroke={COR.tinta} strokeWidth={6} />
        <clipPath id="tuboFe"><rect x={x - Wt / 2 + 8} y={y - H_ / 2 + 8} width={Wt - 16} height={H_ - 16} rx={Wt / 2 - 8} /></clipPath>
        <g clipPath="url(#tuboFe)">
          <path d={`M${x - Wt} ${topo + 6 * Math.sin(a * 9)} Q${x} ${topo - 10 * Math.sin(a * 9)} ${x + Wt} ${topo + 6 * Math.sin(a * 9)} L${x + Wt} ${y + H_} L${x - Wt} ${y + H_} Z`} fill={cor} />
          <rect x={x - Wt / 2 + 14} y={y - H_ / 2} width={12} height={H_} fill="#fff" opacity={0.5} />
        </g>
        {[0.25, 0.5, 0.75].map((f) => <path key={f} d={`M${x + Wt / 2 - 4} ${y - H_ / 2 + H_ * f} l-22 0`} stroke={COR.tinta} strokeWidth={4} strokeLinecap="round" />)}
        <path d={`M${x - 74} ${y - H_ / 2 - 78} L${x + 74} ${y - H_ / 2 - 84} L${x + 78} ${y - H_ / 2 - 14} L${x - 70} ${y - H_ / 2 - 8} Z`} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
        <text x={x + 2} y={y - H_ / 2 - 28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.tinta}>FÉ</text>
      </g>
      {/* seta despencando */}
      {a > t + 0.1 && a < t + 1.1 && (
        <g opacity={1 - c01((a - t - 0.7) / 0.4)} filter="url(#tinta)">
          <path d={`M${x + 90} ${y - 120} L${x + 90} ${y + 110}`} stroke={COR.verm} strokeWidth={12} strokeLinecap="round" />
          <path d={`M${x + 64} ${y + 80} L${x + 90} ${y + 124} L${x + 116} ${y + 80}`} stroke={COR.verm} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
      {kF > 0 && (
        <g transform={`translate(${x} ${y + H_ / 2 + 52}) rotate(-6) scale(${kF.toFixed(3)})`} filter="url(#tinta)">
          <path d="M-118 -38 L116 -44 L122 36 L-114 40 Z" fill={COR.verm} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
          <text x={2} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={54} fill={COR.papelClaro} letterSpacing={1}>FRACOS?</text>
        </g>
      )}
    </g>
  );
};
/** selo "MAIS FRACOS DA BÍBLIA?" (bate em "mais"), riscado com X vermelho em "Bíblia" */
const SeloFracos: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => {
  const t = M.mais - 0.05;
  if (a < t) return null;
  const k = mola(a, t, { damping: 10, stiffness: 300 });
  const sc = 1.7 - 0.7 * Math.min(k, 1.15);
  const tx = M.biblia + 0.06;
  const r1 = c01((a - tx) / 0.14), r2 = c01((a - tx - 0.12) / 0.14);
  const apaga = c01((a - tx - 0.3) / 0.4);
  const W = 1040;
  return (
    <g>
      <g transform={`translate(${x} ${y}) rotate(-4) scale(${sc.toFixed(3)})`} opacity={Math.min(1, k * 2.5)} filter="url(#tinta)">
        <path d={`M${-W / 2 + 10} -70 L${W / 2} -80 L${W / 2 + 8} 64 L${-W / 2} 74 Z`} fill={COR.tinta} opacity={0.28} transform="translate(12 14)" />
        <path d={`M${-W / 2 + 10} -70 L${W / 2} -80 L${W / 2 + 8} 64 L${-W / 2} 74 Z`} fill={lerp(0, 1, apaga) > 0.5 ? "#efe4cc" : COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
        <path d={`M${-W / 2 + 30} -50 L${W / 2 - 20} -58 L${W / 2 - 14} 44 L${-W / 2 + 22} 52 Z`} fill="none" stroke={COR.tinta} strokeWidth={3} strokeDasharray="14 10" opacity={0.5} />
        <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={88} fill={COR.tinta} opacity={1 - 0.45 * apaga} letterSpacing={2}>
          OS <tspan fill={COR.verm}>MAIS FRACOS</tspan> DA BÍBLIA?
        </text>
      </g>
      <g stroke={COR.verm} strokeWidth={30} strokeLinecap="round" fill="none" filter="url(#tinta)">
        {r1 > 0 && <path d={`M${x - 470} ${y - 120} L${lerp(x - 470, x + 470, r1)} ${lerp(y - 120, y + 110, r1)}`} />}
        {r2 > 0 && <path d={`M${x + 470} ${y - 130} L${lerp(x + 470, x - 470, r2)} ${lerp(y - 130, y + 120, r2)}`} />}
      </g>
    </g>
  );
};
/** ovelha pequena no canto, coçando a cabeça */
const OvelhaCoca: React.FC<{ a: number; x: number; y: number; s: number }> = ({ a, x, y, s }) => {
  const depoisX = a > M.biblia + 0.35;
  const coca = Math.sin(a * 22) * 9;
  const hit = M.mais - 0.05;
  const pulo = a > hit && a < hit + 0.5 ? Math.sin(((a - hit) / 0.5) * Math.PI) * 26 : 0;
  return (
    <g>
      <G2 x={0} y={0} s={1}>
        <Ov a={a} k={4} x={x} y={y - pulo * s} s={s} rot={depoisX ? 0 : -4 + Math.sin(a * 2) * 2}
          expr={depoisX ? "firme" : a > hit ? "surpresa" : "medo"} reacao={a > hit && a < hit + 0.5}
          olho={depoisX ? [-10, 0] : [-22, -14]}
          maoD={depoisX ? [70, -80] : [72 + coca * 0.4, -222 + coca]} maoE={depoisX ? [-70, -70] : [-66, -70]} />
      </G2>
      {!depoisX && [0, 1].map((i) => {
        const ph = (a * 0.9 + i * 0.5) % 1;
        return <text key={i} x={x + (40 + i * 46) * s} y={y - (330 + ph * 70) * s} fontFamily={FONTE.titulo} fontSize={(54 - i * 10) * s} fill={COR.tinta} opacity={Math.sin(ph * Math.PI)} transform={`rotate(${12 + i * 10} ${x + (40 + i * 46) * s} ${y - (330 + ph * 70) * s})`} filter="url(#tinta)">?</text>;
      })}
    </g>
  );
};
const OV3: Pt = [1640, 1062];
const cenaSplit = (a: number) => {
  const vivo = a > M.dois - 0.1 ? 1 : 0;
  return (
    <>
      <F n="mesaPapel" />
      <V>
        <PapelMoldura q={QD} />
        <PapelMoldura q={QJ} />
      </V>
      <Moldura q={QD}>{miniDavi(a)}</Moldura>
      <Moldura q={QJ}>{miniJesus(a)}</Moldura>
      <V>
        <BordaMoldura q={QD} rotulo="DAVI" />
        <BordaMoldura q={QJ} rotulo="JESUS" />
        {/* "os dois": os dois rótulos piscam */}
        {vivo > 0 && a < M.dois + 0.5 && [QD, QJ].map((Q, i) => <Impacto key={i} a={a} de={M.dois - 0.05} x={Q.x} y={Q.y + Q.h / 2 + 46} r={90} n={8} />)}
        <MedidorFe a={a} x={960} y={410} />
        <SeloFracos a={a} x={930} y={845} />
        <Impacto a={a} de={M.mais - 0.05 + 0.08} x={930} y={845} r={360} n={14} />
        <OvelhaCoca a={a} x={OV3[0]} y={OV3[1]} s={0.82} />
      </V>
    </>
  );
};

// ================================================================== H4 — as 3 cartas
const CARTAS: { x: number; y: number; rot: number }[] = [{ x: 570, y: 500, rot: -7 }, { x: 940, y: 470, rot: 2 }, { x: 1310, y: 505, rot: 6 }];
const CW = 320;
const tCarta = (i: number) => M.tres + 0.02 + i * 0.13;
const pousa = (i: number) => tCarta(i) + 0.3;
const OX = 1585, OY = 1005, OS = 1.36;
const cenaCartas = (a: number, foco = false) => {
  const tEntra = M.ansioso - 0.12, tPousa = tEntra + 0.36;
  const [ox, oy] = arco(a, tEntra, tPousa, [2180, OY], [OX, OY], 130, Easing.out(Easing.quad));
  const [sx, sy] = amassa(a, [tPousa], 0.22, 0.4);
  const chegou = a >= tEntra;
  const t3 = M.terceira - 0.05;
  const treme3 = a > t3 ? (a < M.ninguem ? 1 : 0.45) : 0;
  const cad = k01(a, t3 + 0.12, t3 + 0.42);
  const bri = k01(a, t3 + 0.35, t3 + 0.9) * (0.85 + 0.15 * Math.sin(a * 5));
  const deus = Math.exp(-4 * Math.max(0, a - M.deus)) * (a > M.deus ? 1 : 0);
  const olhaCarta3 = a > t3 - 0.05;
  return (
    <>
      <F n="mesaPapel" />
      <V>
        {CARTAS.map((c, i) => {
          const t0 = tCarta(i), t1 = pousa(i);
          if (a < t0) return null;
          const [x, y, ang] = arco(a, t0, t1, [c.x + (i - 1) * 140, -220], [c.x, c.y], 60, Easing.in(Easing.quad));
          const voando = a < t1;
          const [ax, ay] = amassa(a, [t1], 0.2, 0.35);
          const giro = voando ? c.rot + (1 - (a - t0) / (t1 - t0)) * (i % 2 ? -40 : 40) + 0 * ang : c.rot;
          const t = i === 2 ? treme3 : 0;
          return (
            <g key={i}>
              <ellipse cx={c.x + 12} cy={c.y + 128} rx={CW * 0.55 * (voando ? 0.6 : 1)} ry={22} fill={COR.tinta} opacity={voando ? 0.08 : 0.16} />
              <G2 x={x} y={y + 4 * Math.sin(a * 1.6 + i)} s={1} rot={giro} sx={ax} sy={ay}>
                <CartaNumerada id={`c1${i}${foco ? "f" : ""}`} n={i + 1} w={CW} a={a} treme={t} cadeado={i === 2 ? cad : 0} brilho={i === 2 ? bri : 0.35 * deus} />
              </G2>
              <Poeira a={a} de={t1} x={c.x} y={c.y + 110} s={0.9} />
            </g>
          );
        })}
        {foco && a > M.quase - 0.05 && (
          <g transform={`translate(${CARTAS[2].x + 150} ${CARTAS[2].y - 170 + 8 * Math.sin(a * 2.4)}) rotate(12) scale(${pk(a, M.quase - 0.05, 0.4)})`} filter="url(#tinta)">
            <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={120} fill={COR.verm} stroke={COR.tinta} strokeWidth={5} paintOrder="stroke">?</text>
          </g>
        )}
        {cad > 0 && <Impacto a={a} de={t3 + 0.42} x={CARTAS[2].x + CW * 0.34} y={CARTAS[2].y + 50} r={70} n={8} />}
        {chegou && (
          <g>
            <ellipse cx={ox + 6} cy={OY + 6} rx={90 * OS} ry={13 * OS} fill={COR.tinta} opacity={0.18} />
            <G2 x={0} y={0}>
              <Ov a={a} k={6} x={ox} y={oy} s={OS} ss={[sx, sy]} rot={a < tPousa ? 8 : (olhaCarta3 ? -5 : -2) + Math.sin(a * 37) * 0.8}
                expr={a < tPousa + 0.1 ? "surpresa" : "medo"} olho={olhaCarta3 ? [-34, 4] : [-26, -4]}
                maoE={[-58, -150 + Math.sin(a * 30) * 3]} maoD={[34, -152 + Math.cos(a * 30) * 3]} orelha={-0.3}
                objPeito={<g transform="translate(0 -96) scale(0.42)"><PulsoCoracao a={a} bpm={150} texto={false} /></g>} />
              <g transform={`translate(${ox} ${oy}) scale(${OS})`}><SuorNervoso a={a} /></g>
            </G2>
          </g>
        )}
      </V>
    </>
  );
};
/** close final: a carta 3 com cadeado brilhando e a ovelha fazendo "shhh" para a câmera */
const cenaShh = (a: number) => {
  const t = M.ninguem - 0.06;
  const kM = acao(a, t, 0, 1, { prep: 0.14, dur: 0.14, recuo: 0.2, sobra: 0.12, assenta: 0.5 });
  const repouso: Pt = [70, -64], boca: Pt = [10, -158];
  const mao: Pt = [lerp(repouso[0], boca[0], kM), lerp(repouso[1], boca[1], kM)];
  const olhaCarta = a > M.conta + 0.05 && a < M.conta + 0.55;
  const s = 2.3, ox = 1500, oy = 1125;
  const bri = 0.85 + 0.15 * Math.sin(a * 4);
  const shh = c01((a - t - 0.12) / 0.15);
  return (
    <>
      <F n="mesaPapel" style={fundoPerto(1150, 520, 1.5, 3, "brightness(0.95)")} />
      <V>
        <Brilho cx={620} cy={460} rx={520} ry={400} cor="#fff1c4" op={0.5 * bri} />
        <G2 x={620} y={460 + 6 * Math.sin(a * 1.5)} s={1} rot={-4 + Math.sin(a * 31) * 1.2}>
          <CartaNumerada id="c1close" n={3} w={470} a={a} treme={0.35} cadeado={1} brilho={bri} />
        </G2>
        {/* "?" boiando sobre a carta */}
        <g transform={`translate(${620 + 230} ${220 + 10 * Math.sin(a * 2.4)}) rotate(${10 + 4 * Math.sin(a * 1.7)}) scale(${pk(a, M.conta - 0.05, 0.4)})`} filter="url(#tinta)">
          <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={170} fill={COR.verm} stroke={COR.tinta} strokeWidth={5} paintOrder="stroke">?</text>
        </g>
        <G2 x={0} y={0}>
          <Ov a={a} k={7} x={ox} y={oy + 4 * Math.sin(a * 2.2)} s={s} rot={-2 + Math.sin(a * 1.4) * 1}
            expr={a > t + 0.1 ? (olhaCarta ? "feliz" : "doce") : "medo"} olho={olhaCarta ? [-40, -6] : [0, 4]} vira={olhaCarta ? -0.35 : 0}
            maoD={mao} maoE={[-70, -62]} orelha={a > t + 0.1 ? 0.2 : -0.2}
            objPeito={<g transform="translate(0 -96) scale(0.42)"><PulsoCoracao a={a} bpm={140} texto={false} /></g>} />
        </G2>
        {/* braço + casco por cima do rosto (o braço da Ovelha2 passa por trás da cabeça) */}
        {kM > 0.6 && (
          <g transform={`translate(${ox} ${oy + 4 * Math.sin(a * 2.2)}) scale(${s})`} filter="url(#t2)" strokeLinecap="round">
            <path d={`M44 -112 Q46 -150 ${mao[0]} ${mao[1] + 6}`} stroke="#3b2416" strokeWidth={32} fill="none" />
            <path d={`M44 -112 Q46 -150 ${mao[0]} ${mao[1] + 6}`} stroke="#fff7ea" strokeWidth={24} fill="none" />
            <rect x={mao[0] - 7} y={mao[1] - 34} width={14} height={40} rx={7} fill="#8a5631" stroke="#3b2416" strokeWidth={4} />
          </g>
        )}
        {shh > 0 && (
          <g filter="url(#tinta)" opacity={shh}>
            {[0, 1, 2].map((i) => {
              const ph = (a * 1.2 + i * 0.33) % 1;
              return <path key={i} d={`M${ox + 190 + ph * 70} ${oy - 400 + i * 44 - ph * 16} q26 -12 52 0`} stroke={COR.tinta} strokeWidth={7} fill="none" strokeLinecap="round" opacity={Math.sin(ph * Math.PI)} />;
            })}
            <text x={1880} y={oy - 640} textAnchor="end" fontFamily={FONTE.mao} fontSize={104} fill={COR.tinta} transform={`rotate(-8 1700 ${oy - 640})`}>shhh…</text>
          </g>
        )}
      </V>
    </>
  );
};

// ================================================================== PLANOS
const NAO = M.nao;
export const PLANOS1: Plano[] = [
  // 1 · quadro 0: madrugada, 03:12, a ovelha deitada de olhos arregalados, coração disparado; título na tela; câmera desce.
  //     "Não.": antecipação (sombra + câmera recua) → carimbo NÃO bate (hit-stop, tremor) → ela vira o rosto pra câmera.
  {
    de: 0,
    cam: (a) => {
      const b = congela(a, [NAO], 4);
      if (b < NAO - 0.22) return camEntre(b, 0, NAO - 0.22, [1.5, 990, 500], [1.62, 975, 590], Easing.inOut(Easing.sin));
      if (b < NAO) return camEntre(b, NAO - 0.22, NAO, [1.62, 975, 590], [1.56, 985, 585], Easing.out(Easing.quad));
      return camEntre(b, NAO, NAO + 0.2, [1.56, 985, 585], [1.72, 960, 605], Easing.out(Easing.cubic));
    },
    tremor: (a) => tremor(a, [NAO], 22, 0.45),
    cena: (a) => {
      const b = congela(a, [NAO], 4);
      const vira = b > NAO + 0.02;
      const sus = b > NAO - 0.02 && b < NAO + 0.04 ? 1 : 0;
      const pulo = vira ? Math.max(0, Math.sin(c01((b - NAO - 0.02) / 0.35) * Math.PI)) * 16 : 0;
      const [hx, hy] = [Q18.cx, Q18.linhaCobertor];
      const hs = vira ? 1 + 0.06 * Math.exp(-(b - NAO) * 9) * Math.cos((b - NAO) * 30) : 1 - 0.04 * sus;
      const bpm = b > NAO ? 172 : 138;
      const olhar: Pt = vira ? [0, 1] : [2.5 * Math.sin(b * 1.1), -5];
      const pisc = !vira && pisca(b, 2);
      const rab = c01(1 - (b - NAO) / 0.4);
      return (
        <>
          <F n="quartoMadrugada" />
          <V>
            {/* rabiscos de pensamento girando sobre a cabeça (somem no NÃO) */}
            {rab > 0 && (
              <g transform={`translate(${hx + 150} ${hy - 190}) rotate(${b * 40}) scale(${0.62 * (vira ? 1 + (b - NAO) * 2 : 1)})`} opacity={0.8 * rab} filter="url(#t2)">
                <BolaRabiscos r={46} junta={0.25 + 0.15 * Math.sin(b * 2)} a={b} n={6} seed={3} />
              </g>
            )}
            <G2 x={hx} y={hy - pulo}>
              <g transform={`translate(0 ${DEITADA.cabeca[1]}) scale(${hs.toFixed(3)} ${(2 - hs).toFixed(3)}) translate(0 ${-DEITADA.cabeca[1]})`}>
                <OvelhaDeitada id="od1" camada="fundo" a={b} travesseiro={false} rosto={vira ? "camera" : "teto"} expr="surpresa"
                  olhar={olhar} piscar={pisc} reacao={vira && b < NAO + 0.7} vira={vira ? 0 : 0} orelha={vira ? 0.2 : -0.45} />
              </g>
            </G2>
            <g transform={`translate(0 ${(-pulo * 0.4).toFixed(1)})`}><CamaFrente k={0} /></g>
            <G2 x={hx} y={hy - pulo * 0.4}>
              <OvelhaDeitada id="od1f" camada="frente" a={b} cobertor={false} bpm={bpm} />
            </G2>
          </V>
        </>
      );
    },
    hud: (a) => {
      const [tx, ty] = tremor(a, [NAO], 14, 0.45);
      return (
        <H>
          <g transform={`translate(${tx} ${ty})`}>
            <TituloPergunta a={a} hit={NAO} />
            <CarimboNao a={a} t={NAO} x={1395} y={650} s={1.0} rot={-9} />
            <QuadroImpacto a={a} t={NAO} x={1395} y={650} r={360} />
          </g>
        </H>
      );
    },
  },
  // 2 · "Davi escreveu que o coração dele…" — palácio à noite, Davi escreve; em "coração" o coração aparece e ele olha pro peito
  {
    de: T.H2 - 0.06,
    cam: (a, de) => camEntre(a, de, M.disparava, [1.2, 960, 640], [1.42, 880, 700], Easing.inOut(Easing.sin)),
    cena: (a) => cenaDavi(a, false),
  },
  // 3 · "…disparava." — close no peito: mão no peito, o coração dispara (TUM TUM), tremidinha a cada batida
  {
    de: M.disparava - 0.04,
    cam: (a, de) => camEntre(a, de, M.e2, [1.08, 960, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    tremor: (a) => somaT(tremor(a, [M.disparava + 0.02], 12, 0.3), a > M.disparava ? [Math.sin(a * 70) * 2.4 * Math.max(0, Math.sin(a * Math.PI * 2 * 2.8)), 0] : [0, 0]),
    cena: (a) => cenaDavi(a, true),
  },
  // 4 · "E Jesus suou como gotas…" — Getsêmani: Jesus ora na pedra, discípulos dormem; gotas começam em "suou"
  {
    de: M.e2 - 0.06,
    cam: (a, de) => camEntre(a, de, M.sangue, [1.12, 980, 600], [1.4, 940, 700], Easing.inOut(Easing.sin)),
    cena: (a) => cenaJesus(a),
  },
  // 5 · "…de sangue." — close nas gotas (vermelho-escuras, estilizadas) com o luar; carimbo LC 22:44
  {
    de: M.gotas + 0.32,
    cam: (a, de) => camEntre(a, de, T.H3, [1.0, 960, 540], [1.1, 960, 470], Easing.out(Easing.quad)),
    cena: (a) => cenaGotas(a),
    hud: () => <H><Carimbo texto="LC 22:44" de={q(M.sangue)} /></H>,
  },
  // 6 · "Se ansiedade fosse falta de fé, os dois…" — tela dividida (Davi | Jesus); o medidor de FÉ despenca: "FRACOS?"
  {
    de: T.H3 - 0.06,
    cam: (a, de) => camEntre(a, de, M.mais - 0.1, [1.0, 960, 540], [1.06, 975, 560], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [M.falta3 + 0.2], 8, 0.3),
    cena: (a) => cenaSplit(a),
  },
  // 7 · "…seriam os mais fracos da Bíblia." — selo bate; em "Bíblia" o X vermelho risca; a ovelha coça a cabeça
  {
    de: M.mais - 0.3,
    cam: (a, de) => a < M.biblia ? camEntre(a, de, M.biblia, [1.12, 1000, 600], [1.18, 1000, 610]) : camEntre(a, M.biblia, M.biblia + 0.25, [1.18, 1000, 610], [1.1, 990, 590], Easing.out(Easing.cubic)),
    tremor: (a) => somaT(tremor(a, [M.mais - 0.05 + 0.08], 14, 0.35), tremor(a, [M.biblia + 0.12], 10, 0.3)),
    cena: (a) => cenaSplit(a),
  },
  // 8 · "Três coisas que Deus faz com o ansioso." — 3 cartas caem em cascata; a ovelha ansiosa entra e olha
  {
    de: M.tres - 0.1,
    cam: (a, de) => camEntre(a, de, M.a4, [1.0, 960, 540], [1.08, 1060, 560], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [0, 1, 2].map(pousa), 6, 0.22),
    cena: (a) => cenaCartas(a),
  },
  // 9 · "A terceira quase…" — a carta 3 treme, ganha cadeado dourado e brilho
  {
    de: M.a4 - 0.06,
    cam: (a, de) => camEntre(a, de, M.ninguem, [1.36, 1240, 640], [1.5, 1240, 650], Easing.inOut(Easing.sin)),
    tremor: (a) => tremor(a, [M.terceira - 0.05 + 0.42], 8, 0.25),
    cena: (a) => cenaCartas(a, true),
  },
  // 10 · "…ninguém conta." — close: a ovelha faz "shhh" para a câmera; a carta 3 brilha trancada (loop aberto)
  {
    de: M.ninguem - 0.2,
    cam: (a, de) => camEntre(a, de, T.I1a, [1.0, 960, 540], [1.07, 1000, 520], Easing.inOut(Easing.sin)),
    cena: (a) => cenaShh(a),
  },
];

/** frases da faixa de apoio desta parte */
export const APOIO_1: Ap[] = [
  { t: M.coracao - 0.05, txt: "DAVI: CORAÇÃO *DISPARADO*" },
  { t: M.suou - 0.05, txt: "JESUS: *GOTAS DE SANGUE*" },
  { t: M.falta3 - 0.05, txt: "SE FOSSE *FALTA DE FÉ*…" , ate: M.mais - 0.1 },
  { t: M.tres - 0.05, txt: "*3 COISAS* QUE DEUS FAZ" },
  { t: M.terceira - 0.05, txt: "A TERCEIRA *QUASE NINGUÉM* CONTA" },
];
/** instantes em que o rastreador acende um item (só nas partes 2, 3 e 4) */
export const ACENDE1: number[] = [];
void M.fimDisparava; void M.fimConta; void M.se; void M.jesus; void M.escreveu; void M.fracos; void M.quase; void M.fe1;
