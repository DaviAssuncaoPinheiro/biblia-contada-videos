// Ep. 44 — PARTE 1: gancho (H1–H4) e PARTE 2: item 1 "a linha de cima" (I1a–I1e). Quadro 0: a ovelha gigante com "MÃE" tatuado e o dedão apontando.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, c01, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Barbearia44, BARBEIRO44, Bia, Braco44, Brilho, CadeiraB44, Campo27, Capa44, CelMao44, ChaoNuvem, Dedo38, Dragao44, Espuma44, FlorTatu, FundoRaios, G, Grupo44, HOMENS38, Interroga37, Lupa26, MaoGrande44, Nair, OvTatu, Pag, Pagina44, Pelos44, Placa, PortaCeu, Post44, POVO35, Quadrinho, Rafa, Sinal44, CAIM44, TatuNome, Tesoura, Tio, Y44, Ante44, Baal44 } from "./kit44";

const s_ = Math.sin, abs = Math.abs;
const M = {
  umso: w("H1", "Um", 2), vinte: w("H1", "vinte"), conf: w("H2", "conferindo"), esq: w("H2", "Esquece."), quatro: w("H3", "quatro"), prim: w("H3", "E"), justo: w("H3", "justo"),
  quarta: w("H4", "E"), nome: w("H4", "É", 2), voce: w("H4", "você"),
  fala: w("I1b", "O"), nao: w("I1b", "não"), ta: w("I1b", "Tá"), agora: w("I1c", "Agora"), v27: w("I1c", "Vinte"), nao2: w("I1c", "não"), barba: w("I1c", "barba."), manda: w("I1d", "manda"), grupo: w("I1d", "grupo"), sent: w("I1d", "sentado"), mesma: w("I1e", "Mesma"), grita: w("I1e", "grita."), outra: w("I1e", "A"), pula: w("I1e", "pula."),
};
const ESQ = D(M.esq + 0.05);
const C = { p2: D(M.umso - 0.12), p3: D(T.H2 - 0.1), p4: D(M.conf - 0.12), p5: D(M.esq - 0.1), p6: D(T.H3 - 0.06), p7: D(M.prim - 0.1), p8: D(M.quarta - 0.1), p9: D(M.nome - 0.12), i2: D(M.fala - 0.1), i3: D(M.ta - 0.1), i4: D(M.agora - 0.1), i5: D(M.nao2 - 0.1), i6: D(T.I1d - 0.08), i7: D(M.sent - 0.1), i8: D(M.mesma - 0.1), i9: D(M.outra - 0.1) };

// ---------------------------------------------------------------- P1 — QUADRO 0
export const cena1 = (a: number, titulo = true) => { const v = a + 0.5, ab = 0.86 + 0.14 * salta(a, 0, 0.35, 2), dx = 34 * s_(v * 5); return <V>
  <FundoRaios a={a} cx={1330} cy={560} cor="#bfe3ee" cor2="#d8f0f2" />
  <Brilho x={1330} y={560} rx={620} ry={560} o={0.7} c="#fffbe0" />
  <g filter="url(#t2)"><OvTatu id="q0" a={v} k={1} x={1350} y={1190} s={3.55} rot={1.2 * s_(v * 2.2)} abre={ab} expr={a < 1.9 ? "surpresa" : "medo"} olho={[-16, 14]} maoE={[-74, -96]} maoD={[74, -96]} reacao />
    <g transform={`translate(${1090 + dx} 900) scale(-1 1) rotate(${-2 + 1.5 * s_(v * 5)})`}><Dedo38 s={1.25} manga="#7f9fc4" /></g></g>
  {titulo && <Placa x={530} y={350} w={860} rot={-3 + 0.5 * s_(v * 2)} s={1 + 0.02 * abs(s_(v * 3))} linhas={[["TATUAGEM", 208], ["É *PECADO?*", 208]]} />}
</V>; };
const cena2 = (a: number) => <V><Pag y={2070 - 30 * suave(a, C.p2, C.p3)} s={0.98} x={985} r={-2} m={{ 28: 1.05 * suave(a, M.umso + 0.55, M.umso + 1.7) }} />
  <Placa x={1440} y={250} w={760} rot={4} s={salta(a, M.umso, 0.24)} linhas={[["*1* VERSÍCULO", 128]]} fundo="#fffdf6" /></V>;
