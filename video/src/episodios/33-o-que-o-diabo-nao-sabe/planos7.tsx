// Ep. 33 — PARTE 7: final (F1 resume os quatro segredos; F2 manda pra um amigo) e emenda em LOOP com o quadro 0 (cena1).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { FONTE } from "../../estilo/tintaPapel";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos, camEntre, Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { D, DURACAO, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Bia, Cadeado33, Campo27, Diabo26, Ficha33, FundoRaios, IDOSA32, J27, JESUS2, Lupa26, Pensa33, PortaRetrato30, Rafa, Sala33, VIZ33 } from "./kit33";
import { cena1, OlhoLupa } from "./planos1";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  pensa: w("F1", "pensa"), so: w("F1", "só"), ouve: w("F1", "ouve"), oq2: w("F1", "O", 2), resp: w("F1", "responder"), eh: w("F1", "é"), decide: w("F1", "decide"),
  quem: w("F1", "Quem"), vai: w("F1", "vai", 2), deus: w("F1", "Deus", 2), viu: w("F1", "viu"), e: w("F1", "E", 2), perdao: w("F1", "perdão"), tem: w("F1", "tem"), festa: w("F1", "festa"),
  manda: w("F2", "Manda"), pra: w("F2", "pra"), acha: w("F2", "acha"), que: w("F2", "que"), jeito: w("F2", "jeito"), esc: w("F2", "E"), isso: w("F2", "isso"), ele: w("F2", "ele"), final: w("F2", "final"),
};
const C = { p2: D(M.oq2 - 0.08), p3: D(M.quem - 0.06), p4: D(M.e - 0.06), p5: D(M.festa + 0.42), p6: D(M.que - 0.06), p7: D(M.esc - 0.06) };
/** duração exata da composição: o laço usa cena1(a - FIM), que no quadro seguinte ao último vira cena1(0) */
const FIM = Math.ceil(DURACAO * 30) / 30;
const LOOP = D(FIM - 0.62);

/** festa: bandeirinhas num fio */
const Bandeiras: React.FC<{ a: number; y: number; cai?: number }> = ({ a, y, cai = 90 }) => <g><path d={`M-60 ${y} Q480 ${y + cai * 2} 960 ${y} Q1440 ${y + cai * 2} 1980 ${y}`} fill="none" stroke={L} strokeWidth={6} />{Array.from({ length: 22 }, (_, i) => { const x = -10 + i * 92, u = ((x + 60) % 1020) / 1020, yy = y + cai * 4 * u * (1 - u); return <path key={i} transform={`translate(${x} ${yy}) rotate(${8 * s_(a * 4 + i)})`} d="M-32 0 L32 0 L0 70 Z" fill={["#e2705a", "#f2c94c", "#8fc0a9", "#a9d6ea", "#b79ad0"][i % 5]} {...J27} strokeWidth={5} />; })}</g>;
/** confete que estoura no instante `de` e cai */
const Confete: React.FC<{ a: number; de: number }> = ({ a, de }) => { const t = a - de; if (t < 0) return null; return <g>{Array.from({ length: 70 }, (_, i) => { const x = 60 + ((i * 397) % 1800), y0 = -60 + ((i * 131) % 460), sobe = Easing.out(Easing.cubic)(k01(t, 0, 0.3)); return <rect key={i} x={-11} y={-7} width={22} height={14} rx={3} fill={["#e2705a", "#f2c94c", "#5f8f7a", "#6f93b8", "#b79ad0"][i % 5]} stroke={L} strokeWidth={2.5} transform={`translate(${lerp(960, x, sobe) + 24 * s_(t * 5 + i)} ${lerp(560, y0, sobe) + t * t * 70 + t * (60 + (i % 5) * 30)}) rotate(${i * 40 + t * (200 + (i % 7) * 60)})`} />; })}</g>; };

