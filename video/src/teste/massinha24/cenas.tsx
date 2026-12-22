// Ep. 24 — planos em massinha 3D. Cada plano começa numa palavra da narração. `a` = tempo da pose (12 por segundo).
import React from "react";
import { acao } from "../../estilo/dinamica";
import { mola, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { fala, palavra, T, fimPalavra } from "../../episodios/24-ajudar-todo-mundo/tempos";
import {
  AMAR, Arv, B, BRAVO, Carteira, Casa, Celular, Cil, Coracao, CREME, Cx, FILHO, FOFOCA, Fumaca, G, IRMAO, Item, JESUS, JOSE, JOSE_EG, k01, lerp, Livro, MAE, Mesa, mix, Mat, Moeda, Ovelha,
  PAI, PAULO, Pessoa, PI, Placa, Porco, Prato, PRIMO, Rede, Rolo, Saco, Set, suave, SUJO, TINTA, TURQ, Txt, V3, Vaso, VELHO, VERM, Vis,
} from "./massa";

export type Cen = { p: V3; o: V3; fov?: number };
export type Plano = { de: number; set: Set; cam: (a: number, k: number) => Cen; cena: (a: number) => React.ReactNode; hud: (a: number) => React.ReactNode; tremor?: number[] };
const w = palavra, wf = fimPalavra;
const pop = (a: number, t: number, d = 11, s = 200) => (a < t ? 0 : mola(a, t, { damping: d, stiffness: s }));
const golpe = (a: number, t: number, sobra = 0.15) => acao(a, t, 0, 1, { prep: 0.2, dur: 0.17, sobra });
const j = (a: number, i: number, q = 0.016) => Math.sin(Math.floor(a * 12) * 12.9 + i * 78.2) * q;
const vivo = (a: number, i: number): V3 => [1, 1 + j(a, i), 1];
const cs = (A: Cen, D: Cen) => (_: number, k: number): Cen => { const e = k * k * (3 - 2 * k); return { p: mix(A.p, D.p, e), o: mix(A.o, D.o, e), fov: lerp(A.fov ?? 30, D.fov ?? 30, e) }; };
const some = (a: number, t: number) => 1 - k01(a, t - 0.12, t);

const DIA: Set = { ceu: "linear-gradient(#7ecbd6, #cdeadf 62%, #fbeecb)", chao: "#efc27c", morro: "#a3cc77" };
const LAR: Set = { ceu: "linear-gradient(#ffc98a, #ffe6b8 60%, #fff3d6)", chao: "#f0b65a", morro: "#ec9a56" };
const CAMPO: Set = { ceu: "linear-gradient(#7ecbd6, #cdeadf 62%, #fbeecb)", chao: "#a9cf6d", morro: "#7fb867" };
const SALA: Set = { ceu: "#f4d9a6", chao: "#c98a55", parede: "#f6d79b" };
const TIJ: Set = { ceu: "#f3b59a", chao: "#d98d5f", parede: "#f2a98a" };
const ROXO: Set = { ceu: "linear-gradient(#b7a8e6, #ddd3f6 60%, #f5effd)", chao: "#c7b6ec", morro: "#a894de", limpo: true };
const LUZ: Set = { ceu: "radial-gradient(circle at 34% 45%, #fffbe8 0%, #ffe9a8 34%, #ffc765 78%)", chao: "#f3c878", morro: "#f0b65a", limpo: true };
const LAMA: Set = { ceu: "linear-gradient(#c9c08f, #e6dcae 60%, #efe4c0)", chao: "#a9825a", morro: "#b8a060" };
const VDE: Set = { ceu: "linear-gradient(#8fd3c4, #d3efdc 62%, #f8f3d2)", chao: "#8cc7a4", morro: "#6fb090" };

const Notas: React.FC<{ a: number; k?: number }> = ({ a, k = 1 }) => <G p={[0, 1.08, 1.2]} r={[-0.15, 0, 0.06]}><Carteira nota={k * (0.9 + 0.1 * Math.sin(a * 4))} /></G>;
const Braco: React.FC<{ de: V3; ate: V3; manga: string; pele: string }> = ({ de, ate, manga, pele }) => { const m = mix(de, ate, 0.72); return <group><Rolo a={de} b={m} r={0.24} cor={manga} /><Rolo a={m} b={mix(de, ate, 0.95)} r={0.13} cor={pele} /><B p={ate} r={0.21} cor={pele} />{[-0.12, 0, 0.12].map((d, i) => <Rolo key={i} a={ate} b={[ate[0] + (ate[0] > 0 ? -0.24 : 0.24), ate[1] + d + 0.06, ate[2] + 0.12]} r={0.06} cor={pele} />)}</group>; };

// ---------------------------------------------------------------- GANCHO
const MAOS: [V3, V3, string, string][] = [
  [[-5.4, 1.2, 1.2], [-1.75, 1.35, 1.6], "#3f8fae", "#d8a077"], [[5.4, 0.8, 1.2], [1.8, 1.3, 1.6], "#d9694c", "#ecbd96"], [[-5.2, 3.4, 0.4], [-1.85, 2.5, 1.0], "#7fae45", "#f3c7a2"], [[5.2, 3.2, 0.4], [1.95, 2.45, 1.0], "#8f6bb0", "#e8b78f"],
  [[-4.8, -0.6, 2.2], [-1.2, 0.5, 2.2], "#f0b93a", "#e8b48a"], [[4.8, -0.6, 2.2], [1.25, 0.5, 2.2], "#2f7f83", "#ecc4a0"],
];
const gancho: Plano[] = [
  { de: 0, set: DIA, tremor: [w("H1", "todo")], cam: cs({ p: [0, 2.45, 8.6], o: [0, 2.3, 0] }, { p: [0, 2.3, 7.6], o: [0, 2.2, 0] }),
    cena: (a) => <>
      {MAOS.map(([de, ate, m, p], i) => { const k = 0.2 * Math.sin(a * 9 + i * 1.7) + 0.35 * golpe(a, 0.2 + i * 0.16); return <Braco key={i} de={de} ate={mix(de, ate, 0.96 + k * 0.22)} manga={m} pele={p} />; })}
      <G s={vivo(a, 1)} r={[0, 0, 0.03 * Math.sin(a * 11)]}><Ovelha e={a > w("H1", "todo") ? "susto" : "medo"} mE={[-0.4, 1.2, 1.12]} mD={[0.4, 1.2, 1.12]} olho={Math.sin(a * 6) > 0 ? 1 : -1} cab={[0, 0.25 * Math.sin(a * 6), 0]}><Notas a={a} /></Ovelha></G>
    </>,
    hud: (a) => <><Txt x={960} y={96} tam={128} cor={CREME} t="VOCÊ TEM QUE AJUDAR" /><Txt x={960} y={940} tam={206} t="TODO MUNDO?" s={a < w("H1", "todo") - 0.05 ? 0.94 : lerp(1.16, 1, k01(a, w("H1", "todo"), w("H1", "todo") + 0.25))} rot={-2} /></> },
  { de: T.H2 - 0.08, set: DIA, cam: cs({ p: [1.2, 2.5, 8.8], o: [0.75, 2.1, 0] }, { p: [1.9, 2.35, 7.4], o: [1.15, 2.05, 0] }),
    cena: (a) => { const k = golpe(a, w("H2", "pediu")); return <>
      <G p={[-0.9, 0, 0.3]} r={[0, 0.3, j(a, 1)]}><Ovelha e="medo" olho={1} cab={[0, 0.3, 0]} mE={[-0.4, 1.15, 1.12]} mD={[0.4, 1.15, 1.12]} pisca={pisca(a, 1)}><Notas a={a} k={0.7} /></Ovelha></G>
      <G p={[2.6 - k * 0.35, 0, 0.1]} r={[0, -0.45, k * 0.09]} s={vivo(a, 3)}><Pessoa {...IRMAO} e="manha" boca={fala("H2", a)} mE={mix([-0.8, 1.3, 0.8], [-1.35, 1.75, 0.95], k)} mD={mix([0.3, 1.3, 0.9], [-0.1, 1.5, 0.95], k)} cab={[0.08, -0.15, 0.12 * Math.sin(a * 5)]} olho={-1} /></G></>; },
    hud: (a) => <Placa x={1180} y={140} txt="“me empresta *200* de novo?”" tam={92} rot={1.5} s={pop(a, w("H2", "pediu") - 0.05)} /> },
  { de: w("H2", "E") - 0.06, set: DIA, tremor: [w("H2", "crente")], cam: cs({ p: [-1.4, 2.5, 8.6], o: [-0.8, 2.15, 0] }, { p: [-2.0, 2.4, 7.0], o: [-1.3, 2.15, 0] }),
    cena: (a) => { const k = golpe(a, w("H2", "crente"), 0.25); return <>
      <G p={[-2.7 + k * 0.25, 0, 0.1]} r={[0, 0.42, -k * 0.08]} s={vivo(a, 3)}><Pessoa {...MAE} e={a > w("H2", "ajuda") ? "raiva" : "firme"} boca={fala("H2", a)} mE={[-0.75, 0.95, 0.5]} mD={mix([0.95, 1.7, 0.6], [1.15, 2.55, 0.8], k + 0.08 * Math.sin(a * 16) * k)} cab={[0.02, 0.15, 0.06 * Math.sin(a * 9)]} olho={1} /></G>
      <G p={[0.7, 0, 0.3]} r={[0, -0.3, j(a, 1)]} s={[1, 1 - 0.08 * k, 1]}><Ovelha e={k > 0.5 ? "triste" : "medo"} olho={-1} cab={[0.1 * k, -0.3, 0]} mE={[-0.4, 1.15, 1.12]} mD={[0.4, 1.15, 1.12]}><Notas a={a} /></Ovelha></G></>; },
    hud: (a) => <Placa x={760} y={140} txt="“crente *tem que* ajudar!”" tam={100} cor={VERM} ct={CREME} cd="#ffe08a" rot={-1.5} s={pop(a, w("H2", "crente") - 0.08)} /> },
  { de: T.H3 - 0.14, set: DIA, tremor: [T.H3], cam: cs({ p: [0, 2.2, 6.4], o: [0, 2.05, 0] }, { p: [0, 2.2, 5.9], o: [0, 2.1, 0] }),
    cena: (a) => <G r={[0, 0, j(a, 1, 0.02)]}><Ovelha e="susto" mE={[-1.15, 1.7 + 0.3 * golpe(a, T.H3), 0.6]} mD={[1.15, 1.7 + 0.3 * golpe(a, T.H3), 0.6]} /></G>,
    hud: (a) => <Txt x={960} y={850} tam={350} t="ESQUECE." s={a < T.H3 - 0.05 ? 0 : lerp(2, 1, k01(a, T.H3 - 0.05, T.H3 + 0.1))} rot={-4} /> },
  { de: w("H3", "A") - 0.1, set: LUZ, cam: cs({ p: [-1.9, 2.6, 8.4], o: [-1.3, 2.3, 0] }, { p: [0.5, 2.7, 11.2], o: [0.7, 2.35, 0] }),
    cena: (a) => { const ab = suave(a, w("H3", "A"), w("H3", "Bíblia") + 0.3); return <>
      <G p={[-2.7, 0, 0]} r={[0, 0.22, j(a, 1, 0.01)]} s={1.18}><Pessoa {...JESUS} e="ok" pisca={pisca(a, 1)} cab={[0.06, 0.15, 0.03 * Math.sin(a * 2)]} mE={[-0.6, 1.25, 1.05]} mD={[0.6, 1.25, 1.05]}><G p={[0, 1.38, 1.12]} r={[0.75, 0, 0]} s={0.72}><Livro ab={ab} /></G></Pessoa></G>
      {["#8cb85c", "#e2694a", "#4b9aa6", "#f3c13f"].map((c, i) => <G key={i} p={[0.15 + i * 1.72, 0, 0.1]} s={pop(a, w("H3", "quatro") - 0.05 + i * 0.13) * 0.86}><Pessoa {...([PRIMO, BRAVO, FOFOCA, FILHO] as Vis[])[i]} barba={false} cinza={c} e="ok" mE={i === 1 ? [-0.95, 2.6, 0.2] : undefined} mD={i === 1 ? [0.95, 2.6, 0.2] : undefined} /></G>)}</>; },
    hud: (a) => <><Txt x={1230} y={110} tam={150} t="4 PESSOAS" s={pop(a, w("H3", "quatro"))} /><Placa x={1230} y={940} txt="que você tem que *parar de socorrer*" tam={82} s={pop(a, w("H3", "tem"))} /></> },
  { de: w("H3", "E") - 0.08, set: LUZ, tremor: [w("H3", "tua")], cam: cs({ p: [3.4, 2.7, 9.4], o: [3.6, 2.3, 0] }, { p: [5.2, 2.6, 7.6], o: [5.0, 2.55, 0] }),
    cena: (a) => <>{["#8cb85c", "#e2694a", "#4b9aa6", "#f3c13f"].map((c, i) => <G key={i} p={[0.15 + i * 1.72, i === 3 ? 0.2 * golpe(a, w("H3", "quarta")) : 0, 0.1]} s={0.86}><Pessoa {...([PRIMO, BRAVO, FOFOCA, FILHO] as Vis[])[i]} barba={false} cinza={c} e="ok" mE={i === 1 ? [-0.95, 2.6, 0.2] : undefined} mD={i === 1 ? [0.95, 2.6, 0.2] : undefined} /></G>)}
      <G p={[5.31, lerp(8.5, 3.3, pop(a, w("H3", "morar"), 13)), 0.1]} s={0.9}><mesh rotation={[0, PI / 4, 0]}><coneGeometry args={[1.6, 1.0, 4]} /><Mat cor="#c8432c" /></mesh><Cx t={[0.26, 0.6, 0.26]} p={[0.55, 0.35, 0.1]} cor="#9a5a34" /></G>
      <G p={[5.31, 2.2 + 0.2 * golpe(a, w("H3", "quarta")), 0.85]} s={0.72 * pop(a, w("H3", "quarta"))}><mesh position={[0, 0.22, 0]} rotation={[0, 0, -PI * 0.5]}><torusGeometry args={[0.24, 0.085, 12, 30, PI * 1.45]} /><Mat cor={CREME} /></mesh><Rolo a={[0, -0.03, 0]} b={[0, -0.18, 0]} r={0.085} cor={CREME} /><B p={[0, -0.44, 0]} r={0.105} cor={CREME} /></G></>,
    hud: (a) => <><Placa x={960} y={930} txt="a *4ª* pode morar *na tua casa*" tam={104} s={pop(a, w("H3", "quarta") - 0.05)} rot={-1} /></> },
];

// ---------------------------------------------------------------- 1. NÃO QUER TRABALHAR
const NaRede: React.FC<{ a: number; acorda?: number }> = ({ a, acorda = 0 }) => <><Arv x={-4.55} z={-0.6} s={1.02} /><Arv x={1.35} z={-0.6} s={1.02} />
  <G p={[-1.6, 1.15, -0.2]} r={[Math.sin(a * 1.9) * 0.07, 0, Math.sin(a * 1.9) * 0.02]}><Rede /><G p={[1.35, 0.42, 0]} r={[0, 0, PI / 2 - 0.16]} s={0.88}><G r={[0, 0.75, 0]}><Pessoa {...PRIMO} e={acorda > 0.5 ? "susto" : "dorme"} mE={[-0.5, 1.2, 0.72]} mD={[0.45, 1.3, 0.75]} cab={[acorda * 0.35, 0, 0]} /></G></G></G></>;
const item1: Plano[] = [
  { de: T.A1 - 0.12, set: CAMPO, cam: cs({ p: [-1.3, 2.7, 8.6], o: [-1.6, 2.0, 0] }, { p: [0.4, 2.8, 11.4], o: [0, 2.15, 0] }),
    cena: (a) => <><NaRede a={a} /><G p={[lerp(7, 3.35, suave(a, T.A1 + 0.5, T.A1 + 1.5)), 0.1 * Math.abs(Math.sin(a * 9)) * some(a, T.A1 + 1.5), 0.7]} r={[0, -0.45, 0]}><Ovelha e="ok" passo={Math.sin(a * 9) * some(a, T.A1 + 1.5)} mE={[-1.15, 1.6, 0.95]} mD={[-0.3, 1.5, 1.2]} pisca={pisca(a, 1)}><G p={[-1.15, 1.83, 1.1]}><Prato /></G></Ovelha></G></>,
    hud: (a) => <Item n={1} txt="NÃO QUER TRABALHAR" s={pop(a, T.A1)} /> },
  { de: T.A2 - 0.1, set: SALA, cam: cs({ p: [0.9, 2.9, 8.8], o: [0, 2.0, 0] }, { p: [-0.4, 2.7, 7.4], o: [0, 1.95, 0] }),
    cena: (a) => { const e = a > T.A2 + 0.2; return <><G p={[0, 0, -0.6]} s={vivo(a, 2)}><Pessoa {...PAULO} e="firme" boca={0} cab={[0.24, 0.1 * Math.sin(a * 1.6), 0]} mE={[-0.75, 1.55, 1.05]} mD={[0.35 + (e ? 0.22 * Math.sin(a * 13) : 0), 1.62, 1.15 + (e ? 0.06 * Math.sin(a * 21) : 0)]} pisca={pisca(a, 2)} /></G>
      <G p={[0, 0, 0.7]}><Mesa w={3.8} /><Cx t={[1.9, 0.04, 1.0]} p={[0, 1.27, 0]} cor="#fff3d2" />{[-0.95, 0.95].map((x) => <Cil key={x} p={[x, 1.32, 0]} r1={0.1} r2={0.1} h={1.1} r={[PI / 2, 0, 0]} cor="#e9cf98" />)}{[0, 1, 2, 3].map((i) => <G key={i} p={[-0.7, 1.3, -0.33 + i * 0.2]}><Cx t={[Math.max(0.02, 1.35 * k01(a, T.A2 + 0.2 + i * 0.6, T.A2 + 0.9 + i * 0.6)), 0.02, 0.05]} p={[0.68 * k01(a, T.A2 + 0.2 + i * 0.6, T.A2 + 0.9 + i * 0.6), 0, 0]} cor="#6b4a2a" /></G>)}<Cil p={[1.45, 1.4, 0]} r1={0.16} r2={0.2} h={0.3} cor="#4b9aa6" /><Rolo a={[0.36 + (e ? 0.2 * Math.sin(a * 13) : 0), 1.35, 0.35]} b={[0.62 + (e ? 0.2 * Math.sin(a * 13) : 0), 2.15, 0.35]} r={0.05} cor={CREME} /></G><G p={[-3.4, 0, -2.6]}><Cx t={[1.6, 4.2, 0.6]} p={[0, 2.1, 0]} cor="#a4623a" />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <Cil key={i} p={[-0.45 + (i % 3) * 0.45, 1 + Math.floor(i / 3) * 1.15, 0.35]} r1={0.16} r2={0.16} h={0.5} r={[PI / 2, 0, 0]} cor={["#f6e5bd", "#e9cf98", "#fff3d2"][i % 3]} />)}</G></>; },
    hud: (a) => <Placa y={930} txt={["“se alguém *não quiser* trabalhar,"]} tam={94} s={pop(a, w("A2", "se"))} refe="2 Ts 3:10" /> },
  { de: w("A2", "também") - 0.08, set: CAMPO, tremor: [w("A2", "coma")], cam: cs({ p: [1.7, 2.7, 9.2], o: [1.2, 1.95, 0] }, { p: [2.1, 2.6, 8.4], o: [1.5, 1.95, 0] }),
    cena: (a) => { const k = Math.max(0, Math.min(1, golpe(a, w("A2", "não", 2)))); return <><NaRede a={a} acorda={k01(a, w("A2", "coma"), w("A2", "coma") + 0.1)} /><G p={[3.05 + k * 0.4, 0, 0.7]} r={[0, lerp(-0.45, -0.05, k), 0]}><Ovelha e={k > 0.5 ? "ri" : "firme"} mE={mix([-1.15, 1.6, 0.95], [-0.45, 1.15, 1.1], k)} mD={mix([-0.3, 1.5, 1.2], [0.45, 1.15, 1.1], k)}><G p={mix([-1.15, 1.83, 1.1], [0, 1.28, 1.25], k)}><Prato /></G></Ovelha></G></>; },
    hud: (a) => <Placa y={930} txt="também *não coma*.”" tam={122} s={pop(a, w("A2", "também"))} refe="2 Ts 3:10" /> },
  { de: w("A2", "Repara") - 0.1, set: SALA, tremor: [w("A2", "quiser", 2)], cam: cs({ p: [0, 2.5, 7.4], o: [0, 2.3, 0] }, { p: [0, 2.4, 6.4], o: [0, 2.35, 0] }),
    cena: (a) => <G p={[0, 0, 0]} s={vivo(a, 1)}><Pessoa {...PAULO} e="firme" cab={[0.03, 0, 0.05 * Math.sin(a * 3)]} mE={[-0.8, 1.0, 0.5]} mD={mix([0.8, 1.6, 0.8], [0.95, 2.5, 0.85], golpe(a, w("A2", "Repara")))}><Rolo a={[0.95, 2.5 * golpe(a, w("A2", "Repara")), 0.85]} b={[0.95, 2.82 * golpe(a, w("A2", "Repara")), 0.88]} r={0.06} cor="#e8b78f" /></Pessoa></G>,
    hud: (a) => <Txt x={960} y={905} tam={230} t="NÃO QUISER" s={a < w("A2", "não", 3) - 0.05 ? 0 : lerp(1.5, 1, k01(a, w("A2", "não", 3) - 0.05, w("A2", "não", 3) + 0.12))} rot={-2} /> },
  { de: w("A2", "Quem") - 0.1, set: VDE, cam: cs({ p: [-0.4, 2.6, 9.4], o: [0, 2.0, 0] }, { p: [0.4, 2.5, 8.2], o: [0, 1.95, 0] }),
    cena: (a) => { const k = suave(a, w("A2", "você"), w("A2", "ajuda") + 0.2); return <>
      <G p={[-1.6, 0, 0]} r={[0.05, 0.4, 0]} s={0.95}><Pessoa {...VELHO} e={k > 0.7 ? "ri" : "triste"} mE={[-0.95, 1.35, 0.7]} mD={mix([0.7, 1.1, 0.6], [0.95, 1.55, 0.95], k)} cab={[0.08, 0.1, 0.05 * Math.sin(a * 4)]}><Rolo a={[-0.95, 0.05, 0.75]} b={[-0.95, 1.6, 0.7]} r={0.08} cor="#8a5631" /><Anel2 /></Pessoa></G>
      <G p={[lerp(3, 1.35, k), 0, 0.2]} r={[0, -0.45, 0]}><Ovelha e="ok" mE={[-1.0, 1.5, 1.0]} mD={[-0.25, 1.45, 1.2]} pisca={pisca(a, 1)}><G p={[-1.0, 1.72, 1.12]}><Prato /></G></Ovelha></G>
      <G p={[-0.15, 3.5 + 0.08 * Math.sin(a * 4), -0.6]} s={pop(a, w("A2", "ajuda")) * 0.55}><Coracao /></G></>; },
    hud: (a) => <><Placa x={640} y={930} txt="*não consegue*" cd={TURQ} tam={96} s={pop(a, w("A2", "consegue") - 0.1)} /><Txt x={1420} y={930} tam={150} cor="#4fa06a" t="AJUDA" s={pop(a, w("A2", "ajuda"))} rot={-3} /></> },
  { de: w("A2", "Quem", 2) - 0.1, set: CAMPO, cam: cs({ p: [0.2, 2.8, 10.6], o: [0.1, 2.2, 0] }, { p: [0.5, 2.7, 9.6], o: [0.4, 2.15, 0] }),
    cena: (a) => <><NaRede a={a} acorda={0} />{Array.from({ length: 9 }, (_, i) => <G key={i} p={[0.95 + 0.05 * Math.sin(i * 3), 0.12 + i * 0.15, 1.5]} r={[0, 0, 0.05 * Math.sin(i * 2 + a * 3) * (i / 5)]} s={pop(a, w("A2", "Quem", 2) + i * 0.1) * 0.95}><Prato vazio /></G>)}
      <G p={[2.95, 0, 0.6]} r={[0, -0.5, 0]}><Ovelha e="triste" cab={[0.1, -0.1, 0.05 * Math.sin(a * 5)]} mE={[-1.05, 1.5, 0.95]} mD={[-0.3, 1.45, 1.15]}><G p={[-1.05, 1.72, 1.08]}><Prato /></G></Ovelha></G></>,
    hud: (a) => <><Placa x={620} y={940} txt="*não quer*" tam={96} s={pop(a, w("A2", "quer") - 0.05)} /><Txt x={960} y={130} tam={170} t="ACOSTUMA" s={pop(a, w("A2", "acostuma"))} rot={-2} /></> },
];
const Anel2: React.FC = () => <><Cil p={[0.32, 0.42, 0.78]} r1={0.2} r2={0.22} h={0.5} cor={CREME} /><Cx t={[0.3, 0.06, 0.05]} p={[0.32, 0.5, 0.99]} cor={VERM} /></>;

