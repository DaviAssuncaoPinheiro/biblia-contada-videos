// Ep. 33 — PARTE 4: item 2, SUA RESPOSTA (I2–I2g). O Diabinho aposta no que você vai responder e perde: Jó, duas vezes; e você, hoje.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { PELE } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Camelo28 } from "../28-presepio-que-nao-esta-na-biblia/kit28";
import { c01, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Balao, Campo27, Diabo26, Ficha33, FundoRaios, J27, JO33, JOPOBRE33, Mesa, Placa, Placar30, Rafa, Rebanho33, Ref26, Sala33 } from "./kit33";
import { Album4, Aposta4, Bola4, Caneca4, Caneta4, Carta4, CasaJo4, Chip4, Cobertor4, Febre4, Joelhos4, Pilha4, Tomba4, Tombo4, TurbanteVidente4 } from "./elenco4";

const L = J27.stroke as string, s_ = Math.sin, abs = Math.abs;
const M = {
  dois: w("I2", "Dois"), nao: w("I2", "não"), que: w("I2", "que"), vai: w("I2", "vai"), resp: w("I2", "responder"),
  jo: w("I2b", "Jó"), rico: w("I2b", "rico"), diabo: w("I2b", "diabo"), deus: w("I2b", "Deus"), tira: w("I2b", "tira"), tudo: w("I2b", "tudo"), e2: w("I2b", "e", 2), xing: w("I2b", "xingar"), cara: w("I2b", "cara"),
  cert: w("I2c", "certeza"), par: w("I2c", "Parecia"), apos: w("I2c", "aposta"),
  num: w("I2d", "num"), so: w("I2d", "só"), perdeu: w("I2d", "perdeu"), dtudo: w("I2d", "tudo"), caiu: w("I2d", "caiu"), joe: w("I2d", "joelhos"), chor: w("I2d", "chorando"), falou: w("I2d", "falou"),
  deu: w("I2e", "deu"), tirou: w("I2e", "tirou"), bend: w("I2e", "Bendito"), nome: w("I2e", "nome"),
  err: w("I2f", "Errou"), ai: w("I2f", "Aí"), novo: w("I2f", "novo"), agora: w("I2f", "agora"), saude: w("I2f", "saúde"), xinga: w("I2f", "xinga"), ejo: w("I2f", "E"), naox: w("I2f", "não"), err2: w("I2f", "Errou", 2), vezes: w("I2f", "vezes"),
  viu: w("I2g", "viu"), cair: w("I2g", "cair"), acha: w("I2g", "acha"), sabe: w("I2g", "sabe"), final: w("I2g", "final"), soq: w("I2g", "Só"), acorda: w("I2g", "acorda"), forca: w("I2g", "força"), mesmo: w("I2g", "mesmo"), fala: w("I2g", "fala"), gdeus: w("I2g", "Deus"), ele: w("I2g", "ele", 2), perde: w("I2g", "perde"), aposta: w("I2g", "aposta"),
};
const C = {
  p1: INI.i2, p2: D(T.I2b - 0.08), p3: D(M.diabo - 0.3), p4: D(M.e2 - 0.06), p5: D(T.I2c - 0.08), p6: D(T.I2d - 0.08), p7: D(M.caiu - 0.3), p8: D(T.I2e - 0.08), p9: D(M.bend - 0.08),
  p10: D(M.err - 0.06), p11: D(M.ai - 0.08), p12: D(M.agora - 0.08), p13: D(M.ejo - 0.08), p14: D(M.err2 - 0.08), p15: D(T.I2g - 0.08), p16: D(M.acha - 0.1), p17: D(M.soq - 0.08), p18: D(M.mesmo - 0.14), p19: D(M.ele - 0.08),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const Feixes: React.FC<{ x: number; y: number; a: number; o?: number }> = ({ x, y, a, o = 0.5 }) => <g opacity={o}>{[100, 122, 144, 166].map((g, i) => { const r = ((g + 2 * s_(a * 1.4 + i)) * Math.PI) / 180, d = 0.05; return <path key={g} d={`M${x} ${y} L${x + 1800 * Math.cos(r - d)} ${y + 1800 * Math.sin(r - d)} L${x + 1800 * Math.cos(r + d)} ${y + 1800 * Math.sin(r + d)} Z`} fill="#fff1b8" />; })}</g>;
const Fundo: React.FC<{ id: string; z?: number }> = ({ id, z = 1.24 }) => <g transform={`translate(${-960 * (z - 1)} ${-1000 * (z - 1)}) scale(${z})`}><Campo27 id={id} /></g>;

// ---------------------------------------------------------------- P1 — a tenda de vidente: bola de cristal só dá "?" e a ovelha embaralha tudo
const c1 = (a: number) => {
  const q = k01(a, M.vai - 0.1, M.vai + 0.55), mexe = a > M.que - 0.15;
  return <V>
    <FundoRaios a={a} cx={1220} cy={560} />
    <g filter="url(#t2)">
      <Diabo26 x={1080} y={1020} s={2.45} expr={q > 0.2 ? "susto" : "esforco"} olho={q > 0.2 ? [0, -12] : [12, 4]} maoE={q > 0.2 ? [-150, -230] : [-106, -86 + 6 * s_(a * 9)]} maoD={q > 0.2 ? [150, -230] : [108, -120 + 6 * s_(a * 9 + 2)]} fase={a * 7} suor={q > 0.2} />
      <g transform="translate(1080 1020) scale(2.45)"><TurbanteVidente4 /></g>
      <Mesa x0={640} x1={1780} y0={800} alt={170} cor="#8a6bab" />
      <g transform="translate(1530 815)"><Bola4 a={a} s={1.05} /></g>
      {[0, 1, 2, 3, 4].map((i) => { const x = 850 + i * 108, vx = [-420, -130, 60, 300, 520][i], vy = [520, 760, 640, 800, 560][i]; return <g key={i} transform={`translate(${x + vx * q + (mexe && q === 0 ? 30 * s_(a * 16 + i * 2) : 0)} ${820 - vy * q + 560 * q * q})`}><Carta4 s={0.9} costas={i % 2 === 0} rot={(i - 2) * 7 + (i % 2 ? 1 : -1) * 400 * q} /></g>; })}
      <Ov id="p4a" a={a} k={1} x={440} y={1210} s={2.6} expr={q > 0 ? "ri" : mexe ? "firme" : "surpresa"} vira={0.7} olho={[22, -4]} pulo={q > 0 ? 18 * abs(s_(a * 9)) : 0} maoE={q > 0 ? [-80, -210] : [-30, -100]} maoD={q > 0 ? [110, -220] : mexe ? [150 + 26 * s_(a * 18), -130 + 14 * s_(a * 23)] : [96, -130]} />
    </g>
    <Placa x={1555} y={180} w={660} rot={2} linhas={[["O QUE VOCÊ VAI", 78], ["*RESPONDER?*", 98]]} s={salta(a, M.que - 0.12, 0.3)} />
  </V>;
};
// ---------------------------------------------------------------- P2/P6 — a fazenda do Jó (rica, depois cai tudo)
const Fazenda: React.FC<{ a: number; qCam?: number; qCam2?: number; qReb?: number; qCasa?: number }> = ({ a, qCam = 0, qCam2 = 0, qReb = 0, qCasa = 0 }) => <g>
  <Tomba4 x={1500} y={800} q={qCasa}><CasaJo4 /></Tomba4>
  <Tomba4 x={330} y={830} q={qCam} lado={-1}><Camelo28 a={a} s={0.95} /></Tomba4>
  <Tomba4 x={760} y={770} q={qCam2} lado={-1}><Camelo28 a={a + 1.3} s={0.66} manta="#3f7f6a" /></Tomba4>
  <Tomba4 x={0} y={900} q={qReb}><g transform="translate(0 -900)"><Rebanho33 a={a} n={5} x0={60} x1={760} y={900} s={0.9} /><Rebanho33 a={a + 0.7} n={3} x0={1330} x1={1900} y={880} s={0.95} /></g></Tomba4>
</g>;
const c2 = (a: number) => <V>
  <Fundo id="p4f2" z={1.12} />
  <g filter="url(#t2)">
    <Fazenda a={a} />
    {[[1180, 1000, 7], [1270, 1030, 5], [1110, 1045, 4]].map(([x, y, n], i) => <g key={i} transform={`translate(${x} ${y}) scale(${salta(a, C.p2 + 0.15 + i * 0.12, 0.3)})`}><Pilha4 n={n} cor="#f2c94c" /></g>)}
    <Ps id="p4jo2" a={a} {...JO33} x={930} y={1110} s={2.15} expr="sorri" maoE={[-104, -176 + 4 * s_(a * 4)]} maoD={[104, -176 - 4 * s_(a * 4)]} />
    <Ov id="p4b" a={a} k={1} x={420} y={1180} s={1.95} expr={a > M.rico - 0.1 ? "surpresa" : "feliz"} vira={0.7} olho={[22, -10]} maoE={[-46, -100]} maoD={[112, -170]} />
  </g>
  <Brilhos a={a} pts={[[1180, 820, 30], [1330, 960, 26], [700, 420, 30]]} />
  <Placa x={1340} y={170} w={820} rot={2} linhas={[["JÓ: O *MAIS RICO*", 92]]} s={salta(a, M.rico - 0.1, 0.3)} />
</V>;
// ---------------------------------------------------------------- P3 — o Diabinho cochicha pro alto
const c3 = (a: number) => <V>
  <Fundo id="p4f3" />
  <Luz x={1900} y={0} rx={760} ry={640} o={0.95} /><Feixes x={1900} y={-60} a={a} o={0.75} />
  <g filter="url(#t2)">
    <Diabo26 x={880} y={1170} s={2.6} rot={8 + 2 * s_(a * 2.4)} expr="sonso" olho={[12, -12]} boca={a > M.deus ? 0.25 + 0.5 * abs(s_(a * 11)) : 0.2} maoE={[-130, -80]} maoD={[66 + 4 * s_(a * 5), -132]} fase={a * 5} garraD />
    <Ov id="p4c" a={a} k={1} x={370} y={1220} s={2.3} expr={a > M.tira ? "surpresa" : "firme"} vira={0.8} olho={[22, -6]} incl={6} maoE={a > M.tira ? [-24, -176] : [-46, -96]} maoD={a > M.tira ? [30, -170] : [108, -150]} />
  </g>
  <Brilhos a={a} pts={[[1600, 160, 36], [1760, 380, 28], [1450, 90, 24]]} />
  <Balao x={1500} y={390} w={700} h={260} tam={96} ponta={[1085, 815]} txt={["TIRA *TUDO*", "DELE!"]} s={salta(a, M.tira - 0.08, 0.3)} />
  <Ref26 x={1640} y={870} txt="JÓ 1:11" s={salta(a, M.tudo, 0.3)} />
</V>;
// ---------------------------------------------------------------- P4 — "e ele vai te xingar": o Diabinho ensaia um Jó furioso, de barba postiça
const c4 = (a: number) => { const g = a > M.xing - 0.08, sh = g ? 6 * s_(a * 40) : 0; return <V>
  <FundoRaios a={a} cx={880} cy={640} />
  <g filter="url(#t2)">
    <g transform={`translate(${sh} 0)`}>
      <Diabo26 x={860} y={1230} s={3.05} expr={g ? "grita" : "sonso"} boca={g ? 1 : 0.3} olho={[10, 0]} maoE={g ? [-150, -250 + 14 * s_(a * 18)] : [-120, -90]} maoD={g ? [150, -250 + 14 * s_(a * 18 + 2)] : [120, -150]} fase={a * 14} />
      <g transform="translate(860 1230) scale(3.05)">
        <path d="M-62 -244 C-80 -300 -40 -330 0 -330 C40 -330 80 -300 62 -244 C40 -262 -40 -262 -62 -244 Z" fill="#fbf2de" {...J27} />
        <path d="M-60 -272 C-20 -300 26 -300 62 -282" stroke="#d9c7a0" strokeWidth={6} fill="none" />
        <path d={`M-66 -168 Q-40 -140 -40 -146 Q0 ${g ? -118 : -134} 40 -146 Q40 -140 66 -168 C76 -100 34 -52 0 -44 C-34 -52 -76 -100 -66 -168 Z`} fill="#b7b0a6" {...J27} />
        <path d="M-66 -170 L-84 -196 M66 -170 L84 -196" stroke={L} strokeWidth={3} />
      </g>
    </g>
    <Ov id="p4d" a={a} k={1} x={270} y={1240} s={2.1} expr="firme" vira={0.8} olho={[22, -10]} incl={-4} maoE={[-30, -108]} maoD={[30, -108]} />
  </g>
  <Balao x={1500} y={330} w={560} h={240} tam={140} ponta={[1140, 700]} txt={["*#@%&!*"]} s={salta(a, M.xing - 0.06, 0.25)} rot={g ? 3 * s_(a * 30) : 0} />
</V>; };
// ---------------------------------------------------------------- P5 — aposta ganha: empurra as fichas e põe o pé pra cima
const c5 = (a: number) => {
  const planta = salta(a, M.cert - 0.3, 0.35), rel = suave(a, M.par - 0.1, M.par + 0.35);
  return <V>
    <Fundo id="p4f5" />
    <g filter="url(#t2)">
      {/* cadeira de praia */}
      <path d="M1560 330 Q1660 320 1680 420 L1720 1060 L1650 1060 Z" fill="#e2705a" {...J27} strokeWidth={8} opacity={rel} />
      <Diabo26 x={lerp(1340, 1450, rel)} y={1050} s={2.35} rot={lerp(0, 17, rel)} expr={rel > 0.5 ? "ri" : "sonso"} olho={[-10, 2]} maoE={rel > 0.5 ? [-40, -292] : [-190, -100]} maoD={rel > 0.5 ? [100, -276] : [110, -130]} fase={a * 4} />
      <Mesa x0={620} x1={1520} y0={850} alt={150} cor="#3f7f6a" />
      {[[1010, 7, "#d8604a"], [1140, 9, "#6f93b8"], [1270, 6, "#f2c94c"]].map(([x, n, c], i) => <g key={i} transform={`translate(${(x as number) - 190 * suave(a, C.p5 + 0.05, C.p5 + 0.6)} ${870})`}><Pilha4 n={n as number} cor={c as string} /></g>)}
      <g transform={`translate(720 ${lerp(-300, 560, planta)}) rotate(${2 * s_(a * 3)})`}><Aposta4 w={470} pe={240} linhas={[["VAI", 100], ["*XINGAR*", 132]]} /></g>
      {/* óculos escuros de quem já ganhou */}
      {rel > 0 && <g transform={`translate(${lerp(1340, 1450, rel)} 1050) rotate(${lerp(0, 17, rel)}) scale(2.35) translate(0 ${lerp(-90, 0, salta(a, M.par, 0.35))})`} opacity={rel}>{[-34, 34].map((x) => <path key={x} d={`M${x - 26} -202 L${x + 26} -202 Q${x + 26} -168 ${x} -168 Q${x - 26} -168 ${x - 26} -202 Z`} fill="#2f2a3a" {...J27} strokeWidth={3} />)}<path d="M-8 -198 Q0 -206 8 -198 M-60 -200 L-80 -206 M60 -200 L80 -206" stroke={L} strokeWidth={4} fill="none" /><path d="M-52 -196 L-40 -180 M16 -196 L28 -180" stroke="#fffdf6" strokeWidth={4} strokeLinecap="round" /></g>}
      {/* pés pra cima na mesa */}
      {rel > 0 && [0, 1].map((i) => <g key={i} opacity={rel} transform={`translate(${1270 + i * 120} ${778 - i * 14}) rotate(${-10 + 8 * s_(a * 6 + i)})`}><path d="M10 20 Q80 70 170 40" stroke={L} strokeWidth={48} fill="none" strokeLinecap="round" /><path d="M10 20 Q80 70 170 40" stroke="#6a5278" strokeWidth={33} fill="none" strokeLinecap="round" /><ellipse rx={46} ry={58} fill="#6a5278" {...J27} strokeWidth={7} /><ellipse cy={14} rx={24} ry={24} fill="#e88f9c" />{[-24, 0, 24].map((x) => <circle key={x} cx={x} cy={-30 + abs(x) * 0.3} r={11} fill="#e88f9c" />)}</g>)}
      <Ov id="p4e" a={a} k={1} x={330} y={1240} s={2.1} expr={rel > 0.5 ? "firme" : "surpresa"} vira={0.8} olho={[22, -4]} maoE={[-30, -104]} maoD={rel > 0.5 ? [30, -104] : [108, -170]} />
    </g>
    <Placa x={1380} y={180} w={760} rot={2} linhas={[["*APOSTA GANHA?*", 92]]} s={salta(a, M.apos - 0.1, 0.3)} />
  </V>;
};
// ---------------------------------------------------------------- P6 — num dia só: o camelo, o rebanho e a casa tombam como recorte de papel
const c6 = (a: number) => {
  const t1 = M.num, t2 = M.so, t3 = M.perdeu, t4 = M.dtudo, pobre = a >= M.dtudo + 0.2;
  return <V>
    <Fundo id="p4f6" z={1.12} />
    <g filter="url(#t2)">
      <Fazenda a={a} qCam={k01(a, t1, t1 + 0.55)} qCam2={k01(a, t2, t2 + 0.55)} qReb={k01(a, t3, t3 + 0.55)} qCasa={k01(a, t4 - 0.1, t4 + 0.45)} />
      <Ps id="p4jo6" a={a} {...(pobre ? JOPOBRE33 : JO33)} x={980} y={1110} s={2.15} expr={a > t3 ? "triste" : "espanto"} vira={a < t2 ? -0.8 : a < t3 ? -0.5 : a < t4 ? -0.8 : 0.3} maoE={a < t3 ? [-112, -250] : [-62, -116]} maoD={a < t3 ? [112, -250] : [62, -116]} />
      {pobre && <g transform="translate(980 1110) scale(2.15)" opacity={1 - k01(a, M.dtudo + 0.2, M.dtudo + 0.5)}><circle cy={-200} r={170} fill="#fffaf0" /></g>}
      <Ov id="p4f" a={a} k={1} x={420} y={1180} s={1.95} expr={a > t3 ? "triste" : "surpresa"} vira={0.6} olho={a < t3 ? [-20, -6] : [22, -6]} maoE={[-40, -170]} maoD={[50, -170]} />
    </g>
    <Poeira a={a} de={t1 + 0.4} x={330} y={830} s={1.4} /><Poeira a={a} de={t2 + 0.4} x={760} y={770} /><Poeira a={a} de={t3 + 0.4} x={300} y={900} s={1.4} /><Poeira a={a} de={t4 + 0.3} x={1500} y={800} s={2} />
  </V>;
};
// ---------------------------------------------------------------- P7 — de joelhos, chorando; a ovelha encosta
const Ajoelhado: React.FC<{ id: string; a: number; x: number; y: number; s: number; expr: "chora" | "triste" | "calmo" | "olhos-fechados"; desce?: number; incl?: number; maoE: [number, number]; maoD: [number, number]; lagrima?: number }> = ({ id, a, x, y, s, desce = 1, incl, maoE, maoD, lagrima, expr }) => <g>
  <clipPath id={`${id}k`}><rect x={x - 600} y={-600} width={1200} height={y - 30 * s * c01(desce * 2) + 100 * (1 - c01(desce * 2)) + 600} /></clipPath>
  <g clipPath={`url(#${id}k)`}><Ps id={id} a={a} {...JOPOBRE33} x={x} y={y + 58 * s * desce} s={s} expr={expr} incl={incl} maoE={maoE} maoD={maoD} lagrima={lagrima} /></g>
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k01(desce, 0.5, 0.9)}><Joelhos4 cor="#d9c7a0" pele={PELE.media} /></g>
</g>;
const c7 = (a: number) => {
  const d = Easing.in(Easing.quad)(k01(a, M.caiu - 0.1, M.joe + 0.1)), enc = suave(a, M.chor - 0.3, M.chor + 0.4);
  return <V>
    <Fundo id="p4f7" />
    <g filter="url(#t2)">
      <Ajoelhado id="p4jo7" a={a} x={1070} y={1040} s={2.4} desce={d} expr="chora" incl={lerp(0, 9, d)} maoE={[-46, -150]} maoD={[46, -150]} lagrima={(a * 1.3) % 1} />
      <Ov id="p4g" a={a} k={1} x={lerp(420, 800, enc)} y={1090} s={2} rot={7 * enc} expr={enc > 0.8 ? "chora" : "triste"} vira={0.7} olho={[20, -6]} incl={10 * enc} lagrima={enc > 0.8 ? (a * 1.1) % 1 : 0} maoE={[-52, -92]} maoD={[lerp(70, 140, enc), lerp(-70, -150, enc)]} />
      {[[1560, 990], [330, 1010], [1720, 1030]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q${6 + 6 * s_(a * 2 + i)} -34 24 -46 M${x} ${y} q-8 -30 -26 -36 M${x} ${y} l0 -38`} stroke="#6f8f4a" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    </g>
    <Poeira a={a} de={M.joe + 0.1} x={1070} y={1040} s={1.6} />
  </V>;
};
// ---------------------------------------------------------------- P8 — close: a lágrima e o olhar pra cima
const c8 = (a: number) => {
  const up = suave(a, M.deu - 0.1, M.tirou), z = 1 + 0.05 * k01(a, C.p8, C.p9);
  return <V>
    <FundoRaios a={a} cx={1180} cy={120} />
    <Luz x={1180} y={60} rx={620} ry={520} o={0.55 + 0.4 * up} />
    <Feixes x={1500} y={-200} a={a} o={0.3 + 0.5 * up} />
    <g filter="url(#t2)">
      <Ps id="p4jo8" a={a} {...JOPOBRE33} x={1140} y={lerp(1990, 1940, up)} s={4.5 * z} expr={up > 0.6 ? "calmo" : "chora"} incl={lerp(8, -5, up)} vira={lerp(-0.2, 0.3, up)} maoE={[-40, -150]} maoD={[40, -150]} lagrima={0.25 + 0.75 * k01(a, C.p8, C.p9)} />
      <Ov id="p4h" a={a} k={1} x={360} y={1290} s={2.3} expr={up > 0.6 ? "doce" : "chora"} vira={0.8} olho={[22, -16]} incl={6} lagrima={up > 0.6 ? 0 : (a * 1.1) % 1} maoE={[-24, -112]} maoD={[24, -112]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P9 — bendito seja o nome do Senhor
const c9 = (a: number) => <V>
  <FundoRaios a={a} cx={1180} cy={300} />
  <Luz x={960} y={150} rx={1000} ry={620} o={0.8} /><Feixes x={1700} y={-260} a={a} o={0.8} />
  <g filter="url(#t2)">
    <Ajoelhado id="p4jo9" a={a} x={720} y={1080} s={2.25} expr="olhos-fechados" incl={-6} maoE={[-118, -250 - 4 * s_(a * 2)]} maoD={[118, -250 - 4 * s_(a * 2 + 1)]} lagrima={0.7} />
    <Ov id="p4i" a={a} k={1} x={270} y={1170} s={1.8} expr="reza" vira={0.6} olho={[14, -10]} incl={4} maoE={[-12, -118]} maoD={[12, -118]} />
  </g>
  <Balao x={1380} y={380} w={1000} h={390} tam={104} ponta={[860, 560]} txt={["BENDITO SEJA", "O *NOME DO*", "*SENHOR*"]} s={salta(a, C.p9 + 0.02, 0.3, 1.2)} />
  <Brilhos a={a} pts={[[560, 280, 34], [1060, 760, 26], [1750, 700, 30]]} />
  <Ref26 x={1620} y={800} txt="JÓ 1:21" s={salta(a, M.nome, 0.3)} />
</V>;
// ---------------------------------------------------------------- P10 — GOLPE: ERROU
const c10 = (a: number) => { const q = k01(a, M.err, M.err + 0.8), vira = k01(a, M.err - 0.06, M.err + 0.12), sc = abs(Math.cos(Math.PI * vira)); return <V>
  <FundoRaios a={a} cx={620} cy={480} />
  <g filter="url(#t2)">
    <Diabo26 x={1370} y={1150} s={2.55} expr="susto" boca={1} olho={[-8, 6]} maoE={[-150, -250]} maoD={[150, -250]} fase={a * 14} suor />
    {Array.from({ length: 11 }, (_, i) => { const g = -2.9 + i * 0.26, v = 620 + (i % 3) * 190; return <g key={i} transform={`translate(${1370 + Math.cos(g) * v * q} ${880 + Math.sin(g) * v * q + 620 * q * q}) rotate(${i * 40 + 500 * q})`}><Chip4 s={1.15} gira={a * 9 + i} cor={["#d8604a", "#6f93b8", "#f2c94c"][i % 3]} /></g>; })}
    <g transform={`translate(620 450) scale(${Math.max(0.06, sc)} 1)`}>{vira < 0.5 ? <Aposta4 w={560} pe={420} linhas={[["VAI", 110], ["*XINGAR*", 150]]} /> : <Aposta4 w={680} pe={420} fundo="#fff3bf" linhas={[["*ERROU!*", 200]]} />}</g>
    <Ov id="p4j" a={a} k={1} x={620} y={1270} s={2.35} ss={amassa(a, [M.err + 0.1], 0.12, 0.3)} expr="ri" vira={0.2} maoE={[-84, -220]} maoD={[84, -220]} />
  </g>
  <Impacto a={a} de={M.err + 0.06} x={620} y={450} r={440} n={14} />
</V>; };
// ---------------------------------------------------------------- P11 — tentou de novo: segunda aposta
const c11 = (a: number) => { const bate = M.novo - 0.05, h = Easing.in(Easing.quad)(k01(a, bate - 0.3, bate)); return <V>
  <Fundo id="p4f11" />
  <g filter="url(#t2)">
    <Diabo26 x={1230} y={1060} s={2.55} expr={a > bate ? "sonso" : "bravo"} olho={[-10, 4]} maoE={[-150, lerp(-290, -180, h)]} maoD={[120, -110]} fase={a * 6} />
    <Mesa x0={560} x1={1700} y0={840} alt={150} cor="#3f7f6a" />
    <g transform={`translate(848 ${lerp(1060 - 290 * 2.55 + 40, 828, h)})`}><Pilha4 n={8} cor="#6f93b8" s={1.25} /></g>
    <g transform={`translate(1520 ${620 + 4 * s_(a * 3)}) rotate(3)`}><Aposta4 w={380} pe={230} linhas={[["*2ª*", 150], ["APOSTA", 88]]} s={salta(a, bate, 0.3)} /></g>
    <Ov id="p4k" a={a} k={1} x={320} y={1230} s={2.1} expr={a > bate ? "surpresa" : "feliz"} vira={0.8} olho={[22, -4]} maoE={[-30, -104]} maoD={[108, -150]} />
  </g>
  <Poeira a={a} de={bate} x={848} y={840} /><Impacto a={a} de={bate} x={848} y={720} r={190} n={9} />
</V>; };
// ---------------------------------------------------------------- P12 — agora na saúde: Jó de cobertor e termômetro (sem ferida)
const Doente: React.FC<{ id: string; a: number; x: number; expr: "triste" | "calmo" | "olhos-fechados"; maos?: boolean }> = ({ id, a, x, expr, maos }) => <g>
  {/* banquinho */}
  <path d={`M${x - 250} 950 L${x + 250} 950 L${x + 236} 1010 L${x - 236} 1010 Z M${x - 210} 1010 L${x - 226} 1180 L${x - 180} 1180 L${x - 160} 1010 Z M${x + 210} 1010 L${x + 226} 1180 L${x + 180} 1180 L${x + 160} 1010 Z`} fill="#a86b3c" {...J27} strokeWidth={7} />
  <Ps id={id} a={a} {...JOPOBRE33} x={x} y={990} s={2.3} expr={expr} incl={3 * s_(a * 1.3)} maoE={[-40, -120]} maoD={[40, -120]} frente={<g><Cobertor4 />{maos && <g>{[-1, 1].map((l) => <ellipse key={l} cx={l * 9} cy={-178} rx={11} ry={20} transform={`rotate(${l * 12} ${l * 9} -178)`} fill={PELE.media} {...J27} strokeWidth={4} />)}</g>}<Febre4 a={a} /></g>} />
</g>;
const c12 = (a: number) => { const x = a > M.xinga - 0.15; return <V>
  <Sala33 cor={["#d5e6e2", "#c3dad5"]} janela={300} />
  <g filter="url(#t2)">
    <Doente id="p4jo12" a={a} x={900} expr="triste" />
    <Diabo26 x={1530} y={1120} s={2.05} espelha rot={x ? -9 : -3} expr="sonso" olho={[12, -2]} maoE={[-90, -90]} maoD={x ? [70, -190] : [120, -130]} fase={a * 7} garraD={x} />
    <g transform={`translate(1650 ${380 + 6 * s_(a * 4)}) rotate(4)`}><Aposta4 w={380} pe={300} linhas={[["VAI", 84], ["*XINGAR*", 106]]} s={salta(a, M.xinga - 0.1, 0.3)} /></g>
    <Ov id="p4l" a={a} k={1} x={360} y={1220} s={2.1} expr="triste" vira={0.8} olho={[22, -6]} incl={5} maoE={[-36, -100]} maoD={[120, -150]} objD={<g transform="translate(14 -8)"><Caneca4 a={a} s={1.1} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P13 — e Jó não xingou
const c13 = (a: number) => { const n = a > M.naox; return <V>
  <FundoRaios a={a} cx={880} cy={400} />
  <Luz x={880} y={360} rx={600} ry={520} o={0.85} />
  <g filter="url(#t2)">
    <Doente id="p4jo13" a={a} x={880} expr="olhos-fechados" maos />
    <Diabo26 x={1550} y={1150} s={2.15} expr={n ? "tonto" : "sonso"} rot={n ? 4 * s_(a * 5) : -6} olho={[-12, 0]} maoE={n ? [-40, -290] : [-110, -100]} maoD={n ? [40, -290] : [100, -120]} fase={a * 8} suor={n} />
    <Ov id="p4m" a={a} k={1} x={360} y={1220} s={2.1} expr={n ? "doce" : "reza"} vira={0.7} olho={[20, -8]} maoE={[-12, -118]} maoD={[12, -118]} />
  </g>
  <Brilhos a={a} pts={[[560, 230, 34], [1200, 300, 28], [1180, 760, 24]]} />
</V>; };
// ---------------------------------------------------------------- P14 — placar: 2 a 0 pro Jó
const c14 = (a: number) => <V>
  <Fundo id="p4f14" />
  <g filter="url(#t2)">
    <g transform="translate(1130 540)"><Placar30 e="JÓ" d="DIABO" ne={a > M.vezes - 0.1 ? "2" : "1"} nd="0" s={1.2 * (1 + 0.05 * (a > M.vezes - 0.1 ? Math.exp(-6 * (a - M.vezes + 0.1)) : 0))} /></g>
    <Diabo26 x={1700} y={1200} s={1.8} expr="medo" olho={[-10, -12]} maoE={[-110, -110]} maoD={[20, -250]} fase={a * 9} suor />
    <Ov id="p4n" a={a} k={1} x={330} y={1230} s={2.3} expr="ri" vira={0.6} olho={[20, -10]} pulo={18 * abs(s_(a * 9))} maoE={[-84, -200]} maoD={[120, -200]} />
  </g>
  <Placa x={1330} y={170} w={820} rot={2} linhas={[["ERROU *2 VEZES*", 100]]} s={salta(a, C.p14 + 0.05, 0.25)} />
</V>;
// ---------------------------------------------------------------- P15 — já viu você cair: o álbum de tombos
const c15 = (a: number) => <V>
  <Sala33 cor={["#e8dcf0", "#dccbe8"]} janela={null} />
  <g filter="url(#t2)">
    <Diabo26 x={1130} y={840} s={2.3} expr={a > M.cair ? "ri" : "sonso"} boca={0.6} olho={[4, 12]} maoE={[-178, 2]} maoD={[178, 2]} fase={a * 5} />
    <g transform="translate(1130 790)"><Album4 vira={k01(a, M.viu - 0.1, M.cair - 0.1)}><g transform="translate(-188 -5) scale(1.05)"><Tombo4 rot={-5} /></g><g transform={`translate(188 -5) scale(${1.05 * (a > M.cair - 0.12 ? salta(a, M.cair - 0.12, 0.25) : 1)})`}><Tombo4 rot={6} /></g></Album4></g>
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1130 + l * 400} 850)`}><circle r={40} fill="#6a5278" {...J27} strokeWidth={7} />{[-24, 0, 24].map((y) => <path key={y} d={`M0 ${y} q${-l * 34} ${y * 0.2} ${-l * 52} ${y * 0.4}`} stroke={L} strokeWidth={22} fill="none" strokeLinecap="round" />)}</g>)}
    <Ov id="p4o" a={a} k={1} x={320} y={1250} s={2.2} expr="firme" vira={0.8} olho={[22, 0]} incl={8} maoE={[-30, -104]} maoD={[30, -104]} />
  </g>