// ---------------------------------------------------------------- F1a — o que você pensa, só Deus ouve
const fa = (a: number) => { const luz = suave(a, M.so - 0.1, M.ouve + 0.2), ent = salta(a, INI.final + 0.05, 0.4, 1.1);
  return <V>
    <g transform="translate(-240 -240) scale(1.24)"><Campo27 id="p7a" /></g>
    {/* a luz sobe da nuvem trancada pro alto */}
    <g opacity={luz}><path d={`M930 250 L${1010 - 130 * luz} -260 L${1270 + 130 * luz} -260 L1210 250 Z`} fill="#fff3bf" opacity={0.9} filter="url(#bri2)" /><ellipse cx={1070} cy={220} rx={440} ry={300} fill="#ffe9a0" opacity={0.75} filter="url(#bri2)" />
      {Array.from({ length: 12 }, (_, i) => { const u = (a * 0.9 + i / 12) % 1; return <circle key={i} cx={1070 + 90 * s_(i * 2.7)} cy={120 - u * 330} r={13 - 7 * u} fill="#f2c94c" stroke={L} strokeWidth={3} opacity={1 - u * 0.7} />; })}</g>
    <g filter="url(#t2)">
      <Rafa id="p7ar" a={a} k={2} x={780} y={1480} s={3.05} expr={a > M.so ? "sorri" : "olhos-fechados"} maoE={[-14, -168]} maoD={[14, -168]} incl={3 * s_(a * 2)} />
      <g transform={`translate(1100 ${240 - 34 * luz + 8 * s_(a * 2.4)}) scale(${ent})`}><Pensa33 id="p7ap" s={0.86} ponta={[-270, 250]} tranca={1} /></g>
      {/* o Diabinho com uma corneta no ouvido: não ouve nada */}
      <Diabo26 x={1560 - 40 * suave(a, INI.final, M.so)} y={1190} s={2.05} rot={-8} expr={a > M.so ? "tonto" : "esforco"} olho={[-10, -4]} maoE={[-132, -190]} maoD={[150, -110]} fase={a * 7} garraE />
      <g transform={`translate(${1290 - 40 * suave(a, INI.final, M.so)} ${800 + 6 * s_(a * 6)}) rotate(${-10 + 4 * s_(a * 5)})`}><path d="M-130 -96 Q-70 -30 20 -18 L120 -14 L120 16 L20 18 Q-70 30 -130 96 Q-170 0 -130 -96 Z" fill="#f2c94c" {...J27} strokeWidth={8} /><ellipse cx={-136} cy={0} rx={32} ry={94} fill="#a37450" {...J27} strokeWidth={7} /></g>
      <Ov id="p7ao" a={a} k={1} x={250} y={1260} s={2.45} expr={a > M.so ? "doce" : "firme"} vira={0.6} olho={[20, -14]} maoE={[-46, -100]} maoD={[26, -130]} />
    </g>
    {a > M.so && <Brilhos a={a} pts={[[790, 190, 34], [1420, 130, 40], [1330, 420, 26]]} />}
  </V>; };

// ---------------------------------------------------------------- F1b — o que responder, é você que decide
const fb = (a: number) => { const v = k01(a, M.eh - 0.04, M.eh + 0.26), sx = v < 0.5 ? 1 - 2 * v : salta(a, M.eh + 0.11, 0.24, 1.8), novo = v >= 0.5, sobe = salta(a, C.p2, 0.35, 1.2);
  return <V>
    <FundoRaios a={a} cx={1250} cy={460} />
    {novo && <ellipse cx={1270} cy={420} rx={680} ry={500} fill="#fff1b8" opacity={0.9} filter="url(#bri2)" />}
    <g filter="url(#t2)">
      <Bia id="p7bb" a={a} k={2} x={680} y={1360} s={3.05} expr={novo ? "sorri" : a > M.resp ? "olhos-fechados" : "calmo"} vira={novo ? 0 : 0.6} incl={novo ? -3 : 3} maoE={[-52, -118]} maoD={[108, -196]} />
      <g transform={`translate(0 ${lerp(700, 0, sobe)})`}>
        <path d="M945 860 L1195 545" stroke={L} strokeWidth={46} strokeLinecap="round" /><path d="M945 860 L1195 545" stroke="#b9793f" strokeWidth={30} strokeLinecap="round" />
        <circle cx={1018} cy={764} r={38} fill="#e8b48c" {...J27} strokeWidth={7} />
        <g transform={`translate(1290 420) rotate(${-3 + (novo ? 1.5 * s_(a * 5) : 5 * s_(a * 6))}) scale(${Math.max(0.03, sx)} 1)`}>
          <path d="M-350 -235 L346 -245 L356 232 L-344 240 Z" fill="#b9793f" {...J27} strokeWidth={9} /><path d="M-312 -198 L308 -206 L316 196 L-306 202 Z" fill={novo ? "#fffaf0" : "#d9cdb4"} {...J27} strokeWidth={6} />
          {novo ? <g textAnchor="middle" fontFamily={FONTE.titulo}><text y={-28} fontSize={170} fill={L}>AINDA</text><text y={160} fontSize={190} fill="#c8392b">CREIO</text></g>
            : <text y={90} fontFamily={FONTE.titulo} fontSize={270} fill="#8a7355" textAnchor="middle">{".".repeat(1 + (Math.floor(a * 4) % 3))}</text>}
        </g>
      </g>
      <Diabo26 x={1640 + (novo ? 60 * suave(a, M.eh + 0.1, M.eh + 0.6) : -30 * suave(a, C.p2, M.resp))} y={1220} s={1.6} rot={novo ? 14 * salta(a, M.eh + 0.15, 0.3) : -6} expr={novo ? "susto" : "sonso"} olho={[-12, -8]} maoE={novo ? [-130, -240] : [-150, -150]} maoD={novo ? [130, -240] : [90, -80]} fase={a * 8} suor={novo} />
      <Ov id="p7bo" a={a} k={1} x={235} y={1270} s={2.2} expr={novo ? "ri" : "surpresa"} vira={0.6} olho={[22, -10]} pulo={novo ? 16 * abs(s_(a * 9)) : 0} maoE={novo ? [-84, -200] : [-46, -100]} maoD={novo ? [100, -196] : [70, -140]} />
    </g>
    {a >= M.eh + 0.13 && <Impacto a={a} de={M.eh + 0.13} x={1290} y={420} r={440} n={14} />}
  </V>; };

