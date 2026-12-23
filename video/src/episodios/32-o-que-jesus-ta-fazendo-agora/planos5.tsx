// Ep. 32 — PARTE 5: item 3, SEGURANDO TUDO (I3–I3g, J3). As mãos com o mundo · Hb 1:3 · o sol · o coração · o barco · "Silêncio" · a pontinha do pano.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { CRIANCA2 } from "../../estilo/v2/pessoa2";
import { Arvore2, Flores2, Morro2, Nuvem2, Sol2, Tufos } from "../../estilo/v2/cenario2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Bia, BarcoG32, Ceu32, Coracao32, DISC32, Folha26, FundoRaios, JESUS2, Mar32, MarFrente32, Mundo32, PEDRO32, Placa, Ref26, Tio, Travesseiro32 } from "./kit32";
import { Apito, Balde, Boia, Casinha, Contas, Despertador, FlorG, Maos, Montanha, Nota, Passarinho, Poltrona, SolCara } from "./elenco5";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  seg: w("I3", "segurando"), tudo: w("I3", "tudo"),
  sust: w("I3b", "sustenta"), todas: w("I3b", "todas"), coisas: w("I3b", "coisas"), pela: w("I3b", "pela"), pal: w("I3b", "palavra"), dele: w("I3b", "dele"), todas2: w("I3b", "Todas", 2),
  sol: w("I3b2", "sol"), nasceu: w("I3b2", "nasceu"), e: w("I3b2", "e"), ninguem: w("I3b2", "ninguém"), acordar: w("I3b2", "acordar"), ele: w("I3b2", "ele"),
  cor: w("I3c", "coração"), bateu: w("I3c", "bateu"), cem: w("I3c", "cem"), vezes: w("I3c", "vezes"), voce: w("I3c", "Você"), mandar: w("I3c", "mandar"), nenhuma: w("I3c", "nenhuma"),
  vent: w("I3d", "ventania"), disc: w("I3d", "discípulos"), grit: w("I3d", "gritando"), tir: w("I3d", "tirando"), agua: w("I3d", "água"), ejesus: w("I3d", "E"), dorm: w("I3d", "Dormindo"), trav: w("I3d", "travesseiro"),
  acord: w("I3e", "Acordaram"), senhor: w("I3e", "senhor"), imp: w("I3e", "importa"), efal: w("I3e", "E"), falou: w("I3e", "falou"), vento: w("I3e", "vento"),
  sil: w("J3", "Silêncio"), fica: w("J3", "Fica"),
  mar: w("I3f", "mar"), liso: w("I3f", "liso"), na: w("I3f", "Na"), hora: w("I3f", "hora"),
  casa: w("I3g", "casa"), contas: w("I3g", "contas"), filhos: w("I3g", "filhos"), voce2: w("I3g", "Você", 2), pont: w("I3g", "pontinha"), eleg: w("I3g", "Ele"), seg2: w("I3g", "segurando", 3), voce4: w("I3g", "você", 3),
};
const C = {
  p1: INI.i3, p2: D(T.I3b - 0.08), p3: D(M.todas - 0.1), p4: D(T.I3b2 - 0.1), p5: D(M.e - 0.08), p6: D(T.I3c - 0.1), p7: D(M.cem - 0.1), p8: D(M.voce - 0.08),
  p9: D(T.I3d - 0.08), p10: D(M.disc - 0.14), p11: D(M.ejesus - 0.06), p12: D(T.I3e - 0.08), p13: D(M.efal - 0.08), p14: D(T.J3 - 0.1), p15: D(T.I3f - 0.1), p16: D(M.na - 0.06), p17: D(T.I3g - 0.1), p18: D(M.voce2 - 0.08),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 0.85 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff6d0" opacity={o} filter="url(#bri2)" />;

// ---------------------------------------------------------------- P1 — o mundo nas duas mãos
const c1 = (a: number) => { const u = Easing.out(Easing.back(1.3))(k01(a, C.p1 - 0.05, M.seg + 0.05)), aperta = salta(a, M.tudo - 0.05, 0.3); return <V>
  <Ceu32 a={a} y={1040} quente />
  <Luz x={1100} y={450} rx={620} ry={520} />
  <g filter="url(#t2)">
    <g transform={`translate(1100 ${465 + 8 * s_(a * 2.4) - 26 * aperta})`}><Mundo32 s={1.5 + 0.05 * aperta} rot={4 * s_(a * 1.6)} /></g>
    <Maos x={1100} y={lerp(1180, 790, u)} s={1.22} a={a} ab={270 - 16 * aperta} />
    <Nuvem2 x={300} y={760 + 6 * s_(a * 2)} s={2.3} />
    <Ov id="p5a" a={a} k={1} x={300} y={752 + 6 * s_(a * 2)} s={1.5} expr={a > M.tudo ? "ri" : "feliz"} vira={0.6} olho={[18, -4]} maoE={[-70, -70]} maoD={[108 + 26 * s_(a * 11), -196]} />
  </g>
  <Brilhos a={a} pts={a > M.tudo - 0.1 ? [[640, 330, 40], [1580, 260, 36], [1720, 640, 28], [900, 100, 30]] : [[1640, 330, 24]]} />
</V>; };
// ---------------------------------------------------------------- P2 — Hb 1:3; a ovelha tenta sustentar três livros
const c2 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p2 - 0.05, C.p2 + 0.35)), peso = suave(a, M.sust, M.sust + 0.9), tr = 5 * peso * s_(a * 38); return <V>
  <Ceu32 a={a} y={980} />
  <g transform={`translate(1270 ${lerp(1500, 540, ent)})`}><Folha26 titulo="HEBREUS 1:3" linhas={[{ txt: "SUSTENTA", tam: 170, m: suave(a, M.sust, M.sust + 0.55) }, { txt: "*TUDO*", tam: 250 }]} h={780} w={1060} rot={1} /></g>
  <g filter="url(#t2)">
    <Ov id="p5b" a={a} k={2} x={360 + tr} y={1190 + 18 * peso} s={2.4} expr={a > M.sust ? "medo" : "firme"} vira={0.3} olho={[0, -20]} incl={3 * peso * s_(a * 9)} maoE={[-84, -214]} maoD={[84, -214]} />
    <g transform={`translate(${360 + tr * 2} ${1190 + 18 * peso - 262 * 2.4}) rotate(${6 * peso * s_(a * 7)})`}>{["#4f7fae", "#c4513d", "#6b9a5f"].map((c, i) => <g key={c} transform={`translate(${(i - 1) * 22 * peso} ${-i * 66}) rotate(${(i - 1) * 4})`}><path d="M-220 -30 L220 -34 L222 34 L-222 36 Z" fill={c} {...J} strokeWidth={7} /><path d="M-190 -16 L214 -18 L214 18 L-190 20 Z" fill="#fbf1d6" {...J} /></g>)}</g>
  </g>
