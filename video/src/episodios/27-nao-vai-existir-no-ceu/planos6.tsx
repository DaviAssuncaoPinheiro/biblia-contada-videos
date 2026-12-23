// Ep. 27 — PARTE 6, item 4 "VERGONHA": a Lia e a caixinha que ela esconde · o mundo novo · a caixinha que sempre volta · Jesus pede · está VAZIA.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { JESUS2, PEDRO2, PELE, PROFETA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Caixinha, Folha26, Lia, LIA_PRE, Placa, Raios27, Ref26 } from "./kit27";
import { Borboleta } from "../26-como-e-o-inferno/kit26";
import { BancoPraca, Flor6, FundoQuente, Lembranca, MaoAberta, Praca, Sentado } from "./elenco6";

const s_ = Math.sin, L = "#3b2416";
const M = {
  aquela: w("I4", "Aquela"), voce: w("I4", "você"), contou: w("I4", "contou"), ning: w("I4", "ninguém"),
  isa: w("I4b", "Isaías"), deus: w("I4b", "Deus"), criar: w("I4b", "criar"), ceu: w("I4b", "céu"), terra: w("I4b", "terra"), coisas: w("I4b", "coisas"), nao: w("I4b", "não"), lembr: w("I4b", "lembradas"),
  sabe: w("I4c", "Sabe"), volta: w("I4c", "volta"), cabeca: w("I4c", "cabeça"), e: w("I4c", "e"), verg: w("I4c", "vergonha"), hoje: w("I4c", "hoje"),
  prom: w("I4d", "prometeu"), jer: w("I4d", "Jeremias"), eu: w("I4d", "eu"), perdoo: w("I4d", "perdoo"), maldade: w("I4d", "maldade"), doP: w("I4d", "do"), pecado: w("I4d", "pecado"), naoJ: w("I4d", "não"), mais: w("I4d", "mais"),
  entrega: w("I4e", "Entrega"), ele: w("I4e", "ele"), hojeE: w("I4e", "hoje"), porque: w("I4e", "Porque"), essa: w("I4e", "essa"), naoE: w("I4e", "não"), entra: w("I4e", "entra"),
};
const C = {
  p2: D(M.contou - 0.06), p3: D(M.isa - 0.08), p4: D(M.deus - 0.06), p5: D(w("I4b", "E", 3) - 0.06), p6: D(M.sabe - 0.08), p7: D(w("I4c", "e") - 0.06),
  p8: D(w("I4d", "Deus") - 0.08), p9: D(M.eu - 0.08), p10: D(M.naoJ - 0.12), p11: D(M.entrega - 0.08), p12: D(M.porque - 0.06),
};
const LIA = { pre: LIA_PRE, saia: "#6f93b8", tunica: "#e9b44c", faixa: null, mulher: true, cabeloTipo: "longo" as const, cabelo: "#5a3420", pele: PELE.media };
const Jardineira: React.FC = () => <g><path d="M-34 -196 L34 -196 L38 -152 C50 -106 62 -62 70 -30 L-70 -30 C-62 -62 -50 -106 -38 -152 Z" fill="#6f93b8" stroke={L} strokeWidth={3.8} strokeLinejoin="round" /><path d="M-30 -194 L-26 -240 M30 -194 L26 -240" stroke={L} strokeWidth={13} /><path d="M-30 -194 L-26 -240 M30 -194 L26 -240" stroke="#6f93b8" strokeWidth={6} />{[-29, 29].map((x) => <circle key={x} cx={x} cy={-190} r={5} fill="#f2c94c" stroke={L} strokeWidth={2} />)}</g>;
type LS = Omit<React.ComponentProps<typeof Sentado>, "saia" | "tunica" | "frente">;
const LiaS: React.FC<LS> = (p) => { const { pre: _, ...l } = LIA; void _; return <Sentado {...l} {...p} frente={<Jardineira />} />; };
type JS = Omit<React.ComponentProps<typeof Sentado>, "saia">;
const JesusS: React.FC<JS> = (p) => <Sentado {...JESUS2} saia="#fffaf0" saia2="#c2513a" {...p} />;
const Suor: React.FC<{ a: number; x: number; y: number; s?: number }> = ({ a, x, y, s = 1 }) => <path transform={`translate(${x} ${y + ((a * 40) % 26)}) scale(${s})`} d="M0 -18 q15 22 0 34 q-15 -12 0 -34 z" fill="#bfdcea" stroke={L} strokeWidth={4} strokeLinejoin="round" />;
/** quem passa na praça, atrás do banco */
const Passante: React.FC<{ a: number; id: string; x: number; y?: number; s?: number; tipo: 0 | 1 | 2 }> = ({ a, id, x, y = 900, s = 1.55, tipo }) => {
  const pre = [PEDRO2, { mulher: true, tunica: "#8fc0a9", faixa: "#8a5631", cabeloTipo: "cacheado" as const, cabelo: "#2f2018", pele: PELE.escura }, { tunica: "#e2705a", faixa: null, cabeloTipo: "curto" as const, cabelo: "#f3efe8", barba: "curta" as const, barbaCor: "#f3efe8", pele: PELE.clara }][tipo];
  return <Ps id={id} a={a} k={tipo + 3} x={x} y={y - Math.abs(s_(a * 9 + tipo)) * 16} s={s} {...pre} expr="sorri" vira={-0.7} rot={2 * s_(a * 9 + tipo)} maoE={[-70 + 16 * s_(a * 9), -130]} maoD={[70 - 16 * s_(a * 9), -130]} />;
};

