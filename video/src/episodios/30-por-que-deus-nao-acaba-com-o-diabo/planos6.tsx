// Ep. 30 — PARTE 6, item 4 "UM NOME": o crachá vazio · o trigo e o joio · "ia gente junto" · 2 Pedro 3:9 · a mãe e os retratos · a varanda · o espelho (era o seu).
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { M as MASC } from "../../estilo/v2/ovelha2";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { boca, D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Calendario30, Campo27, CasaEstrada30, Cracha30, DONO30, EMP1, EMP2, FILHO30, Folha26, FundoRaios, JESUS2, MAE30, MaoDeus30, PeJoio30, PeTrigo30, Placa, PortaRetrato30, Rafa, Terra29, Trigal30, TrigalFrente30, Diabo26 } from "./kit30";
import { Ampulheta6, Arado6, ChapeuPalha, Costas6, Enxada6, Espelho6, GENTE6, MARIDO6, Quarto6, SacoSemente, Sementes6 } from "./elenco6";

const L = MASC.linha, s_ = Math.sin, abs = Math.abs;
const M = {
  nome: w("I4", "nome"), pessoa: w("I4", "pessoa"),
  trigoC: w("I4b", "plantou"), dorm: w("I4b", "enquanto"), inim: w("I4b", "inimigo"), jogou: w("I4b", "jogou"),
  emp: w("I4c", "empregados"), arr: w("I4c", "arranca"), dono: w("I4c", "dono"),
  nao: w("J1", "Não"), senao: w("J1", "Senão"), junto: w("J1", "junto"),
  hoje: w("I4d", "hoje"), gente: w("I4d", "gente"), gente2: w("I4d", "Gente", 2), voltou: w("I4d", "voltou"),
  seg: w("I4e", "Segunda"), demora: w("I4e", "demora"), pac: w("I4e", "paciência"), porque: w("I4e", "Porque"), perca: w("I4e", "perca"),
  agora: w("I4f", "Agora"), filho: w("I4f", "filho"), marido: w("I4f", "marido"), irma: w("I4f", "irmã"), aquela: w("I4f", "Aquela"), ora: w("I4f", "ora"), nada: w("I4f", "nada"),
  cada: w("I4g", "Cada"), mais: w("I4g", "mais"), voltar: w("I4g", "voltar"),
  teve: w("I4h", "teve"), esse: w("I4h", "esse"), seu: w("I4h", "seu"), ele: w("I4h", "Ele"), voce: w("I4h", "você"),
};
const C = {
  p1: INI.i4, p2: D(w("I4b", "Jesus") - 0.1), p3: D(M.trigoC - 0.3), p4: D(M.dorm - 0.3), p5: D(M.inim - 0.2), p6: D(w("I4c", "Os") - 0.08), p7: D(M.arr - 0.55), p8: D(w("I4c", "E") - 0.06),
  p9: D(M.senao - 0.08), p10: D(w("I4d", "Se") - 0.08), p11: D(M.gente2 - 0.1), p12: D(M.seg - 0.08), p13: D(w("I4e", "Ele", 2) - 0.08), p14: D(M.porque - 0.08),
  p15: D(M.agora - 0.08), p16: D(w("I4f", "Seu") - 0.1), p17: D(M.aquela - 0.1), p18: D(M.cada - 0.1), p19: D(w("I4h", "E") - 0.1), p20: D(M.ele - 0.1),
};

