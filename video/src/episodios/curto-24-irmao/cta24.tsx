// Curto 24 — "antes da resposta do pai" (ele abre a boca e o tempo para) e o CTA aprovado (o mesmo do vídeo da tatuagem).
import { T, k_, leve, pk, s_, w } from "./comum";
import type { Plano } from "./comum";
import { Raios, Tira } from "../curto-18-preferido/pecas";
import { CtaBiblia } from "../../estilo/ctaBiblia";
import type { TemposCta } from "../../estilo/ctaBiblia";
import { G, Pai, Tr } from "./pecas24";
const q = (t: string, n = 1) => w("Q1", t, n);
export const TC: TemposCta = { de: q("comenta") - 0.1, eu: q("eu"), biblia: q("biblia"), conversa: q("conversa") - 0.14, caim: q("personagens") + 0.3, sabia: q("voce") - 0.08, aprofunde: q("aprofunde") - 0.1, quiz: q("e") - 0.1, certo: q("quiz") + 0.3 };
export const CTA: Plano[] = [
  { de: T.Q1 - 0.08, semLegenda: true, cam: leve(1.02, 1.08, 540, 1150), cena: (a) => { const o = pk(a, T.Q1 - 0.05, 0.36); return <Tr><Raios a={a} c1="#e6e0f2" c2="#d3cbe8" y={1200} /><Pai antigo id="q1p" x={540} y={2060} s={3.5} a={0.5} expr="fala" boca={1} maoE={[-104, -176]} maoD={[104, -176]} /><G x={540} y={800} s={o * (1 + 0.03 * s_(a * 8))}><path d="M-300 0 C-300 -170 300 -170 300 0 C300 150 90 140 40 138 L-10 230 L-50 138 C-150 138 -300 130 -300 0 Z" fill="#fffaf0" stroke="#3b2416" strokeWidth={8} strokeLinejoin="round" />{[-120, 0, 120].map((x, i) => <circle key={x} cx={x} cy={4 - 26 * Math.max(0, s_(a * 9 - i * 0.9))} r={34 * k_(a, T.Q1 + i * 0.08, T.Q1 + 0.12 + i * 0.08)} fill="#3b2416" />)}</G></Tr>; }, hud: (a) => <Tira a={a} de={T.Q1 - 0.02} t="ANTES DA RESPOSTA" x={530} y={400} tam={104} /> },
  { de: TC.de - 0.02, semLegenda: true, cam: () => [1, 540, 960], cena: (a) => <><Raios a={a} y={1130} /><CtaBiblia a={a} t={TC} /></> },
];
