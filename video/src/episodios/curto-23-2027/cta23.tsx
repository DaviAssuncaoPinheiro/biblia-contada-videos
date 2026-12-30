// Curto 23 — "antes da terceira" (a ovelha sentada em cima do calendário) e o CTA aprovado (o mesmo do vídeo da tatuagem).
import { T, leve, pk, s_, w } from "./comum";
import type { Plano } from "./comum";
import { Raios, Tira } from "../curto-18-preferido/pecas";
import { CtaBiblia } from "../../estilo/ctaBiblia";
import type { TemposCta } from "../../estilo/ctaBiblia";
import { Cal, G, Mes, Ov, Parede, Tr } from "./pecas23";
const q = (t: string, n = 1) => w("Q1", t, n);
export const TC: TemposCta = { de: q("comenta") - 0.1, eu: q("eu"), biblia: q("biblia"), conversa: q("conversa") - 0.14, caim: q("personagens") + 0.3, sabia: q("voce") - 0.08, aprofunde: q("aprofunde") - 0.1, quiz: q("e") - 0.1, certo: q("quiz") + 0.3 };
export const CTA: Plano[] = [
  { de: T.Q1 - 0.08, semLegenda: true, cam: leve(1.02, 1.06, 540, 1150), cena: (a) => { const o = pk(a, T.Q1 - 0.05, 0.36), b = Math.abs(s_(a * 7)); return <Tr><Parede chao={1780} /><G x={540} y={1500} s={0.86}><Cal a={a} p={0.12 + 0.04 * s_(a * 6)} meio={<Mes t="3" cor="#c8392b" tam={470} />} /></G><Ov id="q1o" x={540} y={1112 - 560 * (1 - o)} s={1.75} sentada={o > 0.9} ss={[1 + 0.05 * b, 1 - 0.05 * b]} a={a} expr="ri" maoE={[-96, -176 + 14 * s_(a * 14)]} maoD={[96, -176 - 14 * s_(a * 14)]} /></Tr>; }, hud: (a) => <Tira a={a} de={T.Q1 - 0.02} t="ANTES DA TERCEIRA" x={530} y={400} tam={104} /> },
  { de: TC.de - 0.02, semLegenda: true, cam: () => [1, 540, 960], cena: (a) => <><Raios a={a} y={1130} /><CtaBiblia a={a} t={TC} /></> },
];
