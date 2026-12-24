// Curto 13 — gancho B (só o começo muda): "Quem subiria uma montanha contigo pra enfrentar um exército?"
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import words from "../../../episodios/curto-13-jonatas-b/audio/voz_gancho.json";
import { Letreiro, Palco, agrupa, entre } from "../curto-12-jaco/palco";
import { Acamp, Corda, Esc, L1, Mini, kPous, tL } from "./cenas";
import { FPS, Legenda13, Palavra, sai, suave } from "./comum";
import { Acao, T } from "./prova";
const PW = (words as { words: Palavra[] }).words, q = (t: string, n = 1) => PW.filter((x) => x.text.replace(/[^a-zà-ú]/gi, "").toLowerCase() === t)[n - 1].start, cq = (t: number) => Math.round((t - 0.06) * FPS) / FPS;
export const QUADROS_B = 192, tPra = q("pra"), T2 = cq(q("esses")), tSub = q("subiram"), T3 = cq(q("e")), kExe = q("exército");
const G = agrupa(PW);
const Sobe: React.FC<{ a: number }> = ({ a }) => { const k = suave(a, tPra - 0.35, kExe + 0.1), y = -330 - a * 70; return <Palco t={a} pal="dia" sol={[-330, -1180, 200]} raio={0.4} cam={entre({ x: 40, y: -470 - a * 40, z: 1.42, r: 2 }, { x: 330, y: -760, z: 0.86, r: 0 }, k)}>{Array.from({ length: 5 }, (_, l) => <g key={l}>{Array.from({ length: 16 }, (_, i) => <Mini key={i} x={330 + i * 66 + (l % 2) * 33} y={-1130 + l * 46 + 260 * (1 - sai(a, tPra - 0.3 + i * 0.012, tPra + 0.25 + i * 0.012))} s={0.46 + l * 0.03} i={i + l * 3} t={a} />)}</g>)}<Acamp a={a} /><Esc q="ajudante" y={y + 330} ph={a * 9 + 1} a={a} costas /><Esc q="jonatas" y={y} ph={a * 9} a={a} cara="firme" /><Corda y={y + 84} a={a} /></Palco>; };
export const GanchoB13: React.FC = () => { const a = useCurrentFrame() / FPS; return <AbsoluteFill style={{ background: "#74cbee" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}><g key={a < T2 ? 0 : a < T3 ? 1 : 2}>{a < T2 ? <Sobe a={a} /> : a < T3 ? L1(a < tSub ? tL + 0.06 + ((a - T2) / (tSub - T2)) * (kPous - tL - 0.06) : kPous + (a - tSub)) : <Acao t={T.foge - 0.45 + (a - T3) * 0.86} limpo />}</g>
  <Letreiro a={a} de={0} ate={T2 - 0.03} txt="QUEM SUBIRIA" y={372} tam={150} seco /><Letreiro a={a} de={0} ate={T2 - 0.03} txt="CONTIGO?" y={522} tam={184} cor="#ffd84a" seco />
  <Legenda13 a={a} GR={G} fora={[[0, q("esses") - 0.05]]} /></svg></AbsoluteFill>; };
