// Curto 09 — MÓDULO FINAL + CTA + LOOP (ids SVG com prefixo "f9"). Faixa: T.F1 − 0,15 (≈ 38,79) até DURACAO (≈ 48,85).
// Fala: F1 "Fechar a porta não basta. A casa tem que estar cheia de Deus." · Q1 "Comenta eu quero, que eu te mando a Bíblia
// inteira explicada." · F2 "Casa cheia? O diabo não entra."
// Tudo ancorado na fala (w/T). Câmera parada quase o tempo todo; HIT (tremor + clarão) só em "Deus".
//   f1  "Fechar a porta não basta."  close da porta da casa (de fora), aberta com luz: em "Fechar" ela BATE (traços e poeira).
//       Em "não" a câmera abre de uma vez (ease-out): a casa está escura e vazia e a Sombra + as sombrinhas RIEM em volta.
//       Letreiro FECHAR NÃO BASTA.
//   f2  "A casa tem que estar cheia de Deus."  dissolve pra CASA EM CORTE, escura e fria, rostos de brasa rindo nas janelas e
//       atrás do telhado. Em "cheia" a luz dourada enche cômodo por cômodo (sala → quarto → sótão): a família ajoelhada em volta
//       da Bíblia aberta brilhando, Jesus de pé com a mão no ombro do Carneiro. Em "Deus" (HIT) a luz explode pelas janelas e as
//       8 sombras viram fumaça. O rastreador fica dourado sozinho. Letreiro CHEIA DE DEUS.
//   f3  CTA (sem legenda corrida): celular grande desenhado com o post da casa dourada; "EU QUERO" é digitado no comentário e
//       dá pop com coração em "quero"; em "mando" sobe a bolha de direct com o LIVRO DOURADO "A BÍBLIA INTEIRA EXPLICADA".
//       Letreiro COMENTA / EU QUERO acima do celular.
//   f4  "Casa cheia? O diabo não entra."  dissolve pro exterior: casa toda acesa e dourada, cúpula forte. A Sombra entra
//       correndo e BATE na cúpula (faíscas), queima a mão e recua; em "não" a placa O DIABO NÃO PODE ENTRAR volta.
//   f5  últimos 0,6 s = QUADRO 0 (CenaQuadro0 + PlacaQuadro0 + câmera do quadro 0) com o tempo deslocado: o último quadro é o
//       quadro anterior ao 0 do vídeo (a Sombra avança e a garra encosta na cúpula), então o loop volta liso.
import React from "react";
import { staticFile } from "remotion";
import { Easing, T, w, ir, tremor, FPS, INICIO, DURACAO, QUADROS_CURTO9 } from "./comum";
import type { Plano, Cam } from "./comum";
import { ExteriorCasa9, Sombra, Letreiro9, CASA9 } from "./elenco";
import { Rastreador9 } from "./rastreador";
import { CenaQuadro0, PlacaQuadro0 } from "./quadro0";
import { CasaCorteF9, CelularF9, FundoCTAF9, BatidaF9, SOMBRINHAS_F9 } from "./elenco_final";
import type { PoseSombra } from "./elenco";

// ------------------------------------------------------------------ utilidades
const c01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (x: number, y: number, t: number) => x + (y - x) * t;
const f1 = (n: number) => n.toFixed(1);
const sai = Easing.out(Easing.cubic);
const entra = Easing.in(Easing.quad);
const lin = (x: number) => x;
/** pulso 0→1→0 em volta de t */
const bump = (a: number, t: number, up = 0.06, dn = 0.35) => (a < t - up || a > t + dn ? 0 : a < t ? sai((a - (t - up)) / up) : 1 - Easing.inOut(Easing.cubic)((a - t) / dn));
const camT = (z: number, x: number, y: number, a: number, hits: number[], amp = 16): Cam => {
  const [dx, dy] = tremor(a, hits, amp, 0.4);
  return [z, x - dx / z, y - dy / z];
};

// ------------------------------------------------------------------ marcas na fala
const M = {
  fechar: w("F1", "Fechar"), porta: w("F1", "porta"), nao: w("F1", "não"), basta: w("F1", "basta."), casa: w("F1", "casa"),
  cheia: w("F1", "cheia"), deus: w("F1", "Deus."),
  comenta: w("Q1", "Comenta"), eu: w("Q1", "eu", 1), quero: w("Q1", "quero,"), mando: w("Q1", "mando"), biblia: w("Q1", "Bíblia"), inteira: w("Q1", "inteira"), explicada: w("Q1", "explicada."),
  casa2: w("F2", "Casa"), cheia2: w("F2", "cheia?"), diabo: w("F2", "diabo"), nao2: w("F2", "não"), entra2: w("F2", "entra."),
};
// inícios dos planos
const S1 = T.F1 - 0.15, S2 = M.casa - 0.1, S3 = T.Q1 - 0.15, S4 = T.F2 - 0.15, S5 = DURACAO - 0.6;
/** fim do loop: o "quadro seguinte" ao último do vídeo é o quadro 0 (a = 0) */
const FIM = QUADROS_CURTO9 / FPS - INICIO;
/** único HIT do módulo */
const HIT = M.deus;

