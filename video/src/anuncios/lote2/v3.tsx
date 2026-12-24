// Anúncio V3 "5 mil siclos" — refeito do V1 (57 quilos): a pergunta nasce no versículo e o produto responde.
// Produto na tela desde o quadro 0, chamada no meio (~13 s) e no fim. Roteiro: episodios/anuncio-v3-siclos/roteiro.json.
import React from "react";
import words from "../../../episodios/anuncio-v3-siclos/audio/words.json";
import { TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Celular } from "../../stories/01-site/comum";
import type { Clipe } from "../../stories/01-site/comum";
import { BalancaPonteiro, Brilhos4, CeuEla, Couraca, GoliasBusto, Impacto, Poeira } from "../v1-57-quilos/elenco";
import { FundoSite } from "../v1-57-quilos/site";
import { ir } from "../v1-57-quilos/comum";
import { Chamada, FIG, Legenda, Moldura, Oferta, SITE, Titulo, c01, clipe, eo, f1, f3, mix, pop, quadros, suave, tempos, trechos } from "./comum";

export const TV3 = tempos(words);
export const QUADROS_V3 = quadros(TV3);
const { w, T } = TV3;
const TR = trechos(TV3.palavras);

const K = { quanto: w("H1", "Quanto"), h2: T.H2, quilos: w("H2", "quilos"), era: w("H2", "Era"), p1: T.P1, explicado: w("P1", "explicado"), c1: T.C1, p2: T.P2, o1: T.O1 };

