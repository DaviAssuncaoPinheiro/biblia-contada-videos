// Curto 03 — chamada "COMENTA EU QUERO" (depois do item 1 e no fim).
/* eslint-disable @typescript-eslint/no-unused-vars */
import { React, COR, FONTE, Brilhos, ir, pk, Coracao, Quadro, M, T, VERM, TINTA, AMARELO, st, quica, Ov, Easing } from "./comum";
import { Img, staticFile } from "./comum";
import type { Plano,  } from "./comum";

// ------------------------------------------------------------------ CTA "COMENTA EU QUERO" + celular com Gênesis e as falas reais do site
const SITE = "curtos/02-tres-frases";
const FalaSite: React.FC<{ a: number; t: number; arq: string; x: number; y: number; larg: number; rot: number; ate?: number }> = ({ a, t, arq, x, y, larg, rot, ate }) => {
  const k = pk(a, t, 0.34) * (ate === undefined ? 1 : ir(a, ate - 0.14, ate, 1, 0));
  if (k <= 0.001) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: larg, transform: `rotate(${rot}deg) scale(${k})`, transformOrigin: "50% 50%", background: "#fff", border: `6px solid ${TINTA}`, borderRadius: 36, boxShadow: "10px 14px 0 rgba(43,29,23,0.28)", padding: "16px 10px 10px 16px", boxSizing: "border-box" }}>
      <Img src={staticFile(`${SITE}/${arq}.png`)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};
const Livro: React.FC<{ a: number; k: number }> = ({ a, k }) => (k < 0.01 ? null :
  <g transform={`translate(540 ${960 + quica(a, 8, 0.8)}) rotate(-4) scale(${k * 2.1})`} {...st}>
    <path d="M-150 -110 Q-75 -130 0 -100 Q75 -130 150 -110 L150 110 Q75 90 0 120 Q-75 90 -150 110 Z" fill="#fffaf0" />
    <path d="M0 -100 L0 120" />
    {[-60, -30, 0, 30, 60].map((y) => <path key={y} d={`M-125 ${y} Q-70 ${y - 10} -20 ${y}`} strokeWidth={3} opacity={0.45} />)}
    <text x={78} y={-40} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={VERM} stroke="none">GÊNESIS</text>
    <text x={78} y={4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={TINTA} stroke="none">CONTADO</text>
    <text x={78} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={TINTA} stroke="none">COMO HISTÓRIA</text>
    <g transform="translate(78 70) scale(0.5)"><Coracao s={1} /></g>
  </g>
);
const cta = (t0: number, tEu: number, tMando: number, tGen: number, tGraca: number, falas: { t: number; arq: string; x: number; y: number; larg: number; rot: number; ate?: number }[]) => ({
  html: (a: number) => <>{falas.map((f, i) => <FalaSite key={i} a={a} {...f} />)}</>,
  hud: (a: number) => (
    <>
      <Livro a={a} k={pk(a, t0 - 0.05, 0.4) * ir(a, tGen, tGen + 0.25, 1, 0)} />
      <Quadro x={540} y={400} rot={-2} k={pk(a, tGen - 0.1, 0.3)} fundo={AMARELO} larg={760} linhas={[
        { t: "GÊNESIS EXPLICADO", tam: 78 },
        { t: "DE GRAÇA", tam: 118, cor: VERM, k: pk(a, tGraca - 0.12, 0.3) },
      ]} />
      <g transform={`translate(392 1390) rotate(-3) scale(${0.86 + 0.035 * Math.sin(Math.max(0, a - tEu) * 7)})`}>
        <Quadro x={0} y={0} rot={0} k={pk(a, t0 - 0.05, 0.32)} fundo={VERM} pad={30} linhas={[
          { t: "COMENTA", tam: 70, cor: COR.papelClaro },
          { t: "EU QUERO 👇", tam: 132, cor: COR.papelClaro, k: pk(a, tEu - 0.05, 0.3) },
        ]} />
      </g>
      <Quadro x={392} y={1590} rot={1.5} k={pk(a, tMando - 0.1, 0.3)} pad={20} linhas={[{ t: "QUE EU TE MANDO", tam: 54 }]} />
    </>
  ),
});
const CTA1 = cta(T.C1, M.eu1, M.mando1, M.genesis1, M.graca1, [
  { t: M.genesis1 + 0.1, arq: "fala_adao_feliz", x: 50, y: 540, larg: 540, rot: -3, ate: M.olha - 0.1 },
  { t: M.graca1 - 0.1, arq: "fala_eva", x: 500, y: 900, larg: 540, rot: 2.5, ate: M.olha - 0.1 },
]);
const CTA2 = cta(T.F2, M.eu2, M.mando2, M.genesis2, M.graca2, [
  { t: M.genesis2 + 0.1, arq: "fala_adao_feliz", x: 50, y: 540, larg: 540, rot: -3 },
  { t: M.graca2 - 0.1, arq: "fala_eva", x: 500, y: 900, larg: 540, rot: 2.5 },
]);

// ------------------------------------------------------------------ a ovelhinha apresenta: olha o livro, aponta o botão, pula no "de graça"
const ease = Easing.bezier(0.34, 1.56, 0.64, 1); // antecipa e passa do ponto
const gesto = (a: number, t: number, d = 0.32) => { const u = Math.min(1, Math.max(0, (a - t) / d)); return ease(u); };
const mix = (p: [number, number], q2: [number, number], k: number): [number, number] => [p[0] + (q2[0] - p[0]) * k, p[1] + (q2[1] - p[1]) * k];
const OvCTA: React.FC<{ a: number; t0: number; tEu: number; tGen: number; tGraca: number; tOlha?: number; tCor?: number }> = ({ a, t0, tEu, tGen, tGraca, tOlha, tCor }) => {
  const ent = gesto(a, t0 - 0.05, 0.45);
  const anda = tOlha === undefined ? 0 : Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, (a - tOlha + 0.05) / 0.5)));
  const x = 1240 - 340 * ent - 360 * anda;
  const s = 1.18 + 0.2 * anda;
  const resp = Math.sin(a * 3.1) * 0.014;
  // aponta o botão no "EU", abre os braços no "graça", segura o rosto no "coragem"
  const kEu = gesto(a, tEu - 0.12), kGra = gesto(a, tGraca - 0.1), kOl = tOlha === undefined ? 0 : gesto(a, tOlha - 0.1), kCo = tCor === undefined ? 0 : gesto(a, tCor - 0.12);
  let mE: [number, number] = [-70, -62], mD: [number, number] = [70, -62];
  mE = mix(mE, [-170, -196], kEu); mD = mix(mD, [60, -70], kEu);
  mE = mix(mE, [-120, -250], kGra); mD = mix(mD, [120, -250], kGra);
  mE = mix(mE, [-70, -62], kOl); mD = mix(mD, [70, -62], kOl);
  mE = mix(mE, [-34, -170], kCo); mD = mix(mD, [34, -170], kCo);
  const pulo = Math.max(0, Math.sin(Math.min(1, Math.max(0, (a - tGraca + 0.05) / 0.45)) * Math.PI)) * 60 * (1 - kOl)
    + Math.max(0, Math.sin(Math.min(1, Math.max(0, (a - tGen) / 0.35)) * Math.PI)) * 26 * (1 - kOl);
  const amass = pulo > 1 ? [0.96, 1.05] : [1, 1];
  const expr = kCo > 0.5 ? "surpresa" : kOl > 0.5 ? "fala" : a > tGraca - 0.1 ? "ri" : a > tGen - 0.1 ? "feliz" : "doce";
  const olho: [number, number] = kOl > 0.5 ? [0, -20] : a > tEu - 0.12 ? [-30, 6] : [-26, -30];
  const passo = anda > 0 && anda < 1 ? Math.sin(a * 22) : 0;
  return (
    <g>
      <Ov a={a} x={x} y={1700} s={s} ss={[(1 + resp) * amass[0], (1 - resp) * amass[1]]} id="ovcta" expr={expr as never} olho={olho} maoE={mE} maoD={mD} pulo={pulo} passo={passo}
        incl={kEu * (1 - kGra) * -6} orelha={kCo * 0.6} boca={kOl > 0.5 ? 0.5 + 0.5 * Math.sin(a * 18) : undefined} />
      {a > tGraca && <Brilhos a={a} pts={[[x - 150, 1330, 14], [x + 130, 1300, 16], [x, 1240, 12]]} />}
    </g>
  );
};