// ================================================================== f1 · a porta bate, mas as sombras riem lá fora
const SLAM0 = M.fechar - 0.03, SLAM1 = M.fechar + 0.1;
const ABRE_CAM = M.nao - 0.03;
const camF1 = (a: number): Cam => {
  // recuo em 10 quadros com ease-out (quadrático), interpolado em log do zoom (a velocidade percebida fica constante)
  const k = ir(a, ABRE_CAM, ABRE_CAM + 10 / FPS, 0, 1, Easing.out(Easing.quad));
  const z = Math.exp(mix(Math.log(2.3), 0, k)) + ir(a, ABRE_CAM + 10 / FPS, S2 + 0.25, 0, 0.025, lin);
  return [z, mix(680, 540, k), mix(1120, 960, k)];
};
const cenaF1 = (a: number) => {
  const porta = a < SLAM0 ? 0.82 + 0.03 * Math.sin(a * 3) : ir(a, SLAM0, SLAM1, 0.82, 0, entra);
  const kBat = (a - SLAM1) / 0.45;
  const V = CASA9.vaoPorta;
  // a Sombra grande ri do lado de fora (olhando pra casa)
  const ri = (k: number) => Math.abs(Math.sin(a * 11 + k)) * 6;
  return (
    <ExteriorCasa9 a={a} id="f9x1" janelas={[0.3, 0.3, 0.3]} porta={porta} cupula={0} frio={1}
      naFrente={
        <g>
          {SOMBRINHAS_F9.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${f1(p.y - ri(p.ph) * p.s * 1.5)})`}>
              <Sombra a={a + p.ph} pose="ri" s={p.s} vira={p.vira} id={`f9sm${i}`} aura={0.7} />
            </g>
          ))}
          <g transform={`translate(190 ${f1(1292 - ri(0) * 0.6)})`}>
            <Sombra a={a} pose="ri" s={0.95} vira={1} id="f9sb1" />
          </g>
        </g>
      }
      porCima={<BatidaF9 k={kBat} x0={V.x0} x1={V.x1} y0={V.y0} y1={V.y1} />} />
  );
};
const hudF1 = (a: number) => (
  <>
    <Rastreador9 a={a} />
    <Letreiro9 a={a} de={S1} linhas={["FECHAR NÃO BASTA"]} destaque="NÃO BASTA" y={478} id="f9l1" />
  </>
);

// ================================================================== f2 · a casa enche de Deus, cômodo por cômodo
const luzF2 = (a: number): [number, number, number] => [
  ir(a, M.cheia - 0.08, M.cheia + 0.3, 0, 1, sai),
  ir(a, M.cheia + 0.08, M.cheia + 0.34, 0, 1, sai),
  ir(a, M.cheia + 0.18, HIT - 0.02, 0, 1, sai),
];
const camF2 = (a: number): Cam => camT(ir(a, S2, S3, 1.0, 1.02), 500, 1000, a, [HIT], 18);
const cenaF2 = (a: number) => {
  const est = ir(a, HIT, HIT + 0.6, 0, 1, lin);
  const foge = ir(a, HIT - 0.02, HIT + 0.5, 0, 1, lin);
  const clarao = ir(a, HIT, HIT + 0.15, 0.4, 0, lin) * (a >= HIT ? 1 : 0);
  return (
    <g>
      <CasaCorteF9 a={a} luz={luzF2(a)} estouro={est} foge={foge} id="f9cc" />
      {clarao > 0.01 && <rect x={-200} y={-200} width={1480} height={2320} fill="#ffe29a" opacity={clarao} />}
    </g>
  );
};
const hudF2 = (a: number) => {
  const pulsa = 1 + 0.1 * bump(a, HIT, 0.05, 0.4);
  return (
    <>
      <Rastreador9 a={a} />
      <g transform={`translate(540 478) scale(${f1(pulsa)}) translate(-540 -478)`}>
        <Letreiro9 a={a} de={S2} linhas={["CHEIA DE DEUS"]} destaque="DEUS" cor="#c98a1a" y={478} id="f9l2" />
      </g>
    </>
  );
};

// ================================================================== f3 · CTA
/** prints REAIS do app (sem preço). Sem animação de comentário: o celular já entra com o app aberto e passa as telas
 *  de Gênesis ao Apocalipse no ritmo da fala; dois celulares menores (biblioteca e "como você está hoje?") atrás. */
const TELAS_APP = [
  { src: "home", de: S3 - 1 },
  { src: "criacao", de: M.quero - 0.05 },
  { src: "exodo_mar", de: M.mando - 0.05 },
  { src: "conversa_jose", de: M.biblia + 0.1 },
  { src: "mateus_sermao", de: M.inteira - 0.03 },
  { src: "apoc_nova", de: M.explicada - 0.03 },
];
/** celular pequeno com print real, atrás do principal (entra deslizando do lado e flutua) */
const CelLado: React.FC<{ a: number; src: string; x: number; y: number; w: number; rot: number; de: number; lado: number; id: string }> = ({ a, src, x, y, w, rot, de, lado, id }) => {
  const k = Easing.out(Easing.back(1.2))(Math.min(1, Math.max(0, (a - de) / 0.45)));
  if (k <= 0.001) return null;
  const h = w * 2.08, b = w * 0.05, r = w * 0.17, iw = w - 2 * b;
  const xx = x + lado * (1 - k) * 420, yy = y + 10 * Math.sin(a * 1.7 + lado);
  return (
    <g transform={`translate(${xx.toFixed(1)} ${yy.toFixed(1)}) rotate(${(rot + 1.5 * Math.sin(a * 1.2 + lado)).toFixed(2)})`}>
      <rect x={-w / 2 + 12} y={-h / 2 + 18} width={w} height={h} rx={r} fill="#5a3a1e" opacity={0.28} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#2e2230" stroke="#3b2416" strokeWidth={5} />
      <clipPath id={`${id}cp`}><rect x={-w / 2 + b} y={-h / 2 + b} width={iw} height={h - 2 * b} rx={r - b} /></clipPath>
      <g clipPath={`url(#${id}cp)`}>
        <rect x={-w / 2 + b} y={-h / 2 + b} width={iw} height={h - 2 * b} fill="#fff" />
        <image href={staticFile(`curtos/09-portas/app/${src}.png`)} x={-w / 2 + b} y={-h / 2 + b + 18} width={iw} height={(iw * 2532) / 1170} />
      </g>
      <rect x={-w * 0.12} y={-h / 2 + b + 6} width={w * 0.24} height={w * 0.06} rx={w * 0.03} fill="#2e2230" />
    </g>
  );
};
const cenaF3 = (a: number) => (
  <g>
    <FundoCTAF9 a={a} />
    <CelLado a={a} src="biblioteca" x={150} y={930} w={330} rot={-13} de={S3 + 0.12} lado={-1} id="f9cl1" />
    <CelLado a={a} src="sentir" x={800} y={1010} w={330} rot={12} de={S3 + 0.24} lado={1} id="f9cl2" />
    {/* celular principal maior (do letreiro até a base da área segura) */}
    <g transform="translate(450 430) scale(1.22) translate(-450 -452)">
      <CelularF9 a={a} digita={0} pop={1e9} entra={ir(a, S3, S3 + 0.42, 0, 1, lin)} telas={TELAS_APP} />
    </g>
  </g>
);
const hudF3 = (a: number) => (
  <Letreiro9 a={a} de={S3} linhas={["COMENTA", "EU QUERO"]} destaque="EU QUERO" x={452} y={362} tam={82} id="f9l3" />
);

// ================================================================== f4 + f5 · a Sombra bate na cúpula; volta o quadro 0 (loop)
const Q = CASA9;
/** encosta a garra na cúpula */
const TOQUE = M.diabo - 0.12;
const RECUA0 = TOQUE + 0.42, VOLTA = M.nao2 + 0.5;
/** recua no fim (f4) → avança no loop (f5): 0,8 em S5 e 0 no quadro antes do toque do quadro 0 */
const REC_LOOP = 0.8;
const TOQUE_LOOP = -0.11; // (em tempo de loop: a − FIM) a garra encosta; golpe = 0,22 no quadro 0
const golpeF4 = (a: number) => (a > TOQUE && a < TOQUE + 0.5 ? (a - TOQUE) / 0.5 : 0);
const recuaF4 = (a: number) => {
  if (a < TOQUE) return ir(a, M.casa2 + 0.3, TOQUE, 10, 0, entra);
  if (a < VOLTA) return ir(a, RECUA0, RECUA0 + 0.25, 0, 1, sai);
  return ir(a, VOLTA, S5, 1, REC_LOOP, lin);
};
/** correndo em pé; depois sempre "golpe" (a mão queima e ela recua sem trocar de pose — emenda liso com o quadro 0) */
const poseF4 = (a: number): PoseSombra => (a < TOQUE - 0.14 ? "pe" : "golpe");
const queimadaF4 = (a: number) => (a < RECUA0 ? 0 : a < VOLTA ? ir(a, RECUA0, RECUA0 + 0.15, 0, 1) : ir(a, VOLTA, S5, 1, 0.35, lin));
const douradaF4 = (a: number) => ir(a, M.nao2 - 0.1, S5, 1, 0.3, lin);
const camF4 = (a: number): Cam => [ir(a, S4, S5, 0.985, Q.cam.z0), ir(a, S4, S5, 540, Q.cam.x), Q.cam.y];
const cenaF4 = (a: number) => {
  // relógio do loop deslocado de 4 s (1 período da fumacinha da chaminé): a CasinhaNoite usa "% 1" e com tempo negativo
  // a fumaça desce pra dentro do telhado (r negativo). No f5 (últimos 0,6 s) o tempo negativo é curto e não estraga.
  const t = a - FIM + 4;
  const g = golpeF4(a), rec = recuaF4(a), pose = poseF4(a);
  const correndo = a < TOQUE;
  const empurra = g > 0 && g < 1 ? Math.sin(Math.PI * Math.min(1, g / 0.35)) * 10 : 0;
  const sx = Q.sombra.x - 60 * rec - empurra * 0.4;
  const pulo = correndo && rec > 0.2 ? -Math.abs(Math.sin(a * 13)) * 26 : 0;
  return (
    <ExteriorCasa9 a={t} id="f9x4" cupula={1} dourada={douradaF4(a)} janelas={[1, 1, 1]}
      impacto={g > 0 && g < 1 ? { x: Q.impacto[0], y: Q.impacto[1], k: g } : undefined}
      naFrente={
        <g transform={`translate(${f1(sx)} ${f1(Q.sombra.y + pulo)})`}>
          {/* poeira da corrida */}
          {correndo && rec > 0.3 && [0, 1, 2].map((i) => (
            <circle key={i} cx={-60 - i * 50} cy={-6} r={18 + i * 6} fill="#6a4c9a" opacity={0.35 - i * 0.1} />
          ))}
          <Sombra a={t} pose={pose} s={Q.sombra.s} garra={correndo ? 0.5 : 1} brilho={correndo ? 0.4 : 0.9} olhos={1} sorriso={1}
            queimada={queimadaF4(a)} id="f9sb4" />
        </g>
      } />
  );
};
const hudF4 = (a: number) => (
  <>
    <Rastreador9 a={a} visivel={ir(a, M.nao2 - 0.3, M.nao2 - 0.06, 1, 0)} />
    <Letreiro9 a={a} de={S4} ate={M.nao2 - 0.03} linhas={["CASA CHEIA?"]} destaque="CHEIA?" cor="#c98a1a" y={478} id="f9l4" />
    <PlacaQuadro0 a={a} de={M.nao2} />
  </>
);

// f5 · QUADRO 0 com o tempo do loop (t = a − FIM: vai de −0,6 a −1/30 no último quadro; o quadro 0 do vídeo é t = 0)
const camF5 = (): Cam => [Q.cam.z0, Q.cam.x, Q.cam.y];
const cenaF5 = (a: number) => {
  const t = a - FIM;
  const t0 = S5 - FIM;
  const rec = REC_LOOP * (1 - entra(c01((t - t0) / (TOQUE_LOOP - t0))));
  const g = t < TOQUE_LOOP ? 0 : 0.22 + 2 * t; // 0 no toque, 0,22 no quadro 0
  return (
    <CenaQuadro0 a={t} golpe={g} recua={rec} dourada={ir(t, t0, -0.05, 0.3, 0, lin)}
      sombra={{ queimada: ir(t, t0, -0.15, 0.35, 0, lin) }} />
  );
};
const hudF5 = (a: number) => <PlacaQuadro0 a={a - FIM} />;

// ================================================================== planos
export const PLANOS_FINAL: Plano[] = [
  // f1 · "Fechar a porta não basta." — a porta bate; a câmera abre: as sombras riem lá fora (casa vazia)
  { de: S1, xfade: 0.2, cam: camF1, cena: cenaF1, hud: hudF1 },
  // f2 · "A casa tem que estar cheia de Deus." — casa em corte: luz cômodo por cômodo; HIT em "Deus"
  { de: S2, xfade: 0.23, flash: false, cam: camF2, cena: cenaF2, hud: hudF2 },
  // f3 · CTA — celular: "EU QUERO" + coração; direct com o livro dourado
  { de: S3, xfade: 0.23, flash: false, cena: cenaF3, hud: hudF3 },
  // f4 · "Casa cheia? O diabo não entra." — a Sombra corre e bate na cúpula; placa volta em "não"
  { de: S4, xfade: 0.23, flash: false, cam: camF4, cena: cenaF4, hud: hudF4 },
  // f5 · últimos 0,6 s = QUADRO 0 (loop)
  { de: S5, flash: false, cam: camF5, cena: cenaF5, hud: hudF5 },
];