// ---------------------------------------------------------------- F1c — quem você vai ser, Deus já viu
const fc = (a: number) => { const tira = suave(a, M.deus - 0.12, M.viu - 0.05), viu = a > M.viu - 0.15, so = 2.5;
  const hx = lerp(114, -30, tira), hy = lerp(-196, -96, tira), mx = 340 + so * hx, my = 1270 + so * hy;
  return <V>
    <Sala33 janela={null} cor={["#d5e6e2", "#c3dad5"]} />
    <path d="M760 -200 L1160 -200 L1500 960 L420 960 Z" fill="#fff3bf" opacity={0.35 + 0.55 * tira} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <path d="M520 900 L1400 900 L1420 960 L500 960 Z M560 960 L590 1200 L660 1200 L650 960 Z M1270 960 L1260 1200 L1330 1200 L1360 960 Z" fill="#b9793f" {...J27} strokeWidth={8} />
      <g transform="translate(960 505)"><PortaRetrato30 id="p7cr" s={2.15}>
        <g><rect x={-130} y={-160} width={260} height={320} fill="#bfe0ec" /><circle cx={60} cy={-90} r={50} fill="#ffe08a" {...J27} /><path d="M-130 80 Q-40 30 40 80 T130 70 L130 170 L-130 170 Z" fill="#a9c77f" {...J27} />
          <Rafa id="p7cf" a={a} k={3} x={0} y={262} s={0.92} expr="sorri" maoE={[-90, -262]} maoD={[90, -262]} /></g>
      </PortaRetrato30></g>
      {/* o pano que a ovelha puxa */}
      <g transform={`translate(${lerp(0, mx - 700, tira)} ${lerp(0, my - 230, tira)})`} opacity={1 - k01(a, M.viu + 0.05, M.viu + 0.3)}>
        <g transform={`translate(700 230) scale(${lerp(1, 0.42, tira)}) translate(-700 -230)`}><path d="M660 150 Q960 40 1280 140 Q1330 500 1300 880 Q1220 840 1140 890 Q1050 840 960 892 Q870 842 780 888 Q700 848 620 880 Q600 500 660 150 Z" fill="#c8674c" {...J27} strokeWidth={9} />{[780, 900, 1030, 1150].map((x) => <path key={x} d={`M${x} 160 Q${x - 26} 500 ${x + 8} 840`} stroke="#a34e37" strokeWidth={12} fill="none" />)}</g></g>
      <Ov id="p7co" a={a} k={1} x={340} y={1270} s={so} expr={viu ? "ri" : "firme"} vira={0.6} olho={[22, -8]} incl={lerp(6, -8, tira)} maoE={[-50, -110]} maoD={[hx, hy]} />
      <Diabo26 x={1640} y={1180} s={1.75} espelha expr={viu ? "susto" : "sonso"} olho={[10, -6]} maoE={viu ? [-60, -196] : [-96, -90]} maoD={viu ? [70, -190] : [150, -250]} fase={a * 6} rot={viu ? 8 : -7} />
    </g>
    {viu && <Brilhos a={a} pts={[[610, 260, 40], [1330, 200, 46], [1360, 640, 32], [570, 620, 28]]} />}
  </V>; };

