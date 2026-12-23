// Ep. 37 — PARTE 2: "Onde você tá?" (Adão). Deus é SÓ LUZ; a ovelhinha em todo plano.
import React from "react";
import type { Ap } from "../../estilo/apoio";
import { tremor } from "../../estilo/dinamica";
import { Brilhos } from "../04-como-vai-ser-o-ceu/kit";
import { D, INI, k01, lerp, Ov, Plano, Ps, push, salta, Sfx, suave, V, w } from "./comum";
import { ADAO37, ADAOROUPA37, Balao, Folhas37, Fruto37, FundoRaios, Interroga37, JESUS2, Jardim37, Lupa26, Placa, Rafa, Sala33, Sofa29, Tronco37 } from "./kit37";
import { ArvoreFina2, Chamado2, Coracao2, Fita2, Fone2, Luz2, Mapa2, Poeira2, Roupa2 } from "./elenco2";

const s_ = Math.sin, abs = Math.abs;
const M = {
  onde: w("I1", "onde"), ta: w("I1", "tá?"),
  adao: w("I1b", "Adão"), fruto: w("I1b", "fruto"), npodia: w("I1b", "não"), e: w("I1b", "E,"), deus: w("I1b", "Deus"), ele: w("I1b", "ele"), meio: w("I1b", "meio"),
  pensa: w("I1c", "Pensa"), se: w("I1c", "Se"), atras: w("I1c", "atrás"), arv: w("I1c", "árvore."),
  sabia: w("I1d", "E"), qual: w("I1d", "qual"), mesmo: w("I1d", "Mesmo"), chamou: w("I1d", "chamou:"), onde2: w("I1d", "onde"),
  nera: w("I1e", "Não"), achar: w("I1e", "achar"), era: w("I1e", "Era", 2), sair: w("I1e", "sair"),
  teve: w("I1f", "Teve"), teve2: w("I1f", "Teve.", 2), mas: w("I1f", "Mas"), roupa: w("I1f", "roupa"), vestir: w("I1f", "vestir?"), deusR: w("I1f", "Deus."),
  entao: w("I1f", "Então,"), escond: w("I1f", "escondendo,"), pode: w("I1f", "pode"), sabe: w("I1f", "sabe."), eveio: w("I1f", "E"), proc: w("I1f", "procurar."),
};
const corta = (t: number) => D(t - 0.08);
const C = { p2: corta(M.adao), p3: corta(M.e), p4: corta(M.ele), p5: corta(M.pensa), p6: corta(M.se), p7: corta(M.sabia), p8: corta(M.mesmo), p9: corta(M.chamou), p10: corta(M.nera), p11: corta(M.era), p12: corta(M.teve), p13: corta(M.mas), p14: corta(M.vestir), p15: corta(M.entao), p16: corta(M.pode), p17: corta(M.eveio) };

