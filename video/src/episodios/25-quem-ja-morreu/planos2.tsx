// Ep. 25 — PARTE 2: item 1, "FALAR COM A FOTO" (13,58 → 39,61). Tudo de dia: cozinha, Betânia, pátio de Isaías.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { balanco } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { M } from "../../estilo/v2/ovelha2";
import { JESUS2, MARIA2, MARTA2, PELE, PROFETA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, ET, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Betania, Abraco2, Braco, Cartao2, Coador, IconeConselho, IconeRecado, IconeSinal, JanelaCeu, Pano, Patio, PergaminhoIsaias, Xis } from "./elenco2";
import { Balao, Bolo, Cozinha, FotoVo, Mae, MAE_PRE, Mesa, Placa, Xicara } from "./kit25";

const L = M.linha;
const s_ = Math.sin;
const P = {
  um: w("I1", "Um"), mae: w("I1", "mãe"), conversa: w("I1", "conversa"), foto: w("I1", "foto"), vo: w("I1", "vó"), e: w("I1", "É"), pecado: w("I1", "pecado"),
  saudade: w("I1b", "Saudade"), nao: w("I1b", "não"), na: w("I1b", "Na"), tumulo: w("I1b", "túmulo"), jesus: w("I1b", "Jesus"), chorou: w("I1b", "chorou"),
  o: w("I1c", "O"), proibe: w("I1c", "proíbe"), pedir: w("I1c", "pedir"), sinal: w("I1c", "sinal"), conselho: w("I1c", "conselho"), recado: w("I1c", "recado"),
  isaias: w("I1c", "Isaías"), vao: w("I1c", "vão"), consultar: w("I1c", "consultar"), vivos: w("I1c", "vivos"),
  chora: w("I1d", "Chora"), abracada: w("I1d", "abraçada"), mas: w("I1d", "Mas"), pergunta: w("I1d", "pergunta"), faz: w("I1d", "faz"), deus: w("I1d", "Deus"),
};
const C = {
  s1: INI.i1, s2: D(P.conversa - 0.06), s3: D(P.e - 0.08), s4: D(P.saudade - 0.06), s5: D(P.na - 0.06), s6: D(P.jesus - 0.06),
  s7: D(P.o - 0.06), s8: D(P.sinal - 0.22), s9: D(P.isaias - 0.06), s10: D(P.vao - 0.08), s11: D(P.chora - 0.06), s12: D(P.mas - 0.06),
};
const MAE_COR = MAE_PRE.tunica as string, MAE_PELE = MAE_PRE.pele as string;
const Luzinha: React.FC<{ x: number; y: number; rx: number; ry: number; op?: number }> = ({ x, y, rx, ry, op = 0.7 }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#fff1b8" opacity={op} filter="url(#bri2)" />;

// ---------------------------------------------------------------- S1 — café passando, a mãe enxuga a xícara e vira pra foto
const cena1 = (a: number) => {
  const vira = suave(a, C.s1 + 0.45, C.s1 + 0.95), g = a * 9;
  const mE: [number, number] = [-22, -156], mD: [number, number] = [22 + 9 * Math.cos(g), -158 + 7 * s_(g)];
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} luz={0.12} />
      <g filter="url(#t2)">
        <Mae id="p2m1" a={a} x={560} y={1150} s={2.3} expr={vira > 0.5 ? "fala" : "sorri"} boca={vira > 0.5 ? 0.4 + 0.5 * Math.abs(s_(a * 13)) : 0} vira={lerp(-0.1, 0.65, vira)} incl={lerp(-4, 5, vira) + s_(a * 2)} maoE={mE} maoD={mD} />
        <g transform="translate(560 1150) scale(2.3)">
          <Braco lado={-1} mao={mE} cor={MAE_COR} pele={MAE_PELE} />
          <g transform="translate(-4 -138) scale(0.52)"><Xicara a={a} vapor={false} /></g>
          <Braco lado={1} mao={mD} cor={MAE_COR} pele={MAE_PELE} />
          <g transform={`translate(${mD[0] - 4} ${mD[1]}) scale(0.7) rotate(${8 * s_(g)})`}><Pano /></g>
        </g>
      </g>
      <Mesa x0={720} x1={1860} y0={915} alt={150} />
      <g filter="url(#t2)">
        <g transform="translate(1120 755) rotate(-2)"><FotoVo id="p2a" w={220} h={266} pe brilho={k01(a, C.s1 + 0.4, C.s1 + 1.2)} /></g>
        <g transform="translate(1420 911)"><Bolo s={0.95} /></g>
        <g transform="translate(1700 913)"><Coador a={a} s={1.1} /></g>
      </g>
      <Brilhos a={a} pts={[[960, 520, 24], [1300, 600, 30]]} />
    </V>
  );
};

