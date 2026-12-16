// Planos do ep. 17 — PARTE 1 (0 → P1): gancho H1–H4 (porta batendo, Sansão × José, 4 armas, a casa, o 4º selo)
// e item 1 "LEVANTA DO SOFÁ" (I1a–I1e: Davi fica em casa, terraço, Golias, o sofá de madrugada).
// Todos os instantes vêm das palavras da narração (tempos.ts); nada de segundo fixo.
import React from "react";
import { Easing } from "remotion";
import { Carimbo, COR, FONTE, XErrado } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { amassa, arco, balanco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, mola, passo, Poeira, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Sombra } from "../05-teste-dinamica/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { Interroga, k01, PopIn, Txt, Visto } from "../07-juizo-final/fx";
import { CoroaCabeca } from "../10-oracao-que-deus-nao-ouve/elenco";
import { ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Cachos, CamaPalacio, CobertaReal, DAVI_REI, DaviNaCama, DaviRei, Jose, Parapeito, Sansao, TesouraMechas } from "./elenco";
import { BanhoDistante, CelularTela, Exercito, LuzTela, OvelhaSofa, PortaGrande, SeloVerbo, VERBOS17 } from "./elenco2";
import { Abajur, Bandeira, BarraForca, Cadeado, CasaNoite, Couraca, Elmo, Espada, Funda, GOLIAS, Lanca, Mesinha17, Pedra, Rasgo, Relogio, TelhadosLonge } from "./extra1";
import { fimPalavra, palavra, T } from "./tempos";

/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
const wf = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};

const M = {
  // gancho
  tentacao: w("H1", "tentação?"), forca: w("H1", "Força"), vontade: w("H1", "vontade?"), esquece: w("H1", "Esquece."),
  biblia: w("H1", "A", 2), bibliaW: w("H1", "Bíblia"), nunca: w("H1", "nunca"), aguentar: w("H1", "aguentar."),
  homem: w("H2", "homem"), forte: w("H2", "forte"), caiu: w("H2", "caiu"), segredo: w("H2", "segredo."), e2: w("H2", "E"), escravo: w("H2", "escravo"),
  sem: w("H2", "sem"), arma: w("H2", "arma"), venceu: w("H2", "venceu"), correndo: w("H2", "correndo."),
  quatro: w("H3", "quatro"), tentacao3: w("H3", "tentação."), e3: w("H3", "E"), primeira: w("H3", "primeira"), dentro: w("H3", "dentro"), casa3: w("H3", "casa."),
  quarta: w("H4", "quarta"), vergonha: w("H4", "vergonha."), e4: w("H4", "E"), funciona: w("H4", "funciona."),
  // item 1
  levanta: w("I1a", "levanta"), sofa: w("I1a", "sofá."),
  epoca: w("I1b", "época"), guerra: w("I1b", "guerra."), davi: w("I1b", "Davi"), mandou: w("I1b", "mandou"), exercito: w("I1b", "exército…"), ficou: w("I1b", "ficou"), casaB: w("I1b", "casa."),
  tarde: w("I1c", "tarde,"), levantou: w("I1c", "levantou"), foi: w("I1c", "foi"), terraco: w("I1c", "terraço…"), eC: w("I1c", "e"), viu: w("I1c", "viu"), mulher: w("I1c", "mulher"),
  derrubou: w("I1d", "derrubou"), golias: w("I1d", "Golias"), longe: w("I1d", "longe"), caiuD: w("I1d", "caiu"), sair: w("I1d", "sair"), casaD: w("I1d", "casa."), samuel: w("I1d", "Samuel,"),
  tentacaoE: w("I1e", "tentação"), nao: w("I1e", "não"), rua: w("I1e", "rua."), te: w("I1e", "Te", 2), sofaE: w("I1e", "sofá,"), madrugada: w("I1e", "madrugada,"), celular: w("I1e", "celular"),
  mao: w("I1e", "mão."), fimMao: wf("I1e", "mão."),
};

/** câmera: empurra até t1, depois soco curto em t2 */
const camSoco = (a: number, t0: number, t1: number, c0: Cam3, c1: Cam3, t2: number, c2: Cam3): Cam3 =>
  a < t2 - 0.04 ? camEntre(a, t0, t1, c0, c1) : camEntre(a, t2 - 0.04, t2 + 0.16, camEntre(t2 - 0.04, t0, t1, c0, c1), c2, Easing.out(Easing.cubic));
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);
/** pulso que decai depois de cada evento (0..~1) */
const pulso = (a: number, ts: number[], dec = 7) => ts.reduce((s, b) => (a >= b ? s + Math.exp(-dec * (a - b)) : s), 0);
/** boca "falando" por um trecho */
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;

// ================================================================== cenas reaproveitadas
// ---- H1: a porta batendo
const BAT = [0, 0.42, M.tentacao, 1.22, M.forca, 2.12, 2.5, M.esquece, 3.35, 3.72];

/** poeira caindo do batente a cada batida */
const PoeiraCai: React.FC<{ a: number; ts: number[]; x0: number; x1: number; y: number }> = ({ a, ts, x0, x1, y }) => (
  <g fill="#cdbf9f" stroke={COR.tinta} strokeWidth={2}>
    {ts.filter((b) => a >= b && a < b + 0.9).map((b) => Array.from({ length: 7 }, (_, i) => {
      const t = a - b, x = x0 + ((i * 97 + b * 300) % (x1 - x0)), yy = y + 30 * t + 900 * t * t * (0.6 + (i % 3) * 0.2);
      return <circle key={`${b}${i}`} cx={x + Math.sin(t * 9 + i) * 6} cy={yy} r={4 + (i % 3) * 2} opacity={1 - t / 0.9} />;
    }))}
  </g>
);