// ---------------------------------------------------------------- CTA: a história de José sai do celular
const TC = T.C1 - 0.12, vend = w("C1", "venderam"), volt = w("C1", "voltaram"), sabe = w("C1", "Sabe"), com = T.C2;
const CelJ: React.FC<{ a: number; x: number; rot?: number }> = ({ a, x, rot = -0.2 }) => <G p={[x, 2.62 + 0.03 * Math.sin(a * 2), 0]} r={[-0.04, rot, 0]}><Celular a={a} quadros={[[0, "jose_vinte"], [volt - 0.1, "jose_curvam"], [sabe - 0.1, "quiz_q"], [w("C2", "que") - 0.2, "mapa_jose"], [w("C2", "Gênesis") - 0.1, "pers_jose"], [w("C2", "explicado") + 0.15, "quiz_ok"], [w("C2", "de") + 0.0, "jose_topo"]]} toques={[[volt - 0.25, 0.5, 0.7], [sabe - 0.25, 0.6, 0.6], [w("C2", "Gênesis") - 0.25, 0.4, 0.33]]} /></G>;
const Curva: React.FC<{ a: number; t: number; x: number; z: number; v: Vis; i: number }> = ({ a, t, x, z, v, i }) => { const k = suave(a, t + 0.35 + i * 0.1, t + 0.7 + i * 0.1); return <G p={[x, 0, z]} r={[0, 0.9, 0]} s={0.8 * pop(a, t + i * 0.08, 13)}><G r={[0.55 * k, 0, 0]} s={[1, 1 - 0.28 * k, 1]}><Pessoa {...v} e="manha" mE={[-0.45, 1.3, 1.0]} mD={[0.45, 1.3, 1.0]} cab={[0.15 * k, 0, 0]} /></G><G p={[0.9, 0, 0.7]} s={0.55}><Saco /></G></G>; };
const IRM: Vis[] = [{ ...IRMAO, tunica: "#7a5a3a" }, { ...BRAVO, tunica: "#8c6a42" }, { ...IRMAO, tunica: "#5f7a55", cabelo: "#6b3a1e" }];
const cta: Plano[] = [
  { de: TC, set: ROXO, cam: cs({ p: [0.4, 3.0, 12.4], o: [0.35, 2.4, 0] }, { p: [0.1, 2.9, 11.8], o: [0.3, 2.42, 0] }),
    cena: (a) => { const s = suave(a, vend + 0.25, vend + 0.95), sai = a >= volt - 0.1; return <>
      <CelJ a={a} x={3.75} /><G p={[-4.05, 0, 0.1]} r={[0, 0.45, j(a, 1)]} s={0.95}><Ovelha e={a > sabe ? "susto" : a > volt ? "ok" : "medo"} olho={1} cab={[0, 0.25, 0.04 * Math.sin(a * 3)]} mE={[-0.75, 1.1, 0.8]} mD={mix([0.95, 1.1, 0.7], [0.75, 1.95, 1.0], a > sabe ? 1 : 0)} pisca={pisca(a, 1)} /></G>
      {!sai && <><G p={[lerp(3.2, 1.3, pop(a, TC + 0.05, 15)) + s * 0.7, 0.12 * Math.abs(Math.sin(a * 8)) * s, 0.9]} r={[0, lerp(0, 0.9, s), 0]} s={0.86 * pop(a, TC, 14)}><Pessoa {...JOSE} e="triste" cab={[0, s > 0.3 ? -0.9 : -0.2, 0]} mE={[-0.3, 1.0, 0.95]} mD={[0.3, 1.0, 0.95]} passo={Math.sin(a * 9) * s}><Anel3 /></Pessoa></G>
        {[0, 1, 2].map((i) => <G key={i} p={[-0.25 - i * 0.98, 0, 0.9 - (i % 2) * 0.8]} r={[0, 0.35, 0]} s={0.78 * pop(a, TC + 0.12 + i * 0.08, 13)}><Pessoa {...IRM[i]} e={a > vend + 0.2 ? "ri" : "firme"} mD={i === 0 ? [0.9, 1.6, 0.9] : [0.9, 1.05, 0.3]} /></G>)}
        {[0, 1, 2, 3, 4].map((i) => { const t = k01(a, vend + i * 0.07, vend + 0.42 + i * 0.07); return t <= 0 || t >= 1 ? null : <Moeda key={i} p={[lerp(1.6, -0.1, t), 1.0 + Math.sin(t * PI) * 1.2, 1.6]} r={[a * 9 + i, a * 5, 0]} s={0.75} />; })}</>}
      {sai && <><G p={[1.35, 0, 0.2]}><Cil p={[0, 0.14, 0]} r1={0.85} r2={0.95} h={0.28 * pop(a, volt - 0.1) + 0.01} cor="#f2bd3a" /></G><G p={[1.35, 0.28, 0.2]} r={[0, -0.5, 0]} s={0.86 * pop(a, volt - 0.1, 13)}><Pessoa {...JOSE_EG} e={a > sabe ? "firme" : "susto"} cab={[0.05, -0.15, 0]} mE={a > sabe ? [-0.2, 1.75, 0.95] : [-0.85, 1.05, 0.4]} mD={a > sabe ? [0.3, 1.2, 0.95] : undefined} olho={-1} /></G>{IRM.map((v, i) => <Curva key={i} a={a} t={volt} i={i} v={v} x={-0.35 - i * 1.0} z={0.9 - (i % 2) * 0.8} />)}</>}</>; },
    hud: (a) => <>{a < volt - 0.05 && <Placa x={690} y={150} txt="os irmãos *venderam* José" tam={98} s={pop(a, T.C1)} />}{a >= volt - 0.05 && a < sabe - 0.05 && <Placa x={690} y={150} txt="e voltaram *pedindo comida*" tam={98} s={pop(a, volt)} />}{a >= sabe - 0.05 && <Txt x={690} y={150} tam={176} cor={AMAR} t="O QUE ELE FEZ?" s={pop(a, sabe)} rot={-2} />}</> },
  { de: com - 0.06, set: ROXO, cam: cs({ p: [0.9, 2.9, 11.2], o: [0.9, 2.42, 0] }, { p: [1.0, 2.8, 10.5], o: [1.0, 2.45, 0] }),
    cena: (a) => <><CelJ a={a} x={3.7} /><G p={[1.05, 0, 0.5]} r={[0, 0.35, j(a, 1)]} s={vivo(a, 2)}><Ovelha e={a > w("C2", "de") ? "ri" : "ok"} olho={a > w("C2", "que") ? 1 : 0} cab={[0, a > w("C2", "que") ? 0.3 : -0.2, 0.05 * Math.sin(a * 4)]} mE={[-0.6, 1.15 + 0.08 * Math.sin(a * 18) * some(a, w("C2", "que")), 1.05]} mD={mix([0.4, 1.15 + 0, 1.1], [1.25, 1.75, 0.8], suave(a, w("C2", "que") - 0.1, w("C2", "que") + 0.2))} pisca={pisca(a, 1)} /></G></>,
    hud: (a) => <Comentario a={a} t={w("C2", "EU")} t0={com} x={470} y={360} oferta={w("C2", "Gênesis")} /> },
];
const Anel3: React.FC = () => <Rolo a={[-0.3, 1.0, 1.08]} b={[0.3, 1.0, 1.08]} r={0.07} cor="#8a5631" />;
/** caixa de comentário de massinha: a ovelha digita EU QUERO, envia, e a resposta chega */
const Comentario: React.FC<{ a: number; t: number; t0: number; x: number; y: number; oferta: number }> = ({ a, t, t0, x, y, oferta }) => {
  const n = Math.floor(k01(a, t - 0.12, t + 0.62) * 8.99), envio = t + 0.72, env = k01(a, envio, envio + 0.14), k = pop(a, t0 - 0.02, 13), txt = "EU QUERO".slice(0, n);
  return <g>
    <Placa x={x} y={y - 215} txt="comenta aqui embaixo" tam={62} cor={AMAR} s={k * some(a, envio)} rot={-2} />
    <g transform={`translate(${x} ${y - 40 - 90 * env}) scale(${k * (1 + 0.07 * Math.sin(env * PI))})`}><rect x={-400} y={-92} width={800} height={184} rx={88} fill={CREME} filter="url(#massa)" /><circle cx={-306} cy={0} r={62} fill="#f3c6b0" filter="url(#massa)" /><path d="M-340 24 Q-306 -4 -272 24 M-306 -10 m-19 0 a19 19 0 1 0 38 0 a19 19 0 1 0 -38 0" stroke={TINTA} strokeWidth={8} fill="none" strokeLinecap="round" /><text x={-214} y={46} fontFamily="Lon" fontSize={132} fill={n ? "#c8321c" : "#b9a58c"}>{n ? txt : ""}<tspan fill={TINTA}>{env < 0.5 && Math.floor(a * 5) % 2 === 0 ? "|" : ""}</tspan></text></g>
    {a >= envio + 0.05 && <><Placa x={x} y={y + 130} txt={["*Gênesis explicado*"]} cd={TURQ} tam={90} s={pop(a, Math.max(envio + 0.05, oferta))} rot={-1} /><Txt x={x} y={y + 320} tam={150} cor="#4fa06a" t="DE GRAÇA" s={pop(a, oferta + 1.1)} rot={-3} /></>}
  </g>;
};