/** fila na porta do céu */
const FILA = [["r", 300], ["b", 560], ["t", 820]] as const;
const cena3 = (a: number) => <V><Campo27 id="c3" /><rect x={-300} y={560} width={2600} height={900} fill="#dcedf2" /><G x={1420} y={960} s={0.92}><PortaCeu a={a} abre={0.12} /></G><ChaoNuvem y={930} a={a} />
  <g filter="url(#t2)">{FILA.map(([q, x], i) => { const y = 1030 - 10 * abs(s_(a * 3 + i)), p = { id: `f3${q}`, a, k: i + 1, x, y, s: 1.75, expr: "espanto" as const, vira: 0.6, olho: [16, -6] as [number, number], maoD: [112, -196] as [number, number] }; return i === 0 ? <Rafa key={q} {...p} frente={<Ante44 c={[62, -190]} m={[112, -196]} />} /> : i === 1 ? <Bia key={q} {...p} /> : <Tio key={q} {...p} />; })}
    <G x={1130 + 60 * s_(a * 1.6)} y={600 + 20 * s_(a * 2.3)} s={1.25}><Lupa26 rot={-10} /></G></g></V>;
const cena4 = (a: number) => { const u = (a - C.p4) / (C.p5 - C.p4), y = -1500 * suave(u, 0.02, 0.98); const br: [string, string, React.ReactNode, string][] = [["#6fab8a", "#55906f", <TatuNome key="1" nome="VÓ" />, PELE.media], ["#e58a45", "#c9702f", <G key="2" x={0} y={-6} s={1.2} r={-90}><FlorTatu /></G>, PELE.morena], ["#7f9fc4", "#6484ab", null, PELE.clara], ["#b79ad0", "#9478b0", <G key="4" x={0} y={16} s={0.72}><Dragao44 a={a} /></G>, PELE.escura], ["#fffaf0", "#d9ccb0", null, PELE.media]]; const lx = 890 + 90 * s_(a * 3), i = Math.min(4, Math.floor(u * 5)); return <V><rect x={-300} y={-300} width={2600} height={1700} fill="#cfe8ef" />
  <g filter="url(#t2)"><g transform={`translate(0 ${y})`}>{br.map(([c, c2, t, p], j) => <G key={j} x={880} y={330 + j * 460}><Braco44 manga={c} manga2={c2} pele={p}>{t}</Braco44></G>)}</g>
    <G x={lx} y={520} s={1.7}><Lupa26 rot={4 * s_(a * 5)} /></G></g><G x={1640} y={210} s={1}><text fontFamily={FONTE.titulo} fontSize={150} fill={COR.tinta} textAnchor="middle">{i + 1}</text></G></V>; };
const cena5 = (a: number) => <V><FundoRaios a={a * 1.6} cx={960} cy={620} /><g filter="url(#t2)"><Ov id="c5" a={a} k={2} x={960} y={1230} s={3} ss={amassa(a, [ESQ], 0.12)} expr="firme" maoE={[-118, -150]} maoD={[118, -150]} boca={boca(a, "H2")} /></g><Impacto a={a} de={ESQ} x={960} y={260} r={430} n={14} /><Placa x={960} y={235} w={1160} rot={-3} s={salta(a, ESQ - 0.04, 0.2, 2)} linhas={[["*ESQUECE!*", 280]]} /></V>;
/** as quatro marcas em cartões */
const cena6 = (a: number) => { const t = [0, 0.38, 0.76, 1.1].map((d) => T.H3 - 0.02 + d); const mini = [<G key={0} x={0} y={-430} s={0.24}><g transform="translate(0 0)"><Pagina44 m={{ 28: 1 }} /></g></G>, <G key={1} x={0} y={210} s={0.62}><Baal44 /></G>, <Ps key={2} id="m6c" a={a} x={0} y={470} s={1.55} {...CAIM44} expr="triste" frente={<Sinal44 a={a} />} />, <G key={3} x={0} y={30} s={0.36}><MaoGrande44 a={a} abre={0} /></G>]; return <V><FundoRaios a={a} cx={960} cy={540} />
  {[0, 1, 2, 3].map((i) => { const k = salta(a, t[i], 0.3); return <g key={i}><Quadrinho id={`q6${i}`} x={65 + i * 460} y={130} w={410} h={620} k={k} rot={[-3, 2, -2, 3][i]} fundo={["#fbf1d6", "#e8d3a4", "#cfe8ef", "#ffe9a8"][i]}><g transform="translate(205 310)">{mini[i]}</g></Quadrinho><G x={270 + i * 460} y={820} s={k}><circle r={62} fill="#c8392b" stroke={COR.tinta} strokeWidth={7} /><text y={36} fontFamily={FONTE.titulo} fontSize={104} fill="#fffaf0" textAnchor="middle">{i + 1}</text></G></g>; })}</V>; };
