// Planos do ep. 14 — item 2 "a trombeta é aviso, não é sentença" (Ap 8:7-12; Ez 33:3-5) e o pedido de comentário.
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { M as MO } from "../../estilo/v2/ovelha2";
import { Arvore2, Nuvem2 } from "../../estilo/v2/cenario2";
import { Brilhos, camEntre, Em, Impacto, ir, mola, passo, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga } from "../07-juizo-final/fx";
import { BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { boca, ET, Escuro, F, H, k01, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { Anjo, Astro, Aviso, Chama, ChuvaFogo, Cora, CREME, Estrela5, EstrelaCadente, Fumaca, Halo, Lobo, Martelo, MontanhaFogo, MULHER, Shofar, Terco, Toque, Trombeta, VERM, VIGIA, XV } from "./elenco";
import { T, palavra as w } from "./tempos";

const L = MO.linha;
export const M2_ = {
  trombetaA: w("I2a", "trombeta"), aviso: w("I2a", "aviso"), nao: w("I2a", "Não"), sentenca: w("I2a", "sentença"),
  granizo: w("I2b", "granizo"), fogo: w("I2b", "fogo"), queimou: w("I2b", "Queimou"), tercoB: w("I2b", "terço"), arvores: w("I2b", "árvores"),
  uma: w("I2c", "uma"), montanha: w("I2c", "montanha"), caiu: w("I2c", "caiu"), mar: w("I2c", "mar"), umC: w("I2c", "Um"), sangue: w("I2c", "sangue"),
  umaD: w("I2d", "uma"), estrela: w("I2d", "estrela"), absinto: w("I2d", "Absinto"), umD: w("I2d", "Um"), aguas: w("I2d", "águas"), amargo: w("I2d", "amargo"),
  umE: w("I2e", "um"), sol: w("I2e", "sol"), lua: w("I2e", "lua"), estrelas: w("I2e", "estrelas"), apagou: w("I2e", "apagou"),
  um1: w("I2f", "Um", 1), um2: w("I2f", "Um", 2), um3: w("I2f", "Um", 3), reparou: w("I2f", "Reparou"),
  biblia: w("I2g", "Bíblia"), alarme: w("I2g", "alarme"), cidade: w("I2g", "cidade"), vigia: w("I2g", "vigia"), tocava: w("I2g", "tocava"), tempo: w("I2g", "tempo"), voce: w("I2g", "você"), escapar: w("I2g", "escapar"),
  destruir: w("I2h", "destruir"), naoH: w("I2h", "não"), avisa1: w("I2h", "avisa", 1), quem2: w("I2h", "Quem", 2), avisa2: w("I2h", "avisa", 2), quer2: w("I2h", "quer", 2), salvar: w("I2h", "salvar"),
  medo: w("M1", "medo"), apocalipse: w("M1", "Apocalipse"), escreve: w("M1", "Escreve"), sim: w("M1", "sim"), naoM: w("M1", "não"), fica: w("M1", "fica"), setima: w("M1", "sétima"), resposta: w("M1", "resposta"),
};
const M = M2_;

/** anjo pequeno numa nuvem, no alto à esquerda, tocando a trombeta da vez */
const AnjoToca: React.FC<{ id: string; a: number; de: number; ate: number; x?: number; y?: number }> = ({ id, a, de, ate, x = 330, y = 640 }) => (
  <g>
    <Nuvem2 x={x} y={y + 6} s={1.5} />
    <Anjo id={id} a={a} x={x} y={y} s={0.95} tk={a < ate + 0.3 ? k01(a, de - 0.25, de) : 1 - k01(a, ate + 0.3, ate + 0.7)} toque={[de, ate]} />
  </g>
);
/** o "1/3" que carimba no canto de cada praga */
const TercoCanto: React.FC<{ a: number; t: number; x?: number; y?: number }> = ({ a, t, x = 1690, y = 270 }) => (
  <g>
    <PopIn a={a} t={t} x={x} y={y} rot={-10}><Terco r={130} /></PopIn>
    <QuadroImpacto a={a} t={t + 0.08} x={x} y={y} r={200} />
  </g>
);
const rio = (x0: number, x1: number) => {
  const top: string[] = [], bot: string[] = [];
  for (let x = x0; x <= x1; x += 80) { top.push(`${x} ${858 + Math.sin(x / 260) * 18}`); bot.unshift(`${x} ${990 + Math.sin(x / 300 + 1) * 16}`); }
  return `M${top.join(" L")} L${bot.join(" L")} Z`;
};

/** abertura do item 2 (também é a cena de volta da pausa): a trombeta é AVISO, não é sentença */
export const cenaAviso = (a: number) => (
  <>
    <F n="muro" />
    <S_>
      <Ov a={a} x={380} y={1130} s={2.1} expr="fala" boca={boca(a, "I2a")} olho={a > M.aviso ? [14, -10] : [0, 0]} maoE={[-70, -80]} maoD={[96, -150]}
        objD={<g transform="rotate(-62)"><Trombeta c={150} />{a > T.I2a && a < M.aviso && <g transform="translate(164 0)"><Toque a={a} de={M.trombetaA} ate={M.aviso} s={0.6} /></g>}</g>} />
      <PopIn a={a} t={M.aviso - 0.06} x={1010} y={470} rot={-8}><Aviso r={200} /></PopIn>
      <QuadroImpacto a={a} t={M.aviso} x={1010} y={470} r={320} />
      <PopIn a={a} t={M.nao - 0.05} x={1520} y={470} rot={8}><g transform="scale(1.7)"><Martelo /></g></PopIn>
      <Em x={1520} y={470}><XV k={k01(a, M.sentenca, M.sentenca + 0.3)} r={170} sw={26} /></Em>
    </S_>
  </>
);

export const PLANOS2: Plano[] = [
  // 16 · "Dois: a trombeta é aviso. Não é sentença."
  { de: T.I2a - 0.02, cam: push(1.0, 1.05, 1000, 520), tremor: (a) => tremor(a, [M.aviso, M.sentenca], 14, 0.3), cena: cenaAviso },
  // 17 · "Primeira trombeta: granizo e fogo. Queimou um terço das árvores."
  {
    de: T.I2b - 0.1, cam: push(1.0, 1.05, 1000, 560),
    tremor: (a) => tremor(a, [M.fogo, M.fogo + 0.5, M.queimou], 12, 0.35),
    cena: (a) => (
      <>
        <F n="campo" />
        <S_>
          {Array.from({ length: 6 }, (_, i) => {
            const queima = i === 1 || i === 4, tq = M.queimou + (i === 4 ? 0.35 : 0), q = queima && a > tq + 0.55;
            return (
              <g key={i}>
                <Arvore2 id={`t17${i}`} x={500 + i * 232} y={930 + (i % 2) * 26} s={1.18} seed={i + 2} cor={q ? "#6f6259" : "#9dbb7c"} tronco={q ? "#4a3a30" : "#a37450"} />
                {queima && a > tq && a < tq + 1.3 && <g opacity={1 - k01(a, tq + 0.9, tq + 1.3)} transform={`translate(${500 + i * 232} ${770 + (i % 2) * 26})`}><Chama a={a} s={2.2 * pk(a, tq, 0.3)} /></g>}
                {q && <Em x={500 + i * 232} y={760 + (i % 2) * 26}><Fumaca a={a} de={tq + 0.5} alt={260} n={6} larg={30} cor="#b9b2ac" /></Em>}
              </g>
            );
          })}
          <ChuvaFogo a={a} de={M.granizo - 0.15} ate={M.queimou + 0.9} x0={420} x1={1800} chao={930} n={20} />
          <AnjoToca id="a17" a={a} de={T.I2b + 0.1} ate={M.granizo - 0.1} />
          <TercoCanto a={a} t={M.tercoB} />
        </S_>
      </>
    ),
  },
  // 18 · "Segunda: uma montanha em chamas caiu no mar. Um terço virou sangue."
  {
    de: T.I2c - 0.1, cam: push(1.0, 1.05, 1000, 580),
    tremor: (a) => tremor(a, [M.caiu + 0.3], 26, 0.55),
    cena: (a) => {
      const bate = M.caiu + 0.3;
      const [mx, my, k] = arco(a, M.uma - 0.1, bate, [2100, -260], [1180, 700], 60, Easing.in(Easing.quad));
      const verm = k01(a, M.umC, M.sangue + 0.3);
      return (
        <>
          <F n="mar" />
          <S_>
            {verm > 0 && <path d="M1290 574 q-30 44 0 88 q30 44 0 88 q-30 44 0 88 q30 44 0 88 q-30 44 0 88 q30 44 0 88 L1960 1100 L1960 574 Z" fill="#b8432e" opacity={0.78 * verm} />}
            {a > M.uma - 0.1 && <Em x={mx} y={a > bate ? my + 320 * k01(a, bate, bate + 0.9) : my} rot={-24 * (1 - k)} s={1.5} op={a > bate ? 1 - k01(a, bate + 0.3, bate + 0.9) : 1}><MontanhaFogo a={a} /></Em>}
            {a > bate && a < bate + 0.9 && <g opacity={1 - k01(a, bate + 0.4, bate + 0.9)}>
              {[-1, 1].map((l) => {
                const h = 190 * k01(a, bate, bate + 0.35), p = k01(a, bate, bate + 0.9);
                return (
                  <g key={l}>
                    <path d={`M${1180 + l * 60} 700 Q${1180 + l * 110} ${700 - h * 1.1} ${1180 + l * 300} ${700 - h} Q${1180 + l * 200} ${700 - h * 0.5} ${1180 + l * 210} 700 Z`} fill="#dff0f4" stroke={L} strokeWidth={4} strokeLinejoin="round" />
                    {[0, 1, 2, 3].map((j) => <circle key={j} cx={1180 + l * (120 + j * 95) * (0.3 + p)} cy={700 - (250 + j * 40) * Math.sin(Math.PI * Math.min(1, p * 1.1))} r={15 - j * 2.5} fill="#dff0f4" stroke={L} strokeWidth={4} />)}
                  </g>
                );
              })}
            </g>}
            <Impacto a={a} de={bate} x={1180} y={690} r={300} n={12} />
            <AnjoToca id="a18" a={a} de={T.I2c + 0.1} ate={M.uma - 0.1} y={650} />
            <TercoCanto a={a} t={M.umC + 0.2} x={640} y={840} />
          </S_>
        </>
      );
    },
  },
  // 19 · "Terceira: uma estrela chamada Absinto. Um terço das águas ficou amargo."
  {
    de: T.I2d - 0.1, cam: push(1.0, 1.05, 1000, 600),
    tremor: (a) => tremor(a, [M.absinto + 0.1], 20, 0.45),
    hud: () => <H>{ET("ABSINTO", M.absinto + 0.15, 1560, 620, 76, -3, COR.verm)}</H>,
    cena: (a) => {
      const bate = M.absinto + 0.1;
      const [ex, ey] = arco(a, M.umaD, bate, [520, -200], [1600, 900], 0, Easing.in(Easing.quad));
      const am = k01(a, M.umD, M.amargo + 0.2);
      return (
        <>
          <F n="rio" />
          <S_>
            <path d={rio(-20, 1940)} fill="#86b4c6" stroke={L} strokeWidth={4} strokeLinejoin="round" />
            {am > 0 && <path d={rio(1300, 1940)} fill="#8a9a58" opacity={am} />}
            <path d="M660 880 L660 980 M1300 870 L1300 975" stroke={L} strokeWidth={4} strokeDasharray="10 14" strokeLinecap="round" opacity={0.6} />
            {[150, 420, 800, 1080, 1460, 1720].map((x, i) => <path key={i} d={`M${x} ${918 + (i % 2) * 30} q16 -10 32 0 q16 10 32 0`} stroke={CREME} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.9} />)}
            {am > 0.5 && [1420, 1600, 1780].map((x, i) => <path key={i} d={`M${x} ${840 - 40 * ((a * 0.8 + i * 0.3) % 1)} q-14 -20 0 -40 q14 -20 0 -40`} stroke="#6f7f3f" strokeWidth={6} fill="none" strokeLinecap="round" opacity={(1 - ((a * 0.8 + i * 0.3) % 1)) * am} />)}
            {a > M.umaD && a < bate && <Em x={ex} y={ey} s={1.3}><EstrelaCadente r={70} cauda={380} /></Em>}
            <Impacto a={a} de={bate} x={1600} y={900} r={260} n={12} />
            <Ov a={a} x={330} y={840} s={1.55} expr={a > M.amargo ? "medo" : a > M.estrela ? "surpresa" : "feliz"} orelha={k01(a, M.amargo, M.amargo + 0.3)} olho={[18, a < bate ? -16 : 6]} reacao={a > M.amargo} />
            <AnjoToca id="a19" a={a} de={T.I2d + 0.1} ate={M.umaD - 0.1} x={1000} y={400} />
            <TercoCanto a={a} t={M.umD + 0.2} y={300} />
          </S_>
        </>
      );
    },
  },
  // 20 · "Quarta: um terço do sol, da lua e das estrelas se apagou."
  {
    de: T.I2e - 0.1, cam: push(1.0, 1.05, 960, 520),
    tremor: (a) => tremor(a, [M.apagou], 12, 0.3),
    cena: (a) => (
      <>
        <F n="ceuTarde" />
        <S_>
          <PopIn a={a} t={T.I2e + 0.05} x={420} y={520}><Astro tipo="sol" r={170} k={k01(a, M.sol - 0.05, M.sol + 0.3)} a={a} /></PopIn>
          <PopIn a={a} t={T.I2e + 0.2} x={980} y={520}><Astro tipo="lua" r={150} k={k01(a, M.lua - 0.05, M.lua + 0.3)} /></PopIn>
          {Array.from({ length: 6 }, (_, i) => (
            <PopIn key={i} a={a} t={T.I2e + 0.35 + i * 0.05} x={1400 + (i % 3) * 150} y={430 + Math.floor(i / 3) * 190 + (i % 2) * 20} rot={i * 20}>
              <Estrela5 r={62} apagada={(i === 1 || i === 3) && a > M.estrelas + 0.1} />
            </PopIn>
          ))}
          <Escuro k={0.28 * k01(a, M.apagou, M.apagou + 0.4)} />
        </S_>
      </>
    ),
  },
  // 21 · "Um terço. Um terço. Um terço. Reparou?"
  {
    de: T.I2f - 0.1, cam: (a) => camEntre(a, M.reparou - 0.1, M.reparou + 0.3, [1.0, 960, 540], [1.06, 960, 600], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.um1 + 0.1, M.um2 + 0.1, M.um3 + 0.1], 16, 0.3),
    cena: (a) => (
      <>
        <F n="ceuClaro" />
        <S_>
          <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.6} />
          {[M.um1, M.um2, M.um3].map((t, i) => (
            <g key={i}>
              <PopIn a={a} t={t} x={430 + i * 530} y={470} rot={[-6, 4, -3][i]}><Terco r={195} /></PopIn>
              <QuadroImpacto a={a} t={t + 0.1} x={430 + i * 530} y={470} r={290} />
            </g>
          ))}
          <Ov a={a} x={960} y={ir(a, M.reparou - 0.15, M.reparou + 0.2, 1700, 1330, Easing.out(Easing.back(1.4)))} s={2.0} expr="fala" boca={boca(a, "I2f")} incl={8} maoE={[-70, -80]} maoD={[104, -190]} />
          <PopIn a={a} t={M.reparou + 0.1} x={1300} y={800} rot={10}><Interroga s={1.6} /></PopIn>
        </S_>
      </>
    ),
  },
  // 22 · "Na Bíblia, trombeta era o alarme da cidade. O vigia tocava pra dar tempo de você escapar."
  {
    de: T.I2g - 0.1, cam: (a) => camEntre(a, M.tocava, M.tempo + 0.3, [1.5, 1180, 400], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    tremor: (a) => tremor(a, [M.alarme], 12, 0.3),
    cena: (a) => {
      const toca = (a > M.alarme - 0.1 && a < M.cidade + 0.7) || a > M.tocava - 0.1;
      const corre = k01(a, M.tempo - 0.2, M.escapar + 1.0);
      const sx = 60 + 1080 * corre, sy = 1070 - 200 * corre, ss = 1.7 - 0.8 * corre;
      return (
        <>
          <F n="muro" />
          <S_>
            <Ps id="vg" a={a} x={1180} y={496} s={0.92} {...VIGIA} expr={toca ? "olhos-fechados" : "espanto"} olho={toca ? [14, 0] : [-16, 0]}
              maoE={[-66, -128]} maoD={toca ? [38, -258] : [84, -180]}
              objD={<g transform={`rotate(${toca ? -12 : -50})`}><Shofar />{toca && <g transform="translate(150 -84) rotate(-70)"><Toque a={a} de={a < M.tocava - 0.1 ? M.alarme - 0.1 : M.tocava - 0.1} ate={a < M.tocava - 0.1 ? M.cidade + 0.7 : M.escapar + 1.2} s={0.9} /></g>}</g>} />
            {corre > 0 && corre < 0.98 && (
              <>
                <Ps id="mu22" a={a} x={sx + 190} y={sy - 16} s={ss * 0.95} {...MULHER} expr="espanto" olho={[18, 0]} maoE={[-90, -170]} maoD={[96, -190]} rot={6} />
                <Ov a={a} x={sx} y={sy} s={ss} expr="medo" olho={[18, -6]} passo={Math.sin(a * 16)} pulo={passo(a, 4) * 18} rot={8} maoE={[-96, -120]} maoD={[100, -150]} />
                <Poeira a={a} de={M.tempo - 0.1} x={sx - 120} y={sy} s={1.2} />
              </>
            )}
            <Brilhos a={a} pts={corre >= 0.98 ? [[1120, 800, 14], [1250, 760, 12]] : []} />
          </S_>
        </>
      );
    },
  },
  // 23 · "Quem quer te destruir não avisa."
  {
    de: T.I2h - 0.1, cam: push(1.0, 1.06, 1100, 600),
    cena: (a) => (
      <>
        <F n="campo" />
        <S_>
          <Escuro k={0.22} />
          <Em x={1420} y={ir(a, T.I2h, M.destruir + 0.2, 900, 640, Easing.out(Easing.cubic))} s={1.7}><Lobo olho={-5} /></Em>
          <Nuvem2 x={1420} y={900} s={2.6} cor="#8fae6a" />
          <Ov a={a} x={520} y={1060} s={1.9} expr="feliz" olho={[-14, 10]} maoE={[-70, -62]} maoD={[70, -62]} incl={-4} />
          <PopIn a={a} t={M.naoH} x={960} y={420} rot={-4}><g opacity={0.9}><path d="M-130 -60 L130 -60 L130 60 L-40 60 L-90 110 L-80 60 L-130 60 Z" fill={CREME} stroke={L} strokeWidth={5} strokeLinejoin="round" /><text x={0} y={22} textAnchor="middle" fontFamily="Lon" fontSize={80} fill={L}>…</text></g></PopIn>
        </S_>
      </>
    ),
  },
  // 24 · "Quem avisa… quer te salvar."
  {
    de: M.quem2 - 0.1, cam: (a) => camEntre(a, M.quer2 - 0.1, M.salvar + 0.4, [1.0, 960, 540], [1.08, 1040, 520]),
    tremor: (a) => tremor(a, [M.salvar], 16, 0.35),
    cena: (a) => {
      const sv = a > M.salvar - 0.03;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <Halo x={1120} y={470} r={sv ? 380 : 0} op={0.85} />
            <g transform={`translate(240 760) rotate(-20) scale(2.7)`}>
              <Trombeta c={200} />
              <g transform="translate(214 0)"><Toque a={a} de={M.quem2} ate={M.salvar + 1.2} cor="#edbd4f" s={0.7} /></g>
            </g>
            {sv && <g transform={`translate(1120 440) scale(${(2 - mola(a, M.salvar - 0.03, { damping: 9, stiffness: 240 })) * 5.2})`}><Cora /></g>}
            <QuadroImpacto a={a} t={M.salvar} x={1120} y={440} r={380} />
            <Ov a={a} x={1560} y={1150} s={2.1} ss={amassa(a, [M.salvar], 0.16)} expr={sv ? "ri" : "doce"} olho={[-16, -12]} maoE={sv ? [-110, -190] : [-70, -80]} maoD={sv ? [110, -190] : [70, -80]} pulo={sv ? Math.abs(Math.sin((a - M.salvar) * 6)) * 26 : 0} />
          </S_>
        </>
      );
    },
  },
  // 25 · "Você tem medo do Apocalipse? Escreve aqui: sim ou não. E fica, que a sétima vai mudar a sua resposta."
  {
    de: T.M1 - 0.12, cam: push(1.0, 1.05, 1000, 540),
    tremor: (a) => tremor(a, [M.sim, M.naoM], 12, 0.25),
    cena: (a) => {
      const fica = k01(a, M.fica - 0.1, M.fica + 0.3);
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <rect x={-100} y={-100} width={2200} height={1300} fill={CREME} opacity={0.45} />
            <Ov a={a} x={380} y={1150} s={2.15} expr="fala" boca={boca(a, "M1")} olho={a > M.escreve ? [16, 4] : [0, 0]} maoE={[-70, -80]} maoD={a > M.escreve ? [126, -120] : [100, -180]} />
            <g transform={`translate(${-60 * fica} ${40 * fica}) scale(${1 - 0.14 * fica})`}>
              <PopIn a={a} t={M.sim - 0.05} x={1000} y={400} rot={-5}><BalaoComentario txt="SIM" tam={170} /></PopIn>
              <PopIn a={a} t={M.naoM - 0.05} x={1500} y={640} rot={4}><BalaoComentario txt="NÃO" tam={170} /></PopIn>
            </g>
            {a > M.escreve && a < M.fica && <g transform={`translate(1050 ${800 + Math.sin(a * 8) * 14})`} stroke={L} strokeWidth={5} strokeLinejoin="round"><path d="M-26 -90 L26 -90 L26 0 L64 0 L0 76 L-64 0 L-26 0 Z" fill={VERM} /></g>}
            {a > M.setima - 0.1 && (
              <g>
                <Halo x={1560} y={250} r={230} op={0.9} />
                <PopIn a={a} t={M.setima - 0.1} x={1420} y={300} rot={-10}><g transform="rotate(-24) scale(1.5)"><Trombeta c={200} /></g></PopIn>
                <PopIn a={a} t={M.setima + 0.25} x={1790} y={190} rot={8}><Interroga s={1.4} /></PopIn>
              </g>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("7ª", M.setima, 1560, 420, 90, -4, COR.verm)}</H>,
  },
];
void Cora;
