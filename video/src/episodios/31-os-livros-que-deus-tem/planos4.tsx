// Ep. 31 — PARTE 4, item 2 "NINGUÉM AGRADECEU" (I2–I2f): o livro verde · Malaquias 3:16 · Mardoqueu (o rei sem sono, o desfile, Hamã puxando o cavalo) · hoje: tá anotado.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { amassa, tremor } from "../../estilo/dinamica";
import { FONTE } from "../../estilo/tintaPapel";
import { Brilhos, camEntre, Impacto, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Cozinha } from "../25-quem-ja-morreu/kit25";
import { Petalas } from "../30-por-que-deus-nao-acaba-com-o-diabo/elenco4";
import { D, INI, k01, lerp, Ov, Plano, Ps, pulso, push, salta, Sfx, suave, V, w } from "./comum";
import { Balao, Bia, Campo27, Cavalo4, FundoRaios, HAMA31, Livro31, LivroFechado31, MAE30, MaoDeus30, MARDO31, MARDO31_REI, Pena31, Placa, Ref26, REI31, RuaRoma30, Tio, TxtPag } from "./kit31";
import { Balcao4, CamaRei4, Conta4, ELA4, ELE4, Folhinha4, Grilo4, Loja4, Paes4, Palacio4, Poltrona4, POVO4, Prato4, QuartoRei4, Rolo4, SERVO4, Vassoura4 } from "./elenco4";

