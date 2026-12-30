// Curto 22 — gancho (a tatuagem "JOÃO" e o pastor), as três marcas e a 1ª: o versículo e a linha de cima (Levítico 19:27-28).
import { React, OURO, T, VERM, L, J, FONTE, eo, ei, ir, k_, leve, mix, pk, resp, s_, w } from "./comum";
import type { Plano } from "./comum";
import { Balao, Placa, Raios, Tira } from "../curto-18-preferido/pecas";
import { OculosE, Pastor } from "../curto-21-musica/pecas21";
import { tremor } from "../../estilo/dinamica";
import { Impacto } from "../04-como-vai-ser-o-ceu/kit";
import { BARBEIRO44, CadeiraB44, Capa44, CelMao44, Espuma44, Lupa26, MaoGrande44, Pagina44, Pelos44, Post44, Quadrinho, Sinal44, Tesoura, Tio, Y44 } from "../44-tatuagem/kit44";
import { BarbV, BracoMaq, CadeiraT, CAIM22, EstudioV, G, Ov, OvJoao, PagV, Ps, Tinta, Tr } from "./pecas22";
// ================================================================== GANCHO
export const H = { tat: w("G1", "tatuagem"), pec: w("G1", "pecado"), mar: w("G2", "marcas"), bib: w("G2", "biblia"), e: w("G2", "e"), ter: w("G2", "terceira"), mao: w("G2", "mao"), deus: w("G2", "deus") };
/** ovelha na cadeira com o coração JOÃO; em "pecado" o pastor brota, a agulha foge e a lã fecha */
export const CenaCadeira: React.FC<{ a: number; id: string; hits?: boolean }> = ({ a, id, hits = true }) => {
  const tp = H.pec - 0.08, p = hits ? eo(k_(a, tp, tp + 0.24)) : 0, on = p <= 0, over = pk(a, tp, 0.42), x = mix(500, 742, p), fecha = hits ? 1 - k_(a, tp + 0.16, tp + 0.3) : 1, sq = hits ? Math.max(0, 1 - Math.abs(a - H.pec - 0.08) / 0.14) : 0, y = 1670, s = mix(3, 2.5, p);
  return <g><EstudioV a={a} chao={1590} /><CadeiraT x={x} y={1700} s={mix(1.16, 1, p)} />
    {on ? <OvJoao id={id} x={x + 5 * s_(a * 9)} y={y} s={s} rot={1.6 * s_(a * 6)} a={0.5} expr="ri" incl={-5 + 4 * s_(a * 6)} maoE={[-96, -226 + 5 * s_(a * 6)]} maoD={[70, -54]} objFrente={<OculosE />} orelha={0.2 + 0.2 * s_(a * 12)} />
      : <OvJoao id={id} abre={fecha} x={x + 4 * s_(a * 60) * (1 - k_(a, H.pec, H.pec + 0.7))} y={y} s={s} ss={[1 - 0.08 * sq, 1 + 0.08 * sq]} a={a} k={5} expr="surpresa" reacao vira={-0.6} olho={[-18, -3]} incl={-5} orelha={0.8} maoE={[-22, -92]} maoD={[24, -88]} objFrente={<g transform={`translate(0 ${-48 * p})`}><OculosE rot={-9 * p} /></g>} />}
    {p < 1 && <><Tinta a={a} x={x + 118} y={1408} n={on ? 8 : 0} /><g transform={`translate(${mix(604, 1500, ei(k_(a, tp, tp + 0.24))).toFixed(1)} ${mix(1424, 1250, p).toFixed(1)})`}><BracoMaq a={a} on={on} /></g></>}
    {hits && p > 0 && <Pastor id={id + "p"} x={306} y={mix(2360, 1700, over)} s={2.6} a={a} k={3} expr="firme" vira={0.55} olho={[14, 2]} rot={-4 + 4 * p} maoD={[84, -150]} />}</g>;
};
const PLACA0 = [{ t: "FAZER TATUAGEM", tam: 128 }, { t: "É PECADO?", tam: 184, cor: VERM }];
export const HudGancho: React.FC<{ a: number }> = ({ a }) => <Placa a={a} de={-1} ja x={535} y={430} linhas={PLACA0} bate={H.pec} />;
/** a mão fechada de Deus com luz vazando (y = altura da mão) */
export const MaoFechada: React.FC<{ a: number; y?: number; s?: number; abre?: number }> = ({ a, y = 1130, s = 1.1, abre }) => <><Raios a={a} c1="#d3ecf2" c2="#e9f6f4" y={y} /><G x={540} y={y + 10 * s_(a * 1.8)} s={s}><MaoGrande44 a={a} abre={abre ?? 0.1 * Math.abs(s_(a * 5))} /></G></>;
const Carta: React.FC<{ a: number; t: number; id: string; x: number; y: number; wd: number; h: number; n: string; rot: number; fundo: string; children: React.ReactNode }> = ({ a, t, id, x, y, wd, h, n, rot, fundo, children }) => { const k = pk(a, t, 0.36); return <><Quadrinho id={id} x={x} y={y} w={wd} h={h} k={k} rot={rot + 1.2 * s_(a * 5 + x)} fundo={fundo}><g transform={`translate(${wd / 2} ${h / 2})`}>{children}</g></Quadrinho><G x={x + 18} y={y + 14} s={k}><circle r={60} fill={VERM} {...J} strokeWidth={7} /><text y={33} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={94} fill="#fffaf0">{n}</text></G></>; };
export const GANCHO: Plano[] = [
  { de: 0, semLegenda: true, cam: (a) => [ir(a, 0, H.pec - 0.1, 1, 1.05) + 0.06 * eo(k_(a, H.pec - 0.08, H.pec + 0.2)), 540, 930], cena: (a) => <Tr d={tremor(a, [H.pec + 0.02], 22)}><CenaCadeira a={a} id="g0" /></Tr>, hud: (a) => <HudGancho a={a} /> },
  { de: T.G2 - 0.1, semLegenda: true, cam: leve(1, 1.05, 540, 1050), cena: (a) => <Tr><Raios a={a} c1="#cfe8ec" c2="#b5dbe4" y={1100} />
    <Carta a={a} t={T.G2 - 0.14} id="c1" x={92} y={650} wd={420} h={440} n="1" rot={-3} fundo="#fbf1d6"><G x={0} y={-470} s={0.25}><Pagina44 m={{ 28: 1 }} /></G></Carta>
    <Carta a={a} t={H.mar} id="c2" x={572} y={660} wd={420} h={440} n="2" rot={3} fundo="#cfe8ef"><Ps id="g2c" a={a} x={0} y={380} s={1.62} {...CAIM22} expr="triste" frente={<Sinal44 a={a} />} /></Carta>
    <Carta a={a} t={H.bib} id="c3" x={250} y={1170} wd={580} h={470} n="3" rot={-1.5} fundo="#ffe9a8"><G x={0} y={-10} s={0.5}><MaoGrande44 a={a} abre={0.1 * Math.abs(s_(a * 6))} /></G></Carta></Tr>, hud: (a) => <Placa a={a} de={T.G2 - 0.18} x={530} y={420} linhas={[{ t: "3 MARCAS", tam: 150, cor: VERM }, { t: "DA BÍBLIA RESPONDEM", tam: 84 }]} /> },
  { de: H.e - 0.08, semLegenda: true, cam: (a) => [ir(a, H.e, T.A1, 1, 1.09), 540, 1150], cena: (a) => { const pu = Math.abs(s_(a * 9)); return <Tr d={tremor(a, [H.mao + 0.02], 9)}><MaoFechada a={a} s={1.14} y={1110} abre={a > H.mao ? 0.12 * Math.abs(s_(a * 9)) : 0.02} />
    <Ov id="g3o" x={210} y={1730 - 12 * pu} s={1.75} rot={7} a={a} expr={a > H.deus ? "surpresa" : "firme"} reacao={a > H.deus} vira={0.6} olho={[16, -14]} maoE={[64, -132 - 6 * pu]} maoD={[108, -190 - 6 * pu]} /></Tr>; }, hud: (a) => <Placa a={a} de={H.ter - 0.06} x={530} y={420} linhas={[{ t: "A 3ª TÁ NA", tam: 116 }, { t: "MÃO DE DEUS", tam: 158, cor: VERM }]} bate={H.deus} /> },
];
// ================================================================== 1ª: A DO VERSÍCULO
const A = { ver: w("A1", "versiculo"), nao: w("A2", "nao"), tat: w("A2", "tatuagem"), ta: w("A2", "ta"), mes: w("A2", "mesmo"), lin: w("A3", "linha"), cima: w("A3", "cima"), nap: w("A3", "nao"), barba: w("A3", "barba"), e: w("A3", "e"), tio: w("A3", "tio"), nm: w("A3", "nao", 2), man: w("A3", "manda"), gru: w("A3", "grupo") };
const TIRA = A.lin + 0.12;
/** post-it escondendo a linha 27 até a hora certa */
const POST = <G x={30} y={Y44.v27 + 40}><Post44 r={-2} w={1240} /></G>;
export const ITEM1: Plano[] = [
  { de: T.A1 - 0.1, semLegenda: true, cam: leve(1, 1.04, 540, 1050), cena: (a) => <Tr><PagV y={2058} cy={980} s={0.66} r={-1.5}>{POST}</PagV><Ov id="a1o" x={660} y={1850} s={2.05} a={a} expr="surpresa" vira={-0.4} olho={[-14, -16]} maoE={[-104, -190 + 8 * s_(a * 4)]} maoD={[64, -76]} ss={resp(a)} /><G x={300 + 30 * s_(a * 3)} y={1090 + 14 * s_(a * 2.2)} s={1.2} r={8}><Lupa26><circle r={124} fill="#fbf1d6" /><text y={52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={VERM} transform="rotate(-8)">28</text></Lupa26></G></Tr>, hud: (a) => <Placa a={a} de={T.A1 - 0.04} x={530} y={420} n={1} linhas={[{ t: "A DO", tam: 116 }, { t: "VERSÍCULO", tam: 168, cor: VERM }]} bate={A.ver} /> },
  { de: T.A2 - 0.08, legNova: true, legY: 1160, cam: (a) => [ir(a, T.A2, T.A3, 1, 1.06), 540, 960], cena: (a) => { const v = a > A.ta; return <Tr d={tremor(a, [A.mes], 8)}><PagV y={2058} cy={940} s={0.7} r={-1} m={{ 28: 1.05 * k_(a, A.nao - 0.05, A.tat + 0.35) }}>{POST}</PagV><OvJoao id="a2o" abre={v ? 1 - eo(k_(a, A.ta, A.ta + 0.2)) : 1} x={540} y={1830} s={2.05} a={a} k={2} expr={v ? "medo" : "surpresa"} olho={[0, -18]} orelha={v ? 0.8 : 0.2} incl={v ? 4 : 0} maoE={v ? [-20, -90] : [-64, -90]} maoD={v ? [22, -86] : [64, -90]} ss={resp(a)} /></Tr>; }, hud: (a) => <Tira a={a} de={T.A2} t="LEVÍTICO 19:28" x={530} y={400} tam={104} /> },
  { de: T.A3 - 0.08, legNova: true, legY: 1160, cam: (a) => [ir(a, T.A3, A.e, 1, 1.05), 540, 960], cena: (a) => { const k = eo(k_(a, T.A3 + 0.05, TIRA)), f = k_(a, TIRA, TIRA + 0.6), pux = a > TIRA - 0.12; return <Tr d={tremor(a, [TIRA + 0.05], 8)}><PagV y={mix(2058, 1800, k)} cy={mix(940, 830, k)} s={0.7} r={-1} m={{ 28: 1, 27: 1.05 * k_(a, A.nap - 0.05, A.barba + 0.2) }}>{f < 1 && <G x={30 - 1500 * ei(f)} y={Y44.v27 + 40 - 620 * f} r={-70 * f}><Post44 r={-2} w={1240} /></G>}</PagV>
    <Ov id="a3o" x={600} y={1830} s={2.05} a={a} k={2} expr={a > A.nap ? "ri" : "surpresa"} vira={-0.3} olho={[-8, -18]} rot={a > A.barba ? 3 * s_(a * 20) : 0} maoE={pux && f < 0.6 ? [-120, -216] : a > A.barba ? [-34, -138] : [-70, -80]} maoD={a > A.barba ? [34, -138] : [70, -80]} ss={resp(a)} /></Tr>; }, hud: (a) => <Tira a={a} de={TIRA + 0.1} t="A LINHA DE CIMA" x={530} y={400} tam={104} /> },
  { de: A.e - 0.08, semLegenda: true, cam: (a) => [ir(a, A.e, T.B1, 1, 1.07), 540, 1060], cena: (a) => { const g = a > A.nm - 0.04, t = A.nm + 0.02; return <Tr d={tremor(a, [t], 10)}><BarbV a={a} /><G x={520} y={1790} s={2.95}><CadeiraB44 /></G>
    <Ps id="a4b" a={a} k={4} x={960} y={1690} s={2.5} {...BARBEIRO44} expr={g ? "espanto" : "sorri"} vira={-0.6} olho={[-18, 6]} maoE={[-112, -262 + (g ? 0 : 6 * s_(a * 12))]} objE={<Tesoura ab={g ? 1 : 0.5 + 0.5 * s_(a * 18)} s={0.5} rot={-80} />} />
    <Tio id="a4t" a={a} k={2} x={520} y={1750} s={2.95} expr={g ? "espanto" : "firme"} vira={g ? -0.35 : 0} olho={g ? [-18, -2] : [0, 16]} ss={[1 - 0.04 * Math.max(0, 1 - Math.abs(a - t) / 0.14), 1 + 0.06 * Math.max(0, 1 - Math.abs(a - t) / 0.14)]} frente={<><Capa44 /><Espuma44 metade /><CelMao44 y={-128 + (g ? 0 : 2 * Math.abs(s_(a * 16)))} s={1.2} /></>} /><Pelos44 a={a} x={700} y={880} n={g ? 0 : 8} />
    <Ov id="a4o" x={178} y={1790 + 500 * (1 - pk(a, t - 0.1, 0.36))} s={1.75} a={a} k={3} expr="ri" vira={0.5} olho={[16, -10]} rot={3 * s_(a * 20)} maoD={[104, -196]} maoE={[-34, -120]} /></Tr>; }, hud: (a) => <><Placa a={a} de={A.e + 0.02} x={530} y={390} linhas={[{ t: "ESSA, O TIO", tam: 116 }, { t: "NÃO MANDA", tam: 164, cor: VERM }]} bate={A.nm} /><Balao a={a} de={A.gru - 0.06} x={800} y={1560} b={[610, 1360]} t="LV 19:28|TATUAGEM NÃO!" tam={74} cor="#3f7f5a" /></> },
];
void Impacto; void L; void OURO;
