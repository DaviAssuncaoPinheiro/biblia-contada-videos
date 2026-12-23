// Ep. 34 — PARTE 6, item 4 "O QUE NINGUÉM VIU" (I4–I4h + J1): a mala vermelha que abre só uma frestinha · as coisas que ninguém viu
// (hospital, prato, mensagem, colo, perdão) · a cadeira vazia · o copo d'água · A ESTANTE DOS COPINHOS · a mãe na porta do céu.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { CRIANCA2 } from "../../estilo/v2/pessoa2";
import { Brilhos, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, T, V, w } from "./comum";
import { Bia, Cadeado33, Ceu32, ChaoNuvem, CopoAgua34, Esteira34, Folha26, FundoRaios, IDOSA32, J27, JESUS2, Lupa26, MAE30, Mala34, Mesa, Nair, PortaCeu, Rafa, Ref26, Sala33, Tio, Ze } from "./kit34";
import { Cadeira, CelularG, Copinho, Copo, Etiq, FotoRemendada, Halo, HaloDef, JesusSentado, Leque, MeioPao, Prateleira } from "./elenco6";

const s_ = Math.sin, abs = Math.abs, L = J27.stroke as string;
const VERM = { cor: "#e2705a", cor2: "#b8503d" };
const M = {
  e: w("I4", "E"), quarta: w("I4", "quarta"), nem: w("I4", "nem"), lembra: w("I4", "lembra"),
  quatro: w("I4b", "Quatro"), leva: w("I4b", "leva"), ninguem: w("I4b", "ninguém"), viu: w("I4b", "viu"),
  vez: w("I4c", "vez"), hosp: w("I4c", "hospital"), alguem: w("I4c", "alguém"), comida: w("I4c", "comida"), dividiu: w("I4c", "dividiu"), pouca: w("I4c", "pouca"), msg: w("I4c", "mensagem"), hora: w("I4c", "hora"), certa: w("I4c", "certa"),
  filho: w("I4d", "filho"), cansaco: w("I4d", "cansaço"), oracao: w("I4d", "oração"), machucou: w("I4d", "machucou"),
  bateu: w("I4e", "bateu"), palma: w("I4e", "palma"), postou: w("I4e", "postou"), voce: w("I4e", "você"), esqueceu: w("I4e", "esqueceu"),
  so: w("I4f", "Só"), jesus: w("I4f", "Jesus"), coisa: w("I4f", "coisa"), peq: w("I4f", "pequenininha"), quase: w("I4f", "quase"), repara: w("I4f", "repara"),
  quem: w("J1", "Quem"), copo: w("J1", "copo"), agua: w("J1", "água"), nao: w("J1", "não"), recomp: w("J1", "recompensa"),
  um: w("I4g", "Um"), dagua: w("I4g", "d'água"), ele: w("I4g", "Ele"), nesq: w("I4g", "não"), copo2: w("I4g", "copo", 2), dagua2: w("I4g", "d'água", 2),
  heb: w("I4h", "Hebreus"), deus: w("I4h", "Deus"), esquecer: w("I4h", "esquecer"), o: w("I4h", "o"), fez: w("I4h", "fez"), vc: w("I4h", "Você", 2), pra: w("I4h", "pra"), nj: w("I4h", "não"), esq2: w("I4h", "esqueceu"), ele2: w("I4h", "Ele"), guardou: w("I4h", "guardou"),
};
const C = {
  p1: INI.i4, p2: D(T.I4b - 0.08), p3: D(T.I4c - 0.08), p4: D(M.comida - 0.14), p5: D(M.msg - 0.14),
  p6: D(T.I4d - 0.08), p7: D(M.oracao - 0.12), p8: D(T.I4e - 0.08), p9: D(M.postou - 0.45), p10: D(M.voce - 0.3),
  p11: D(T.I4f - 0.06), p12: D(M.quase - 0.14), p13: D(T.J1 - 0.08), p14: D(M.nao - 0.1), p15: D(T.I4g - 0.1),
  p16: D(T.I4h - 0.08), p17: D(M.pra - 0.08), p18: D(M.vc - 0.08),
};
const Luz: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number; cor?: string }> = ({ x, y, rx, ry, o = 0.85, cor = "#fff3bf" }) => <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={cor} opacity={o} filter="url(#bri2)" />;
const Coracao: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-60 0 -52 -50 -22 -50 C-6 -50 0 -36 0 -30 C0 -36 6 -50 22 -50 C52 -50 60 0 0 40 Z" fill="#e2604a" {...J27} strokeWidth={6} />;