</V>; };
// ---------------------------------------------------------------- P3 — tudo pousado nas palmas, um a um
const Pousa: React.FC<{ a: number; t: number; x: number; y: number; s?: number; children: React.ReactNode }> = ({ a, t, x, y, s = 1, children }) => { if (a < t - 0.18) return null; const q = Easing.in(Easing.quad)(k01(a, t - 0.18, t + 0.06)), e = a > t + 0.06 ? Math.exp(-7 * (a - t)) * s_((a - t - 0.06) * 22) : 0, hop = a > M.todas2 ? 34 * abs(s_((a - M.todas2) * 9)) * Math.exp(-3 * (a - M.todas2)) : 0; return <g transform={`translate(${x} ${lerp(y - 620, y, q) - hop}) scale(${s * (1 + 0.12 * e)} ${s * (1 - 0.14 * e)})`}>{children}</g>; };
const c3 = (a: number) => <V>
  <FundoRaios a={a} cx={1140} cy={560} cor="#d7eaf0" cor2="#c2dfe8" />
  <g filter="url(#t2)">
    <Maos x={1130} y={815} s={1.3} a={a} ab={300} />
    <Pousa a={a} t={M.coisas} x={1500} y={812} s={1.1}><Montanha /></Pousa>
    <Pousa a={a} t={M.todas} x={760} y={655} s={0.9}><Mundo32 s={0.82} rot={6 * s_(a * 2)} /></Pousa>
    <Pousa a={a} t={M.dele} x={1150} y={845}><Ps id="p5c" a={a} k={4} x={0} y={0} s={1.35} {...CRIANCA2} expr="sorri" maoE={[-100, -240 - 14 * s_(a * 9)]} maoD={[100, -240 + 14 * s_(a * 9)]} /></Pousa>
    <Pousa a={a} t={M.pal} x={930} y={836} s={1.1}><FlorG a={a} /></Pousa>
    <Pousa a={a} t={M.pela} x={1400} y={520 + 8 * s_(a * 5)} s={1.35}><Passarinho a={a} /></Pousa>
    <Nuvem2 x={290} y={730} s={1.9} />
    <Ov id="p5d" a={a} k={1} x={290} y={724} s={1.35} expr={a > M.todas2 ? "ri" : "surpresa"} vira={0.7} olho={[22, 0]} pulo={a > M.todas2 ? 30 * abs(s_((a - M.todas2) * 8)) : 0} maoE={a > M.todas2 ? [-90, -196] : [-40, -110]} maoD={[108, -168]} />
  </g>
  <Placa x={1350} y={205} w={660} rot={-2} linhas={[["*TODAS.*", 150]]} s={salta(a, M.todas2 - 0.06, 0.22)} />
  <Brilhos a={a} pts={a > M.todas2 ? [[600, 420, 40], [1780, 420, 36], [1110, 330, 32]] : []} />
</V>;
// ---------------------------------------------------------------- P4/P5 — o sol nasce bocejando; o despertador não precisa
const Manha: React.FC<{ a: number; id: string; children?: React.ReactNode; sol: React.ReactNode }> = ({ a, id, sol, children }) => <>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#bfe3ef" /><ellipse cx={1150} cy={800} rx={1200} ry={520} fill="#ffe3a0" opacity={0.8} filter="url(#bri2)" />
  <Nuvem2 x={520 + 14 * s_(a * 0.6)} y={300} s={1.2} /><Nuvem2 x={1720 - 14 * s_(a * 0.5)} y={210} s={1.0} />
  <g filter="url(#t2)">{sol}</g>
  <Morro2 id={`${id}a`} d="M-200 800 Q300 720 700 780 Q1150 520 1600 760 Q1850 860 2200 760 L2200 1300 L-200 1300 Z" cor="#b7d190" />
  <g filter="url(#t2)"><Arvore2 x={1780} y={880} s={1.1} seed={5} /></g>
  <Morro2 id={`${id}b`} d="M-200 930 Q500 850 1100 930 T2200 900 L2200 1300 L-200 1300 Z" cor="#a1c174" />
  <Tufos pts={[[90, 1020], [820, 960], [1320, 1000], [1800, 980]]} /><Flores2 pts={[[640, 1040], [980, 990], [1620, 1040]]} />
  <g filter="url(#t2)">{children}</g>