// ---------------------------------------------------------------- F1d — e o seu perdão tem festa
const Balao_: React.FC<{ x: number; y: number; cor: string; a: number; f: number }> = ({ x, y, cor, a, f }) => <g transform={`translate(${x + 10 * s_(a * 2 + f)} ${y + 14 * s_(a * 2.6 + f)})`}><path d="M0 92 q18 60 -6 130" stroke={L} strokeWidth={4} fill="none" /><ellipse rx={66} ry={84} fill={cor} {...J27} strokeWidth={7} /><path d="M-10 84 L10 84 L0 100 Z" fill={cor} {...J27} /><path d="M-34 -40 q12 -24 34 -28" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round" fill="none" /></g>;
const fd = (a: number) => { const fe = a >= M.tem - 0.02, pu = (f: number) => (fe ? 42 * abs(s_((a - M.tem) * 7 + f)) : 6 * abs(s_(a * 4 + f)));
  return <V>
    <g transform="translate(-240 -240) scale(1.24)"><Campo27 id="p7d" /></g>
    <ellipse cx={1330} cy={620} rx={560} ry={520} fill="#fff1b8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Bandeiras a={a} y={40} />
      <Balao_ x={190} y={360} cor="#e2705a" a={a} f={0} /><Balao_ x={1750} y={330} cor="#8fc0a9" a={a} f={2} /><Balao_ x={1620} y={520} cor="#f2c94c" a={a} f={4} />
      <Ps id="p7d1" {...VIZ33[1]} a={a} k={3} x={220} y={1300 - pu(0)} s={2.05} expr="sorri" maoE={fe ? [-96, -290] : [-66, -130]} maoD={fe ? [90, -290] : [30, -180]} />
      <Bia id="p7d2" a={a} k={4} x={590} y={1360 - pu(1.6)} s={2.25} expr="sorri" maoE={fe ? [-96, -290] : [-30, -170]} maoD={fe ? [96, -290] : [30, -170]} />
      <Ps id="p7d3" {...IDOSA32} a={a} k={5} x={1780} y={1330 - pu(3)} s={2} expr="sorri" maoE={fe ? [-90, -282] : [-30, -170]} maoD={[60, -150]} />
      {/* Jesus com a mascote no ombro */}
      <g transform={`translate(0 ${-pu(0.8) * 0.3})`}>
        <Ps id="p7dj" {...JESUS2} a={a} k={6} x={1340} y={1500} s={3.05} expr="sorri" vira={-0.35} incl={3 * s_(a * 3)} maoE={[-92, -196]} maoD={[60, -150]} />
        <Ov id="p7do" a={a} k={1} x={1085} y={935} s={1.4} expr="ri" vira={0.3} incl={6 * s_(a * 6)} maoE={[-84, -196 + 12 * s_(a * 12)]} maoD={[108, -150]} />
        <circle cx={1070} cy={922} r={40} fill="#e8b48c" {...J27} strokeWidth={7} />
      </g>
    </g>
    <Confete a={a} de={M.tem - 0.02} />
  </V>; };

// ---------------------------------------------------------------- F1e — a ficha do diabo: quatro "?" — e ele joga pro alto
const fe = (a: number) => { const T0 = M.pra - 0.04, q = k01(a, T0, T0 + 0.6), arr = Easing.in(Easing.quad)(k01(a, T0 - 0.2, T0)), sub = Easing.out(Easing.quad)(q), j = q > 0;
  return <V>
    <FundoRaios a={a} cx={820} cy={520} />
    <g filter="url(#t2)">
      <g transform={`translate(${lerp(850, 420, sub)} ${lerp(505, -640, sub) + 40 * s_(Math.PI * arr)}) rotate(${-4 + 3 * s_(a * 9) - 250 * q})`}><Ficha33 s={1.12} /></g>
      <Diabo26 x={1430} y={1270} s={2.35} expr={j ? "tonto" : "bravo"} olho={[-14, -10]} maoE={j ? [-150, -330] : [lerp(-208, -170, arr), lerp(-260, -190, arr)]} maoD={j ? [120, -320] : [-70, lerp(-130, -90, arr)]} fase={a * 10} garraE={!j} suor />
      <Ov id="p7eo" a={a} k={1} x={230} y={1270} s={2.2} expr={j ? "ri" : "surpresa"} vira={0.6} olho={[20, -18]} pulo={j ? 14 * abs(s_(a * 9)) : 0} maoE={[-46, -100]} maoD={[88 + (j ? 18 * s_(a * 14) : 0), -208]} />
    </g>
  </V>; };