const cena7 = (a: number) => { const k = suave(a, M.justo - 0.35, M.justo), vai = a >= M.justo; return <V><Campo27 id="c7" /><g filter="url(#t2)">
  <Rafa id="r7" a={a} k={3} x={330} y={1120} s={2} expr={vai ? "calmo" : "triste"} vira={0.5} olho={[14, 0]} maoD={[100, -150]} frente={<Ante44 c={[62, -196]} m={[100, -150]} />} />
  <Tio id="t7" a={a} k={2} x={1210} y={1290} s={3.1} ss={amassa(a, [M.justo], 0.1)} esp expr={vai ? "espanto" : "firme"} vira={vai ? -0.2 : 0.7} olho={vai ? [0, -14] : [18, 0]} maoD={vai ? [66, -128] : [132, -210]} dedoD={!vai} />
  <g transform={`translate(${lerp(2100, 1210, k)} ${lerp(-200, 420, k)}) scale(${2.35 + 0.05 * s_(a * 6)})`} opacity={a > M.justo - 0.4 ? 1 : 0}><circle r={118} fill="none" stroke="#c8392b" strokeWidth={13} /><circle r={78} fill="none" stroke="#c8392b" strokeWidth={6} strokeDasharray="22 14" transform={`rotate(${a * 50})`} />{[0, 90, 180, 270].map((g) => <path key={g} d="M0 -142 L0 -96" stroke="#c8392b" strokeWidth={13} strokeLinecap="round" transform={`rotate(${g})`} />)}</g></g><Impacto a={a} de={M.justo} x={1210} y={420} r={300} n={12} /></V>; };
const cena8 = (a: number) => { const k = suave(a, C.p8, C.p8 + 1.1); return <V><FundoRaios a={a} cx={960} cy={480} cor="#cfeaf2" cor2="#e2f4f4" /><g filter="url(#t2)"><G x={960} y={lerp(1300, 600, k)} s={0.9}><MaoGrande44 a={a} abre={0} /></G></g><ChaoNuvem y={1010} a={a} /></V>; };
const cena9 = (a: number) => <V><FundoRaios a={a} cx={600} cy={480} cor="#cfeaf2" cor2="#e2f4f4" /><g filter="url(#t2)"><G x={620} y={620} s={0.98}><MaoGrande44 a={a} abre={0.1 * abs(s_(a * 4))} /></G><Ov id="o9" a={a} k={4} x={1530} y={1090} s={2.1} expr={a > M.voce ? "surpresa" : "feliz"} olho={[-18, -10]} vira={-0.6} maoE={[-96, -150]} /></g>
  <G x={1470} y={260} s={salta(a, M.nome, 0.3)} r={2}><Placa x={0} y={0} w={720} rot={0} linhas={[["É UM *NOME*", 140]]} /></G>{[0, 1, 2, 3].map((i) => <G key={i} x={1230 + i * 160} y={440} s={salta(a, M.voce - 0.1 + i * 0.1, 0.24)}><path d="M-58 0 L58 0" stroke={COR.tinta} strokeWidth={16} strokeLinecap="round" /><text y={-22} fontFamily={FONTE.titulo} fontSize={110} fill="#c8392b" textAnchor="middle">?</text></G>)}</V>;