// ---------------------------------------------------------------- S2 — close: ela conversa com a foto
const cena2 = (a: number) => {
  const t2 = P.foto + 0.42, seg = a >= t2;
  const mE: [number, number] = [-20, -168], mD: [number, number] = seg ? [96, -212 + 6 * s_(a * 6)] : [28, -164];
  return (
    <V>
      <g transform="translate(-290 -190) scale(1.3)"><Cozinha a={a} retrato={false} gel={false} /></g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.22} />
      <Luzinha x={1360} y={680} rx={420} ry={340} op={0.6} />
      <g filter="url(#t2)">
        <Mae id="p2m2" a={a} x={520} y={1400} s={3.1} expr={seg ? "sorri" : "fala"} boca={boca(a, "I1") > 0.05 ? 0.4 + 0.5 * Math.abs(s_(a * 13)) : 0} vira={0.7} incl={6 + 2 * s_(a * 3.2)} maoE={mE} maoD={mD} />
        <g transform="translate(520 1400) scale(3.1)"><Braco lado={-1} mao={mE} cor={MAE_COR} pele={MAE_PELE} /><Braco lado={1} mao={mD} cor={MAE_COR} pele={MAE_PELE} /></g>
      </g>
      <Mesa x0={760} x1={2000} y0={905} alt={170} />
      <g filter="url(#t2)">
        <g transform="translate(1350 690) rotate(2)"><FotoVo id="p2b" w={310} h={376} pe brilho={k01(a, t2, t2 + 0.8)} /></g>
        <g transform="translate(1700 900)"><Bolo s={1.15} /></g>
        <g transform="translate(980 900)"><Xicara a={a} s={1.5} cor="#e8a24a" /></g>
      </g>
      {[0, 1, 2].map((i) => { const p = ((a - t2) * 0.8 - i * 0.22); return p > 0 && p < 1 ? <path key={i} transform={`translate(${1080 + i * 46 + 16 * s_(p * 8)} ${600 - p * 190}) scale(${1.5 + i * 0.25})`} d="M0 12 C-22 -4 -14 -22 0 -10 C14 -22 22 -4 0 12 Z" fill="#e2705a" stroke={L} strokeWidth={2.6} opacity={1 - p * p} /> : null; })}
      {!seg && <Balao x={1310} y={245} w={780} h={260} txt={["MÃE, FIZ", "O TEU *BOLO!*"]} tam={94} ponta={[760, 480]} s={salta(a, C.s2 + 0.05, 0.24)} rot={-1.5 + 0.6 * s_(a * 2)} />}
      {seg && <Balao x={1360} y={245} w={820} h={260} txt={["DO JEITO DA", "*SENHORA!*"]} tam={94} ponta={[760, 480]} s={salta(a, t2, 0.22)} rot={1.5 + 0.6 * s_(a * 2)} />}
    </V>
  );
};

