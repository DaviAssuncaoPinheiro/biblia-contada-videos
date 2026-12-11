// Planos do ep. 12 — final: "junta as quatro", ele não revidou (1Pe 2:23), a porta aberta, manda, EU QUERO, segue.
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, pk, PopIn, Silhueta } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { Cancela } from "../10-oracao-que-deus-nao-ouve/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { CartaoVez, Portao } from "./elenco";
import { ICONES, TITULOS4 } from "./planos1";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  junta: w("F1", "junta"), quatro: w("F1", "quatro."), templo: w("F1", "templo,"), sinagoga: w("F1", "sinagoga,"), criancas: w("F1", "crianças,"), religiosos: w("F1", "religiosos."),
  todas: w("F2", "todas,"), alguem: w("F2", "alguém"), atrapalhando: w("F2", "atrapalhando"), caminho: w("F2", "caminho"), deus: w("F2", "Deus."),
  bateram: w("F3", "bateram"), cuspiram: w("F3", "cuspiram"), pregaram: w("F3", "pregaram"), cruz: w("F3", "cruz…"), nao: w("F3", "não"), revidou: w("F3", "revidou."), primeira: w("F3", "Primeira"),
  nunca: w("F4", "nunca"), bravo: w("F4", "bravo"), ficou2: w("F4", "Ficou"), quem: w("F4", "quem"), fora: w("F4", "fora."), gente: w("F4", "Gente"), voce: w("F4", "você."),
  manda: T.F5, porta: w("F5", "porta"), fechada: w("F5", "fechada"), naoTa: w("F5", "Não"),
  quero: w("F6", "quero,"), direct: w("F6", "direct."), segue: w("F6", "Segue"),
};
const M = M4_;
const TS = () => [M.templo, M.sinagoga, M.criancas, M.religiosos];
const BARREIRAS = ["MERCADO", "REGRA", "AGORA NÃO", "PORTA FECHADA"];

