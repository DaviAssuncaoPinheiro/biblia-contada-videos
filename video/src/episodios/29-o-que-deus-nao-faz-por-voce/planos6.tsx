// Ep. 29 — PARTE 6: item 4, SUA PORTA (I4–I4h, com J2). O golpe emocional: tudo de tarde dourada, rosto grande, sem pressa.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { Igrejinha } from "../27-nao-vai-existir-no-ceu/kit27";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Folha26, FundoRaios, J27, JESUS2, Lupa26, Mesa, Placa, PortaVelha, RAFA } from "./kit29";
import { BiaSentada, Casa, JesusPorta, Macaneta, Mato, Museu, Tarde, Teia, Toc, zoom } from "./elenco6";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  quadro: w("I4", "quadro"), pintor: w("I4b", "pintor"), porta: w("I4b", "porta"), mato: w("I4b", "mato"), falta: w("I4b", "falta"), coisa: w("I4b", "coisa"), mac: w("I4b", "maçaneta"),
  erro: w("I4c", "Não"), dentro: w("I4c", "dentro"), quatro: w("I4d", "Quatro"), arr: w("I4d", "arrombar"),
  eis: w("J2", "Eis"), porta1: w("J2", "porta"), bato: w("J2", "bato"), se: w("J2", "Se"), ouvir: w("J2", "ouvir"), abrir: w("J2", "abrir"), entro: w("J2", "entro"), janto: w("J2", "janto"),
  sabe: w("I4f", "sabe"), igreja: w("I4f", "igreja"), cheia: w("I4f", "Cheia"), deixou: w("I4f", "deixou"), fora: w("I4f", "fora"),
  voce: w("I4g", "você"), desistiu: w("I4g", "desistiu"), faz: w("I4g", "Faz"), fechada: w("I4g", "fechada"),
  le: w("I4h", "Lê"), nao: w("I4h", "Não"), bati: w("I4h", "bati"), escrito2: w("I4h", "Tá", 2), bato2: w("I4h", "bato"), ele: w("I4h", "Ele"), ai: w("I4h", "aí"),
};
const C = {
  p2: D(T.I4b - 0.08), p3: D(M.porta - 0.35), p4: D(M.falta - 0.08), p5: D(M.mac - 0.1), p6: D(M.dentro - 1.75), p7: D(T.I4d - 0.08), p8: D(T.I4e - 0.08),
  p9: D(M.eis - 0.06), p10: D(M.se - 0.08), p11: D(M.abrir - 0.1), p12: D(M.entro - 0.12), p13: D(T.I4f - 0.06), p14: D(M.cheia - 0.08), p15: D(M.deixou - 0.12),
  p16: D(T.I4g - 0.08), p17: D(M.faz - 0.08), p18: D(T.I4h - 0.06), p19: D(M.bati - 0.25), p20: D(M.escrito2 - 0.02), p21: D(M.ele - 0.14),
};
/** quanto a mão encosta na porta (0..1) em cada toque */
const toque = (a: number, ts: number[]) => Math.min(1, ts.reduce((z, t) => z + Math.exp(-(((a - t) / 0.11) ** 2)), 0));
const Boina: React.FC = () => <g><path d="M-78 -8 C-96 -58 -40 -84 10 -78 C74 -72 98 -34 74 -8 C30 8 -34 8 -78 -8 Z" fill="#c8392b" {...J27} strokeWidth={5} /><path d="M6 -78 q4 -16 14 -20" stroke={L} strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
const Fone: React.FC = () => <g><rect x={-22} y={-34} width={44} height={76} rx={10} fill="#5f9aa8" {...J27} />{[-12, 2, 16].map((y) => <path key={y} d={`M-10 ${y} L10 ${y}`} stroke={L} strokeWidth={4} strokeLinecap="round" />)}<circle cy={30} r={5} fill="#f6c945" /></g>;
const boina = (x: number, y: number, s: number, rot = -6) => <g transform={`translate(${x} ${y - 268 * s}) rotate(${rot}) scale(${s * 0.85})`}><Boina /></g>;

// ---------------------------------------------------------------- P1 — o quadro no museu
const c1 = (a: number) => <V><Museu a={a} id="s1" bate={abs(s_(a * 5)) * k01(a, M.quadro - 0.6, M.quadro)} />
  <g filter="url(#t2)"><Ov id="s1o" a={a} k={1} x={lerp(150, 280, suave(a, INI.i4, M.quadro))} y={1210} s={2.3} expr={a > M.quadro - 0.2 ? "surpresa" : "feliz"} vira={0.6} olho={[22, -12]} incl={4 + 2 * s_(a * 2.4)} passo={a < M.quadro ? s_(a * 8) * 0.5 : 0} maoE={[-40, -110]} maoD={[94, -168]} objE={<Fone />} />
    {boina(lerp(150, 280, suave(a, INI.i4, M.quadro)), 1210, 2.3)}</g>