</V>;
// ---------------------------------------------------------------- P16 — acha que já sabe o final: escreve a caneta
const c16 = (a: number) => {
  const k = k01(a, C.p16 + 0.15, M.sabe), x = 975 + 440 * k, y = 640 + (k < 1 ? 14 * s_(a * 30) : 0), ok = a > M.final - 0.1;
  return <V>
    <FundoRaios a={a} cx={1150} cy={560} />
    <g filter="url(#t2)">
      <g transform="translate(1150 575) rotate(-2)"><Ficha33 s={1.34} v={["CAI", "VAI DESISTIR", "?", "?"]} k={1} /></g>
      {/* a 2ª linha vai sendo escrita */}
      <g transform="translate(1150 575) rotate(-2) scale(1.34)"><clipPath id="p4c16"><rect x={-160} y={30} width={370 * k} height={100} /></clipPath><g clipPath="url(#p4c16)"><text x={24} y={102} fontFamily={FONTE.titulo} fontSize={58} fill={L} textAnchor="middle">VAI DESISTIR</text></g></g>
      <Diabo26 x={1700} y={1190} s={2.1} espelha expr={ok ? "ri" : "esforco"} olho={[14, -4]} maoE={[-90, -90]} maoD={[((1700 - (ok ? 1480 : x + 120)) / 2.1), ((ok ? 760 : y - 90) - 1190) / 2.1]} fase={a * 6} garraD />
      <g transform={`translate(${ok ? 1470 : x} ${ok ? 700 : y})`}><Caneta4 s={1.1} /></g>
      <Ov id="p4p" a={a} k={1} x={310} y={1250} s={2.25} expr={ok ? "firme" : "surpresa"} vira={0.8} olho={[22, -6]} maoE={[-30, -104]} maoD={ok ? [30, -104] : [108, -160]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P17–P18 — o quarto de manhã
const Quarto: React.FC<{ a: number; luz?: number }> = ({ a, luz = 0 }) => <g>
  <Sala33 cor={["#dbe9f0", "#cadfe9"]} janela={1560} />
  <Luz x={1560} y={330} rx={300 + 900 * luz} ry={300 + 700 * luz} o={0.45 + 0.45 * luz} />
  {luz > 0 && <Feixes x={1620} y={200} a={a} o={luz * 0.9} />}
  <g filter="url(#t2)">
    <path d="M430 520 Q430 460 500 460 Q570 460 570 520 L570 1010 L430 1010 Z" fill="#a86b3c" {...J27} strokeWidth={8} />
    <path d="M560 660 Q660 600 790 660 L790 800 L560 800 Z" fill="#fffdf6" {...J27} strokeWidth={7} />
    <path d="M500 790 L1520 790 L1520 920 L500 920 Z" fill="#fffaf0" {...J27} strokeWidth={8} />
    <path d="M500 920 L1520 920 L1520 975 L500 975 Z M530 975 L530 1050 L580 1050 L580 975 Z M1440 975 L1440 1050 L1490 1050 L1490 975 Z" fill="#8a5631" {...J27} strokeWidth={7} />
  </g>
</g>;
const Maos: React.FC<{ id: string; a: number; expr: "triste" | "olhos-fechados"; incl: number; afunda: number; junta: number }> = ({ id, a, expr, incl, afunda, junta }) => { const y = 1080 + afunda, s = 2.5; const q = junta; return <g filter="url(#t2)">
  <clipPath id={`${id}k`}><rect x={400} y={-400} width={1200} height={1225} /></clipPath>
  <g clipPath={`url(#${id}k)`}><Rafa id={id} a={a} k={2} x={1000} y={y} s={s} expr={expr} incl={incl} maoE={[lerp(-38, -12, q), lerp(-108, -176, q)]} maoD={[lerp(38, 12, q), lerp(-108, -176, q)]} /></g>
  {[-1, 1].map((l) => <g key={l}><path d={`M${1000 + l * 72} 866 L${1000 + l * 80} 1000`} stroke={L} strokeWidth={92} strokeLinecap="round" /><path d={`M${1000 + l * 72} 866 L${1000 + l * 80} 1000`} stroke="#54708f" strokeWidth={76} strokeLinecap="round" /><ellipse cx={1000 + l * 96} cy={1036} rx={54} ry={28} fill={PELE.morena} {...J27} strokeWidth={8} /></g>)}
  <path d="M862 808 Q1000 790 1138 808 L1156 872 Q1076 904 1000 866 Q924 904 844 872 Z" fill="#54708f" {...J27} strokeWidth={8} />
</g>; };
const c17 = (a: number) => { const cai = suave(a, M.acorda - 0.1, M.forca + 0.2); return <V>
  <Quarto a={a} />
  <Maos id="p4r17" a={a} expr="triste" incl={lerp(2, 12, cai)} afunda={lerp(-14, 26, cai) + 3 * s_(a * 2.2)} junta={0} />
  <g filter="url(#t2)">
    <Ov id="p4q" a={a} k={1} x={360} y={1200} s={2.2} expr="triste" vira={0.8} olho={[22, -6]} incl={6} maoE={[-30, -100]} maoD={[lerp(80, 130, cai), lerp(-110, -145, cai)]} objD={<g transform="translate(16 -10)"><Caneca4 a={a} s={1.15} /></g>} />
  </g>
</V>; };
const c18 = (a: number) => { const j = suave(a, M.mesmo - 0.1, M.mesmo + 0.4), l = suave(a, M.fala - 0.1, M.gdeus + 0.2); return <V>
  <Quarto a={a} luz={l} />
  <Maos id="p4r18" a={a} expr="olhos-fechados" incl={lerp(11, -3, l)} afunda={lerp(26, 0, l)} junta={j} />
  <g filter="url(#t2)">
    <Ov id="p4s" a={a} k={1} x={360} y={1200} s={2.2} expr={l > 0.6 ? "doce" : "reza"} vira={0.7} olho={[20, -10]} incl={4} maoE={[-12, -118]} maoD={[12, -118]} />
  </g>
  <Brilhos a={a} pts={l > 0.4 ? [[780, 260, 34], [1250, 220, 28], [1340, 640, 30], [700, 560, 24]] : []} />
</V>; };
// ---------------------------------------------------------------- P19 — ele perde a aposta: a ficha rasga e as fichas escorregam
const RASGO = "M10 -430 L-30 -300 L26 -200 L-28 -90 L30 20 L-24 130 L22 240 L-20 430";
const c19 = (a: number) => { const r = suave(a, M.perde - 0.05, M.perde + 0.35), q = k01(a, M.aposta - 0.15, M.aposta + 0.75); return <V>
  <FundoRaios a={a} cx={1180} cy={520} />
  <g filter="url(#t2)">
    <Diabo26 x={1150} y={1140} s={2.6} expr={r > 0.2 ? "susto" : "sonso"} boca={r > 0.2 ? 0.9 : 0.3} olho={[0, r > 0.2 ? 10 : 0]} maoE={[-112 - 80 * r, -140]} maoD={[112 + 80 * r, -140]} fase={a * 11} suor={r > 0.3} garraE garraD />
    {[-1, 1].map((l) => <g key={l} transform={`translate(${1150 + l * 250 * r} ${740 + 40 * r * r}) rotate(${l * 15 * r})`}>
      <clipPath id={`p4rz${l > 0 ? "d" : "e"}`}><path d={`${RASGO} L${l * 440} 430 L${l * 440} -430 Z`} /></clipPath>
      <g transform="scale(0.72)"><g clipPath={`url(#p4rz${l > 0 ? "d" : "e"})`}><Ficha33 v={["CAI", "VAI DESISTIR", "?", "?"]} k={4} /></g>{r > 0.02 && <path d={RASGO} fill="none" {...J27} strokeWidth={8} />}</g>
    </g>)}
    {Array.from({ length: 12 }, (_, i) => { const u = c01(q * 1.4 - i * 0.04); return <g key={i} transform={`translate(${1480 + (i % 4) * 92 + 200 * u * u} ${lerp(930 - Math.floor(i / 4) * 30, 1220, u * u)}) rotate(${u * 300 * (i % 2 ? 1 : -1)})`}><Chip4 cor={["#d8604a", "#6f93b8", "#f2c94c"][i % 3]} gira={1.1 + u * 7} /></g>; })}
    <Ov id="p4t" a={a} k={1} x={360} y={1250} s={2.4} expr="ri" vira={0.6} olho={[20, -6]} pulo={r > 0.2 ? 24 * abs(s_(a * 9)) : 0} maoE={[-84, -210]} maoD={[116, -200]} />
  </g>
</V>; };
export const PLANOS_4: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1100, 600), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 940, 640), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c3 },
  { de: C.p4, cam: push(1.02, 1.07, 960, 540, 900, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.04, 960, 540, 1000, 600), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.04, 960, 540, 980, 640), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.06, 960, 540, 1020, 700), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.05, 960, 540, 1140, 520), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 1000, 520), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.02), tremor: (a) => tremor(a, [M.err + 0.08], 12, 0.3), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 1000, 640), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.06, 960, 540, 940, 540), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 900, 500), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.04, 960, 540, 1100, 500), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 1130, 700), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.06, 960, 540, 1150, 620), cena: c16 },
  { de: C.p17, cam: push(1.1, 1.15, 880, 580, 880, 570), cena: c17 },
  { de: C.p18, cam: push(1.13, 1.2, 880, 570, 900, 540), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.04, 960, 540, 1150, 620), cena: c19 },
];
export const APOIO_4: Ap[] = [
  { t: M.nao - 0.05, txt: "ELE NÃO *SABE*", ate: M.que - 0.2 },
  { t: M.diabo - 0.05, txt: "O DIABO FALOU *PRA DEUS*", ate: M.tira - 0.15 }, { t: M.cert - 0.3, txt: "ELE TINHA *CERTEZA*", ate: M.apos - 0.15 },
  { t: M.num - 0.05, txt: "NUM *DIA SÓ*", ate: C.p7 }, { t: M.joe - 0.05, txt: "CAIU DE *JOELHOS*", ate: C.p8 }, { t: M.deu - 0.05, txt: "O SENHOR *DEU* E TIROU", ate: C.p9 },
  { t: M.saude - 0.05, txt: "MEXEU NA *SAÚDE*", ate: C.p13 }, { t: M.naox - 0.05, txt: "E JÓ *NÃO XINGOU*", ate: C.p14 },
  { t: M.viu - 0.05, txt: "ELE JÁ VIU VOCÊ *CAIR*", ate: C.p16 }, { t: M.final - 0.3, txt: "ACHA QUE SABE O *FINAL*", ate: C.p17 }, { t: M.forca - 0.3, txt: "ACORDA *SEM FORÇA*", ate: C.p18 }, { t: M.fala - 0.05, txt: "E AINDA *FALA COM DEUS*", ate: C.p19 }, { t: M.perde - 0.05, txt: "ELE *PERDE* A APOSTA", ate: INI.i3 - 0.05 },
];
export const SFX_4: Sfx[] = [
  { t: C.p1 + 0.1, sfx: "tilintar", forca: 0.35 }, { t: M.vai - 0.08, sfx: "papel_arranca", forca: 0.4 }, { t: M.rico - 0.05, sfx: "tilintar", forca: 0.4 }, { t: M.tira - 0.06, sfx: "pop", forca: 0.45 }, { t: M.xing - 0.04, sfx: "boing", forca: 0.4 },
  { t: M.cert - 0.05, sfx: "carimbo", forca: 0.45 }, { t: M.apos, sfx: "risadinha", forca: 0.4 }, ...[M.num, M.so, M.perdeu, M.dtudo].map((t) => ({ t, sfx: "pano", forca: 0.4 })), { t: M.joe + 0.1, sfx: "poeira", forca: 0.35 }, { t: M.chor, sfx: "gota", forca: 0.4 },
  { t: M.deu, sfx: "luz", forca: 0.35 }, { t: M.bend, sfx: "coral_brilho", forca: 0.5 }, { t: M.err, sfx: "baque", forca: 0.55 }, { t: M.err + 0.1, sfx: "tilintar", forca: 0.45 }, { t: M.novo - 0.05, sfx: "tum", forca: 0.45 }, { t: M.xinga - 0.1, sfx: "pop", forca: 0.35 },
  { t: M.naox, sfx: "luz_passa", forca: 0.35 }, { t: M.vezes - 0.1, sfx: "ding", forca: 0.5 }, { t: M.viu, sfx: "pagina", forca: 0.45 }, { t: C.p16 + 0.2, sfx: "caneta", forca: 0.45 }, { t: M.mesmo, sfx: "luz", forca: 0.4 }, { t: M.gdeus, sfx: "coral_brilho", forca: 0.4 }, { t: M.perde, sfx: "papel_arranca", forca: 0.55 }, { t: M.aposta, sfx: "tilintar", forca: 0.45 },
];