// ---------------------------------------------------------------- S3 — a ovelha espia da porta: "É PECADO?"
const cena3 = (a: number) => {
  const sai = Easing.out(Easing.back(1.4))(k01(a, C.s3, C.s3 + 0.34));
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} />
      {/* ao fundo, a mãe conversando com a foto */}
      <g filter="url(#t2)">
        <Mae id="p2m3" a={a} x={1330} y={1010} s={1.55} expr="fala" boca={0.3 + 0.4 * Math.abs(s_(a * 12))} vira={0.65} incl={4} maoD={[70, -150]} />
      </g>
      <Mesa x0={1420} x1={2000} y0={850} alt={130} />
      <g filter="url(#t2)">
        <g transform="translate(1600 730)"><FotoVo id="p2c" w={160} h={194} pe /></g><g transform="translate(1800 848)"><Xicara a={a} s={1.1} /></g>
        {/* porta aberta pro corredor */}
        <path d="M70 1200 L70 250 Q70 220 100 220 L690 220 Q720 220 720 250 L720 1200 Z" fill="#b9793f" stroke={L} strokeWidth={7} strokeLinejoin="round" />
        <path d="M112 1200 L112 262 L678 262 L678 1200 Z" fill="#f2d9a6" stroke={L} strokeWidth={5} />
        {[180, 300, 420, 540].map((x) => <path key={x} d={`M${x} 270 L${x} 1080`} stroke="#d8b074" strokeWidth={16} opacity={0.55} />)}
        <g transform="translate(250 430)"><rect x={-70} y={-86} width={140} height={172} fill="#fffaf0" stroke={L} strokeWidth={5} /><path d="M-52 50 Q-20 -10 8 30 Q28 6 52 50 Z" fill="#9ab86a" stroke={L} strokeWidth={3} /><circle cx={24} cy={-40} r={18} fill="#f0c768" stroke={L} strokeWidth={3} /></g>
        <Ov id="p2o3" a={a} k={1} x={lerp(300, 560, sai)} y={1160} s={2.9} rot={lerp(2, 9, sai)} expr="surpresa" boca={1} vira={0.6} olho={[18, -2]} incl={6 + 2 * s_(a * 5)} maoD={[96, -104]} maoE={[-30, -80]} />
        {/* batente e porta na frente da ovelha */}
        <path d="M70 1200 L70 262 L250 262 L250 1200 Z" fill="#c98a4e" stroke={L} strokeWidth={6} strokeLinejoin="round" />
        <path d="M100 300 L220 300 L220 620 L100 620 Z M100 660 L220 660 L220 1000 L100 1000 Z" fill="#b9793f" stroke={L} strokeWidth={4} />
        <circle cx={216} cy={640} r={17} fill="#f0c768" stroke={L} strokeWidth={4} />
        {/* cascos segurando a porta */}
        {[690, 780].map((y) => <ellipse key={y} cx={256} cy={y} rx={22} ry={30} fill={M.casco} stroke={L} strokeWidth={5} />)}
      </g>
      <Placa x={1270} y={262} w={900} rot={-2 + balanco(a, [P.pecado], 3, 2.6, 4)} linhas={[["*É PECADO?*", 180]]} s={salta(a, P.e - 0.02, 0.26, 2) * (1 + 0.05 * pulso(a, [P.pecado], 6))} />
      {a >= P.pecado && <Impacto a={a} de={P.pecado} x={1270} y={262} r={330} n={12} />}
    </V>
  );
};

// ---------------------------------------------------------------- S4 — abraça a foto: "SAUDADE: NÃO É"
const cena4 = (a: number) => {
  const ap = suave(a, C.s4, C.s4 + 0.5), bal = 2.2 * s_((a - C.s4) * 2.6), ok = salta(a, P.nao, 0.28, 2.2);
  return (
    <V>
      <g transform="translate(-380 -230) scale(1.4)"><Cozinha a={a} retrato={false} gel={false} /></g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.35} />
      <Luzinha x={600} y={600} rx={520} ry={500} op={0.8} />
      <g transform={`rotate(${bal} 600 1400)`} filter="url(#t2)">
        <Mae id="p2m4" a={a} x={600} y={1500} s={3.6} expr={a > P.nao ? "sorri" : "olhos-fechados"} incl={9} maoE={[-50, -150]} maoD={[50, -150]} semAvental />
        <g transform={`translate(600 ${1500 - 3 * ap}) scale(3.6)`}>
          <g transform={`translate(0 ${-170 + 6 * (1 - ap)}) rotate(-5)`}><FotoVo id="p2d" w={80} h={96} /></g>
          <Abraco2 cor={MAE_COR} pele={MAE_PELE} />
        </g>
      </g>
      <Placa x={1370} y={440} w={820} rot={-2} fundo="#e3f1d2" linhas={[["SAUDADE:", 150]]} s={salta(a, P.saudade - 0.02, 0.26)} />
      <g transform={`translate(1370 700) rotate(3) scale(${ok})`}>{ok > 0 && <g filter="url(#tinta)">
        <rect x={-390} y={-100} width={780} height={200} rx={40} fill="#4f9a5b" stroke={L} strokeWidth={9} />
        <rect x={-368} y={-80} width={736} height={160} rx={28} fill="none" stroke="#fffaf0" strokeWidth={5} />
        <circle cx={-250} cy={0} r={66} fill="#fffaf0" stroke={L} strokeWidth={6} /><path d="M-284 2 L-258 28 L-212 -28" fill="none" stroke="#4f9a5b" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <text x={80} y={52} fontFamily={FONTE.titulo} fontSize={150} fill="#fffaf0" textAnchor="middle">NÃO É</text>
      </g>}</g>
      {a >= P.nao && <Impacto a={a} de={P.nao} x={1370} y={700} r={320} n={12} />}
      <Brilhos a={a} pts={[[180, 420, 30], [1040, 330, 26], [960, 860, 34]]} />
    </V>
  );
};