// 1 — a placa e a ovelha procurando com a lupa
const c1 = (a: number) => { const k = suave(a, INI.i1, C.p2), vai = s_((a - INI.i1) * 4.2); return <V>
  <Jardim37 a={a} />
  <g filter="url(#t2)"><ArvoreFina2 x={1600} y={960} s={1.25} rot={2 * s_(a * 2)} />
    <Ov id="p21o" a={a} k={1} x={lerp(520, 790, k)} y={1300} s={2.75} rot={4 * vai} expr="firme" vira={0.45 * vai} olho={[18 * vai, 6]} passo={0.6 * s_(a * 9)} maoE={[-70, -70]} maoD={[104, -122]} objD={<g transform="translate(96 -108)"><Lupa26 s={0.58} rot={84} /></g>} /></g>
  <Placa x={1240} y={285} w={1120} rot={-1.6} linhas={[["ONDE VOCÊ *TÁ?*", 140]]} s={salta(a, M.onde - 0.15, 0.28, 1.4)} />
</V>; };
// 2 — Adão com a fruta mordida
const c2 = (a: number) => { const esc = suave(a, M.npodia - 0.1, M.npodia + 0.35); return <V>
  <Jardim37 a={a} />
  <g filter="url(#t2)"><Ps id="p22a" a={a} k={2} x={1070} y={1580} s={3.35} {...ADAO37} frente={<Folhas37 />} expr={a > M.npodia ? "espanto" : "sorri"} vira={lerp(0.15, 0.5, esc)} olho={[lerp(10, 22, esc), 4]} incl={3 * s_(a * 2.4)} maoE={[-60, -130]} maoD={[lerp(92, 118, esc), lerp(-236, -196, esc)]} objD={<Fruto37 x={16} y={-22} s={0.66} mordido />} />
    <Ov id="p22o" a={a} k={1} x={390} y={1260} s={2.55} expr="surpresa" vira={0.6} olho={[24, -8]} incl={4} maoE={[-62, -80]} maoD={[150, -170]} pulo={16 * abs(s_(Math.max(0, a - M.fruto) * 9)) * (a < M.fruto + 0.7 ? 1 : 0)} /></g>
</V>; };
// 3 — a luz andando pelo jardim
const c3 = (a: number) => { const k = k01(a, C.p3, C.p4), lx = lerp(140, 760, k), ly = 480 - 26 * abs(s_(a * 4.6)), ouve = a > M.deus - 0.1; return <V>
  <Jardim37 a={a} />
  {[0, 1, 2, 3, 4].map((i) => { const x = 130 + i * 140, v = salta(lx - x, 0, 90); return v > 0 ? <ellipse key={i} cx={x} cy={850 + (i % 2) * 36} rx={46 * v} ry={18 * v} fill="#fff3bf" stroke="#e0ab3d" strokeWidth={4} /> : null; })}
  <Luz2 a={a} x={lx} y={ly} s={1.05} />
  <g filter="url(#t2)"><Ps id="p23a" a={a} k={2} x={1490} y={1520} s={3.1} {...ADAO37} frente={<Folhas37 />} expr={ouve ? "espanto" : "calmo"} vira={-0.55} olho={[-22, -8]} incl={ouve ? 5 : 0} maoE={[-96, -250]} maoD={[56, -120]} />
    <Ov id="p23o" a={a} k={1} x={880} y={1250} s={2.15} expr={ouve ? "surpresa" : "feliz"} vira={-0.5} olho={[-22, -16]} orelha={ouve ? -0.5 - 0.2 * s_(a * 11) : 0} maoE={[-132, -170]} maoD={[60, -80]} /></g>
</V>; };
// 4 — correndo pro meio das árvores, a ovelha atrás
const c4 = (a: number) => { const k = k01(a, C.p4, C.p5), x = lerp(640, 1460, k), p = s_(a * 15); return <V>
  <Jardim37 a={a} />
  <g filter="url(#t2)"><g transform="translate(1800 960)"><Tronco37 s={0.95} a={a} /></g><ArvoreFina2 x={1180} y={880} s={1.1} /><Poeira2 a={a} x={x - 130} y={985} />
    <Ps id="p24a" a={a} k={2} x={x} y={1040 - 30 * abs(p)} s={2.15} rot={9 + 3 * p} {...ADAO37} frente={<Folhas37 />} expr="espanto" vira={0.6} olho={[24, 0]} maoE={[-112, -190 + 50 * p]} maoD={[112, -190 - 50 * p]} />
    <ArvoreFina2 x={1640} y={1100} s={1.35} />
    <Ov id="p24o" a={a} k={1} x={lerp(250, 830, k)} y={1060} s={1.9} rot={8} expr="medo" vira={0.6} olho={[24, -6]} passo={p} pulo={22 * abs(s_(a * 13))} maoE={[-80, -150]} maoD={[140, -170]} /></g>
</V>; };
// 5 — pensa nisso
const c5 = (a: number) => <V>
  <FundoRaios a={a} cx={1140} cy={620} />
  <g filter="url(#t2)"><Ov id="p25o" a={a} k={1} x={1080} y={1440} s={3.55} expr="firme" vira={0.1 * s_(a * 3)} olho={[0, 0]} incl={lerp(-2, 7, suave(a, C.p5, C.p5 + 0.6))} maoE={[-84, -80]} maoD={[34, -134]} />
    <g transform="translate(1600 420)"><Interroga37 s={0.9 * salta(a, C.p5 + 0.1, 0.3)} rot={12 + 6 * s_(a * 4)} cor="#5f9aa8" /></g></g>