// ---------------------------------------------------------------- ITEM 1
const cenaI1 = (a: number) => { const k = suave(a, INI.i1 + 0.5, INI.i1 + 1.5); return <V><Pag y={lerp(2000, 1790, k)} s={0.86} x={1000} m={{ 28: 1 }}><G x={30} y={Y44.v27 + 40} s={salta(a, INI.i1 + 0.55, 0.3)}><Post44 r={-2} w={1240} /></G></Pag>
  <g filter="url(#t2)"><path d="M1700 850 C1850 760 1850 460 1690 390" fill="none" stroke={COR.tinta} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${suave(a, INI.i1 + 0.9, INI.i1 + 1.5)} 2`} /><path d="M1700 850 C1850 760 1850 460 1690 390" fill="none" stroke="#c8392b" strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${suave(a, INI.i1 + 0.9, INI.i1 + 1.5)} 2`} />{a > INI.i1 + 1.45 && <path d="M1768 356 L1676 384 L1722 462" fill="none" stroke="#c8392b" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />}</g></V>; };
const cenaI2 = (a: number) => <V><Pag y={2000} s={1.02} x={890} cy={560} m={{ 28: suave(a, M.nao - 0.05, T.I1b + 3.9) }} /><g filter="url(#t2)"><Rafa id="ri2" a={a} k={2} x={1640} y={1180} s={2.5} expr={a > M.nao + 0.6 ? "triste" : "calmo"} vira={-0.5} olho={[-16, -4]} maoE={[-6, -146]} maoD={[62, -140]} frente={<Ante44 c={[-58, -192]} m={[-6, -146]} />} /></g></V>;
const cenaI3 = (a: number) => { const t = M.ta + 0.18; return <V><FundoRaios a={a} cx={960} cy={560} /><g filter="url(#t2)"><Ov id="oi3" a={a} k={2} x={960} y={1210} s={2.9} ss={amassa(a, [t], 0.1)} expr="firme" incl={4 * s_(a * 9)} maoE={[-40, -96]} maoD={[118, -160]} /></g><Impacto a={a} de={t} x={1330} y={330} r={330} n={12} /><G x={1380} y={330} r={-8} s={a < t - 0.1 ? 0 : lerp(1.9, 1, k01(a, t - 0.1, t))}><rect x={-400} y={-130} width={800} height={260} rx={24} fill="#fffaf0" stroke="#c8392b" strokeWidth={18} /><rect x={-372} y={-102} width={744} height={204} rx={14} fill="none" stroke="#c8392b" strokeWidth={6} /><text y={52} fontFamily={FONTE.titulo} fontSize={150} fill="#c8392b" textAnchor="middle">TÁ ESCRITO</text></G></V>; };
const cenaI4 = (a: number) => { const k = suave(a, M.agora + 0.15, M.v27 - 0.1), r = k01(a, M.v27, M.v27 + 0.55); return <V><Pag y={lerp(2060, 1630, k)} s={lerp(0.92, 1.04, k)} x={985} cy={560} m={{ 28: 1, 27: 0 }}><G x={30 + 900 * r * r} y={Y44.v27 + 40 - 260 * r} s={1 - 0.2 * r} r={50 * r} o={1 - k01(r, 0.7, 1)}><Post44 r={-2} w={1240} /></G></Pag></V>; };
const cenaI5 = (a: number) => { const t2 = M.barba, u = a - C.i5; return <V><Pag y={1640} s={0.92} x={850} cy={440} m={{ 28: 1, 27: 1.05 * suave(a, M.nao2 - 0.05, M.barba + 0.2) }} cor={{ 27: "#ffb38a" }} /><g filter="url(#t2)"><Tio id="ti5" a={a} k={3} x={1560} y={1370} s={3} expr={a > t2 ? "espanto" : "calmo"} vira={-0.35} olho={a > t2 ? [0, 18] : [-16, -6]} maoE={a > t2 ? [-34, -238] : [-66, -128]} maoD={a > t2 ? [34, -238] : [66, -128]} /><G x={1290 - 30 * s_(u * 4)} y={760 + 24 * s_(u * 5)} s={salta(a, t2 - 0.7, 0.3)}><Tesoura ab={0.5 + 0.5 * s_(a * 16)} s={1.1} rot={70} /></G></g></V>; };
const digitou = D(M.manda + 0.15);
const cenaI6 = (a: number) => <V><FundoRaios a={a} cx={1330} cy={540} cor="#d6ece6" cor2="#c3e0d8" /><g filter="url(#t2)"><Tio id="ti6" a={a} k={2} x={470} y={1420} s={3.1} expr="firme" vira={0.5} olho={[14, 14]} rot={1.2 * s_(a * 9)} maoE={[-34, -170]} maoD={[34, -170]} frente={<CelMao44 y={-176 + 2 * abs(s_(a * 14))} s={1.3} />} /></g>
  <G x={1330} y={545 - 8 * s_(a * 2)} r={2} s={0.98 * salta(a, C.i6, 0.35, 1.2)}><Grupo44 a={a} id="g6" msgs={[{ t: digitou, de: "TIO", txt: ["LEVÍTICO 19:28"] }, { t: digitou + 0.75, de: "TIO", txt: ["TATUAGEM É", "*PECADO!!!!*"] }, { t: digitou + 1.75, meu: true, txt: ["bom dia, tio"] }, { t: digitou + 2.3, meu: true, txt: ["tá onde?"] }]} /></G></V>;