// ---------------------------------------------------------------- S5 — Betânia: diante do túmulo do amigo
const cena5 = (a: number) => (
  <V>
    <Betania a={a} />
    <g filter="url(#t2)">
      <Ps id="p2marta" a={a} k={3} x={560} y={1070} s={2.05} {...MARTA2} expr="chora" lagrima={(a * 0.9) % 1} vira={0.35} incl={8 + 2 * s_(a * 2.2)} maoE={[-20, -250]} maoD={[24, -254]} />
      <Ps id="p2maria" a={a} k={2} x={270} y={1100} s={2.15} {...MARIA2} expr="triste" lagrima={(a * 0.9 + 0.45) % 1} vira={0.55} incl={7} maoE={[-12, -192]} maoD={[132, -196 + 3 * s_(a * 2)]} />
      <Ps id="p2j5" a={a} k={4} x={1560} y={1090} s={2.3} {...JESUS2} expr={a > P.tumulo + 0.3 ? "triste" : "calmo"} vira={-0.55} incl={-4 - 3 * suave(a, P.tumulo, P.tumulo + 0.8)} maoE={[lerp(-70, -100, suave(a, C.s5, P.tumulo + 0.4)), -170]} maoD={[14, -190]} />
    </g>
    <Brilhos a={a} pts={[[1780, 420, 20], [120, 330, 18]]} />
  </V>
);

// ---------------------------------------------------------------- S6 — close: Jesus chorou
const cena6 = (a: number) => {
  const s = 4.5, x = 1260, y = 1890, cai = Easing.inOut(Easing.quad)(k01(a, P.chorou - 0.05, P.chorou + 0.85)), k = k01(a, P.chorou - 0.1, P.chorou + 0.2);
  const tx = 17 - 6 * cai, ty = lerp(-286, -250, cai);
  return (
    <V>
      <g transform="translate(-420 -200) scale(1.45)"><Betania a={a} tumuloX={620} /></g>
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff3d6" opacity={0.38} />
      <Luzinha x={1260} y={520} rx={560} ry={520} op={0.75} />
      <g filter="url(#t2)">
        <Ps id="p2j6" a={a} k={5} x={x} y={y} s={s} {...JESUS2} expr="chora" piscar={false} vira={-0.18} incl={-5 - 1.5 * suave(a, P.chorou, P.chorou + 1)} />
      </g>
      {cai > 0 && <path d={`M${x + 18 * s} ${y - 288 * s} Q${x + 18 * s} ${y - 270 * s} ${x + tx * s} ${y + ty * s}`} fill="none" stroke="#cfeaf8" strokeWidth={12} strokeLinecap="round" opacity={0.85} />}
      {k > 0 && <g transform={`translate(${x + tx * s} ${y + ty * s}) scale(${lerp(0.3, 1.5, k)})`}>
        <circle r={46} fill="#fff6d0" opacity={0.85} filter="url(#bri2)" />
        <path d="M0 -34 C8 -18 22 -4 22 10 C22 26 12 34 0 34 C-12 34 -22 26 -22 10 C-22 -4 -8 -18 0 -34 Z" fill="#cfeaf8" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <ellipse cx={-8} cy={6} rx={5} ry={10} fill="#fff" />
      </g>}
      {a >= P.chorou && <Brilhos a={a} pts={[[x + tx * s + 62, y + ty * s - 30, 30], [x + tx * s - 56, y + ty * s + 34, 20]]} />}
      {ET("JOÃO 11:35", P.chorou + 0.05, 430, 560, 96, -3)}
    </V>
  );
};