</V>;
// 6 — a árvore fininha e o Adão sobrando (batida cômica)
const c6 = (a: number) => { const ri = a > M.atras, bal = 3 * s_(a * 3.4); return <V>
  <Jardim37 a={a} />
  <g filter="url(#t2)"><Ps id="p26a" a={a} k={2} x={900 + bal} y={1070} s={2.6} {...ADAO37} frente={<Folhas37 />} expr={a > M.arv ? "espanto" : "olhos-fechados"} vira={a > M.arv ? 0.5 : 0} olho={[20, 6]} maoE={[-118, -150]} maoD={[118, -150]} />
    <ArvoreFina2 x={900} y={1080} s={1.32} rot={2 * s_(a * 9) * k01(a, C.p6, M.atras)} />
    <Ov id="p26o" a={a} k={1} x={1540} y={1180} s={2.35} expr={ri ? "ri" : "surpresa"} vira={-0.55} olho={[-22, -12]} incl={ri ? -5 + 4 * s_(a * 13) : 0} maoE={[-150, -180]} maoD={ri ? [30, -120] : [70, -70]} /></g>
</V>; };
// 7 — a luz para em cima da árvore certa
const c7 = (a: number) => { const k = suave(a, C.p7, M.qual + 0.15), lx = lerp(560, 1350, k), ok = salta(a, M.qual + 0.1, 0.3); return <V>
  <Jardim37 a={a} />
  <path d={`M${lx - 80} -40 L${lx + 80} -40 L${lx + 260} 990 L${lx - 260} 990 Z`} fill="#fff3bf" opacity={0.85} filter="url(#bri2)" />
  <Luz2 a={a} x={lx} y={90} s={0.62} />
  <g filter="url(#t2)"><ArvoreFina2 x={640} y={900} s={1.1} /><ArvoreFina2 x={990} y={870} s={0.95} />
    <Ps id="p27a" a={a} k={2} x={1390} y={965} s={1.75} {...ADAO37} frente={<Folhas37 />} expr={ok > 0 ? "espanto" : "calmo"} vira={ok > 0 ? -0.2 : 0.4} olho={[0, ok > 0 ? -22 : 0]} maoE={[-70, -130]} maoD={[70, -130]} />
    <ArvoreFina2 x={1330} y={975} s={1.05} /><ArvoreFina2 x={1760} y={930} s={1.15} />
    <g transform={`translate(1600 ${380 + 14 * s_(a * 7)}) rotate(38) scale(${ok})`}><path d="M-30 -90 L30 -90 L30 10 L68 10 L0 100 L-68 10 L-30 10 Z" fill="#e2453a" stroke="#3b2416" strokeWidth={6} strokeLinejoin="round" /></g>
    <Coracao2 x={1210} y={300 - 10 * s_(a * 5)} s={1.1 * salta(a, M.qual + 0.45, 0.3)} />
    <Ov id="p27o" a={a} k={1} x={330} y={1300} s={2.5} expr={ok > 0 ? "ri" : "fala"} vira={0.55} olho={[22, -14]} maoE={[-60, -90]} maoD={[150, -190]} /></g>
</V>; };
// 8 — mesmo assim: a ovelha escuta a luz chamar
const c8 = (a: number) => <V>
  <Jardim37 a={a} />
  <Luz2 a={a} x={1480} y={420} s={lerp(0.7, 1.2, suave(a, C.p8, C.p8 + 0.9))} /><Chamado2 a={a} x={1480} y={420} />
  <g filter="url(#t2)"><Ov id="p28o" a={a} k={1} x={690} y={1400} s={3.2} expr="doce" vira={0.5} incl={8 + 2 * s_(a * 4)} orelha={-0.55} maoE={[-70, -80]} maoD={[118, -200]} /></g>