// ---------------------------------------------------------------- F2a — quem acha que não tem mais jeito
const AMIGO = { tunica: "#8a6bab", faixa: null, cabeloTipo: "cacheado" as const, cabelo: "#2f2018", barba: "nenhuma" as const, pele: "#c98f66" };
const fg = (a: number) => { const card = salta(a, C.p6 + 0.08, 0.35, 1.3);
  return <V>
    <Sala33 janela={null} />
    <g filter="url(#t2)">
      <g transform={`translate(1350 ${520 + 7 * s_(a * 2)}) rotate(2) scale(${card})`}>
        <path d="M-360 -390 L354 -400 L364 390 L-352 398 Z" fill="#fffaf0" {...J27} strokeWidth={10} />
        <clipPath id="p7gc"><circle cy={-80} r={255} /></clipPath><circle cy={-80} r={255} fill="#c3d3de" />
        <g clipPath="url(#p7gc)">{[0, 1, 2].map((i) => <path key={i} d={`M${-150 + i * 140} ${-310 + 40 * ((a * 1.3 + i * 0.4) % 1)} q-18 34 0 44 q18 -10 0 -44 Z`} fill="#8fb8d4" stroke={L} strokeWidth={3} />)}<Ps id="p7ga" {...AMIGO} a={a} k={7} x={0} y={770} s={2.8} expr="triste" incl={-5} maoE={[-52, -108]} maoD={[52, -108]} /></g>
        <circle cy={-80} r={255} fill="none" {...J27} strokeWidth={10} />
        <text y={320} fontFamily={FONTE.titulo} fontSize={170} fill={L} textAnchor="middle">LÉO</text>
      </g>
      <Rafa id="p7gr" a={a} k={2} x={620} y={1430} s={2.95} expr={a > M.jeito - 0.1 ? "calmo" : "triste"} vira={0.6} incl={4} maoE={[-48, -110]} maoD={[74, -172]} objD={<g transform="rotate(-8)"><rect x={-22} y={-62} width={56} height={100} rx={11} fill="#2f2a3a" {...J27} /><rect x={-14} y={-52} width={40} height={76} rx={5} fill="#bfe0ec" /></g>} />
      <Ov id="p7go" a={a} k={1} x={220} y={1260} s={2.2} expr="triste" vira={0.6} olho={[22, -8]} incl={-4} maoE={[-46, -96]} maoD={[104, -176]} />
    </g>
  </V>; };