// ---------------------------------------------------------------- S7 — a ovelha chega com a lista de pedidos
const cena7 = (a: number) => {
  const abre = Easing.out(Easing.back(1.2))(k01(a, C.s7 + 0.15, C.s7 + 0.75)), pede = a >= P.pedir;
  const proib = salta(a, P.proibe, 0.24, 2);
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} />
      <Mesa x0={1000} x1={1960} y0={840} alt={150} cor="#7fa3c4" />
      <g filter="url(#t2)">
        <g transform="translate(1420 645)"><FotoVo id="p2e" w={280} h={340} pe brilho={k01(a, C.s7 + 0.3, C.s7 + 1.1)} /></g>
        <g transform="translate(1750 838)"><Xicara a={a} s={1.2} cor="#e8a24a" /></g>
        <Ov id="p2o7" a={a} k={2} x={480} y={1200} s={2.85} expr={pede ? "fala" : "feliz"} boca={0.3 + 0.6 * Math.abs(s_(a * 13))} vira={0.55} olho={[16, -4]} incl={pede ? 6 + 2 * s_(a * 6) : -3} maoE={[-20, -100]} maoD={[110, -110]} />
        {/* a lista comprida */}
        <g transform="translate(830 560) rotate(5)">
          <path d={`M-110 0 L110 0 L${118 + 6 * s_(a * 4)} ${430 * abre} Q0 ${430 * abre + 30} -118 ${430 * abre} Z`} fill="#fffaf0" stroke={L} strokeWidth={5} strokeLinejoin="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => (60 + i * 60 < 410 * abre ? <g key={i}><rect x={-86} y={46 + i * 60} width={28} height={28} fill="none" stroke={L} strokeWidth={4} /><path d={`M-40 ${62 + i * 60} q30 -10 60 0 t${50 + (i % 3) * 16} 0`} fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" opacity={0.6} /></g> : null))}
          <rect x={-134} y={-30} width={268} height={52} rx={24} fill="#efdcae" stroke={L} strokeWidth={5} />
        </g>
      </g>
      {proib > 0 && <Placa x={1360} y={252} w={1000} rot={-3} linhas={[["*DEUS PROÍBE:*", 120], ["PEDIR RESPOSTA", 100]]} s={proib} />}
      {a >= P.proibe && <Impacto a={a} de={P.proibe} x={1360} y={252} r={360} n={12} />}
    </V>
  );
};

// ---------------------------------------------------------------- S8 — sinal, conselho, recado: cada cartão leva um X
const CARTOES = [
  { t: P.sinal, titulo: "SINAL", fundo: "#cfe4c2", Icone: IconeSinal, x: 800, rot: -4 },
  { t: P.conselho, titulo: "CONSELHO", fundo: "#f6dba0", Icone: IconeConselho, x: 1225, rot: 2 },
  { t: P.recado, titulo: "RECADO", fundo: "#cfe4ee", Icone: IconeRecado, x: 1650, rot: -2 },
];
const cena8 = (a: number) => {
  const n = CARTOES.filter((c) => a >= c.t + 0.34).length;
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} />
      <rect x={-200} y={-200} width={2400} height={1500} fill="#fff4d8" opacity={0.45} />
      <g filter="url(#t2)">
        <Ov id="p2o8" a={a} k={2} x={320} y={1190} s={2.7} expr={n > 0 ? "surpresa" : "fala"} boca={0.6} vira={0.5} olho={[16, -10]} incl={3 * balanco(a, CARTOES.map((c) => c.t + 0.34), 3, 2.4, 3)} orelha={n * 0.22} maoE={[-70, -70]} maoD={n >= 3 ? [70, -62] : [100, -150]} />
      </g>
      {CARTOES.map((c) => {
        const ent = salta(a, c.t - 0.14, 0.3, 1.8), x = k01(a, c.t + 0.26, c.t + 0.42);
        if (ent <= 0) return null;
        const tr = x >= 1 ? balanco(a, [c.t + 0.42], 4, 3, 5) : 0;
        return (
          <g key={c.titulo} transform={`translate(${c.x} ${lerp(900, 580, Math.min(1, ent))}) rotate(${c.rot + tr}) scale(${ent})`} filter="url(#t2)">
            <Cartao2 titulo={c.titulo} fundo={c.fundo}><c.Icone a={a} /></Cartao2>
            <g transform="translate(62 14) scale(0.62)"><Xis k={x} /></g>
          </g>
        );
      })}
      {CARTOES.map((c) => <Impacto key={c.titulo} a={a} de={c.t + 0.4} x={c.x + 62} y={594} r={160} n={10} />)}
    </V>
  );
};

