// Planos do ep. 18 — PARTE 2 (18,62 → 44,83): item 1 "NÃO FINGE" (ver claude/roteiro-18-ansiedade-falta-de-fe.md).
//  I1a  banheiro, close no espelho: a ovelha segura a máscara sorridente; o espelho mostra o rosto de verdade; a máscara cai → NÃO FINGE
//  I1b  caverna no deserto (Davi fugindo): escreve · coração dispara · pomba pousa na mão · voa sobre o deserto até o ninho · SL 55:4-6
//  I1c  deserto à noite: Davi de joelhos, braços abertos, sacos MEDO/TRAIÇÃO/FUGA sobem pra luz · mãos de luz o sustentam · SL 55:22
//  I1d  banheiro: a mãe chora encostada na porta · torneira aberta cobre o choro · sombra da criança na fresta · FALTA DE FÉ riscada ·
//       luz dourada entra pela basculante e pousa no ombro dela (o último plano é congelado pela pausa EU QUERO da parte 3).
// Todos os instantes vêm das palavras da narração (tempos.ts).
import React from "react";
import { Easing } from "remotion";
import { Carimbo, COR, FONTE } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { acao, amassa, arco, balanco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Fogueira2 } from "../../estilo/v2/cenario2";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, mola, pisca, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { ET, F, H, k01, Ov, Plano } from "./comum";
import { Davi, Mascara, MaosLuz, OvelhaMae, OvelhaMascara, Pena, PlacaPapel, Pomba, PulsoCoracao, RaioLuz, SACOS_DAVI, SacoPreocupacao, Torneira } from "./elenco";
import { B18, C18, D18, EstrelasPisca, FrestaLuz } from "./cenarios";
import { fimPalavra, palavra, T } from "./tempos";

type Pt = [number, number];
/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};
const wf = (bloco: string, txt: string, n = 1) => {
  try { return fimPalavra(bloco, txt, n); } catch { return T[bloco] + 1; }
};
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpPt = (p: Pt, r: Pt, k: number): Pt => [lerp(p[0], r[0], k), lerp(p[1], r[1], k)];
const c01 = (x: number) => Math.min(1, Math.max(0, x));
const suave = (x: number) => { const t = c01(x); return t * t * (3 - 2 * t); };
const somaT = (...l: [number, number][]): [number, number] => l.reduce((s, x) => [s[0] + x[0], s[1] + x[1]], [0, 0]);

const M = {
  um: T.I1a, nao: w("I1a", "não"), finge: w("I1a", "finge"), ta: w("I1a", "tá"), bem: w("I1a", "bem."),
  davi: T.I1b, escreveu: w("I1b", "escreveu:"), meu: w("I1b", "meu"), coracao: w("I1b", "coração"), dispara: w("I1b", "dispara"), no: w("I1b", "no"),
  peito: w("I1b", "peito."), fimPeito: wf("I1b", "peito."), quem: w("I1b", "Quem"), asas: w("I1b", "asas"), pomba: w("I1b", "pomba,"), pra: w("I1b", "pra"),
  voar: w("I1b", "voar"), descansar: w("I1b", "descansar."), salmo: w("I1b", "Salmo"), cinco: w("I1b", "cinco."),
  ele: T.I1c, naoC: w("I1c", "não"), escondeu: w("I1c", "escondeu."), eC: w("I1c", "E"), salmoC: w("I1c", "salmo:"), entrega: w("I1c", "entrega"),
  preocupacoes: w("I1c", "preocupações"), ao: w("I1c", "ao"), senhor: w("I1c", "Senhor,"), que: w("I1c", "que"), sustenta: w("I1c", "sustenta."),
  tem: T.I1d, mae: w("I1d", "mãe"), chora: w("I1d", "chora"), banheiro: w("I1d", "banheiro"), torneira: w("I1d", "torneira"), aberta: w("I1d", "aberta"),
  ninguem: w("I1d", "ninguém"), ouvir: w("I1d", "ouvir."), isso: w("I1d", "Isso"), naoD: w("I1d", "não"), falta: w("I1d", "falta"), fe: w("I1d", "fé."),
  e2: w("I1d", "É", 2), ali: w("I1d", "ali"), deus: w("I1d", "Deus"), te: w("I1d", "te"), encontra: w("I1d", "encontra."),
};
const FIM = T.P1; // a parte 3 começa aqui (o último plano é congelado em T.P1 − 0,14)