// ---- H2: split-screen Sansão (esq.) × José (dir.)
const cenaSplit = (a: number) => {
  const caiu = M.caiu, seg = M.segredo;
  const derruba = a > caiu;
  const raspado = a > seg + 0.35;
  const kc = ir(a, caiu, caiu + 0.22, 0, 1, Easing.in(Easing.quad));
  const [sx, sy] = amassa(a, [M.forte, caiu + 0.22], 0.2, 0.4);
  const flex = a < caiu ? Math.max(0, Math.sin((a - T.H2) * 5)) * 10 : 0;
  const dirAtivo = a > M.e2 - 0.1;
  const corre = a > M.e2 + 0.1;
  const fase = corre ? ((a - M.e2) / 0.55) % 1 : 0;
  const disparo = ir(a, M.correndo, M.correndo + 0.6, 0, 140, Easing.out(Easing.cubic));
  const JX = 1440 + disparo, JY = 1010;
  const scroll = corre ? (a - M.e2) * (900 + 600 * k01(a, M.correndo - 0.1, M.correndo + 0.3)) : 0;
  const venceu = a > M.venceu;
  return (
    <>
      <F n="ep15/portao" style={{ left: -480, clipPath: "inset(0px 480px 0px 480px)", filter: `saturate(${derruba ? 0.55 : 1}) brightness(${derruba ? 0.85 : 1})` }} />
      <F n="ep15/patio" style={{ left: 480, clipPath: "inset(0px 480px 0px 480px)", filter: `saturate(${dirAtivo ? 1.05 : 0.4}) brightness(${dirAtivo ? 1 : 0.75})` }} />
      <S_>
        {/* ---- esquerda: o mais forte */}
        <Brilho cx={480} cy={560} rx={360} ry={380} cor={derruba ? "#9a8f9e" : "#fff1c4"} op={derruba ? 0.25 : 0.45} />
        <Em x={480} y={1010} s={1.35}>
          <g transform={`scale(${sx * (1 + 0.12 * kc)} ${sy * (1 - 0.14 * kc)})`}>
            <Sansao id="sa1" a={a} pose={derruba ? (raspado ? "triste" : "fraco") : "forca"} comForca={!raspado}
              balanco={derruba ? balanco(a, [caiu, seg + 0.35], 14, 2.4, 3) : Math.sin(a * 6) * 6} sobe={flex}
              expr={derruba ? (raspado ? "triste" : "espanto") : "sorriso"} />
          </g>
        </Em>
        {derruba && <Poeira a={a} de={caiu + 0.2} x={480} y={1010} s={1.4} />}
        <Impacto a={a} de={caiu + 0.22} x={480} y={700} r={200} n={10} />
        {/* segredo: cadeado com brilho + tesoura cortando as tranças */}
        <PopIn a={a} t={seg - 0.05} x={230} y={420} s={1.05} rot={-10}><g opacity={0.95}><Brilho cx={0} cy={0} rx={160} ry={160} cor="#fff1c4" op={0.6} /><Cadeado /></g></PopIn>
        {a > seg && a < seg + 1.4 && (
          <Em x={480 + 118 * 1.35} y={1010 - 262 * 1.35} s={1.0} rot={18} espelho>
            <TesouraMechas abre={a < seg + 0.35 ? 0.5 + 0.5 * Math.sin((a - seg) * 30) : 0.15} cai={k01(a, seg + 0.35, seg + 1.2)} queda={300} mostraTesoura={a < seg + 0.9} />
          </Em>
        )}
        {a > seg && <Brilhos a={a} pts={[[300, 260, 18], [110, 430, 14], [290, 460, 12]]} />}
        {/* ---- direita: o escravo sem arma */}
        {corre && (
          <g stroke={COR.tinta} strokeWidth={5} strokeLinecap="round" opacity={0.55}>
            {Array.from({ length: 9 }, (_, i) => { const x = 980 + ((i * 140 - scroll) % 1100 + 1100) % 1100; return <path key={i} d={`M${x} ${1030 + (i % 3) * 14} l${60 + (i % 2) * 40} 0`} />; })}
          </g>
        )}
        {corre && [0, 1, 2].map((i) => {
          const t = ((a - M.e2) * 2.2 + i / 3) % 1;
          return <circle key={i} cx={JX - 110 - t * 160} cy={1000 - t * 40} r={20 + t * 26} fill="#e8d6aa" stroke={COR.tinta} strokeWidth={3} opacity={0.7 * (1 - t)} />;
        })}
        {venceu && <g opacity={0.6 + 0.4 * Math.sin(a * 6)}><Brilho cx={JX} cy={640} rx={360} ry={380} cor="#fff1c4" op={0.5} /></g>}
        <Em x={JX} y={JY - (corre ? Math.abs(Math.sin(fase * Math.PI * 2)) * 14 : 0)} s={1.3}>
          <Jose id="jo1" pose={corre ? "corre" : "pe"} fase={fase} expr={venceu ? "sorriso" : corre ? "fala" : "calmo"} />
        </Em>
        <PopIn a={a} t={M.sem - 0.05} x={1730} y={430} s={0.8} rot={15}><Espada /></PopIn>
        <Xis a={a} de={M.arma} cx={1730} cy={430} tam={190} sw={16} />
        {venceu && <Em x={1220} y={1010 + 340 * (1 - mola(a, M.venceu, { damping: 10, stiffness: 200 }))} s={1}><Bandeira a={a} h={330} /></Em>}
        {venceu && <Brilhos a={a} pts={[[1300, 560, 22], [1660, 560, 20], [1560, 300, 16], [1180, 360, 14]]} />}
        {!dirAtivo && <rect x={960} y={-40} width={1000} height={1160} fill="#2e2630" opacity={0.28} />}
        {dirAtivo && derruba && <rect x={-40} y={-40} width={1000} height={1160} fill="#2e2630" opacity={0.25} />}
        <Rasgo x={960} />
      </S_>
    </>
  );
};

// ---- H3/H4: pergaminho com os 4 selos
const SP: [number, number][] = [[640, 545], [1290, 545], [640, 735], [1290, 735]];
/** tS: instante em que cada selo bate (−1 = já está); vira4 0..1 vira o 4º em "?" vermelho */
const cenaPergaminho = (a: number, tS: number[], vira4 = 0, extraAtras?: React.ReactNode, extraFrente?: React.ReactNode) => (
  <>
    <F n="ep8/escrivaninha" />
    <S_>
      {extraAtras}
      <path d="M220 300 L1700 286 L1712 850 L210 864 Z" fill={COR.tinta} opacity={0.25} transform="translate(14 16)" />
      <path d="M220 300 L1700 286 L1712 850 L210 864 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
      <path d="M210 300 C160 300 160 864 210 864 M1712 286 C1762 286 1762 850 1712 850" stroke={COR.tinta} strokeWidth={6} fill="#e2cfa4" />
      <text x={960} y={400} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={68} fill={COR.tinta}>4 ARMAS CONTRA A <tspan fill={COR.verm}>TENTAÇÃO</tspan></text>
      <path d="M500 428 L1420 422" stroke={COR.tinta} strokeWidth={3} opacity={0.5} />
      {SP.map(([x, y], i) => <rect key={"v" + i} x={x - 200} y={y - 70} width={400} height={140} rx={20} fill="none" stroke={COR.tinta} strokeWidth={4} strokeDasharray="14 12" opacity={0.3} />)}
      {SP.map(([x, y], i) => {
        const t = tS[i];
        if (t >= 0 && a < t) return null;
        const k = t < 0 ? 1 : mola(a, t, { damping: 10, stiffness: 240 });
        const quarta = i === 3;
        const fl = quarta ? Math.abs(Math.cos(Math.PI * vira4)) : 1;
        const virou = quarta && vira4 > 0.5;
        return (
          <g key={i}>
            <Em x={x} y={y}>
              <g transform={`scale(${(2 - Math.min(k, 1.15)) * fl} ${2 - Math.min(k, 1.15)}) rotate(${[-3, 2, -2, 3][i]})`}>
                <SeloVerbo n={i + 1} texto={quarta ? "      " : VERBOS17[i]} tam={58} />
                {quarta && !virou && <text x={40} y={20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta} opacity={0.5}>· · ·</text>}
                {virou && <g transform="translate(38 -6)"><Interroga s={0.62} cor={COR.verm} /></g>}
              </g>
            </Em>
            {t >= 0 && <Impacto a={a} de={t} x={x} y={y} r={130} n={8} />}
          </g>
        );
      })}
      {extraFrente}
    </S_>
  </>
);