// ---------------------------------------------------------------- P1 — E a quarta… a mala vermelha, trancada, chega na esteira; o Zé coça a cabeça
const c1 = (a: number) => { const ch = Easing.out(Easing.back(1.1))(k01(a, C.p1, M.quarta + 0.25)), q = a > M.nem - 0.15, sacode = pulso(a, [M.quarta + 0.25], 5) * s_(a * 30); return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <Luz x={1220} y={460} rx={560} ry={420} />
  <g filter="url(#t2)">
    <Ze id="p6z1" a={a} k={3} x={620} y={1400} s={3.0} expr={q ? "espanto" : "calmo"} vira={0.6} incl={q ? -6 + 2 * s_(a * 9) : 0} maoE={q ? [-58 + 5 * s_(a * 22), -332] : [-60, -110]} maoD={[62, -128]} />
    <g transform="translate(1220 900) scale(1.1)"><Esteira34 a={a} vel={a < M.quarta + 0.25 ? -1.6 : 0} /></g>
    <g transform={`translate(${lerp(2300, 1290, ch)} 892) rotate(${5 * sacode})`}><Mala34 s={1.45} {...VERM} adesivo="4" /><g transform={`translate(0 -18) rotate(${14 * pulso(a, [M.lembra], 4) * s_(a * 24)})`}><Cadeado33 s={0.66} /></g></g>
    <Ov id="p6o1" a={a} k={1} x={1700} y={1250} s={2.0} expr={q ? "surpresa" : "feliz"} vira={-0.7} olho={[-20, -4]} maoE={[-118, -150]} maoD={[50, -110]} />
  </g>
  <Poeira a={a} de={M.quarta + 0.25} x={1290} y={890} s={2} />
  <Brilhos a={a} pts={a > M.quarta + 0.3 ? [[1000, 340, 30], [1620, 380, 38], [1580, 640, 26]] : []} />
</V>; };
// ---------------------------------------------------------------- P2 — a ovelha abre só uma frestinha e sai luz; o Zé espia
const c2 = (a: number) => { const ab = 0.2 * Easing.out(Easing.back(2))(k01(a, M.leva - 0.05, M.leva + 0.4)) + 0.16 * suave(a, M.ninguem, M.viu + 0.3); const k = k01(a, M.leva, M.viu + 0.4); return <V>
  <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
  <Halo x={960} y={590} r={420 + 560 * k} o={0.95 * k} />
  <HaloDef />
  <Halo x={960} y={600} r={380 + 560 * k} o={k} />
  <Leque x={960} y={600} k={k} a={a} r={760} />
  <g filter="url(#t2)">
    <Ze id="p6z2" a={a} k={3} x={1620} y={1400} s={2.9} expr={k > 0.4 ? "espanto" : "calmo"} vira={-0.8} incl={-10 * k} maoE={[-84, -176]} maoD={[52, -130]} />
    <path d="M300 900 L1620 900 L1640 1300 L280 1300 Z" fill="#d9a566" {...J27} strokeWidth={6} /><path d="M280 880 L1640 880 L1650 930 L270 930 Z" fill="#e8bd7c" {...J27} strokeWidth={6} />
    <g transform="translate(960 892)"><Mala34 s={1.65} {...VERM} adesivo="4" aberta={ab}>{ab > 0 && <ellipse cy={6} rx={196} ry={16 + 70 * ab} fill="#fff6c0" />}</Mala34></g>
    {ab > 0 && <g><ellipse cx={960} cy={562} rx={330} ry={34 + 130 * ab} fill="#fffbe0" opacity={Math.min(1, ab * 4)} filter="url(#bri2)" /><path d={`M640 562 Q960 ${562 - 120 * ab} 1280 562 Q960 ${574} 640 562 Z`} fill="#fffdf0" stroke="#f2c94c" strokeWidth={6} /></g>}
    <g transform={`translate(${lerp(960, 1330, k01(a, M.leva - 0.2, M.leva + 0.1))} ${lerp(862, 850, Easing.in(Easing.quad)(k01(a, M.leva - 0.2, M.leva + 0.25)))}) rotate(${72 * k01(a, M.leva - 0.2, M.leva + 0.25)})`}><Cadeado33 s={0.75} aberto={1} /></g>
    <Ov id="p6o2" a={a} k={1} x={450} y={1230} s={2.45} expr={k > 0.45 ? "doce" : "surpresa"} vira={0.7} olho={[22, -4]} incl={6 * k} maoE={[-52, -100]} maoD={[126, -176 - 30 * ab]} />
  </g>
  <Brilhos a={a} pts={k > 0.3 ? [[760, 330, 40], [1160, 250, 34], [640, 520, 26], [1300, 470, 40], [960, 160, 30]] : []} />
</V>; };
// ---------------------------------------------------------------- P3 — no hospital: a Bia dormiu sentada, de mãos dadas
const c3 = (a: number) => { const r = 3 * s_(a * 2.1), h = salta(a, M.alguem - 0.05, 0.35); return <V>
  <HaloDef />
  <rect x={-200} y={-200} width={2320} height={1480} fill="#e3f1ee" />
  <path d="M-200 760 L2120 760 L2120 1300 L-200 1300 Z" fill="#cfe3dd" /><path d="M-200 760 L2120 760" stroke={L} strokeWidth={5} />
  <g filter="url(#t2)">
    <g transform="translate(960 300)"><rect x={-190} y={-200} width={380} height={400} rx={20} fill="#bfe0ec" {...J27} strokeWidth={9} /><circle cx={70} cy={-90} r={58} fill="#ffe08a" {...J27} /><path d="M-186 120 Q-60 50 40 112 T186 90 L186 196 L-186 196 Z" fill="#b9d59a" {...J27} /><path d="M0 -200 L0 200" stroke={L} strokeWidth={9} />{[-1, 1].map((l) => <path key={l} d={`M${l * 196} -222 Q${l * 120} -40 ${l * 214} 216 L${l * 270} 216 L${l * 262} -222 Z`} fill="#f2c063" {...J27} strokeWidth={6} />)}</g>
    {/* cabeceira e travesseiro */}
    <path d="M1700 1100 L1700 420 Q1700 370 1750 370 Q1800 370 1800 420 L1800 1100 Z" fill="#c98f5a" {...J27} strokeWidth={7} />
    <path d="M1130 560 Q1420 470 1710 560 Q1750 780 1700 900 L1140 900 Q1090 720 1130 560 Z" fill="#fffaf0" {...J27} strokeWidth={7} />
    <Ps id="p6i3" a={a} k={4} x={1370} y={1270} s={2.55} {...IDOSA32} expr={a > M.alguem ? "sorri" : "olhos-fechados"} vira={-0.6} incl={-5} maoE={[-139, -165]} maoD={[60, -150]} />
    <Bia id="p6b3" a={a} k={2} x={680} y={1350} s={2.75} expr="olhos-fechados" vira={0.6} incl={11 + r} rot={3} maoE={[-42, -110]} maoD={[119, -183]} />
    {/* coberta de retalhos */}
    <path d="M985 862 Q1200 818 1420 846 Q1660 812 1920 850 L1960 1300 L960 1300 Z" fill="#7fb3c8" {...J27} strokeWidth={7} />
    {["#e2705a", "#f2c063", "#9fbf7a", "#b98bb0", "#fffaf0"].map((c, i) => <path key={c} d={`M${1040 + i * 180} ${900 + (i % 2) * 30} l120 -8 l6 110 l-122 10 Z`} fill={c} {...J27} strokeDasharray="14 10" />)}
    <path d="M985 862 Q1200 818 1420 846 Q1660 812 1920 850" fill="none" stroke="#fffaf0" strokeWidth={16} strokeLinecap="round" />
    {/* mãos dadas por cima da coberta */}
    <g transform="translate(1012 852)"><ellipse cx={-14} cy={4} rx={36} ry={28} fill="#ecbd96" {...J27} strokeWidth={6} /><ellipse cx={24} cy={-4} rx={34} ry={27} fill="#e6b48c" {...J27} strokeWidth={6} /><path d="M-2 -20 q18 6 14 28" fill="none" {...J27} strokeWidth={5} /></g>
    <Ov id="p6o3" a={a} k={1} x={270} y={1190} s={2.0} expr="doce" vira={0.6} olho={[20, -6]} incl={-6} maoE={[-30, -112]} maoD={[82, -136]} objFrente={<g transform="translate(56 -112)"><CopoAgua34 s={0.62} a={a} /></g>} />
  </g>
  <Coracao x={1010} y={700 - 26 * h} s={h * (1.1 + 0.06 * s_(a * 6))} />
  {[0, 1].map((i) => <text key={i} x={470 + i * 56} y={470 - i * 66 - 26 * ((a * 0.8 + i * 0.5) % 1)} fontFamily={FONTE.titulo} fontSize={64 + i * 20} fill="#5f9a7c" stroke="#fffaf0" strokeWidth={10} paintOrder="stroke" opacity={1 - 0.6 * ((a * 0.8 + i * 0.5) % 1)}>z</text>)}
</V>; };
// ---------------------------------------------------------------- P4 — o último pão, partido no meio
const c4 = (a: number) => { const d = Easing.out(Easing.back(1.4))(k01(a, M.dividiu - 0.08, M.dividiu + 0.3)), d2 = suave(a, M.pouca - 0.1, M.pouca + 0.5); const nx = lerp(1010, 970, d), vx = lerp(1150, 1190, d) + 110 * d2; return <V>
  <Sala33 janela={1000} />
  <g filter="url(#t2)">
    {/* prateleira quase vazia */}
    <path d="M1440 330 L1860 330 L1854 366 L1446 366 Z" fill="#c98f5a" {...J27} /><path d="M1500 330 L1490 240 Q1540 210 1590 240 L1580 330 Z" fill="#fffaf0" {...J27} /><path d="M1690 330 q-10 -60 40 -64 q50 4 40 64 Z" fill="#c98a5a" {...J27} />
    <Nair id="p6n4" a={a} k={2} x={640} y={1330} s={2.6} expr={d > 0.5 ? "sorri" : "calmo"} vira={0.7} incl={5 * d} maoE={[-40, -170]} maoD={[lerp(120, 108, d) + 0 * d2, -196]} />
    <Ps id="p6v4" a={a} k={5} x={1530} y={1330} s={2.6} tunica="#9fbf7a" faixa="#5f8347" cabeloTipo="curto" cabelo="#2f2119" barba="curta" barbaCor="#2f2119" pele="#d8a077" expr={d2 > 0.5 ? "sorri" : "triste"} vira={-0.7} incl={-4} maoE={[lerp(-40, -96, d2), -196]} maoD={[50, -150]} />
    <Mesa x0={560} x1={1640} y0={830} alt={170} />
    {[880, 1300].map((x) => <ellipse key={x} cx={x} cy={826} rx={140} ry={30} fill="#fffaf0" {...J27} strokeWidth={6} />)}
    <g transform={`translate(${nx} 815)`}><MeioPao l={-1} s={1.25} /></g>
    <g transform={`translate(${vx} 815)`}><MeioPao l={1} s={1.25} /></g>
    <Ov id="p6o4" a={a} k={1} x={265} y={1150} s={1.9} expr={d > 0.5 ? "doce" : "surpresa"} vira={0.7} olho={[22, -4]} incl={5 * d} maoE={[-48, -120]} maoD={[50, -122]} />
  </g>
  {d > 0 && d2 < 0.2 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1060 + i * 24} cy={790 - 70 * abs(s_(i * 2.3)) * d + 130 * d * d} r={9} fill="#dba460" stroke={L} strokeWidth={3} />)}
  <Coracao x={1360} y={520 - 30 * d2} s={1.1 * salta(a, M.pouca + 0.15, 0.3)} />