export const PLANOS_CTA: Plano[] = [
  // 9 · "Comenta EU QUERO que eu te mando Gênesis explicado, de graça. E olha a segunda, que quase ninguém tem coragem de fazer."
  {
    de: T.C1 - 0.12, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960],
    html: (a) => (a < M.olha - 0.1 ? CTA1.html(a) : null),
    hud: (a) => (
      <>
        {a < M.olha - 0.1 ? CTA1.hud(a) : null}
        <Quadro x={540} y={760} rot={2} k={pk(a, M.olha - 0.12, 0.3)} pad={30} linhas={[{ t: "E OLHA", tam: 96 }, { t: "A SEGUNDA…", tam: 120, cor: VERM }]} />
        <Quadro x={540} y={1130} rot={-2} k={pk(a, M.quase - 0.1, 0.3)} fundo={AMARELO} pad={26} linhas={[{ t: "QUASE NINGUÉM", tam: 84 }, { t: "TEM CORAGEM", tam: 104, cor: VERM, k: pk(a, M.coragem - 0.1, 0.3) }]} />
        <OvCTA a={a} t0={T.C1} tEu={M.eu1} tGen={M.genesis1} tGraca={M.graca1} tOlha={M.olha} tCor={M.coragem} />
      </>
    ),
    cena: () => null,
  },
  // 19 · "Comenta EU QUERO que eu te mando Gênesis explicado, de graça."
  {
    de: T.F2 - 0.15, fundo: "ceuClaro", cx: 700, cam: () => [1, 540, 960], html: CTA2.html,
    hud: (a) => <>{CTA2.hud(a)}<Brilhos a={a} pts={a > M.graca2 ? [[190, 700, 16], [900, 1020, 18], [170, 1080, 14]] : []} /><OvCTA a={a} t0={T.F2} tEu={M.eu2} tGen={M.genesis2} tGraca={M.graca2} /></>,
    cena: () => null,
  },
];