// ---------------------------------------------------------------- S9 — Isaías chega no pátio e desenrola o pergaminho
const PovoAtras: React.FC<{ a: number }> = ({ a }) => {
  const q1 = suave(a, P.isaias + 0.7, P.isaias + 1.0), q2 = suave(a, P.vivos - 0.5, P.vivos - 0.2);
  return (
    <g filter="url(#t2)">
      <Ps id="p2p1" a={a} k={3} x={190} y={930} s={1.5} tunica="#c96a52" cabeca="turbante" cabecaCor="#f3e6c8" barba="curta" pele={PELE.media} expr={q1 > 0.5 ? "espanto" : "calmo"} vira={lerp(0.1, 0.7, q1) - 0.3 * q2} incl={4 * q1} />
      <Ps id="p2p2" a={a} k={4} x={420} y={905} s={1.45} {...MARTA2} tunica="#7fa3c4" cabecaCor2="#5f86ad" expr={q1 > 0.5 ? "espanto" : "calmo"} vira={lerp(0.2, -0.7, q1) + 0.5 * q2} incl={-4 * q1} maoD={[30, -190]} />
      <Ps id="p2p3" a={a} k={5} x={1740} y={925} s={1.5} tunica="#e6c06a" cabeloTipo="cacheado" cabelo="#3f2718" barba="cheia" pele={PELE.morena} expr="calmo" vira={-0.6 + 0.35 * q2} incl={-3 + 6 * q2} />
    </g>
  );
};
const Isaias: React.FC<{ a: number; x: number; y: number; s: number; abre: number; m1: number; m2: number; py: number }> = ({ a, x, y, s, abre, m1, m2, py }) => {
  const W = 90 + 870 * abre, mx = (W / 2 + 6) / s, my = (py + 40 - y) / s;
  return (
    <g>
      <Ps id={`p2is${Math.round(s * 10)}`} a={a} k={2} x={x} y={y} s={s} {...PROFETA2} expr={a > P.vivos ? "espanto" : "fala"} boca={boca(a, "I1c") > 0.05 ? 0.35 + 0.55 * Math.abs(s_(a * 13)) : 0} incl={2.5 * s_(a * 2.4)} maoE={[-30, -140]} maoD={[30, -140]} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <Braco lado={-1} mao={[-mx, my]} cor={PROFETA2.tunica as string} pele={PELE.escura} de={[-48, -216]} />
        <Braco lado={1} mao={[mx, my]} cor={PROFETA2.tunica as string} pele={PELE.escura} de={[48, -216]} />
      </g>
      <g transform={`translate(${x} ${py})`}><PergaminhoIsaias abre={abre} m1={m1} m2={m2} />
        {[-1, 1].map((l) => <g key={l} transform={`translate(${l * (W / 2 + 8)} 40)`}><ellipse rx={36} ry={32} fill={PELE.escura} stroke={L} strokeWidth={9} /><path d={`M${-l * 30} -12 h${l * 22} M${-l * 32} 6 h${l * 24}`} stroke={L} strokeWidth={5} strokeLinecap="round" /></g>)}
      </g>
    </g>
  );
};
const cena9 = (a: number) => {
  const abre = Easing.inOut(Easing.cubic)(k01(a, P.isaias + 0.35, P.vao - 0.15));
  return (
    <V>
      <Patio a={a} />
      <PovoAtras a={a} />
      <g filter="url(#t2)"><Isaias a={a} x={1060} y={1110} s={2.2} abre={abre} m1={0} m2={0} py={780} /></g>
      {ET("IS 8:19", P.isaias + 0.15, 1550, 250, 92, 3)}
    </V>
  );
};
const cena10 = (a: number) => (
  <V>
    <g transform="translate(-190 -120) scale(1.2)"><Patio a={a} /></g>
    <PovoAtras a={a} />
    <Luzinha x={960} y={720} rx={620} ry={300} op={0.6} />
    <g filter="url(#t2)"><Isaias a={a} x={960} y={1300} s={3.0} abre={1} m1={k01(a, P.consultar - 0.1, P.consultar + 0.25)} m2={k01(a, P.vivos - 0.62, P.vivos - 0.32)} py={735} /></g>
    <Brilhos a={a} pts={[[420, 520, 26], [1520, 540, 30], [1500, 920, 20]]} />
  </V>
);