</V>; };
// ---------------------------------------------------------------- P5 — a mensagem na hora certa
const c5 = (a: number) => { const t = M.hora - 0.25, ch = salta(a, t, 0.32, 1.6), ok = a > t + 0.1, treme = pulso(a, [t], 6) * s_(a * 60); return <V>
  <HaloDef />
  <Sala33 janela={null} cor={["#e8e0f0", "#dbd0e8"]} />
  <Halo x={1360} y={560} r={720} o={ch} />
  <g filter="url(#t2)">
    <Rafa id="p6r5" a={a} k={2} x={720} y={1400} s={3.05} expr={a > M.certa ? "sorri" : "triste"} vira={0.5} incl={a > M.certa ? 3 : 9} maoE={[-40, -110]} maoD={[66, -170]} />
    <g transform={`translate(${720 + 74 * 3.05} ${1400 - 180 * 3.05}) rotate(-12)`}><rect x={-44} y={-78} width={88} height={156} rx={14} fill="#2f2a3a" {...J27} strokeWidth={6} /><rect x={-34} y={-66} width={68} height={128} rx={8} fill={ok ? "#ffe9a8" : "#8d8798"} /></g>
    <g transform={`translate(${1400 + 8 * treme} 548) rotate(${3 + 2 * treme}) scale(${lerp(0.86, 0.94, ch)})`}>
      <CelularG>
        <circle cy={-258} r={82} fill="#bfe0ec" {...J27} strokeWidth={6} />
        <g transform="translate(0 -236)"><circle cy={-28} r={40} fill="#ecbd96" {...J27} /><path d="M-44 -30 Q-48 -84 0 -80 Q48 -84 44 -30 Q20 -62 -44 -30 Z" fill="#a5643a" {...J27} /><circle cx={-14} cy={-28} r={5} fill={L} /><circle cx={14} cy={-28} r={5} fill={L} /><path d="M-13 -11 Q0 2 13 -11" fill="none" {...J27} /></g>
        {!ok && [0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={40 - 18 * abs(s_(a * 7 - i * 0.8))} r={18} fill="#9a93a8" stroke={L} strokeWidth={4} />)}
        {ch > 0 && <g transform={`translate(0 40) scale(${ch})`}><path d="M-196 -116 Q-196 -140 -170 -140 L170 -140 Q196 -140 196 -116 L196 120 Q196 144 170 144 L-130 144 L-192 190 L-182 140 Q-196 136 -196 120 Z" fill="#cfe8b4" {...J27} strokeWidth={7} /><text y={-26} fontFamily={FONTE.titulo} fontSize={130} fill={L} textAnchor="middle">TÔ</text><text y={104} fontFamily={FONTE.titulo} fontSize={94} fill="#c8392b" textAnchor="middle">CONTIGO</text></g>}
        <Coracao x={96} y={286} s={1.1 * salta(a, M.certa, 0.3, 2)} />
      </CelularG>
    </g>
    <Ov id="p6o5" a={a} k={1} x={250} y={1180} s={2.05} expr={a > M.certa ? "ri" : ok ? "surpresa" : "doce"} vira={0.7} olho={[22, -10]} incl={6} maoE={[-40, -110]} maoD={[118, -160]} />
  </g>
  {a >= t && <Impacto a={a} de={t} x={1400} y={560} r={470} n={14} />}
</V>; };
// ---------------------------------------------------------------- P6 — o filho criado no cansaço: de manhã, ele dormindo no colo
const c6 = (a: number) => { const n = 7 * s_(a * 2.2), bocejo = a > M.cansaco - 0.15 && a < M.cansaco + 0.8; return <V>
  <HaloDef />
  <Sala33 janela={null} cor={["#fbe3c4", "#f6d6ac"]} />
  <Halo x={260} y={480} r={640} o={0.9} />
  <g filter="url(#t2)">
    <g transform="translate(360 430)"><rect x={-180} y={-170} width={360} height={340} fill="#fbdf9c" {...J27} strokeWidth={9} /><circle cy={110} r={92} fill="#f7a94a" {...J27} /><path d="M-176 108 Q-40 70 60 112 T176 96 L176 166 L-176 166 Z" fill="#b9d59a" {...J27} /><path d="M0 -170 L0 170" stroke={L} strokeWidth={9} /></g>
    {/* varal */}
    <path d="M1080 250 Q1500 320 1940 240" fill="none" stroke={L} strokeWidth={7} />
    {[[1210, 276, "#7fb3c8"], [1440, 292, "#f2c063"], [1680, 280, "#9fbf7a"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * s_(a * 2 + i)})`}><path d="M-44 0 L44 0 L96 36 L74 84 L50 70 L60 186 L-60 186 L-50 70 L-74 84 L-96 36 Z" fill={c as string} {...J27} strokeWidth={5} /><rect x={-40} y={-18} width={14} height={34} fill="#a86b3c" {...J27} /><rect x={28} y={-18} width={14} height={34} fill="#a86b3c" {...J27} /></g>)}
    {/* pia com a louça */}
    <path d="M1360 830 L1960 830 L1960 1300 L1390 1300 Z" fill="#c98f5a" {...J27} strokeWidth={7} /><path d="M1340 800 L1960 800 L1960 850 L1340 850 Z" fill="#e8bd7c" {...J27} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${1580 + 10 * s_(i * 3)} ${786 - i * 34})`}><ellipse rx={130} ry={24} fill="#fffaf0" {...J27} strokeWidth={6} /><ellipse rx={82} ry={12} fill="none" stroke="#7fa3c4" strokeWidth={5} /></g>)}
    <path d="M1760 790 L1752 670 L1850 670 L1842 790 Z" fill="#7dbcd3" {...J27} strokeWidth={6} />
    <Ps id="p6m6" a={a} k={2} x={900} y={1440 + n} s={3.05} {...MAE30} expr={bocejo ? "olhos-fechados" : a > M.cansaco + 0.8 ? "sorri" : "triste"} vira={0.3} incl={7} maoE={[-46, -130]} maoD={[62, -170]} />
    <Ps id="p6f6" a={a} k={6} x={790} y={1126 + n} s={1.6} rot={40} {...CRIANCA2} expr="olhos-fechados" vira={-0.2} incl={8} maoE={[-52, -190]} maoD={[30, -186]} />
    {/* braços da mãe por cima do menino */}
    <g transform={`translate(0 ${n})`}>{[["M760 800 Q720 1000 880 1040", 880, 1040], ["M1040 790 Q1180 920 1010 930", 1000, 930]].map(([d, x, y], i) => <g key={i}><path d={d as string} fill="none" stroke={L} strokeWidth={90} strokeLinecap="round" /><path d={d as string} fill="none" stroke="#c98aa0" strokeWidth={76} strokeLinecap="round" /><circle cx={x as number} cy={y as number} r={38} fill="#d8a077" {...J27} strokeWidth={8} /></g>)}</g>
    <Ov id="p6o6" a={a} k={1} x={270} y={1180} s={2.0} expr="doce" vira={0.7} olho={[22, -6]} incl={5} maoE={[-20, -128]} maoD={[76, -128]} objFrente={<g transform={`translate(34 -126) rotate(${14 * s_(a * 6)})`}><circle r={46} fill="#fffaf0" {...J27} /><circle r={27} fill="none" stroke="#7fa3c4" strokeWidth={5} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P7 — a oração por quem te machucou
const c7 = (a: number) => { const l = suave(a, M.oracao, M.machucou + 0.6), h = salta(a, M.machucou - 0.05, 0.35); return <V>
  <HaloDef />
  <Sala33 janela={1620} cor={["#f8e6c0", "#f1d8a4"]} />
  <Halo x={1040} y={520} r={560 + 160 * l} o={0.55 + 0.45 * l} />
  <g filter="url(#t2)">
    <Tio id="p6t7" a={a} k={2} x={1040} y={1480} s={3.25} expr="olhos-fechados" vira={-0.1} incl={-7 + 2 * s_(a * 1.8)} maoE={[-46, -176]} maoD={[46, -176]} />
    <g transform={`translate(1040 ${868 - 14 * l}) rotate(${-3 + s_(a * 2)}) scale(1.0)`}><FotoRemendada a={a} /></g>
    {[-1, 1].map((s) => <circle key={s} cx={1040 + s * 146} cy={868 - 14 * l} r={42} fill="#ecbd96" {...J27} strokeWidth={8} />)}
    <Ov id="p6o7" a={a} k={1} x={400} y={1200} s={2.3} expr="reza" vira={0.7} incl={6} maoE={[-10, -124]} maoD={[14, -124]} />
  </g>
  <Coracao x={1360} y={520 - 40 * h} s={1.3 * h} />
  <Brilhos a={a} pts={a > M.oracao + 0.3 ? [[700, 360, 32], [1390, 300, 28], [760, 700, 22], [1420, 760, 30]] : []} />
</V>; };
// ---------------------------------------------------------------- P8 — ninguém bateu palma: auditório vazio, só a ovelhinha
const c8 = (a: number) => { const bt = a > M.bateu - 0.15, p = bt ? abs(s_((a - M.bateu) * 11)) : 0.6; return <V>
  <HaloDef />
  <rect x={-200} y={-200} width={2320} height={1480} fill="#f6dfc0" />
  <g filter="url(#t2)">
    <path d="M300 620 L1620 620 L1660 700 L260 700 Z" fill="#c98f5a" {...J27} strokeWidth={7} /><path d="M-200 -200 L300 -200 Q330 260 250 700 L-200 720 Z M2120 -200 L1620 -200 Q1590 260 1670 700 L2120 720 Z" fill="#d8604a" {...J27} strokeWidth={7} />
    <path d="M880 0 L720 620 L1200 620 L1040 0 Z" fill="#fff6cf" opacity={0.7} />
    <path d="M900 620 L910 500 L1010 500 L1020 620 Z" fill="#fffaf0" {...J27} strokeWidth={6} />
    <g transform="translate(960 500)"><path d="M-40 -96 L40 -96 Q40 -34 0 -28 Q-40 -34 -40 -96 Z M-40 -86 Q-76 -80 -40 -50 M40 -86 Q76 -80 40 -50 M0 -28 L0 -6 M-28 0 L28 0" fill="#f2c94c" {...J27} strokeWidth={7} /></g>
    <path d="M-200 720 L2120 720 L2120 1300 L-200 1300 Z" fill="#e2bd87" />
    {Array.from({ length: 8 }, (_, i) => <Cadeira key={i} x={190 + i * 220} y={800} s={0.75} />)}
    {Array.from({ length: 7 }, (_, i) => <Cadeira key={i} x={200 + i * 260} y={960} s={1.05} />)}
    {[1220, 1560, 1900].map((x) => <Cadeira key={x} x={x} y={1180} s={1.6} />)}
    <Cadeira x={620} y={1160} s={1.9} cor="#7fb3c8" />
    <Ov id="p6o8" a={a} k={1} x={620} y={1220} s={2.55} expr={bt ? "doce" : "triste"} vira={0.3} incl={5 * s_(a * 2)} maoE={[-14 - 40 * p, -116]} maoD={[14 + 40 * p, -116]} />
  </g>
  {bt && p < 0.3 && <g stroke={L} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M490 830 l-46 -20 M490 900 l-50 8 M750 830 l46 -20 M750 900 l50 8" /></g>}
</V>; };
// ---------------------------------------------------------------- P9 — ninguém postou: a foto com zero curtidas
const c9 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p9, C.p9 + 0.4)); return <V>
  <Sala33 janela={null} cor={["#dfeaf2", "#cfdfec"]} />
  <g filter="url(#t2)">
    <g transform={`translate(1230 ${lerp(1500, 560, e)}) rotate(2)`}>
      <CelularG>
        <rect x={-190} y={-330} width={380} height={400} rx={14} fill="#f8e2b6" stroke={L} strokeWidth={5} />
        <ellipse cy={-30} rx={160} ry={46} fill="#fffaf0" {...J27} strokeWidth={6} /><g transform="translate(-18 -38)"><MeioPao l={-1} s={1.05} /></g><g transform="translate(18 -38)"><MeioPao l={1} s={1.05} /></g>
        <g transform={`translate(-84 214) scale(${1 + 0.08 * pulso(a, [M.postou], 6)})`}><path d="M0 74 C-112 0 -98 -92 -42 -92 C-12 -92 0 -66 0 -54 C0 -66 12 -92 42 -92 C98 -92 112 0 0 74 Z" fill="none" stroke={L} strokeWidth={13} strokeLinejoin="round" /></g>
        <text x={96} y={262} fontFamily={FONTE.titulo} fontSize={170} fill={L} textAnchor="middle">0</text>
      </CelularG>
    </g>
    <Ov id="p6o9" a={a} k={1} x={520} y={1240} s={2.7} expr={a > M.postou ? "triste" : "surpresa"} vira={0.7} olho={[22, -10]} incl={a > M.postou ? 8 : 0} maoE={[-50, -100]} maoD={a > M.postou ? [30, -130] : [120, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P10 — você esqueceu: ela levanta e vai trabalhar
const c10 = (a: number) => { const u = suave(a, C.p10 + 0.05, M.esqueceu + 0.8), passo = abs(s_(a * 7.5)); return <V>
  <Sala33 janela={320} cor={["#fbe3c4", "#f6d6ac"]} />
  <g filter="url(#t2)">
    <g transform="translate(1580 830)"><path d="M-210 0 L-210 -640 L210 -640 L210 0 Z" fill="#a86b3c" {...J27} strokeWidth={8} /><path d="M-170 0 L-170 -600 L170 -600 L170 0 Z" fill="#fff3bf" {...J27} strokeWidth={6} /><circle cx={40} cy={-420} r={70} fill="#f7a94a" {...J27} /><path d="M-166 -120 Q0 -200 166 -130 L166 -4 L-166 -4 Z" fill="#b9d59a" {...J27} /><path d="M-170 -600 L-300 -560 L-300 40 L-170 0 Z" fill="#c98f5a" {...J27} strokeWidth={7} /></g>
    <Ps id="p6m10" a={a} k={2} x={lerp(860, 1240, u)} y={1330 - 16 * passo} s={lerp(2.85, 2.6, u)} {...MAE30} expr={a > M.esqueceu - 0.1 ? "sorri" : "calmo"} vira={0.6} incl={3} maoE={[-70, -130 - 24 * passo]} maoD={[76, -130]} objD={<g transform="translate(14 34)"><path d="M-34 -30 Q0 -76 34 -30" fill="none" stroke={L} strokeWidth={12} /><path d="M-56 -36 L56 -36 L64 62 L-64 62 Z" fill="#7a5478" {...J27} strokeWidth={6} /></g>} />
    <Ov id="p6o10" a={a} k={1} x={lerp(360, 640, u)} y={1210 - 20 * passo} s={2.2} expr="feliz" vira={0.7} olho={[22, -10]} maoE={[-46, -110]} maoD={[112, -176]} objFrente={<g transform="translate(150 -186)"><rect x={-48} y={-34} width={96} height={72} rx={14} fill="#e2705a" {...J27} /><path d="M-22 -34 Q0 -62 22 -34" fill="none" {...J27} strokeWidth={8} /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P11 — Jesus sentado, um copinho na mão, a criança na frente
const Campo: React.FC<{ a: number }> = ({ a }) => <g><rect x={-200} y={-200} width={2320} height={1480} fill="#fbe7b4" /><Luz x={1400} y={300} rx={760} ry={520} o={0.95} /><path d={`M${260 + 16 * s_(a * 0.5)} 340 q30 -44 80 -18 q50 -34 74 16 q46 0 40 34 l-206 0 q-26 -10 12 -32 Z`} fill="#fffdf6" {...J27} /><path d="M-200 720 Q420 570 1000 700 Q1540 580 2120 700 L2120 1300 L-200 1300 Z" fill="#cfd99a" {...J27} strokeWidth={5} /><path d="M-200 880 Q700 800 1300 880 Q1700 840 2120 880 L2120 1300 L-200 1300 Z" fill="#a9c77f" {...J27} strokeWidth={5} />{[180, 640, 900, 1760].map((x, i) => <g key={x} transform={`translate(${x} ${940 + (i % 2) * 60})`}><circle r={12} fill="#fffaf0" {...J27} /><circle r={4} fill="#f2c94c" /></g>)}</g>;
const c11 = (a: number) => { const up = Easing.out(Easing.back(1.4))(k01(a, M.peq - 0.25, M.peq + 0.2)), ch = suave(a, C.p11, M.coisa); const cx = 1370 - 112 * 2.7, cy = 1070 - (-46 + lerp(148, 200, up)) * 2.7; return <V>
  <HaloDef />
  <Campo a={a} />
  <g filter="url(#t2)">
    <JesusSentado id="p6j11" a={a} x={1370} y={1070} s={2.7} expr="sorri" vira={-0.6} incl={-6} maoE={[-112, lerp(-148, -200, up)]} maoD={[54, -140]} />
    <Halo x={cx - 10} y={cy - 30} r={220 * up} />
    <g transform={`translate(${cx - 16} ${cy + 24})`}><CopoAgua34 s={0.95} a={a} /></g>
    <circle cx={cx + 24} cy={cy - 30} r={22} fill="#ecbd96" {...J27} strokeWidth={6} />
    <Ps id="p6c11" a={a} k={5} x={lerp(640, 820, ch)} y={1080 - 14 * abs(s_(a * 9)) * (1 - ch)} s={1.75} {...CRIANCA2} expr={a > M.peq ? "espanto" : "sorri"} vira={0.7} incl={-4} maoE={[-50, -120]} maoD={[80, lerp(-130, -176, up)]} />
    <Ov id="p6o11" a={a} k={1} x={290} y={1130} s={2.0} expr="doce" vira={0.7} olho={[22, -10]} incl={5} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
  <Brilhos a={a} pts={up > 0.5 ? [[cx - 140, cy - 160, 30], [cx + 70, cy - 200, 22], [cx - 190, cy + 30, 20]] : []} />
</V>; };
// ---------------------------------------------------------------- P12 — quase ninguém repara: a ovelha com a lupa em cima do copinho
const c12 = (a: number) => { const u = Easing.out(Easing.back(1.1))(k01(a, C.p12 + 0.05, M.repara + 0.1)); const lx = lerp(640, 960, u), ly = lerp(400, 690, u); return <V>
  <HaloDef />
  <Campo a={a} />
  <g filter="url(#t2)">
    <Ps id="p6j12" a={a} k={2} x={1520} y={1380} s={3.0} {...JESUS2} expr="sorri" vira={-0.7} incl={-9} maoE={[-118, -150]} maoD={[50, -130]} />
    <path d="M760 870 Q780 800 960 796 Q1150 800 1170 870 L1200 1300 L720 1300 Z" fill="#cdbf9f" {...J27} strokeWidth={7} />
    <Halo x={960} y={730} r={260} />
    <g transform="translate(960 812)"><CopoAgua34 s={0.9} a={a} /></g>
    <Ov id="p6o12" a={a} k={1} x={430} y={1200} s={2.55} expr={u > 0.9 ? "doce" : "surpresa"} vira={0.7} olho={[22, 2]} incl={8 * u} maoE={[-50, -100]} maoD={[118, -156]} />
    <g transform={`translate(${lx} ${ly})`}><g transform="scale(1.15)"><Lupa26 rot={96}>{u > 0.55 && <g transform="rotate(-96) translate(0 90)"><CopoAgua34 s={1.25} a={a} /></g>}</Lupa26></g></g>
  </g>
  <Brilhos a={a} pts={u > 0.8 ? [[1180, 560, 34], [790, 560, 24], [1150, 800, 20]] : []} />
</V>; };
// ---------------------------------------------------------------- P13 — close: Jesus fala, o copo na mão
const c13 = (a: number) => { const b = boca(a, "J1"), e = suave(a, M.copo - 0.35, M.copo + 0.15); const s = 4.5, x = 1330, y = 1790; const mx = lerp(-70, -104, e), my = lerp(-164, -212, e); return <V>
  <HaloDef />
  <FundoRaios a={a} cx={1330} cy={430} />
  <Halo x={1330} y={440} r={760} />
  <g filter="url(#t2)">
    <Halo x={x + mx * s - 10} y={y + my * s - 70} r={270} o={e} />
    <Ps id="p6j13" a={a} k={2} x={x} y={y} s={s} {...JESUS2} expr="fala" boca={b} vira={-0.35} incl={-3 + 1.5 * s_(a * 2)} maoE={[mx, my]} maoD={[80, -110]} />
    <g transform={`translate(${x + mx * s - 20} ${y + my * s + 16})`}><CopoAgua34 s={1.7} a={a} /></g>
    <circle cx={x + mx * s + 56} cy={y + my * s - 30} r={40} fill="#ecbd96" {...J27} strokeWidth={8} /><circle cx={x + mx * s + 46} cy={y + my * s - 78} r={24} fill="#ecbd96" {...J27} strokeWidth={8} />
    <Ov id="p6o13" a={a} k={1} x={300} y={1200} s={1.85} expr="doce" vira={0.7} olho={[22, -14]} incl={6} maoE={[-30, -112]} maoD={[30, -112]} />
  </g>
  <Brilhos a={a} pts={a > M.agua - 0.1 ? [[560, 420, 34], [900, 330, 26], [780, 900, 24], [1800, 700, 32]] : []} />
</V>; };
// ---------------------------------------------------------------- P14 — não vai perder a recompensa: a criança entrega, ele guarda junto ao peito
const c14 = (a: number) => { const u = suave(a, C.p14, M.recomp - 0.1); const cx = lerp(900, 1140, u), cy = lerp(840, 790, u); return <V>
  <HaloDef />
  <Campo a={a} />
  <g filter="url(#t2)">
    <JesusSentado id="p6j14" a={a} x={1420} y={1160} s={3.0} expr={u > 0.8 ? "olhos-fechados" : "sorri"} vira={-0.6} incl={-8} maoE={[-96, -172]} maoD={[50, -140]} />
    <Ps id="p6c14" a={a} k={5} x={700} y={1180} s={2.1} {...CRIANCA2} expr="sorri" vira={0.8} incl={-3} maoE={[-50, -120]} maoD={[(cx - 70 - 700) / 2.1, (cy - 1180) / 2.1]} />
    <Halo x={cx} y={cy - 60} r={230} />
    <g transform={`translate(${cx} ${cy})`}><CopoAgua34 s={1.05} a={a} /></g>
    <circle cx={cx - 56} cy={cy - 40} r={26} fill="#ecbd96" {...J27} strokeWidth={7} />
    <Ov id="p6o14" a={a} k={1} x={270} y={1170} s={1.9} expr="ri" vira={0.7} olho={[22, -10]} pulo={a > M.recomp ? 14 * abs(s_((a - M.recomp) * 8)) : 0} maoE={[-90, -170]} maoD={[96, -176]} />
  </g>
  <Ref26 x={840} y={320} txt="MATEUS 10:42" s={1.35 * salta(a, M.recomp - 0.15, 0.3)} rot={-3} />
  <Brilhos a={a} pts={u > 0.6 ? [[1010, 560, 32], [1300, 620, 24], [900, 900, 22]] : []} />
</V>; };
// ---------------------------------------------------------------- P15 — A ESTANTE DOS COPINHOS (o plano que faz o vídeo)
const ROT = [["HOSPITAL", 620, "#7dbcd3", "cruz"], ["PRATO", 1040, "#9fbf7a", "pao"], ["MENSAGEM", 1460, "#b98bb0", "carta"], ["COLO", 1880, "#f2a35c", "coracao"], ["PERDÃO", 2300, "#e2705a", "folha"]] as const;
const CORES = ["#c98a5a", "#7dbcd3", "#f2c063", "#9fbf7a", "#e2705a", "#b98bb0", "#fffaf0"];
const VAGA = 2720, PAN = 1400, HY = 610;
const c15 = (a: number) => {
  const pan = PAN * suave(a, C.p15 + 0.3, M.nesq + 0.45);
  const t0 = M.nesq + 0.1, pou = M.copo2 + 0.2, u = Easing.inOut(Easing.cubic)(k01(a, t0, pou));
  const jx = 3090 - pan, jy = 1170, js = 2.5;
  // copo novo: nas mãos de Jesus (na cintura, longe do rosto) → pousa na vaga
  const de: [number, number] = [jx - 140, 870], ate: [number, number] = [VAGA - pan, HY];
  const nx = lerp(de[0], ate[0], u), ny = lerp(de[1], ate[1], u) - 30 * s_(Math.PI * u);
  const v = suave(a, pou + 0.2, pou + 0.6);
  const hx = lerp(nx + 74, jx - 130, v), hy = lerp(ny - 66, 700, v);
  const luz = salta(a, pou, 0.3, 2);
  return <V>
    <HaloDef />
    <Ceu32 a={a} y={1500} quente />
    {/* o fundo da estante: mel, pra os copinhos brilharem */}
    <rect x={-200} y={-200} width={2320} height={1480} fill="#e3a54c" opacity={0.82} />
    <Halo x={960} y={540} r={1150} o={0.55} />
    {/* estantes lá no fundo, até sumir */}
    <g transform={`translate(${-pan * 0.3} 0)`} opacity={0.6}>{[140, 450, 770].map((y, r) => <g key={y}><rect x={-200} y={y} width={3000} height={9} fill="#ffe2a0" />{Array.from({ length: 32 }, (_, i) => <g key={i}><Halo x={-100 + i * 92 + r * 30} y={y - 22} r={44} o={0.7 + 0.3 * s_(a * 3 + i + r)} /><path d={`M${-116 + i * 92 + r * 30} ${y - 40} l32 0 l-5 40 l-22 0 Z`} fill="#fff3d0" /></g>)}</g>)}</g>
    <g filter="url(#t2)"><g transform={`translate(${-pan} 0)`}>
      {[180, 1680, 3220].map((x) => <g key={x}><path d={`M${x - 24} -100 L${x + 24} -100 L${x + 24} 1300 L${x - 24} 1300 Z`} fill="#fff3d6" {...J27} strokeWidth={6} /><path d={`M${x} -100 L${x} 1300`} stroke="#f2c94c" strokeWidth={9} /></g>)}
      {/* fileira de cima */}
      {Array.from({ length: 18 }, (_, i) => <Copinho key={i} x={90 + i * 200} y={300} s={1.0} a={a} f={i * 1.3} cor={CORES[(i * 3) % 7]} />)}
      <Prateleira y={300} x1={4200} />
      {/* fileira de baixo */}
      {Array.from({ length: 19 }, (_, i) => <Copinho key={i} x={i * 200} y={940} s={1.0} a={a} f={i * 2.1 + 1} cor={CORES[(i * 2 + 1) % 7]} />)}
      <Prateleira y={940} x1={4200} />
      {/* fileira do meio: os cinco que ninguém viu */}
      <Copinho x={200} y={HY} s={1.2} a={a} f={2} cor="#f2c063" />
      {ROT.map(([n, x, cor, ic], i) => <Copinho key={n} x={x} y={HY} s={1.55} a={a} f={i * 1.7} cor={cor} icone={ic} />)}
      {[3150, 3400].map((x, i) => <Copinho key={x} x={x} y={HY} s={1.2} a={a} f={i} cor={CORES[i + 2]} />)}
      <Prateleira y={HY} x1={4200} />
      {ROT.map(([n, x], i) => <g key={n} transform={`translate(${x} ${HY + 26})`}><Etiq txt={n} a={a} f={i * 1.4} /></g>)}
      {a < t0 && <ellipse cx={VAGA} cy={HY - 6} rx={84} ry={16} fill="#fff3bf" stroke="#fffaf0" strokeWidth={8} strokeDasharray="20 14" />}
    </g></g>
    {/* brilho do copo novo: sempre ATRÁS de Jesus */}
    <Halo x={nx} y={ny - 110} r={220 + 200 * luz} o={1 - 0.45 * k01(a, pou + 0.2, pou + 0.7)} />
    <g filter="url(#t2)">
      <Ps id="p6j15" a={a} k={2} x={jx} y={jy} s={js} {...JESUS2} expr="sorri" vira={-0.7} incl={-7} maoE={[(hx - jx) / js, (hy - jy) / js]} maoD={[50, -130]} />
      <g transform={`translate(${nx} ${ny})`}><Copo s={1.55} a={a} icone="coracao" /></g>
      {v < 0.05 && <circle cx={nx + 70} cy={ny - 66} r={30} fill="#ecbd96" {...J27} strokeWidth={6} />}
      <Ov id="p6o15" a={a} k={1} x={180} y={1190} s={1.7} expr={a > pou ? "doce" : "surpresa"} vira={0.7} olho={[22, -16]} incl={5} maoE={[-30, -118]} maoD={a > pou ? [34, -130] : [96, -180]} />
    </g>
    {a >= pou && <Impacto a={a} de={pou} x={VAGA - PAN} y={HY - 120} r={240} n={14} />}
    {/* luzinhas subindo */}
    {Array.from({ length: 16 }, (_, i) => { const p = (a * 0.16 + i * 0.137) % 1; return <circle key={i} cx={(i * 263) % 1920} cy={1080 - p * 1100} r={5 + (i % 3) * 3} fill="#fffdf0" opacity={0.95 * Math.sin(Math.PI * p)} />; })}
    <Brilhos a={a} pts={[[620 - pan, 340, 36], [1140 - pan, 420, 26], [1460 - pan, 350, 34], [2300 - pan, 340, 36], [1980 - pan, 790, 24], ...(a > pou ? [[VAGA - PAN - 150, 360, 44], [VAGA - PAN + 115, 310, 32], [VAGA - PAN + 150, 540, 28]] as [number, number, number][] : [])]} />
  </V>; };
// ---------------------------------------------------------------- P16 — Hebreus 6:10: Deus não esquece
const c16 = (a: number) => { const e = Easing.out(Easing.back(1.1))(k01(a, C.p16 - 0.2, C.p16 + 0.25)), m = suave(a, M.nj - 0.1, M.nj + 0.55); return <V>
  <HaloDef />
  <FundoRaios a={a} cx={1180} cy={540} />
  <Halo x={1180} y={560} r={900} />
  <g transform={`translate(1180 ${lerp(900, 560, e)})`}><Folha26 titulo="HEBREUS 6:10" linhas={[{ txt: "DEUS NÃO", tam: 150 }, { txt: "*ESQUECE*", tam: 184, m }]} h={780} w={1040} rot={1} /></g>
  <g filter="url(#t2)">
    <Ov id="p6o16" a={a} k={1} x={320} y={1220} s={2.6} expr={a > M.nj + 0.3 ? "doce" : "surpresa"} vira={0.6} olho={[20, -8]} incl={4 + 2 * s_(a * 2)} maoE={[-30, -126]} maoD={[110, -128]} objFrente={<g transform="translate(100 -90)"><CopoAgua34 s={0.55} a={a} /></g>} />
  </g>
  <Brilhos a={a} pts={[[640, 400, 30], [1780, 320, 34], [1750, 830, 26]]} />
</V>; };
// ---------------------------------------------------------------- P17 — a mãe chega na porta do céu; Jesus está esperando com a mala vermelha
const Porta: React.FC<{ a: number; s?: number }> = ({ a, s = 1.0 }) => <><Ceu32 a={a} y={1400} quente /><Halo x={960} y={470} r={760} /><g transform="translate(960 910)" filter="url(#t2)"><PortaCeu s={s} abre={1} a={a} /></g><ChaoNuvem y={890} a={a} /></>;
const Apoio: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-250 30 Q-290 -16 -200 -10 Q-170 -44 -90 -14 Q-20 -46 60 -14 Q150 -46 200 -10 Q290 -16 250 30 Q300 80 220 96 L170 400 L-170 400 L-220 96 Q-300 80 -250 30 Z" fill="#fffdf6" {...J27} strokeWidth={7} /><path d="M-190 60 q40 30 90 4 q50 34 100 2 q50 30 104 0" fill="none" stroke={L} strokeWidth={4} opacity={0.3} strokeLinecap="round" /></g>;
const copos = (a: number, luz: number) => <g>{[[-130, 30], [0, 34], [130, 30], [-66, -34], [66, -34], [0, -86]].map(([x, y], i) => <Copinho key={i} x={x} y={y} s={0.66} a={a} f={i * 1.9} luz={luz} cor={CORES[i]} />)}</g>;
const c17 = (a: number) => { const u = Easing.out(Easing.quad)(k01(a, C.p17, C.p17 + 1.0)), passo = u < 1 ? abs(s_(a * 9)) : 0; const of = suave(a, C.p17 + 0.7, C.p17 + 1.2); return <V>
  <HaloDef />
  <Porta a={a} />
  <g filter="url(#t2)">
    <Ps id="p6m17" a={a} k={2} x={lerp(120, 690, u)} y={1270 - 18 * passo} s={2.45} {...MAE30} expr={of > 0.5 ? "espanto" : "sorri"} vira={0.7} maoE={[-66, -128]} maoD={[of > 0.5 ? 40 : 66, of > 0.5 ? -186 : -128]} />
    <Apoio x={1130} y={920} />
    <g transform="translate(1130 920)"><Mala34 s={0.95} {...VERM} adesivo="4" /></g>
    <Ps id="p6j17" a={a} k={3} x={1520} y={1270} s={2.65} {...JESUS2} expr="sorri" vira={-0.7} incl={-6} maoE={[lerp(-66, -90, of), lerp(-130, -162, of)]} maoD={[50, -130]} />
    <Ov id="p6o17" a={a} k={1} x={lerp(-160, 300, u)} y={1200 - 30 * passo} s={1.85} expr="ri" vira={0.7} olho={[22, -14]} maoE={[-70, -150]} maoD={[100, -170]} />
  </g>
  <Brilhos a={a} pts={[[520, 240, 30], [1420, 220, 34], [1780, 560, 26]]} />
</V>; };
// ---------------------------------------------------------------- P18 — você esqueceu. Ele guardou.
const c18 = (a: number) => { const ab = Easing.out(Easing.back(1.3))(k01(a, C.p18 + 0.15, M.esq2 + 0.25)), mo = suave(a, M.esq2 - 0.05, M.esq2 + 0.3), g = suave(a, M.guardou - 0.15, M.guardou + 0.4); return <V>
  <HaloDef />
  <Porta a={a} s={1.08} />
  <g filter="url(#t2)">
    <Halo x={1130} y={780} r={330 + 340 * ab + 140 * g} o={ab} />
    <Apoio x={1130} y={1000} />
    <g transform="translate(1130 1000)"><Mala34 s={1.15} {...VERM} adesivo="4" aberta={ab}>{copos(a, ab)}</Mala34></g>
    <Ps id="p6j18" a={a} k={3} x={1590} y={1340} s={3.0} {...JESUS2} expr={g > 0.5 ? "olhos-fechados" : "sorri"} vira={-0.7} incl={-7 - 3 * g} maoE={[-92, -152]} maoD={[44, -128]} />
    <Ps id="p6m18" a={a} k={2} x={600} y={1420} s={3.0} {...MAE30} expr={mo > 0.5 ? "chora" : "espanto"} lagrima={mo > 0.5 ? (a * 0.5) % 1 : 0} vira={0.55} incl={5 * mo} maoE={[lerp(-66, -44, mo), lerp(-128, -168, mo)]} maoD={[lerp(66, 8, mo), lerp(-128, -262, mo)]} />
    <Ov id="p6o18" a={a} k={1} x={400} y={1150} s={1.8} expr="doce" vira={0.6} incl={14} rot={6} maoE={[20, -120]} maoD={[128, -130]} />
  </g>
  <Coracao x={880} y={430 - 40 * g} s={1.2 * salta(a, M.guardou, 0.3, 2)} />
  <Brilhos a={a} pts={ab > 0.5 ? [[960, 500, 36], [1330, 560, 30], [1170, 340, 40], [900, 700, 22], [1380, 840, 28]] : []} />
</V>; };

export const PLANOS_6: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1080, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.1, 960, 540, 960, 600), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.07, 960, 540, 1000, 600), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.08, 960, 540, 1080, 640), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.06, 960, 540, 920, 580), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.08, 960, 540, 1040, 600), cena: c7 },
  { de: C.p8, cam: push(1.08, 1.0, 800, 640, 960, 540), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.04, 960, 540, 1100, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.1, 960, 540, 1080, 620), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.1, 960, 540, 960, 660), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1100, 500), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.035, 960, 540, 1000, 540), tremor: (a) => tremor(a, [M.copo2 + 0.22], 6, 0.3), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1100, 560), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 960, 600), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.07, 960, 540, 900, 600), cena: c18 },
];
export const APOIO_6: Ap[] = [
  { t: M.quarta - 0.05, txt: "A QUE VOCÊ *NEM LEMBRA*", ate: C.p2 - 0.1 }, { t: M.leva - 0.05, txt: "ESSA VOCÊ *LEVA*", ate: C.p3 - 0.1 },
  { t: M.hosp - 0.05, txt: "A NOITE NO *HOSPITAL*", ate: C.p4 - 0.1 }, { t: M.dividiu - 0.05, txt: "O *POUCO* QUE VOCÊ DIVIDIU", ate: C.p5 - 0.1 }, { t: M.hora - 0.05, txt: "NA *HORA CERTA*", ate: C.p6 - 0.1 },
  { t: M.filho - 0.05, txt: "CRIADO NO *CANSAÇO*", ate: C.p7 - 0.1 }, { t: M.oracao - 0.05, txt: "ORAR POR QUEM TE *MACHUCOU*", ate: C.p8 - 0.1 },
  { t: M.bateu - 0.05, txt: "NINGUÉM BATEU *PALMA*", ate: C.p9 - 0.05 }, { t: M.postou - 0.05, txt: "NINGUÉM *POSTOU*", ate: C.p10 - 0.05 }, { t: M.voce - 0.05, txt: "E VOCÊ *ESQUECEU*", ate: C.p11 - 0.1 },
  { t: M.jesus - 0.05, txt: "JESUS FALOU UMA *COISINHA*", ate: C.p12 - 0.1 }, { t: M.quase - 0.05, txt: "QUASE NINGUÉM *REPARA*", ate: C.p13 - 0.1 },
  { t: M.copo - 0.05, txt: "UM COPO DE *ÁGUA FRIA*", ate: C.p14 - 0.1 }, { t: M.nao - 0.05, txt: "NÃO PERDE A *RECOMPENSA*", ate: C.p15 - 0.1 },
  { t: M.ele - 0.05, txt: "ELE *NÃO ESQUECEU*", ate: C.p16 - 0.1 },
  { t: M.vc - 0.05, txt: "VOCÊ ESQUECEU.", ate: M.ele2 - 0.05 }, { t: M.ele2, txt: "ELE *GUARDOU*", ate: INI.final - 0.02 },
];
export const SFX_6: Sfx[] = [
  { t: C.p1 + 0.05, sfx: "whoosh", forca: 0.4 }, { t: M.quarta + 0.25, sfx: "baque", forca: 0.35 }, { t: M.lembra, sfx: "cadeado", forca: 0.35 },
  { t: M.leva - 0.15, sfx: "cadeado", forca: 0.45 }, { t: M.ninguem, sfx: "luz", forca: 0.45 },
  { t: M.alguem, sfx: "coracao", forca: 0.35 }, { t: M.dividiu, sfx: "pop", forca: 0.45 }, { t: M.hora - 0.25, sfx: "ding", forca: 0.55 },
  { t: M.cansaco, sfx: "pano", forca: 0.3 }, { t: M.machucou, sfx: "luz", forca: 0.35 },
  { t: M.bateu, sfx: "pop", forca: 0.3 }, { t: M.palma, sfx: "pop", forca: 0.3 }, { t: C.p9, sfx: "whoosh", forca: 0.35 }, { t: C.p10 + 0.1, sfx: "porta", forca: 0.35 },
  { t: M.peq - 0.15, sfx: "ding", forca: 0.35 }, { t: M.repara, sfx: "pop", forca: 0.35 }, { t: M.agua, sfx: "gota", forca: 0.5 }, { t: M.recomp, sfx: "coral_brilho", forca: 0.35 },
  { t: C.p15 + 0.05, sfx: "coral_brilho", forca: 0.55 }, { t: M.copo2 + 0.2, sfx: "sino", forca: 0.5 }, { t: M.dagua2, sfx: "gota", forca: 0.55 },
  { t: C.p16, sfx: "pagina", forca: 0.45 }, { t: M.nj, sfx: "marca_texto", forca: 0.4 }, { t: C.p18 + 0.2, sfx: "luz", forca: 0.45 }, { t: M.guardou, sfx: "coral_brilho", forca: 0.55 },
];