</V>;
// 9 — Adão espia atrás do tronco; "onde você tá?"
const c9 = (a: number) => { const esp = suave(a, M.onde2 - 0.15, M.onde2 + 0.45); return <V>
  <Jardim37 a={a} />
  <Luz2 a={a} x={1780} y={620} s={0.95} />
  <g filter="url(#t2)"><Ps id="p29a" a={a} k={2} x={lerp(640, 790, esp)} y={1640} s={3.4} rot={lerp(0, 8, esp)} {...ADAO37} frente={<Folhas37 />} expr={a > M.onde2 ? "triste" : "espanto"} vira={0.55} olho={[24, -4]} maoE={[-60, -130]} maoD={[92, -200]} />
    <g transform="translate(300 1500)"><Tronco37 s={1.95} a={a} /></g>
    <Ov id="p29o" a={a} k={1} x={1420} y={1250} s={2.15} expr="doce" vira={-0.5} olho={[-22, -12]} incl={4 * s_(a * 3)} maoE={[-140, -180]} maoD={[60, -80]} /></g>
  <Balao x={1390} y={262} w={820} h={220} txt={["ONDE VOCÊ *TÁ?*"]} tam={92} ponta={[1720, 530]} s={salta(a, M.onde2 - 0.08, 0.25, 1.4)} />
</V>; };
// 10 — não era pra achar: o mapa riscado
const c10 = (a: number) => { const r = k01(a, M.achar - 0.15, M.achar + 0.4); return <V>
  <FundoRaios a={a} cx={960} cy={560} />
  <g filter="url(#t2)"><Ov id="p210o" a={a} k={1} x={960} y={1140} s={3} expr={r > 0.6 ? "firme" : "surpresa"} vira={0.25 * s_(a * 3.6)} olho={[10 * s_(a * 3.6), 18]} incl={3 * s_(a * 3)} maoE={[-118, -84]} maoD={[118, -84]}
    objFrente={<g transform={`translate(0 -66) rotate(${2 * s_(a * 5)}) scale(0.82)`}><Mapa2 risca={r} /></g>} />
    {[[-1, 960 - 354], [1, 960 + 354]].map(([l, x]) => <circle key={l} cx={x} cy={1140 - 84 * 3} r={40} fill="#8a5631" stroke="#3b2416" strokeWidth={9} />)}</g>
</V>; };
// 11 — era pra sair de trás da árvore
const c11 = (a: number) => { const k = suave(a, M.sair - 0.25, M.sair + 0.6), fora = k > 0.6; return <V>
  <Jardim37 a={a} />
  <path d="M960 -60 L1360 -60 L1640 1120 L660 1120 Z" fill="#fff3bf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="p211a" a={a} k={2} x={lerp(590, 1090, k)} y={1400 - 34 * abs(s_(k * Math.PI * 2))} s={2.6} rot={4 * s_(k * Math.PI * 4)} {...ADAO37} frente={<Folhas37 />} expr={fora ? "sorri" : "espanto"} vira={0.3} olho={[8, -14]} maoE={[-80, -150]} maoD={[92, -170]} />
    <g transform="translate(330 1450)"><Tronco37 s={2} a={a} /></g>
    <Ov id="p211o" a={a} k={1} x={1600} y={1210} s={2.3} expr={fora ? "ri" : "fala"} vira={-0.55} olho={[-22, -14]} pulo={fora ? 26 * abs(s_(a * 9)) : 0} maoE={fora ? [-90, -200] : [-150, -150]} maoD={fora ? [90, -200] : [60, -80]} /></g>
</V>; };
// 12 — teve consequência
const c12 = (a: number) => <V>
  <FundoRaios a={a} cx={760} cy={500} />
  <g filter="url(#t2)"><Ps id="p212a" a={a} k={2} x={720} y={1660} s={3.6} {...ADAO37} frente={<Folhas37 />} expr="triste" vira={lerp(-0.1, 0.35, suave(a, M.teve2, M.teve2 + 0.4))} olho={[4, 16]} incl={-5 + 2 * s_(a * 2.4)} maoE={[-50, -170]} maoD={[50, -170]} />
    <Ov id="p212o" a={a} k={1} x={1420} y={1270} s={2.5} expr="triste" vira={-0.55} olho={[-22, -14]} incl={-6} maoE={[-150, -130 + 16 * s_(a * 6)]} maoD={[62, -76]} /></g>
  <Placa x={1430} y={290} w={520} rot={4} linhas={[["*TEVE.*", 160]]} s={salta(a, M.teve2 - 0.08, 0.22, 1.6)} />