// ---------------------------------------------------------------- S11 — chora abraçada com a foto; a ovelha abraça a mãe
const cena11 = (a: number) => {
  const chega = Easing.out(Easing.cubic)(k01(a, C.s11, P.abracada + 0.2)), aperta = suave(a, P.abracada - 0.1, P.abracada + 0.3), bal = 1.6 * s_((a - C.s11) * 2.4);
  return (
    <V>
      <g transform="translate(-190 -110) scale(1.2)"><Cozinha a={a} retrato={false} gel={false} luz={0.15} /></g>
      <Luzinha x={960} y={620} rx={620} ry={520} op={0.75} />
      <g transform={`rotate(${bal} 960 1300)`} filter="url(#t2)">
        <Mae id="p2m11" a={a} x={1060} y={1330} s={3.0} expr={aperta > 0.6 ? "olhos-fechados" : "chora"} lagrima={0.25 + 0.6 * k01(a, C.s11, C.s11 + 1.8)} incl={-9} vira={-0.3} maoE={[-50, -150]} maoD={[50, -150]} semAvental />
        <g transform="translate(1060 1330) scale(3)">
          <g transform="translate(4 -180) rotate(6)"><FotoVo id="p2f" w={78} h={94} /></g>
          <Abraco2 cor={MAE_COR} pele={MAE_PELE} y={-10} />
        </g>
        <Ov id="p2o11" a={a} k={1} x={lerp(380, 640, chega)} y={1180} s={2.3} rot={lerp(0, 9, aperta)} expr={aperta > 0.5 ? "doce" : "triste"} vira={0.6} incl={lerp(0, 12, aperta)} orelha={0.4} maoE={[lerp(-70, 30, aperta), lerp(-62, -70, aperta)]} maoD={[lerp(70, 180, aperta), lerp(-62, -100, aperta)]} />
      </g>
      {[0, 1, 2].map((i) => { const p = (a - P.abracada) * 0.6 - i * 0.28; return p > 0 && p < 1 ? <path key={i} transform={`translate(${520 + i * 70 + 18 * s_(p * 7)} ${520 - p * 220}) scale(${1.6 + i * 0.3})`} d="M0 12 C-22 -4 -14 -22 0 -10 C14 -22 22 -4 0 12 Z" fill="#e2705a" stroke={L} strokeWidth={2.6} opacity={1 - p * p} /> : null; })}
      <Brilhos a={a} pts={[[360, 420, 26], [1560, 360, 32], [1640, 760, 24]]} />
    </V>
  );
};

// ---------------------------------------------------------------- S12 — a pergunta, faz pra Deus: o "?" sobe pela janela até o céu
const cena12 = (a: number) => {
  const junta = suave(a, C.s12, C.s12 + 0.45), sobe = Easing.inOut(Easing.sin)(k01(a, P.pergunta, INI.cta - 0.1)), luz = suave(a, P.deus - 0.3, P.deus + 0.4);
  const mE: [number, number] = [lerp(-48, -11, junta), lerp(-140, -186, junta)], mD: [number, number] = [-mE[0], mE[1]];
  const bx = lerp(730, 1400, sobe) + 34 * s_(sobe * 9), by = lerp(420, 215, Easing.out(Easing.quad)(sobe)), bs = salta(a, P.pergunta - 0.05, 0.3);
  return (
    <V>
      <Cozinha a={a} retrato={false} gel={false} />
      <rect x={-300} y={-300} width={2520} height={848} fill="#fbe8bf" />
      <g filter="url(#t2)"><JanelaCeu a={a} luz={luz} /></g>
      <path d="M960 660 L1790 660 L1200 1300 L300 1300 Z" fill="#fff3c0" opacity={0.3 + 0.2 * luz} />
      <g filter="url(#t2)">
        <Mae id="p2m12" a={a} x={470} y={1250} s={2.75} expr={a > P.deus ? "sorri" : "calmo"} vira={0.55} incl={-7 * suave(a, P.pergunta, P.pergunta + 0.6)} maoE={mE} maoD={mD} />
        <g transform="translate(470 1250) scale(2.75)"><Braco lado={-1} mao={mE} cor={MAE_COR} pele={MAE_PELE} /><Braco lado={1} mao={mD} cor={MAE_COR} pele={MAE_PELE} /></g>
      </g>
      <Mesa x0={-60} x1={900} y0={900} alt={150} />
      <g filter="url(#t2)">
        <g transform="translate(150 775) rotate(-3)"><FotoVo id="p2g" w={180} h={218} pe /></g>
        <g transform="translate(790 896)"><Xicara a={a} s={1.3} /></g>
      </g>
      {bs > 0 && <g>
        {[0.25, 0.55].map((f) => <circle key={f} cx={lerp(640, bx, f)} cy={lerp(520, by, f)} r={10 + 20 * f} fill="#fffdf6" stroke={L} strokeWidth={5} opacity={Math.min(1, bs)} />)}
        <g transform={`translate(${bx} ${by}) scale(${bs * lerp(1.45, 1.25, sobe)})`} filter="url(#t2)">
          <circle r={130} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
          <path d="M-70 20 C-104 16 -100 -40 -62 -38 C-60 -86 10 -100 34 -64 C76 -88 112 -40 82 -8 C106 22 72 60 38 46 C20 84 -46 76 -46 46 C-64 56 -82 42 -70 20 Z" fill="#fffdf6" stroke={L} strokeWidth={6} strokeLinejoin="round" />
          <text y={34} fontFamily={FONTE.titulo} fontSize={120} fill={COR.verm} stroke={L} strokeWidth={3} textAnchor="middle">?</text>
        </g>
      </g>}
      {luz > 0 && <Brilhos a={a} pts={[[1180, 160, 30 * luz], [1660, 240, 36 * luz], [1330, 420, 22 * luz]]} />}
      <Placa x={1375} y={810} w={900} rot={-1.6} linhas={[["A PERGUNTA, FAZ", 100], ["*PRA DEUS*", 140]]} s={salta(a, P.faz - 0.06, 0.28)} />
    </V>
  );
};