// ---------------------------------------------------------------- 2. EXPLODE E VOCÊ CONSERTA
const Bravo: React.FC<{ a: number; k: number; x: number; ry?: number }> = ({ a, k, x, ry = 0.3 }) => <G p={[x + 0.04 * Math.sin(a * 50) * k, 0, 0]} r={[0, ry, 0.03 * Math.sin(a * 40) * k]} s={[1 + 0.05 * k, 1 + 0.03 * k, 1]}><Pessoa {...BRAVO} pele={k > 0.4 ? "#e0573f" : "#e59a78"} e={k > 0.4 ? "raiva" : "firme"} mE={mix([-0.9, 1.05, 0.4], [-1.05, 2.5, 0.5], k)} mD={mix([0.9, 1.05, 0.4], [1.15, 2.3, 0.7], k)}>{k > 0.4 && <G p={[0, 2.75, 0]}><Fumaca a={a} /></G>}</Pessoa></G>;
const tQ1 = w("B1", "explode"), tCon = w("B1", "você"), tQ2 = w("B2", "livrar", 2);
const item2: Plano[] = [
  { de: T.B1 - 0.12, set: TIJ, tremor: [tQ1 + 0.1], cam: cs({ p: [0.2, 2.9, 11], o: [0, 2.2, 0] }, { p: [0.6, 2.6, 9], o: [0.35, 1.95, 0] }),
    cena: (a) => { const k = Math.max(0, Math.min(1, golpe(a, tQ1))); return <><Bravo a={a} k={a < tCon + 0.35 ? k : 1 - k01(a, tCon + 0.35, tCon + 0.75)} x={-2.3} /><G p={[0.1, 0, 0.8]}><Vaso q={k01(a, tQ1 + 0.05, tQ1 + 0.6) - 1 * suave(a, tCon + 0.3, tCon + 1.0)} fita={a > tCon + 0.9} /></G>
      <G p={[2.2, 0, 0.6]} r={[0.05 * (a > tCon ? 1 : 0), -0.6, 0]} s={vivo(a, 3)}><Ovelha e={a < tQ1 ? "ok" : a < tCon ? "susto" : "triste"} cab={[a > tCon ? 0.2 : 0, -0.1, 0]} mE={a > tCon ? [-0.95, 0.95 + 0.15 * Math.sin(a * 14), 1.1] : [-1.0, 1.7, 0.7]} mD={a > tCon ? [-0.1, 0.9, 1.2] : [1.0, 1.7, 0.7]} /></G></>; },
    hud: (a) => <Item n={2} txt="EXPLODE E VOCÊ CONSERTA" s={pop(a, T.B1)} /> },
  { de: T.B2 - 0.1, set: TIJ, cam: cs({ p: [-0.6, 2.6, 8.6], o: [-0.4, 2.0, 0] }, { p: [0.3, 2.6, 9.4], o: [0, 1.95, 0] }), tremor: [tQ2 + 0.15],
    cena: (a) => { const k = Math.max(0, Math.min(1, golpe(a, tQ2))); return <><Bravo a={a} k={k} x={-2.2} /><G p={[0.1, 0, 0.8]}><Vaso q={k01(a, tQ2 + 0.05, tQ2 + 0.6)} fita /></G><G p={[2.15, 0, 0.6]} r={[0, -0.5, 0]} s={vivo(a, 3)}><Ovelha e={a < tQ2 ? "ri" : "susto"} mE={a < tQ2 ? [-0.7, 1.3, 1.0] : [-1.1, 2.0, 0.6]} mD={a < tQ2 ? [0.3, 1.2, 1.1] : [1.1, 2.0, 0.6]} cab={[0, -0.1, 0.05 * Math.sin(a * 5)]} /></G></>; },
    hud: (a) => <><Placa y={150} txt={a < w("B2", "vai") - 0.05 ? "“se livrar hoje…" : "vai ter que livrar *de novo*”"} tam={104} s={a < w("B2", "vai") - 0.05 ? pop(a, w("B2", "se")) : pop(a, w("B2", "vai"))} refe="Pv 19:19" /></> },
  { de: w("B2", "Você") - 0.1, set: TIJ, cam: cs({ p: [0.7, 2.7, 8.6], o: [0.2, 2.1, 0] }, { p: [-0.2, 2.6, 7.6], o: [0, 2.05, 0] }),
    cena: (a) => { const L0 = 0.4 + 2.9 * suave(a, w("B2", "Você"), w("B2", "conta") + 0.2); return <><Bravo a={a} k={0.0} x={-3.0} ry={0.5} /><G p={[0.8, 0, 0]} r={[0, -0.05, j(a, 1)]}><Ovelha e="medo" mE={[-1.3, 2.05, 0.75]} mD={[0.95, 1.25, 0.9]} cab={[0.08, -0.35, 0]} olho={-1}><G p={[0.95, 1.25, 1.1]}><Carteira nota={0} aba={0.2} /></G>
        <G p={[-1.5, 2.1, 0.88]}><Cx t={[0.95, L0, 0.05]} p={[0, -L0 / 2, 0]} cor="#fffdf4" />{Array.from({ length: Math.floor(L0 / 0.27) }, (_, i) => <group key={i}><Cx t={[0.4, 0.06, 0.03]} p={[-0.2, -0.22 - i * 0.27, 0.04]} cor="#6b4a2a" /><Cx t={[0.18, 0.06, 0.03]} p={[0.28, -0.22 - i * 0.27, 0.04]} cor={VERM} /></group>)}</G></Ovelha></G>
      {[0, 1, 2, 3].map((i) => { const t = (a * 0.9 + i / 4) % 1; return <Moeda key={i} p={[lerp(1.8, -1.9, t), 1.4 + Math.sin(t * PI) * 2.7, 0.9]} r={[a * 7 + i, a * 4, 0]} />; })}</>; },
    hud: (a) => <Placa y={930} txt="você paga a *conta da raiva* dele" tam={96} s={pop(a, w("B2", "pagando"))} rot={-1} /> },
];

