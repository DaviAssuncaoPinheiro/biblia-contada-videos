// Planos do ep. 13 — final: Lázaro, Ana, Habacuque (calado, nunca ausente); "talvez você esteja no sábado" (o domingo chegando);
// manda pra quem ora há anos; EU QUERO, direct, segue.
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { Brilhos, camEntre, Em, Impacto, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, pk, PopIn, Silhueta } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { Bilhete } from "../10-oracao-que-deus-nao-ouve/elenco";
import { Escuro, F, Gloria, Ov, Plano, Ps, push, S_ } from "./comum";
import { ANA, DiaSemana, HABACUQUE, LAZARO, Moldura } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  lazaro: w("F1", "Lázaro"), ana: w("F1", "Ana"), habacuque: w("F1", "Habacuque"), deus: w("F1", "Deus"), calado: w("F1", "calado"), mas: w("F1", "Mas"), nunca: w("F1", "nunca"), ausente: w("F1", "ausente"),
  lembra: w("F2", "Lembra"), bilhete: w("F2", "bilhete"), talvez: w("F2", "Talvez"), sabado: w("F2", "sábado"), silencio: w("F2", "silêncio"), ausencia: w("F2", "ausência"), domingo: w("F2", "domingo"), chegando: w("F2", "chegando"),
  manda: w("F3", "Manda"), orando: w("F3", "orando"), anos: w("F3", "anos"), resposta: w("F3", "resposta"), sabe: w("F3", "sabe"), quem: w("F3", "quem", 2),
  quero: w("F4", "quero"), direct: w("F4", "direct"), segue: w("F4", "Segue"),
};
const M = M4_;
const RETRATOS = [LAZARO, ANA, HABACUQUE];