// ================================================================== peças pequenas desta parte
/** camada de desenho ao vivo (svg 1920×1080 sem filtro); personagens vão dentro de <V> (tremor de traço v2) */
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
/** brilho redondo (gradiente radial) */
const Halo: React.FC<{ id: string; x: number; y: number; rx: number; ry?: number; cor: string; op?: number; modo?: "screen" | "normal" }> = ({ id, x, y, rx, ry, cor, op = 1, modo = "screen" }) => (
  <g style={modo === "screen" ? { mixBlendMode: "screen" } : undefined}>
    <defs>
      <radialGradient id={id}><stop offset={0} stopColor={cor} stopOpacity={1} /><stop offset={0.5} stopColor={cor} stopOpacity={0.45} /><stop offset={1} stopColor={cor} stopOpacity={0} /></radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} opacity={op} />
  </g>
);
/** fogueira viva da caverna: chama respirando + brasas subindo */
const Fogo: React.FC<{ a: number }> = ({ a }) => {
  const [x, y] = C18.fogo;
  const fl = 1 + 0.07 * Math.sin(a * 17) + 0.04 * Math.sin(a * 29 + 1);
  const br = 0.85 + 0.12 * Math.sin(a * 11) + 0.06 * Math.sin(a * 23);
  return (
    <g>
      <Halo id="fg2h" x={x} y={y - 90} rx={560} ry={420} cor="#ffb35a" op={0.32 * br} />
      <g transform={`translate(${x} ${y}) scale(${(2 - fl).toFixed(3)} ${fl.toFixed(3)}) translate(${-x} ${-y})`}><Fogueira2 x={x} y={y} s={1.1} brilho={br} /></g>
      {Array.from({ length: 8 }, (_, i) => {
        const ph = (a * 0.75 + i * 0.137) % 1;
        const ex = x + (i - 3.5) * 9 + Math.sin(i * 3 + a * 2.3) * 34 * ph, ey = y - 120 - ph * 300;
        return <circle key={i} cx={ex} cy={ey} r={4.2 * (1 - ph) + 0.8} fill={i % 2 ? "#ffd27a" : "#ff9f4a"} opacity={1 - ph} />;
      })}
    </g>
  );
};
/** ondinhas de som (arcos dos dois lados de um ponto), k = força 0..1 */
const Ondas: React.FC<{ a: number; x: number; y: number; k: number; cor: string; r0?: number; abre?: number; per?: number; n?: number; sw?: number }> = ({ a, x, y, k, cor, r0 = 50, abre = 90, per = 0.7, n = 3, sw = 6 }) => {
  if (k <= 0.01) return null;
  return (
    <g fill="none" stroke={cor} strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const ph = ((a / per) + i / n) % 1, r = r0 + ph * abre, op = k * Math.sin(Math.PI * ph);
        const d = r * 0.62;
        return (
          <g key={i} opacity={op} strokeWidth={sw * (1 - 0.4 * ph)}>
            <path d={`M${x - d} ${y - d} A${r} ${r} 0 0 0 ${x - d} ${y + d}`} />
            <path d={`M${x + d} ${y - d} A${r} ${r} 0 0 1 ${x + d} ${y + d}`} />
          </g>
        );
      })}
    </g>
  );
};
/** frase escrita à mão (aparece da esquerda pra direita entre t0 e t1, com a pena na ponta) */
const Escrita: React.FC<{ id: string; a: number; x: number; y: number; txt: string; t0: number; t1: number; tam?: number; cor?: string; pena?: boolean }> = ({ id, a, x, y, txt, t0, t1, tam = 76, cor = COR.tinta, pena = true }) => {
  if (a < t0) return null;
  const p = c01((a - t0) / (t1 - t0)), W = txt.length * tam * 0.46 + 10;
  return (
    <g>
      <clipPath id={id}><rect x={x - 10} y={y - tam * 1.1} width={W * p + 10} height={tam * 1.6} /></clipPath>
      <text x={x} y={y} fontFamily={FONTE.mao} fontSize={tam} fill={cor} clipPath={`url(#${id})`}>{txt}</text>
      {pena && p < 1 && <g transform={`translate(${x + W * p} ${y - 8 + Math.sin(a * 40) * 6})`}><Pena s={0.9} rot={-35} /></g>}
    </g>
  );
};
/** peninha branca caindo (balança) */
const Peninha: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -30 C14 -20 16 8 0 30 C-14 8 -14 -20 0 -30 Z" fill="#fffdf8" stroke={COR.tinta} strokeWidth={3} strokeLinejoin="round" />
    <path d="M0 -24 L0 36" stroke={COR.tinta} strokeWidth={2.4} strokeLinecap="round" />
  </g>
);
/** pergaminho de fundo para a escrita (coordenadas de tela) */
const Pergaminho: React.FC<{ x: number; y: number; w: number; h: number; k: number }> = ({ x, y, w: W, h, k }) => (
  <g transform={`translate(${x + W / 2} ${y + h / 2}) rotate(-2) scale(${lerp(0.7, 1, k)})`} opacity={c01(k * 2)} filter="url(#tinta)">
    <path d={`M${-W / 2} ${-h / 2} L${W / 2} ${-h / 2 - 6} L${W / 2 + 6} ${h / 2} L${-W / 2 - 4} ${h / 2 + 4} Z`} fill="#f4e6c2" stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
    <path d={`M${-W / 2 - 14} ${-h / 2 - 8} C${-W / 2 - 34} ${-h / 2} ${-W / 2 - 34} ${h / 2} ${-W / 2 - 14} ${h / 2 + 10} M${W / 2 + 12} ${-h / 2 - 14} C${W / 2 + 32} ${-h / 2} ${W / 2 + 32} ${h / 2} ${W / 2 + 14} ${h / 2 + 6}`} fill="#e2cd9c" stroke={COR.tinta} strokeWidth={5} />
  </g>
);

// ================================================================== cenários (compostos)
/** caverna do deserto à noite com a fogueira viva */
const Caverna: React.FC<{ a: number; children?: React.ReactNode; frente?: React.ReactNode }> = ({ a, children, frente }) => (
  <>
    <F n="cavernaDeserto" />
    <H>
      <Fogo a={a} />
      {children}
      {frente}
    </H>
  </>
);
/** céu do deserto à noite, estrelas piscando */
const Deserto: React.FC<{ a: number; children?: React.ReactNode }> = ({ a, children }) => (
  <>
    <F n="ceuDeserto" />
    <H>
      <EstrelasPisca a={a} n={18} seed={7} y1={640} x0={120} x1={1240} />
      {children}
    </H>
  </>
);