// ---------------------------------------------------------------- 3. JOGA UM CONTRA O OUTRO
const A1: Vis = { ...IRMAO, tunica: "#4b9aa6" }, A2: Vis = { ...MAE, tunica: "#e08a4a" };
const avi1 = w("D2", "uma"), avi2 = w("D2", "duas"), afa = w("D2", "se");
const Cartao: React.FC<{ n: number; k: number; x: number; y?: number; rot?: number }> = ({ n, k, x, y = 330, rot = 0 }) => (k <= 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`}><rect x={-120} y={-160} width={240} height={320} rx={34} fill={n === 1 ? AMAR : VERM} filter="url(#massa)" /><text y={82} fontFamily="Lon" fontSize={230} fill={n === 1 ? TINTA : CREME} textAnchor="middle">{n}</text></g>);
const item3: Plano[] = [
  { de: T.D1 - 0.12, set: VDE, cam: cs({ p: [0, 2.7, 8.4], o: [0, 2.2, 0] }, { p: [0, 2.9, 10.6], o: [0, 2.15, 0] }), tremor: [w("D1", "contra")],
    cena: (a) => { const k = golpe(a, w("D1", "contra")), vai = Math.sin((a - T.D1) * 4.2); return <>
      <G p={[-2.6 + k * 0.25, 0, 0]} r={[0, 0.6, -k * 0.06]}><Pessoa {...A1} e={k > 0.5 ? "raiva" : "firme"} mD={mix([0.9, 1.05, 0.3], [0.6, 2.1, 1.05], k)} cab={[0, 0.1, 0]} /></G><G p={[2.6 - k * 0.25, 0, 0]} r={[0, -0.6, k * 0.06]}><Pessoa {...A2} e={k > 0.5 ? "raiva" : "firme"} mE={mix([-0.9, 1.05, 0.3], [-0.6, 2.1, 1.05], k)} cab={[0, -0.1, 0]} /></G>
      <G p={[lerp(0, vai * 0.55, 1 - k), 0, 0.9]} r={[0, vai * 0.7 * (1 - k), 0]} s={0.88}><Pessoa {...FOFOCA} e={k > 0.5 ? "ri" : "ok"} mE={k > 0.5 ? [-1.1, 1.8, 0.4] : [-0.35, 2.1, 0.95]} mD={k > 0.5 ? [1.1, 1.8, 0.4] : [0.45, 2.1, 0.95]} olho={vai > 0 ? 1 : -1} /></G></>; },
    hud: (a) => <Item n={3} txt="JOGA UM CONTRA O OUTRO" s={pop(a, T.D1)} /> },
  { de: T.D2 - 0.1, set: VDE, cam: cs({ p: [0.3, 2.7, 9.6], o: [0, 2.3, 0] }, { p: [-0.2, 2.6, 8.6], o: [0, 2.25, 0] }), tremor: [avi2],
    cena: (a) => { const k1 = golpe(a, avi1), k2 = golpe(a, avi2); return <><G p={[-1.7, 0, 0]} r={[0, 0.45, 0]} s={vivo(a, 1)}><Ovelha e="firme" cab={[0, 0.15, 0.04 * Math.sin(a * 4)]} mE={[-0.8, 1.0, 0.7]} mD={mix([0.9, 1.3, 0.7], [1.05, 2.3, 0.8], Math.max(k1 * some(a, avi2 - 0.2), k2))} /></G><G p={[1.8, 0, 0]} r={[0, -0.45, 0.05 * k2]}><Pessoa {...FOFOCA} e={a > avi2 ? "susto" : a > avi1 ? "ok" : "ri"} cab={[0, -0.1, 0.08 * Math.sin(a * 5)]} mE={[-0.6, 1.2, 0.9]} mD={[0.6, 1.2, 0.9]} /></G></>; },
    hud: (a) => <><Cartao n={1} k={0.86 * pop(a, avi1)} x={845} y={205} rot={-7} /><Cartao n={2} k={0.86 * pop(a, avi2)} x={1075} y={205} rot={6} /><Placa y={935} txt={a < avi2 - 0.05 ? "avisa *uma* vez" : "avisa *duas*"} tam={104} s={a < avi2 - 0.05 ? pop(a, avi1 - 0.1) : pop(a, avi2)} refe="Tt 3:10" /></> },
  { de: w("D2", "Depois") - 0.08, set: VDE, cam: cs({ p: [-0.6, 2.7, 9.2], o: [-0.4, 2.1, 0] }, { p: [-1.4, 2.7, 10.2], o: [-0.9, 2.1, 0] }),
    cena: (a) => { const t = Math.max(0, a - afa + 0.35), pas = Math.sin(a * 10) * (t > 0 ? 1 : 0); return <><G p={[-0.9 - t * 2.1, 0.09 * Math.abs(pas), 0.4]} r={[0, t > 0 ? -1.15 : 0.4, 0]}><Ovelha e={t > 0 ? "ok" : "firme"} passo={pas} mE={[-0.9, 1.1, 0.5 + pas * 0.35]} mD={[0.9, 1.1, 0.5 - pas * 0.35]} /></G><G p={[2.1, 0, 0]} r={[0, -0.45, 0]}><Pessoa {...FOFOCA} e="susto" mE={mix([-0.7, 1.2, 0.8], [-1.2, 1.9, 0.9], suave(a, afa, afa + 0.4))} mD={[0.8, 1.1, 0.6]} /></G></>; },
    hud: (a) => <Placa y={935} txt="depois, *se afasta*" tam={110} s={pop(a, w("D2", "Depois"))} refe="Tt 3:10" /> },
  { de: w("D2", "São") - 0.1, set: VDE, cam: cs({ p: [0, 2.3, 6.6], o: [0, 2.2, 0] }, { p: [0, 2.3, 6.0], o: [0, 2.25, 0] }), tremor: [w("D2", "não")],
    cena: (a) => <G s={vivo(a, 1)}><Ovelha e={a > w("D2", "não") ? "firme" : "ok"} cab={[0, a > w("D2", "não") ? 0.35 * Math.sin((a - w("D2", "não")) * 13) : 0, 0]} mE={[-0.8, 1.0, 0.7]} mD={[1.0, 2.35, 0.8]}><Rolo a={[0.95, 2.4, 0.85]} b={[0.85, 2.8, 0.88]} r={0.075} cor="#8a5631" /><Rolo a={[1.05, 2.4, 0.85]} b={[1.2, 2.78, 0.88]} r={0.075} cor="#8a5631" /></Ovelha></G>,
    hud: (a) => { const n = w("D2", "não"); return <><Txt x={430} y={760} tam={190} cor="#4fa06a" t="2" s={pop(a, w("D2", "duas", 2)) * 1.7} rot={-5} /><Placa x={430} y={985} txt="chances" tam={76} s={pop(a, w("D2", "chances"))} />{a >= n && <><Txt x={1500} y={760} tam={190} cor="#b9a58c" t="20" s={pop(a, n) * 1.7} rot={4} /><path d="M1270 900 L1740 620" stroke={VERM} strokeWidth={44} strokeLinecap="round" filter="url(#massa)" strokeDasharray={560} strokeDashoffset={560 * (1 - k01(a, w("D2", "vinte") + 0.1, w("D2", "vinte") + 0.35))} /></>}</>; } },
];

// ---------------------------------------------------------------- 4. AINDA NÃO CAIU EM SI (filho pródigo)
const luzSi = w("E2", "caiu");
const item4: Plano[] = [
  { de: T.E1 - 0.12, set: DIA, cam: cs({ p: [0.8, 3.4, 13], o: [0.2, 2.6, 0] }, { p: [0.5, 2.5, 8.6], o: [0.45, 1.95, 0] }),
    cena: (a) => { const k = suave(a, w("E1", "casa") - 0.1, w("E1", "casa") + 0.45), e = golpe(a, w("E1", "quem")); return <><Casa /><G p={[0, 0, lerp(-0.4, 0.9, k)]} r={[0, 0.3 * k, 0]} s={0.95 * Math.max(0.03, k)}><Pessoa {...FILHO} e="manha" mE={[-0.8, 1.05, 0.5]} mD={mix([0.8, 1.2, 0.6], [1.25, 1.65, 0.95], e)} cab={[0, 0.2, 0.08 * Math.sin(a * 5)]} /></G><G p={[2.75, 0, 1.0]} r={[0, -0.6, j(a, 1)]}><Ovelha e="triste" cab={[0.04, -0.1, 0]} mE={[-0.5, 1.15, 1.1]} mD={[0.35, 1.15, 1.15]} pisca={pisca(a, 2)}><G p={[-0.05, 1.12, 1.22]} r={[-0.1, 0, 0]}><Carteira nota={0.8} /></G></Ovelha></G></>; },
    hud: (a) => <Item n={4} txt="AINDA NÃO CAIU EM SI" s={pop(a, T.E1)} y={118} /> },
  { de: T.E2 - 0.1, set: LAR, cam: cs({ p: [0.3, 2.6, 8.4], o: [0, 2.3, 0] }, { p: [0, 2.6, 9.4], o: [0, 2.35, 0] }),
    cena: (a) => <><G r={[0, 0, 0.06 * Math.sin(a * 8)]} p={[0, 0.12 * Math.abs(Math.sin(a * 8)), 0]}><Pessoa {...FILHO} e="ri" mE={[-1.05, 2.5 + 0.15 * Math.sin(a * 16), 0.6]} mD={[1.05, 2.5 - 0.15 * Math.sin(a * 16), 0.6]} /></G>{Array.from({ length: 14 }, (_, i) => { const t = (a * 0.85 + i / 14) % 1, l = i % 2 ? 1 : -1; return <Moeda key={i} p={[l * (1 + t * (1.6 + (i % 5) * 0.55)), 2.6 + Math.sin(t * PI) * 1.4 - t * 2.4, -0.9 - (i % 3) * 0.4]} r={[a * 6 + i, a * 5 + i, 0]} s={1.2} />; })}{[-3.2, 3.2].map((x, i) => <G key={i} p={[x, 0, -1.4]} r={[0, -x * 0.12, 0]} s={0.95}><Pessoa {...(i ? A2 : A1)} e="ri" mE={[-0.9, 2.3 + 0.12 * Math.sin(a * 12 + i), 0.5]} mD={[0.9, 2.3 - 0.12 * Math.sin(a * 12 + i), 0.5]} /></G>)}</>,
    hud: (a) => <Placa y={940} txt="o filho pródigo *gastou tudo*" tam={98} s={pop(a, w("E2", "filho"))} refe="Lc 15" /> },
  { de: w("E2", "e") - 0.08, set: LAMA, cam: cs({ p: [0.8, 2.8, 9.6], o: [0, 1.6, 0] }, { p: [-0.2, 2.5, 8.2], o: [0, 1.6, 0] }), tremor: [w("E2", "porcos")],
    cena: (a) => <><Cerca /><Porco1 a={a} /><G p={[0, lerp(1.2, -0.45, Math.min(1, pop(a, w("E2", "e"), 14))), 0]} s={vivo(a, 1)}><Pessoa {...SUJO} e="triste" cab={[0.12, 0.1 * Math.sin(a * 2), 0]} mE={[-0.55, 1.1, 0.9]} mD={[0.55, 1.1, 0.9]} /></G><B p={[0, 0.02, 0.4]} r={1.9} s={[1.3, 0.1, 0.8]} cor="#7d5a3c" /></>,
    hud: (a) => <Placa y={940} txt="e foi parar com os *porcos*" tam={98} s={pop(a, w("E2", "parar"))} refe="Lc 15:15" /> },
  { de: w("E2", "Ninguém") - 0.1, set: LAMA, cam: cs({ p: [0, 2.7, 9.4], o: [0, 1.9, 0] }, { p: [0, 2.4, 7.8], o: [0, 1.75, 0] }),
    cena: (a) => <><Cerca /><G p={[-3.0 - 0.5 * (a - T.E2 - 3.5), 0, -0.9]} r={[0, -2.2, 0]}><Pessoa {...A1} e="ok" passo={Math.sin(a * 8)} /></G><G p={[3.0 + 0.5 * (a - T.E2 - 3.5), 0, -0.9]} r={[0, 2.2, 0]}><Pessoa {...A2} e="ok" passo={Math.sin(a * 8)} /></G>
      <G p={[0, -0.45, 0.4]} s={vivo(a, 1)}><Pessoa {...SUJO} e="manha" cab={[-0.06, 0.4 * Math.sin(a * 2.2), 0]} mE={[-0.75, 1.55, 1.05]} mD={[0.75, 1.55, 1.05]}><G p={[0, 1.55, 1.2]} s={0.95}><Prato vazio /></G></Pessoa></G><B p={[0, 0.02, 0.6]} r={1.7} s={[1.2, 0.1, 0.8]} cor="#7d5a3c" /></>,
    hud: (a) => <Placa y={940} txt="*ninguém* dava nada pra ele" tam={98} s={pop(a, w("E2", "Ninguém"))} refe="Lc 15:16" /> },
  { de: w("E2", "Foi", 2) - 0.1, set: LUZ, cam: cs({ p: [0, 2.2, 7.2], o: [0, 1.95, 0] }, { p: [0, 2.15, 5.4], o: [0, 2.1, 0] }), tremor: [luzSi],
    cena: (a) => { const k = suave(a, luzSi - 0.1, luzSi + 0.35); return <><G p={[0, lerp(-0.45, 0, k), 0]} s={vivo(a, 1)}><Pessoa {...SUJO} e={a > luzSi ? "susto" : "triste"} cab={[lerp(0.25, -0.12, k), 0, 0]} mE={mix([-0.3, 0.95, 0.95], [-0.5, 1.4, 0.95], k)} mD={mix([0.3, 0.95, 0.95], [0.85, 2.35, 0.7], k)} /></G>{k > 0 && Array.from({ length: 10 }, (_, i) => { const t = (i / 10) * PI * 2; return <Rolo key={i} a={[Math.cos(t) * 1.45, 2.6 + Math.sin(t) * 1.35, -0.8]} b={[Math.cos(t) * lerp(1.5, 2.3, k), 2.6 + Math.sin(t) * lerp(1.4, 2.15, k), -0.8]} r={0.1} cor={i % 2 ? "#ffd84f" : "#ff9f45"} />; })}</>; },
    hud: (a) => (a < luzSi - 0.1 ? <Placa y={940} txt="foi aí, *com fome*…" tam={98} s={pop(a, w("E2", "com", 2))} refe="Lc 15:17" /> : <Txt x={960} y={925} tam={210} t="CAIU EM SI" s={pop(a, luzSi)} rot={-2} />) },
  { de: T.E3 - 0.12, set: LUZ, cam: cs({ p: [0, 2.9, 11.6], o: [0, 2.1, 0] }, { p: [0.2, 2.6, 8.6], o: [0.1, 2.2, 0] }), tremor: [w("E3", "abraçar")],
    cena: (a) => { const t = suave(a, w("E3", "o") - 0.25, w("E3", "abraçar") + 0.12), ab = suave(a, w("E3", "abraçar") - 0.15, w("E3", "abraçar") + 0.12), run = t > 0 && t < 1 ? 1 : 0; return <>
      <G p={[lerp(5.2, 0.78, t), 0.22 * Math.abs(Math.sin(a * 12)) * run, 0]} r={[0, lerp(-1.1, -1.0, t), 0]} s={1.06}><G r={[0.16 * run, 0, 0]}><Pessoa {...PAI} e={ab > 0.5 ? "dorme" : "ri"} passo={Math.sin(a * 12) * run} mE={mix([-0.95, 2.0, 0.8], [-0.55, 1.45, 1.35], ab)} mD={mix([0.95, 2.0, 0.8], [0.6, 1.55, 1.4], ab)} cab={[0, 0, ab * 0.14]} /></G></G>
      <G p={[lerp(-2.4, -0.62, suave(a, T.E3, w("E3", "abraçar"))), 0, 0]} r={[0, 1.0, 0]}><Pessoa {...SUJO} e={ab > 0.5 ? "dorme" : "triste"} passo={Math.sin(a * 6) * (1 - ab)} mE={mix([-0.6, 1.0, 0.7], [-0.5, 1.5, 1.25], ab)} mD={mix([0.6, 1.0, 0.7], [0.5, 1.4, 1.25], ab)} cab={[0.12 * (1 - ab), 0, -ab * 0.12]} /></G>
      <G p={[0.1, 4.02 + 0.05 * Math.sin(a * 4), -0.4]} s={pop(a, w("E3", "abraçar") + 0.05) * 0.4}><Coracao /></G></>; },
    hud: (a) => <Placa y={945} txt={a < w("E3", "o") - 0.05 ? "e quando ele *voltou*…" : "o pai *correu* pra abraçar"} tam={98} s={a < w("E3", "o") - 0.05 ? pop(a, T.E3) : pop(a, w("E3", "o"))} refe="Lc 15:20" /> },
];
const Cerca: React.FC = () => <G p={[0, 0, -2.2]}>{Array.from({ length: 13 }, (_, i) => <Rolo key={i} a={[-7.2 + i * 1.2, 0, 0]} b={[-7.2 + i * 1.2, 1.5, 0]} r={0.12} cor="#8f5a32" />)}{[0.6, 1.15].map((y) => <Rolo key={y} a={[-7.6, y, 0.1]} b={[7.6, y, 0.1]} r={0.09} cor="#a4683c" />)}</G>;
const Porco1: React.FC<{ a: number }> = ({ a }) => <>{([[-2.3, 0.6, 0.7], [2.3, 0.5, -0.8], [3.7, -0.9, -0.5], [-3.8, -0.8, 0.4]] as V3[]).map(([x, z, r], i) => <G key={i} p={[x, 0.06 * Math.abs(Math.sin(a * 5 + i)), z]} r={[0, r, 0]}><Porco a={a + i} /></G>)}</>;

// ---------------------------------------------------------------- OBJEÇÃO + FECHO
const sim = w("F1", "É.", 1 + 1), cada = w("F1", "cada");
const Mochila: React.FC<{ cor: string; s?: number }> = ({ cor, s = 0.9 }) => <G p={[0, 0.95, -1.05]} s={s}><Saco cor={cor} /></G>;
const fecho: Plano[] = [
  { de: T.F1 - 0.12, set: DIA, cam: cs({ p: [0.6, 3.0, 11.2], o: [0.3, 2.55, 0] }, { p: [0.3, 3.0, 10.4], o: [0.2, 2.6, 0] }),
    cena: (a) => { const aj = suave(a, sim - 0.1, sim + 0.35); return <><G p={[-1.0, 0, 0.2]} r={[0, 0.35, 0.03 * Math.sin(a * 6)]}><Pessoa {...VELHO} e={aj > 0.6 ? "ri" : "triste"} mE={[-0.95, lerp(2.6, 3.0, aj), 0.3]} mD={[0.95, lerp(2.6, 3.0, aj), 0.3]} cab={[0.15 * (1 - aj), 0, 0]} /></G><G p={[lerp(3.4, 1.3, aj), 0, 0.2]} r={[0, -0.4, 0]}><Ovelha e={aj > 0.6 ? "ok" : "medo"} mE={mix([-0.9, 1.1, 0.6], [-1.15, 3.0, 0.3], aj)} mD={mix([0.9, 1.1, 0.6], [1.15, 3.0, 0.3], aj)} /></G>
      <G p={[lerp(-1.0, 0.1, aj), lerp(3.05, 3.5, aj) + j(a, 2, 0.03), 0]} r={[0, 0, 0.06 * Math.sin(a * 5) * (1 - aj)]}>{[[-0.5, 0], [0.5, 0], [0, 0.72]].map(([x, y], i) => <G key={i} p={[x, y, 0]} s={0.8}><Saco cor={["#c79a5e", "#b98549", "#d6ac72"][i]} /></G>)}</G></>; },
    hud: (a) => (a < sim - 0.05 ? <Placa y={940} txt="não é pra carregar o *peso do outro?*" tam={86} s={pop(a, T.F1 + 0.1)} /> : <><Placa x={890} y={940} txt="“levai as cargas uns dos outros”" tam={82} s={pop(a, sim)} refe="Gl 6:2" /></>) },
  { de: w("F1", "Só") - 0.08, set: DIA, cam: cs({ p: [-0.7, 2.9, 10.8], o: [-0.3, 2.35, 0] }, { p: [0.7, 2.7, 9.6], o: [0.4, 1.95, 0] }), tremor: [cada],
    cena: (a) => { const v = (a - w("F1", "Só")) * 0.35, p = Math.sin(a * 7); return <>{([[IRMAO, -2.6, "#c79a5e"], [null, 0, "#d6ac72"], [A2, 2.5, "#b98549"]] as [Vis | null, number, string][]).map(([q, x, c], i) => { const ps = Math.sin(a * 7 + i * 1.4), k = pop(a, w("F1", "Só") + 0.1 + i * 0.12, 13); return <G key={i} p={[x + v - 0.6, 0.07 * Math.abs(ps), i === 1 ? 0.5 : 0]} r={[0, 0.85, 0]} s={k}>{q ? <Pessoa {...q} e="ok" passo={ps} mE={[-0.55, 1.5, 0.7]} mD={[0.55, 1.5, 0.7]}><Mochila cor={c} /></Pessoa> : <Ovelha e="ok" passo={p} mE={[-0.75, 1.35, 0.85]} mD={[0.75, 1.35, 0.85]}><Mochila cor={c} /></Ovelha>}</G>; })}</>; },
    hud: (a) => (a < cada - 0.08 ? <g>{[2, 3, 4, 5].map((n, i) => { const t = w("F1", "três") + i * 0.2, at = a >= t && (i === 3 || a < t + 0.2); return <g key={n} transform={`translate(${760 + i * 230} 130) scale(${pop(a, w("F1", "Só") + i * 0.06) * (at ? 1.22 : 1)})`}><rect x={-92} y={-86} width={184} height={172} rx={44} fill={i === 3 ? VERM : i === 0 ? TURQ : CREME} filter="url(#massa)" /><text y={44} fontFamily="Lon" fontSize={124} fill={i === 3 || i === 0 ? CREME : TINTA} textAnchor="middle">{n}</text></g>; })}<Placa x={490} y={130} txt="Gl 6" tam={84} cor={AMAR} s={pop(a, w("F1", "Só"))} /></g> : <Placa y={940} txt="“cada um leva a *sua própria carga*”" tam={92} s={pop(a, cada)} refe="Gl 6:5" />) },
  { de: T.F2 - 0.12, set: LAR, cam: cs({ p: [0, 2.4, 8.2], o: [0, 2.35, 0] }, { p: [0, 2.4, 7.2], o: [0, 2.35, 0] }),
    cena: (a) => <G s={vivo(a, 1)}><Ovelha e={a > w("F2", "amar") ? "ri" : "ok"} mE={[-0.55, 1.35, 1.15]} mD={[0.55, 1.35, 1.15]} cab={[0, 0, 0.05 * Math.sin(a * 3)]} pisca={pisca(a, 2)}><G p={[0, 1.4, 1.35]} s={(0.56 + 0.05 * Math.max(0, Math.sin(a * 7))) * pop(a, T.F2 - 0.1)}><Coracao /></G></Ovelha></G>,
    hud: (a) => <><Placa y={130} txt="parar de *socorrer*" tam={106} s={pop(a, T.F2)} rot={-1} /><Txt x={960} y={945} tam={130} cor={AMAR} t="NÃO É PARAR DE AMAR" s={pop(a, w("F2", "não"))} rot={-1} /></> },
  { de: w("F2", "Quando") - 0.1, set: DIA, cam: cs({ p: [1.0, 2.6, 9.2], o: [0.4, 2.1, 0] }, { p: [0.2, 2.4, 7.0], o: [0.2, 2.05, 0] }),
    cena: (a) => { const t = w("F2", "abraça"), ab = suave(a, t - 0.15, t + 0.25); return <><G p={[lerp(-1.4, -0.62, ab), 0, 0.2]} r={[0, lerp(0.4, 0.95, ab), 0]}><Ovelha e={ab > 0.5 ? "ri" : "ok"} mE={mix([-0.9, 1.1, 0.6], [-0.4, 1.5, 1.5], ab)} mD={mix([0.9, 1.1, 0.6], [0.75, 1.5, 1.35], ab)} cab={[0, 0, ab * 0.12]} /></G><G p={[lerp(2.3, 1.08, ab), 0, 0]} r={[0, lerp(-0.5, -0.95, ab), 0]}><Pessoa {...IRMAO} e={ab > 0.5 ? "susto" : "manha"} mE={mix([-1.25, 1.7, 0.95], [-1.0, 1.9, 0.6], ab)} mD={mix([0.4, 1.3, 0.9], [0.9, 1.7, 0.6], ab)} cab={[0, 0, -ab * 0.12]} /></G></>; },
    hud: (a) => (a < w("F2", "abraça") - 0.05 ? <Placa x={1150} y={140} txt="“me empresta *de novo?*”" tam={92} s={pop(a, w("F2", "pedir") - 0.1)} rot={1.5} /> : <Txt x={960} y={930} tam={190} cor="#4fa06a" t="ABRAÇA" s={pop(a, w("F2", "abraça"))} rot={-2} />) },
  { de: w("F2", "e", 2) - 0.08, set: LAR, tremor: [w("F2", "carteira")], cam: cs({ p: [0, 2.0, 8.0], o: [0, 1.72, 0] }, { p: [0, 1.95, 7.2], o: [0, 1.66, 0] }),
    cena: (a) => { const t = w("F2", "carteira"), k = suave(a, t - 0.12, t + 0.02); return <><G p={[0, -0.55, -0.9]}><Ovelha e={k > 0.5 ? "ri" : "firme"} cab={[0.12, 0, 0]} mE={[-0.92, 1.25, 1.6]} mD={[0.92, 1.25, 1.6]} /></G><G p={[0, 0.72, 0.85]} r={[-0.1, 0, j(a, 1)]} s={[1 + 0.06 * Math.exp(-8 * Math.max(0, a - t)) * k, 1, 1]}><Carteira s={1.9} nota={1 - suave(a, t - 0.4, t - 0.12)} aba={k} /></G></>; },
    hud: (a) => <Txt x={960} y={125} tam={176} t="FECHA A CARTEIRA" s={pop(a, w("F2", "fecha"))} rot={-1.5} /> },
  { de: T.C3 - 0.12, set: ROXO, cam: cs({ p: [0, 2.9, 10.4], o: [0, 2.2, 0] }, { p: [0.2, 2.7, 9.2], o: [0.1, 2.2, 0] }),
    cena: (a) => <><Cil p={[1.7, 0.14, 0]} r1={1.2} r2={1.35} h={0.28} cor="#f2bd3a" /><G p={[1.7, 0.28, 0]} r={[0, -0.45, 0]} s={vivo(a, 2)}><Pessoa {...JOSE_EG} e="firme" cab={[0.05, -0.1, 0.03 * Math.sin(a * 3)]} olho={-1} mE={[-0.2, 1.75, 0.98]} mD={[0.3, 1.2, 0.95]} /></G>{IRM.map((v, i) => <Curva key={i} a={a} t={T.C3 - 0.9} i={i} v={v} x={-0.6 - i * 1.15} z={0.9 - (i % 2) * 0.9} />)}</>,
    hud: (a) => <Txt x={700} y={150} tam={160} cor={AMAR} t="E O QUE JOSÉ FEZ?" s={pop(a, w("C3", "José") - 0.1)} rot={-2} /> },
  { de: w("C3", "Comenta") - 0.08, set: ROXO, cam: cs({ p: [0.9, 2.9, 11.2], o: [0.9, 2.42, 0] }, { p: [1.0, 2.8, 10.5], o: [1.0, 2.45, 0] }),
    cena: (a) => { const g = w("C3", "Gênesis"); return <><G p={[3.7, 2.62 + 0.03 * Math.sin(a * 2), 0]} r={[-0.04, -0.2, 0]}><Celular a={a} quadros={[[0, "jose_topo"], [g - 0.45, "mapa_jose"], [g + 0.35, "pers_jose"], [g + 1.1, "quiz_ok"]]} /></G><G p={[1.05, 0, 0.5]} r={[0, 0.35, j(a, 1)]} s={vivo(a, 2)}><Ovelha e={a > w("C3", "de") ? "ri" : "ok"} cab={[0, a > w("C3", "que", 2) ? 0.3 : -0.2, 0.05 * Math.sin(a * 4)]} mE={[-0.6, 1.15 + 0.08 * Math.sin(a * 18) * some(a, g - 0.5), 1.05]} mD={mix([0.4, 1.15, 1.1], [1.25, 1.75, 0.8], suave(a, g - 0.6, g - 0.3))} pisca={pisca(a, 1)} /></G></>; },
    hud: (a) => <Comentario a={a} t={w("C3", "EU")} t0={w("C3", "Comenta")} x={470} y={360} oferta={w("C3", "Gênesis")} /> },
];
void wf;
export const PLANOS: Plano[] = [...gancho, ...item1, ...cta, ...item2, ...item3, ...item4, ...fecho];