const cenaI7 = (a: number) => { const t = C.i7; return <V><Barbearia44 a={a} /><g filter="url(#t2)"><G x={960} y={1040} s={2.3}><CadeiraB44 /></G><Tio id="ti7" a={a} k={2} x={960} y={1010} s={2.3} expr="firme" olho={[0, 16]} rot={0.6 * s_(a * 9)} frente={<><Capa44 /><Espuma44 /><CelMao44 y={-150 + 2 * abs(s_(a * 14))} s={1.15} /></>} />
  <Ps id="bi7" a={a} k={4} x={1440} y={1050} s={2.25} {...BARBEIRO44} expr="sorri" vira={-0.6} olho={[-18, 4]} maoE={[-118, -250 + 6 * s_(a * 12)]} objE={<Tesoura ab={0.5 + 0.5 * s_(a * 18)} s={0.5} rot={-80} />} /><Ov id="oi7" a={a} k={3} x={360} y={1080} s={1.75} expr={a > t + 0.9 ? "ri" : "surpresa"} vira={0.6} olho={[18, -4]} maoE={[-30, -130]} maoD={[30, -130]} rot={a > t + 0.9 ? 2.5 * s_(a * 22) : 0} /></g><Pelos44 a={a} x={1010} y={620} /></V>; };
const cenaI8 = (a: number) => { const k = salta(a, M.grita - 0.12, 0.24, 2), g = 1 + 0.03 * s_(a * 40) * k01(a, M.grita, M.grita + 0.1); return <V><Pag y={1800} s={0.84} x={760} r={-1} m={{ 28: 1.05 * suave(a, M.grita - 0.3, M.grita + 0.2) }} /><g filter="url(#t2)"><Tio id="ti8" a={a} k={2} x={1640} y={1240} s={2.7} rot={-3 * k} expr={a > M.grita - 0.1 ? "clama" : "firme"} esp vira={0.7} olho={[18, 0]} maoD={a > M.grita - 0.1 ? [126, -196] : [66, -128]} dedoD={a > M.grita - 0.1} /></g><G x={1290} y={150} s={k * g}><Balao x={0} y={0} w={620} h={210} txt={["*É PECADO!!!*"]} tam={122} ponta={[270, 330]} rot={-3} /></G></V>; };
const PULO = [D(M.pula - 0.55), D(M.pula + 0.18)];
const cenaI9 = (a: number) => { const u = k01(a, PULO[0], PULO[1]), x = lerp(520, 1540, u) + (u >= 1 ? 0 : 0), h = 560 * 4 * u * (1 - u) * 0.72, corre = a < PULO[0] ? 12 * abs(s_(a * 14)) : 0, x0 = lerp(150, 520, k01(a, C.i9, PULO[0])); return <V><Campo27 id="c9i" />
  <g filter="url(#t2)"><G x={960} y={985}>{[-250, 250].map((q) => <path key={q} d={`M${q - 16} 0 L${q - 16} -210 L${q + 16} -210 L${q + 16} 0 Z`} fill="#a8683a" stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />)}</G></g><Placa x={960} y={690} w={760} rot={-1.5} linhas={[["*27* NÃO APAREM", 112], ["A BARBA", 112]]} />
  <g filter="url(#t2)"><Tio id="ti9" a={a} k={2} x={a < PULO[0] ? x0 : x} y={990 - h - corre} s={1.7} ss={amassa(a, [PULO[1]], 0.2)} rot={u > 0 && u < 1 ? lerp(-14, 12, u) : 5 * s_(a * 14) * (u < 1 ? 1 : 0)} expr={u >= 1 ? "sorri" : "firme"} vira={0.6} olho={[18, 0]} maoE={u > 0 && u < 1 ? [-112, -290] : [-80, -150]} maoD={u > 0 && u < 1 ? [112, -290] : [84, -160]} /></g></V>; };