// ---------------------------------------------------------------- P1 — o crachá vazio; a ovelha olha pra câmera
const c1 = (a: number) => <V>
  <FundoRaios a={a} cx={1220} cy={560} /><ellipse cx={1220} cy={590} rx={760} ry={500} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(1230 ${lerp(640, 590, salta(a, C.p1, 0.45))}) rotate(${1.8 * s_(a * 2)})`}><Cracha30 s={1.5} /></g>
    <Ov id="p6c1" a={a} k={1} x={470} y={1260} s={3} expr={a > M.pessoa - 0.1 ? "doce" : "firme"} vira={0} incl={3 * suave(a, M.pessoa, M.pessoa + 0.4)} maoE={[-52, -80]} maoD={[124, -180]} />
  </g>
  <Brilhos a={a} pts={[[800, 300, 30], [1700, 320, 36], [1660, 860, 26]]} />
</V>;
// ---------------------------------------------------------------- P2 — Jesus conta
const c2 = (a: number) => <V>
  <Campo27 id="p6k2" />
  <g filter="url(#t2)">
    <Ps id="p6j2" a={a} k={2} x={1350} y={1220} s={2.55} {...JESUS2} expr="fala" boca={boca(a, "I4b")} vira={-0.6} maoE={[-108, -170 + 12 * s_(a * 4)]} maoD={[76, -140]} />
    <Ov id="p6o2" a={a} k={1} sentada x={600} y={1120} s={2.5} expr="feliz" vira={0.7} olho={[20, -8]} incl={5 + 3 * s_(a * 3)} />
    <g transform="translate(920 1010)"><PeTrigo30 a={a} s={1.1} /></g><g transform="translate(990 1030)"><PeTrigo30 a={a} f={2} s={0.85} /></g>
  </g>
</V>;
// ---------------------------------------------------------------- P3 — o homem planta trigo com a ovelha
const c3 = (a: number) => { const g = s_(a * 6); return <V>
  <Campo27 id="p6k3" /><Arado6 y={790} />
  <g filter="url(#t2)">
    <Sementes6 a={a} x={1020} y={1110 - 190 * 2.45 + 20 * g} dx={-330} chao={1000} />
    <Ps id="p6d3" a={a} k={2} x={1240} y={1150} s={2.45} {...DONO30} expr="sorri" vira={-0.5} incl={-3} maoE={[-94, -190 + 10 * g]} maoD={[50, -150]} objD={<SacoSemente />} />
    <Ov id="p6o3" a={a} k={1} x={480} y={1150 - 14 * abs(s_(a * 7))} s={2.3} expr="feliz" vira={0.6} olho={[18, 0]} passo={s_(a * 7)} maoE={[-34, -84]} maoD={[52, -90]} objFrente={<g transform="translate(8 -84) scale(0.95)"><SacoSemente /></g>} />
  </g>
</V>; };
// ---------------------------------------------------------------- P4 — todo mundo cochila de dia, chapéu no rosto
const Zzz: React.FC<{ a: number; x: number; y: number; f?: number }> = ({ a, x, y, f = 0 }) => <g>{[0, 1, 2].map((i) => { const u = (a * 0.55 + i / 3 + f) % 1; return <text key={i} x={x + 70 * u + 16 * s_(u * 9)} y={y - 170 * u} fontFamily="sans-serif" fontWeight={900} fontSize={38 + 44 * u} fill="#fffaf0" stroke={L} strokeWidth={6} paintOrder="stroke" opacity={1 - u * u}>z</text>; })}</g>;
const Sombra: React.FC<{ a: number }> = ({ a }) => <g><path d="M300 800 Q330 560 300 380 L420 380 Q390 560 430 800 Z" fill="#a37450" stroke={L} strokeWidth={6} />{[[240, 360, 190], [430, 290, 210], [640, 370, 170], [380, 420, 190]].map(([x, y, r], i) => <circle key={i} cx={x + 5 * s_(a * 1.4 + i)} cy={y} r={r} fill="#9dbb7c" stroke={L} strokeWidth={5} />)}<ellipse cx={780} cy={900} rx={760} ry={130} fill="#6b5a2a" opacity={0.18} /></g>;
const c4 = (a: number) => { const r = 1 + 0.02 * s_(a * 2.6), espia = a > M.inim - 1.1; return <V>
  <Campo27 id="p6k4" /><Arado6 y={780} />
  <g filter="url(#t2)">
    <Sombra a={a} />
    {espia && <Diabo26 x={lerp(2100, 1730, suave(a, M.inim - 1.1, M.inim - 0.2))} y={770} s={1.15} expr="sonso" olho={[-16, 4]} maoE={[-110, -110]} maoD={[80, -90]} fase={a * 5} />}
    <Ps id="p6e4" a={a} k={4} x={1500} y={700} s={1.45} rot={-90} {...EMP2} expr="olhos-fechados" maoE={[-40, -150]} maoD={[30, -130]} />
    <g transform="translate(1082 682)"><ChapeuPalha s={1.05} rot={-72} /></g>
    <Ps id="p6d4" a={a} k={2} x={1560} y={900} s={2.15 * r} rot={-90} {...DONO30} expr="olhos-fechados" maoE={[-44, -150]} maoD={[34, -128]} />
    <g transform={`translate(${912} ${858 - 4 * s_(a * 2.6)})`}><ChapeuPalha s={1.55} rot={-74} /></g>
    <Ov id="p6o4" a={a} k={1} sentada x={420} y={1080} s={2.2} expr="reza" vira={0.5} incl={13 + 2 * s_(a * 2.6)} />
  </g>
  <Zzz a={a} x={940} y={750} /><Zzz a={a} x={500} y={650} f={0.5} />
</V>; };
// ---------------------------------------------------------------- P5 — o inimigo, na ponta do pé, joga semente roxa
const c5 = (a: number) => {
  const x = lerp(1420, 1180, k01(a, C.p5, C.p6)), passo = abs(s_(a * 6)), viu = a > M.jogou + 0.25, j = s_(a * 7);
  return <V>
    <Campo27 id="p6k5" /><Arado6 y={760} />
    <g filter="url(#t2)">
      <g transform="translate(1660 850)"><g transform="rotate(-90)"><Ps id="p6d5" a={a} k={2} x={0} y={0} s={1.2} {...DONO30} expr="olhos-fechados" /></g></g>
      <g transform="translate(1262 832)"><ChapeuPalha s={0.85} rot={-74} /></g>
      <Sementes6 a={a} x={x - 280} y={620 + 40 * j} dx={-330} chao={1010} cor="#a08cb4" r={13} />
      <Diabo26 x={x} y={1090 - 40 * passo} s={2.5} rot={-5 + 4 * j} expr="sonso" olho={[-14, 6]} maoE={[-126, -190 + 24 * j]} maoD={[82, -96]} fase={a * 5} />
      <g transform={`translate(${x + 205} ${1090 - 40 * passo - 240}) scale(1.6)`}><SacoSemente cor="#b79ad0" grao="#8a7a9c" /></g>
      <Ov id="p6o5" a={a} k={1} sentada x={330} y={1100} s={2.2} expr={viu ? "surpresa" : "reza"} vira={0.6} olho={[20, -4]} incl={viu ? -4 : 12} />
    </g>
    <Zzz a={a} x={1330} y={720} />
  </V>;
};
// ---------------------------------------------------------------- P6 — brota o joio; os empregados se assustam
const Joios: React.FC<{ a: number; k: number; pts: number[] }> = ({ a, k, pts }) => <>{pts.map((x, i) => <g key={x} transform={`translate(${x} ${1080 - (i % 2) * 40}) scale(1 ${Math.max(0.02, k)})`}><PeJoio30 a={a} f={i * 2} s={1.75} /></g>)}</>;
const c6 = (a: number) => { const k = Easing.out(Easing.back(1.6))(k01(a, C.p6, C.p6 + 0.8)); return <V>
  <Trigal30 id="p6t6" a={a} joio={k} />
  <g filter="url(#t2)">
    <Ps id="p6e6a" a={a} k={3} x={1060} y={1230} s={2.35} {...EMP1} expr={a > M.emp ? "espanto" : "calmo"} vira={-0.4} maoE={[-80, -190]} maoD={[60, -130]} objD={<Enxada6 rot={14} />} />
    <Ps id="p6e6b" a={a} k={5} x={1560} y={1250} s={2.3} {...EMP2} expr="espanto" vira={-0.6} maoE={[-60, -130]} maoD={[80, -200]} objD={<Enxada6 rot={-10} />} />
    <Ov id="p6o6" a={a} k={1} x={430} y={1170} s={2.3} expr="surpresa" vira={0.6} olho={[20, 2]} incl={6} maoE={[-56, -90]} maoD={[108, -150]} />
  </g>
  <TrigalFrente30 a={a} joio={k} y={1190} />
  <g filter="url(#t2)"><Joios a={a} k={k} pts={[730, 1320, 1840]} /></g>
</V>; };
// ---------------------------------------------------------------- P7 — "a gente arranca tudo agora!"; a ovelha já puxa um pé
const c7 = (a: number) => { const t = suave(a, M.arr - 0.1, M.arr + 0.2), g = s_(a * 11), puxa = 12 * abs(s_(a * 8)); return <V>
  <Trigal30 id="p6t7" a={a} joio={1} />
  <g filter="url(#t2)">
    <Ps id="p6e7a" a={a} k={3} x={1110} y={1250} s={2.4} {...EMP1} expr="clama" boca={boca(a, "I4c")} vira={-0.3} maoE={[-70, -140]} maoD={[92, lerp(-160, -280, t) + 8 * g]} objD={<Enxada6 rot={20 + 10 * g} />} />
    <Ps id="p6e7b" a={a} k={5} x={1610} y={1260} s={2.3} {...EMP2} expr="firme" vira={-0.6} maoE={[-92, lerp(-160, -270, t) - 8 * g]} maoD={[60, -140]} objE={<Enxada6 rot={-24 - 10 * g} />} />
  </g>
  <TrigalFrente30 a={a} joio={1} y={1190} />
  <g filter="url(#t2)">
    <g transform={`translate(720 ${1080 - puxa}) rotate(${-4 + 0.3 * puxa})`}><PeJoio30 a={0} s={1.75} /></g>
    <Ov id="p6o7" a={a} k={1} x={470} y={1170} s={2.3} expr="firme" vira={0.6} olho={[18, 2]} incl={-8 - puxa * 0.4} maoE={[86, -92 - puxa / 2.3]} maoD={[112, -120 - puxa / 2.3]} />
  </g>
  <Balao x={1340} y={175} w={720} h={170} ponta={[1200, 350]} tam={88} txt={["ARRANCA *TUDO!*"]} s={salta(a, M.arr - 0.15, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P8 — close no dono, mão aberta, calmo: NÃO.
const Palma: React.FC = () => <g stroke={L} strokeWidth={4} fill="#ecbd96" strokeLinejoin="round">{[-21, -7, 7, 21].map((x, i) => <rect key={x} x={x - 7} y={-52 + (i === 0 || i === 3 ? 7 : 0)} width={14} height={44} rx={7} />)}<path d="M-28 -16 Q-30 30 0 30 Q30 30 28 -16 Q0 -30 -28 -16 Z" /><path d="M24 2 Q46 -18 42 -28 Q32 -30 20 -10" /></g>;
const c8 = (a: number) => { const sobe = suave(a, C.p8 + 0.2, M.nao - 0.1); return <V>
  <Trigal30 id="p6t8" a={a} joio={1} /><ellipse cx={1220} cy={460} rx={600} ry={500} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p6d8" a={a} k={2} x={1240} y={1560} s={3.7} {...DONO30} expr={a > M.nao - 0.1 ? "fala" : "calmo"} boca={boca(a, "J1")} vira={-0.25} incl={-2} maoE={[-96, lerp(-130, -212, sobe)]} maoD={[66, -128]} />
    <g transform={`translate(${1240 - 100 * 3.7} ${1560 + lerp(-130, -212, sobe) * 3.7}) rotate(-8) scale(2.6)`}><Palma /></g>
    <Ov id="p6o8" a={a} k={1} x={360} y={1220} s={2.35} expr={a > M.nao ? "surpresa" : "firme"} vira={0.6} olho={[20, -12]} maoE={[-56, -90]} maoD={[80, -110]} />
  </g>
  <Placa x={430} y={420} w={540} rot={-3} linhas={[["*NÃO.*", 200]]} s={salta(a, M.nao - 0.08, 0.28)} />
</V>; };
// ---------------------------------------------------------------- P9 — corte do chão: as raízes juntas
const c9 = (a: number) => {
  const pux = suave(a, C.p9 + 0.25, M.junto - 0.35) * (1 - suave(a, M.junto + 0.05, M.junto + 0.4)), y = -46 * pux, susto = a > M.junto - 0.6 && a < M.junto + 0.2;
  const raiz = (d: string, cor: string, sw = 12) => <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={sw + 8} /><path d={d} stroke={cor} strokeWidth={sw} /></g>;
  return <V>
    <Campo27 id="p6k9" />
    <path d="M-200 660 Q960 630 2120 660 L2120 1400 L-200 1400 Z" fill="#8a5a36" stroke={L} strokeWidth={8} /><path d="M-200 700 Q960 670 2120 700" fill="none" stroke="#a8743f" strokeWidth={40} />{[[260, 800], [520, 920], [1560, 790], [1750, 950], [1390, 900], [120, 1000]].map(([x, yy]) => <ellipse key={x} cx={x} cy={yy} rx={34} ry={20} fill="#b08a5e" stroke={L} strokeWidth={4} />)}
    <ellipse cx={1020} cy={800} rx={420} ry={230} fill="#c99560" opacity={0.3} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(0 ${y})`}>
        {raiz("M880 655 Q900 740 1010 770 Q1130 800 1140 900", "#cdb8dd")}{raiz("M880 655 Q820 760 870 830 Q900 880 840 930", "#cdb8dd", 9)}{raiz("M880 665 Q1000 700 1020 850 Q1030 900 970 940", "#cdb8dd", 8)}
        {raiz("M1140 655 Q1120 740 1000 790 Q900 830 920 920", "#f6e3b2")}{raiz("M1140 655 Q1210 740 1150 820 Q1100 870 1190 930", "#f6e3b2", 9)}{raiz("M1140 665 Q1040 690 960 800 Q930 850 1060 920", "#f6e3b2", 8)}
        <g transform="translate(880 660)"><PeJoio30 a={a} s={1.8} /></g><g transform="translate(1140 660)"><PeTrigo30 a={a} f={2} s={1.8} /></g>
      </g>
      <Ov id="p6o9" a={a} k={1} x={610} y={668} s={1.65} expr={susto ? "surpresa" : a > M.junto + 0.2 ? "doce" : "firme"} vira={0.6} olho={[18, 4]} incl={-10 * pux} maoE={[110, -100 + y / 1.65]} maoD={[160, -124 + y / 1.65]} />
    </g>
  </V>;
};
// ---------------------------------------------------------------- P10 — os pés de trigo viram gente
const c10 = (a: number) => { const P: [number, number, number][] = [[660, 1210, 2.05], [1010, 1150, 1.8], [1340, 1220, 2.1], [1670, 1160, 1.8]]; return <V>
  <Trigal30 id="p6t10" a={a} />
  <ellipse cx={1150} cy={700} rx={800} ry={420} fill="#fff6c8" opacity={0.6 * suave(a, M.hoje - 0.4, M.gente)} filter="url(#bri2)" />
  <g filter="url(#t2)">
    {P.map(([x, y, s], i) => { const t0 = M.hoje - 0.7 + i * 0.3, e = salta(a, t0, 0.45, 1.3), some = k01(a, t0, t0 + 0.2); return <g key={i}>
      {some < 1 && [-50, 0, 50].map((dx) => <g key={dx} transform={`translate(${x + dx} 940) scale(${1 - some})`}><PeTrigo30 a={a} f={i + dx} s={1.7} /></g>)}
      {a >= t0 && <Ps id={`p6g${i}`} a={a} k={i + 2} x={x} y={y} s={s * Math.max(0.05, e)} {...GENTE6[i]} expr={a > M.gente ? "sorri" : "calmo"} vira={i < 2 ? 0.2 : -0.2} incl={2 * s_(a * 2 + i)} />}
    </g>; })}
    <Ov id="p6o10" a={a} k={1} x={250} y={1180} s={2.1} expr={a > M.hoje - 0.4 ? "surpresa" : "doce"} vira={0.6} olho={[20, -8]} maoE={[-60, -90]} maoD={[104, -160]} />
  </g>
  <TrigalFrente30 a={a} y={1190} />
</V>; };
// ---------------------------------------------------------------- P11 — um ainda de costas, longe
const c11 = (a: number) => { const k = k01(a, C.p11, C.p12), x = lerp(1010, 930, k), y = lerp(990, 900, k); return <V>
  <Terra29 id="p6t11" a={a} estrada />
  <ellipse cx={920} cy={700} rx={420} ry={270} fill="#fff1b8" opacity={0.75} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <g transform={`translate(${x} ${y - 8 * abs(s_(a * 6))}) scale(${lerp(1.35, 1.05, k)})`}><Costas6 a={a} /></g>
    {[60, 170, 280, 1500, 1610, 1720, 1830].map((px, i) => <g key={px} transform={`translate(${px} ${1090 + (i % 2) * 30})`}><PeTrigo30 a={a} f={i} s={1.5} /></g>)}
    <Ov id="p6o11" a={a} k={1} x={440} y={1260} s={2.7} expr="triste" vira={0.7} olho={[22, -6]} incl={6} maoE={[-52, -92]} maoD={[126, -170]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — 2 Pedro 3:9
const c12 = (a: number) => { const ent = Easing.out(Easing.back(1.1))(k01(a, C.p12, C.p12 + 0.4)), m = suave(a, M.demora - 0.5, M.demora + 0.2); return <V>
  <FundoRaios a={a} cx={1220} cy={540} /><ellipse cx={1220} cy={560} rx={880} ry={600} fill="#fff1b8" opacity={0.7} filter="url(#bri2)" />
  <g transform={`translate(1240 ${lerp(1500, 540, ent)})`}><Folha26 titulo="2 PEDRO 3:9" linhas={[{ txt: "ELE NÃO", tam: 160 }, { txt: "*DEMORA*", tam: 180, m }]} h={740} w={1000} rot={1} /></g>
  <g filter="url(#t2)"><Ov id="p6o12" a={a} k={1} x={380} y={1250} s={2.9} expr={a > M.demora ? "doce" : "feliz"} vira={0.6} olho={[20, -6]} incl={3 + 2 * s_(a * 2.4)} maoE={[-60, -90]} maoD={[120, -170]} /></g>
</V>; };
// ---------------------------------------------------------------- P13 — PACIÊNCIA: Jesus rega o brotinho e espera
const c13 = (a: number) => <V>
  <Campo27 id="p6k13" />
  <ellipse cx={1150} cy={600} rx={700} ry={460} fill="#fff1b8" opacity={0.65} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p6j13" a={a} k={2} x={1420} y={1230} s={2.65} {...JESUS2} expr="sorri" vira={-0.6} incl={-4} maoE={[-112, -150]} maoD={[66, -128]} />
    <g transform="translate(1085 832) rotate(-18)"><path d="M-70 -40 L50 -40 L40 50 L-60 50 Z M-64 -10 L-140 -66 L-124 -84 L-58 -36" fill="#7fa3c4" stroke={L} strokeWidth={6} strokeLinejoin="round" /><path d="M46 -30 Q108 -30 40 30" fill="none" stroke={L} strokeWidth={11} /></g>
    {[0, 1, 2, 3, 4].map((i) => { const u = (a * 1.6 + i / 5) % 1; return <path key={i} transform={`translate(${940 - 40 * u + (i % 2) * 14} ${760 + 200 * u * u})`} d="M0 -14 q13 18 0 28 q-13 -10 0 -28 z" fill="#9fd0e6" stroke={L} strokeWidth={3} />; })}
    <ellipse cx={900} cy={1010} rx={150} ry={34} fill="#a8703f" stroke={L} strokeWidth={5} /><g transform="translate(900 1005)"><PeTrigo30 a={a} s={0.6 + 0.25 * suave(a, C.p13, C.p14)} /></g>
    <Ov id="p6o13" a={a} k={1} sentada x={480} y={1140} s={2.4} expr="doce" vira={0.6} incl={7 + 3 * s_(a * 2.2)} />
  </g>
  <Placa x={540} y={380} w={780} rot={-2} linhas={[["*PACIÊNCIA*", 130]]} s={salta(a, M.pac - 0.1, 0.28)} />
</V>;
// ---------------------------------------------------------------- P14 — a ampulheta: a mão de Deus vira de novo, com cuidado
const c14 = (a: number) => {
  const g = suave(a, M.porque + 0.55, M.perca + 0.1), virou = g >= 1, rot = virou ? 0 : 180 * g;
  const k = virou ? 0.03 + 0.12 * k01(a, M.perca + 0.1, C.p15) : lerp(0.82, 0.97, k01(a, C.p14, M.porque + 0.55));
  const chega = suave(a, C.p14, M.porque + 0.5), solta = suave(a, M.perca + 0.15, C.p15);
  return <V>
    <Quarto6 a={a} mesa={920} janela={false} luzX={1050} />
    <g filter="url(#t2)">
      <g transform="translate(1000 630)"><Ampulheta6 a={a} k={k} rot={rot} /></g>
      <g transform={`translate(${lerp(1500, 1185, chega) + 200 * solta} ${630 + 130 * s_(Math.PI * g)}) rotate(90)`}><MaoDeus30 a={a} s={0.68} /></g>
      <Ov id="p6o14" a={a} k={1} x={430} y={1180} s={2.45} expr={g > 0.1 && !virou ? "surpresa" : virou ? "ri" : "triste"} vira={0.6} olho={[20, -6]} incl={virou ? 6 : 0} maoE={virou ? [-70, -170] : [-52, -90]} maoD={virou ? [100, -180] : [66, -110]} />
    </g>
    {virou && <Brilhos a={a} pts={[[760, 300, 34], [1250, 360, 26], [740, 820, 24]]} />}
  </V>;
};
// ---------------------------------------------------------------- P15 — "Agora pensa no nome": a mãe e o retrato
const Retrato: React.FC<{ id: string; a: number; pre: Partial<React.ComponentProps<typeof Ps>>; k?: number }> = ({ id, a, pre, k = 2 }) => <><rect x={-120} y={-150} width={240} height={300} fill="#bfdcea" /><circle cy={-20} r={104} fill="#fff1b8" /><Ps {...pre} id={id} a={a} k={k} x={0} y={345} s={1.15} expr="sorri" /></>;
const c15 = (a: number) => <V>
  <Quarto6 a={a} mesa={970} />
  <g filter="url(#t2)">
    <Ps id="p6m15" a={a} k={4} x={1170} y={1470} s={3.4} {...MAE30} expr={a > M.agora + 0.5 ? "triste" : "calmo"} vira={-0.5} incl={-4 * suave(a, C.p15, C.p16)} maoE={[-76, -182]} maoD={[60, -140]} />
    <g transform="translate(715 760) rotate(-3)"><PortaRetrato30 id="p6r15" s={1.25}><Retrato id="p6f15" a={a} pre={FILHO30} /></PortaRetrato30></g>
    <Ov id="p6o15" a={a} k={1} x={300} y={1260} s={2.25} expr="doce" vira={0.6} olho={[20, -6]} incl={6} maoD={[106, -140]} />
  </g>
</V>;
// ---------------------------------------------------------------- P16 — três retratos, um por palavra
const c16 = (a: number) => { const ts = [M.filho - 0.28, M.marido - 0.28, M.irma - 0.28], n = a >= ts[2] ? 2 : a >= ts[1] ? 1 : 0; return <V>
  <Quarto6 a={a} mesa={800} janela={false} luzX={690 + n * 480} />
  <g filter="url(#t2)">
    {ts.map((t, i) => { const e = salta(a, t, 0.34, 1.6); if (a < t) return null; return <g key={i} transform={`translate(${690 + i * 480} ${548 + 3 * s_(a * 2 + i)}) rotate(${(i - 1) * 2.5}) scale(${Math.max(0.05, e)})`}>
      <PortaRetrato30 id={`p6r16${i}`} s={1.3}>{i === 0 ? <Retrato id="p6f16" a={a} pre={FILHO30} /> : i === 1 ? <Retrato id="p6h16" a={a} k={5} pre={MARIDO6} /> : undefined}</PortaRetrato30>
    </g>; })}
    <Ov id="p6o16" a={a} k={1} x={240} y={1190} s={2.15} expr={n === 2 ? "surpresa" : "doce"} vira={0.6} olho={[20, -14]} incl={n === 2 ? 8 : 0} maoE={[-56, -90]} maoD={[104, -172 - 10 * n]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P17 — "por quem você ora, e nada muda": ela ora, a ovelha encosta a cabeça
const c17 = (a: number) => { const enc = suave(a, C.p17 + 0.1, C.p17 + 1.2), r = s_(a * 2); return <V>
  <Quarto6 a={a} mesa={1000} />
  <g filter="url(#t2)">
    <g transform="translate(410 800) rotate(-3)"><PortaRetrato30 id="p6r17" s={1.05}><Retrato id="p6f17" a={a} pre={FILHO30} /></PortaRetrato30></g>
    <Ps id="p6m17" a={a} k={4} x={1080} y={1500 + 4 * r} s={3.55} {...MAE30} expr="olhos-fechados" lagrima={suave(a, M.nada, M.nada + 0.6)} vira={-0.15} incl={-5 * enc} maoE={[-11, -196]} maoD={[11, -196]} />
    <Ov id="p6o17" a={a} k={1} x={lerp(1780, 1520, enc)} y={1330 + 4 * r} s={2.8} expr="reza" vira={-0.5} incl={-17 * enc} maoE={[-118, -130]} maoD={[50, -80]} />
  </g>
  <Brilhos a={a} pts={[[760, 260, 24], [1420, 300, 28]]} />
</V>; };
// ---------------------------------------------------------------- P18 — a varanda: sol nascendo, mais um dia, um pontinho na estrada
const c18 = (a: number) => {
  const nasce = suave(a, C.p18, C.p19), risc = 16 + suave(a, M.mais - 0.1, M.mais + 0.45), ve = a > M.voltar - 0.6, pt = k01(a, C.p18, C.p19);
  return <V>
    <CasaEstrada30 id="p6k18" a={a} />
    <ellipse cx={1430} cy={600} rx={420 + 120 * nasce} ry={190 + 80 * nasce} fill="#ffd98a" opacity={0.45 + 0.3 * nasce} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform="translate(225 640)"><Calendario30 riscados={risc} a={a} s={0.8} titulo="" /></g>
      <Ov id="p6o18" a={a} k={1} x={465} y={950} s={1.5} expr={ve ? "surpresa" : "feliz"} vira={ve ? 0.7 : -0.6} olho={ve ? [20, -4] : [-18, 0]} maoE={ve ? [-60, -90] : [-92, -188 + 10 * s_(a * 9)]} maoD={[60, -84]} />
      <Ps id="p6m18" a={a} k={4} x={735} y={945} s={1.85} {...MAE30} expr={ve ? "sorri" : "calmo"} vira={0.8} maoE={[-60, -130]} maoD={[50, -322]} />
    </g>
    <circle cx={1430} cy={580} r={46 + 10 * s_(a * 6)} fill="#fff6c8" opacity={0.85} filter="url(#bri2)" />
    <g filter="url(#t2)"><Ps id="p6f18" a={a} k={2} x={lerp(1438, 1426, pt)} y={lerp(608, 618, pt) - 3 * abs(s_(a * 8))} s={lerp(0.24, 0.3, pt)} {...FILHO30} /></g>
  </V>;
};
// ---------------------------------------------------------------- P19 — o retrato vazio vira ESPELHO: é você
const c19 = (a: number) => {
  const vid = a >= M.esse - 0.15, ap = k01(a, M.seu - 0.3, M.seu + 0.1), seu = a >= M.seu - 0.3;
  return <V>
    <Quarto6 a={a} mesa={985} janela={false} luzX={1190} />
    <ellipse cx={1190} cy={590} rx={520 + 120 * ap} ry={480 + 80 * ap} fill="#fff6c8" opacity={0.55 + 0.35 * ap} filter="url(#bri2)" />
    <g filter="url(#t2)">
      <g transform={`translate(1190 592) rotate(${1.2 * s_(a * 1.6) * (1 - ap)})`}>
        <PortaRetrato30 id="p6r19" s={2.05}>{vid ? <Espelho6 varre={k01(a, M.esse - 0.15, M.esse + 0.55)}>{seu && <g opacity={ap}><Rafa id="p6rf19" a={a} k={3} x={0} y={418} s={1.42} expr={a > M.seu + 0.4 ? "sorri" : "calmo"} vira={0} /></g>}</Espelho6> : undefined}</PortaRetrato30>
      </g>
      <Ov id="p6o19" a={a} k={1} x={560} y={1250} s={2.6} expr={seu ? "doce" : vid ? "surpresa" : "triste"} vira={seu ? 0 : 0.6} olho={seu ? [0, 0] : [20, -8]} incl={seu ? 5 : 0} maoE={[-52, -90]} maoD={[116, -176]} />
    </g>
    {seu && <Brilhos a={a} pts={[[800, 290, 34], [1590, 330, 40], [1620, 820, 28]]} />}
  </V>;
};
// ---------------------------------------------------------------- P20 — a lembrança: você voltando pela mesma estrada, a luz na porta
const c20 = (a: number) => {
  const k = Easing.out(Easing.quad)(k01(a, C.p20, INI.final)), s = lerp(0.8, 1.95, k), p = 1 + 0.06 * s_(a * 5);
  return <V>
    <CasaEstrada30 id="p6k20" a={a} />
    <ellipse cx={445} cy={560} rx={330 * p} ry={470 * p} fill="#ffe08a" opacity={0.85} filter="url(#bri2)" />
    <path d="M330 240 L560 240 L560 900 L330 900 Z" fill="#fff6c8" stroke={L} strokeWidth={6} /><ellipse cx={445} cy={560} rx={130 * p} ry={300 * p} fill="#fffdf0" filter="url(#bri2)" />
    <g filter="url(#t2)">
      <Ov id="p6o20" a={a} k={1} x={660} y={945} s={1.5} expr="ri" vira={0.5} pulo={16 * abs(s_(a * 8))} maoE={[-100, -190]} maoD={[100, -190]} />
      <Rafa id="p6rf20" a={a} k={3} x={lerp(1340, 1150, k)} y={lerp(720, 1100, k) - 10 * s * abs(s_(a * 7))} s={s} expr={a > M.voce ? "sorri" : "chora"} vira={-0.6} rot={2 * s_(a * 7)} />
    </g>
    <rect x={14} y={14} width={1892} height={1052} rx={90} fill="none" stroke="#fff3d0" strokeWidth={70} opacity={0.75} />
  </V>;
};

export const PLANOS_6: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1020, 560), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 920, 600), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 1000, 600), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 960, 580), cena: c6 },
  { de: C.p7, cam: push(1.02, 1.06), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.06, 960, 540, 1000, 640), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1060, 600), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.08, 960, 540, 940, 620), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1080, 540), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1000, 580), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 960, 620), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.03), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.07, 960, 540, 1100, 520), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.07, 960, 540, 1060, 560), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.08, 960, 540, 1140, 540), cena: c19 },
  { de: C.p20, cam: push(1.0, 1.04, 960, 540, 940, 560), cena: c20 },
];
export const APOIO_6: Ap[] = [
  { t: M.nome - 0.05, txt: "O NOME DE *ALGUÉM*", ate: C.p2 - 0.05 },
  { t: M.trigoC - 0.05, txt: "ELE PLANTOU *TRIGO*", ate: C.p4 - 0.05 }, { t: M.inim - 0.05, txt: "VEIO O *INIMIGO*", ate: C.p6 - 0.05 },
  { t: M.senao - 0.05, txt: "O TRIGO IA *JUNTO*", ate: C.p10 - 0.1 },
  { t: M.gente - 0.05, txt: "IA *GENTE* JUNTO", ate: C.p11 - 0.05 }, { t: M.gente2 - 0.05, txt: "QUEM AINDA NÃO *VOLTOU*", ate: C.p12 - 0.1 },
  { t: M.porque - 0.05, txt: "PRA *NINGUÉM* SE PERDER", ate: C.p15 - 0.1 },
  { t: M.agora - 0.05, txt: "PENSA NO *NOME*", ate: C.p16 - 0.05 }, { t: M.aquela - 0.05, txt: "POR QUEM VOCÊ *ORA*", ate: M.nada - 0.25 }, { t: M.nada - 0.05, txt: "E NADA *MUDA*", ate: C.p18 - 0.1 },
  { t: M.mais - 0.05, txt: "MAIS UM DIA PRA ELA *VOLTAR*", ate: C.p19 - 0.1 },
  { t: M.seu - 0.05, txt: "ERA O *SEU*", ate: C.p20 - 0.05 }, { t: M.ele, txt: "ELE ESPEROU *VOCÊ*", ate: INI.final - 0.05 },
];
export const SFX_6: Sfx[] = [
  { t: C.p1 + 0.05, sfx: "pagina", forca: 0.4 }, { t: C.p3, sfx: "passaros", forca: 0.3 }, { t: M.inim, sfx: "risadinha", forca: 0.35 }, { t: C.p6 + 0.1, sfx: "boing", forca: 0.35 }, { t: M.arr - 0.1, sfx: "pop", forca: 0.4 }, { t: M.nao, sfx: "tum", forca: 0.5 },
  { t: M.junto - 0.6, sfx: "boing", forca: 0.3 }, ...[0, 1, 2, 3].map((i) => ({ t: M.hoje - 0.65 + i * 0.3, sfx: "pop", forca: 0.3 })), { t: C.p12, sfx: "pagina", forca: 0.4 }, { t: M.demora - 0.4, sfx: "marca_texto", forca: 0.35 }, { t: M.pac, sfx: "ding", forca: 0.3 },
  { t: M.porque + 0.55, sfx: "luz", forca: 0.45 }, { t: M.filho - 0.25, sfx: "pop", forca: 0.35 }, { t: M.marido - 0.25, sfx: "pop", forca: 0.35 }, { t: M.irma - 0.25, sfx: "pop", forca: 0.35 }, { t: M.nada, sfx: "gota", forca: 0.3 },
  { t: M.mais - 0.05, sfx: "caneta", forca: 0.4 }, { t: M.esse - 0.15, sfx: "luz_passa", forca: 0.5 }, { t: M.seu - 0.05, sfx: "coracao", forca: 0.6 }, { t: C.p20, sfx: "coral_brilho", forca: 0.5 },
];