// ---- sala da madrugada (I1a e I1e)
const SX = 1000, SY = 1000, SS_ = 1.5; // sofá
const MX = 1700; // mesinha (relógio + abajur)
const cenaSala = (a: number, o: { luz?: number; relogio?: number; abajur?: number; sombra?: React.ReactNode; frente?: React.ReactNode; ovelha: React.ReactNode }) => {
  const luz = o.luz ?? 0;
  return (
    <>
      <F n="ep4/sala" style={{ filter: `brightness(${0.5 + 0.5 * luz}) saturate(${0.55 + 0.45 * luz}) hue-rotate(${-12 * (1 - luz)}deg)` }} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <rect x={-60} y={-60} width={2040} height={1200} fill="#1a2140" opacity={0.42 * (1 - luz)} style={{ mixBlendMode: "multiply" }} />
      </svg>
      <S_>
        {o.sombra}
        {o.ovelha}
        <Em x={MX} y={SY + 10} s={1.3}><Mesinha17 /></Em>
        <Em x={MX - 50} y={SY + 10 - 182 * 1.3} s={1.0 + 0.15 * (o.relogio ?? 0)}><Relogio a={a} /></Em>
        <Em x={MX + 80} y={SY + 10 - 182 * 1.3} s={0.9}><Abajur acesa={o.abajur ?? 0} /></Em>
        {o.frente}
      </S_>
    </>
  );
};

// ---- terraço ao pôr do sol (I1c, I1d)
const cenaTerraco = (a: number, escurece = 0, children?: React.ReactNode, frente?: React.ReactNode, perto = true) => (
  <>
    <F n="ep14/ceuTarde" style={{ filter: `brightness(${1 - 0.25 * escurece}) saturate(${1.1 - 0.3 * escurece})` }} />
    <S_>
      <Brilho cx={1500} cy={700} rx={420} ry={260} cor="#ffcf8a" op={0.55 - 0.25 * escurece} />
      <circle cx={1500} cy={760 + 30 * escurece} r={70} fill="#f6b25a" stroke={COR.tinta} strokeWidth={5} opacity={0.9} />
      <g transform="translate(0 830)"><TelhadosLonge x0={-60} x1={1980} cor="#b8906c" seed={2} alt={0.55} /></g>
      {perto && <g transform="translate(0 930)"><TelhadosLonge x0={-80} x1={1980} cor="#a17a5c" seed={7} alt={0.75} /></g>}
      {children}
      {frente}
    </S_>
  </>
);