export const PLANOS_2: Plano[] = [
  { de: C.s1, virada: true, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: cena1 },
  { de: C.s2, cam: push(1.0, 1.05, 960, 540, 1000, 560), cena: cena2 },
  { de: C.s3, cam: push(1.0, 1.05, 960, 540, 900, 520), cena: cena3 },
  { de: C.s4, cam: push(1.0, 1.06, 960, 540, 880, 560), cena: cena4 },
  { de: C.s5, cam: push(1.0, 1.05, 960, 560, 1010, 600), cena: cena5 },
  { de: C.s6, cam: push(1.0, 1.07, 960, 540, 1100, 520), cena: cena6 },
  { de: C.s7, cam: push(1.0, 1.05, 960, 540, 900, 560), cena: cena7 },
  { de: C.s8, cam: push(1.0, 1.03), cena: cena8 },
  { de: C.s9, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: cena9 },
  { de: C.s10, cam: push(1.0, 1.05, 960, 560, 960, 640), cena: cena10 },
  { de: C.s11, cam: push(1.0, 1.06, 960, 540, 940, 560), cena: cena11 },
  { de: C.s12, cam: push(1.0, 1.04, 960, 540, 1100, 500), cena: cena12 },
];
export const APOIO_2: Ap[] = [
  { t: P.um - 0.05, txt: "CONVERSAR COM A *FOTO* DA VÓ", ate: P.e - 0.1 },
  { t: P.saudade - 0.05, txt: "SENTIR FALTA É *AMOR*" },
  { t: P.na - 0.05, txt: "*JESUS* TAMBÉM CHOROU" },
  { t: P.proibe - 0.05, txt: "PEDIR RESPOSTA *AOS MORTOS*" },
  { t: P.isaias - 0.05, txt: "A PERGUNTA DE *ISAÍAS*" },
  { t: P.chora - 0.05, txt: "PODE *CHORAR* E ABRAÇAR", ate: P.mas - 0.1 },
  { t: P.pergunta - 0.05, txt: "DEUS *OUVE* VOCÊ", ate: P.faz - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: C.s1, sfx: "pagina", forca: 0.5 }, { t: C.s1 + 0.3, sfx: "agua_derramar", forca: 0.3 }, { t: C.s2 + 0.05, sfx: "pop", forca: 0.4 }, { t: P.foto + 0.42, sfx: "pop", forca: 0.35 },
  { t: C.s3, sfx: "porta", forca: 0.3 }, { t: P.pecado, sfx: "tum", forca: 0.45 }, { t: C.s4, sfx: "abraco", forca: 0.35 }, { t: P.nao, sfx: "ding", forca: 0.45 },
  { t: C.s5, sfx: "passaros", forca: 0.3 }, { t: P.chorou, sfx: "gota", forca: 0.45 },
  { t: C.s7 + 0.15, sfx: "papel_arranca", forca: 0.3 }, { t: P.proibe, sfx: "carimbo", forca: 0.5 },
  { t: P.sinal - 0.1, sfx: "pop", forca: 0.4 }, { t: P.sinal + 0.3, sfx: "carimbo", forca: 0.45 }, { t: P.conselho - 0.1, sfx: "pop", forca: 0.4 }, { t: P.conselho + 0.3, sfx: "carimbo", forca: 0.45 },
  { t: P.recado - 0.1, sfx: "pop", forca: 0.4 }, { t: P.recado + 0.3, sfx: "carimbo", forca: 0.45 },
  { t: C.s9, sfx: "whoosh", forca: 0.35 }, { t: P.isaias + 0.35, sfx: "pagina", forca: 0.45 }, { t: P.vivos - 0.6, sfx: "marca_texto", forca: 0.45 },
  { t: P.abracada, sfx: "abraco", forca: 0.35 }, { t: P.pergunta, sfx: "luz", forca: 0.35 }, { t: P.faz, sfx: "pop", forca: 0.35 }, { t: P.deus, sfx: "coral_brilho", forca: 0.4 },
];