</V>;
// ---------------------------------------------------------------- P2 — o pintor pintou Jesus batendo
const c2 = (a: number) => <V><g transform={zoom(1.55, 1100, 560, 1060, 570)}><Museu a={a} id="s2" bate={abs(s_((a - M.pintor) * 6)) } /></g>
  <g filter="url(#t2)"><Ov id="s2o" a={a} k={1} x={270} y={1240} s={2.35} expr="doce" vira={0.6} olho={[20, -10]} incl={3 + 3 * s_(a * 2.2)} maoE={[-52, -96]} maoD={[104, -168]} />
    <g transform={`translate(${270 + 104 * 2.35 + 100} ${1240 - 168 * 2.35 - 40 + 14 * s_(a * 3)}) scale(-1 1)`}><Lupa26 s={0.55} /></g>{boina(270, 1240, 2.35)}</g>
</V>;
// ---------------------------------------------------------------- P3 — porta velha cheia de mato: a lupa percorre
const c3 = (a: number) => { const u = suave(a, C.p3, C.p4), px = lerp(820, 1330, u), py = lerp(330, 840, u) + 30 * s_(u * 8); return <V>
  <g transform={zoom(2.4, 928, 590, 1100, 560)}><Museu a={a} id="s3" /></g>
  <g filter="url(#t2)"><Ov id="s3o" a={a} k={1} x={300} y={1270} s={2.5} expr={a > M.mato - 0.1 ? "surpresa" : "doce"} vira={0.7} olho={[22, lerp(-16, 10, u)]} maoE={[-56, -96]} maoD={[108, -150]} />{boina(300, 1270, 2.5)}
    <g transform={`translate(${px} ${py})`}><Lupa26 s={1.05} rot={6 * s_(a * 3)} /></g></g>
</V>; };
// ---------------------------------------------------------------- P4 — falta uma coisa: o lugar da maçaneta pulsa
const c4 = (a: number) => { const al = k01(a, M.falta, M.coisa) * (0.75 + 0.25 * s_(a * 9)); return <V>
  <g transform={zoom(3.1, 1034, 602, 1180, 520)}><Museu a={a} id="s4" alvo={al} /></g>
  <g filter="url(#t2)"><Ov id="s4o" a={a} k={1} x={360} y={1290} s={2.7} expr="surpresa" vira={0.7} olho={[22, -12]} incl={8} maoE={[-52, -92]} maoD={[118, -176 + 4 * s_(a * 8)]} />{boina(360, 1290, 2.7, 2)}</g>
  <Brilhos a={a} pts={[[1300, 380, 30], [1010, 700, 24]]} />
</V>; };
// ---------------------------------------------------------------- P5 — a maçaneta: ela tira uma do bolso e olha a mão
const c5 = (a: number) => { const t = suave(a, C.p5 + 0.05, M.mac + 0.45), mx = lerp(64, 124, t), my = lerp(-90, -168, t); return <V>
  <g transform={zoom(1.55, 1060, 560, 1200, 570)}><Museu a={a} id="s5" alvo={1} /></g>
  <g filter="url(#t2)"><Ov id="s5o" a={a} k={1} x={430} y={1290} s={3.05} expr={a > M.erro - 0.1 ? "surpresa" : "doce"} vira={0.55} olho={a > M.erro - 0.1 ? [8, -4] : [20, 2]} incl={a > M.erro ? -9 + 3 * s_(a * 3) : 6} maoE={[-56, -92]} maoD={[mx, my]} />{boina(430, 1290, 3.05)}
    <g transform={`translate(${430 + mx * 3.05 + 12} ${1290 + my * 3.05 - 52})`}><Macaneta s={1.7 * salta(a, C.p5 + 0.1, 0.3)} rot={6 * s_(a * 4)} /></g></g>
  <Placa x={1400} y={150} w={820} rot={-1.6} linhas={[["NÃO FOI *ERRO*", 112]]} s={salta(a, M.erro + 0.05, 0.28)} />
</V>; };
// ---------------------------------------------------------------- P6 — atravessa o quadro: a maçaneta fica do lado de dentro
const VIRA = C.p6 + 0.5;
const c6 = (a: number) => {
  if (a < VIRA) { const q = Easing.in(Easing.cubic)(k01(a, C.p6, VIRA)), S = lerp(1.55, 6.5, q); return <V><g transform={zoom(S, lerp(1060, 928, q), lerp(560, 560, q), lerp(1200, 960, q), 560)}><Museu a={a} id="s6q" /></g><rect x={-200} y={-200} width={2320} height={1480} fill="#fff3c4" opacity={k01(a, VIRA - 0.2, VIRA)} /></V>; }
  const p = pulso(a, [M.dentro], 3);
  return <V><Casa a={a} />
    <g filter="url(#t2)"><ellipse cx={950} cy={1055} rx={420} ry={46} fill="#d8604a" {...J27} /><ellipse cx={950} cy={1055} rx={320} ry={30} fill="none" stroke="#fffaf0" strokeWidth={7} /><g transform="translate(1700 1020)"><path d="M-90 -170 L90 -170 M-64 -170 L-80 0 M64 -170 L80 0" stroke={L} strokeWidth={22} strokeLinecap="round" /><path d="M-64 -170 L-80 0 M64 -170 L80 0" stroke="#a86b3c" strokeWidth={11} strokeLinecap="round" /><path d="M-40 -180 Q-66 -250 -26 -280 L26 -280 Q66 -250 40 -180 Z" fill="#7fb6cf" {...J27} />{[[-44, -350, "#e2705a"], [0, -384, "#f6c945"], [46, -346, "#eaa48c"]].map(([x, y, c], i) => <g key={i}><path d={`M0 -280 L${x} ${y}`} stroke="#6b9150" strokeWidth={9} /><circle cx={(x as number) + 4 * s_(a * 2 + i)} cy={y as number} r={24} fill={c as string} {...J27} /><circle cx={(x as number) + 4 * s_(a * 2 + i)} cy={y as number} r={8} fill="#fffaf0" /></g>)}</g><g transform="translate(940 1010)"><PortaVelha s={1.2} dentro macaneta a={a} /></g>
      <g transform={`translate(1115 602) scale(${1.25 + 0.3 * p + 0.05 * s_(a * 6)})`}><Macaneta /></g>
      <Ov id="s6o" a={a} k={1} x={360} y={1210} s={2.5} expr={a > M.dentro - 0.2 ? "feliz" : "surpresa"} vira={0.6} olho={[22, -10]} maoE={[-54, -96]} maoD={[116, -178 + 3 * s_(a * 7)]} /></g>
    <Brilhos a={a} pts={[[1210, 520, 34], [1040, 690, 26], [1230, 700, 20]]} />
    <rect x={-200} y={-200} width={2320} height={1480} fill="#fff3c4" opacity={1 - k01(a, VIRA, VIRA + 0.35)} />
    <Placa x={1450} y={150} w={860} rot={1.4} linhas={[["SÓ POR *DENTRO*", 112]]} s={salta(a, M.dentro - 0.45, 0.28)} />
  </V>;
};
// ---------------------------------------------------------------- P7 — ele não arromba: a mão para no ar
const c7 = (a: number) => { const vai = suave(a, C.p7 + 0.2, M.arr - 0.2), volta = suave(a, M.arr + 0.35, M.arr + 1.0); return <V>
  <Tarde id="s7" a={a} />
  <g filter="url(#t2)"><g transform="translate(720 1030)"><PortaVelha s={1.18} a={a} /></g>
    <JesusPorta id="s7j" a={a} x={1390} y={1280} s={2.65} expr={a > M.arr + 0.5 ? "sorri" : "calmo"} recuo={1 - vai + 0.55 * volta} incl={-2 - 4 * volta} />
    <Ov id="s7o" a={a} k={1} x={250} y={1240} s={2.2} expr={a > M.arr + 0.4 ? "doce" : "surpresa"} vira={0.6} olho={[22, -12]} incl={4} maoE={[-20, -116]} maoD={[22, -116]} /></g>
  <Placa x={1390} y={150} w={960} rot={-1.2} linhas={[["ELE *NÃO ARROMBA*", 108]]} s={salta(a, M.arr - 0.05, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P8 — Apocalipse 3:20
const c8 = (a: number) => { const ent = Easing.out(Easing.back(1.05))(k01(a, C.p8, C.p8 + 0.45)); return <V>
  <FundoRaios a={a} cx={1230} cy={620} /><ellipse cx={1230} cy={620} rx={900} ry={620} fill="#ffe9a0" opacity={0.6} filter="url(#bri2)" />
  <g transform={`translate(1250 ${lerp(1550, 642, ent)})`}><Folha26 titulo="APOCALIPSE 3:20" linhas={[{ txt: "EIS QUE ESTOU", tam: 122 }, { txt: "*À PORTA*", tam: 180, m: suave(a, M.eis - 0.8, M.eis - 0.1) }]} h={740} w={1080} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="s8o" a={a} k={2} x={340} y={1250} s={2.8} expr="doce" vira={0.5} olho={[18, -6]} incl={3 + 2 * s_(a * 2.4)} maoE={[-56, -92]} maoD={[108, -168 + 4 * s_(a * 3)]} /></g>
</V>; };
// ---------------------------------------------------------------- P9 — "eis que estou à porta, e bato": três toques devagar
const BATE9 = [M.porta1, M.bato, M.bato + 0.62];
const c9 = (a: number) => { const k = toque(a, BATE9); return <V>
  <Tarde id="s9" a={a} />
  <g filter="url(#t2)"><g transform="translate(660 1100)"><PortaVelha s={1.3} a={a} /></g>
    <JesusPorta id="s9j" a={a} x={1370} y={1360} s={3.05} alto={24} toca={k} expr={a < M.bato + 0.35 ? "fala" : "sorri"} boca={boca(a, "J2")} />
    <Ov id="s9o" a={a} k={1} x={220} y={1240} s={2.1} expr="doce" vira={0.6} olho={[22, -14]} incl={6 + 6 * k} maoE={[-50, -90]} maoD={[86, -196]} /></g>
  <Toc x={950} y={700} k={k} />
</V>; };
// ---------------------------------------------------------------- P10 — close: "se alguém ouvir a minha voz"
const c10 = (a: number) => <V>
  <Tarde id="s10" a={a} /><ellipse cx={1260} cy={500} rx={700} ry={600} fill="#fff3c4" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)"><JesusPorta id="s10j" a={a} x={1260} y={1850} s={4.5} expr="fala" boca={boca(a, "J2")} incl={-3 + 2 * s_(a * 1.6)} />
    <Ov id="s10o" a={a} k={1} x={350} y={1260} s={2.6} expr={a > M.ouvir + 0.3 ? "feliz" : "doce"} vira={0.6} olho={[22, -16]} incl={-10 * suave(a, M.ouvir - 0.3, M.ouvir + 0.2)} maoE={[-56, -96]} maoD={[92, -214]} /></g>
  <Brilhos a={a} pts={[[780, 260, 26], [1730, 330, 32]]} />
</V>;
// ---------------------------------------------------------------- P11 — "e abrir a porta": a fresta de luz
const c11 = (a: number) => { const ab = 0.34 * suave(a, M.abrir - 0.05, M.abrir + 0.75); return <V>
  <Tarde id="s11" a={a} />
  <g filter="url(#t2)"><g transform="translate(780 1120)"><PortaVelha s={1.42} abre={ab} a={a} /></g></g>
  <path d={`M${1064 - 300 * ab} 260 L1064 260 L${1300 + 800 * ab} 1300 L${700 - 200 * ab} 1300 Z`} fill="#fffbe6" opacity={ab * 1.7} filter="url(#bri2)" />
  <g filter="url(#t2)"><JesusPorta id="s11j" a={a} x={1500} y={1370} s={3.05} alto={30} recuo={0.5} expr="sorri" />
    <Ov id="s11o" a={a} k={1} x={230} y={1250} s={2.2} expr={ab > 0.05 ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} pulo={ab > 0.1 ? 9 * abs(s_(a * 9)) : 0} maoE={[-50, -96]} maoD={[90, -184]} /></g>
</V>; };
// ---------------------------------------------------------------- P12 — "eu entro, e janto com ele": a mesa posta
const Prato: React.FC<{ x: number }> = ({ x }) => <g transform={`translate(${x} 790)`}><ellipse rx={130} ry={34} fill="#fffaf0" {...J27} strokeWidth={6} /><ellipse rx={82} ry={20} fill="none" stroke="#7fb6cf" strokeWidth={6} /></g>;
const c12 = (a: number) => { const e = salta(a, M.janto - 0.1, 0.4); return <V>
  <Casa a={a} janela={false} /><ellipse cx={1020} cy={520} rx={800} ry={560} fill="#fff3c4" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="s12r" a={a} k={3} x={620} y={1240} s={2.55} {...RAFA} expr={a > M.janto ? "sorri" : "espanto"} vira={0.5} olho={[14, 0]} incl={3} maoE={[-46, -148]} maoD={[80, -170]} />
    <Ps id="s12j" a={a} k={0} x={1420} y={1260} s={2.65} {...JESUS2} expr="sorri" vira={-0.5} olho={[-12, 0]} incl={-4 + 2 * s_(a * 2)} maoE={[-96, -170]} maoD={[54, -150]} />
    <Mesa x0={330} x1={1740} y0={800} cor="#d8604a" />
    <Prato x={700} /><Prato x={1300} />
    <g transform={`translate(1010 ${lerp(640, 768, e)}) scale(${1.15})`}><path d="M-100 20 C-112 -52 112 -52 100 20 C60 40 -60 40 -100 20 Z" fill="#e0a65c" {...J27} strokeWidth={6} /><path d="M-46 -24 q14 20 4 40 M6 -30 q14 20 4 44 M52 -22 q12 16 4 34" stroke="#b9793f" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
    {[-1, 1].map((l) => <path key={l} d={`M${1010 + l * 26} ${690} q${16 * s_(a * 3 + l)} -40 0 -74 q${-14 * s_(a * 3 + l)} -30 4 -58`} stroke="#fffaf0" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} />)}
    <Ov id="s12o" a={a} k={1} x={190} y={1220} s={2.1} expr="ri" vira={0.6} olho={[22, -6]} incl={5 + 3 * s_(a * 4)} maoE={[-52, -96]} maoD={[100, -150]} /></g>
  <Brilhos a={a} pts={[[1010, 420, 34], [820, 520, 22], [1200, 500, 24]]} />
</V>; };
// ---------------------------------------------------------------- P13 — a câmera sobe: a porta é de uma IGREJINHA
const Nota: React.FC<{ x: number; y: number; a: number; i: number; s?: number }> = ({ x, y, a, i, s = 1 }) => { const t = (a * 0.6 + i * 0.31) % 1; return <g transform={`translate(${x + 24 * s_(t * 6 + i)} ${y - 160 * t}) scale(${s})`} opacity={Math.min(1, 3 - 3 * t)}><path d="M0 0 L0 -52 q22 4 22 24" stroke={L} strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={-11} cy={2} rx={15} ry={11} fill={L} /></g>; };
const BATE13 = [M.sabe + 0.2, M.sabe + 0.75, M.igreja + 0.3];
const c13 = (a: number) => { const k = toque(a, BATE13); return <V>
  <Tarde id="s13" a={a} />
  <g filter="url(#t2)"><g transform="translate(820 1040)"><Igrejinha s={1.14} sino={14 * s_(a * 4)} /></g>
    {[-1, 1].map((l) => <g key={l} transform={`translate(${820 + l * 217} 935)`}>{[[-18, "#6fab8a", "#2f2018"], [20, "#7f9fc4", "#a5643a"]].map(([x, c, h], i) => <g key={i} transform={`translate(${x} ${-4 * abs(s_(a * 5 + i + l))})`}><path d="M-24 0 Q-24 -38 0 -38 Q24 -38 24 0 Z" fill={c as string} stroke={L} strokeWidth={3.4} /><circle cy={-58} r={23} fill="#ecbd96" stroke={L} strokeWidth={3.4} /><path d="M-23 -62 Q-20 -90 0 -86 Q22 -88 23 -62 Q0 -76 -23 -62 Z" fill={h as string} stroke={L} strokeWidth={3} /><circle cx={-8} cy={-58} r={3.4} fill={L} /><circle cx={8} cy={-58} r={3.4} fill={L} /><circle cy={-45} r={6} fill="#7a3327" /></g>)}</g>)}
    <JesusPorta id="s13j" a={a} x={1032} y={1052} s={1.14} toca={k} />
    <Ov id="s13o" a={a} k={1} x={300} y={1150} s={1.55} expr={a > M.igreja - 0.2 ? "surpresa" : "doce"} vira={0.6} olho={[22, -8]} maoE={[-50, -96]} maoD={[96, -176]} /></g>
  {[0, 1, 2].map((i) => <Nota key={i} x={560 + i * 250} y={620 - (i % 2) * 90} a={a} i={i} />)}
  <Toc x={880} y={808} k={k} s={0.45} />
</V>; };
// ---------------------------------------------------------------- P14/P15 — lá dentro cantando; só a ovelha percebe
const Cantor: React.FC<{ id: string; a: number; x: number; i: number; tun: string; mulher?: boolean; cab: string; y?: number }> = ({ id, a, x, i, tun, mulher, cab, y = 1250 }) => <Ps id={id} a={a} k={i} x={x} y={y} s={2.15} tunica={tun} faixa={null} mulher={mulher} cabelo={cab} cabeloTipo={mulher ? "longo" : "curto"} expr={s_(a * 7 + i * 2) > -0.3 ? "clama" : "sorri"} incl={6 * s_(a * 3 + i)} maoE={[-62, -250 - 16 * s_(a * 3 + i)]} maoD={[62, -250 + 16 * s_(a * 3 + i)]} />;
const dentroIgreja = (a: number, para: number, id: string) => { const k = toque(a, [M.deixou + 0.15, M.fora + 0.1]); return <>
  <rect x={-600} y={-400} width={3120} height={1800} fill="#f4e3c2" />{[120, 520, 920].map((x) => <path key={x} d={`M${x - 90} 600 L${x - 90} 250 Q${x} 110 ${x + 90} 250 L${x + 90} 600 Z`} fill="#ffdf94" {...J27} strokeWidth={7} />)}
  <rect x={-600} y={980} width={3120} height={420} fill="#c98f5a" />
  <clipPath id={`${id}jan`}><path d="M1190 960 L1190 360 Q1190 80 1520 80 Q1850 80 1850 360 L1850 960 Z" /></clipPath>
  <g clipPath={`url(#${id}jan)`}><g transform="translate(0 -20)"><Tarde id={`${id}t`} a={a} /></g><g filter="url(#t2)"><JesusPorta id={`${id}j`} a={a} x={1560} y={1240} s={2.4} toca={k} expr={para > 0.5 ? "sorri" : "calmo"} /></g></g>
  <path d="M1190 960 L1190 360 Q1190 80 1520 80 Q1850 80 1850 360 L1850 960 Z" fill="none" stroke={L} strokeWidth={40} /><path d="M1190 960 L1190 360 Q1190 80 1520 80 Q1850 80 1850 360 L1850 960 Z" fill="none" stroke="#a8683a" strokeWidth={26} /><path d="M1150 965 L1890 965" stroke={L} strokeWidth={40} strokeLinecap="round" /><path d="M1150 965 L1890 965" stroke="#a8683a" strokeWidth={26} strokeLinecap="round" />
  <g filter="url(#t2)"><Cantor id={`${id}a`} a={a} x={170} i={1} tun="#7f9fc4" cab="#2f2018" /><Cantor id={`${id}b`} a={a} x={470} i={2} tun="#d08a5a" mulher cab="#4a2f1e" y={1290} /><Cantor id={`${id}c`} a={a} x={760} i={3} tun="#8fb0a6" cab="#8a6a4a" />
    <Ov id={`${id}o`} a={a} k={1} x={1080} y={1230} s={2.2} expr={para > 0.5 ? "surpresa" : s_(a * 8) > 0 ? "fala" : "ri"} boca={1} vira={lerp(-0.2, 0.75, para)} olho={[lerp(-6, 22, para), -6]} incl={lerp(8 * s_(a * 3.5), 4, para)} pulo={(1 - para) * 10 * abs(s_(a * 5))} maoE={[-70, lerp(-170, -92, para)]} maoD={[lerp(70, 92, para), -170]} /></g>
  {[0, 1, 2, 3].map((i) => <Nota key={i} x={190 + i * 230} y={560 - (i % 2) * 60} a={a} i={i} s={1.3} />)}
</>; };
const c14 = (a: number) => <V>{dentroIgreja(a, 0, "s14")}</V>;
const c15 = (a: number) => <V>{dentroIgreja(a, suave(a, C.p15 + 0.15, C.p15 + 0.55), "s15")}</V>;
// ---------------------------------------------------------------- P16 — Bia sentada de costas pra porta
const c16 = (a: number) => <V>
  <Casa a={a} />
  <g filter="url(#t2)"><g transform="translate(1010 1010)"><PortaVelha s={1.22} dentro macaneta a={a} /></g>
    <g transform="translate(1300 270)"><Teia a={a} s={1.15} /></g><Mato x={730} y={1012} a={a} /><Mato x={1300} y={1012} a={a} s={0.8} />
    <BiaSentada id="s16b" a={a} x={1010} y={1055} s={2.3} expr="triste" incl={9 + 2 * s_(a * 1.3)} olho={[-6, 14]} />
    <Ov id="s16o" a={a} k={1} x={430} y={1085} s={2.05} sentada expr="triste" vira={0.6} olho={[20, 4]} incl={lerp(0, 9, suave(a, M.desistiu - 0.4, M.desistiu + 0.3))} maoE={[-52, -76]} maoD={[86, -96]} /></g>
</V>;
// ---------------------------------------------------------------- P17 — close: faz tempo demais
const c17 = (a: number) => <V>
  <Casa a={a} janela={false} />
  <g filter="url(#t2)"><g transform="translate(1100 1600)"><PortaVelha s={2.1} dentro a={a} /></g><g transform="translate(1840 -10)"><Teia a={a} s={1.6} /></g></g>
  <ellipse cx={1100} cy={500} rx={520} ry={430} fill="#fff1b8" opacity={0.6} filter="url(#bri2)" />
  <g filter="url(#t2)"><BiaSentada id="s17b" a={a} x={1150} y={1420} s={4.1} expr="chora" incl={8} olho={[-6, 12]} lagrima={k01(a, M.faz + 0.3, M.fechada + 0.5)} />
    <Ov id="s17o" a={a} k={1} x={330} y={1270} s={2.5} expr="triste" lagrima={k01(a, M.fechada, M.fechada + 0.8)} vira={0.6} olho={[22, 0]} incl={10} maoE={[-52, -96]} maoD={[lerp(60, 118, suave(a, M.faz + 0.4, M.fechada)), -128]} /></g>
</V>;
// ---------------------------------------------------------------- P18 — lê de novo
const c18 = (a: number) => { const u = suave(a, M.le, M.nao + 0.5); return <V>
  <FundoRaios a={a} cx={1200} cy={620} /><ellipse cx={1200} cy={620} rx={900} ry={620} fill="#ffe9a0" opacity={0.55} filter="url(#bri2)" />
  <g transform="translate(1230 642)"><Folha26 titulo="APOCALIPSE 3:20" linhas={[{ txt: "EIS QUE ESTOU", tam: 122 }, { txt: "À PORTA,", tam: 140 }, { txt: "E ...", tam: 160, m: suave(a, M.nao, M.nao + 0.5) }]} h={760} w={1080} rot={-1} /></g>
  <g filter="url(#t2)"><g transform={`translate(${lerp(850, 1400, u)} ${lerp(590, 900, u)})`}><Lupa26 s={0.95} rot={4 * s_(a * 3)} /></g>
    <Ov id="s18o" a={a} k={2} x={330} y={1250} s={2.75} expr={a > M.nao ? "surpresa" : "doce"} vira={0.6} olho={[20, lerp(-8, 8, u)]} incl={4} maoE={[-56, -92]} maoD={[116, -150]} /></g>
</V>; };
// ---------------------------------------------------------------- P19 — não está escrito "eu bati"
const c19 = (a: number) => { const r = suave(a, M.bati + 0.35, M.bati + 0.75); return <V>
  <FundoRaios a={a} cx={1180} cy={540} /><ellipse cx={1180} cy={560} rx={880} ry={600} fill="#fff1b8" opacity={0.6} filter="url(#bri2)" />
  <Placa x={1240} y={540} w={1120} rot={-2} linhas={[["EU BATI", 250]]} s={salta(a, C.p19 + 0.05, 0.3)} />
  {r > 0 && <g fill="none" strokeLinecap="round"><path d={`M740 590 L${740 + 1000 * r} ${590 - 100 * r}`} stroke={L} strokeWidth={50} /><path d={`M740 590 L${740 + 1000 * r} ${590 - 100 * r}`} stroke="#d8392b" strokeWidth={32} /></g>}
  <g filter="url(#t2)"><Ov id="s19o" a={a} k={2} x={340} y={1260} s={2.7} expr={r > 0.5 ? "firme" : "doce"} vira={0.5} olho={[18, -8]} incl={r > 0.5 ? 6 * s_(a * 9) * (1 - k01(a, M.bati + 0.8, M.bati + 1.3)) : 3} maoE={[-56, -92]} maoD={[lerp(70, 112, r), lerp(-130, -196, r)]} /></g>
</V>; };
// ---------------------------------------------------------------- P20 — tá escrito: EU BATO (ele ainda está lá)
const c20 = (a: number) => { const k = toque(a, [M.bato2 + 0.05, M.bato2 + 0.55]); return <V>
  <Tarde id="s20" a={a} />
  <g filter="url(#t2)"><g transform="translate(560 1130)"><PortaVelha s={1.32} a={a} /></g>
    <JesusPorta id="s20j" a={a} x={1280} y={1440} s={3.15} alto={72} toca={k} folhas expr="sorri" />
    <Ov id="s20o" a={a} k={1} x={200} y={1240} s={2.05} expr={a > M.bato2 ? "ri" : "doce"} vira={0.6} olho={[22, -14]} maoE={[-50, -96]} maoD={[90, -184]} /></g>
  <Toc x={850} y={735} k={k} />
  <Placa x={1400} y={160} w={880} rot={-1.4} linhas={[["EU *BATO*", 180]]} s={salta(a, M.bato2 - 0.2, 0.32)} />
</V>; };
// ---------------------------------------------------------------- P21 — ela levanta a cabeça e a mão vai até a maçaneta
const c21 = (a: number) => { const up = suave(a, C.p21 + 0.05, C.p21 + 0.5), mao = suave(a, C.p21 + 0.3, C.p21 + 0.95), k = toque(a, [C.p21 + 0.1]); return <V>
  <Casa a={a} />
  <g filter="url(#t2)"><g transform="translate(1120 1070)"><PortaVelha s={1.5} dentro macaneta a={a} /></g></g>
  <radialGradient id="s21luz"><stop offset="0" stopColor="#fffdf0" /><stop offset="0.35" stopColor="#fff3b8" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient>
  <circle cx={1339} cy={560} r={240 + 260 * mao} fill="url(#s21luz)" opacity={0.6 + 0.4 * mao} />
  <g filter="url(#t2)"><g transform={`translate(1339 560) scale(${1.55 + 0.08 * s_(a * 6)})`}><Macaneta /></g>
    <BiaSentada id="s21b" a={a} x={950} y={1110} s={2.75} expr={up < 0.4 ? "chora" : mao > 0.8 ? "sorri" : "calmo"} incl={lerp(9, -2, up)} olho={[lerp(-6, 16, up), lerp(14, -4, up)]} lagrima={0.9} mao={mao} alvo={[134, -282]} />
    <Ov id="s21o" a={a} k={1} x={370} y={1150} s={2.25} sentada expr={up > 0.5 ? "feliz" : "surpresa"} vira={0.65} olho={[22, -6]} incl={3} maoE={[-30, -96]} maoD={[30, -96]} /></g>
  <Toc x={880} y={180} k={k} />
  <Brilhos a={a} pts={[[1440, 420, 34], [1520, 640, 24], [1220, 360, 22]]} />
</V>; };

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1060, 560), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.06, 960, 540, 1100, 540), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1050, 560), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04, 960, 540, 1100, 580), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1160, 500), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 1080, 540), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c12 },
  { de: C.p13, cam: (a) => { const q = suave(a, C.p13 + 0.25, M.igreja - 0.05); return [lerp(2.25, 1, q) + 0.01 * (a - C.p13), lerp(930, 960, q), lerp(840, 540, q)]; }, cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c14 },
  { de: C.p15, cam: push(1.22, 1.3, 1180, 640, 1240, 620), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.06, 960, 540, 1000, 640), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.07, 960, 540, 1100, 500), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.04, 960, 540, 1100, 580), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.05, 960, 540, 1050, 540), cena: c20 },
  { de: C.p21, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c21 },
];
export const APOIO_6: Ap[] = [
  { t: INI.i4 + 0.5, txt: "A DO *QUADRO*", ate: C.p2 - 0.05 }, { t: M.pintor - 0.05, txt: "JESUS BATENDO NUMA *PORTA*", ate: C.p4 - 0.05 }, { t: M.falta - 0.05, txt: "FALTA A *MAÇANETA*", ate: M.erro - 0.1 },
  { t: M.eis - 0.05, txt: "EIS QUE ESTOU À *PORTA*", ate: C.p10 - 0.05 }, { t: M.se - 0.05, txt: "SE ALGUÉM *OUVIR*", ate: C.p11 - 0.05 }, { t: M.abrir - 0.05, txt: "E *ABRIR* A PORTA", ate: C.p12 - 0.05 }, { t: M.entro - 0.05, txt: "EU ENTRO E *JANTO* COM ELE", ate: C.p13 - 0.05 },
  { t: M.igreja - 0.05, txt: "ERA PRA UMA *IGREJA*", ate: C.p14 - 0.05 }, { t: M.deixou - 0.05, txt: "E ELE FICOU *DO LADO DE FORA*", ate: C.p16 - 0.05 },
  { t: M.desistiu - 0.05, txt: "ELE JÁ *DESISTIU* DE MIM?", ate: C.p17 - 0.05 }, { t: M.faz - 0.05, txt: "FAZ *TEMPO* DEMAIS...", ate: C.p18 - 0.05 }, { t: M.le - 0.05, txt: "LÊ DE *NOVO*", ate: C.p19 - 0.05 }, { t: M.ele - 0.05, txt: "ELE AINDA TÁ *AÍ*", ate: INI.final - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4, sfx: "pagina", forca: 0.45 }, { t: C.p3, sfx: "luz_passa", forca: 0.3 }, { t: M.falta, sfx: "pop", forca: 0.35 }, { t: M.mac, sfx: "tilintar", forca: 0.4 }, { t: C.p6, sfx: "whoosh", forca: 0.45 }, { t: VIRA, sfx: "luz", forca: 0.45 }, { t: M.dentro, sfx: "ding", forca: 0.35 },
  { t: M.arr, sfx: "pop", forca: 0.35 }, { t: C.p8, sfx: "pagina", forca: 0.4 }, ...BATE9.map((t) => ({ t, sfx: "tum", forca: 0.45 })), { t: M.abrir, sfx: "porta", forca: 0.4 }, { t: M.abrir + 0.2, sfx: "coral_brilho", forca: 0.35 }, { t: M.janto, sfx: "ding", forca: 0.35 },
  ...BATE13.map((t) => ({ t, sfx: "tum", forca: 0.35 })), { t: C.p14, sfx: "sinos_alegria", forca: 0.3 }, { t: M.deixou + 0.15, sfx: "tum", forca: 0.35 }, { t: M.fora + 0.1, sfx: "tum", forca: 0.3 }, { t: C.p16, sfx: "vento_seco", forca: 0.3 }, { t: M.faz + 0.4, sfx: "gota", forca: 0.35 },
  { t: M.bati, sfx: "pop", forca: 0.35 }, { t: M.bati + 0.35, sfx: "caneta", forca: 0.45 }, { t: M.bato2 + 0.05, sfx: "tum", forca: 0.5 }, { t: M.bato2 + 0.55, sfx: "tum", forca: 0.45 }, { t: C.p21 + 0.1, sfx: "tum", forca: 0.45 }, { t: C.p21 + 0.6, sfx: "coracao", forca: 0.4 }, { t: C.p21 + 0.95, sfx: "coral_brilho", forca: 0.3 },
];

