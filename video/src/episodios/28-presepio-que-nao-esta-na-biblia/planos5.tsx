// Ep. 28 — PARTE 5, item 3 "25 DE DEZEMBRO": folhinha na cabeça · a Bíblia não dá a data · séc. 4 · Paulo e Romanos 14 · monta / não monta · a coxa da ceia.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Bebe28, BibliaGrande, Folha26, Manjedoura28, Placa, Ref26, SalaVo28 } from "./kit28";
import { Argolas, Arvore5, Caixa5, Coracao5, Coxa, CUNHADO, Estudo5, Folhinha, GorroP, Mesa5, NATALINO, Oculos, PAULO5, Pergaminho5, Sala5, SEMNADA, TIO, Tufos5 } from "./elenco5";

const s_ = Math.sin, L = "#3b2416";
const M = {
  tres: w("I3", "Três"), vinte: w("I3", "vinte"), cinco: w("I3", "cinco"), de: w("I3", "de"), dez: w("I3", "dezembro"),
  abib: w("I3b", "A"), nao: w("I3b", "não"), dia: w("I3b", "dia"), mes: w("I3b", "mês"), data: w("I3b", "A", 2), trez: w("I3b", "trezentos"), anos: w("I3b", "anos"), depois: w("I3b", "depois"),
  entao: w("I3c", "Então"), errado: w("I3c", "errado"), comem: w("I3c", "comemorar"), paulo: w("I3c", "Paulo"), resp: w("I3c", "responde"), rom: w("I3c", "Romanos"), cat: w("I3c", "catorze"),
  um: w("I3c", "um"), acha: w("I3c", "acha"), mais: w("I3c", "mais"), outro: w("I3c", "outro"), todos: w("I3c", "todos"), iguais: w("I3c", "iguais"),
  cada: w("I3c", "Cada"), tenha: w("I3c", "tenha"), certeza: w("I3c", "certeza"), cora: w("I3c", "coração"),
  pode: w("I3d", "Pode"), montar: w("I3d", "montar"), arv: w("I3d", "árvore"), pode2: w("I3d", "Pode", 2), nao2: w("I3d", "não"), montar2: w("I3d", "montar", 2),
  so: w("I3d", "Só"), brigar: w("I3d", "brigar"), ceia: w("I3d", "ceia"),
};
const C = {
  p2: D(M.abib - 0.06), p3: D(M.dia - 0.12), p4: D(M.data - 0.06), p5: D(M.entao - 0.06), p6: D(M.paulo - 0.06), p7: D(M.um - 0.06), p8: D(M.outro - 0.08),
  p9: D(M.cada - 0.06), p10: D(M.pode - 0.06), p11: D(M.pode2 - 0.06), p12: D(M.so - 0.06),
};
type OvP = React.ComponentProps<typeof Ov>;
/** ovelha com coisa na cabeça (óculos, folha), presa à inclinação da cabeça */
const OvC: React.FC<OvP & { naCabeca: React.ReactNode }> = ({ naCabeca, ...p }) => <g><Ov {...p} /><g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1})`}><g transform={`rotate(${p.incl ?? 0} 0 -134)`}>{naCabeca}</g></g></g>;

// ---------------------------------------------------------------- P1 — "Três: o vinte e cinco de dezembro.": calendário gigante; em "dezembro" a folha descola e cai na ovelha
const CAI = M.dez - 0.04, POUSA = CAI + 0.46;
const cFolha = (a: number) => {
  const k = k01(a, CAI, POUSA), e = Easing.in(Easing.quad)(k), ox = 500, oy = 1110, os = 2.7;
  const pulsa = 1 + 0.45 * Math.max(0, s_(Math.PI * k01(a, M.cinco - 0.05, M.cinco + 0.35))) + 0.05 * s_(a * 7);
  const amassou = a >= POUSA ? Math.exp(-7 * (a - POUSA)) * s_((a - POUSA) * 26) : 0;
  const fx = lerp(1290, ox + 6, k) - 90 * s_(Math.PI * k), fy = lerp(600, oy - 262 * os, e) - 170 * s_(Math.PI * k), fs = lerp(1, 0.47, k), rot = lerp(0, -9, k) - 26 * s_(Math.PI * k);
  return <V>
    <SalaVo28 a={a} id="p5sa" aparador={false} arvore={false} />
    <g filter="url(#t2)">
      <g transform="translate(1290 600)"><Argolas /><Folhinha pulsa={pulsa} interroga={a >= CAI} /></g>
      <Ov id="p5o1" a={a} k={1} x={ox} y={oy + 14 * amassou} s={os} ss={[1 + 0.08 * amassou, 1 - 0.08 * amassou]} expr={a >= POUSA ? "surpresa" : a >= M.cinco ? "ri" : "feliz"} vira={a >= CAI ? 0.1 : 0.55} olho={a >= CAI ? [0, -18] : [18, -6]} reacao={a >= POUSA} maoE={a >= POUSA ? [-104, -176] : [-70, -62]} maoD={a >= POUSA ? [104, -176] : a >= M.vinte ? [112, -170 + 8 * s_(a * 10)] : [70, -62]} />
      {a >= CAI && <g transform={`translate(${fx} ${fy}) rotate(${rot}) scale(${fs} ${fs * (1 - 0.34 * k + 0.1 * s_(a * 18) * (1 - k))})`}><Folhinha /></g>}
    </g>
    <Impacto a={a} de={POUSA} x={ox} y={oy - 255 * os} r={330} n={10} />
  </V>;
};
// ---------------------------------------------------------------- P2 — "A Bíblia não dá…": de óculos, vira as páginas; sai mariposa e poeira
const Mariposa: React.FC<{ a: number }> = ({ a }) => { const f = 0.45 + 0.55 * Math.abs(s_(a * 17)); return <g>{[-1, 1].map((l) => <g key={l} transform={`scale(${l * f} 1)`}><path d="M6 -6 C40 -70 100 -58 92 -16 C86 6 50 12 8 6 Z M8 8 C46 10 76 36 58 56 C36 70 14 40 6 14 Z" fill="#d9c7a4" stroke={L} strokeWidth={5} strokeLinejoin="round" /><circle cx={58} cy={-24} r={12} fill="#a8875c" /></g>)}<ellipse rx={11} ry={34} fill="#8a6a4a" stroke={L} strokeWidth={5} /><path d="M-4 -30 q-6 -30 -26 -34 M4 -30 q6 -30 26 -34" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" /></g>; };
const c2 = (a: number) => {
  const sai = M.nao - 0.05, u = k01(a, sai, sai + 1.0), vira = a >= sai + 0.15, passa = s_(a * 10);
  return <V>
    <Estudo5 a={a} id="p5e2" mesa={935} />
    <g transform="translate(1300 790) scale(1.04 0.84)"><BibliaGrande abre={1} a={a} vento={a < sai + 0.5 ? 1 : 0.25} /></g>
    <g filter="url(#t2)">
      <OvC id="p5o2" a={a} k={1} x={520} y={1220} s={3.25} expr={vira ? "surpresa" : "firme"} vira={vira ? 0.6 : 0.3} olho={vira ? [18, -12] : [12 + 8 * s_(a * 6), 10]} incl={vira ? -5 : 7} maoE={[-30, -80]} maoD={[118, -112 + 12 * passa * (vira ? 0.2 : 1)]} naCabeca={<Oculos vira={vira ? 0.6 : 0.3} />} />
    </g>
    <Poeira a={a} de={sai} x={1300} y={700} s={2.4} />
    {u > 0 && <g transform={`translate(${1300 + 140 * u + 70 * s_(u * 9)} ${700 - 430 * Easing.out(Easing.quad)(u)}) rotate(${14 * s_(a * 6)}) scale(${1.5 * salta(a, sai, 0.3)})`} filter="url(#t2)"><Mariposa a={a} /></g>}
  </V>;
};
// ---------------------------------------------------------------- P3 — "…o dia, nem o mês.": os números despencam do calendário, depois o nome do mês
const c3 = (a: number) => {
  const t0 = M.dia - 0.04, caem = (d: number) => Easing.in(Easing.quad)(k01(a, t0 + ((d * 7) % 31) * 0.011, t0 + 0.75 + ((d * 7) % 31) * 0.011));
  const tit = Easing.in(Easing.cubic)(k01(a, M.mes - 0.04, M.mes + 0.65)), ox = 520;
  return <V>
    <SalaVo28 a={a} id="p5sb" aparador={false} arvore={false} />
    <g filter="url(#t2)">
      <g transform="translate(1270 600)"><Argolas /><Folhinha caem={caem} titulo={tit} /></g>
      <Ov id="p5o3" a={a} k={1} x={ox} y={1110} s={2.6} expr={a > M.mes ? "surpresa" : "medo"} vira={0.5} olho={[18, a > M.mes ? 12 : -4]} orelha={a > M.mes ? 0.7 : 0.2} maoE={[-96, -180 + 12 * s_(a * 11)]} maoD={[100, -170 - 12 * s_(a * 11)]} />
    </g>
    <Impacto a={a} de={M.mes + 0.55} x={1360} y={1020} r={200} />
  </V>;
};
// ---------------------------------------------------------------- P4 — "A data foi escolhida uns trezentos anos depois.": linha do tempo de papel, o carimbo cai lá longe
const BATE4 = M.anos - 0.02;
const c4 = (a: number) => {
  const anda = suave(a, C.p4 + 0.1, BATE4 - 0.05), ox = lerp(640, 1250, anda), andando = anda > 0 && anda < 1;
  const desce = Easing.in(Easing.cubic)(k01(a, BATE4 - 0.3, BATE4)), volta = suave(a, BATE4 + 0.18, BATE4 + 0.6), cy = lerp(-240, 640, desce) - 1000 * volta;
  const rola = suave(a, C.p4, C.p4 + 0.5);
  return <V>
    <Sala5 a={a} cor="#efe2c4" />
    <g filter="url(#t2)">
      <path d={`M90 610 L${lerp(400, 1850, rola)} 596 L${lerp(400, 1850, rola)} 796 L90 806 Z`} fill="#fbf1d6" stroke={L} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={lerp(400, 1850, rola)} cy={696} r={34} fill="#e8cf96" stroke={L} strokeWidth={6} /><rect x={lerp(400, 1850, rola) - 34} y={580} width={68} height={232} rx={30} fill="#e8cf96" stroke={L} strokeWidth={6} />
      <path d={`M140 706 L${lerp(400, 1770, rola)} 697`} stroke="#c8392b" strokeWidth={12} strokeLinecap="round" />
      {Array.from({ length: 12 }, (_, i) => { const x = 330 + i * 112; return x < lerp(400, 1760, rola) && <path key={i} d={`M${x} ${678 - (i % 4 ? 0 : 14)} l0 ${54 + (i % 4 ? 0 : 28)}`} stroke={L} strokeWidth={6} strokeLinecap="round" />; })}
      <g transform="translate(290 700) scale(0.62)"><Manjedoura28 /><g transform="translate(0 -318)"><Bebe28 a={a} luz={0.7} /></g></g>
      {desce >= 1 && <g transform="translate(1610 700) rotate(-10)" opacity={0.95}><circle r={84} fill="#fbf1d6" stroke="#c8392b" strokeWidth={14} /><circle r={62} fill="none" stroke="#c8392b" strokeWidth={5} /><g transform="translate(0 4)"><Coracao5 s={0.62} /></g></g>}
      <Ov id="p5o4" a={a} k={1} x={ox} y={1100 - (andando ? Math.abs(s_(a * 11)) * 26 : 0)} s={2.25} passo={andando ? s_(a * 11) : 0} expr={a > BATE4 ? "surpresa" : "firme"} vira={0.6} olho={[18, a > BATE4 ? -10 : 0]} maoD={a > BATE4 ? [108, -200] : [100, -120]} maoE={[-70, -62]} />
      <g transform={`translate(1610 ${cy}) rotate(${-10 * (1 - desce)})`}><path d="M-34 -250 C-80 -330 80 -330 34 -250 L26 -110 L-26 -110 Z" fill="#a8683a" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M-110 -110 L110 -110 L122 -46 L-122 -46 Z" fill="#c0804a" stroke={L} strokeWidth={6} strokeLinejoin="round" /><rect x={-104} y={-46} width={208} height={40} rx={8} fill="#c8392b" stroke={L} strokeWidth={6} /></g>
    </g>
    <Poeira a={a} de={BATE4} x={1610} y={720} s={2} />
    <Impacto a={a} de={BATE4} x={1610} y={680} r={190} n={10} />
    <Ref26 x={1490} y={360} txt="SÉC. 4" s={2.1 * salta(a, M.depois - 0.08, 0.28)} rot={-4} />
  </V>;
};
// ---------------------------------------------------------------- P5 — "Então é errado comemorar?": dois cristãos na mesa se olhando torto; a ovelha no meio
const Dupla: React.FC<{ a: number; id: string; torto: number; olhaD?: boolean }> = ({ a, id, torto }) => <g>
  <Ps id={`${id}n`} a={a} k={2} x={360} y={1230} s={2.35} {...NATALINO} expr="firme" vira={0.75 * torto} incl={-5 * torto} maoE={[-40, -148]} maoD={[50, -150]} frente={<GorroP a={a} />} />
  <Ps id={`${id}s`} a={a} k={5} x={1560} y={1230} s={2.35} {...SEMNADA} expr="firme" vira={-0.75 * torto} incl={5 * torto} maoE={[40, -168]} maoD={[-40, -160]} />
</g>;
const c5 = (a: number) => {
  const olha = a < M.errado ? -1 : a < M.comem - 0.05 ? 1 : a < M.comem + 0.45 ? -1 : 1, t = suave(a, C.p5, C.p5 + 0.35);
  return <V>
    <Sala5 a={a} />
    <g filter="url(#t2)">
      <Dupla a={a} id="p5d5" torto={t} />
      <Ov id="p5o5" a={a} k={1} x={960} y={1010} s={2.25} expr={a > M.comem ? "surpresa" : "firme"} vira={0.85 * olha} olho={[20 * olha, 0]} incl={6 * olha} maoE={[-60, -90]} maoD={[60, -90]} />
      <g transform="translate(960 880)"><Mesa5 w={1760} /></g>
      <g transform="translate(620 868) scale(0.66)"><Arvore5 a={a} k={1} /></g>
      <g transform="translate(1290 866)"><path d="M-46 -96 L46 -96 L36 0 L-36 0 Z" fill="#6f93b8" stroke={L} strokeWidth={5} strokeLinejoin="round" /><path d="M46 -76 q44 4 4 46" fill="none" stroke={L} strokeWidth={9} />{[0, 1].map((i) => <path key={i} d={`M${-14 + i * 26} -112 q${14 * s_(a * 4 + i)} -22 0 -44`} fill="none" stroke="#fffdf6" strokeWidth={9} strokeLinecap="round" />)}</g>
    </g>
  </V>;
};
// ---------------------------------------------------------------- P6 — "Paulo responde, em Romanos catorze:": Paulo entra com o pergaminho
const c6 = (a: number) => {
  const entra = suave(a, C.p6, C.p6 + 0.55), abre = suave(a, M.resp - 0.05, M.resp + 0.5), px = 1040, py = lerp(1750, 1330, entra), s = 2.9;
  const mx = lerp(30, 96, abre);
  return <V>
    <Sala5 a={a} />
    <ellipse cx={px} cy={520} rx={520} ry={560} fill="#fff1b8" opacity={0.75 * entra} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p5pa" a={a} k={4} x={px} y={py} s={s} {...PAULO5} expr={a > M.rom ? "fala" : "sorri"} boca={0.5 + 0.5 * s_(a * 13)} vira={-0.15} incl={2 * s_(a * 2)} maoE={[-mx, -150]} maoD={[mx, -150]} frente={<Tufos5 />} />
      <g transform={`translate(${px} ${py - 150 * s})`}><Pergaminho5 w={2 * mx * s + 40} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={px + l * (mx * s + 14)} cy={py - 150 * s + 6} r={34} fill="#ecbd96" stroke={L} strokeWidth={10} />)}
      <Ov id="p5o6" a={a} k={1} x={330} y={1110 - 50 * s_(Math.PI * k01(a, C.p6 + 0.2, C.p6 + 0.55))} s={2.3} expr={a > M.rom ? "doce" : "surpresa"} vira={0.65} olho={[18, -14]} maoD={a > M.rom ? [30, -110] : [92, -150]} maoE={a > M.rom ? [-20, -105] : [-70, -62]} />
    </g>
    <Brilhos a={a} pts={[[700, 340, 30 * entra], [1420, 300, 36 * entra], [1520, 640, 24 * entra]]} />
    <Ref26 x={1550} y={430} txt="ROMANOS 14" s={1.45 * salta(a, M.rom - 0.05, 0.3)} rot={4} />
  </V>;
};
// ---------------------------------------------------------------- P7 — "um acha um dia mais importante": a moça do gorro abraça o dia 25
const Dia25: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><rect x={-130} y={-150} width={260} height={300} rx={18} fill="#fffaf0" stroke={L} strokeWidth={7} /><rect x={-130} y={-150} width={260} height={66} rx={16} fill="#c8392b" stroke={L} strokeWidth={7} /><g transform="translate(0 34)"><Coracao5 s={1.45} /></g><text y={62} fontFamily={FONTE.titulo} fontSize={100} fill="#fffaf0" textAnchor="middle">25</text></g>;
const c7 = (a: number) => {
  const sobe = salta(a, M.acha - 0.05, 0.35), mais = salta(a, M.mais - 0.05, 0.35, 2.4), x = 1120, y = 1320, s = 3.1;
  const oy = lerp(-110, -170, sobe);
  return <V>
    <Sala5 a={a} />
    <ellipse cx={x} cy={800} rx={430} ry={380} fill="#fff1b8" opacity={0.75 * sobe} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ps id="p5n7" a={a} k={2} x={x} y={y} s={s} {...NATALINO} expr={a > M.mais ? "sorri" : "calmo"} vira={0} incl={6 * s_(a * 3.4)} maoE={[-52, oy]} maoD={[52, oy]} frente={<GorroP a={a} />} />
      <g transform={`translate(${x} ${y + oy * s + 10}) rotate(${4 * s_(a * 3.4)})`}><Dia25 s={0.9 + 0.1 * mais} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={x + l * (52 * s + 16)} cy={y + oy * s} r={36} fill="#d8a077" stroke={L} strokeWidth={10} />)}
      <Ov id="p5o7" a={a} k={1} x={370} y={1110 - 60 * s_(Math.PI * k01(a, M.mais, M.mais + 0.4))} s={2.4} expr={a > M.mais ? "ri" : "feliz"} vira={0.65} olho={[18, -6]} maoD={[110, -180 + 10 * s_(a * 9)]} maoE={[-70, -62]} />
    </g>
    <Brilhos a={a} pts={[[760, 560, 34 * mais], [1520, 500, 40 * mais], [1650, 820, 26 * mais]]} />
  </V>;
};
// ---------------------------------------------------------------- P8 — "outro acha todos iguais.": a outra mostra a folhinha com todos os dias do mesmo jeito
const c8 = (a: number) => {
  const sobe = suave(a, C.p8, C.p8 + 0.45), x = 800, y = 1310, s = 3.1, oy = lerp(-120, -180, sobe);
  return <V>
    <Sala5 a={a} cor="#e4eef0" />
    <g filter="url(#t2)">
      <Ps id="p5s8" a={a} k={5} x={x} y={y} s={s} {...SEMNADA} expr={a > M.iguais ? "sorri" : "calmo"} vira={0.1} incl={3 * s_(a * 2.6)} maoE={[-76, oy]} maoD={[76, oy]} />
      <g transform={`translate(${x} ${y + oy * s + 6})`}><rect x={-230} y={-160} width={460} height={320} rx={16} fill="#fffaf0" stroke={L} strokeWidth={7} /><rect x={-230} y={-160} width={460} height={52} rx={14} fill="#8fb0a6" stroke={L} strokeWidth={7} />
        {Array.from({ length: 20 }, (_, i) => { const t = M.todos - 0.05 + i * 0.03; return <g key={i} transform={`translate(${-168 + (i % 5) * 84} ${-72 + Math.floor(i / 5) * 62})`}><rect x={-32} y={-24} width={64} height={48} rx={7} fill="#f6e4bc" stroke={L} strokeWidth={4} />{a > t && <circle r={13 * salta(a, t, 0.2)} fill="#8fb0a6" stroke={L} strokeWidth={4} />}</g>; })}</g>
      {[-1, 1].map((l) => <circle key={l} cx={x + l * (76 * s + 4)} cy={y + oy * s + 10} r={36} fill="#b27a54" stroke={L} strokeWidth={10} />)}
      <Ov id="p5o8" a={a} k={1} x={1540} y={1110} s={2.4} expr={a > M.iguais ? "feliz" : "firme"} vira={-0.65} olho={[-18, -6]} incl={-5 * s_(Math.PI * k01(a, M.iguais, M.iguais + 0.6))} maoE={[-112, -170]} maoD={[70, -62]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P9 — "Cada um tenha certeza no coração.": Romanos 14:5
const c9 = (a: number) => {
  const entra = salta(a, C.p9, 0.32, 1.4), bate = a > M.cora - 0.05;
  return <V>
    <Sala5 a={a} />
    <g transform={`translate(1350 ${520 + 900 * (1 - entra)}) scale(0.92)`}><Folha26 titulo="ROMANOS 14:5" w={1020} h={820} linhas={[{ txt: "CADA UM", tam: 120, m: 0 }, { txt: "TENHA", tam: 120 }, { txt: "*CERTEZA*", tam: 150, m: suave(a, M.certeza - 0.05, M.certeza + 0.45) }]} /></g>
    <g filter="url(#t2)">
      <Ps id="p5pa9" a={a} k={4} x={250} y={1290} s={2.45} {...PAULO5} expr="sorri" vira={0.5} incl={3} maoE={[-30, -150]} maoD={bate ? [10, -190] : [96, -220]} frente={<Tufos5 />} />
      <Ov id="p5o9" a={a} k={1} x={640} y={1110} s={2.15} expr={bate ? "doce" : "feliz"} vira={bate ? 0 : 0.6} olho={[bate ? 0 : 16, -6]} maoE={bate ? [-6, -100] : [-70, -62]} maoD={bate ? [20, -96] : [106, -150]} />
    </g>
    {bate && [0, 1, 2].map((i) => { const u = k01(a, M.cora - 0.05 + i * 0.14, M.cora + 0.85 + i * 0.14); return u > 0 && <g key={i} transform={`translate(${810 + (i - 1) * 60 * u} ${880 - 390 * u}) scale(${0.75 * salta(a, M.cora - 0.05 + i * 0.14, 0.25)})`} filter="url(#t2)"><Coracao5 /></g>; })}
  </V>;
};
// ---------------------------------------------------------------- P10 — "Pode montar a árvore.": as peças caem no lugar; a ovelha rege
const c10 = (a: number) => {
  const k = k01(a, C.p10 + 0.02, M.arv + 0.45), pronta = a > M.arv + 0.4;
  return <V>
    <Sala5 a={a} />
    <g filter="url(#t2)">
      <g transform="translate(1180 1010) scale(2.05)"><Arvore5 a={a} k={k} /></g>
      <Ps id="p5n10" a={a} k={2} x={1610} y={1120} s={2.15} {...NATALINO} expr={pronta ? "sorri" : "espanto"} vira={-0.55} maoE={pronta ? [-104, -196] : [-96, -250]} maoD={pronta ? [80, -250] : [66, -128]} frente={<GorroP a={a} />} />
      <Ov id="p5o10" a={a} k={1} x={470} y={1100 - (pronta ? 80 * Math.abs(s_((a - M.arv - 0.4) * 7)) : 0)} s={2.4} expr={pronta ? "ri" : "feliz"} vira={0.6} olho={[18, -10]} maoD={[112, -180 + 34 * s_(a * 9)]} maoE={pronta ? [-108, -188] : [-70, -62]} />
    </g>
    {pronta && <Brilhos a={a} pts={[[900, 330, 38], [1420, 260, 30], [860, 700, 26]]} />}
  </V>;
};
// ---------------------------------------------------------------- P11 — "Pode não montar.": a mesma árvore desmonta pra dentro da caixa, numa boa
const c11 = (a: number) => {
  const k = 1 - k01(a, C.p11 + 0.02, M.montar2 + 0.15), fecha = suave(a, M.montar2 + 0.12, M.montar2 + 0.42), ok = fecha > 0.9;
  return <V>
    <Sala5 a={a} cor="#e4eef0" />
    <g filter="url(#t2)">
      <g transform="translate(770 1010) scale(2.05)"><Arvore5 a={a} k={k} /></g>
      <g transform="translate(1170 1010) scale(1.3)"><Caixa5 cheia={k < 0.65 && !ok} tampa={fecha > 0 ? fecha : 0} /></g>
      <Ps id="p5s11" a={a} k={5} x={1650} y={1120} s={2.15} {...SEMNADA} expr={a > M.nao2 ? "sorri" : "calmo"} vira={-0.5} incl={3} maoE={[-92, -180]} />
      <Ov id="p5o11" a={a} k={1} x={340} y={1100} s={2.4} expr={ok ? "ri" : "feliz"} vira={0.6} olho={[18, -4]} maoD={[112, -150 - 30 * s_(a * 9) * (ok ? 0 : 1)]} maoE={ok ? [-104, -180] : [-70, -62]} />
    </g>
    <Impacto a={a} de={M.montar2 + 0.42} x={1170} y={760} r={220} />
  </V>;
};
// ---------------------------------------------------------------- P12 — "Só não vale brigar na ceia.": cabo de guerra na coxa; a ovelha leva a coxa e os dois se abraçam
const TOMA = M.brigar, ABRACA = M.ceia - 0.12;
const c12 = (a: number) => {
  const toma = suave(a, TOMA - 0.06, TOMA + 0.24), abr = suave(a, ABRACA, ABRACA + 0.3);
  const puxa = (1 - toma) * 55 * s_((a - C.p12) * 15);
  const s = 2.3, y = 1240, xt = lerp(650, 890, abr) + puxa, xc = lerp(1470, 1250, abr) + puxa;
  const mT: [number, number] = [lerp(lerp(108, 80, toma), 112, abr), lerp(-176, -190, abr)];
  const mC: [number, number] = [lerp(lerp(-108, -80, toma), -112, abr), lerp(-176, -212, abr)];
  const cx = lerp(1060 + puxa, 500, toma), cy = lerp(y - 176 * s, 740, toma) - 200 * s_(Math.PI * toma);
  const ri = abr > 0.5;
  return <V>
    <Sala5 a={a} />
    <g filter="url(#t2)">
      <Ps id="p5tio" a={a} k={2} x={xt} y={y} s={s} {...TIO} expr={ri ? "sorri" : toma > 0.5 ? "espanto" : "firme"} vira={0.5} rot={lerp(-7 * (1 - toma), 6, abr)} incl={8 * abr} maoD={mT} maoE={[-70, -150]} />
      <Ps id="p5cun" a={a} k={5} x={xc} y={y} s={s} {...CUNHADO} expr={ri ? "sorri" : toma > 0.5 ? "espanto" : "firme"} vira={-0.5} rot={lerp(7 * (1 - toma), -6, abr)} incl={-8 * abr} maoE={mC} maoD={[70, -150]} />
      <g transform="translate(960 960)"><Mesa5 w={1860} /></g>
      <g transform="translate(1060 944)"><ellipse rx={190} ry={26} fill="#e6e0d2" stroke={L} strokeWidth={6} /><path d="M-130 -6 C-140 -140 140 -140 130 -6 Z" fill="#c4742f" stroke={L} strokeWidth={6} /><path d="M-70 -84 q60 -30 120 -4" fill="none" stroke="#eaa54f" strokeWidth={14} strokeLinecap="round" /></g>
      <Ov id="p5o12" a={a} k={1} x={290} y={1110 - 120 * s_(Math.PI * toma)} s={2.15} expr={ri ? "ri" : toma > 0.5 ? "feliz" : "firme"} vira={0.6} olho={[18, -8]} maoD={[lerp(96, 100, toma), lerp(-150, -168, toma)]} maoE={ri ? [-100, -190] : [-70, -62]} />
      <g transform={`translate(${cx} ${cy}) rotate(${lerp(6 * s_(a * 30) * (1 - toma), -24, toma)}) scale(${lerp(1.1, 0.85, toma)})`}><Coxa /></g>
      {toma < 0.4 && <><circle cx={xt + mT[0] * s + 16} cy={y + mT[1] * s + 8} r={30} fill="#ecbd96" stroke={L} strokeWidth={10} /><circle cx={xc + mC[0] * s - 16} cy={y + mC[1] * s + 8} r={30} fill="#b27a54" stroke={L} strokeWidth={10} /></>}
    </g>
    <Impacto a={a} de={TOMA - 0.04} x={1060} y={620} r={200} n={12} />
    {ri && [0, 1, 2].map((i) => { const t = ABRACA + 0.15 + i * 0.12, u = k01(a, t, t + 0.9); return u > 0 && <g key={i} transform={`translate(${1070 + (i - 1) * 130} ${340 - 110 * u}) scale(${0.8 * salta(a, t, 0.25)})`} filter="url(#t2)"><Coracao5 /></g>; })}
  </V>;
};

export const PLANOS_5: Plano[] = [
  { de: INI.i3, virada: true, cam: push(1.0, 1.04, 960, 540, 940, 560), tremor: (a) => tremor(a, [POUSA], 9), cena: cFolha },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 960, 580), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.03), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.05), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 960, 560), cena: c12 },
];
export const APOIO_5: Ap[] = [
  { t: M.vinte - 0.05, txt: "E O *NATAL*?", ate: C.p2 - 0.05 },
  { t: M.nao - 0.05, txt: "A BÍBLIA NÃO DÁ A *DATA*", ate: C.p4 - 0.05 },
  { t: M.trez - 0.05, txt: "*300 ANOS* DEPOIS", ate: C.p5 - 0.05 },
  { t: M.errado - 0.05, txt: "É ERRADO *COMEMORAR*?", ate: C.p6 - 0.05 },
  { t: M.paulo - 0.05, txt: "*PAULO* RESPONDE", ate: C.p7 - 0.05 },
  { t: M.acha - 0.05, txt: "UM DIA *MAIS IMPORTANTE*", ate: C.p8 - 0.05 },
  { t: M.todos - 0.05, txt: "TODOS OS DIAS *IGUAIS*", ate: C.p9 - 0.05 },
  { t: M.cora - 0.05, txt: "NO *CORAÇÃO*", ate: C.p10 - 0.05 },
  { t: M.montar - 0.05, txt: "PODE *MONTAR*", ate: C.p11 - 0.05 },
  { t: M.nao2 - 0.05, txt: "PODE *NÃO MONTAR*", ate: C.p12 - 0.05 },
  { t: M.brigar - 0.05, txt: "SÓ NÃO VALE *BRIGAR*", ate: INI.i4 - 0.05 },
];
export const SFX_5: Sfx[] = [
  { t: M.cinco, sfx: "coracao", forca: 0.35 }, { t: CAI, sfx: "papel_arranca", forca: 0.45 }, { t: POUSA, sfx: "baque", forca: 0.45 },
  { t: C.p2 + 0.05, sfx: "pagina", forca: 0.45 }, { t: M.nao - 0.05, sfx: "poeira", forca: 0.4 },
  { t: M.dia - 0.04, sfx: "tilintar", forca: 0.35 }, { t: M.mes, sfx: "whoosh", forca: 0.35 }, { t: M.mes + 0.55, sfx: "baque", forca: 0.4 },
  { t: C.p4 + 0.05, sfx: "pano", forca: 0.3 }, { t: BATE4, sfx: "carimbo", forca: 0.55 }, { t: M.depois - 0.05, sfx: "ding", forca: 0.35 },
  { t: C.p5 + 0.05, sfx: "boing", forca: 0.3 }, { t: C.p6 + 0.1, sfx: "luz", forca: 0.35 }, { t: M.resp, sfx: "pagina", forca: 0.4 },
  { t: M.mais - 0.05, sfx: "coral_brilho", forca: 0.3 }, { t: M.todos, sfx: "pop", forca: 0.35 },
  { t: C.p9, sfx: "livro_abre", forca: 0.4 }, { t: M.certeza - 0.05, sfx: "marca_texto", forca: 0.4 }, { t: M.cora, sfx: "coracao", forca: 0.4 },
  { t: C.p10 + 0.1, sfx: "pop", forca: 0.35 }, { t: M.arv + 0.4, sfx: "sinos_alegria", forca: 0.35 },
  { t: C.p11 + 0.05, sfx: "whoosh", forca: 0.3 }, { t: M.montar2 + 0.42, sfx: "pop", forca: 0.4 },
  { t: TOMA - 0.04, sfx: "boing", forca: 0.45 }, { t: ABRACA + 0.15, sfx: "risadinha", forca: 0.45 }, { t: ABRACA + 0.25, sfx: "abraco", forca: 0.4 },
];