</>;
const c4 = (a: number) => { const u = Easing.out(Easing.cubic)(k01(a, C.p4, M.nasceu + 0.5)), b = suave(a, M.nasceu - 0.1, M.nasceu + 0.2) * (1 - suave(a, C.p5 - 0.25, C.p5)); return <V>
  <Manha a={a} id="p5m4" sol={<g transform={`translate(1160 ${lerp(1000, 430, u)}) rotate(${-4 * b})`}><SolCara a={a} boceja={b} r={210} /></g>}>
    <Ov id="p5e" a={a} k={1} x={360} y={1060} s={2.2} expr={b > 0.5 ? "reza" : "surpresa"} vira={0.6} olho={[20, -16]} incl={-8 * b} maoE={[-96, -112 - 110 * b]} maoD={[96, -112 - 110 * b]} />
  </Manha>
</V>; };
const c5 = (a: number) => { const chega = Easing.out(Easing.quad)(k01(a, C.p5 - 0.05, M.ninguem + 0.2)), toca = a < M.acordar ? 1 : 0, viu = a > M.acordar - 0.1, x = lerp(100, 640, chega), y = 1090 - 26 * abs(s_(a * 9)) * (1 - chega); return <V>
  <Manha a={a} id="p5m5" sol={<g transform="translate(1340 420)"><SolCara a={a} r={230} /></g>}>
    <Ov id="p5f" a={a} k={1} x={x} y={y} s={2.5} expr={a > M.ele - 0.05 ? "ri" : viu ? "surpresa" : "feliz"} vira={0.7} olho={[22, -14]} incl={a > M.ele ? 7 : 0} maoE={a > M.ele ? [-100, -168] : [-44, -96]} maoD={[118, -136]} />
    <g transform={`translate(${x + 128 * 2.5} ${y - 166 * 2.5})`}><Despertador a={a} toca={toca} /></g>
  </Manha>
</V>; };
// ---------------------------------------------------------------- P6/P7/P8 — o coração do Tio
const Sala: React.FC<{ a: number }> = ({ a }) => <>
  <rect x={-200} y={-200} width={2320} height={1480} fill="#fbe9bd" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 900`} stroke="#f6dfa4" strokeWidth={36} />)}<rect x={-200} y={900} width={2320} height={400} fill="#d9a566" /><path d="M-200 900 L2120 900" stroke={L} strokeWidth={6} />
  <g transform="translate(560 430)" filter="url(#t2)"><rect x={-180} y={-160} width={360} height={320} rx={14} fill="#bfe2ee" {...J} strokeWidth={9} /><Sol2 x={70} y={-60} r={38} /><Nuvem2 x={-50 + 12 * s_(a)} y={70} s={0.8} /><path d="M0 -160 L0 160 M-180 0 L180 0" stroke={L} strokeWidth={8} /><path d="M-206 158 L206 158 L212 190 L-212 190 Z" fill="#fffaf0" {...J} strokeWidth={6} /></g>
  <ellipse cx={1330} cy={1060} rx={560} ry={70} fill="#c8674c" {...J} />
</>;
const batida = (a: number) => Math.max(0, s_(a * Math.PI * 2 * 1.9)) ** 6;
const TioDorme: React.FC<{ a: number; id: string; x?: number }> = ({ a, id, x = 1340 }) => { const b = batida(a), r = 2.5 * s_(a * 2.2); return <g>
  <g transform={`translate(${x} 1070)`}><Poltrona parte="fundo" /></g>
  <Tio id={id} a={a} k={3} x={x} y={1080} s={2.5} expr="olhos-fechados" incl={9 + r * 0.6} maoE={[-70, -112]} maoD={[74, -108]} />
  <g transform={`translate(${x} 1070)`}><Poltrona parte="frente" /></g>
  <g transform={`translate(${x} 660)`}><circle r={118 + 12 * b} fill="#fffaf0" {...J} strokeWidth={8} /><circle r={146 + 40 * ((a * 1.9) % 1)} fill="none" stroke="#e2604a" strokeWidth={7} opacity={0.7 * (1 - ((a * 1.9) % 1))} /><g transform="translate(0 4)"><Coracao32 s={0.76} bate={b} /></g></g>
  {[0, 1, 2].map((i) => { const q = (a * 0.6 + i / 3) % 1; return <path key={i} transform={`translate(${x + 140 + 130 * q} ${330 - 200 * q}) scale(${0.6 + q * 0.8})`} d="M-22 -22 L22 -22 L-22 22 L22 22" fill="none" stroke={L} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={1 - q * q} />; })}
</g>; };
const c6 = (a: number) => <V>
  <Sala a={a} />
  <g filter="url(#t2)"><TioDorme a={a} id="p5g" />
    <Ov id="p5h" a={a} k={1} x={720} y={1150} s={2.4} expr={batida(a) > 0.4 ? "surpresa" : "doce"} vira={0.6} olho={[22, -6]} incl={8} maoE={[-52, -92]} maoD={[152, -188]} />
    <path d="M1080 700 C1040 900 880 900 790 790" fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M1080 700 C1040 900 880 900 790 790" fill="none" stroke="#6f93b8" strokeWidth={11} strokeLinecap="round" />
    <g transform={`translate(1090 ${1150 - 190 * 2.4})`}><circle r={44 + 5 * batida(a)} fill="#c9d3d8" {...J} strokeWidth={7} /><circle r={22} fill="#8d9aa0" {...J} /></g>
  </g>
</V>;
const c7 = (a: number) => { const k = Easing.in(Easing.quad)(k01(a, C.p7, M.vezes)), n = a >= M.vezes ? "100 MIL" : `${Math.max(1, Math.round(k * 99))}.${String(Math.floor((a * 9973) % 1000)).padStart(3, "0")}`, b = batida(a * 2.4), hit = a >= M.vezes; return <V>
  <FundoRaios a={a} cx={1330} cy={650} cor="#fbd9c8" cor2="#f8c8b6" />
  <Luz x={1330} y={650} rx={460} ry={420} />
  <g filter="url(#t2)">
    <g transform="translate(1330 660)"><Coracao32 s={2.15} bate={b} />{[-1, 1].map((l) => <path key={l} d={`M${l * 370} -110 q${l * 40} 60 0 130 M${l * 430} -160 q${l * 70} 100 0 230`} fill="none" stroke={L} strokeWidth={11} strokeLinecap="round" opacity={0.25 + 0.7 * b} />)}</g>
    <Ov id="p5i" a={a} k={1} x={390} y={1150} s={2.55} expr={hit ? "surpresa" : "firme"} vira={0.6} olho={[22, -10]} incl={3 * s_(a * 12)} maoE={[-30, -130]} maoD={[92, -148 + 16 * b]} />
    <g transform={`translate(${390 + 112 * 2.55} ${1150 - (148 - 16 * b) * 2.55})`}><circle r={66} fill="#c9d3d8" {...J} strokeWidth={8} /><rect x={-42} y={-24} width={84} height={46} rx={7} fill="#fffdf6" {...J} /><text y={14} fontFamily={FONTE.titulo} fontSize={38} fill={L} textAnchor="middle">{hit ? "UFA" : String(Math.round(k * 999)).padStart(3, "0")}</text><path d="M-16 -66 L-16 -86 L16 -86 L16 -66" fill="#e2604a" {...J} /></g>
  </g>
  <Placa x={1330} y={180} w={760} rot={-2} linhas={[[hit ? "*100 MIL*" : n, 170]]} s={1 + 0.14 * Math.exp(-9 * Math.max(0, a - M.vezes)) * (hit ? 1 : 0)} />
  <Impacto a={a} de={M.vezes} x={1330} y={660} r={520} n={14} />
</V>; };
const c8 = (a: number) => { const sopra = a > C.p8 + 0.1 && a < M.nenhuma - 0.15, t = sopra ? abs(s_((a - C.p8) * 7)) : 0; return <V>
  <Sala a={a} />
  <g filter="url(#t2)"><TioDorme a={a} id="p5j" x={1430} />
    {[0, 1, 2].map((i) => { const q = (a * 0.8 + i * 0.37) % 1; return <g key={i} transform={`translate(${1270 - 260 * q} ${580 - 270 * q + 30 * s_(q * 9)}) rotate(${12 * s_(a * 5 + i)})`} opacity={Math.min(1, 3 * (1 - q))}><Nota cor="#c8392b" /></g>; })}
    <Ov id="p5k" a={a} k={1} x={500} y={1190} s={2.7} expr={a > M.nenhuma - 0.1 ? "triste" : "firme"} vira={0.6} olho={[22, -4]} incl={a > M.nenhuma ? -8 : 6 * t} ss={[1 + 0.04 * t, 1 - 0.03 * t]} maoE={a > M.nenhuma - 0.1 ? [-90, -60] : [-108, -180]} maoD={a > M.nenhuma - 0.1 ? [100, -70] : [34, -150]} />
    {a <= M.nenhuma - 0.1 && <g transform={`translate(${500 + 6 * 2.7} ${1190 - 162 * 2.7}) scale(1.5)`}><Apito /></g>}
    {sopra && [-30, -5, 20].map((r) => <path key={r} transform={`translate(720 740) rotate(${r})`} d={`M${20 * t} 0 L${90 + 40 * t} 0`} stroke={L} strokeWidth={9} strokeLinecap="round" />)}
  </g>
</V>; };
// ---------------------------------------------------------------- o barco
type Quem = { i: number; x: number; y?: number; s?: number };
const Barco: React.FC<{ a: number; x?: number; y?: number; s?: number; vento?: number; rot?: number; children?: React.ReactNode }> = ({ a, x = 960, y = 800, s = 1, vento = 1, rot, children }) => <g transform={`translate(${x} ${y + 16 * vento * s_(a * 3.4)}) rotate(${rot ?? 5 * vento * s_(a * 2.7)}) scale(${s})`}><BarcoG32 parte="fundo" vento={vento * (0.7 + 0.3 * s_(a * 5))} />{children}<BarcoG32 parte="frente" /></g>;
const Disc: React.FC<Quem & { a: number; id: string; grita?: boolean; boq?: boolean }> = ({ a, id, i, x, y = 180, s = 1.55, grita, boq }) => { const p = i < 0 ? PEDRO32 : DISC32[i], t = grita ? s_(a * 12 + i * 2) : 0; return <Ps id={id} a={a} k={i + 4} x={x} y={y} s={s} {...p} expr={boq ? "espanto" : grita ? "clama" : "calmo"} rot={grita ? 4 * s_(a * 6 + i) : 0} maoE={grita ? [-108, -280 - 24 * t] : [-62, -150]} maoD={grita ? [108, -280 + 24 * t] : [62, -150]} />; };
const OvBoia: React.FC<{ a: number; id: string; x: number; y: number; s?: number; expr: "medo" | "surpresa" | "feliz" | "firme" | "doce" | "ri" | "triste"; olho?: [number, number]; incl?: number; maoE?: [number, number]; maoD?: [number, number] }> = ({ a, id, x, y, s = 1.4, ...p }) => <g><Ov id={id} a={a} k={1} x={x} y={y} s={s} vira={0.4} {...p} /><g transform={`translate(${x} ${y}) scale(${s})`}><Boia /></g></g>;
const Respingo: React.FC<{ a: number; x: number; y: number; f?: number }> = ({ a, x, y, f = 0 }) => { const q = (a * 1.5 + f) % 1; return <g transform={`translate(${x} ${y})`} opacity={1 - q * q}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${i * 60 * q} ${-(190 - i * i * 12) * s_(Math.PI * q * 0.8)})`} d="M0 -18 q14 22 0 32 q-14 -10 0 -32 z" fill="#d6eef5" stroke={L} strokeWidth={4} />)}</g>; };
const c9 = (a: number) => { const forte = suave(a, M.vent - 0.2, M.vent + 0.1); return <V>
  <Mar32 a={a} />
  <g filter="url(#t2)">
    <Barco a={a} x={960} y={790} vento={0.5 + 0.8 * forte}>
      <Disc a={a} id="p5l0" i={0} x={-250} grita={forte > 0.5} /><Disc a={a} id="p5l1" i={-1} x={190} grita={forte > 0.5} /><Disc a={a} id="p5l2" i={2} x={390} grita={forte > 0.5} />
      <OvBoia a={a} id="p5l3" x={-460} y={90} s={1.25} expr={forte > 0.5 ? "medo" : "surpresa"} maoE={[-96, -170]} maoD={[96, -170]} />
    </Barco>
    <MarFrente32 a={a} />
    <Respingo a={a} x={260} y={900} /><Respingo a={a} x={1690} y={900} f={0.5} />
  </g>
</V>; };
const c10 = (a: number) => { const joga = a > M.tir - 0.05, u = joga ? ((a - M.tir + 0.05) * 2.1) % 1 : 0, sw = joga ? s_(Math.PI * Math.min(1, u * 1.6)) : 0; return <V>
  <Mar32 a={a} />
  <g filter="url(#t2)">
    <Barco a={a} x={1000} y={830} s={1.5} vento={0.8}>
      <Disc a={a} id="p5m0" i={-1} x={40} y={130} s={1.6} grita />
      <Disc a={a} id="p5m1" i={1} x={-170} y={140} s={1.5} grita />
      <Ps id="p5m2" a={a} k={6} x={290} y={140} s={1.6} {...DISC32[2]} expr="firme" rot={lerp(-8, 14, sw)} maoE={[lerp(-10, 50, sw), lerp(-120, -250, sw)]} maoD={[lerp(60, 118, sw), lerp(-110, -230, sw)]} objD={<g transform={`rotate(${lerp(0, 100, sw)}) scale(0.8) translate(0 -20)`}><Balde cheio={!joga || u < 0.35} /></g>} />
      <OvBoia a={a} id="p5m3" x={-410} y={70} s={1.2} expr="medo" olho={[14, -10]} maoE={[-96, -160]} maoD={[96, -160]} />
    </Barco>
    {joga && u > 0.3 && <g>{Array.from({ length: 9 }, (_, i) => { const q = Math.max(0, (u - 0.3) * 1.4 - i * 0.04); return <path key={i} transform={`translate(${1610 + 340 * q + i * 6} ${540 - 250 * q + 620 * q * q + (i % 3) * 22}) rotate(${-60 + 110 * q})`} d="M0 -26 q20 30 0 44 q-20 -14 0 -44 z" fill="#a9d6ea" stroke={L} strokeWidth={4} />; })}</g>}
    <MarFrente32 a={a} />
    <Respingo a={a} x={200} y={940} f={0.3} />
  </g>
</V>; };
// ---------------------------------------------------------------- na popa: Jesus dormindo
/** céu claro, amurada e tábuas da popa (o mar aparece atrás, balançando) */
const Popa: React.FC<{ a: number; calmo?: number; children: React.ReactNode }> = ({ a, calmo = 0.45, children }) => <>
  <Mar32 a={a} calmo={calmo} />
  <g filter="url(#t2)">
    <g transform={`rotate(${1.6 * s_(a * 2.1)} 960 900)`}>
      <path d="M-200 640 Q960 700 2120 620 L2120 1400 L-200 1400 Z" fill="#a37450" {...J} strokeWidth={8} /><path d="M-200 700 Q960 760 2120 680 M-200 820 Q960 870 2120 800" fill="none" stroke="#7d5636" strokeWidth={7} />
      {children}
      <path d="M-200 930 Q960 990 2120 910 L2120 1400 L-200 1400 Z" fill="#b98557" {...J} strokeWidth={8} /><path d="M-200 1010 Q960 1070 2120 990" fill="none" stroke="#8a5f3a" strokeWidth={8} />
      <path d="M-200 918 Q960 978 2120 898 L2120 938 Q960 1018 -200 958 Z" fill="#dcae74" {...J} strokeWidth={6} />
    </g>
  </g>