export const PLANOS_1: Plano[] = [
  { de: 0, cam: push(1.05, 1.0, 900, 560), tremor: (a) => tremor(a, [0.05], 12), cena: cena1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 560), cena: cena2 },
  { de: C.p3, cam: push(1.0, 1.06, 1000, 560), cena: cena3 },
  { de: C.p4, cena: cena4 },
  { de: C.p5, cam: push(1.05, 1.0, 960, 560), tremor: (a) => tremor(a, [ESQ], 20), cena: cena5 },
  { de: C.p6, cam: push(1.0, 1.04), cena: cena6 },
  { de: C.p7, cam: push(1.0, 1.06, 1100, 500), tremor: (a) => tremor(a, [M.justo], 14), cena: cena7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 560), cena: cena8 },
  { de: C.p9, cam: push(1.0, 1.05, 900, 520), cena: cena9 },
  { de: INI.i1, virada: true, cena: cenaI1 },
  { de: C.i2, cam: push(1.0, 1.04, 900, 620), cena: cenaI2 },
  { de: C.i3, cam: push(1.04, 1.0, 1000, 560), tremor: (a) => tremor(a, [M.ta + 0.18], 16), cena: cenaI3 },
  { de: C.i4, cena: cenaI4 },
  { de: C.i5, cam: push(1.0, 1.05, 1200, 560), cena: cenaI5 },
  { de: C.i6, cam: push(1.0, 1.05, 1200, 540), cena: cenaI6 },
  { de: C.i7, cam: (a, de) => { const k = suave(a, de + 0.35, de + 1.2); return [lerp(2.5, 1.02, k), lerp(960, 960, k), lerp(430, 540, k)]; }, cena: cenaI7 },
  { de: C.i8, cam: push(1.0, 1.05, 1100, 560), tremor: (a) => tremor(a, [M.grita], 12), cena: cenaI8 },
  { de: C.i9, cam: push(1.0, 1.03, 960, 620), cena: cenaI9 },
];
export const APOIO_1: Ap[] = [
  { t: w("H1", "Tem"), txt: "TEM UM VERSÍCULO QUE *FALA DISSO*", ate: C.p2 - 0.05 },
  { t: w("H1", "Levítico"), txt: "*LEVÍTICO 19:28*", ate: C.p3 - 0.05 },
  { t: T.H2, txt: "DEUS NA *PORTA DO CÉU*", ate: C.p4 - 0.05 },
  { t: M.conf, txt: "CONFERINDO *BRAÇO POR BRAÇO*", ate: C.p5 - 0.05 },
  { t: w("H3", "Bíblia"), txt: "A BÍBLIA FALA DE *4 MARCAS*", ate: C.p7 - 0.05 },
  { t: M.prim, txt: "A 1ª PEGA QUEM MAIS *CRITICA*", ate: C.p8 - 0.05 },
  { t: M.quarta, txt: "A 4ª TÁ NA *MÃO DE DEUS*", ate: C.p9 - 0.05 },
  { t: M.voce, txt: "E VOCÊ *CONHECE* ESSE NOME", ate: INI.i1 - 0.1 },
  { t: w("I1b", "versículo"), txt: "O VERSÍCULO *EXISTE*", ate: C.i3 - 0.05 },
  { t: M.agora, txt: "AGORA LÊ A *LINHA DE CIMA*", ate: C.i5 - 0.05 },
  { t: M.nao2, txt: "NÃO APAREM AS *PONTAS DA BARBA*", ate: C.i6 - 0.05 },
  { t: M.manda, txt: "MANDA O *19:28* NO GRUPO…", ate: C.i7 - 0.05 },
  { t: M.sent + 0.5, txt: "…NA *CADEIRA DO BARBEIRO*", ate: C.i8 - 0.05 },
  { t: M.mesma, txt: "MESMA PÁGINA", ate: M.mesma + 1.3 },
  { t: M.mesma + 1.35, txt: "UMA LINHA ELE *GRITA*", ate: C.i9 - 0.05 },
  { t: M.outra, txt: "A OUTRA, ELE *PULA*", ate: INI.cta - 0.1 },
];
export const SFX_1: Sfx[] = [
  { t: 0.04, sfx: "susto", forca: 0.55 }, { t: C.p2, sfx: "pagina", forca: 0.6 }, { t: M.umso, sfx: "pop", forca: 0.5 }, { t: M.vinte - 0.4, sfx: "marca_texto", forca: 0.55 }, { t: C.p3, sfx: "coral_brilho", forca: 0.35 }, { t: C.p4, sfx: "whoosh", forca: 0.4 }, ...[0, 1, 2, 3, 4].map((i) => ({ t: C.p4 + 0.15 + i * 0.45, sfx: "tic_tac", forca: 0.3 })),
  { t: ESQ, sfx: "carimbo_forte", forca: 0.95 }, ...[0, 1, 2, 3].map((i) => ({ t: T.H3 + 0.04 + i * 0.37, sfx: "pop", forca: 0.55 })), { t: M.justo - 0.3, sfx: "whoosh", forca: 0.5 }, { t: M.justo, sfx: "tum", forca: 0.8 }, { t: C.p8, sfx: "luz", forca: 0.55 }, { t: M.nome, sfx: "pop", forca: 0.5 }, ...[0, 1, 2, 3].map((i) => ({ t: M.voce - 0.06 + i * 0.1, sfx: "pop", forca: 0.35 })),
  { t: INI.i1, sfx: "pagina", forca: 0.8 }, { t: INI.i1 + 0.6, sfx: "tapa", forca: 0.4 }, { t: INI.i1 + 1.0, sfx: "caneta", forca: 0.45 }, { t: M.nao, sfx: "marca_texto", forca: 0.55 }, { t: M.ta + 0.18, sfx: "carimbo_forte", forca: 0.85 }, { t: M.agora + 0.3, sfx: "rolo_papel", forca: 0.5 }, { t: M.v27, sfx: "papel_arranca", forca: 0.7 }, { t: M.nao2, sfx: "marca_texto", forca: 0.5 }, { t: M.barba - 0.55, sfx: "snip", forca: 0.5 }, { t: M.barba, sfx: "boing", forca: 0.4 },
  { t: digitou, sfx: "notificacao", forca: 0.55 }, { t: digitou + 0.75, sfx: "notificacao", forca: 0.55 }, { t: digitou + 1.75, sfx: "pop", forca: 0.4 }, { t: digitou + 2.3, sfx: "pop", forca: 0.4 }, { t: C.i7 + 0.35, sfx: "whoosh", forca: 0.55 }, { t: C.i7 + 0.95, sfx: "snip", forca: 0.5 }, { t: C.i7 + 1.3, sfx: "risadinha", forca: 0.45 }, { t: C.i7 + 1.7, sfx: "snip", forca: 0.4 }, { t: M.grita, sfx: "vapor_raiva", forca: 0.55 }, { t: PULO[0], sfx: "boing", forca: 0.6 }, { t: PULO[1], sfx: "tum", forca: 0.6 },
];
void c01; void Interroga37; void Nair; void POVO35; void HOMENS38;