// ---------------------------------------------------------------- P1 — "E a quarta. Aquela que você nunca…": Lia no banco, a caixinha atrás das costas; gente passa e ela disfarça
const c1 = (a: number) => {
  const esc = salta(a, M.aquela - 0.05, 0.3), passa = suave(a, M.aquela - 0.3, M.aquela + 0.2);
  return <V>
    <Praca a={a} />
    <g filter="url(#t2)">
      <Passante a={a} id="p6pa" x={lerp(1900, 1010, k01(a, INI.i4, C.p2))} tipo={0} />
      <Passante a={a} id="p6pb" x={lerp(2250, 1360, k01(a, INI.i4, C.p2))} tipo={1} />
    </g>
    <BancoPraca x={790} y={1075} w={1000} s={2.6} />
    <g filter="url(#t2)">
      <g transform={`translate(${lerp(1050, 975, esc)} ${902 - 6 * Math.abs(s_(a * 14)) * (a > M.aquela && a < M.aquela + 0.3 ? 1 : 0)})`}><Caixinha s={1.3} rot={7} /></g>
      <LiaS id="p6l1" a={a} x={720} y={1075} s={2.65} expr={a > M.aquela ? "sorri" : "calmo"} vira={lerp(0, 0.5, passa)} maoE={[-30, -130]} maoD={[lerp(40, 74, esc), -148]} />
      {a > M.voce && <Suor a={a} x={575} y={405} s={1.3} />}
      <Ov id="p6o1" a={a} k={1} x={lerp(60, 250, suave(a, INI.i4, C.p2))} y={1085 - Math.abs(s_(a * 8)) * 18 * (1 - suave(a, M.voce, C.p2))} s={2.1} expr={a > M.voce ? "surpresa" : "feliz"} vira={0.6} olho={[18, 2]} incl={a > M.voce ? 7 : 0} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P2 — "…contou pra ninguém.": a ovelha sobe no banco e senta do lado, sem perguntar
const c2 = (a: number) => {
  const pulo = suave(a, C.p2 + 0.05, C.p2 + 0.55), chega = a > C.p2 + 0.55, baixa = a > M.ning - 0.05;
  return <V>
    <Praca a={a} />
    <g filter="url(#t2)"><Passante a={a} id="p6pc" x={lerp(1900, 1380, k01(a, C.p2, C.p3))} tipo={2} s={1.7} /></g>
    <BancoPraca x={760} y={1150} w={1220} s={3} />
    <g filter="url(#t2)">
      <g transform="translate(1110 952)"><Caixinha s={1.45} rot={7} treme={baixa ? 2.5 * s_(a * 40) * Math.exp(-3 * (a - M.ning)) : 0} /></g>
      <LiaS id="p6l2" a={a} x={820} y={1150} s={3} expr={baixa ? "triste" : "sorri"} vira={baixa ? 0 : 0.35} incl={baixa ? -7 * suave(a, M.ning, M.ning + 0.4) : 0} maoE={[-26, -128]} maoD={[76, -150]} />
      <Ov id="p6o2" a={a} k={1} sentada={chega} x={lerp(170, 420, pulo)} y={lerp(1160, 952, pulo) - 120 * s_(Math.PI * pulo)} s={2.35} expr={baixa ? "doce" : chega ? "feliz" : "firme"} vira={0.55} olho={[16, baixa ? 0 : 4]} incl={8 * suave(a, M.ning, M.ning + 0.5)} maoD={[84, -100]} />
    </g>
    {!baixa && <Suor a={a} x={655} y={360} s={1.4} />}
  </V>;
};
// ---------------------------------------------------------------- P3 — "Isaías sessenta e cinco": o profeta abre o rolo num mundo ainda desbotado
const Rolo: React.FC<{ k: number }> = ({ k }) => { const h = 70 + 260 * k; return <g>
  <rect x={-190} y={0} width={380} height={h} fill="#f4e1b9" stroke={L} strokeWidth={6} />
  {[0, 1, 2, 3, 4, 5].map((i) => 50 + i * 44 < h - 30 && <path key={i} d={`M-148 ${48 + i * 44} q40 -9 78 0 t78 0 t70 0 t${i % 2 ? 30 : 64} 0`} fill="none" stroke={L} strokeWidth={6} opacity={0.5} strokeLinecap="round" />)}
  {[0, h].map((y) => <g key={y}><rect x={-214} y={y - 22} width={428} height={44} rx={22} fill="#e8cf96" stroke={L} strokeWidth={6} />{[-1, 1].map((l) => <circle key={l} cx={l * 232} cy={y} r={20} fill="#a8683a" stroke={L} strokeWidth={5} />)}</g>)}
</g>; };
const c3 = (a: number) => {
  const k = suave(a, C.p3 + 0.1, C.p3 + 0.9);
  return <V>
    <Praca a={a} palida />
    <g filter="url(#t2)">
      <Ps id="p6isa" a={a} k={3} x={560} y={1330} s={3} {...PROFETA2} expr={a > M.isa + 1.2 ? "sorri" : "calmo"} vira={0.4} incl={4} maoE={[-20, -190]} maoD={[108, -212]} />
      <g transform="translate(1000 640) rotate(-3)"><Rolo k={k} /></g>
      <circle cx={830} cy={690} r={36} fill="#d8a077" stroke={L} strokeWidth={8} />
      <Ov id="p6o3" a={a} k={1} x={1500} y={1150} s={2.45} expr={a > M.isa + 0.8 ? "surpresa" : "feliz"} vira={-0.6} olho={[-18, 0]} maoE={[-126, -130]} maoD={[60, -70]} />
    </g>
    <Ref26 x={1470} y={300} txt="IS 65:17" s={1.55 * salta(a, M.isa + 0.5, 0.28)} rot={3} />
  </V>;
};
// ---------------------------------------------------------------- P4 — "Deus vai criar novo céu e nova terra": uma onda de cor pinta o mundo de novo
const c4 = (a: number) => {
  const k = Easing.inOut(Easing.cubic)(k01(a, M.criar - 0.1, M.terra + 0.15)), R = 2300 * k, cx = 0, cy = 900, feliz = k > 0.3;
  return <V>
    <Praca a={a} palida />
    {k > 0 && <><clipPath id="p6onda"><circle cx={cx} cy={cy} r={R} /></clipPath><g clipPath="url(#p6onda)"><Praca a={a} /></g>
      {k < 1 && ["#e2705a", "#f2b934", "#8fc0a9", "#a9d6ea", "#b79ad0"].map((c, i) => <circle key={c} cx={cx} cy={cy} r={Math.max(0, R - i * 26)} fill="none" stroke={c} strokeWidth={28} />)}</>}
    <g filter="url(#t2)">
      {[[90, 1000], [330, 1060], [520, 985], [1090, 1040], [1300, 985], [1520, 1060], [1730, 990], [1870, 1070], [970, 920], [220, 930]].map(([x, y], i) => <Flor6 key={x} x={x} y={y} cor={["#e2705a", "#f2b934", "#b79ad0", "#fffaf0"][i % 4]} s={1.8 * salta(a, M.criar + (x / 1920) * (M.terra - M.criar) + 0.15, 0.3, 2.4)} />)}
      <Lia id="p6l4" a={a} k={2} x={740} y={1180} s={2.7} expr={feliz ? "espanto" : "triste"} vira={0.3} incl={feliz ? -8 : 4} olho={[6, -8]} maoE={[-88, feliz ? -170 : -120]} maoD={[88, feliz ? -170 : -120]} />
      <Ov id="p6o4" a={a} k={1} x={1290} y={1120 - 70 * Math.abs(s_(a * 7)) * (feliz ? 1 : 0)} s={2.3} expr={feliz ? "ri" : "triste"} vira={-0.35} maoE={feliz ? [-110, -200] : [-60, -70]} maoD={feliz ? [110, -200] : [60, -70]} />
    </g>
    <Brilhos a={a} pts={[[520, 330, 34 * k], [1000, 250, 28 * k], [1420, 420, 30 * k], [1180, 620, 22 * k]]} />
  </V>;
};
// ---------------------------------------------------------------- P5 — "as coisas passadas não vão ser lembradas": as lembranças viram borboletas e vão embora
const LEMB: [number, number][] = [[-400, -90], [-260, -240], [340, -240], [450, -20], [-440, 150], [390, 190]];
const c5 = (a: number) => {
  const livre = a > M.lembr;
  return <V>
    <Praca a={a} />
    <g filter="url(#t2)">
      <Lia id="p6l5" a={a} k={2} x={760} y={1360} s={3.15} expr={livre ? "sorri" : a > M.nao ? "espanto" : "triste"} vira={0} incl={livre ? 3 : -5} maoE={[-70, -140]} maoD={[70, -140]} />
      <Ov id="p6o5" a={a} k={1} x={1500} y={1140 - (livre ? 40 * Math.abs(s_(a * 8)) : 0)} s={2.3} expr={livre ? "ri" : a > M.nao ? "surpresa" : "firme"} vira={-0.55} olho={[-18, -4]} maoE={[-118, -170 + 30 * s_(a * 9)]} maoD={[70, -80]} />
    </g>
    {LEMB.map(([dx, dy], i) => {
      const entra = salta(a, C.p5 + 0.05 + i * 0.07, 0.25), t0 = M.nao - 0.05 + i * 0.17, vira = a >= t0, voa = Easing.in(Easing.quad)(k01(a, t0 + 0.18, t0 + 1.5));
      const x = 760 + dx + 16 * s_(a * 2.4 + i * 2) + voa * (dx < 0 ? -420 : 520), y = 450 + dy + 20 * s_(a * 3 + i) - voa * (560 + i * 20);
      return <g key={i} transform={`translate(${x} ${y})`} filter="url(#t2)">
        {vira ? <g transform={`rotate(${12 * s_(a * 4 + i)})`}><Borboleta a={a} k={i} s={1.55 * salta(a, t0, 0.24, 2.6)} cor={["#f2b934", "#e2705a", "#8fc0a9", "#b79ad0"][i % 4]} /></g> : <Lembranca n={i} s={1.15 * entra} rot={(i % 2 ? 10 : -12) + 5 * s_(a * 3 + i)} />}
        <Impacto a={a} de={t0} x={0} y={0} r={60} />
      </g>;
    })}
  </V>;
};
// ---------------------------------------------------------------- P6 — CLOSE: "aquilo que ainda volta na sua cabeça": ela empurra, a caixinha volta. Duas vezes.
const vai6 = (a: number, t0: number) => suave(a, t0, t0 + 0.34) * (1 - Easing.in(Easing.cubic)(k01(a, t0 + 0.55, t0 + 0.88)));
const E1 = M.sabe + 0.12, E2 = M.volta + 0.1;
const c6 = (a: number) => {
  const p = Math.max(vai6(a, E1), vai6(a, E2)), bx = lerp(800, 1270, p), mao = suave(a, E1 - 0.2, E1) * (1 - suave(a, E2 + 0.45, E2 + 0.7) * (a > E2 + 0.4 ? 1 : 0));
  const bateu = [E1 + 0.88, E2 + 0.88];
  const peso = bateu.reduce((s, t) => s + (a >= t ? Math.exp(-9 * (a - t)) * s_((a - t) * 30) : 0), 0);
  return <V>
    <FundoQuente a={a} />
    <BancoPraca x={820} y={1215} w={1700} s={3.4} />
    <g filter="url(#t2)">
      <LiaS id="p6l6" a={a} x={800} y={1215 + 8 * peso} s={3.4} expr="triste" lagrima={0.15 + 0.3 * suave(a, E2, C.p7)} incl={-4 - 4 * suave(a, E2 + 0.6, C.p7)} vira={0.3 * p} maoE={[-52, -150]} maoD={[lerp(52, (bx - 930) / 3.4, mao), lerp(-150, -156, mao)]} />
      <g transform={`translate(${bx} ${945 + 10 * peso})`}><Caixinha s={1.55} rot={4 * p} /></g>
      <circle cx={bx - 148 * mao - 20 * (1 - mao)} cy={878} r={mao > 0.3 ? 38 : 0} fill={PELE.media} stroke={L} strokeWidth={10} />
      <Ov id="p6o6" a={a} k={1} x={285} y={1150} s={2.3} expr="triste" vira={0.6} olho={[18, 3]} incl={7} />
    </g>
    {bateu.map((t) => <Impacto key={t} a={a} de={t} x={bx - 180} y={890} r={70} />)}
  </V>;
};
// ---------------------------------------------------------------- P7 — "…e te dá vergonha até hoje?": silêncio; a ovelha encosta a cabeça nela
const c7 = (a: number) => {
  const enc = suave(a, C.p7, C.p7 + 0.9), resp = 4 * s_(a * 2.4);
  return <V>
    <FundoQuente a={a} />
    <BancoPraca x={960} y={1230} w={1800} s={3.5} />
    <g filter="url(#t2)">
      <LiaS id="p6l7" a={a} x={1020} y={1230 + resp} s={3.55} expr="chora" lagrima={0.2 + 0.75 * suave(a, M.verg, C.p8)} incl={-6 - 4 * enc} vira={-0.15} maoE={[-36, -142]} maoD={[36, -142]} />
      <g transform="translate(1030 975)"><Caixinha s={1.5} rot={-2} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={1030 + l * 160} cy={900} r={40} fill={PELE.media} stroke={L} strokeWidth={10} />)}
      <Ov id="p6o7" a={a} k={1} sentada x={lerp(470, 600, enc)} y={995 + resp * 0.6} s={2.65} rot={lerp(2, 15, enc)} incl={8 * enc} expr={a > M.verg ? "reza" : "triste"} lagrima={suave(a, M.hoje, C.p8) * 0.6} maoD={[118, -112]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P8 — "Deus prometeu, em Jeremias…": Jesus senta no mesmo banco e abre a mão
const c8 = (a: number) => {
  const chega = suave(a, C.p8, C.p8 + 0.75), mao = suave(a, M.prom + 0.35, M.jer + 0.2), olha = a > C.p8 + 0.6;
  return <V>
    <Praca a={a} />
    <ellipse cx={1360} cy={620} rx={460} ry={520} fill="#fff1b8" opacity={0.7 * chega} filter="url(#bri2)" />
    <BancoPraca x={960} y={1120} w={1660} s={2.75} />
    <g filter="url(#t2)">
      <Ov id="p6o8" a={a} k={1} sentada x={300} y={938} s={2.15} expr={olha ? "doce" : "triste"} vira={0.7} olho={[18, -2]} maoD={[70, -90]} />
      <LiaS id="p6l8" a={a} x={720} y={1120} s={2.8} expr={olha ? "chora" : "triste"} lagrima={0.45} vira={olha ? 0.55 : 0} incl={olha ? 3 : -8} maoE={[-44, -140]} maoD={[30, -140]} />
      <g transform="translate(712 915)"><Caixinha s={1.15} /></g>
      {[-1, 1].map((l) => <circle key={l} cx={712 + l * 120} cy={862} r={32} fill={PELE.media} stroke={L} strokeWidth={8} />)}
      <JesusS id="p6j8" a={a} k={4} x={lerp(1750, 1370, chega)} y={1120 - 50 * s_(Math.PI * chega)} s={2.85} expr="calmo" vira={-0.6} incl={-7} maoE={[lerp(-40, -108, mao), lerp(-130, -158, mao)]} maoD={[44, -128]} />
      {mao > 0.2 && <g transform={`translate(${lerp(1750, 1370, chega) + lerp(-40, -108, mao) * 2.85 - 22} ${1120 + (lerp(-130, -158, mao) + 60) * 2.85})`}><MaoAberta s={2.7 * mao} /></g>}
    </g>
    <Brilhos a={a} pts={[[1600, 340, 30 * chega], [1130, 300, 24 * chega], [1750, 620, 20 * chega]]} />
  </V>;
};
// ---------------------------------------------------------------- P9/P10 — a promessa escrita: marca-texto em "NÃO ME LEMBRO MAIS"
const c9 = (a: number, semLia = false) => {
  const entra = salta(a, C.p9, 0.35, 1.4), m = [suave(a, M.perdoo - 0.05, M.maldade + 0.5), suave(a, M.doP, M.pecado + 0.6), suave(a, M.naoJ - 0.05, M.naoJ + 0.55), suave(a, M.mais - 0.05, M.mais + 0.4)];
  const i = a < M.doP ? 0 : a < M.naoJ - 0.05 ? 1 : a < M.mais - 0.05 ? 2 : 3, ly = 540 - 430 + 250 + (530 / 4) * (i + 0.5);
  const larg = [17, 17, 14, 4][i] * 90 * 0.475 + 50, px = 1390 - larg / 2 + larg * m[i];
  const lendo = a > M.naoJ;
  return <V>
    <Praca a={a} />
    <rect x={-300} y={-300} width={2520} height={1700} fill="#fff6dc" opacity={0.45} />
    <g transform={`translate(1390 ${540 + 900 * (1 - entra)})`}>
      <Folha26 titulo="JEREMIAS 31:34" w={960} linhas={[{ txt: "PERDOO A MALDADE", tam: 90, m: m[0] }, { txt: "E DO PECADO DELES", tam: 90, m: m[1] }, { txt: "*NÃO ME LEMBRO*", tam: 90, m: m[2] }, { txt: "*MAIS*", tam: 130, m: m[3] }]} />
    </g>
    <g filter="url(#t2)">
      {!semLia && <Lia id="p6l9" a={a} k={2} x={230} y={1190} s={2.3} expr={lendo ? "espanto" : "triste"} lagrima={0.5} vira={0.6} olho={[14, -2]} maoE={[-40, -150]} maoD={[30, -150]} />}
      <Ov id="p6o9" a={a} k={1} x={650} y={1110 - (lendo ? 30 * Math.abs(s_(a * 8)) : 0)} s={2.2} expr={lendo ? "ri" : "feliz"} vira={0.65} olho={[18, -3]} maoD={[110, -150 + 14 * s_(a * 10)]} />
    </g>
    {entra >= 1 && a > M.perdoo - 0.1 && <g transform={`translate(${px + 8} ${ly - 14 + 5 * s_(a * 26) * (m[i] < 1 ? 1 : 0)}) rotate(38)`} filter="url(#t2)"><path d="M0 0 L-16 -26 L16 -26 Z" fill="#f7d24a" stroke={L} strokeWidth={5} strokeLinejoin="round" /><rect x={-26} y={-190} width={52} height={166} rx={14} fill="#f7d24a" stroke={L} strokeWidth={6} /><rect x={-26} y={-150} width={52} height={50} fill="#fffaf0" stroke={L} strokeWidth={5} /></g>}
    {a > M.mais && <Brilhos a={a} pts={[[1180, 830, 30], [1620, 860, 36], [1820, 640, 22]]} />}
  </V>;
};
// ---------------------------------------------------------------- P11 — "Entrega pra ele hoje": tremendo, a caixinha passa da mão dela pra dele
const c11 = (a: number) => {
  const k = suave(a, M.entrega + 0.35, M.hojeE + 0.2), tr = (1 - k) * 6 * s_(a * 46) + (a < M.entrega + 0.35 ? 4 * s_(a * 38) : 0);
  const bx = lerp(770, 1140, k) + tr, by = lerp(935, 880, k) - 110 * s_(Math.PI * k);
  return <V>
    <Praca a={a} />
    <ellipse cx={1430} cy={600} rx={520} ry={560} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
    <BancoPraca x={960} y={1140} w={1700} s={2.9} />
    <g filter="url(#t2)">
      <Ov id="p6o11" a={a} k={1} sentada x={290} y={948} s={2.2} expr={k > 0.7 ? "doce" : "reza"} vira={0.65} olho={[18, 0]} maoE={[-20, -100]} maoD={[24, -100]} />
      <LiaS id="p6l11" a={a} x={720 + tr * 0.5} y={1140} s={2.95} expr="chora" lagrima={0.7} vira={0.5} incl={4} maoE={[lerp(-30, 40, k), -156]} maoD={[lerp(46, 118, k), -158]} />
      <JesusS id="p6j11" a={a} k={4} x={1420} y={1140} s={2.95} expr={k > 0.6 ? "sorri" : "calmo"} vira={-0.6} incl={-6} maoE={[lerp(-118, -108, k), -160]} maoD={[lerp(40, -40, k), lerp(-128, -148, k)]} />
      <g transform={`translate(${bx} ${by})`}><Caixinha s={1.2} rot={-6 * s_(Math.PI * k)} /></g>
      <circle cx={bx - 128} cy={by - 46} r={34 * (1 - suave(a, M.hojeE + 0.1, M.porque))} fill={PELE.media} stroke={L} strokeWidth={8} />
      <g transform={`translate(${bx + 100} ${by - 6})`}><MaoAberta s={2.6} /></g>
    </g>
  </V>;
};
// ---------------------------------------------------------------- P12 — "Porque lá, essa vergonha NÃO ENTRA": está VAZIA. Só luz e borboletas
const ABRE = M.essa - 0.08;
const c12 = (a: number) => {
  const ab = salta(a, ABRE, 0.4, 1.6), luz = suave(a, ABRE, ABRE + 0.35), feliz = a > ABRE + 0.25;
  const sobe = suave(a, ABRE + 0.3, ABRE + 0.9), pulo = a > ABRE + 0.3 ? Math.abs(s_((a - ABRE - 0.3) * 6.5)) : 0;
  return <V>
    <Praca a={a} />
    <rect x={-300} y={-300} width={2520} height={1700} fill="#fff1b8" opacity={0.35 * luz} />
    <g transform="translate(1100 830)"><Raios27 a={a} r={900} op={0.6 * luz} /></g>
    <BancoPraca x={1150} y={1140} w={1300} s={2.9} />
    <g filter="url(#t2)">
      <Ov id="p6o12" a={a} k={1} x={220} y={1090 - 190 * pulo} s={2.2} expr={feliz ? "ri" : "surpresa"} vira={0.45} olho={[14, -6]} maoE={feliz ? [-110, -200] : [-60, -90]} maoD={feliz ? [110, -200] : [60, -90]} />
      <LiaS id="p6l12" a={a} x={660} y={1140 - 40 * sobe - 8 * s_(a * 5) * sobe} s={2.95} expr={feliz ? "sorri" : "espanto"} lagrima={0.55 + 0.3 * s_(a * 4)} incl={feliz ? 5 : 0} vira={0.45} maoE={[lerp(-40, -74, sobe), lerp(-150, -236, sobe)]} maoD={[lerp(46, 50, sobe), lerp(-150, -196, sobe)]} />
      <JesusS id="p6j12" a={a} k={4} x={1465} y={1140} s={2.9} expr="sorri" vira={-0.55} incl={-6} maoE={[-132, -150]} maoD={[-40, -146]} />
      <g transform="translate(1085 900)"><Caixinha s={1.3} abre={ab} luz={luz * 0.4} cadeado={ab < 0.5} treme={a < ABRE ? 3 * s_(a * 50) : 0} />{ab > 0.6 && <ellipse cy={-98} rx={104} ry={20} fill="#fff6c8" stroke={L} strokeWidth={5} />}</g>
      {[975, 1200].map((x) => <circle key={x} cx={x} cy={868} r={32} fill={PELE.media} stroke={L} strokeWidth={8} />)}
    </g>
    {Array.from({ length: 7 }, (_, i) => { const t0 = ABRE + 0.12 + i * 0.13, u = k01(a, t0, t0 + 2); if (a < t0) return null; const dx = [-160, 20, -320, -40, -470, 60, -90][i], dy = [520, 430, 380, 640, 560, 330, 700][i];
      return <g key={i} transform={`translate(${1110 + dx * u + 34 * s_(a * 4 + i)} ${780 - dy * Easing.out(Easing.quad)(u)}) rotate(${14 * s_(a * 3 + i)})`} filter="url(#t2)"><Borboleta a={a} k={i} s={(0.9 + (i % 3) * 0.25) * salta(a, t0, 0.3)} cor={["#f2b934", "#e2705a", "#8fc0a9", "#b79ad0"][i % 4]} /></g>; })}
    <Impacto a={a} de={ABRE + 0.05} x={1110} y={780} r={150} n={12} />
    <Brilhos a={a} pts={[[960, 640, 36 * luz], [1270, 600, 30 * luz], [500, 260, 26 * luz], [1780, 420, 32 * luz]]} />
    <Placa x={1370} y={170} w={800} rot={1.5} linhas={[["*NÃO ENTRA*", 126]]} s={salta(a, M.naoE - 0.05, 0.28)} />
  </V>;
};

export const PLANOS_6: Plano[] = [
  { de: INI.i4, virada: true, cam: push(1.0, 1.05, 960, 540, 900, 570), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.06, 960, 540, 870, 580), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05), cena: c3 },
  { de: C.p4, cam: push(1.04, 1.0), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 920, 520), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 920, 560), cena: c6 },
  { de: C.p7, cam: push(1.02, 1.1, 960, 540, 910, 530), cena: c7 },
  { de: C.p8, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 570), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.02), cena: (a) => c9(a) },
  { de: C.p10, cam: push(1.08, 1.13, 1080, 585, 1100, 590), cena: (a) => c9(a, true) },
  { de: C.p11, cam: push(1.0, 1.06, 960, 540, 980, 580), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 960, 530), tremor: (a) => tremor(a, [ABRE + 0.05], 9), cena: c12 },
];
export const APOIO_6: Ap[] = [
  { t: w("I4", "E") - 0.05, txt: "E A *QUARTA*...", ate: M.voce - 0.1 },
  { t: M.voce - 0.05, txt: "NUNCA CONTOU PRA *NINGUÉM*", ate: C.p3 - 0.05 },
  { t: M.criar - 0.05, txt: "NOVO CÉU E *NOVA TERRA*", ate: C.p5 - 0.05 },
  { t: M.nao - 0.05, txt: "NÃO VÃO SER *LEMBRADAS*", ate: C.p6 - 0.05 },
  { t: M.volta - 0.05, txt: "AINDA VOLTA NA *CABEÇA*?", ate: M.verg - 0.1 },
  { t: M.verg - 0.05, txt: "VERGONHA ATÉ *HOJE*?", ate: C.p8 - 0.05 },
  { t: M.prom - 0.05, txt: "DEUS *PROMETEU*", ate: C.p9 - 0.05 },
  { t: M.entrega - 0.05, txt: "ENTREGA PRA ELE *HOJE*", ate: C.p12 - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: INI.i4 + 0.02, sfx: "passaros", forca: 0.3 }, { t: M.aquela - 0.02, sfx: "boing", forca: 0.3 }, { t: C.p2 + 0.55, sfx: "pop", forca: 0.35 },
  { t: C.p3 + 0.1, sfx: "pagina", forca: 0.45 }, { t: M.isa + 0.5, sfx: "carimbo", forca: 0.35 },
  { t: M.criar - 0.1, sfx: "whoosh", forca: 0.5 }, { t: M.ceu, sfx: "coral_brilho", forca: 0.45 },
  { t: M.nao - 0.05, sfx: "papel_arranca", forca: 0.35 }, { t: M.nao + 0.3, sfx: "luz_passa", forca: 0.35 }, { t: M.lembr, sfx: "tilintar", forca: 0.35 },
  { t: E1, sfx: "pano", forca: 0.35 }, { t: E1 + 0.88, sfx: "baque", forca: 0.4 }, { t: E2, sfx: "pano", forca: 0.35 }, { t: E2 + 0.88, sfx: "baque", forca: 0.5 },
  { t: M.verg, sfx: "coracao", forca: 0.4 }, { t: M.hoje + 0.2, sfx: "gota", forca: 0.35 },
  { t: C.p8 + 0.1, sfx: "luz", forca: 0.35 }, { t: C.p9, sfx: "livro_abre", forca: 0.45 }, { t: M.perdoo - 0.05, sfx: "marca_texto", forca: 0.4 }, { t: M.naoJ - 0.05, sfx: "marca_texto", forca: 0.45 }, { t: M.mais, sfx: "ding", forca: 0.4 },
  { t: M.entrega + 0.35, sfx: "coracao", forca: 0.4 }, { t: M.hojeE + 0.2, sfx: "pop", forca: 0.3 },
  { t: ABRE, sfx: "cadeado", forca: 0.45 }, { t: ABRE + 0.08, sfx: "impacto_luz", forca: 0.55 }, { t: ABRE + 0.3, sfx: "coral_brilho", forca: 0.5 }, { t: M.entra, sfx: "sinos_alegria", forca: 0.45 },
];