const svg = (n: React.ReactNode) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{n}</svg>;
type Cam = [number, number, number];
const camCss = ([z, x, y]: Cam): React.CSSProperties => ({ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(540px, 960px) scale(${z.toFixed(4)}) translate(${f1(-x)}px, ${f1(-y)}px)` });
const vai = (a: number, de: number, ate: number, p: Cam, r: Cam): Cam => { const k = suave(c01((a - de) / (ate - de))); return [mix(p[0], r[0], k), mix(p[1], r[1], k), mix(p[2], r[2], k)]; };

// ================================================================== A · gancho: Golias + versículo no celular
const Gancho: React.FC<{ a: number }> = ({ a }) => {
  const perto = a >= K.quanto - 0.05;
  const cam: Cam = perto ? vai(a, K.quanto - 0.05, K.h2, [1.3, 625, 1050], [1.36, 625, 1056]) : vai(a, 0, K.quanto, [1.0, 540, 960], [1.05, 540, 980]);
  return (
    <div style={camCss(cam)}>
      {svg(<><CeuEla a={a} id="v3c" sol={[560, 760]} /><Poeira a={a} n={30} y0={400} y1={1900} />
        <g transform="translate(300 1850) scale(3.35)"><GoliasBusto a={a} id="v3g" expr="bravo" brilho={ir(a, 0.1, 1.4, 0, 1, (v) => v)} olhar={[1, 0.6]} /></g></>)}
      <Celular a={a} x={500} y={562 + 4 * Math.sin(a * 1.6)} larg={510} rot={3 + 0.6 * Math.sin(a * 1.3)} clipes={[clipe("versiculo", 0, 0.12, 1.1)]} />
    </div>
  );
};

// ================================================================== B · resposta: a balança crava 57 quilos; depois Golias com a couraça
const CAI = K.h2 - 0.02, POUSA = CAI + 0.18;
const kg = (a: number) => {
  if (a < POUSA) return 0;
  if (a < K.quilos) { const u = a - POUSA; return 57 - 57 * Math.exp(-2.3 * u) * Math.cos(8.5 * u); }
  return 57 + 1.6 * Math.exp(-7 * (a - K.quilos)) * Math.sin(34 * (a - K.quilos));
};
const Balanca: React.FC<{ a: number }> = ({ a }) => {
  const u = Math.max(0, a - POUSA), e = a < POUSA ? 0 : 46 + 34 * Math.exp(-3.5 * u) * Math.cos(13 * u);
  const D = { x: 540, y: 600, s: 0.86 }, hx = D.x - 17, hy = D.y + (278 + e) * D.s, s = 1.9, gY = -282;
  const queda = a < POUSA ? -900 * Math.pow(1 - c01((a - CAI) / (POUSA - CAI)), 2) : 0, bal = 5 * Math.exp(-1.8 * u) * Math.sin(5.5 * u);
  return (
    <div style={camCss(vai(a, K.h2, K.era, [1.0, 540, 960], [1.06, 540, 920]))}>
      {svg(<><CeuEla a={a} id="v3b" sol={[300, 620]} /><Poeira a={a} n={24} y0={400} y1={1900} />
        <g transform={`translate(${D.x} ${D.y}) scale(${D.s})`}><BalancaPonteiro kg={kg(a)} estica={e} marca57={c01((a - K.quilos) / 0.2)} /></g>
        <g transform={`translate(${hx} ${f1(hy + queda)}) rotate(${f1(bal)}) scale(${s}) translate(0 ${-gY})`}><Couraca id="v3co" ganchoY={gY} brilho={ir(a, K.quilos, K.quilos + 0.5, 0, 1, (v) => v)} /></g>
        <Brilhos4 a={a} t={K.quilos} r={300} />
        <g transform={`translate(${hx} ${f1(hy + 146 * s)})`}><Impacto a={a} t={K.quilos} rx={300} ry={290} /></g></>)}
    </div>
  );
};
const SoCouraca: React.FC<{ a: number }> = ({ a }) => (
  <div style={camCss(vai(a, K.era - 0.05, K.p1, [1.0, 540, 960], [1.07, 540, 1000]))}>
    {svg(<><CeuEla a={a} id="v3d" sol={[540, 820]} /><Poeira a={a} n={30} y0={400} y1={1900} />
      <g transform="translate(540 2010) scale(3.7)"><GoliasBusto a={a} id="v3h" expr="orgulho" brilho={ir(a, w("H2", "couraça") - 0.1, w("H2", "couraça") + 0.9, 0, 1, (v) => v)} /></g></>)}
  </div>
);
/** placa de número grande, no alto */
const Placa: React.FC<{ a: number; t: number; ate: number; children: React.ReactNode; tam?: number }> = ({ a, t, ate, children, tam = 74 }) => {
  const k = pop(a, t, ate);
  if (k <= 0.001) return null;
  return <div style={{ position: "absolute", left: 540, top: 340, transform: `translate(-50%,-50%) scale(${f3(k)})`, background: "#fff", color: SITE.tinta, borderRadius: 28, padding: "14px 38px 20px", fontFamily: FIG, fontWeight: 900, fontSize: tam, letterSpacing: -2.2, whiteSpace: "nowrap", lineHeight: 1.05, boxShadow: "0 16px 44px rgba(30,18,60,.28)" }}>{children}</div>;
};

// ================================================================== C · produto
const CLIPES: Clipe[] = [
  clipe("sabia", K.p1 - 0.06, 0.1, 0.62),
  clipe("cartoes", K.c1 - 0.06, 0.2, 1),
  clipe("biblioteca", K.p2 - 0.06, 0, 1.25),
  clipe("cenasdavi", w("P2", "cenas") - 0.16, 0.2, 1.3),
  clipe("mapa", w("P2", "mapa") - 0.14, 0.25, 1.4),
  clipe("linha", w("P2", "linha") - 0.1, 0, 1),
  clipe("quiz", w("P2", "quiz") - 0.3, 0.1, 1.2),
];
const camProduto = (a: number): Cam => {
  if (a < K.explicado - 0.12) return vai(a, K.p1 - 0.06, K.explicado - 0.12, [1.0, 540, 960], [1.04, 540, 950]);
  if (a < K.c1 - 0.06) return vai(a, K.explicado - 0.12, K.explicado + 0.45, [1.04, 540, 950], [1.32, 540, 1200]);
  if (a < K.p2 - 0.06) return vai(a, K.c1 - 0.06, K.p2, [1.0, 540, 960], [1.04, 540, 950]);
  if (a < w("P2", "cenas") - 0.16) return vai(a, K.p2 - 0.06, w("P2", "cenas"), [1.0, 540, 960], [1.05, 540, 950]);
  if (a < w("P2", "mapa") - 0.14) return vai(a, w("P2", "cenas") - 0.16, w("P2", "mapa"), [1.2, 540, 930], [1.26, 540, 940]);
  return vai(a, w("P2", "mapa") - 0.14, K.o1, [1.08, 540, 930], [1.14, 540, 930]);
};
const Produto: React.FC<{ a: number }> = ({ a }) => {
  const sai = eo(c01((a - (K.o1 - 0.1)) / 0.4));
  return (
    <div style={camCss(camProduto(Math.min(a, K.o1)))}>
      {svg(<FundoSite a={a} />)}
      {sai < 1 && <div style={{ position: "absolute", inset: 0, transform: `translateY(${f1(sai * 1500)}px)` }}>
        <Celular a={a} x={245} y={440 + 3 * Math.sin(a * 1.5)} larg={590} rot={0.5 * Math.sin(a * 1.2)} clipes={CLIPES} />
      </div>}
    </div>
  );
};

export const AnuncioV3: React.FC<{ semAudio?: boolean; formato?: "9x16" | "4x5"; guia?: boolean }> = (p) => (
  <Moldura {...p} slug="v3">
    {(a) => (
      <>
        <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs /><Defs2 /></svg>
        {a < K.h2 - 0.04 ? <Gancho a={a} /> : a < K.era - 0.05 ? <Balanca a={a} /> : a < K.p1 - 0.06 ? <SoCouraca a={a} /> : <Produto a={a} />}
        <Titulo a={a} t={0} ate={K.h2 - 0.04} linhas={["5 mil siclos de bronze.", "Quanto pesa isso?"]} tam={74} />
        <Placa a={a} t={K.quilos - 0.05} ate={K.era - 0.05} tam={96}>≈ 57 quilos</Placa>
        <Placa a={a} t={K.era} ate={K.p1 - 0.08}>Só a couraça do gigante</Placa>
        <Placa a={a} t={K.p1 + 0.1} ate={K.explicado - 0.14}>Bíblia Contada</Placa>
        <Placa a={a} t={K.explicado - 0.05} ate={K.c1 - 0.08} tam={66}>Explicado ali mesmo</Placa>
        <Placa a={a} t={w("P2", "sessenta") - 0.05} ate={w("P2", "cenas") - 0.12}>66 livros</Placa>
        <Placa a={a} t={w("P2", "cenas") - 0.05} ate={w("P2", "mapa") - 0.12}>Cenas ilustradas</Placa>
        <Placa a={a} t={w("P2", "mapa") - 0.05} ate={w("P2", "linha") - 0.1}>Mapa</Placa>
        <Placa a={a} t={w("P2", "linha") - 0.05} ate={w("P2", "quiz") - 0.2}>Linha do tempo</Placa>
        <Placa a={a} t={w("P2", "quiz") - 0.1} ate={K.o1 - 0.12}>Quiz</Placa>
        <Oferta a={a} t={TV3} />
        <Chamada a={a} t={K.c1 - 0.02} ate={K.p2 - 0.08} preco />
        <Chamada a={a} t={T.CTA - 0.02} y={1158} />
        <Legenda a={a} tr={TR} esconde={[[0, K.h2 - 0.1], [w("P2", "mapa") - 0.3, K.o1 - 0.1], [K.c1 - 0.1, K.p2 - 0.1], [T.CTA - 0.1, 99]]} />
      </>
    )}
  </Moldura>
);