// ================================================================== I1a — o espelho
// banheiro ampliado 2× em volta do espelho (o espelho do PNG vira o espelho grande do close)
const ESP = { x: 1112, y: 136, w: 436, h: 536 }; // vidro do espelho já ampliado
const OVX = 760, OVY = 1060, OVS = 2.1; // ovelha real
const T_SOLTA = M.finge, T_CHAO = M.finge + 0.32, T_QUICA = T_CHAO + 0.24, T_CARIMBO = M.ta - 0.02;
const ROSTO: Pt = [OVX, OVY - 188 * OVS];
const CHAO1: Pt = [430, 1000], CHAO2: Pt = [330, 1010];
const mascaraPos = (a: number): [number, number, number] => {
  if (a < T_SOLTA) return [ROSTO[0], ROSTO[1], -2];
  if (a < T_CHAO) { const [x, y] = arco(a, T_SOLTA, T_CHAO, ROSTO, CHAO1, 70, Easing.in(Easing.quad)); return [x, y, lerp(-2, -118, (a - T_SOLTA) / (T_CHAO - T_SOLTA))]; }
  if (a < T_QUICA) { const [x, y] = arco(a, T_CHAO, T_QUICA, CHAO1, CHAO2, 46); return [x, y, lerp(-118, -152, (a - T_CHAO) / (T_QUICA - T_CHAO))]; }
  return [CHAO2[0], CHAO2[1], -152 + balanco(a, [T_QUICA], 6, 3, 5)];
};
const cenaEspelho = (a: number) => {
  const solta = a >= T_SOLTA;
  const [mx, my, mr] = mascaraPos(a);
  const [sx, sy] = amassa(a, [T_CHAO, T_QUICA], 0.3, 0.3);
  const treme = a > M.nao - 0.1 && a < T_SOLTA ? 0.07 * Math.abs(Math.sin(a * 38)) : 0;
  const desce = k01(a, T_SOLTA, T_SOLTA + 0.35);
  const mao = lerpPt([34, -116], [66, -66], desce);
  const vira = a < M.bem ? 0.6 : lerp(0.6, 0.15, k01(a, M.bem, M.bem + 0.4));
  const resp = Math.sin(a * 2.4) * 0.012 - 0.03 * k01(a, M.bem + 0.1, M.bem + 0.6) * Math.sin(Math.PI * k01(a, M.bem + 0.1, M.bem + 0.9));
  const lag = solta ? 0.3 + 0.7 * k01(a, T_SOLTA + 0.2, T_SOLTA + 1.4) : 0.4;
  // balão "TÁ TUDO BEM!" preso na máscara: murcha quando ela cai e estoura no chão
  const kb = a < T_SOLTA ? mola(a, M.um + 0.12, { damping: 11, stiffness: 200 }) : 1 - 0.55 * k01(a, T_SOLTA, T_CHAO);
  const bx = a < T_SOLTA ? 1010 : lerp(1010, 900, k01(a, T_SOLTA, T_CHAO)), by = a < T_SOLTA ? 380 + Math.sin(a * 3) * 6 : lerp(380, 560, k01(a, T_SOLTA, T_CHAO) ** 2);
  return (
    <>
      <F n="banheiro" style={{ transform: "translate(-1290px, -326px) scale(2)", transformOrigin: "0 0", filter: "blur(1.2px) brightness(0.96)" }} />
      <H>
        {/* reflexo: o espelho mostra o rosto de verdade */}
        <defs><clipPath id="esp2"><rect x={ESP.x} y={ESP.y} width={ESP.w} height={ESP.h} rx={22} /></clipPath></defs>
        <g clipPath="url(#esp2)">
          <rect x={ESP.x} y={ESP.y} width={ESP.w} height={ESP.h} fill="#4f63a0" />
          <Halo id="esp2h" x={1300} y={300} rx={300} cor="#8ea2dc" op={0.5} />
          <rect x={ESP.x} y={ESP.y + 380} width={ESP.w} height={200} fill="#6f80b6" opacity={0.6} />
          <V>
            <Ov a={a} k={5} x={1340} y={905} s={1.62} esp expr="triste" vira={0.55} olho={[10, 0]} lagrima={0.35 + 0.65 * ((a * 0.55) % 1)} orelha={0.6}
              ss={[1 + resp, 1 - resp]} maoE={[-30, -70]} maoD={[30, -72]} />
          </V>
          <rect x={ESP.x} y={ESP.y} width={ESP.w} height={ESP.h} fill="#a9bdf0" opacity={0.16} />
          <path d={`M${ESP.x + 60} ${ESP.y + 200} L${ESP.x + 200} ${ESP.y + 40} M${ESP.x + 90} ${ESP.y + 260} L${ESP.x + 260} ${ESP.y + 70} M${ESP.x + 330} ${ESP.y + 470} L${ESP.x + 410} ${ESP.y + 380}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.35} />
        </g>
        {/* ovelha real */}
        <V>
          {!solta ? (
            <Em x={OVX} y={OVY} s={OVS}>
              <g transform={`scale(${1 + resp} ${1 - resp})`}>
                <OvelhaMascara mascara={1 - treme} vira={vira} expr="triste" piscar={pisca(a, 2)} />
              </g>
            </Em>
          ) : (
            <Ov a={a} k={2} x={OVX} y={OVY} s={OVS} ss={[1 + resp, 1 - resp]} expr="triste" vira={vira} olho={[a < M.bem ? 14 : 2, a < M.bem ? -2 : 4]} lagrima={lag} orelha={0.6}
              maoD={mao} maoE={[-66, -64]} reacao={a < T_SOLTA + 0.4} />
          )}
          {solta && (
            <Em x={mx} y={my} s={OVS} rot={mr}>
              <g transform={`scale(${sx} ${sy})`}><Mascara cabo rachada={k01(a, T_CHAO, T_CHAO + 0.15)} sorriso={a < T_CHAO ? 1 : lerp(1, 0.15, k01(a, T_CHAO, T_CHAO + 0.8))} /></g>
            </Em>
          )}
        </V>
        {a < T_CHAO + 0.02 && <Balao x={bx} y={by} texto="TÁ TUDO BEM!" k={kb} tam={54} cauda={[-170, 150]} rot={-4 + (solta ? -10 * k01(a, T_SOLTA, T_CHAO) : 0)} />}
        <Impacto a={a} de={T_CHAO} x={900} y={560} r={110} n={10} />
        <Poeira a={a} de={T_CHAO} x={CHAO1[0]} y={CHAO1[1] + 40} s={1.3} />
        <Impacto a={a} de={T_CHAO} x={CHAO1[0]} y={CHAO1[1]} r={120} n={8} />
        <CarimboGrande texto="NÃO FINGE" a={a} de={T_CARIMBO} x={1400} y={790} rot={-7} s={0.62} />
        <QuadroImpacto a={a} t={T_CARIMBO} x={1400} y={790} r={320} />
      </H>
    </>
  );
};

// ================================================================== I1b — Davi na caverna
const DX = C18.assento[0], DS = 1.2, DY = C18.assento[1] + 70 * DS; // pés do Davi sentado na pedra do PNG
const PEITO_D: Pt = [DX + 16 * DS, DY - 136 * DS];
const MAO_POMBA = (dip: number): Pt => [96, -252 + dip];
const maoPombaMundo = (dip: number): Pt => [DX + MAO_POMBA(dip)[0] * DS, DY + (MAO_POMBA(dip)[1] + 64) * DS];
const T_POUSA = M.pomba + 0.46;
const BATIDAS = Array.from({ length: 5 }, (_, i) => M.dispara + i * 0.375);
type DaviP = React.ComponentProps<typeof Davi>;
const DaviSentado: React.FC<{ a: number } & Omit<DaviP, "id">> = ({ a, ...p }) => (
  <Em x={DX} y={DY} s={DS}>
    <g transform={`scale(${1 + Math.sin(a * 2.2) * 0.008} ${1 - Math.sin(a * 2.2) * 0.008})`}>
      <Davi id="dv2" a={a} assento={"nenhum" as "rocha"} piscar={pisca(a, 3)} {...p} />
    </g>
  </Em>
);
const pombaVoo = (a: number): [number, number] => {
  const [x, y] = arco(a, M.pomba, T_POUSA, [1520, 110], maoPombaMundo(0), 70, Easing.out(Easing.quad));
  return [x, y];
};

// ---- voo sobre o deserto (I1b "voar e descansar")
const V0 = M.voar - 0.05, V1 = M.descansar + 0.5;
const NINHO: Pt = [D18.ninho[0] - 4, D18.ninho[1] - 6];
const vooDeserto = (a: number): [number, number] => {
  const p = Easing.inOut(Easing.sin)(c01((a - V0) / (V1 - V0)));
  const x = lerp(120, NINHO[0], p), y = lerp(1000, NINHO[1] - 30, p) - 4 * 240 * p * (1 - p);
  return [x, y];
};

// ================================================================== I1c — Davi de joelhos no deserto
const KX = 760, KY = 990, KS = 1.3;
const SACOS = ["MEDO", "TRAIÇÃO", "FUGA"];
const T_SACO = [M.entrega, M.preocupacoes, M.senhor];
const ALVO_SACO: Pt[] = [[700, 40], [820, 20], [760, -10]];
const sacoMundo = (i: number): Pt => [KX + SACOS_DAVI[i].at[0] * KS, KY + SACOS_DAVI[i].at[1] * KS];
const bracosAbertos = (a: number) => acao(a, M.naoC + 0.05, 0, 1, { prep: 0.25, dur: 0.22, recuo: 0.2, sobra: 0.12, assenta: 0.5 });
const SacosVoando: React.FC<{ a: number; soltos: boolean }> = ({ a, soltos }) => (
  <>
    {SACOS.map((txt, i) => {
      const [x0, y0] = sacoMundo(i), t0 = T_SACO[i], t1 = t0 + 1.0;
      const sacode = amassa(a, [M.naoC + 0.12 + i * 0.05], 0.14, 0.4);
      if (!soltos || a < t0 - 0.14) return <g key={i} transform={`translate(${x0} ${y0 + Math.sin(a * 2.2 + i) * 2})`}><SacoPreocupacao texto={txt} s={0.86 * KS} rot={SACOS_DAVI[i].rot} amassa={sacode} /></g>;
      if (a < t0) { const k = (a - (t0 - 0.14)) / 0.14; return <g key={i} transform={`translate(${x0} ${y0 + 8 * k})`}><SacoPreocupacao texto={txt} s={0.86 * KS} rot={SACOS_DAVI[i].rot} amassa={[1 + 0.14 * k, 1 - 0.16 * k]} /></g>; }
      if (a > t1 + 0.05) return null;
      const [x, y, ang] = arco(a, t0, t1, [x0, y0], ALVO_SACO[i], 120, Easing.in(Easing.sin));
      const p = c01((a - t0) / (t1 - t0));
      const s = 0.86 * KS * (1 - 0.55 * p);
      return (
        <g key={i} opacity={p > 0.82 ? 1 - (p - 0.82) / 0.18 : 1}>
          <g transform={`translate(${x} ${y})`}><SacoPreocupacao texto={txt} s={s} rot={SACOS_DAVI[i].rot + (ang + 90) * 0.25} luz={p} amassa={p < 0.15 ? [0.86, 1.18] : [1, 1]} /></g>
        </g>
      );
    })}
  </>
);

// ================================================================== I1d — a mãe no banheiro
const MX = B18.sentar[0], MY = B18.sentar[1], MS = 1.3;
const CABECA_MAE: Pt = [MX, MY - 192 * 1.06 * MS];
const BICO: Pt = [B18.torneira[0] + 74, B18.torneira[1] - 86];
const T_SOMBRA0 = M.ninguem + 0.05, T_SOMBRA1 = M.ouvir + 0.55;
const T_PLACA = M.isso - 0.02, T_RISCO0 = M.naoD + 0.05, T_RISCO1 = M.fe - 0.05, T_CAI = M.fe + 0.12;
const T_LUZ0 = M.ali - 0.1, T_TOQUE = M.deus, T_OLHA = M.te + 0.05;
/** soluços (rajadas) */
const soluco = (a: number, k = 1) => k * Math.max(0, Math.sin(a * 9)) * (0.55 + 0.45 * Math.max(0, Math.sin(a * 1.7 + 0.6)));
/** lágrima escorrendo em ciclo */
const lagrima = (a: number, vel = 0.6, ph = 0) => 0.15 + 0.85 * ((a * vel + ph) % 1);
const banheiroBase = (a: number, o: { aberta?: number; dourada?: number; fresta?: number; sombra?: number; quente?: number; children?: React.ReactNode; frente?: React.ReactNode }) => {
  const quente = o.quente ?? 0;
  return (
    <>
      <F n="banheiro" style={{ filter: `brightness(${lerp(0.9, 1.0, quente)}) saturate(${lerp(1, 1.12, quente)})` }} />
      <H>
        <V><Em x={B18.torneira[0]} y={B18.torneira[1]} s={1}><Torneira a={a} aberta={o.aberta ?? 0} queda={100} id="tor2" /></Em></V>
        <FrestaLuz a={a} k={o.fresta ?? 1} dourada={o.dourada ?? 0} />
        {/* sombra da criança passando atrás da porta (na fresta e no chão) */}
        {(o.sombra ?? -1) >= 0 && (o.sombra ?? -1) <= 1 && (() => {
          const s = o.sombra!, P = B18.porta, cx = lerp(P.x - 40, P.x + P.w + 40, s), passo = Math.sin(s * Math.PI * 8);
          return (
            <g>
              <clipPath id="fr2"><rect x={P.x + 4} y={790} width={P.w - 8} height={200} /></clipPath>
              <g clipPath="url(#fr2)" fill="#1d1a2c">
                <path d={`M${cx - 56} 800 L${cx + 50} 800 L${cx + 170} 990 L${cx - 180} 990 Z`} opacity={0.55} />
                <rect x={cx - 60} y={786} width={46} height={14} rx={5} opacity={0.95} transform={`translate(0 ${passo > 0 ? 0 : 3})`} />
                <rect x={cx + 8} y={786} width={46} height={14} rx={5} opacity={0.95} transform={`translate(0 ${passo > 0 ? 3 : 0})`} />
              </g>
            </g>
          );
        })()}
        {quente > 0 && <Halo id="qt2" x={CABECA_MAE[0] + 40} y={CABECA_MAE[1]} rx={520} ry={440} cor="#ffcf7a" op={0.3 * quente} />}
        {o.children}
        {quente > 0 && <rect x={-100} y={-100} width={2120} height={1280} fill="#ffb45a" opacity={0.42 * quente} style={{ mixBlendMode: "soft-light" }} />}
        {o.frente}
      </H>
    </>
  );
};
type MaeP = React.ComponentProps<typeof OvelhaMae>;
const Mae: React.FC<{ a: number; ss?: [number, number] } & Omit<MaeP, "id">> = ({ a, ss = [1, 1], ...p }) => (
  <Em x={MX} y={MY} s={MS}><g transform={`scale(${ss[0]} ${ss[1]})`}><V><OvelhaMae id="mae2" {...p} /></V></g></Em>
);
/** feixe dourado da basculante até o ombro da mãe (k 0..1 = desce) */
const FeixeDourado: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0) return null;
  const Bc = B18.basculante, y0 = Bc.y + Bc.h * 0.5, y1 = 760, yk = lerp(y0, y1 + 40, suave(k));
  const pul = 0.88 + 0.12 * Math.sin(a * 2.6);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id="fd2g" x1="0" y1="0" x2="0" y2="1"><stop offset={0} stopColor="#fff2c0" stopOpacity={0.95} /><stop offset={1} stopColor="#ffc95a" stopOpacity={0.5} /></linearGradient>
        <clipPath id="fd2c"><rect x={0} y={0} width={1920} height={yk} /></clipPath>
      </defs>
      <g clipPath="url(#fd2c)" opacity={pul}>
        <path d={`M${Bc.x + 10} ${y0} L${Bc.x + Bc.w - 10} ${y0} L${MX + 150} ${y1} L${MX - 130} ${y1} Z`} fill="#ffcf6a" opacity={0.35} filter="url(#bri2)" />
        <path d={`M${Bc.x + 30} ${y0} L${Bc.x + Bc.w - 40} ${y0} L${MX + 110} ${y1} L${MX - 90} ${y1} Z`} fill="url(#fd2g)" opacity={0.55} />
        {[0, 1, 2].map((i) => <path key={i} d={`M${Bc.x + 50 + i * 50} ${y0} L${MX - 60 + i * 70} ${y1}`} stroke="#fffbe6" strokeWidth={8 - i * 2} opacity={0.3 + 0.15 * Math.sin(a * 3 + i)} />)}
      </g>
      <rect x={Bc.x} y={Bc.y} width={Bc.w} height={Bc.h} fill="#ffe7a0" opacity={0.75 * suave(k)} />
    </g>
  );
};
/** o "abraço" de luz nos ombros (k 0..1) */
const AbracoLuz: React.FC<{ a: number; k: number }> = ({ a, k }) => {
  if (k <= 0) return null;
  const [hx, hy] = CABECA_MAE, oy = hy + 150, pul = 0.9 + 0.1 * Math.sin(a * 3);
  const len = 420;
  return (
    <g>
      <Halo id="ab2h" x={hx} y={oy} rx={260} ry={200} cor="#ffd77a" op={0.4 * suave(k) * pul} />
      <g fill="none" strokeLinecap="round" style={{ mixBlendMode: "screen" }}>
        {[-1, 1].map((l) => (
          <g key={l}>
            <path d={`M${hx + l * 150} ${oy - 150} C${hx + l * 190} ${oy - 40} ${hx + l * 120} ${oy + 40} ${hx + l * 20} ${oy + 30}`} stroke="#ffd36a" strokeWidth={36} opacity={0.45 * pul} filter="url(#bri2)" strokeDasharray={`${len * suave(k)} ${len}`} />
            <path d={`M${hx + l * 150} ${oy - 150} C${hx + l * 190} ${oy - 40} ${hx + l * 120} ${oy + 40} ${hx + l * 20} ${oy + 30}`} stroke="#fff4c8" strokeWidth={12} opacity={0.8 * pul} strokeDasharray={`${len * suave(k)} ${len}`} />
          </g>
        ))}
      </g>
      <Brilhos a={a} cor="#fff4c8" pts={[[hx - 170, oy - 120, 16 * k], [hx + 180, oy - 60, 13 * k], [hx + 120, oy - 210, 11 * k], [hx - 120, oy + 30, 10 * k]]} />
    </g>
  );
};
/** poeirinha dourada flutuando no feixe */
const PoeiraOuro: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g opacity={k}>
    {Array.from({ length: 14 }, (_, i) => {
      const ph = (a * 0.12 + i * 0.071) % 1, Bc = B18.basculante;
      const x = lerp(Bc.x + 40 + (i % 5) * 30, MX - 40 + (i % 4) * 50, ph) + Math.sin(a * 1.3 + i) * 14, y = lerp(Bc.y + 80, 740, ph);
      return <circle key={i} cx={x} cy={y} r={2.2 + (i % 3)} fill="#fff1b8" opacity={Math.sin(Math.PI * ph)} />;
    })}
  </g>
);

// ================================================================== PLANOS
export const PLANOS2: Plano[] = [
  // ================================================================ I1a — "Um: não finge que tá tudo bem."
  // 1 · virada; close no espelho do banheiro: máscara sorridente + balão TÁ TUDO BEM; o espelho mostra o rosto triste.
  //     "finge": a máscara escorrega, cai em arco, quica rachando; o balão estoura; carimbo NÃO FINGE. Ela olha pra nós.
  {
    de: T.I1a - 0.12, virada: true,
    cam: (a) => a < T_CARIMBO - 0.03
      ? camEntre(a, T.I1a, T_CARIMBO - 0.03, [1.0, 960, 540], [1.08, 960, 560])
      : camEntre(a, T_CARIMBO - 0.03, T.I1b, [1.02, 960, 545], [1.12, 900, 590], Easing.out(Easing.cubic)),
    cena: cenaEspelho,
    tremor: (a) => somaT(tremor(a, [T_CHAO], 7, 0.25), tremor(a, [T_CARIMBO], 16, 0.4)),
  },

  // ================================================================ I1b — Davi, Salmo 55
  // 2 · "Davi escreveu:" — caverna no deserto à noite, fogueira viva; Davi (fugindo) escreve no rolo; câmera chega perto
  {
    de: T.I1b - 0.1, cam: (a) => camEntre(a, T.I1b - 0.1, M.meu + 0.1, [1.0, 960, 540], [1.32, 830, 640]),
    cena: (a) => (
      <Caverna a={a}>
        <Halo id="dv2l" x={DX + 60} y={DY - 200} rx={300} ry={320} cor="#ff9f4a" op={0.22} />
        <V><DaviSentado a={a} pose="escreve" escreve={k01(a, M.escreveu, M.meu)} expr="calmo" incl={Math.sin(a * 1.4) * 3} vira={0.15} /></V>
      </Caverna>
    ),
    hud: () => <H>{ET("DAVI, FUGINDO", M.davi + 0.08, 1440, 250, 60, -3)}</H>,
  },
  // 3 · "meu coração dispara no peito." — close: mão no peito, coração disparando (TUM TUM), câmera treme a cada batida;
  //     a frase vai sendo escrita à mão no pergaminho ao lado
  {
    de: M.coracao - 0.12,
    cam: (a) => camEntre(a, M.coracao - 0.12, M.fimPeito, [1.7, 850, 650], [1.95, 820, 660]),
    cena: (a) => {
      const disp = a > M.dispara - 0.05;
      const bpm = disp ? 165 : 110;
      return (
        <Caverna a={a}>
          <Halo id="dv3l" x={DX + 80} y={DY - 200} rx={300} ry={320} cor="#ff9f4a" op={0.25} />
          <V><DaviSentado a={a} pose="peito" expr={a > M.dispara - 0.05 && a < M.dispara + 0.55 ? "espanto" : "triste"} vira={0.1} incl={disp ? Math.sin(a * 40) * 1.2 : 0} /></V>
          <g transform={`translate(${PEITO_D[0]} ${PEITO_D[1]})`}><PulsoCoracao a={a} bpm={bpm} s={disp ? 0.95 : 0.7} /></g>
          {disp && <Impacto a={a} de={M.dispara} x={PEITO_D[0]} y={PEITO_D[1]} r={90} n={10} />}
        </Caverna>
      );
    },
    tremor: (a) => tremor(a, BATIDAS, 9, 0.22),
    hud: (a) => (
      <H>
        <Pergaminho x={1120} y={300} w={700} h={380} k={mola(a, M.coracao - 0.1, { damping: 12, stiffness: 200 })} />
        <g transform="rotate(-2 1470 490)">
          <Escrita id="es3a" a={a} x={1180} y={420} txt="Meu coração" t0={M.meu} t1={M.coracao + 0.4} tam={84} />
          <Escrita id="es3b" a={a} x={1200} y={530} txt="dispara" t0={M.dispara} t1={M.dispara + 0.45} tam={104} cor={COR.verm} />
          <Escrita id="es3c" a={a} x={1250} y={630} txt="no peito." t0={M.no} t1={M.peito + 0.55} tam={84} />
        </g>
      </H>
    ),
  },
  // 4 · "Quem me dera asas de pomba," — Davi olha pro céu e ergue a mão; uma pena cai; a pomba entra em arco e pousa na mão dele
  {
    de: M.quem - 0.06,
    cam: (a) => a < M.pomba ? camEntre(a, M.quem - 0.06, M.pomba, [1.78, 820, 630], [1.45, 900, 540]) : camEntre(a, M.pomba, M.voar, [1.45, 900, 540], [1.62, 860, 630]),
    cena: (a) => {
      const pousou = a >= T_POUSA;
      const dip = pousou ? 14 * Math.exp(-5 * (a - T_POUSA)) * Math.cos((a - T_POUSA) * 14) : 0;
      const [hx, hy] = maoPombaMundo(dip);
      const [px, py] = pombaVoo(a);
      const [sx, sy] = amassa(a, [T_POUSA], 0.25, 0.32);
      const pena = k01(a, M.quem, M.pomba + 0.4);
      const ergue = suave(k01(a, M.quem - 0.05, M.asas));
      return (
        <Caverna a={a}>
          <Halo id="dv4l" x={DX + 80} y={DY - 200} rx={300} ry={320} cor="#ff9f4a" op={0.22} />
          <Halo id="dv4c" x={1300} y={300} rx={360} cor="#b9c6ff" op={0.18 + 0.12 * ergue} />
          <V>
            <DaviSentado a={a} pose="peito" expr={pousou ? "sorri" : "calmo"} incl={-7 * ergue} vira={0.3 * ergue}
              maoD={lerpPt([14, -208], MAO_POMBA(dip), ergue)} maoE={[-46, -150]} />
            {a < M.pomba + 0.55 && <Peninha x={1180 - 260 * pena + Math.sin(a * 4) * 40} y={180 + 420 * pena} rot={Math.sin(a * 4) * 40} s={1.1} />}
            {a >= M.pomba && !pousou && <Em x={px} y={py} s={0.95} espelho><Pomba fase={a * 4.5} /></Em>}
            {pousou && <Em x={hx} y={hy - 6} s={0.95} espelho><g transform={`scale(${sx} ${sy})`}><Pomba pousada olho={pisca(a, 6) ? "fechado" : "aberto"} /></g></Em>}
          </V>
          {pousou && <Brilhos a={a} pts={[[hx - 70, hy - 110, 14], [hx + 60, hy - 140, 11]]} />}
        </Caverna>
      );
    },
  },
  // 5 · "pra voar e descansar." — a câmera sobe com a pomba sobre o deserto ao luar; ela pousa no ninho do penhasco e fecha os olhos
  {
    de: M.pra - 0.04,
    cam: (a) => {
      const [x, y] = vooDeserto(a - 0.1);
      const z = ir(a, M.pra, V1 + 0.5, 1.45, 1.8);
      return [z, x + 140, y + 40] as Cam3;
    },
    cena: (a) => {
      const pousou = a >= V1;
      const [x, y] = vooDeserto(a);
      const [sx, sy] = amassa(a, [V1], 0.25, 0.35);
      const plana = a > V1 - 0.3;
      const dorme = a > V1 + 0.35;
      return (
        <Deserto a={a}>
          <Halo id="ni5" x={NINHO[0]} y={NINHO[1] - 30} rx={220} cor="#fff1c4" op={0.55 * k01(a, V1, V1 + 0.6)} />
          <V>
            {[0, 1, 2].map((i) => {
              const t0 = V0 + 0.18 + i * 0.22;
              if (a < t0 || a > t0 + 1.4) return null;
              const [fx, fy] = vooDeserto(t0), d = a - t0;
              return <Peninha key={i} x={fx - 30 + Math.sin(d * 5 + i) * 22} y={fy + 20 + d * 120} rot={Math.sin(d * 5 + i) * 50} s={0.6} />;
            })}
            {!pousou && <Em x={x} y={y} s={1.3}><Pomba fase={plana ? 0.18 : (a - V0) * 4.2} /></Em>}
            {pousou && <Em x={NINHO[0]} y={NINHO[1] + 2} s={1.3}><g transform={`scale(${sx} ${sy})`}><Pomba pousada olho={dorme ? "fechado" : "aberto"} brilho={0.6 * k01(a, V1 + 0.2, V1 + 0.8)} /></g></Em>}
          </V>
          {pousou && <Poeira a={a} de={V1} x={NINHO[0]} y={NINHO[1] + 10} s={0.8} />}
          {dorme && <Brilhos a={a} cor="#fff4c8" pts={[[NINHO[0] - 90, NINHO[1] - 110, 12], [NINHO[0] + 80, NINHO[1] - 140, 10], [NINHO[0] + 10, NINHO[1] - 190, 8]]} />}
        </Deserto>
      );
    },
  },
  // 6 · "Salmo cinquenta e cinco." — de volta à caverna: Davi escreve de novo, a pomba no pedra ao lado; carimbo SL 55:4-6
  {
    de: M.salmo - 0.08,
    cam: (a) => camEntre(a, M.salmo - 0.08, T.I1c, [1.62, 830, 660], [1.46, 860, 640]),
    cena: (a) => {
      const bob = Math.abs(Math.sin(a * 5)) * 4;
      return (
        <Caverna a={a}>
          <Halo id="dv6l" x={DX + 60} y={DY - 200} rx={320} ry={320} cor="#ff9f4a" op={0.24} />
          <V>
            <DaviSentado a={a} pose="escreve" escreve={k01(a, M.salmo, M.cinco + 0.3)} expr={a > M.cinco - 0.2 ? "sorri" : "calmo"} vira={a > M.cinco - 0.2 ? 0.35 : 0.1} incl={Math.sin(a * 1.2) * 2} />
            <Em x={DX + 175} y={C18.assento[1] + 4 - bob} s={0.85} espelho><Pomba pousada olho={pisca(a, 7) ? "fechado" : "aberto"} /></Em>
          </V>
        </Caverna>
      );
    },
    hud: () => <H><Carimbo texto="SL 55:4-6" de={q(M.salmo)} /></H>,
  },

  // ================================================================ I1c — "Ele não escondeu. … entrega … sustenta."
  // 7 · "Ele não escondeu." — deserto à noite: Davi de joelhos, cabeça baixa, sacos nas costas; abre os braços pro céu
  {
    de: T.I1c - 0.08,
    cam: (a) => camEntre(a, T.I1c - 0.08, M.eC, [1.62, 770, 770], [1.48, 780, 730]),
    cena: (a) => {
      const k = bracosAbertos(a);
      const aberto = a > M.naoC;
      return (
        <Deserto a={a}>
          <Halo id="dk7" x={KX} y={KY - 250} rx={320} cor="#9fb4ff" op={0.12 + 0.1 * c01(k)} />
          <V>
            <SacosVoando a={a} soltos={false} />
            <Em x={KX} y={KY} s={KS}>
              <Davi id="dk2" pose="clama" expr={aberto ? "clama" : "triste"} incl={lerp(10, -4, c01(k))} piscar={pisca(a, 4)}
                maoE={lerpPt([-52, -160], [-120, -304], k)} maoD={lerpPt([52, -160], [120, -304], k)} />
            </Em>
          </V>
        </Deserto>
      );
    },
    hud: () => <H>{ET("NADA ESCONDIDO", M.escondeu + 0.05, 1420, 240, 62, -3)}</H>,
  },
  // 8 · "E no mesmo salmo:" — abre: o céu inteiro, Davi pequeno de braços abertos; a luz começa a acender lá no alto
  {
    de: M.eC - 0.06,
    cam: (a) => camEntre(a, M.eC - 0.06, M.entrega, [1.05, 900, 600], [1.14, 860, 540]),
    cena: (a) => (
      <Deserto a={a}>
        <g transform={`translate(${KX} ${KY})`}><RaioLuz id="rl8" a={a} k={0.3 * k01(a, M.salmoC - 0.2, M.entrega)} w={420} h={1160} topo={160} /></g>
        <Halo id="dk8" x={KX} y={-40} rx={420} ry={260} cor="#ffe4a0" op={0.6 * k01(a, M.salmoC - 0.3, M.entrega)} />
        <V>
          <SacosVoando a={a} soltos={false} />
          <Em x={KX} y={KY} s={KS}><Davi id="dk2" pose="clama" incl={-4 + Math.sin(a * 1.5) * 1.5} piscar={pisca(a, 4)} /></Em>
        </V>
        {a > M.salmoC && <Brilhos a={a} cor="#fff4c8" pts={[[KX - 140, 120, 14], [KX + 160, 220, 11], [KX + 40, 60, 10]]} />}
      </Deserto>
    ),
  },
  // 9 · "entrega tuas preocupações ao Senhor," — raio de luz; os três sacos sobem em arco, um depois do outro, e somem na luz
  {
    de: M.entrega - 0.1,
    cam: (a) => camEntre(a, M.entrega - 0.1, M.que, [1.22, 820, 640], [1.15, 800, 560], Easing.inOut(Easing.sin)),
    cena: (a) => {
      const foram = T_SACO.filter((t) => a > t).length;
      const leve = suave(k01(a, M.senhor + 0.3, M.que));
      return (
        <Deserto a={a}>
          <g transform={`translate(${KX} ${KY})`}><RaioLuz id="rl9" a={a} k={ir(a, M.entrega - 0.1, M.entrega + 0.2, 0.3, 1)} w={440} h={1300} topo={170} /></g>
          <Halo id="dk9" x={KX} y={-60} rx={460} ry={300} cor="#ffe4a0" op={0.8} />
          <V>
            <SacosVoando a={a} soltos />
            <Em x={KX} y={KY - 4 * foram} s={KS}>
              <Davi id="dk2" pose="clama" expr={leve > 0.3 ? "sorri" : "clama"} incl={-6} piscar={pisca(a, 4)}
                maoE={[-120, -304 + Math.sin(a * 3) * 4]} maoD={[120, -304 + Math.cos(a * 3) * 4]} />
            </Em>
          </V>
          {T_SACO.map((t, i) => <Impacto key={i} a={a} de={t + 0.98} x={ALVO_SACO[i][0]} y={ALVO_SACO[i][1] + 60} r={70} n={8} />)}
          {T_SACO.map((t, i) => a > t + 0.9 && a < t + 1.8 ? <Brilhos key={`b${i}`} a={a} cor="#fff4c8" pts={[[ALVO_SACO[i][0] - 30, ALVO_SACO[i][1] + 70, 20], [ALVO_SACO[i][0] + 40, ALVO_SACO[i][1] + 110, 14]]} /> : null)}
        </Deserto>
      );
    },
  },
  // 10 · "que ele te sustenta." — mãos de luz sobem por baixo e erguem Davi, aliviado; carimbo SL 55:22
  {
    de: M.que - 0.06,
    cam: (a) => camEntre(a, M.que - 0.06, T.I1d, [1.3, 780, 700], [1.45, 770, 660]),
    cena: (a) => {
      const km = ir(a, M.que, M.sustenta + 0.15, 0, 1, Easing.out(Easing.cubic));
      const sobe = 70 * suave(k01(a, M.sustenta - 0.05, M.sustenta + 0.45)) + (a > M.sustenta + 0.45 ? Math.sin((a - M.sustenta) * 2.4) * 5 : 0);
      const [sx, sy] = amassa(a, [M.sustenta + 0.02], 0.12, 0.35);
      return (
        <Deserto a={a}>
          <g transform={`translate(${KX} ${KY})`}><RaioLuz id="rl10" a={a} k={0.75} w={460} h={1300} topo={170} /></g>
          <V>
            <Em x={KX} y={KY - 40 - sobe + 16} s={0.85}><MaosLuz id="ml10" k={km} a={a} /></Em>
            <Em x={KX} y={KY - 40 - sobe} s={KS}>
              <g transform={`scale(${sx} ${sy})`}><Davi id="dk2" pose="alivio" expr={a > M.sustenta + 0.1 ? "sorri" : "calmo"} incl={-3 + Math.sin(a * 1.6) * 2} piscar={a > M.sustenta + 0.1 ? false : pisca(a, 4)} /></g>
            </Em>
          </V>
          {a > M.sustenta && <Brilhos a={a} cor="#fff4c8" pts={[[KX - 220, KY - 430, 18], [KX + 230, KY - 520, 14], [KX + 190, KY - 240, 12], [KX - 160, KY - 640, 11]]} />}
        </Deserto>
      );
    },
    hud: () => <H><Carimbo texto="SL 55:22" de={q(M.sustenta + 0.05)} /></H>,
  },

  // ================================================================ I1d — a mãe no banheiro
  // 11 · "Tem mãe que chora no banheiro" — banheiro de noite: a mãe sentada no chão encostada na porta, soluçando
  {
    de: T.I1d - 0.08,
    cam: (a) => camEntre(a, T.I1d - 0.08, M.torneira, [1.25, 950, 600], [1.42, 870, 680]),
    cena: (a) => {
      const so = soluco(a);
      const lg = lagrima(a, 0.7);
      return banheiroBase(a, {
        children: (
          <>
            <Mae a={a} pose="abraca" expr="chora" soluco={so} lagrima={lg} incl={6} ss={[1 + so * 0.015, 1 - so * 0.02]} />
            <Ondas a={a} x={CABECA_MAE[0]} y={CABECA_MAE[1]} k={0.5 + 0.5 * so} cor="#e9a1a8" r0={110} abre={60} per={0.55} sw={5} />
          </>
        ),
      });
    },
  },
  // 12 · "com a torneira aberta pra ninguém ouvir." — close na torneira: abre, a água jorra; a câmera corre até a mãe;
  //      as ondas da água engolem as do choro; uma sombra de criança passa na fresta e ela tampa a boca, prende o choro
  {
    de: M.torneira - 0.06,
    cam: (a) => a < M.aberta + 0.3
      ? camEntre(a, M.torneira - 0.06, M.aberta + 0.3, [2.25, 1350, 560], [2.1, 1360, 580])
      : camEntre(a, M.aberta + 0.3, M.ninguem + 0.2, [2.1, 1360, 580], [1.36, 880, 680], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const aberta = a < M.aberta ? 0.25 * k01(a, M.torneira, M.torneira + 0.2) : ir(a, M.aberta, M.aberta + 0.12, 0.25, 1);
      const segura = k01(a, T_SOMBRA0 - 0.1, T_SOMBRA0 + 0.15) * (1 - k01(a, T_SOMBRA1 + 0.05, T_SOMBRA1 + 0.4));
      const so = soluco(a) * (1 - segura);
      const kChoro = (0.5 + 0.5 * so) * (1 - 0.85 * k01(a, M.aberta + 0.1, M.ninguem));
      const sombra = (a - T_SOMBRA0) / (T_SOMBRA1 - T_SOMBRA0);
      return banheiroBase(a, {
        aberta, sombra: sombra >= 0 && sombra <= 1 ? sombra : -1,
        children: (
          <>
            <Mae a={a} pose="abraca" expr={segura > 0.5 ? "medo" : "chora"} soluco={so} lagrima={lagrima(a, 0.7)} incl={lerp(6, -2, segura)}
              vira={-0.35 * segura} olhar={[-3 * segura, 0]} maoD={segura > 0.05 ? lerpPt([18, -60], [14, -160], segura) : undefined} />
            <Ondas a={a} x={CABECA_MAE[0]} y={CABECA_MAE[1]} k={kChoro} cor="#e9a1a8" r0={110} abre={60} per={0.55} sw={5} />
            <Ondas a={a} x={BICO[0]} y={BICO[1] + 60} k={k01(a, M.aberta, M.aberta + 0.3)} cor="#7fc3e4" r0={90} abre={320} per={0.8} n={4} sw={9} />
            <Impacto a={a} de={M.aberta} x={BICO[0]} y={BICO[1] + 100} r={60} n={8} />
          </>
        ),
      });
    },
    tremor: (a) => tremor(a, [M.aberta], 6, 0.2),
  },
  // 13 · "Isso não é falta de fé." — a etiqueta FALTA DE FÉ é colada na parede ao lado dela, riscada de vermelho, e cai
  {
    de: M.isso - 0.08,
    cam: (a) => camEntre(a, M.isso - 0.08, M.e2, [1.5, 900, 670], [1.6, 880, 690]),
    cena: (a) => {
      const kp = mola(a, T_PLACA, { damping: 11, stiffness: 240 });
      const cai = a > T_CAI ? (a - T_CAI) : 0;
      const px = 1150 + cai * 120, py = 470 + 1300 * cai * cai, pr = -4 + cai * 140;
      const so = soluco(a, 0.6);
      return banheiroBase(a, {
        aberta: 1,
        children: (
          <>
            <Mae a={a} pose="abraca" expr={a > T_RISCO1 ? "triste" : "chora"} soluco={so} lagrima={lagrima(a, 0.55)} incl={4} vira={0.3} olhar={[3, -1]}
              piscar={pisca(a, 8)} />
            {a >= T_PLACA && py < 1200 && (
              <V><g transform={`translate(${px} ${py}) rotate(${pr}) scale(${lerp(1.6, 1, Math.min(kp, 1.1))})`} opacity={Math.min(1, kp * 3)}>
                <PlacaPapel texto="FALTA DE FÉ" tam={50} risco={k01(a, T_RISCO0, T_RISCO1)} />
              </g></V>
            )}
            <Impacto a={a} de={T_PLACA + 0.06} x={1150} y={470} r={150} n={10} />
            <QuadroImpacto a={a} t={T_RISCO1} x={1150} y={470} r={170} />
          </>
        ),
      });
    },
    tremor: (a) => somaT(tremor(a, [T_PLACA + 0.06], 7, 0.25), tremor(a, [T_RISCO1], 12, 0.3)),
  },
  // 14 · "É ali que Deus te encontra." — a luz dourada entra pela basculante, desce e pousa no ombro dela como um abraço;
  //      ela para de soluçar, ergue o rosto e olha pra cima, aliviada; tudo esquenta; câmera aproxima devagar.
  //      (ESTE plano é congelado em T.P1 − 0,14 pela pausa EU QUERO da parte 3: tudo que importa está na cena, nada no hud)
  {
    de: M.e2 - 0.06,
    cam: (a) => camEntre(a, M.e2 - 0.06, FIM, [1.28, 900, 640], [1.55, 830, 700], Easing.out(Easing.sin)),
    cena: (a) => {
      const kf = k01(a, T_LUZ0, T_TOQUE);
      const kab = k01(a, T_TOQUE, T_TOQUE + 0.6);
      const olha = a >= T_OLHA;
      const quente = k01(a, T_LUZ0, T_OLHA + 0.6);
      const so = soluco(a, 0.6 * (1 - kab));
      const [sx, sy] = amassa(a, [T_OLHA], 0.06, 0.4);
      const ergue = suave(k01(a, T_TOQUE, T_OLHA));
      return banheiroBase(a, {
        aberta: 1, dourada: kf, quente,
        children: (
          <>
            <FeixeDourado a={a} k={kf} />
            <PoeiraOuro a={a} k={kf} />
            {olha ? (
              <Mae a={a} pose="sentada" expr="feliz" lagrima={0.55} incl={-14 + Math.sin(a * 1.4) * 1.5} olhar={[0.5, -3.5]} vira={0.12} piscar={pisca(a, 0)}
                maoD={[18, -92]} maoE={[-58, -66]} ss={[sx, sy]} />
            ) : (
              <Mae a={a} pose="abraca" expr={a > T_TOQUE ? "triste" : "chora"} soluco={so} lagrima={lagrima(a, 0.55)} incl={lerp(5, -6, ergue)} olhar={[0, -2 * ergue]} />
            )}
          </>
        ),
        frente: <AbracoLuz a={a} k={kab} />,
      });
    },
  },
];

/** frases da faixa de apoio desta parte */
export const APOIO_2: Ap[] = [
  { t: T.I1a, txt: "1: *NÃO FINGE* QUE TÁ TUDO BEM" },
  { t: T.I1b - 0.05, txt: "DAVI *ESCREVEU*:" },
  { t: M.meu - 0.05, txt: "MEU CORAÇÃO *DISPARA*" },
  { t: M.quem - 0.05, txt: "QUEM ME DERA *ASAS DE POMBA*" },
  { t: M.pra - 0.05, txt: "PRA *VOAR* E *DESCANSAR*" },
  { t: T.I1c - 0.05, txt: "ELE *NÃO ESCONDEU*" },
  { t: M.entrega - 0.05, txt: "*ENTREGA* AO SENHOR" },
  { t: M.que - 0.05, txt: "ELE TE *SUSTENTA*" },
  { t: T.I1d - 0.05, txt: "MÃE QUE *CHORA* NO BANHEIRO" },
  { t: M.torneira - 0.05, txt: "A TORNEIRA *ABERTA*…" },
  { t: M.isso - 0.05, txt: "NÃO É *FALTA DE FÉ*" },
  { t: M.e2 - 0.05, txt: "É ALI QUE *DEUS TE ENCONTRA*" },
];

/** o item 1 acende no rastreador quando a luz encontra a mãe ("encontra") */
export const ACENDE2: number[] = [M.encontra];