// ---------------------------------------------------------------- F2b — a mensagem, os risquinhos azuis e a emenda com o quadro 0
const MSG = ["ELE NÃO SABE", "O SEU FINAL"];
const Fone: React.FC<{ a: number; n: number; env: number; azul: boolean; aperto: number }> = ({ a, n, env, azul, aperto }) => { const foi = env > 0, l1 = MSG[0].slice(0, n), l2 = MSG[1].slice(0, Math.max(0, n - MSG[0].length)); return <g>
  <rect x={-390} y={-500} width={780} height={1060} rx={84} fill="#2f2a3a" {...J27} strokeWidth={9} />
  <rect x={-362} y={-470} width={724} height={1000} rx={58} fill="#f1e8d2" stroke={L} strokeWidth={5} />
  {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={-280 + (i % 4) * 180 + (i % 8 > 3 ? 80 : 0)} cy={-280 + Math.floor(i / 4) * 74} r={8} fill="#e2d3ad" />)}
  <path d="M-362 -412 Q-362 -470 -304 -470 L304 -470 Q362 -470 362 -412 L362 -312 L-362 -312 Z" fill="#4f8a6c" stroke={L} strokeWidth={5} />
  <g transform="translate(-258 -390)"><circle r={60} fill="#c98f66" {...J27} /><path d="M-60 -6 C-78 -60 -30 -82 0 -68 C34 -84 80 -56 58 -6 C36 -44 -30 -40 -60 -6 Z" fill="#2f2018" {...J27} /><circle cx={-18} cy={6} r={6} fill={L} /><circle cx={18} cy={6} r={6} fill={L} /><path d="M-16 34 q16 -10 32 0" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>
  <text x={-170} y={-356} fontFamily={FONTE.titulo} fontSize={96} fill="#fffaf0">LÉO</text>
  {foi && <g transform={`translate(330 ${lerp(240, -60, Math.min(1, env))}) scale(${0.6 + 0.4 * env})`}>
    <path d="M-650 -180 L0 -180 L28 -200 L14 -158 L14 144 Q14 172 -16 172 L-650 172 Q-678 172 -678 144 L-678 -152 Q-678 -180 -650 -180 Z" fill="#d6f2bd" {...J27} strokeWidth={6} />
    <text x={-332} y={-68} fontFamily={FONTE.titulo} fontSize={98} fill={L} textAnchor="middle">{MSG[0]}</text><text x={-332} y={48} fontFamily={FONTE.titulo} fontSize={98} fill={L} textAnchor="middle">O SEU <tspan fill="#c8392b">FINAL</tspan></text>
    {[0, 44].map((d) => <path key={d} d={`M${-138 + d} 112 l28 28 l52 -62`} fill="none" stroke={azul ? "#2f9be0" : "#8d8478"} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />)}</g>}
  <rect x={-336} y={226} width={530} height={190} rx={56} fill="#fffaf0" {...J27} strokeWidth={5} />
  {!foi && <g fontFamily={FONTE.titulo} fontSize={76} fill={L}><text x={-300} y={308}>{l1}</text><text x={-300} y={388}>{l2}</text>{Math.floor(a * 3) % 2 === 0 && n < 1 && <path d="M-300 246 l0 66" stroke="#4f8a6c" strokeWidth={8} />}</g>}
  <g transform={`translate(276 320) scale(${1 - 0.18 * aperto})`}><circle r={66} fill="#4f8a6c" {...J27} strokeWidth={6} /><path d="M-24 -30 L38 0 L-24 30 L-11 0 Z" fill="#fffaf0" {...J27} strokeWidth={4} /></g>
  {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-312 + i * 70} y={440} width={58} height={56} rx={11} fill={!foi && n > 0 && n < 23 && i === (n * 4) % 9 ? "#f2c94c" : "#fffaf0"} stroke={L} strokeWidth={3} />)}
</g>; };
const T_ENV = M.ele + 0.25, DIGITA0 = M.isso - 0.5, DIGITA1 = M.ele + 0.05, AZUL = M.ele + 0.75;
const fh = (a: number) => {
  const t = a - FIM; // tempo do laço: termina em 0, igual ao quadro 0
  if (a >= LOOP + 0.52) return cena1(t);
  const n = Math.floor(k01(a, DIGITA0, DIGITA1) * (MSG[0].length + MSG[1].length)), env = salta(a, T_ENV, 0.22, 1.2), foi = a >= T_ENV, azul = a >= AZUL;
  const sobe = Easing.out(Easing.back(1.2))(k01(a, LOOP, LOOP + 0.28)), iris = Easing.in(Easing.cubic)(k01(a, LOOP + 0.22, LOOP + 0.52));
  const z = Easing.out(Easing.quad)(k01(t, -0.2, 3)); // mesma conta da cena1 perto de t=0
  const lx = 1246 + 5 * s_(t * 2.2), ly = lerp(784, 742, z), dy = 900 * (1 - sobe);
  const [zc, cx, cy] = camEntre(a, C.p7, LOOP, [1.0, 960, 540], [1.04, 960, 560]); // câmera só no fundo: o laço termina sem zoom
  return <><V>
    <g transform={`translate(${960 - cx * zc} ${540 - cy * zc}) scale(${zc})`}>
      <FundoRaios a={a} cx={960} cy={480} />
      {azul && <ellipse cx={960} cy={480} rx={760} ry={620} fill="#d8f0ff" opacity={0.8} filter="url(#bri2)" />}
      <g filter="url(#t2)">
        <g transform={`translate(960 ${lerp(1500, 530, salta(a, C.p7, 0.35, 1.0))})`}><Fone a={a} n={n} env={env} azul={azul} aperto={pulso(a, [T_ENV - 0.02], 9)} /></g>
        <Diabo26 x={1660 + 420 * suave(a, LOOP - 0.3, LOOP - 0.02)} y={1220 + 560 * suave(a, LOOP - 0.3, LOOP - 0.02)} s={1.75} espelha expr={azul ? "susto" : "sonso"} olho={[14, -8]} maoE={[-110, -90]} maoD={azul ? [70, -196] : [150, -170]} fase={a * 7} suor={azul} rot={azul ? 10 : -6} />
        <Ov id="p7ho" a={a} k={1} x={290} y={1270} s={2.4} expr={azul ? "ri" : foi ? "surpresa" : "doce"} vira={0.6} olho={[22, -6]} pulo={azul ? 18 * abs(s_(a * 9)) : 0} maoE={azul ? [-84, -200] : [-46, -96]} maoD={azul ? [100, -196] : [104, -150]} />
      </g>
      {azul && <Brilhos a={a} pts={[[430, 250, 40], [1490, 300, 44], [1470, 660, 30]]} />}
    </g>
  </V>
    {iris > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, clipPath: `circle(${90 + 1800 * iris}px at ${lx}px ${ly}px)` }}>{cena1(t)}</div>}
    {a >= LOOP && <V>{iris > 0 && <circle cx={lx} cy={ly} r={90 + 1800 * iris} fill="none" stroke="#f2c94c" strokeWidth={30 * (1 - iris)} />}
      {/* o Diabinho sobe com a lupa, na mesma pose do quadro 0 */}
      <g filter="url(#t2)" transform={`translate(0 ${dy})`}>
        <Diabo26 x={1130} y={1420 + 6 * s_(t * 3)} s={lerp(3.3, 3.5, z)} expr="sonso" olho={[-6 + 8 * s_(t * 2.6), 2]} maoE={[-196, -96]} maoD={[118, -96]} fase={t * 5} garraD />
        <g transform={`translate(${lx} ${ly})`}><Lupa26 s={1.75} rot={4 * s_(t * 2.2)}><OlhoLupa a={t} /></Lupa26></g>
      </g></V>}
  </>; };