export const PLANOS4: Plano[] = [
  // 41 · "Agora junta as quatro. O templo, a sinagoga, as crianças, os religiosos."
  {
    de: T.F1 - 0.12, virada: true, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          {[0, 1, 2, 3].map((i) => (
            <PopIn key={i} a={a} t={TS()[i] - 0.1} x={330 + i * 420} y={580 + (i % 2) * 30} rot={[-5, 4, -3, 6][i]}>
              <CartaoVez n={i + 1} txt={TITULOS4[i]}>{ICONES[i]}</CartaoVez>
            </PopIn>
          ))}
        </S_>
      </>
    ),
    hud: () => <H>{ET("JUNTA AS 4", M.junta, 960, 180, 90, -2, COR.verm)}</H>,
  },
  // 42 · "Em todas, alguém tava atrapalhando o caminho de outras pessoas até Deus." — 4 cancelas no caminho até a luz
  {
    de: T.F2 - 0.12, cam: (a) => camEntre(a, T.F2, M.deus + 0.5, [1.0, 960, 560], [1.06, 1000, 540]),
    cena: (a) => (
      <>
        <F n="ep8/estrada" />
        <S_>
          <Gloria a={a} x={1700} y={300} r={130} />
          {[0, 1, 2, 3].map((i) => {
            const baixa = k01(a, M.atrapalhando - 0.1 + i * 0.15, M.atrapalhando + 0.2 + i * 0.15);
            return (
              <g key={i}>
                <Em x={520 + i * 300} y={820 - i * 60} s={0.5}><Cancela baixa={baixa} comp={340} /></Em>
                {baixa > 0.5 && <g transform={`translate(${600 + i * 300} ${700 - i * 60}) rotate(${[-4, 3, -3, 4][i]})`}><rect x={-BARREIRAS[i].length * 15 - 18} y={-40} width={BARREIRAS[i].length * 30 + 36} height={58} rx={6} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={4} /><text x={0} y={4} textAnchor="middle" fontFamily="Lon" fontSize={44} fill={COR.verm}>{BARREIRAS[i]}</text></g>}
              </g>
            );
          })}
          <Ov a={a} x={300} y={1060} s={1.3} expr={a > M.atrapalhando + 0.4 ? "triste" : "doce"} olho={[16, -14]} maoE={[-70, -140]} maoD={[80, -150]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("ATRAPALHANDO O CAMINHO ATÉ DEUS", M.atrapalhando, 960, 200, 60, -2, COR.verm)}</H>,
  },
  // 43 · "E quando bateram nele, cuspiram nele…" — Jesus de olhos fechados, as sombras gritando ao redor
  {
    de: T.F3 - 0.12, cam: push(1.0, 1.1, 960, 560, 960, 520),
    cena: (a) => (
      <>
        <F n="ep7/pretorio" />
        <S_>
          {[0, 1, 2, 3].map((i) => <Em key={i} x={[300, 560, 1360, 1620][i]} y={1060 + (i % 2) * 10} s={1.25} rot={Math.sin(a * 8 + i) * 3}><Silhueta cor="#5a5260" /></Em>)}
          <Ps id="j43" a={a} x={960} y={1080} s={1.55} {...JESUS} expr="olhos-fechados" maoE={[-20, -150]} maoD={[20, -150]} />
          <Impacto a={a} de={M.bateram + 0.1} x={1060} y={500} r={90} />
          <Impacto a={a} de={M.cuspiram + 0.1} x={860} y={520} r={80} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.bateram + 0.1], 10, 0.25),
    hud: () => <H>{ET("BATERAM", M.bateram, 560, 300, 62, -3)}{ET("CUSPIRAM", M.cuspiram, 1360, 300, 62, 3)}</H>,
  },
  // 44 · "pregaram ele na cruz… ele não revidou. Primeira Pedro 2:23."
  {
    de: M.pregaram - 0.15, cam: (a) => camEntre(a, M.pregaram, M.revidou + 0.6, [1.0, 960, 560], [1.12, 960, 500]),
    cena: (a) => {
      const luz = k01(a, M.nao - 0.2, M.revidou + 0.3);
      return (
        <>
          <F n="ep5/cruz" />
          <S_>
            {luz > 0 && <g transform={`rotate(${a * 4} 960 380)`}><Raios cx={960} cy={380} de={0} ate={360} n={50} r0={200} r1={1100} op={0.35 * luz} achata={1} seed={9} /></g>}
            {luz > 0 && <Brilho cx={960} cy={420} rx={600 * luz} ry={500 * luz} cor="#fff1c4" op={0.5} />}
            <Ov a={a} x={1180} y={1060} s={1.2} expr={luz > 0.5 ? "chora" : "triste"} lagrima={luz > 0.5 ? 1 : 0} olho={[-16, -20]} maoE={[-16, -96]} maoD={[16, -96]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO REVIDOU", M.nao - 0.05, 560, 760, 76, -2, COR.verm)}<Carimbo texto="1PE 2:23" de={q(M.primeira)} /></H>,
  },
  // 45 · "Ele nunca ficou bravo por ele. Ficou bravo por quem tava do lado de fora. Gente como eu e você." — Jesus abre a porta; a ovelha entra
  {
    de: T.F4 - 0.12, cam: (a) => camEntre(a, T.F4, M.voce + 0.6, [1.0, 960, 560], [1.08, 960, 540]),
    cena: (a) => {
      const abre = k01(a, M.quem, M.fora + 0.2);
      const entra = ir(a, M.gente, M.voce + 0.5, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep4/portao" />
          <S_>
            <Brilho cx={960} cy={700} rx={260 + 500 * abre} ry={360 + 200 * abre} cor="#fff1c4" op={0.6 * abre} />
            <Em x={960} y={1000} s={1.1}><Portao abre={abre} /></Em>
            <Ps id="j45" a={a} x={1330} y={1070} s={1.4} {...JESUS} expr="sorriso" olho={[-16, 0]} maoE={[-200, -250]} maoD={[60, -120]} />
            <Ov a={a} x={300 + entra * 600} y={1080 - entra * 50} s={1.3 - entra * 0.25} expr={entra > 0.2 ? "feliz" : "triste"} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
            <Brilhos a={a} pts={abre > 0.6 ? [[820, 520, 20], [1100, 480, 18], [960, 380, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO POR ELE", M.nunca, 560, 200, 66, -3)}{ET("POR QUEM TAVA DO LADO DE FORA", M.quem - 0.1, 960, 330, 56, 2, COR.verm)}{ET("EU E VOCÊ", M.gente, 520, 560, 70, -2)}</H>,
  },
  // 46 · "Manda esse vídeo pra alguém que acha que a porta de Deus tá fechada pra ele. Não tá."
  {
    de: T.F5 - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const sai = T.F5 + 0.25, chega = M.fechada + 0.1;
      const [px, py] = arco(a, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Em x={1420} y={1010} s={1.4}><Silhueta cor="#5a5260" /></Em>
            <Ov a={a} x={480} y={1070} s={1.4} expr={a > sai ? "doce" : "fala"} olho={[16, -6]} maoE={[-70, -140]} maoD={a > sai - 0.1 && a < sai + 0.4 ? [160, -260] : [90, -180]} objD={<g transform="translate(30 -40) scale(0.5)"><Celular /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > sai && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1420} y={640} r={110} />
            <CarimboGrande texto="ABERTA" a={a} de={M.naoTa} x={1180} y={330} rot={-6} s={0.6} cor={COR.verm} />
            <QuadroImpacto a={a} t={M.naoTa} x={1180} y={330} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.naoTa], 14, 0.3),
    hud: () => <H>{ET("MANDA PRA ELE(A)", T.F5, 760, 200, 70, -3, COR.verm)}</H>,
  },
  // 47 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep8; fica até o fim
  {
    de: T.F6 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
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
    hud: (a) => <H>{a < M.segue && ET("OLHA O SEU DIRECT", M.direct - 0.2, 1460, 160, 60, 3)}</H>,
  },
];