</V>;
// 13 — quem fez a roupa?
const c13 = (a: number) => { const k = suave(a, C.p13, M.roupa + 0.35), ry = lerp(-200, 560, k) + 14 * s_(a * 4); return <V>
  <Jardim37 a={a} />
  <path d="M760 -60 L1140 -60 L1360 1120 L540 1120 Z" fill="#fff3bf" opacity={0.85} filter="url(#bri2)" />
  <g filter="url(#t2)"><Ps id="p213a" a={a} k={2} x={330} y={1500} s={2.8} {...ADAO37} frente={<Folhas37 />} expr={k > 0.7 ? "sorri" : "espanto"} vira={0.55} olho={[24, lerp(-22, -4, k)]} maoE={[-56, -130]} maoD={[76, -170]} />
    <g transform={`translate(950 ${ry}) rotate(${3 * s_(a * 3)})`}><Roupa2 a={a} /></g>
    <Ov id="p213o" a={a} k={1} x={1550} y={1240} s={2.5} expr="feliz" vira={-0.5} olho={[-22, -10]} incl={-4 + 3 * s_(a * 5)} maoE={[-132, -150]} maoD={[120, -170]} />
    <Fita2 a={a} x0={1550 - 132 * 2.5} y0={1240 - 150 * 2.5} x1={1550 + 120 * 2.5} y1={1240 - 170 * 2.5} />
    {[[-132, -150], [120, -170]].map(([x, y]) => <circle key={x} cx={1550 + x * 2.5} cy={1240 + y * 2.5} r={30} fill="#8a5631" stroke="#3b2416" strokeWidth={9} />)}</g>
</V>; };
// 14 — Deus: Adão vestido
const c14 = (a: number) => { const p = salta(a, M.deusR - 0.1, 0.3, 2); return <V>
  <FundoRaios a={a} cx={1060} cy={520} />
  <Luz2 a={a} x={1060} y={470} s={1.5} />
  <g filter="url(#t2)"><Ps id="p214a" a={a} k={2} x={1060} y={1500} s={3.05 + 0.12 * p} {...ADAOROUPA37} expr={a > M.deusR ? "sorri" : "espanto"} vira={-0.2} olho={[-12, a > M.deusR ? 4 : 18]} incl={5 * s_(a * 3.2)} maoE={[-114, -180]} maoD={[114, -180]} />
    <Ov id="p214o" a={a} k={1} x={390} y={1270} s={2.5} expr="ri" vira={0.55} olho={[22, -8]} pulo={18 * abs(s_(a * 8))} maoE={[-90, -190]} maoD={[120, -180]} /></g>
  {a > M.deusR - 0.1 && <Brilhos a={a} pts={[[640, 420, 34], [1500, 360, 30], [1560, 760, 26], [700, 700, 24]]} />}
</V>; };
// 15 — hoje: Rafa escondido atrás do sofá
const c15 = (a: number) => { const afunda = 36 * suave(a, M.escond - 0.1, M.escond + 0.5); return <V>
  <Sala33 janela={1610} />
  <g filter="url(#t2)"><Rafa id="p215r" a={a} x={840} y={1350 + afunda} s={2.85} expr="triste" vira={0.3 * s_(a * 2.6)} olho={[10 * s_(a * 2.6), 12]} incl={-4} maoE={[-70, -200]} maoD={[92, -262]} objD={<Fone2 />} />
    <g transform="translate(840 1150) scale(1.5)"><Sofa29 parte="tras" /><Sofa29 parte="frente" /></g>
    <Ov id="p215o" a={a} k={1} x={1610} y={1090} s={2.35} expr="surpresa" vira={-0.6} olho={[-24, -10]} incl={-7 + 2 * s_(a * 4)} maoE={[-150, -150]} maoD={[60, -80]} /></g>
</V>; };
// 16 — a luz chega; Jesus se inclina e chama
const c16 = (a: number) => { const ent = suave(a, C.p16, C.p16 + 0.7), sobe = suave(a, M.sabe - 0.2, M.sabe + 0.5), m = s_(a * 7); return <V>
  <Sala33 janela={960} />
  <path d="M800 200 L1120 200 L1560 1100 L200 1100 Z" fill="#fff3bf" opacity={0.85 * ent} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="p216r" a={a} x={640} y={1380 - 60 * sobe} s={2.75} expr={a > M.sabe ? "calmo" : "triste"} vira={0.55} olho={[24, -4]} incl={lerp(-5, 4, sobe)} maoE={[-70, -190]} maoD={[60, -190]} />
    <g transform="translate(600 1170) scale(1.35)"><Sofa29 parte="tras" /><Sofa29 parte="frente" /></g>
    <Ps id="p216j" a={a} k={3} x={lerp(1760, 1430, ent)} y={1420} s={2.8} rot={-7} {...JESUS2} expr="sorri" vira={-0.55} olho={[-24, 0]} maoE={[-118, -234 + 12 * m]} maoD={[50, -130]} />
    <Ov id="p216o" a={a} k={1} x={250} y={1130} s={2.05} expr="doce" vira={0.6} olho={[22, -10]} maoE={[-60, -80]} maoD={[110, -160]} /></g>
</V>; };
// 17 — ele veio te procurar: abraço
const c17 = (a: number) => { const k = suave(a, C.p17, C.p17 + 0.45), b = 2.4 * s_(a * 2.6); return <V>
  <FundoRaios a={a} cx={960} cy={520} /><ellipse cx={900} cy={560} rx={640} ry={520} fill="#fff1b8" opacity={0.8} filter="url(#bri2)" />
  <g filter="url(#t2)"><Rafa id="p217r" a={a} x={lerp(480, 640, k)} y={1520} s={3.05} rot={6 + b} expr="sorri" vira={0.4} maoE={[-60, -130]} maoD={[130, -168]} />
    <Ps id="p217j" a={a} k={3} x={lerp(1360, 1225, k)} y={1530} s={3.15} rot={-4 + b} {...JESUS2} expr="sorri" vira={-0.4} maoE={[-128, -168]} maoD={[62, -130]} />
    <Ov id="p217o" a={a} k={1} x={1665} y={1170} s={2.05} expr="ri" vira={-0.55} pulo={22 * abs(s_(a * 8))} maoE={[-90, -200]} maoD={[90, -200]} />
    <Coracao2 x={890} y={230 - 16 * s_(a * 4)} s={1.3 * salta(a, M.proc - 0.1, 0.3)} /></g>
</V>; };