const L = "#3b2416", s_ = Math.sin, abs = Math.abs;
const J = { stroke: L, strokeWidth: 4.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const M = {
  livro: w("I2", "livro"), que: w("I2", "que"), ngm: w("I2", "ninguém"),
  povo: w("I2b", "povo"), nao: w("I2b", "não"), ve: w("I2b", "ninguém"), deus: w("I2b", "Deus", 2), mandou: w("I2b", "mandou"), escr: w("I2b", "escrever"), lembrar: w("I2b", "lembrar"), cont: w("I2b", "continuou"),
  ester: w("I2c", "Ester"), mardo: w("I2c", "Mardoqueu"), salvou: w("I2c", "salvou"), e: w("I2c", "E"), nem: w("I2c", "nem"), obr: w("I2c", "obrigado"),
  passou: w("I2d", "passou"), rei: w("I2d", "rei"), sono: w("I2d", "sono"), pediu: w("I2d", "pediu"), livroR: w("I2d", "livro"), la: w("I2d", "tava"), nome: w("I2d", "nome"), mq: w("I2d", "Mardoqueu"),
  desf: w("I2e", "desfilou"), roupa: w("I2e", "roupa"), cav: w("I2e", "cavalo"),
  quem: w("I2e2", "quem"), puxar: w("I2e2", "puxar"), hama: w("I2e2", "Hamã"), homem: w("I2e2", "homem"), acabar: w("I2e2", "acabar"),
  cuidou: w("I2f", "cuidou"), conta: w("I2f", "conta"), pagou: w("I2f", "pagou"), calado: w("I2f", "calado"), ngm2: w("I2f", "Ninguém"), voce: w("I2f", "você", 3), ta: w("I2f", "Tá"), anot: w("I2f", "anotado"),
};
const C = {
  p1: INI.i2, p2: D(w("I2b", "Em") - 0.1), p3: D(M.nao - 0.1), p4: D(w("I2b", "E") - 0.08), p5: D(M.lembrar - 0.08),
  p6: D(w("I2c", "Parece") - 0.08), p7: D(M.mardo - 0.06), p8: D(M.e - 0.08),
  p9: D(w("I2d", "O") - 0.08), p10: D(w("I2d", "Até") - 0.06), p11: D(M.pediu - 0.2), p12: D(M.la - 0.2),
  p13: D(w("I2e", "Naquele") - 0.08), p14: D(w("I2e", "com") - 0.06), p15: D(w("I2e2", "E") - 0.06), p16: D(M.hama - 0.08),
  p17: D(w("I2f", "Aquela") - 0.08), p18: D(w("I2f", "Aquela", 2) - 0.08), p19: D(M.ngm2 - 0.08),
};
const entra = (a: number, t: number, d = 0.4) => Easing.out(Easing.back(1.2))(k01(a, t, t + d));
/** gota de suor */
const Gota: React.FC<{ a: number; x: number; y: number; f?: number; s?: number }> = ({ a, x, y, f = 0, s = 1 }) => { const u = (a * 1.1 + f) % 1; return <path transform={`translate(${x} ${y + 90 * u}) scale(${s * (1 - 0.4 * u)})`} d="M0 -26 q20 28 0 40 q-20 -12 0 -40 z" fill="#9fd0e6" stroke={L} strokeWidth={4} />; };

// ---------------------------------------------------------------- P1 — o livro verde cai; a ovelha sopra o pó da capa
const c1 = (a: number) => {
  const sopro = k01(a, M.que - 0.05, M.ngm + 0.5), enche = suave(a, M.livro, M.que - 0.1) * (1 - suave(a, M.que - 0.05, M.que + 0.15)), sopra = a > M.que - 0.05 && a < M.ngm + 0.45, y = lerp(-500, 610, Easing.in(Easing.quad)(k01(a, C.p1, C.p1 + 0.4))), d = pulso(a, [C.p1 + 0.4], 8);
  return <V>
    <FundoRaios a={a} cx={1220} cy={540} cor="#dcebc8" cor2="#c9ddb0" /><ellipse cx={1220} cy={560} rx={700} ry={520} fill="#fff6c8" opacity={0.5 + 0.4 * sopro} filter="url(#bri2)" />
    <path d="M760 920 L1700 920 L1760 1300 L700 1300 Z" fill="#c98f5a" {...J} strokeWidth={8} /><path d="M740 970 L1720 970" stroke={L} strokeWidth={5} opacity={0.4} />
    <g filter="url(#t2)">
      <g transform={`translate(1220 ${y}) rotate(3) scale(${1.3 * (1 + 0.08 * d)} ${1.3 * (1 - 0.1 * d)})`}><LivroFechado31 qual="bem" n="2" />
        {Array.from({ length: 44 }, (_, i) => { const x = -150 + ((i * 83) % 330), yy = -230 + ((i * 131) % 460), t = k01(sopro, (x + 150) / 700, (x + 150) / 700 + 0.5); return t >= 1 ? null : <circle key={i} cx={x + 520 * t + 30 * s_(i)} cy={yy - 200 * t * s_(i * 2.1)} r={(20 + (i % 4) * 8) * (1 + t)} fill="#cbbfa6" opacity={0.9 * (1 - t)} />; })}
      </g>
      <Ov id="p4o1" a={a} k={1} x={470} y={1210} s={2.7} expr={a > M.ngm + 0.5 ? "ri" : sopra ? "firme" : "surpresa"} vira={0.7} olho={[22, -4]} incl={-10 * enche + (sopra ? 12 : 0)} boca={sopra ? 1 : 0} ss={[1 + 0.08 * enche, 1 + 0.05 * enche]} maoE={[-50, -100]} maoD={[110, -130]} />
    </g>
    {sopra && <g fill="none" stroke="#fffaf0" strokeWidth={12} strokeLinecap="round">{[-50, 0, 54].map((dy, i) => { const u = (a * 2.6 + i / 3) % 1; return <path key={i} d={`M${650 + 240 * u} ${690 + dy - 80 * u} q60 -30 120 -20`} opacity={1 - u} />; })}</g>}
    {a >= C.p1 + 0.4 && a < C.p1 + 1.1 && <Poeira a={a} de={C.p1 + 0.4} x={1220} y={940} />}
    {a > M.ngm + 0.3 && <Brilhos a={a} pts={[[940, 330, 34], [1540, 420, 30], [1500, 800, 26]]} />}
  </V>;
};
// ---------------------------------------------------------------- P2 — Malaquias: o povo de braços cruzados
const c2 = (a: number) => <V>
  <Campo27 id="p4k2" />
  <g filter="url(#t2)">
    {POVO4.map((p, i) => <Ps key={i} id={`p4v2${i}`} a={a} k={i + 2} x={lerp(1900 + i * 200, 830 + i * 390, Easing.out(Easing.quad)(k01(a, C.p2, C.p2 + 0.8 + i * 0.2)))} y={1180 + (i % 2) * 30 - 10 * abs(s_(a * 9)) * (a < C.p2 + 0.9 ? 1 : 0)} s={2.05} {...p} expr={a > M.povo ? "firme" : "calmo"} boca={a > M.povo ? 0.4 * abs(s_(a * 9 + i * 2)) : 0} vira={-0.3} incl={3 * s_(a * 3 + i)} maoE={[34, -158]} maoD={[-34, -142]} />)}
    <Ov id="p4o2" a={a} k={1} x={330} y={1190} s={2.2} expr="surpresa" vira={0.6} olho={[20, -8]} maoE={[-56, -90]} maoD={[90, -150]} />
  </g>
  <Ref26 x={1420} y={270} txt="ML 3:16" s={1.15 * salta(a, M.povo - 0.9, 0.28)} />
</V>;
// ---------------------------------------------------------------- P3 — "não adianta!" · o casal continua servindo
const c3 = (a: number) => { const v = s_(a * 6); return <V>
  <Campo27 id="p4k3" />
  <ellipse cx={1500} cy={700} rx={520} ry={420} fill="#fff6c8" opacity={0.75 * suave(a, M.ve - 0.2, M.ve + 0.4)} filter="url(#bri2)" />
  <g filter="url(#t2)">
    {POVO4.slice(0, 2).map((p, i) => <Ps key={i} id={`p4v3${i}`} a={a} k={i + 2} x={300 + i * 300} y={1130 + i * 30} s={1.75} {...p} expr={a > M.ve ? "triste" : "fala"} boca={a < M.ve ? 0.6 * abs(s_(a * 11 + i * 2)) : 0} vira={0.3} incl={-4 + 3 * s_(a * 3 + i)} maoE={[34, -158]} maoD={[-34, -142]} />)}
    <Ov id="p4o3" a={a} k={1} x={900} y={1160} s={1.85} expr={a > M.ve ? "doce" : "surpresa"} vira={a > M.ve ? 0.7 : -0.6} olho={a > M.ve ? [20, -10] : [-20, -10]} maoE={[-60, -120]} maoD={[60, -124]} objFrente={<g transform="translate(0 -124)"><Paes4 /></g>} />
    <Ps id="p4el3" a={a} k={4} x={1290} y={1200} s={2.3} {...ELE4} expr="sorri" vira={-0.15} incl={6 + 4 * v} maoE={[-70 + 20 * v, -140]} maoD={[-8 + 26 * v, -178]} objD={<g transform="rotate(14)"><Vassoura4 /></g>} />
    <Ps id="p4ea3" a={a} k={5} x={1660} y={1220} s={2.2} {...ELA4} expr="sorri" vira={-0.45} incl={-3} maoE={[-54, -150 + 8 * v]} maoD={[30, -150 + 8 * v]} frente={<g transform={`translate(-12 ${-156 + 8 * v})`}><Paes4 /></g>} />
    <g transform="translate(1140 1080)">{[0, 1, 2].map((i) => <circle key={i} cx={-30 * i + 14 * s_(a * 6 + i)} cy={-10 * i} r={16 - i * 3} fill="#e6d3ae" stroke={L} strokeWidth={3} />)}</g>
  </g>
  <Balao x={520} y={380} w={760} h={170} ponta={[470, 545]} tam={88} txt={["NÃO *ADIANTA!*"]} s={salta(a, M.nao - 0.08, 0.22)} />
</V>; };
// ---------------------------------------------------------------- P4 — Deus manda escrever: a mão vira a página e a pena escreve o nome deles
const Casal: React.FC = () => <g><circle cx={-60} cy={0} r={46} fill="#d9a574" {...J} /><path d="M-108 -6 Q-104 -62 -60 -60 Q-16 -62 -12 -6 Q-36 -36 -60 -34 Q-90 -36 -108 -6 Z" fill="#4a2f1f" {...J} /><circle cx={60} cy={0} r={46} fill="#ecbd96" {...J} /><path d="M8 36 Q0 -66 60 -62 Q120 -66 112 36 Q104 -30 60 -32 Q18 -30 8 36 Z" fill="#f6e9c8" {...J} />{[-60, 60].map((x) => <g key={x}><circle cx={x - 15} cy={2} r={5} fill={L} /><circle cx={x + 15} cy={2} r={5} fill={L} /><path d={`M${x - 14} 20 q14 12 28 0`} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" /></g>)}</g>;
const c4 = (a: number) => {
  const vira = k01(a, M.mandou - 0.15, M.mandou + 0.35), k = k01(a, M.escr, M.lembrar - 0.2), linha = k < 0.5 ? 0 : 1, lk = linha ? k * 2 - 1 : k * 2;
  const px = 1215 + lk * 320, py = linha ? 700 : 560;
  return <V>
    <FundoRaios a={a} cx={1100} cy={560} />
    <g filter="url(#t2)">
      <g transform={`translate(1070 ${lerp(1500, 640, entra(a, C.p4 - 0.06))})`}><Livro31 qual="bem" a={a} s={1.38} rot={-1} vira={vira} linhas={vira < 0.5 ? 6 : 0}
        esq={vira >= 0.5 ? <g><g transform="translate(0 -40) scale(1.35)"><Casal /></g><path d="M-170 120 q45 -9 90 0 t90 0 t90 0 M-170 180 q45 -9 90 0 t90 0" fill="none" stroke="#a48d6f" strokeWidth={6} strokeLinecap="round" /></g> : undefined}
        dir={vira >= 0.99 ? <g><clipPath id="p4n1"><rect x={-200} y={-130} width={400 * (linha ? 1 : lk)} height={140} /></clipPath><clipPath id="p4n2"><rect x={-200} y={10} width={400 * (linha ? lk : 0)} height={160} /></clipPath><g clipPath="url(#p4n1)"><text y={-36} fontFamily={FONTE.titulo} fontSize={92} fill={L} textAnchor="middle">QUEM NÃO</text></g><g clipPath="url(#p4n2)"><text y={106} fontFamily={FONTE.titulo} fontSize={92} fill="#c8392b" textAnchor="middle">DESISTIU</text></g></g> : undefined} /></g>
      {a < M.escr - 0.05
        ? <g transform={`translate(${lerp(1640, 800, suave(a, M.mandou - 0.2, M.mandou + 0.35))} ${lerp(720, 470, s_(Math.PI * vira))}) rotate(66)`}><MaoDeus30 a={a} s={0.66} semLuz /></g>
        : <g transform={`translate(${px} ${py + 7 * s_(a * 30) * (k < 1 ? 1 : 0)})`}><Pena31 s={1.25} rot={8} /><g transform="translate(150 -250) rotate(64)"><MaoDeus30 a={a} s={0.56} semLuz /></g></g>}
      <Ov id="p4o4" a={a} k={1} x={250} y={1200} s={2.15} expr={a > M.escr ? "ri" : "surpresa"} vira={0.6} olho={[22, -8]} incl={5} maoE={[-56, -96]} maoD={[104, -180]} />
    </g>
    <Brilhos a={a} pts={[[960, 260, 30], [1760, 330, 34]]} />
  </V>;
};
// ---------------------------------------------------------------- P5 — quem continuou: o casal olha pra cima, na luz
const c5 = (a: number) => <V>
  <FundoRaios a={a} cx={1150} cy={300} cor="#fdf0c4" cor2="#f8e2a0" /><rect x={-200} y={930} width={2400} height={400} fill="#c9dcae" /><path d="M-200 930 L2200 930" stroke={L} strokeWidth={5} />
  <ellipse cx={1150} cy={430} rx={640} ry={520} fill="#fffbe6" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Ps id="p4el5" a={a} k={4} x={900} y={1420} s={3.1} {...ELE4} expr="sorri" vira={0.15} incl={-3} maoE={[-60, -130]} maoD={[26, -130]} objE={<g transform="rotate(-8)"><Vassoura4 /></g>} />
    <Ps id="p4ea5" a={a} k={5} x={1450} y={1430} s={3} {...ELA4} expr="sorri" lagrima={suave(a, M.cont - 0.2, M.cont + 0.4)} vira={-0.2} incl={4} maoE={[-30, -160]} maoD={[24, -160]} />
    <Ov id="p4o5" a={a} k={1} x={310} y={1220} s={2.3} expr={a > M.cont ? "ri" : "doce"} vira={0.6} olho={[20, -16]} pulo={a > M.cont ? 20 * abs(s_((a - M.cont) * 8)) : 0} maoE={[-70, -170]} maoD={[90, -190]} />
  </g>
  <Petalas a={a} n={22} x0={500} x1={1900} />
</V>;
// ---------------------------------------------------------------- P6 — Ester: Mardoqueu no portão ouve um cochicho
const c6 = (a: number) => { const ouve = a > M.ester - 0.2; return <V>
  <Palacio4 id="p4k6" a={a} />
  <g filter="url(#t2)">
    <Ps id="p4c61" a={a} k={3} x={1530} y={1110} s={1.85} {...POVO4[0]} tunica="#6f6f8a" expr="firme" boca={0.5 * abs(s_(a * 12))} vira={0.6} incl={10} maoE={[-30, -120]} maoD={[30, -220]} />
    <Ps id="p4c62" a={a} k={6} x={1760} y={1120} s={1.85} {...POVO4[1]} expr="firme" vira={-0.7} incl={-10} maoE={[-20, -150]} maoD={[40, -120]} />
    <Ps id="p4m6" a={a} k={4} x={lerp(720, 900, suave(a, M.ester - 0.3, M.ester + 0.3))} y={1240} s={2.55} {...MARDO31} expr={ouve ? "espanto" : "calmo"} vira={0.75} incl={ouve ? 9 : 0} maoE={[-60, -140]} maoD={ouve ? [66, -296] : [60, -130]} />
    <Ov id="p4o6" a={a} k={1} x={300} y={1180} s={2.1} expr={ouve ? "medo" : "feliz"} vira={0.7} olho={[22, -6]} incl={ouve ? 10 : 0} maoE={[-56, -90]} maoD={ouve ? [74, -200] : [60, -100]} />
  </g>
  {a > M.ester - 0.5 && <g transform={`translate(${1500} 480)`} fill="none" stroke={L} strokeWidth={10} strokeLinecap="round">{[0, 1, 2].map((i) => { const u = (a * 1.3 + i / 3) % 1; return <path key={i} d={`M${-40 - 180 * u} ${-40} q-26 40 0 80`} opacity={1 - u} />; })}<text x={140} y={-20} fontFamily={FONTE.titulo} fontSize={70} fill="#fffaf0" stroke={L} strokeWidth={9} paintOrder="stroke" textAnchor="middle">psst…</text></g>}
</V>; };
// ---------------------------------------------------------------- P7 — corre e avisa o rei: "cuidado!"; rei salvo
const c7 = (a: number) => {
  const k = Easing.out(Easing.quad)(k01(a, C.p7, C.p7 + 0.55)), corre = k < 1, salvo = a > M.salvou + 0.45;
  return <V>
    <Palacio4 id="p4k7" a={a} />
    <ellipse cx={1420} cy={640} rx={440} ry={480} fill="#fff3bf" opacity={0.85 * suave(a, M.salvou + 0.3, M.salvou + 0.8)} filter="url(#bri2)" />
    <path d="M1180 940 L1680 940 L1760 1300 L1100 1300 Z" fill="#c8392b" {...J} strokeWidth={6} />
    <g filter="url(#t2)">
      <Ps id="p4r7" a={a} k={3} x={1430} y={1230} s={2.55} {...REI31} expr={salvo ? "sorri" : a > M.mardo + 0.5 ? "espanto" : "calmo"} vira={-0.55} incl={salvo ? -3 : 4} maoE={salvo ? [-40, -160] : [-90, -200]} maoD={[60, -130]} />
      <Ps id="p4m7" a={a} k={4} x={lerp(100, 800, k)} y={1250 - (corre ? 30 * abs(s_(a * 14)) : 0)} rot={corre ? 9 : 0} s={2.45} {...MARDO31} expr="clama" boca={salvo ? 0 : 0.7 * abs(s_(a * 10))} vira={0.65} maoE={corre ? [-90, -180] : [-60, -130]} maoD={[112, -206]} />
      <Ov id="p4o7" a={a} k={1} x={lerp(-160, 350, k)} y={1190} s={1.95} expr={salvo ? "ri" : "medo"} vira={0.7} olho={[20, -12]} passo={corre ? s_(a * 14) : 0} pulo={salvo ? 14 * abs(s_(a * 8)) : 0} maoE={[-70, -160]} maoD={[80, -170]} />
    </g>
    {corre && <Poeira a={a} de={C.p7 + 0.1} x={500} y={1100} />}
    <Balao x={640} y={360} w={640} h={180} ponta={[800, 520]} tam={100} txt={["*CUIDADO!*"]} s={salta(a, M.mardo + 0.25, 0.22) * (1 - k01(a, C.p8 - 0.15, C.p8))} />
    {salvo && <Brilhos a={a} pts={[[1180, 420, 34], [1700, 480, 38], [1680, 820, 28]]} />}
  </V>;
};
// ---------------------------------------------------------------- P8 — todo mundo vai embora; a mão estendida… cri, cri
const c8 = (a: number) => { const sai = k01(a, C.p8, C.p8 + 1.1), gx = lerp(1270, 1640, k01(a, C.p8, C.p9)), pula = abs(s_(a * 7)), triste = a > M.nem - 0.1; return <V>
  <Palacio4 id="p4k8" a={a} />
  <g filter="url(#t2)">
    <Ps id="p4r8" a={a} k={3} x={lerp(1360, 2250, sai)} y={1080 - 14 * abs(s_(a * 9))} s={1.9} {...REI31} expr="sorri" vira={0.8} />
    <Ps id="p4s8" a={a} k={6} x={lerp(1640, 2420, sai)} y={1080 - 14 * abs(s_(a * 9 + 1))} s={1.8} {...SERVO4} expr="sorri" vira={0.8} />
    <Ps id="p4m8" a={a} k={4} x={820} y={1300} s={2.95} {...MARDO31} expr={triste ? "triste" : "sorri"} vira={0.35} incl={triste ? 4 : 0} maoE={[-52, -110]} maoD={[116, -176]} />
    <g transform={`translate(${gx} ${1010 - 60 * pula}) scale(1.6)`}><Grilo4 a={a} /></g>
    <Ov id="p4o8" a={a} k={1} x={300} y={1240} s={2.3} expr={triste ? "firme" : "surpresa"} vira={triste ? 0.25 : 0.7} olho={triste ? [8, 0] : [22, -4]} incl={triste ? -6 : 0} ss={amassa(a, [M.obr], 0.1, 0.3)} maoE={triste ? [-108, -170] : [-56, -90]} maoD={triste ? [108, -170] : [60, -90]} />
  </g>
  {[0, 1].map((i) => { const t = M.nem + i * 0.5; return a > t && a < t + 0.6 ? <text key={i} x={gx - 40 + i * 110} y={880 - 80 * (a - t) - i * 30} fontFamily={FONTE.titulo} fontSize={70} fill="#fffaf0" stroke={L} strokeWidth={9} paintOrder="stroke" textAnchor="middle">cri</text> : null; })}
</V>; };
// ---------------------------------------------------------------- P9 — o tempo passou: as folhinhas voam
const c9 = (a: number) => <V>
  <Palacio4 id="p4k9" a={a} />
  <g filter="url(#t2)">
    <Ps id="p4m9" a={a} k={4} x={1200} y={1260} s={2.5} {...MARDO31} expr="calmo" vira={-0.3} incl={2 * s_(a * 3)} maoE={[-60, -130]} maoD={[60, -130]} />
    <Ov id="p4o9" a={a} k={1} sentada x={520} y={1150} s={2.3} expr="surpresa" vira={0.3} olho={[16 * s_(a * 6), -16]} />
    {Array.from({ length: 14 }, (_, i) => { const u = k01(a, C.p9 - 0.25 + i * 0.085, C.p9 + 0.75 + i * 0.085); return u <= 0 || u >= 1 ? null : <g key={i} transform={`translate(${lerp(2100, -200, u)} ${170 + ((i * 197) % 330) + 40 * s_(u * 9 + i)}) rotate(${u * 420 + i * 40}) scale(${1 + (i % 3) * 0.25})`}><Folhinha4 n={1 + ((i * 7) % 28)} /></g>; })}
  </g>
</V>;
// ---------------------------------------------------------------- P10 — o rei sem sono, o dia já clareando
const c10 = (a: number) => <V>
  <QuartoRei4 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1250 1100) scale(1.2)"><CamaRei4 parte="tras" /></g>
    <Ps id="p4r10" a={a} k={3} x={1250} y={1490} s={3} {...REI31} cabeca="nenhum" manto={undefined} tunica="#fbf2de" expr="espanto" olho={[18 * s_(a * 2.6), 0]} vira={0.5 * s_(a * 2.6)} incl={5 * s_(a * 1.8)} maoE={[-46, -130]} maoD={[46, -130]} />
    <g transform="translate(1250 1140) scale(1.2)"><CamaRei4 parte="frente" /></g>
    <Ov id="p4o10" a={a} k={1} sentada x={430} y={1160} s={2.3} expr="triste" vira={0.6} olho={[20, -6]} boca={suave(a, M.sono - 0.3, M.sono) * (1 - suave(a, M.sono + 0.3, M.sono + 0.6))} incl={8 + 3 * s_(a * 2)} maoE={[-52, -90]} maoD={[40, -170]} />
  </g>
</V>;
// ---------------------------------------------------------------- P11 — o servo lê o rolo comprido
const c11 = (a: number) => { const h = lerp(90, 230, suave(a, C.p11, M.livroR + 0.5)), rola = lerp(0, 560, suave(a, M.pediu, M.livroR + 0.6)); return <V>
  <QuartoRei4 a={a} />
  <g filter="url(#t2)">
    <g transform="translate(1500 1100)"><CamaRei4 parte="tras" /></g>
    <Ps id="p4r11" a={a} k={3} x={1500} y={1340} s={2.5} {...REI31} cabeca="nenhum" manto={undefined} tunica="#fbf2de" expr="espanto" vira={-0.6} incl={-3 + 2 * s_(a * 1.8)} maoE={[-46, -130]} maoD={[46, -130]} />
    <g transform="translate(1500 1130)"><CamaRei4 parte="frente" /></g>
    <Ps id="p4s11" a={a} k={6} x={760} y={1220} s={2.5} {...SERVO4} expr="fala" boca={0.65 * abs(s_(a * 9))} vira={0.45} incl={4} maoE={[-52, -168]} maoD={[66, -168]} />
    <g transform={`translate(778 ${1220 - 172 * 2.5})`}><Rolo4 h={h * 2} w={250} /></g>
    {rola > 0 && <g><path d={`M890 1040 L${890 + rola} 1060`} stroke={L} strokeWidth={84} /><path d={`M890 1040 L${890 + rola} 1060`} stroke="#fbf1d6" strokeWidth={74} /><circle cx={890 + rola} cy={1060} r={52} fill="#c98f5a" {...J} strokeWidth={6} /></g>}
    <Ov id="p4o11" a={a} k={1} x={290} y={1190} s={2} expr={a > M.livroR ? "surpresa" : "doce"} vira={0.6} olho={[20, -10]} maoE={[-56, -90]} maoD={[90, -130]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P12 — o dedo desce… e para no nome
const LINHAS = [0, 1, 2, 4, 5];
const Dedo: React.FC = () => <g {...J} fill="#d9a574"><path d="M0 -10 Q6 -24 24 -20 L120 -16 Q130 -64 186 -56 Q250 -48 236 24 Q224 84 160 74 Q116 68 112 24 L20 18 Q-4 16 0 -10 Z" /><path d="M128 -4 q34 -12 62 6 M124 24 q34 -8 58 10" fill="none" /><path d="M214 -56 L330 -40 L324 80 L206 70 Z" fill="#4f9a94" /></g>;
const c12 = (a: number) => {
  const desce = suave(a, C.p12, M.nome - 0.1), y = lerp(230, 620, desce), acende = suave(a, M.mq - 0.15, M.mq + 0.1), e = 1 + 0.14 * pulso(a, [M.mq], 4);
  return <V>
    <QuartoRei4 a={a} /><rect x={-200} y={-200} width={2400} height={1500} fill="#f8e6bc" opacity={0.6} />
    <g filter="url(#t2)">
      <path d="M660 130 L1700 120 L1720 1000 L640 1012 Z" fill="#fbf1d6" {...J} strokeWidth={8} />{[[120, 620], [1008, 600]].map(([yy]) => <path key={yy} d={`M610 ${yy - 30} L1750 ${yy - 40} L1750 ${yy + 30} L610 ${yy + 40} Z`} fill="#c98f5a" {...J} strokeWidth={7} />)}
      {LINHAS.map((i) => <path key={i} d={`M760 ${230 + i * 130} q50 -14 100 0 t100 0 t100 0 t100 0 ${i % 2 ? "t100 0 t100 0" : "t100 0 t100 0 t60 0"}`} fill="none" stroke="#a48d6f" strokeWidth={14} strokeLinecap="round" />)}
    </g>
    <ellipse cx={1180} cy={620} rx={600 * acende} ry={170 * acende} fill="#ffe36e" opacity={0.9 * acende} filter="url(#bri2)" />
    <g transform={`translate(1150 620) scale(${e})`}><text y={48} fontFamily={FONTE.titulo} fontSize={150} fill={acende > 0.5 ? "#c8392b" : "#8d7a63"} textAnchor="middle">MARDOQUEU</text></g>
    <g filter="url(#t2)">
      <g transform={`translate(1575 ${y + 12})`}><Dedo /></g>
      <Ov id="p4o12" a={a} k={1} x={320} y={1210} s={2.4} expr={acende > 0.3 ? "ri" : "surpresa"} vira={0.6} olho={[22, -12 + 14 * desce]} pulo={a > M.mq ? 22 * abs(s_((a - M.mq) * 9)) * Math.exp(-2 * (a - M.mq)) : 0} maoE={acende > 0.3 ? [-90, -180] : [-56, -90]} maoD={[108, -186]} />
    </g>
    {a > M.mq && <Impacto a={a} de={M.mq} x={1150} y={620} r={600} n={16} />}
    {a > M.mq && <Brilhos a={a} pts={[[700, 480, 36], [1660, 420, 40], [1600, 830, 28]]} />}
  </V>;
};
// ---------------------------------------------------------------- DESFILE — peças
const Faixas: React.FC<{ a: number }> = ({ a }) => <g>{[140, 620, 1100, 1580].map((x, i) => <g key={x}><path d={`M${x - 50} 300 L${x + 50} 300 L${x + 50 + 6 * s_(a * 3 + i)} 520 L${x} 480 L${x - 50 + 6 * s_(a * 3 + i)} 520 Z`} fill={i % 2 ? "#8b4f9f" : "#4f7fae"} {...J} /><circle cx={x} cy={380} r={24} fill="#f2c94c" {...J} /></g>)}</g>;
const Montado: React.FC<{ a: number; x: number; y: number; s: number; anda?: boolean }> = ({ a, x, y, s, anda = true }) => { const p = anda ? a * 8 : 0, b = -6 * abs(s_(p)); return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <g transform={`translate(0 ${b})`}><Ps id="p4mr" a={a} k={4} x={-18} y={-168} s={0.9} {...MARDO31_REI} cabeca="coroa" expr="sorri" vira={0.3} incl={2 * s_(a * 3)} maoE={[-84, -250 + 16 * s_(a * 8)]} maoD={[72, -140]} /></g>
  <Cavalo4 a={a} passo={p} />
  <g transform={`translate(0 ${b})`}><path d="M-52 -268 Q-6 -276 12 -252 L26 -150 L-8 -140 L-22 -222 L-52 -240 Z" fill="#4f6fb0" {...J} /><path d="M-10 -146 L28 -156 L44 -128 L-6 -124 Z" fill="#8a5631" {...J} /></g>
</g>; };
const Plateia: React.FC<{ a: number; xs: number[]; y: number; s: number; id: string }> = ({ a, xs, y, s, id }) => <g>{xs.map((x, i) => { const bate = abs(s_(a * 9 + i)); return <Ps key={x} id={`${id}${i}`} a={a} k={i + 2} x={x} y={y - 26 * abs(s_(a * 6 + i * 1.7))} s={s} {...[...POVO4, ELE4, ELA4][i % 5]} expr="sorri" vira={x < 960 ? 0.4 : -0.4} maoE={[-14 - 30 * bate, -200]} maoD={[14 + 30 * bate, -200]} />; })}</g>;
const Rua: React.FC<{ a: number; id: string }> = ({ a, id }) => <g><RuaRoma30 id={id} a={a} /><g filter="url(#t2)"><Faixas a={a} /></g></g>;
// ---------------------------------------------------------------- P13 — desfila na rua
const c13 = (a: number) => { const x = lerp(620, 1060, k01(a, C.p13, C.p14)); return <V>
  <Rua a={a} id="p4k13" />
  <g filter="url(#t2)">
    <Plateia a={a} id="p4p13" xs={[140, 420, 1540, 1810]} y={950} s={1.25} />
    <Montado a={a} x={x} y={1080} s={1.7} />
    <Ov id="p4o13" a={a} k={1} x={lerp(1420, 1620, k01(a, C.p13, C.p14))} y={1170 - 24 * abs(s_(a * 8))} s={1.9} expr="ri" vira={-0.6} olho={[-20, -14]} passo={s_(a * 8)} maoE={[-96, -186 + 12 * s_(a * 9)]} maoD={[70, -180 - 12 * s_(a * 9)]} />
  </g>
  <Petalas a={a} />
</V>; };
// ---------------------------------------------------------------- P14 — close: a roupa do rei, no cavalo do rei
const c14 = (a: number) => <V>
  <Rua a={a} id="p4k14" />
  <ellipse cx={1040} cy={430} rx={520 + 260 * pulso(a, [M.cav], 3)} ry={430} fill="#fff3bf" opacity={0.9} filter="url(#bri2)" />
  <g filter="url(#t2)">
    <Plateia a={a} id="p4p14" xs={[180, 1780]} y={1090} s={1.7} />
    <Montado a={a} x={920} y={1330} s={2.45} />
    <Ov id="p4o14" a={a} k={1} x={390} y={1260} s={2} expr="ri" vira={0.7} olho={[22, -14]} pulo={20 * abs(s_(a * 8))} maoE={[-88, -188]} maoD={[92, -200]} />
  </g>
  <Petalas a={a} />
  {a > M.cav && <Impacto a={a} de={M.cav} x={1000} y={330} r={480} n={14} />}
  <Brilhos a={a} pts={[[640, 330, 36], [1460, 260, 40], [1620, 640, 28]]} />
</V>;
// ---------------------------------------------------------------- P15 — quem puxa? a câmera desce pela rédea
const Redea: React.FC<{ de: [number, number]; ate: [number, number] }> = ({ de, ate }) => { const d = `M${de[0]} ${de[1]} Q${(de[0] + ate[0]) / 2} ${Math.max(de[1], ate[1]) + 110} ${ate[0]} ${ate[1]}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={L} strokeWidth={24} /><path d={d} stroke="#c8392b" strokeWidth={13} /></g>; };
const c15 = (a: number) => <V>
  <Rua a={a} id="p4k15" />
  <g filter="url(#t2)">
    <Montado a={a} x={620} y={1080} s={1.7} />
    <Ps id="p4h15" a={a} k={3} x={1720} y={1180 - 8 * abs(s_(a * 8))} s={2.3} {...HAMA31} pele="#e8957a" expr="triste" vira={0.2} incl={8} maoE={[-96, -176]} maoD={[50, -130]} />
    <Redea de={[1088, 560]} ate={[1720 - 96 * 2.3, 1180 - 176 * 2.3]} />
    <circle cx={1720 - 96 * 2.3} cy={1180 - 176 * 2.3} r={26} fill="#e8957a" {...J} />
    <Ov id="p4o15" a={a} k={1} x={1040} y={1190} s={1.7} expr="surpresa" vira={0.7} olho={[22, -8]} maoE={[-56, -90]} maoD={[108, -176]} />
  </g>
  <Petalas a={a} />
</V>;
const cam15 = (a: number) => camEntre(a, M.quem - 0.2, C.p16 - 0.1, [1.3, 760, 480], [1.4, 1400, 700]);
// ---------------------------------------------------------------- P16 — Hamã, vermelho de vergonha; a ovelha ri
const c16 = (a: number) => {
  const joga = k01(a, M.homem - 0.05, M.homem + 0.4), treme = 3 * s_(a * 34), hx = 1130, hy = 1420, hs = 3.1, mx = hx - 96 * hs, my = hy - 160 * hs;
  return <V>
    <Rua a={a} id="p4k16" />
    <g filter="url(#t2)">
      <Montado a={a} x={-60} y={1060} s={1.65} />
      <Ps id="p4h16" a={a} k={3} x={hx + treme} y={hy - 10 * abs(s_(a * 7))} s={hs} {...HAMA31} pele="#e8826a" expr={a > M.acabar ? "triste" : "firme"} vira={0.15} incl={6 + 2 * s_(a * 4)} maoE={[-96, -160]} maoD={[56, -140]} />
      <Redea de={[395, 558]} ate={[mx, my]} />
      <circle cx={mx} cy={my} r={34} fill="#e8826a" {...J} />
      <Gota a={a} x={hx - 160} y={470} /><Gota a={a} x={hx + 160} y={430} f={0.4} /><Gota a={a} x={hx + 190} y={600} f={0.7} s={0.8} />
      <Ov id="p4o16" a={a} k={1} x={1640} y={1200} s={2.35} expr="ri" vira={-0.6} olho={[-20, -10]} incl={-6 + 4 * s_(a * 10)} pulo={8 * abs(s_(a * 10))} maoE={a > M.homem - 0.1 && a < M.homem + 0.5 ? [lerp(-30, -120, joga), lerp(-210, -170, joga)] : [-18, -148]} maoD={[60, -90]} />
      {joga > 0 && <g transform={`translate(${lerp(1420, hx + 40, joga)} ${lerp(780, 250, joga) - 190 * s_(Math.PI * joga) * (1 - joga * 0.5)}) rotate(${joga * 560}) scale(2.4)`}><path d="M0 -16 C14 -8 14 10 0 16 C-14 10 -14 -8 0 -16 Z" fill="#e8707c" stroke={L} strokeWidth={2.4} /></g>}
    </g>
    <Petalas a={a} n={28} />
    <Placa x={1560} y={250} w={560} rot={3} linhas={[["*HAMÃ*", 170]]} s={salta(a, M.hama, 0.24)} />
  </V>;
};
// ---------------------------------------------------------------- P17 — hoje: Bia ajeita o cobertor de uma senhora
const Sala: React.FC = () => <g><rect x={-200} y={-200} width={2400} height={1500} fill="#f8e2b8" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${-150 + i * 135} -200 L${-150 + i * 135} 880`} stroke="#f2d49e" strokeWidth={30} />)}<g filter="url(#t2)"><path d="M1420 180 L1760 180 L1760 560 L1420 560 Z" fill="#bfe2f0" {...J} strokeWidth={14} /><circle cx={1680} cy={270} r={46} fill="#ffd45e" {...J} /><path d="M1426 480 Q1560 410 1754 490 L1754 554 L1426 554 Z" fill="#a3be72" {...J} /><path d="M1590 186 L1590 556" stroke={L} strokeWidth={9} /><path d="M330 880 L330 500" stroke={L} strokeWidth={14} /><path d="M250 520 L290 400 L370 400 L410 520 Z" fill="#f2c94c" {...J} /></g><rect x={-200} y={880} width={2400} height={400} fill="#c99560" /><path d="M-200 880 L2200 880" stroke={L} strokeWidth={5} /><ellipse cx={1100} cy={1060} rx={620} ry={110} fill="#e2705a" opacity={0.6} /></g>;
const c17 = (a: number) => { const k = suave(a, C.p17 + 0.25, M.cuidou), dormiu = a > M.cuidou - 0.2; return <V>
  <Sala />
  <g filter="url(#t2)">
    <g transform="translate(1300 1150) scale(1.55)"><Poltrona4 parte="tras" /></g>
    <Ps id="p4v17" a={a} k={5} x={1300} y={1150} s={2.45} {...MAE30} expr={dormiu ? "sorri" : "calmo"} vira={-0.45} incl={-5} maoE={[-30, -150]} maoD={[30, -150]} />
    <g transform="translate(1300 1150) scale(1.55)"><Poltrona4 parte="frente" sobe={k} /></g>
    <Bia id="p4b17" a={a} k={3} x={820} y={1250} s={2.45} expr="sorri" vira={0.7} incl={8 + 3 * k} maoE={[-30, -110]} maoD={[112, -150 - 40 * k]} />
    <Ov id="p4o17" a={a} k={1} x={300} y={1180} s={2} expr="doce" vira={0.6} olho={[22, -4]} incl={6 + 2 * s_(a * 2.4)} maoE={[-52, -100]} maoD={[52, -100]} />
  </g>
  {dormiu && <g transform="translate(1520 500)">{[0, 1].map((i) => { const u = (a * 0.8 + i / 2) % 1; return <path key={i} transform={`translate(${60 * u} ${-130 * u}) scale(${1 + u})`} d="M0 14 C-22 0 -18 -18 -8 -18 C-3 -18 0 -13 0 -10 C0 -13 3 -18 8 -18 C18 -18 22 0 0 14 Z" fill="#e2453a" stroke={L} strokeWidth={2.4} opacity={1 - u} />; })}</g>}
</V>; };
// ---------------------------------------------------------------- P18 — Tio paga a conta escondido
const c18 = (a: number) => { const da = suave(a, M.conta, M.pagou), sh = a > M.pagou + 0.1; return <V>
  <Loja4 />
  <g filter="url(#t2)">
    <Ps id="p4cx" a={a} k={6} x={1380} y={1120} s={2.25} {...ELA4} cabeca="nenhum" tunica="#b98bb0" expr={a > M.pagou ? "sorri" : "calmo"} vira={-0.6} maoE={[-92, -140]} maoD={[40, -130]} />
    <g transform="translate(1340 1110)"><Balcao4 /></g>
    <Tio id="p4t18" a={a} k={3} x={720} y={1250} s={2.55} expr={sh ? "sorri" : "calmo"} vira={sh ? -0.5 : 0.6} incl={sh ? -3 : 5} maoE={sh ? [-8, -242] : [-60, -130]} maoD={[118, -170]} />
    <g transform={`translate(${lerp(1040, 1090, da)} ${1250 - 172 * 2.55 - 20})`}><Conta4 s={1.25} pago={salta(a, M.pagou, 0.25)} /></g>
    <Ov id="p4o18" a={a} k={1} x={260} y={1200} s={1.95} expr={sh ? "doce" : "surpresa"} vira={0.7} olho={[22, -10]} maoE={[-56, -90]} maoD={sh ? [14, -150] : [60, -90]} />
  </g>
</V>; };
// ---------------------------------------------------------------- P19 — sozinha na cozinha… o livro verde se abre: tá anotado
const Ic1: React.FC = () => <g transform="scale(1.1)"><path d="M-70 60 L-70 -50 Q-70 -80 -30 -80 L30 -80 Q70 -80 70 -50 L70 60 Z" fill="#c97a5a" {...J} /><circle cy={-30} r={34} fill="#d9a574" {...J} /><path d="M-36 -34 Q-34 -76 0 -72 Q34 -76 36 -34 Q0 -60 -36 -34 Z" fill="#d8d2c8" {...J} /><path d="M-18 -30 q7 6 14 0 M6 -30 q7 6 14 0 M-10 -12 q10 8 20 0" fill="none" stroke={L} strokeWidth={4} /><path d="M-78 8 Q0 -16 78 8 L82 70 L-82 70 Z" fill="#8fb8d8" {...J} /></g>;
const c19 = (a: number) => {
  const abre = entra(a, M.voce - 0.3, 0.5), L1 = suave(a, M.voce + 0.1, M.voce + 0.35), L2 = suave(a, M.voce + 0.4, M.voce + 0.65), car = salta(a, M.ta + 0.05, 0.22), feliz = a > M.voce;
  return <V>
    <Cozinha a={a} retrato={false} />
    <ellipse cx={1240} cy={620} rx={720} ry={500} fill="#fff3bf" opacity={0.85 * k01(a, M.voce - 0.3, M.voce + 0.3)} filter="url(#bri2)" />
    <g filter="url(#t2)">
      {a >= M.voce - 0.3 && <g transform="translate(1250 610)"><Livro31 qual="bem" a={a} s={1.12 * Math.max(0.05, abre)} luz={0}
        esq={<g><g transform={`translate(0 -50) scale(${1.45 * L1})`}><Ic1 /></g><path d="M-170 130 L170 130" stroke={L} strokeWidth={8} strokeLinecap="round" /></g>}
        dir={<g><g transform="translate(0 -50)"><Conta4 s={1.45 * L2} pago={L2} /></g><path d="M-170 130 L170 130" stroke={L} strokeWidth={8} strokeLinecap="round" /></g>} /></g>}
      <Bia id="p4b19" a={a} k={3} x={480} y={1270} s={2.6} expr={feliz ? "sorri" : "triste"} vira={feliz ? 0.7 : 0} incl={feliz ? -3 : 6} maoE={[-40, -150]} maoD={[48, -150]} frente={<g transform="translate(6 -148)"><Prato4 /></g>} />
      <Ov id="p4o19" a={a} k={1} x={880} y={1140} s={1.85} expr={a > M.ta ? "ri" : feliz ? "surpresa" : "triste"} vira={feliz ? 0.5 : -0.6} olho={feliz ? [18, -14] : [-20, -10]} ss={amassa(a, [M.ta + 0.1], 0.12, 0.3)} maoE={[-56, -90]} maoD={a > M.ta ? [90, -190] : [56, -90]} />
    </g>
    <Placa x={1360} y={200} w={880} rot={-3} linhas={[["TÁ *ANOTADO*", 130]]} s={a < M.ta ? 0 : lerp(1.8, 1, k01(a, M.ta, M.ta + 0.16))} />
    {car > 0 && <g transform={`translate(1700 800) rotate(-12) scale(${car})`}><circle r={96} fill="#fffaf0" opacity={0.95} /><circle r={96} fill="none" stroke="#c8392b" strokeWidth={14} /><path d="M-46 4 L-12 40 L52 -34" fill="none" stroke="#c8392b" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g>}
  </V>;
};
void Campo27;

export const PLANOS_4: Plano[] = [
  { de: C.p1, virada: true, cam: push(1.0, 1.05, 960, 540, 1040, 580), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 1040, 600), cena: c2 },
  { de: C.p3, cam: push(1.0, 1.05, 960, 540, 1020, 580), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 1100, 500), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 1000, 600), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1040, 560), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.06, 960, 540, 940, 600), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.05), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 1140, 560), cena: c10 },
  { de: C.p11, cam: push(1.0, 1.05, 960, 540, 940, 620), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 1100, 580), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1000, 460), tremor: (a) => tremor(a, [M.cav], 10, 0.3), cena: c14 },
  { de: C.p15, cam: cam15, cena: c15 },
  { de: C.p16, cam: push(1.0, 1.05, 960, 540, 1080, 520), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.05, 960, 540, 1100, 620), cena: c17 },
  { de: C.p18, cam: push(1.0, 1.05, 960, 540, 940, 580), cena: c18 },
  { de: C.p19, cam: push(1.0, 1.05, 960, 540, 1040, 540), cena: c19 },
];
export const APOIO_4: Ap[] = [
  { t: M.livro - 0.05, txt: "O LIVRO *VERDE*", ate: C.p2 - 0.05 },
  { t: M.povo - 0.05, txt: "O POVO *RECLAMAVA*", ate: C.p3 - 0.05 }, { t: M.ve - 0.05, txt: "NINGUÉM *VÊ?*", ate: C.p4 - 0.05 },
  { t: M.mandou - 0.05, txt: "DEUS MANDOU *ESCREVER*", ate: C.p5 - 0.05 }, { t: M.lembrar - 0.05, txt: "QUEM *CONTINUOU*", ate: C.p6 - 0.05 },
  { t: M.ester - 0.6, txt: "NO LIVRO DE *ESTER*", ate: C.p7 - 0.05 }, { t: M.salvou - 0.05, txt: "SALVOU O *REI*", ate: C.p8 - 0.05 }, { t: M.nem - 0.05, txt: "NEM UM *OBRIGADO*", ate: C.p9 - 0.05 },
  { t: M.passou - 0.3, txt: "O TEMPO *PASSOU*", ate: C.p10 - 0.05 }, { t: M.rei - 0.05, txt: "O REI PERDEU O *SONO*", ate: C.p11 - 0.05 }, { t: M.livroR - 0.05, txt: "O LIVRO DO *REINO*", ate: C.p12 - 0.05 }, { t: M.la - 0.05, txt: "E TAVA *LÁ*", ate: C.p13 - 0.05 },
  { t: M.desf - 0.3, txt: "NO *MESMO DIA*", ate: C.p14 - 0.05 }, { t: M.roupa - 0.05, txt: "COM A ROUPA DO *REI*", ate: C.p15 - 0.05 },
  { t: M.quem - 0.05, txt: "QUEM PUXOU O *CAVALO?*", ate: C.p16 - 0.05 }, { t: M.homem - 0.05, txt: "QUEM QUERIA *ACABAR* COM ELE", ate: C.p17 - 0.05 },
  { t: M.cuidou - 0.6, txt: "QUEM VOCÊ *CUIDOU*", ate: C.p18 - 0.05 }, { t: M.pagou - 0.05, txt: "A CONTA QUE *PAGOU*", ate: C.p19 - 0.05 }, { t: M.ngm2 - 0.05, txt: "NINGUÉM *AGRADECEU?*", ate: M.ta - 0.1 },
];
export const SFX_4: Sfx[] = [
  { t: C.p1 + 0.4, sfx: "baque", forca: 0.4 }, { t: M.que - 0.05, sfx: "vento_seco", forca: 0.4 }, { t: M.ngm + 0.3, sfx: "luz", forca: 0.35 },
  { t: C.p2 + 0.1, sfx: "multidao", forca: 0.3 }, { t: M.nao - 0.05, sfx: "pop", forca: 0.4 }, { t: M.mandou - 0.1, sfx: "pagina", forca: 0.45 }, { t: M.escr, sfx: "caneta", forca: 0.5 }, { t: C.p5, sfx: "coral_brilho", forca: 0.3 },
  { t: M.mardo + 0.25, sfx: "pop", forca: 0.4 }, { t: C.p7, sfx: "whoosh", forca: 0.4 }, { t: M.salvou + 0.45, sfx: "ding", forca: 0.4 }, { t: M.nem, sfx: "vento_seco", forca: 0.35 },
  { t: C.p9, sfx: "papel_arranca", forca: 0.4 }, { t: C.p10 + 0.1, sfx: "passaros", forca: 0.3 }, { t: C.p11, sfx: "pagina", forca: 0.4 }, { t: M.mq - 0.05, sfx: "impacto_luz", forca: 0.5 },
  { t: C.p13, sfx: "multidao", forca: 0.4 }, { t: M.cav, sfx: "sinos_alegria", forca: 0.45 }, { t: M.hama, sfx: "tum", forca: 0.5 }, { t: M.hama + 0.3, sfx: "risadinha", forca: 0.4 }, { t: M.homem, sfx: "whoosh", forca: 0.3 },
  { t: M.cuidou - 0.1, sfx: "pano", forca: 0.4 }, { t: M.pagou, sfx: "tilintar", forca: 0.4 }, { t: M.voce - 0.3, sfx: "livro_abre", forca: 0.45 }, { t: M.ta, sfx: "carimbo", forca: 0.55 },
];