export const PLANOS4: Plano[] = [
  // ================================================================ FINAL
  // 54 · "Lázaro. Ana. Habacuque. Deus tava calado. Mas nunca tava ausente." — três retratos; a luz acende atrás de todos
  {
    de: T.F1 - 0.12, virada: true, cam: (a) => camEntre(a, T.F1, M.ausente + 0.8, [1.0, 960, 560], [1.06, 960, 520]),
    cena: (a) => {
      const ts = [M.lazaro, M.ana, M.habacuque];
      const luz = k01(a, M.nunca - 0.1, M.ausente + 0.3);
      const mudo = k01(a, M.calado - 0.2, M.calado + 0.2) * (1 - luz);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Escuro k={0.35 * mudo} cor="#2a2638" />
            {luz > 0 && <Gloria a={a} x={960} y={150} r={90 + 60 * luz} pulso={luz} />}
            {luz > 0 && <Brilho cx={960} cy={560} rx={900 * luz} ry={420} cor="#fff1c4" op={0.7 * luz} />}
            {RETRATOS.map((p, i) => (
              <PopIn key={i} a={a} t={ts[i] - 0.05} x={520 + i * 440} y={580} rot={[-5, 3, -3][i]} s={1.05}>
                <Moldura id={`f54${i}`} r={150}><Ps id={`p54${i}`} a={a} k={i} x={0} y={360} s={1.25} {...p} expr={luz > 0.5 ? "sorriso" : "calmo"} olho={[0, -6]} /></Moldura>
              </PopIn>
            ))}
            {mudo > 0.05 && <Em x={1660} y={300} s={mudo}><g><circle r={70} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={6} /><path d="M-30 -14 L-8 -14 L16 -36 L16 36 L-8 14 L-30 14 Z" fill={COR.tinta} /><path d="M-46 -46 L46 46" stroke={COR.verm} strokeWidth={10} strokeLinecap="round" /></g></Em>}
            <Brilhos a={a} pts={luz > 0.6 ? [[520, 380, 18], [960, 360, 20], [1400, 380, 18]] : []} />
          </S_>
        </>
      );
    },
  },
  // 55 · "Lembra do bilhete sem resposta? Talvez você esteja no sábado agora. O silêncio de Deus não é ausência. É domingo chegando." — a ovelha à noite com o bilhete; a folhinha vira DOMINGO; o sol entra e o bilhete fica dourado
  {
    de: T.F2 - 0.12, cam: (a) => camEntre(a, T.F2, M.chegando + 0.8, [1.08, 860, 600], [1.0, 960, 540]),
    cena: (a) => {
      const dom = a >= M.domingo - 0.15;
      const sol = ir(a, M.domingo - 0.1, M.chegando + 0.8, 0, 1, Easing.out(Easing.cubic));
      const vira = ir(a, M.domingo - 0.35, M.domingo - 0.1, 0, 1);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Escuro k={0.45 * (1 - sol)} cor="#1d2240" />
            {sol > 0 && <Brilho cx={1500} cy={360} rx={700 * sol} ry={600 * sol} cor="#ffe6a8" op={0.75 * sol} />}
            {sol > 0 && <g transform={`rotate(${a * 4} 1500 360)`} opacity={sol}><Raios cx={1500} cy={360} de={0} ate={360} n={36} r0={160} r1={900} op={0.3} achata={1} seed={13} /></g>}
            <Ov a={a} x={720} y={1070} s={1.5} expr={sol > 0.4 ? "doce" : "triste"} olho={sol > 0.4 ? [16, -18] : [0, 12]} maoE={sol > 0.4 ? [-70, -140] : [-60, -130]} maoD={[80 + 60 * sol, -170 - 130 * sol]}
              objD={<g transform={`translate(20 -30) scale(${0.75 + 0.35 * (1 - mola(a, M.bilhete - 0.1)) * k01(a, M.bilhete - 0.1, M.bilhete + 0.6)})`}><Bilhete s={0.75} rot={-8} dourado={sol > 0.5} brilho={sol} /></g>} />
            <Em x={1360} y={420} s={0.9} rot={4}>
              <g>
                <g transform={`scale(${mola(a, M.sabado - 0.2)})`}><DiaSemana dia={dom ? "DOMINGO" : "SÁBADO"} cor={dom ? COR.ouro : "#4f5a7a"} brilho={dom ? sol : 0} /></g>
                {vira > 0 && vira < 1 && <path d={`M-190 -120 L190 -120 L190 ${-120 + 300 * (1 - vira)} L-190 ${-120 + 300 * (1 - vira)} Z`} fill="#efe4cc" stroke={COR.tinta} strokeWidth={5} />}
              </g>
            </Em>
            <Brilhos a={a} pts={sol > 0.6 ? [[1200, 260, 20], [1560, 620, 16], [1120, 640, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 56 · "Manda esse vídeo pra quem tá orando há anos sem resposta. Você sabe quem é." — o aviãozinho voa até alguém que ora no escuro; a luz chega
  {
    de: T.F3 - 0.12, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const sai = M.manda + 0.15, chega = M.resposta + 0.1;
      const [px, py] = arco(a, sai, chega, [560, 640], [1360, 640], 260, Easing.inOut(Easing.cubic));
      const luz = k01(a, chega, chega + 0.6);
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Escuro k={0.3} cor="#1d2240" />
            {luz > 0 && <Brilho cx={1420} cy={720} rx={380 * luz} ry={440 * luz} cor="#fff1c4" op={0.7} />}
            <Em x={1420} y={1010} s={1.4}><Silhueta cor={luz > 0.5 ? "#7a6f80" : "#5a5260"} /></Em>
            {a > M.orando - 0.2 && <PopIn a={a} t={M.orando - 0.2} x={1420} y={330} s={0.85}><Bilhete s={1} rot={6} /></PopIn>}
            <Ov a={a} x={480} y={1070} s={1.4} expr={a > sai ? "doce" : "fala"} olho={[16, -6]} maoE={[-70, -140]} maoD={a > sai - 0.1 && a < sai + 0.4 ? [160, -260] : [90, -180]} objD={<g transform="translate(30 -40) scale(0.5)"><Celular /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, chega, [560, 640], [1360, 640], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > sai && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1360} y={700} r={110} />
            <Brilhos a={a} pts={a > M.sabe ? [[1300, 560, 18], [1540, 600, 16], [1420, 440, 14]] : []} />
          </S_>
        </>
      );
    },
  },
  // 57 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep. 8/12; fica até o fim
  {
    de: T.F4 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const livro = mola(a, M.segue - 0.05, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && a < M.segue && <Em x={960} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.9}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.direct - 0.1 && a < M.segue && <Em x={1500} y={300} rot={-14} s={0.9 * pk(a, M.direct - 0.1, 0.35)}><Aviao /></Em>}
          </S_>
          <S_ tinta={false}>
            {a > M.segue - 0.05 && <Em x={790} y={530}><g transform={`scale(${2 - livro})`}>
              <Navegador w={1120} h={720} src="ep8/site/home.png" vista={[300, 0, 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={1620} y={1070} s={1.35} pulo={a > M.segue ? Math.abs(Math.sin((a - M.segue) * 5)) * 30 : 0} expr="ri" olho={[-16, -10]}
              maoE={a > M.segue ? [-150, -280] : [-80, -150]} maoD={a > M.segue ? [140, -300 + Math.sin(a * 10) * 30] : [80, -150]} />
            <QuadroImpacto a={a} t={M.quero} x={960} y={430} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 16, 0.35),
  },
];
void M.deus; void M.mas; void M.talvez; void M.silencio; void M.ausencia; void M.anos; void M.quem;