export const PLANOS_2: Plano[] = [
  { de: INI.i1, virada: true, cam: push(1.0, 1.04, 960, 540, 960, 560), cena: c1 },
  { de: C.p2, cam: push(1.0, 1.05, 960, 540, 860, 540), cena: c2 },
  { de: C.p3, cam: push(1.04, 1.0, 900, 540, 960, 540), cena: c3 },
  { de: C.p4, cam: push(1.0, 1.03), cena: c4 },
  { de: C.p5, cam: push(1.0, 1.06, 960, 540, 1080, 620), cena: c5 },
  { de: C.p6, cam: push(1.0, 1.05, 960, 540, 960, 520), tremor: (a) => tremor(a, [M.arv], 9, 0.25), cena: c6 },
  { de: C.p7, cam: push(1.0, 1.05, 960, 540, 1180, 580), cena: c7 },
  { de: C.p8, cam: push(1.0, 1.04), cena: c8 },
  { de: C.p9, cam: push(1.0, 1.04, 960, 540, 1000, 540), cena: c9 },
  { de: C.p10, cam: push(1.0, 1.06, 960, 540, 960, 700), cena: c10 },
  { de: C.p11, cam: push(1.04, 1.0), cena: c11 },
  { de: C.p12, cam: push(1.0, 1.05, 960, 540, 800, 540), cena: c12 },
  { de: C.p13, cam: push(1.0, 1.04), cena: c13 },
  { de: C.p14, cam: push(1.0, 1.05, 960, 540, 1060, 520), cena: c14 },
  { de: C.p15, cam: push(1.0, 1.05, 960, 540, 880, 560), cena: c15 },
  { de: C.p16, cam: push(1.0, 1.04), cena: c16 },
  { de: C.p17, cam: push(1.0, 1.07, 960, 540, 900, 500), cena: c17 },
];
export const APOIO_2: Ap[] = [
  { t: M.fruto - 0.1, txt: "O QUE *NÃO PODIA*", ate: C.p3 - 0.08 },
  { t: M.meio - 0.2, txt: "CORREU PRA SE *ESCONDER*", ate: C.p5 - 0.1 },
  { t: M.atras - 0.1, txt: "ATRÁS DE UMA *ÁRVORE?*", ate: C.p7 - 0.1 },
  { t: M.sair - 0.1, txt: "ERA PRA *SAIR*", ate: C.p12 - 0.1 },
  { t: M.roupa - 0.1, txt: "DEUS FEZ A *ROUPA*", ate: C.p14 - 0.02 },
  { t: M.pode - 0.05, txt: "PODE *SAIR*", ate: C.p17 - 0.1 },
];
export const SFX_2: Sfx[] = [
  { t: M.onde - 0.15, sfx: "pop", forca: 0.45 }, { t: M.fruto, sfx: "pop", forca: 0.35 }, { t: M.deus, sfx: "luz", forca: 0.4 }, { t: C.p4 + 0.05, sfx: "whoosh", forca: 0.45 },
  { t: C.p5 + 0.12, sfx: "pop", forca: 0.3 }, { t: M.arv, sfx: "boing", forca: 0.45 }, { t: M.qual + 0.1, sfx: "luz", forca: 0.4 }, { t: M.onde2 - 0.08, sfx: "pop", forca: 0.4 },
  { t: M.achar - 0.1, sfx: "marca_texto", forca: 0.45 }, { t: M.sair - 0.2, sfx: "whoosh", forca: 0.35 }, { t: M.teve2 - 0.05, sfx: "carimbo", forca: 0.4 }, { t: C.p13 + 0.1, sfx: "luz", forca: 0.35 },
  { t: M.deusR - 0.1, sfx: "pop", forca: 0.5 }, { t: C.p15, sfx: "pagina", forca: 0.4 }, { t: C.p16 + 0.1, sfx: "luz", forca: 0.4 }, { t: M.proc - 0.1, sfx: "pop", forca: 0.35 },
];