</>;
/** Jesus deitado, cabeça à direita no travesseiro, cobertor até o queixo. Sacode com `sx` */
const JesusDeitado: React.FC<{ a: number; id: string; acordado?: boolean; sx?: number }> = ({ a, id, acordado, sx = 0 }) => { const resp = s_(a * 2.4); return <g transform={`translate(${sx} 0)`}>
  <g transform="translate(1510 790) rotate(-6)"><Travesseiro32 s={1.9} /></g>
  <g transform="translate(720 735) rotate(90)"><Ps id={id} a={a} k={2} x={0} y={0} s={2.45} {...JESUS2} expr={acordado ? "calmo" : "olhos-fechados"} maoE={[-20, -170]} maoD={[20, -170]} /></g>
  <path d={`M610 870 Q600 ${660 - 8 * resp} 720 ${650 - 8 * resp} Q900 ${622 - 14 * resp} 1060 ${606 - 14 * resp} Q1180 ${590 - 10 * resp} 1215 640 Q1250 750 1225 880 Q900 920 610 870 Z`} fill="#8fb6d8" {...J} strokeWidth={7} />
  <path d={`M1168 ${600 - 8 * resp} Q1238 590 1232 650 Q1262 760 1238 878 L1190 884 Q1214 760 1186 650 Z`} fill="#fffaf0" {...J} strokeWidth={6} />
  <path d={`M700 700 Q850 660 1000 672 M760 800 Q920 756 1120 770`} fill="none" stroke="#6f96b8" strokeWidth={8} strokeLinecap="round" />
</g>; };
const Zs: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => <g>{[0, 1, 2].map((i) => { const q = (a * 0.55 + i / 3) % 1; return <path key={i} transform={`translate(${x + 150 * q} ${y - 230 * q}) scale(${0.8 + q})`} d="M-22 -22 L22 -22 L-22 22 L22 22" fill="none" stroke={L} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" opacity={1 - q * q} />; })}</g>;
const c11 = (a: number) => <V>
  <Popa a={a}>
    <JesusDeitado a={a} id="p5n" />
    <Zs a={a} x={1490} y={470} />
    <OvBoia a={a} id="p5o" x={340} y={960} s={2.05} expr={a > M.trav ? "doce" : "surpresa"} olho={[24, -2]} incl={6 * s_(a * 2.1)} maoE={a > M.trav ? [-20, -130] : [-90, -150]} maoD={a > M.trav ? [20, -130] : [112, -150]} />
  </Popa>
</V>;
const c12 = (a: number) => { const sac = a < M.imp + 0.5 ? s_(a * 22) : 0.3 * s_(a * 12), ac = a > M.imp - 0.1; return <V>
  <Popa a={a} calmo={0.15}>
    <Ps id="p5p" a={a} k={5} x={1070 + 16 * sac} y={1100} s={2.45} {...PEDRO32} expr="clama" vira={0.6} incl={5 + 3 * sac} rot={7 + 2 * sac} maoE={[20 + 6 * sac, -150]} maoD={[118, -150 + 8 * sac]} />
    <JesusDeitado a={a} id="p5q" acordado={ac} sx={14 * sac} />
    {[[985, 560, 1050, 668], [1150, 555, 1178, 655]].map(([x0, y0, x1, y1], i) => <g key={i} transform={`translate(${16 * sac} 0)`} strokeLinecap="round"><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={L} strokeWidth={64} /><path d={`M${x0} ${y0} L${x1} ${y1}`} stroke="#5f8f9a" strokeWidth={52} /><circle cx={x1 + 6} cy={y1 + 20} r={32} fill="#ecbd96" {...J} strokeWidth={8} /></g>)}
    <OvBoia a={a} id="p5r" x={350} y={1090} s={1.9} expr="medo" olho={[22, -10]} incl={4 * s_(a * 10)} maoE={[-44, -150]} maoD={[44, -150]} />
  </Popa>
  <Balao x={545} y={400} w={730} h={240} tam={74} txt={["O SENHOR NÃO SE", "*IMPORTA?*"]} ponta={[975, 415]} s={salta(a, M.senhor - 0.1, 0.24)} />
</V>; };
// ---------------------------------------------------------------- Jesus levanta, mão pro vento
const c13 = (a: number) => { const u = Easing.inOut(Easing.cubic)(k01(a, C.p13, M.falou + 0.35)), m = suave(a, M.falou - 0.1, M.vento); return <V>
  <Mar32 a={a} calmo={0.05} />
  <g filter="url(#t2)">
    <Ps id="p5s" a={a} k={2} x={1360} y={lerp(1420, 1130, u)} s={2.75} {...JESUS2} expr="calmo" vira={-0.5} incl={lerp(8, -2, u)} maoE={[-70, -132]} maoD={[lerp(66, 120, m), lerp(-130, -290, m)]} />
    <path d="M300 790 Q960 850 1900 780 L1880 1000 Q960 1140 340 1010 Z" fill="#b98557" {...J} strokeWidth={8} /><path d="M330 870 Q960 940 1890 860" fill="none" stroke="#8a5f3a" strokeWidth={8} />
    <Disc a={a} id="p5s1" i={-1} x={850} y={1130} s={1.9} boq />
    <path d="M300 930 Q960 990 1900 920 L1880 1000 Q960 1140 340 1010 Z" fill="#a37450" {...J} strokeWidth={8} />
    <OvBoia a={a} id="p5s2" x={420} y={950} s={1.7} expr="surpresa" olho={[24, -12]} maoE={[-90, -150]} maoD={[90, -150]} />
    <MarFrente32 a={a} />
    <Respingo a={a} x={160} y={880} />
  </g>
</V>; };
// ---------------------------------------------------------------- J3 — SILÊNCIO
const c14 = (a: number) => { const q = suave(a, M.sil, M.fica + 0.4); return <V>
  <Mar32 a={a} calmo={0.6 * q} />
  <Luz x={1340} y={430} rx={480} ry={480} o={0.55 + 0.35 * q} />
  <g filter="url(#t2)">
    <Ps id="p5t" a={a} k={2} x={1350} y={1650} s={3.9} {...JESUS2} expr={boca(a, "J3") > 0 ? "fala" : "calmo"} boca={boca(a, "J3")} vira={-0.35} incl={-2} maoE={[-126, -200 - 8 * salta(a, M.sil, 0.3)]} maoD={[70, -130]} />
    <Ov id="p5u" a={a} k={1} x={330} y={1225} s={1.95} expr="surpresa" vira={0.7} olho={[22, -12]} incl={-5 + 2 * s_(a * 3)} maoE={[-40, -110]} maoD={[96, -168]} />
  </g>
  <Placa x={555} y={465} w={940} rot={-2} linhas={[["*SILÊNCIO.*", 170]]} s={salta(a, M.sil - 0.04, 0.2)} />
  <Ref26 x={690} y={680} txt="MC 4:39" s={1.2 * salta(a, M.sil + 0.4, 0.3)} />
</V>; };
// ---------------------------------------------------------------- o mar liso
const c15 = (a: number) => { const calmo = suave(a, C.p15, M.liso + 0.05), v = 1 - calmo, p = k01(a, M.liso - 0.1, M.liso + 0.75); return <V>
  <Mar32 a={a} calmo={calmo} />
  <g opacity={calmo}><ellipse cx={1560} cy={720} rx={120} ry={16} fill="#fbe2a0" />{[[180, 760, 200], [520, 1010, 260], [1500, 790, 170], [1400, 1040, 240]].map(([x, y, wd], i) => <path key={i} d={`M${x + 16 * s_(a + i)} ${y} l${wd} 0`} stroke="#fffaf0" strokeWidth={9} strokeLinecap="round" />)}</g>
  <g filter="url(#t2)">
    <Barco a={a} x={920} y={770} s={1.05} vento={v * 0.8} rot={5 * v * s_(a * 2.7)}>
      <Ps id="p5v" a={a} k={2} x={330} y={180} s={1.75} {...JESUS2} expr="sorri" vira={-0.5} maoE={[-96, -170]} maoD={[68, -130]} />
      <Disc a={a} id="p5v0" i={0} x={-250} boq={calmo > 0.7} grita={calmo <= 0.7} /><Disc a={a} id="p5v1" i={-1} x={60} boq={calmo > 0.7} grita={calmo <= 0.7} />
      <OvBoia a={a} id="p5v2" x={-460} y={90} s={1.25} expr={calmo > 0.7 ? "surpresa" : "medo"} olho={[22, 0]} maoE={[-84, -150]} maoD={[84, -150]} />
    </Barco>
    <MarFrente32 a={a} calmo={calmo} />
    {p > 0 && p < 1 && <g transform={`translate(${1610 + 210 * p} ${960 - 300 * s_(Math.PI * p)}) rotate(${lerp(-60, 60, p)}) scale(1.5)`}><path d="M-52 0 C-28 -34 28 -34 46 -4 L74 -28 L70 28 L46 4 C28 34 -28 34 -52 0 Z" fill="#f2a04a" {...J} /><circle cx={-28} cy={-7} r={6} fill={L} /></g>}
    {p > 0.02 && <g fill="none" stroke="#fffaf0" strokeWidth={8}><ellipse cx={1610} cy={962} rx={50 + 90 * k01(p, 0, 0.7)} ry={12 + 10 * p} opacity={1 - p} /></g>}
  </g>
</V>; };
const c16 = (a: number) => { const ap = 0.5 + 0.5 * s_(a * 9); return <V>
  <Mar32 a={a} calmo={1} />
  <g filter="url(#t2)">
    <Barco a={a} x={1020} y={820} s={1.4} vento={0} rot={0}>
      <Disc a={a} id="p5w0" i={-1} x={-30} y={140} s={1.65} boq /><Disc a={a} id="p5w1" i={0} x={200} y={140} s={1.55} boq /><Disc a={a} id="p5w2" i={2} x={410} y={140} s={1.55} boq />
    </Barco>
    <MarFrente32 a={a} calmo={1} />
    <Ov id="p5w3" a={a} k={1} x={330} y={1100} s={2.3} expr="triste" vira={0.3} incl={-5} maoE={[-22 - 8 * ap, -100]} maoD={[22 + 8 * ap, -100]} />
    <g transform={`translate(330 ${1100 - 100 * 2.3}) scale(${1 - 0.16 * ap} ${1 + 0.18 * ap})`}><path d="M-62 -20 Q-44 -52 -10 -40 Q22 -56 52 -32 Q76 -6 52 20 Q40 48 4 40 Q-34 56 -52 26 Q-80 8 -62 -20 Z" fill="#fff7ea" {...J} strokeWidth={6} /><path d="M-28 -12 q18 -12 34 0 M-6 16 q18 -12 34 0" fill="none" {...J} /></g>
    {[0, 1, 2, 3].map((i) => { const q = (a * 1.9 + i / 4) % 1; return <path key={i} transform={`translate(${330 + (i % 2 ? 46 : -40) * (1 + q)} ${920 + 140 * q * q}) scale(1.3)`} d="M0 -16 q13 20 0 29 q-13 -9 0 -29 z" fill="#a9d6ea" stroke={L} strokeWidth={3.4} />; })}
  </g>
</V>; };
// ---------------------------------------------------------------- I3g — a casa, as contas, os filhos
const Cozinha: React.FC = () => <><rect x={-200} y={-200} width={2320} height={1480} fill="#d8ecec" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-160 + i * 120} -200 L${-160 + i * 120} 940`} stroke="#cbe4e4" strokeWidth={36} />)}<rect x={-200} y={940} width={2320} height={400} fill="#d9a566" /><path d="M-200 940 L2120 940" stroke={L} strokeWidth={6} /></>;
const c17 = (a: number) => {
  const h = salta(a, M.casa - 0.08, 0.26), c = salta(a, M.contas - 0.08, 0.26), f = salta(a, M.filhos - 0.08, 0.26), peso = 0.25 * h + 0.3 * c + 0.45 * f, tr = 6 * peso * s_(a * 40), s = 2.1, x = 1000 + tr, y = 1120 + 40 * peso, inc = 3 * peso * s_(a * 6);
  const mao = (mx: number, my: number): [number, number] => [x + mx * s, y + my * s];
  const mE: [number, number] = [-126, -226 + 22 * c + 8 * peso * s_(a * 8)], mD: [number, number] = [126, -226 + 22 * f - 8 * peso * s_(a * 8)];
  const [ex, ey] = mao(...mE), [dx, dy] = mao(...mD);
  return <V>
    <Cozinha />
    <g filter="url(#t2)">
      <Bia id="p5x" a={a} k={3} x={x} y={y} s={s} expr={peso > 0.6 ? "chora" : "firme"} incl={inc} maoE={mE} maoD={mD} />
      {h > 0 && <g transform={`translate(${x + inc * 6} ${y - 352 * s}) rotate(${inc * 2.2}) scale(${h * 1.02})`}><Casinha /></g>}
      {c > 0 && <g transform={`translate(${ex - 22} ${ey - 16}) rotate(${-7 + inc * 2}) scale(${c * 1.25})`}><Contas /></g>}
      {f > 0 && <g transform={`translate(${dx + 18} ${dy - 8}) rotate(${inc * 2.4}) scale(${f})`}>
        <Ps id="p5x1" a={a} k={5} x={0} y={0} s={0.8} {...CRIANCA2} expr="sorri" maoE={[-90, -220]} maoD={[90, -220]} />
        <g transform={`rotate(${inc * 3} 0 -285)`}><Ps id="p5x2" a={a} k={6} x={0} y={-282} s={0.62} {...CRIANCA2} tunica="#8fc0a9" cabelo="#a35c30" expr="sorri" maoE={[-104, -270 - 16 * s_(a * 9)]} maoD={[104, -270 + 16 * s_(a * 9)]} /></g>
      </g>}
      <Ov id="p5x3" a={a} k={1} x={330} y={1130} s={2.2} expr={f > 0 ? "medo" : "surpresa"} vira={0.7} olho={[22, -16]} incl={4 * s_(a * 7)} maoE={[-70, -150]} maoD={[116, -176 + 14 * s_(a * 13)]} />
      {peso > 0.5 && [[-150, -330], [150, -300], [-170, -240]].map(([gx, gy], i) => { const q = (a * 1.8 + i / 3) % 1; return <path key={i} transform={`translate(${x + gx * s * (1 + 0.25 * q)} ${y + gy * s + 90 * q})`} d="M0 -20 q16 24 0 36 q-16 -12 0 -36 z" fill="#a9d6ea" stroke={L} strokeWidth={4} opacity={1 - q} />; })}
    </g>
  </V>;
};
// ---------------------------------------------------------------- "uma pontinha": as mãos de Jesus seguram tudo (a câmera abre)
const c18 = (a: number) => {
  const solta = suave(a, M.seg2 - 0.05, M.seg2 + 0.25), senta = Easing.out(Easing.cubic)(k01(a, M.seg2 + 0.15, M.voce4 + 0.1)), sopro = k01(a, M.seg2 + 0.05, M.voce4 + 0.4);
  const bx = 800, by = 832 + 66 * senta, bs = 1.38, mD: [number, number] = [lerp(112, 80, solta), lerp(-258, -112, solta)];
  const hx = bx + (mD[0] + 8) * bs, hy = by + mD[1] * bs, puxa = 1 - solta;
  const px = lerp(1010, hx, puxa), py = lerp(792, hy, puxa);
  return <V>
    <Ceu32 a={a} y={1040} quente />
    <Luz x={1420} y={420} rx={520} ry={520} />
    <g filter="url(#t2)">
      <Ps id="p5y" a={a} k={2} x={1500} y={1530} s={3.4} {...JESUS2} expr={a > M.eleg ? "sorri" : "calmo"} vira={-0.55} incl={-5} maoE={[-30, -100]} maoD={[60, -100]} />
      <Maos x={800} y={830} s={1.25} a={0} ab={290} />
      {/* o pano: estendido nas palmas; a pontinha sobe até a mão dela */}
      <path d="M250 786 Q330 752 470 776 Q640 800 800 782 Q980 762 1100 786 Q1220 760 1350 782 Q1392 830 1330 868 Q1290 846 1240 876 Q1180 852 1110 884 Q960 858 800 888 Q640 860 500 884 Q420 852 360 874 Q316 846 270 866 Q214 828 250 786 Z" fill="#e2806a" {...J} strokeWidth={7} />
      <path d="M300 812 Q560 842 800 820 Q1060 800 1320 822" fill="none" stroke="#fbeed4" strokeWidth={13} strokeLinecap="round" />
      <g transform="translate(440 798) scale(0.95)"><Casinha /></g>
      <g transform="translate(610 804) scale(0.85)"><Contas /></g>
      <Ps id="p5y1" a={a} k={5} x={1110} y={808} s={0.78} {...CRIANCA2} expr="sorri" maoE={[-86, -200 - 14 * s_(a * 8)]} maoD={[66, -128]} />
      <Ps id="p5y2" a={a} k={6} x={1215} y={808} s={0.66} {...CRIANCA2} tunica="#8fc0a9" cabelo="#a35c30" expr="sorri" maoD={[86, -200 + 14 * s_(a * 8)]} />
      <Bia id="p5y3" a={a} k={3} x={bx} y={by} s={bs} expr={a > M.voce4 - 0.15 ? "sorri" : a > M.seg2 ? "olhos-fechados" : "triste"} incl={lerp(3 * s_(a * 8), 6, senta)} maoE={[lerp(-90, -44, senta), lerp(-160, -112, senta)]} maoD={mD} />
      {/* a saia dobrada quando ela senta */}
      {senta > 0.05 && <g transform={`translate(${bx} 838) scale(${senta})`}><path d="M-128 24 Q-132 -44 -60 -42 Q0 -18 60 -42 Q132 -44 128 24 Q0 50 -128 24 Z" fill="#6fab8a" {...J} strokeWidth={6} />{[-84, 84].map((x) => <ellipse key={x} cx={x} cy={22} rx={28} ry={16} fill="#ecbd96" {...J} />)}</g>}
      <path d={`M930 790 Q${lerp(1000, px - 20, 0.8)} ${lerp(790, py + 70, puxa)} ${px} ${py - 10} Q${px + 22} ${py - 6} ${px + 16} ${py + 14} Q${lerp(1050, px + 40, puxa)} ${lerp(796, py + 110, puxa)} 1080 796 Z`} fill="#e2806a" {...J} strokeWidth={6} />
      <path d={`M1020 790 Q${lerp(1030, px + 6, 0.8)} ${lerp(786, py + 80, puxa)} ${px + 4} ${py + 6}`} fill="none" stroke="#fbeed4" strokeWidth={11} strokeLinecap="round" />
      {puxa > 0.5 && <circle cx={hx - 3} cy={hy + 1} r={15 * bs * 0.8} fill="#ecbd96" {...J} />}
      {sopro > 0 && sopro < 1 && <g transform={`translate(${bx - 80 - 110 * sopro} ${by - 262 * bs + 10 * sopro}) scale(${0.6 + sopro})`} opacity={1 - sopro * sopro}><path d="M-46 8 C-70 8 -72 -22 -46 -24 C-44 -48 -6 -52 6 -30 C34 -44 58 -16 40 0 C54 20 20 32 6 18 C-10 34 -44 30 -46 8 Z" fill="#fffaf0" {...J} /></g>}
      <Ov id="p5y4" a={a} k={1} x={318} y={806 + 20 * senta} s={1.02} expr={a > M.seg2 ? "doce" : "surpresa"} vira={0.7} olho={[20, -6]} maoE={[-60, -90]} maoD={[104, -176]} />
    </g>
    <Brilhos a={a} pts={a > M.eleg ? [[240, 420, 34], [1110, 300, 38], [1810, 200, 30]] : []} />
  </V>;
};

export const PLANOS_5: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 540), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c4 },
  { de: C.p5, cam: push(1.02, 1.07, 940, 580, 1000, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 1150, 600), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1200, 560), cena: c7 },
  { de: C.p8, cam: push(1.02, 1.07, 960, 560, 1050, 580), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 960, 600), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1100, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.08, 960, 540, 1300, 640), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 520), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1200, 480), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 520), tremor: (a) => tremor(a, [M.sil + 0.02], 14, 0.32), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: c15 },
  { de: C.p16, cam: push(1.02, 1.07, 960, 560, 900, 560), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 960, 520), cena: c17 },
  // começa colado na mão dela segurando a pontinha e abre até mostrar as mãos
  { de: C.p18, cam: (a) => { const u = suave(a, M.pont + 0.15, M.eleg + 0.15), z = lerp(lerp(2.2, 2.32, k01(a, C.p18, M.pont + 0.15)), 1, u); return [z + 0.025 * k01(a, M.eleg + 0.15, INI.i4), lerp(900, 960, u), lerp(530, 540, u)]; }, cena: c18 },
];
export const APOIO_5: Ap[] = [
  { t: M.seg - 0.05, txt: "O MUNDO NAS *MÃOS DELE*", ate: C.p2 - 0.1 },
  { t: M.pela - 0.05, txt: "PELA *PALAVRA* DELE", ate: M.todas2 - 0.15 },
  { t: M.ninguem - 0.05, txt: "NINGUÉM *ACORDOU* O SOL", ate: C.p6 - 0.1 },
  { t: M.mandar - 0.05, txt: "VOCÊ NEM PRECISOU *MANDAR*", ate: C.p9 - 0.1 },
  { t: M.vent - 0.05, txt: "VEIO UMA *VENTANIA*", ate: C.p11 - 0.1 },
  { t: M.dorm - 0.05, txt: "DORMINDO *TRANQUILO*", ate: C.p12 - 0.08 },
  { t: M.falou - 0.05, txt: "E ELE *FALOU* COM O VENTO", ate: C.p14 - 0.05 },
  { t: M.liso - 0.05, txt: "O MAR FICOU *LISO*", ate: T.I3g - 0.15 },
  { t: M.casa - 0.3, txt: "A CASA, AS CONTAS, *OS FILHOS?*", ate: C.p18 - 0.05 },
  { t: M.pont - 0.05, txt: "SÓ UMA *PONTINHA*", ate: M.eleg - 0.1 },
  { t: M.eleg, txt: "ELE TÁ SEGURANDO *VOCÊ*", ate: INI.i4 - 0.1 },
];
export const SFX_5: Sfx[] = [
  { t: M.seg - 0.1, sfx: "coral_brilho", forca: 0.4 }, { t: C.p2, sfx: "pagina", forca: 0.45 }, { t: M.sust, sfx: "marca_texto", forca: 0.4 },
  ...[M.todas, M.coisas, M.pela, M.pal, M.dele].map((t) => ({ t, sfx: "pop", forca: 0.4 })), { t: M.todas2, sfx: "ding", forca: 0.45 },
  { t: M.nasceu, sfx: "passaros", forca: 0.4 }, { t: M.ninguem, sfx: "sino", forca: 0.3 }, { t: M.ele, sfx: "boing", forca: 0.35 },
  { t: M.cor, sfx: "coracao", forca: 0.45 }, { t: M.vezes, sfx: "ding", forca: 0.45 }, { t: M.mandar, sfx: "risadinha", forca: 0.3 },
  { t: C.p9, sfx: "whoosh", forca: 0.45 }, { t: M.vent, sfx: "vento_seco", forca: 0.55 }, { t: M.tir, sfx: "gota", forca: 0.45 }, { t: C.p11, sfx: "pano", forca: 0.35 }, { t: M.senhor - 0.1, sfx: "pop", forca: 0.4 },
  { t: M.falou, sfx: "whoosh", forca: 0.4 }, { t: M.sil, sfx: "impacto_luz", forca: 0.6 }, { t: M.liso, sfx: "gota", forca: 0.5 }, { t: M.liso + 0.1, sfx: "luz", forca: 0.3 },
  { t: M.casa, sfx: "tum", forca: 0.4 }, { t: M.contas, sfx: "tum", forca: 0.45 }, { t: M.filhos, sfx: "tum", forca: 0.5 }, { t: M.pont + 0.2, sfx: "luz_passa", forca: 0.4 }, { t: M.eleg, sfx: "coral_brilho", forca: 0.45 }, { t: M.seg2 + 0.1, sfx: "pano", forca: 0.35 },
];