// ================================================================== PLANOS
export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha GRANDE segurando a porta que bate; a pergunta já na tela. "Força de vontade?" barra esvazia; "Esquece." carimbo
  {
    de: 0, cam: (a) => camSoco(a, 0, M.esquece, [1.16, 960, 600], [1.05, 960, 560], M.esquece, [1.0, 960, 540]),
    cena: (a) => {
      const esc = M.esquece;
      const p = Math.min(1.3, pulso(a, BAT, 8));
      const esforco = a > M.forca - 0.05 && a < esc;
      const tr = esforco ? Math.sin(a * 70) * 6 : Math.sin(a * 40) * 2;
      const kE = ir(a, esc + 0.05, esc + 0.5, 0, 1, Easing.out(Easing.cubic));
      const [ax, ay] = amassa(a, BAT, 0.07, 0.25);
      const sh = 1.25 * Math.min(1, 0.4 + p) * (Math.sin(a * 55) * 4 + Math.sin(a * 31) * 2);
      const olhos = k01(a, esc + 0.35, esc + 0.6);
      const nivel = a < M.forca + 0.25 ? 1 : a < esc ? ir(a, M.forca + 0.25, esc - 0.05, 1, 0.14) : ir(a, esc, esc + 0.12, 0.14, 0);
      const kb = mola(a, M.forca - 0.05, { damping: 11, stiffness: 220 });
      return (
        <>
          <F n="ep8/lar" style={{ filter: "brightness(0.78) saturate(0.85)" }} />
          <S_>
            <Brilho cx={960} cy={560} rx={520} ry={420} cor="#ffe2a0" op={0.35} />
            <Em x={960} y={1010} s={1.25}><PortaGrande a={a} treme={Math.min(1, 0.35 + p)} tranca={1} /></Em>
            {/* postigo na porta: depois que ela escorrega, dois olhos amarelos esperam do outro lado */}
            <g transform={`translate(${960 + sh} 428)`}>
              <rect x={-50} y={-32} width={100} height={64} rx={8} fill="#1a1418" stroke={COR.tinta} strokeWidth={6} />
              {olhos > 0 && <g opacity={olhos}><ellipse cx={-18} cy={2} rx={11} ry={8 * olhos} fill="#f3df72" /><ellipse cx={20} cy={4} rx={10} ry={7 * olhos} fill="#f3df72" />
                <ellipse cx={-16} cy={2} rx={2.6} ry={6 * olhos} fill={COR.tinta} /><ellipse cx={22} cy={4} rx={2.4} ry={5 * olhos} fill={COR.tinta} /></g>}
              <path d="M-16 -32 L-16 32 M16 -32 L16 32" stroke="#5d5a5e" strokeWidth={7} />
            </g>
            <PoeiraCai a={a} ts={BAT} x0={780} x1={1140} y={300} />
            <Ov a={a} k={1} x={960} y={1035} s={2.05} ss={[ax * (1 + 0.16 * kE), ay * (1 - 0.3 * kE)]}
              expr={a > esc ? "chora" : esforco ? "nervosa" : "nervosa"} lagrima={a > esc ? 0.5 : 0} suor
              olho={a > esc ? [0, 10] : [Math.sin(a * 3) * 12, -10]}
              maoE={[lerp(-125, -118, kE) + tr, lerp(-205, -120, kE) + tr * 0.5]} maoD={[lerp(125, 118, kE) - tr, lerp(-205, -120, kE) - tr * 0.5]} />
            {a > M.forca - 0.05 && (
              <Em x={320} y={880} s={0.6 + 0.4 * Math.min(kb, 1.1)} rot={-3 + 2 * Math.sin(a * 3)}>
                <BarraForca nivel={nivel} alerta={a > M.vontade + 0.3 ? 1 : 0} a={a} />
              </Em>
            )}
            <CarimboGrande texto="ESQUECE" a={a} de={esc} x={1450} y={580} rot={-9} s={0.62} />
            <QuadroImpacto a={a} t={esc} x={1450} y={580} r={300} />
            <Impacto a={a} de={esc} x={320} y={640} r={180} n={10} />
          </S_>
        </>
      );
    },
    tremor: (a) => somaT(tremor(a, BAT.filter((b) => b !== M.esquece), 7, 0.25), tremor(a, [M.esquece], 18, 0.45)),
    hud: (a) => {
      const p = Math.min(1, pulso(a, BAT, 10));
      return (
        <H>
          <g filter="url(#tinta)" transform={`translate(960 118) rotate(-1.5) scale(${1 + 0.035 * p})`}>
            <path d="M-640 -78 L636 -86 L644 64 L-632 72 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
            <text x={0} y={36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={104} fill={COR.tinta} letterSpacing={2}>COMO VENCER A <tspan fill={COR.verm}>TENTAÇÃO?</tspan></text>
          </g>
        </H>
      );
    },
  },
  // 2 · "A Bíblia nunca mandou você aguentar." — a Bíblia cai na frente dela e abre com luz; ela olha, curiosa
  {
    de: M.biblia - 0.1, cam: push(1.02, 1.12, 960, 560, 1120, 600),
    cena: (a) => {
      const t0 = M.biblia - 0.05, tc = M.bibliaW + 0.12;
      const [bx, by, br] = arco(a, t0, tc, [1260, -260], [1260, 840], 0, Easing.in(Easing.quad));
      const [lx, ly] = amassa(a, [tc], 0.25, 0.35);
      const abre = a < tc ? 0.45 + 0.12 * Math.sin(a * 24) : a < M.nunca - 0.05 ? 0.3 : ir(a, M.nunca - 0.05, M.nunca + 0.4, 0.3, 1, Easing.out(Easing.back(1.4)));
      const luz = k01(a, M.nunca, M.nunca + 0.7);
      const olha = a > tc;
      return (
        <>
          <F n="ep8/lar" style={{ filter: `brightness(${0.78 + 0.2 * luz}) saturate(0.85)` }} />
          <S_>
            <Em x={470} y={1010} s={1.1}><PortaGrande a={a} treme={0.25} tranca={1} /></Em>
            {luz > 0 && <g opacity={luz} transform={`rotate(${a * 8} 1260 760)`}><Raios cx={1260} cy={760} de={0} ate={360} n={50} r0={300} r1={900} op={0.4} achata={1} seed={3} /></g>}
            <Brilho cx={1260} cy={760} rx={260 + 400 * luz} ry={200 + 260 * luz} cor="#fff1c4" op={0.3 + 0.55 * luz} />
            <Ov a={a} k={2} x={520} y={1040} s={1.7} ss={[1.14, 0.74]} expr={!olha ? "chora" : luz > 0.4 ? "doce" : "surpresa"} reacao={olha && luz < 0.4} lagrima={olha ? 0 : 0.5}
              olho={olha ? [20, -6] : [0, 10]} maoE={[-120, -110]} maoD={olha ? [130, -150] : [118, -110]} />
            <Em x={bx} y={by} rot={a < tc ? -18 + 15 * k01(a, t0, tc) + 0 * br : -3}>
              <g transform={`scale(${lx} ${ly})`}><g transform="translate(0 -200)"><LivroGrande w={760} h={380} abre={abre} capa="#6b3a2a" brilho={luz} linhas={6} /></g></g>
            </Em>
            <Poeira a={a} de={tc} x={1260} y={850} s={1.3} />
            <Brilhos a={a} pts={luz > 0.3 ? [[980, 520, 22], [1540, 500, 26], [1260, 400, 18], [1560, 720, 14]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.bibliaW + 0.12], 9, 0.3),
    hud: (a) => <H>{ET("AGUENTAR?", M.aguentar - 0.05, 1290, 250, 76, -3, COR.verm)}<Xis a={a} de={M.aguentar + 0.25} cx={1290} cy={250} tam={170} sw={16} /></H>,
  },
  // 3 · "O homem mais forte da Bíblia caiu por causa de um segredo." — split: Sansão flexiona, desaba; cadeado e tesoura
  {
    de: T.H2 - 0.1, cam: (a) => camSoco(a, T.H2, M.caiu, [1.5, 520, 600], [1.6, 500, 620], M.caiu + 0.2, [1.45, 520, 640]),
    cena: (a) => cenaSplit(a),
    tremor: (a) => tremor(a, [M.caiu + 0.22], 14, 0.4),
    hud: () => <H>{ET("O MAIS FORTE", M.forte - 0.05, 960, 170, 72, -2)}</H>,
  },
  // 4 · "E um escravo sem arma venceu correndo." — split inteiro: José correndo, sem espada, bandeira da vitória
  {
    de: M.e2 - 0.08, cam: (a) => camEntre(a, M.e2 - 0.08, M.correndo + 0.8, [1.0, 960, 560], [1.08, 1180, 560]),
    cena: (a) => cenaSplit(a),
    hud: () => <H>{ET("O MAIS FORTE", M.e2 - 0.5, 480, 170, 62, -2)}{ET("UM ESCRAVO", M.escravo - 0.05, 1440, 170, 62, 2)}</H>,
  },
  // 5 · "São quatro coisas que a Bíblia manda fazer com a tentação." — os 4 selos batem no pergaminho; a sombra espia e se esconde
  {
    de: T.H3 - 0.1, cam: push(1.0, 1.07, 960, 560, 980, 580),
    cena: (a) => {
      const sobe = ir(a, M.tentacao3 - 0.3, M.tentacao3 + 0.15, 0, 1, Easing.out(Easing.back(1.8)));
      const susto = a > M.tentacao3 + 0.55;
      const desce = ir(a, M.tentacao3 + 0.55, M.tentacao3 + 0.85, 0, 1, Easing.in(Easing.quad));
      const sombra = (
        <Em x={1560 + 300 * sobe - 340 * desce} y={830} s={1.5} rot={8 * sobe}>
          <Sombra expr={susto ? "susto" : "ri"} fase={a * 5} olho={[-16, 4]} maoE={[-150, -230]} maoD={[110, -80]} />
        </Em>
      );
      return cenaPergaminho(a, [0, 1, 2, 3].map((i) => M.quatro + 0.05 + i * 0.17), 0, sombra);
    },
    hud: () => <H>{ET("A TENTAÇÃO", M.tentacao3 - 0.05, 1520, 200, 58, 4, COR.verm)}</H>,
  },
  // 6 · "E a primeira começa dentro da sua casa." — casa à noite, câmera entra pela janela acesa
  {
    de: M.e3 - 0.1,
    cam: (a) => a < M.dentro - 0.2 ? camEntre(a, M.e3 - 0.1, M.dentro - 0.2, [1.0, 960, 560], [1.1, 960, 620]) : camEntre(a, M.dentro - 0.2, M.casa3 + 0.55, [1.1, 960, 620], [4.2, 960, 764], Easing.in(Easing.cubic)),
    cena: (a) => {
      const tv = 0.75 + 0.25 * Math.sin(a * 13) * Math.sin(a * 5.3);
      const dentro = (
        <g>
          <rect x={-140} y={-100} width={280} height={200} fill="#2a2c48" />
          <ellipse cx={-10} cy={10} rx={140} ry={90} fill="#bfe3f5" opacity={0.2 * tv} />
          <Em x={-6} y={96} s={0.36}><OvelhaSofa a={a} levanta={0} /></Em>
        </g>
      );
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Brilho cx={1430} cy={240} rx={200} ry={180} cor="#fff6d8" op={0.35} />
            <Em x={960} y={1064}><CasaNoite id="cn6" dentro={dentro} luz={tv} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DENTRO DA SUA CASA", M.dentro - 0.05, 1380, 200, 64, 2, COR.verm)}</H>,
  },
  // 7 · "A quarta dá vergonha. E é a que mais funciona." — o 4º selo vira "?" vermelho; a ovelha esconde o rosto; visto verde
  {
    de: T.H4 - 0.1,
    cam: (a) => camEntre(a, T.H4 - 0.1, M.quarta + 0.35, [1.0, 960, 560], [1.3, 1250, 680], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const vira4 = k01(a, M.quarta + 0.1, M.quarta + 0.45);
      const ko = mola(a, M.vergonha - 0.1, { damping: 12, stiffness: 180 });
      const espia = a > M.funciona;
      const OY = 1080 + 420 * (1 - Math.min(1, ko)), OVX = 1730;
      const tr = Math.sin(a * 9) * 3;
      const mE: [number, number] = [-22, -196 + tr], mD: [number, number] = [22, -196 - tr];
      const ov = (
        <g>
          <Ov a={a} x={OVX} y={OY} s={1.45} expr={espia ? "surpresa" : "sem-graca"} olho={espia ? [-18, -8] : [0, 8]} suor={!espia}
            maoE={espia ? [-80, -150] : mE} maoD={espia ? [30, -196] : mD} />
          {/* cascos por cima dos olhos (o braço da Ovelha passa por trás da cabeça) */}
          <g transform={`translate(${OVX} ${OY}) scale(1.45)`} strokeLinecap="round">
            {(espia ? [[50, 30, -196]] : [[-50, ...mE], [50, ...mD]]).map(([ox, x, y], i) => (
              <g key={i}>
                <path d={`M${ox} -122 Q${ox * 1.1} -170 ${x} ${y}`} stroke={COR.tinta} strokeWidth={30} fill="none" />
                <path d={`M${ox} -122 Q${ox * 1.1} -170 ${x} ${y}`} stroke={COR.la} strokeWidth={21} fill="none" />
                <circle cx={x} cy={y} r={15} fill={COR.casco} stroke={COR.tinta} strokeWidth={4} />
              </g>
            ))}
          </g>
          <PopIn a={a} t={M.funciona + 0.1} x={1545} y={735} s={1.3} rot={-10}><Visto /></PopIn>
          {espia && <Brilhos a={a} pts={[[1520, 640, 20], [1640, 690, 16], [1560, 830, 14]]} />}
          <Impacto a={a} de={M.quarta + 0.45} x={SP[3][0] + 40} y={SP[3][1]} r={150} n={10} />
        </g>
      );
      return cenaPergaminho(a, [-1, -1, -1, -1], vira4, undefined, ov);
    },
    tremor: (a) => tremor(a, [M.quarta + 0.45], 8, 0.3),
    hud: () => <H>{ET("VERGONHA", M.vergonha - 0.05, 1500, 230, 66, -3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 1 — "LEVANTA DO SOFÁ"
  // 8 · "Um: levanta do sofá." — virada; madrugada, ovelha largada no sofá com o celular; carimbo LEVANTA
  {
    de: T.I1a - 0.12, virada: true, cam: (a) => camSoco(a, T.I1a, M.levanta, [1.1, 1040, 620], [1.04, 1040, 600], M.levanta, [1.0, 980, 560]),
    cena: (a) => {
      const hit = M.levanta;
      const [sx, sy] = amassa(a, [hit + 0.05], 0.18, 0.4);
      const pul = a > hit ? Math.max(0, Math.sin((a - hit) * 14)) * 30 * Math.exp(-3 * (a - hit)) : 0;
      return cenaSala(a, {
        relogio: 0,
        ovelha: (
          <Em x={SX} y={SY} s={SS_}>
            <g transform={`translate(0 ${-pul}) scale(${sx} ${sy})`}>
              <OvelhaSofa a={a} levanta={0} expr={a > hit ? "boquiaberta" : "tedio"} reacao={a > hit} olho={a > hit ? [-8, -10] : [0, 6]} />
            </g>
          </Em>
        ),
        frente: (
          <>
            <CarimboGrande texto="LEVANTA" a={a} de={hit} x={1260} y={330} rot={-7} s={0.68} />
            <QuadroImpacto a={a} t={hit} x={1260} y={330} r={260} />
            <Impacto a={a} de={hit} x={1260} y={330} r={300} n={12} />
          </>
        ),
      });
    },
    tremor: (a) => tremor(a, [M.levanta], 14, 0.4),
  },
  // 9 · "Era a época em que os reis saíam pra guerra." — amanhecer: o exército sai pelo portão, estandartes
  {
    de: T.I1b - 0.1, cam: (a) => camEntre(a, T.I1b - 0.1, M.davi, [1.18, 1060, 640], [1.04, 1100, 580]),
    cena: (a) => {
      const t = a - T.I1b;
      return (
        <>
          <F n="ep14/muro" style={{ filter: "sepia(0.28) saturate(1.15) hue-rotate(-8deg)" }} />
          <S_>
            <Brilho cx={1310} cy={240} rx={360} ry={240} cor="#ffd79a" op={0.45} />
            <clipPath id="portao9"><rect x={1118} y={600} width={900} height={300} /></clipPath>
            <g clipPath="url(#portao9)">
              <Em x={1150 + 115 * t} y={842} s={0.7}><Exercito fase={a * 2} n={14} gap={66} cor="#4a3c3a" /></Em>
            </g>
            <Em x={560 + 150 * t} y={1010} s={1.55}><Exercito fase={a * 2 + 0.3} n={12} gap={70} cor="#3d3134" /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ÉPOCA DE GUERRA", M.guerra - 0.05, 1480, 220, 66, 2, COR.verm)}</H>,
  },
  // 10 · "Davi mandou o exército… e ficou em casa." — Davi na sacada acena tchau; boceja e entra
  {
    de: M.davi - 0.1, cam: push(1.04, 1.12, 960, 560, 880, 600),
    cena: (a) => {
      const bocejo = a > M.ficou && a < M.casaB;
      const anda = a > M.casaB;
      const dx = anda ? ir(a, M.casaB, M.casaB + 0.95, 0, -430, (k) => k) : 0;
      const DX = 860 + dx;
      const acena = Math.sin(a * 11) * 34;
      const kb = a < M.mandou - 0.05 ? 0 : a < M.ficou ? mola(a, M.mandou - 0.05, { damping: 12, stiffness: 220 }) : 1 - k01(a, M.ficou, M.ficou + 0.2);
      return (
        <>
          <F n="ep14/campo" style={{ filter: "sepia(0.2) saturate(1.1)" }} />
          <S_>
            <Brilho cx={1500} cy={300} rx={420} ry={260} cor="#fff1c4" op={0.4} />
            <Em x={1000 + 70 * (a - T.I1b)} y={640} s={0.32}><Exercito fase={a * 2} n={16} gap={64} cor="#5a4a48" /></Em>
            <Em x={DX} y={1080} s={1.38} espelho={anda}>
              <DaviRei id="dv10" pose={anda ? "andando" : bocejo ? "bocejo" : "pe"} fase={anda ? -dx / 220 : 0}
                expr={anda ? "calmo" : bocejo ? "surpresa" : "sorriso"} olho={anda ? [6, 0] : [18, -6]}
                {...(!anda && !bocejo ? { maoD: [120 + acena, -360] as [number, number], maoE: [-66, -120] as [number, number] } : {})} />
            </Em>
            <Em x={960} y={1104} s={1.25}><Parapeito w={1500} id="pp10" /></Em>
            <Balao x={DX + 380} y={420} texto="BOA GUERRA!" k={kb} tam={50} cauda={[-200, 120]} rot={-3} />
          </S_>
        </>
      );
    },
  },
  // 11 · "Uma tarde, ele levantou da cama," — palácio à tarde: Davi entediado na cama, boceja e levanta preguiçoso
  {
    de: T.I1c - 0.1, cam: push(1.0, 1.08, 900, 600, 1020, 600),
    cena: (a) => {
      const tl = M.levantou - 0.05;
      const fora = a > tl;
      const [x, y] = arco(a, tl, tl + 0.45, [760, 760], [1400, 1012], 70, Easing.inOut(Easing.quad));
      const [sx, sy] = amassa(a, [tl + 0.45], 0.2, 0.4);
      const boc = a < M.tarde ? 0 : ir(a, M.tarde, M.tarde + 0.5, 0, 1) * (a < tl - 0.15 ? 1 : 0);
      return (
        <>
          <F n="ep6/quarto" style={{ filter: "sepia(0.25) saturate(1.2)" }} />
          <S_>
            <Brilho cx={1520} cy={460} rx={420} ry={360} cor="#ffcf8a" op={0.5} />
            {!fora && <Em x={820} y={1000} s={1.3}><DaviNaCama id="dc11" bocejo={boc} arfa={Math.sin(a * 3)} /></Em>}
            {fora && (
              <>
                <Em x={820} y={1000} s={1.3}><CamaPalacio id="cp11" /><CobertaReal ate={0.55} arfa={0} /></Em>
                <Em x={x} y={a < tl + 0.45 ? y : 1012} s={1.32}>
                  <g transform={`scale(${sx} ${sy})`}>
                    <DaviRei id="dv11" pose={a > tl + 0.6 ? "bocejo" : "pe"} expr={a > tl + 0.6 ? "surpresa" : "calmo"} />
                  </g>
                </Em>
                <Poeira a={a} de={tl + 0.45} x={1400} y={1012} s={1.2} />
              </>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("UMA TARDE…", M.tarde - 0.05, 1460, 220, 64, 2)}</H>,
  },
  // 12 · "foi andar no terraço… e viu" — telhados ao pôr do sol; Davi passeia; em "viu" trava, zoom nos olhos
  {
    de: M.foi - 0.1,
    cam: (a) => camSoco(a, M.foi - 0.1, M.viu, [1.16, 560, 640], [1.16, 1000, 640], M.viu, [2.5, 1060, 690]),
    cena: (a) => {
      const viu = a > M.viu - 0.04;
      const x = ir(a, M.foi - 0.1, M.viu - 0.04, 420, 1000, (k) => k);
      return cenaTerraco(a, 0, (
        <>
          <Em x={x} y={1100} s={1.3}>
            <DaviRei id="dv12" pose={viu ? "viu" : "andando"} fase={(x - 420) / 208} expr={viu ? "surpresa" : "calmo"} olho={viu ? [16, -4] : [8, 0]} />
          </Em>
          {viu && <Brilhos a={a} pts={[[1082, 676, 14], [1040, 640, 10]]} />}
          <PopIn a={a} t={M.viu} x={1150} y={570} s={0.55} rot={10}><Txt x={0} y={30} t="!" tam={140} cor={COR.verm} /></PopIn>
        </>
      ), <Em x={960} y={1118} s={1.3}><Parapeito w={1500} id="pp12" /></Em>);
    },
    tremor: (a) => tremor(a, [M.viu], 8, 0.25),
  },
  // 13 · "uma mulher se banhando." — contraplano AO LONGE: telhado vizinho com toldo e biombo, vapor (nada de corpo)
  {
    de: M.mulher - 0.12, cam: push(1.12, 1.3, 1120, 620, 1170, 660),
    cena: (a) => cenaTerraco(a, 0.1, (
      <Em x={1170} y={840} s={0.5}><BanhoDistante a={a} cabeca={0.7} vapor={1} luz={0.8} /></Em>
    ), <Em x={960} y={1210} s={1.35}><Parapeito w={1500} vaso={false} id="pp13" /></Em>, false),
  },
  // 14 · "O homem que derrubou Golias de longe" — lembrança em sépia: a funda gira, a pedra voa, o gigante cai
  {
    de: T.I1d - 0.1, cam: (a) => camSoco(a, T.I1d - 0.1, M.golias, [1.08, 900, 600], [1.02, 960, 560], M.longe + 0.42, [1.0, 960, 540]),
    filtro: () => "sepia(0.85) saturate(0.9) contrast(1.05)",
    cena: (a) => {
      const solta = M.derrubou + 0.05, bate = M.golias + 0.02, cai = M.longe, chao = M.longe + 0.42;
      const voando = a > solta && a < bate;
      const [px, py] = arco(a, solta, bate, [560, 640], [1350, 410], 90);
      const tomba = a < bate ? 0 : a < cai ? 4 * Math.sin(Math.min(1, (a - bate) / 0.3) * Math.PI) * 0.8 + 3 : ir(a, cai, chao, 3, 78, Easing.in(Easing.quad));
      const [gx, gy] = amassa(a, [chao], 0.1, 0.3);
      const giro = a < solta ? a * 900 : 30;
      const venceu = a > chao;
      return (
        <>
          <F n="ep14/campo" />
          <S_>
            <Ps id="dv14" a={a} x={420} y={1010} s={1.1} {...DAVI_REI} manto={undefined} tunica="#b89a6a" expr={venceu ? "sorriso" : "calmo"} olho={[16, -6]}
              maoE={venceu ? [-90, -300] : [-70, -130]} maoD={a < solta ? [80 + Math.cos(a * 15) * 14, -330] : venceu ? [90, -300] : [150, -220]}
              frente={<g><Cachos />{!venceu && <g transform={`translate(${a < solta ? 80 + Math.cos(a * 15) * 14 : 150} ${a < solta ? -330 : -220})`}><Funda ang={giro} carregada={a < solta} L={a < solta ? 110 : 70} /></g>}</g>} />
            {voando && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, solta, bate, [560, 640], [1350, 410], 90); return [x, y]; }} larg={22} min={20} />}
            {voando && <Em x={px} y={py}><Pedra r={18} /></Em>}
            <Em x={1350} y={1010} s={1.9} rot={tomba}>
              <g transform={`scale(${gx} ${gy})`}>
                <Ps id="gl14" a={a} x={0} y={0} s={1} {...GOLIAS} expr={a > bate ? "espanto" : "sorriso"} olho={[-14, -2]} maoE={[-80, -110]} maoD={[110, -200]}
                  atras={<g transform="translate(118 -10)"><Lanca h={480} /></g>} frente={<g><Couraca /><Elmo /></g>} />
              </g>
            </Em>
            <QuadroImpacto a={a} t={bate} x={1350} y={410} r={150} />
            <Impacto a={a} de={bate} x={1350} y={410} r={90} n={10} />
            <Poeira a={a} de={chao} x={1600} y={1010} s={2} />
            {/* moldura de lembrança */}
            <path d="M-60 -60 L1980 -60 L1980 1140 L-60 1140 Z M960 70 C1600 70 1860 250 1860 540 C1860 830 1600 1010 960 1010 C320 1010 60 830 60 540 C60 250 320 70 960 70 Z" fillRule="evenodd" fill={COR.papel} opacity={0.75} />
          </S_>
        </>
      );
    },
    tremor: (a) => somaT(tremor(a, [M.golias + 0.02], 10, 0.3), tremor(a, [M.longe + 0.42], 20, 0.5)),
    hud: () => <H>{ET("GOLIAS", M.golias - 0.05, 1480, 190, 66, 3)}</H>,
  },
  // 15 · "caiu sem sair de casa. Segundo Samuel, onze." — de volta ao terraço: mão no rosto, a coroa escorrega e cai
  {
    de: M.caiuD - 0.1, cam: (a) => camEntre(a, M.caiuD - 0.1, T.I1e, [1.0, 960, 560], [1.28, 1000, 600]),
    cena: (a) => {
      const DX = 940, DY = 1140, DS = 1.75, CY = 1112 - 196 * 1.25 - 12;
      const tS = M.sair, tC = M.casaD + 0.05;
      const [cx, cy, cr] = a < tS ? [DX + 6 * DS, DY - 372 * DS + 8, -8 - 10 * k01(a, M.caiuD, tS)] : a < tC ? arco(a, tS, tC, [DX + 6 * DS, DY - 372 * DS + 8], [DX + 330, CY], 70) : [DX + 330, CY, 0];
      const giro = a < tS ? cr : a < tC ? cr * 2 + 60 : balanco(a, [tC], 18, 2.4, 2.5);
      const suspiro = Math.sin(a * 2.2) * 0.015;
      return cenaTerraco(a, 0.35, (
        <>
          <Em x={DX} y={DY + ir(a, M.samuel - 0.4, M.samuel + 1.2, 0, 70)} s={DS}><g transform={`scale(${1 + suspiro} ${1 - suspiro})`}><DaviRei id="dv15" pose="culpa" coroa={false} /></g></Em>
          <Em x={cx} y={cy} rot={giro}><CoroaCabeca y={0} s={0.52 * DS} /></Em>
        </>
      ), (
        <>
          <Em x={960} y={1112} s={1.25}><Parapeito w={1500} id="pp15" /></Em>
          <Impacto a={a} de={tC} x={DX + 330} y={CY} r={60} n={8} />
        </>
      ));
    },
    hud: () => <H>{ET("SEM SAIR DE CASA", M.sair - 0.05, 1440, 230, 66, -2, COR.verm)}<Carimbo texto="2 SM 11" de={q(M.samuel)} /></H>,
  },
  // 16 · "A tentação mais perigosa não te pega na rua." — rua de dia, vazia e segura: X vermelho, "NÃO É AQUI"
  {
    de: T.I1e - 0.1, cam: (a) => camSoco(a, T.I1e - 0.1, M.nao, [1.0, 860, 560], [1.08, 1000, 580], M.nao + 0.05, [1.02, 960, 560]),
    cena: (a) => {
      const para = a > M.nao - 0.1;
      const x = ir(a, T.I1e - 0.1, M.nao - 0.1, 330, 900, (k) => k);
      const bob = para ? 0 : passo(a, 2.2) * 16;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Brilho cx={1460} cy={240} rx={360} ry={260} cor="#fff1c4" op={0.5} />
            {[0, 1, 2].map((i) => { const bx = (300 + i * 260 + a * 90) % 2100 - 100, by = 260 + i * 50 + Math.sin(a * 3 + i) * 10; return <path key={i} d={`M${bx - 22} ${by} q11 -12 22 0 q11 -12 22 0`} stroke={COR.tinta} strokeWidth={4} fill="none" />; })}
            <Ov a={a} x={x} y={1040 - bob} s={1.4} expr={para ? "surpresa" : "feliz"} olho={para ? [0, -10] : [16, -2]}
              maoE={para ? [-110, -200] : [-80 + Math.sin(a * 9) * 20, -80]} maoD={para ? [110, -200] : [80 - Math.sin(a * 9) * 20, -80]} />
          </S_>
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}><XErrado cx={980} cy={560} tam={480} de={q(M.nao)} /></svg>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nao + 0.05], 12, 0.35),
    hud: () => <H>{ET("NÃO É AQUI", M.rua - 0.05, 1450, 300, 76, -3, COR.verm)}</H>,
  },
  // 17 · "Te pega no sofá, de madrugada, com o celular na mão." — 02:47, a sombra sobe por trás do sofá; ela LEVANTA num pulo e acende a luz
  {
    de: M.te - 0.1,
    cam: (a) => {
      const tJ = M.mao + 0.12;
      return a < tJ ? camEntre(a, M.te - 0.1, tJ, [1.0, 1000, 560], [1.2, 1060, 600]) : camEntre(a, tJ, tJ + 0.35, [1.2, 1060, 600], [1.02, 1120, 560], Easing.out(Easing.cubic));
    },
    cena: (a) => {
      const tJ = M.mao + 0.12, tP = tJ + 0.45, tL = tJ + 0.55;
      const lev = ir(a, tJ, tP, 0, 1, Easing.out(Easing.quad));
      const [sx, sy] = amassa(a, [tJ, tP], 0.2, 0.32);
      const luz = ir(a, tL, tL + 0.12, 0, 1);
      // sombra: sobe por trás do encosto e estica as mãos em volta da cabeça dela
      const sobe = k01(a, M.sofaE - 0.2, M.celular);
      const abraca = k01(a, M.madrugada, M.celular + 0.3);
      const foge = k01(a, tL, tL + 0.3);
      const SO: [number, number] = [SX - 230, 1010 - 190 * sobe + 300 * foge];
      const sS = 1.55 * (1 - 0.3 * foge);
      const mE: [number, number] = [lerp(-120, -150, abraca), lerp(-60, -120, abraca)], mD: [number, number] = [lerp(120, 84, abraca), lerp(-60, -142, abraca)];
      // celular: na mão (coord. do sofá) → voa para a almofada da esquerda
      const pulsoCel = a > M.celular ? Math.exp(-5 * (a - M.celular)) * Math.abs(Math.sin((a - M.celular) * 12)) : 0;
      const maoCel: [number, number] = [28, -210];
      const [cx, cy, cr] = a < tJ ? [maoCel[0], maoCel[1], -12] : arco(a, tJ, tJ + 0.42, maoCel, [-210, -186], 140);
      const celRot = a < tJ ? -12 : a < tJ + 0.42 ? cr * 3 : -80;
      const sentado = a < tJ;
      return cenaSala(a, {
        luz, relogio: pulso(a, [M.madrugada], 6), abajur: luz,
        sombra: (
          <Em x={SO[0]} y={SO[1]} s={sS}>
            <Sombra expr={a > tJ + 0.15 ? "susto" : abraca > 0.5 ? "ri" : "sonso"} fase={a * 5} olho={[8, 12]} maoE={mE} maoD={mD} garraE={abraca > 0.6} garraD={abraca > 0.6} />
          </Em>
        ),
        ovelha: (
          <Em x={SX} y={SY} s={SS_}>
            <g transform={`scale(${sx} ${sy})`}>
              <OvelhaSofa a={a} levanta={lev} celular={false} expr={sentado ? "tedio" : lev < 1 ? "surpresa" : "feliz"} olho={sentado ? [0, 6] : [10, -6]}
                {...(sentado ? { maoE: [-36, -92] as [number, number], maoD: [32, -84] as [number, number] } : lev >= 1 ? { maoE: [-90, -150] as [number, number], maoD: [170, -170] as [number, number] } : {})} />
            </g>
            <g transform={`translate(${cx} ${cy}) rotate(${celRot}) scale(${0.42 * (1 + 0.35 * pulsoCel)})`}><CelularTela a={a} brilho={1 - luz * 0.6} /></g>
            {sentado && <circle cx={32} cy={-180} r={12.5} fill={COR.casco} stroke={COR.tinta} strokeWidth={4} />}
            {sentado && <LuzTela de={[28, -250]} ate={[0, -292]} r={62} k={1} id="lt17" />}
            {a > M.celular && a < tJ && <Impacto a={a} de={M.celular} x={cx} y={cy} r={70} n={8} />}
          </Em>
        ),
        frente: (
          <>
            <Poeira a={a} de={tP} x={SX + 375} y={SY} s={1.2} />
            {luz > 0 && <Brilhos a={a} pts={[[MX + 80, 640, 22], [MX - 60, 560, 16]]} />}
          </>
        ),
      });
    },
    tremor: (a) => tremor(a, [M.mao + 0.12 + 0.45], 10, 0.3),
    hud: () => <H>{ET("MADRUGADA", M.madrugada - 0.05, 1500, 230, 60, 3)}</H>,
  },
];

export const APOIO_1: Ap[] = [
  // gancho
  { t: T.H1, txt: "COMO VENCER A *TENTAÇÃO*?" },
  { t: M.forca - 0.05, txt: "FORÇA DE VONTADE? *ESQUECE*" },
  { t: M.biblia - 0.05, txt: "A BÍBLIA NUNCA MANDOU *AGUENTAR*" },
  { t: T.H2, txt: "O MAIS FORTE *CAIU*" },
  { t: M.segredo - 0.1, txt: "POR CAUSA DE UM *SEGREDO*" },
  { t: M.e2 - 0.05, txt: "UM ESCRAVO *SEM ARMA*…" },
  { t: M.venceu - 0.05, txt: "…*VENCEU* CORRENDO" },
  { t: T.H3, txt: "4 COISAS CONTRA A *TENTAÇÃO*" },
  { t: M.e3 - 0.05, txt: "A 1ª COMEÇA *EM CASA*" },
  { t: T.H4, txt: "A 4ª DÁ *VERGONHA*" },
  { t: M.e4 - 0.05, txt: "E É A QUE MAIS *FUNCIONA*" },
  // item 1
  { t: T.I1a, txt: "1: *LEVANTA* DO SOFÁ" },
  { t: T.I1b, txt: "OS REIS SAÍAM PRA *GUERRA*" },
  { t: M.davi - 0.05, txt: "DAVI *FICOU EM CASA*" },
  { t: T.I1c, txt: "LEVANTOU DA *CAMA*…" },
  { t: M.foi - 0.05, txt: "…FOI ANDAR NO *TERRAÇO*" },
  { t: M.eC - 0.05, txt: "E VIU UMA MULHER *SE BANHANDO*" },
  { t: T.I1d, txt: "DERRUBOU *GOLIAS* DE LONGE" },
  { t: M.caiuD - 0.05, txt: "CAIU *SEM SAIR DE CASA*" },
  { t: T.I1e, txt: "NÃO TE PEGA *NA RUA*" },
  { t: M.te - 0.05, txt: "TE PEGA *NO SOFÁ*" },
  { t: M.madrugada - 0.05, txt: "DE MADRUGADA, *COM O CELULAR*" },
  { t: M.mao + 0.5, txt: "*LEVANTA!*" },
];

/** o item 1 acende no rastreador junto com o carimbo LEVANTA */
export const ACENDE1: number[] = [M.levanta];
