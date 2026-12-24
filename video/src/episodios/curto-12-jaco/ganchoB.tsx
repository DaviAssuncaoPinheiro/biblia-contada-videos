// Curto 12 — gancho B (só o começo muda): "Até onde você iria pra receber a sua bênção?"
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import words from "../../../episodios/curto-12-jaco-b/audio/voz_gancho.json";
import { B1, tB1 } from "./cenas";
import { FPS, Palavra } from "./comum";
import { LutaEm } from "./luta";
import { Legenda, Letreiro, agrupa } from "./palco";
const PW = (words as { words: Palavra[] }).words, q = (t: string) => PW.find((x) => x.text.replace(/[^a-zà-ú]/gi, "").toLowerCase() === t)!.start;
export const QUADROS_B = 171, kAga = q("agarrou"), kNaoB = q("não"), TC = q("e") - 0.06;
const K: [number, number][] = [[0, 0.52], [0.7, 0.95], [1.05, 1.3], [1.4, 1.62], [2.15, 2.08], [kAga - 0.24, 2.3], [kAga + 0.06, 2.5], [9, 8.3]];
const tl = (a: number) => { let i = 0; while (i < K.length - 2 && a >= K[i + 1][0]) i++; const [x, y] = K[i], [u, v] = K[i + 1]; return y + ((v - y) * (a - x)) / (u - x); };
const GB = agrupa(PW);
export const GanchoB: React.FC = () => { const a = useCurrentFrame() / FPS; return <AbsoluteFill style={{ background: "#ff8f54" }}><svg viewBox="0 0 1080 1920" width={1080} height={1920}>{a < TC ? <LutaEm t={tl(a)} f={Math.round(a * FPS)} /> : B1(tB1 + (a - TC) * 1.05)}
  <Letreiro a={a} de={0} ate={q("esse") - 0.04} txt="ATÉ ONDE VOCÊ IRIA" y={372} tam={112} seco /><Letreiro a={a} de={0} ate={q("esse") - 0.04} txt="PELA SUA BÊNÇÃO?" y={512} tam={124} cor="#ffd84a" seco /><Letreiro a={a} de={kNaoB - 0.02} ate={9} txt="NÃO SOLTOU!" y={330} tam={168} cor="#ffd84a" />
  <Legenda a={a} GR={GB} fora={[[0, q("esse") - 0.05], [kNaoB - 0.05, 99]]} /></svg></AbsoluteFill>; };