export const PLANOS_7: Plano[] = [
  { de: INI.final, virada: true, cam: push(1.0, 1.05, 960, 540, 1020, 520), cena: fa },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1080, 500), cena: fb },
  { de: C.p3, cam: push(1.0, 1.06, 960, 540, 960, 520), cena: fc },
  { de: C.p4, cam: push(1.0, 1.04, 960, 540, 1100, 600), cena: fd },
  { de: C.p5, cam: push(1.0, 1.04, 960, 540, 960, 520), cena: fe },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1100, 540), cena: fg },
  { de: C.p7, cena: fh },
];
export const APOIO_7: Ap[] = [
  { t: M.so - 0.05, txt: "SÓ *DEUS* OUVE", ate: C.p2 - 0.05 }, { t: M.eh - 0.05, txt: "VOCÊ QUE *DECIDE*", ate: C.p3 - 0.05 },
  { t: M.deus - 0.05, txt: "DEUS JÁ *VIU*", ate: C.p4 - 0.05 }, { t: M.tem - 0.05, txt: "PERDÃO TEM *FESTA*", ate: C.p5 - 0.05 },
  { t: M.acha + 0.45, txt: "MANDA PRA *ELE*", ate: C.p7 - 0.05 },
];
export const SFX_7: Sfx[] = [
  { t: M.so - 0.08, sfx: "luz", forca: 0.45 }, { t: C.p2 + 0.05, sfx: "whoosh", forca: 0.35 }, { t: M.eh, sfx: "whoosh", forca: 0.45 }, { t: M.eh + 0.13, sfx: "impacto_luz", forca: 0.5 },
  { t: M.deus - 0.1, sfx: "pano", forca: 0.45 }, { t: M.viu - 0.1, sfx: "coral_brilho", forca: 0.45 }, { t: M.tem, sfx: "sinos_alegria", forca: 0.5 }, { t: M.pra - 0.04, sfx: "papel_arranca", forca: 0.4 }, { t: M.pra + 0.1, sfx: "whoosh", forca: 0.4 },
  { t: C.p6 + 0.1, sfx: "pop", forca: 0.35 }, { t: C.p7 + 0.05, sfx: "whoosh", forca: 0.35 }, { t: DIGITA0, sfx: "caneta", forca: 0.3 }, { t: T_ENV, sfx: "pop", forca: 0.45 }, { t: AZUL, sfx: "ding", forca: 0.5 }, { t: LOOP, sfx: "boing", forca: 0.45 },
];
