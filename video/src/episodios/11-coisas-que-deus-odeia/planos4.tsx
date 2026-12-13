// Planos do ep. 11 — final: "Deus odeia essas sete coisas, mas não odeia você" (Rm 5:8), manda, EU QUERO, segue.
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular, NuvemTriste } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, pk, Silhueta } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Navegador, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { CoracaoGrande } from "../10-oracao-que-deus-nao-ouve/elenco";
import { ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { PergaminhoSelos } from "./planos1";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  agora: T.F1, deus: w("F1", "Deus"), odeia: w("F1", "odeia"), sete: w("F1", "sete"), mas: w("F1", "Mas"), nao: w("F1", "não"), odeia2: w("F1", "odeia", 2), voce: w("F1", "você."),
  romanos: T.F2, deusF2: w("F2", "Deus"), prova: w("F2", "prova"), amor: w("F2", "amor"), cristo: w("F2", "Cristo"), morreu: w("F2", "morreu"), pecador: w("F2", "pecador."),
  ele: T.F3, odeiaF3: w("F3", "odeia"), pecado: w("F3", "pecado"), destroi: w("F3", "destrói"), ama: w("F3", "ama."),
  manda: T.F4, setima: w("F4", "sétima."), voceF4: w("F4", "Você"), sabe: w("F4", "sabe"),
  quero: w("F5", "quero,"), direct: w("F5", "direct."), segue: w("F5", "Segue"),
};
const M = M4_;

export const PLANOS4: Plano[] = [
  // 51 · "Agora presta atenção. Deus odeia essas sete coisas." — os 7 selos acendem em vermelho
  {
    de: T.F1 - 0.12, virada: true, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_><PergaminhoSelos a={a} t0={-10} titulo="AS 7 QUE DEUS ODEIA" acesos={a < M.deus ? 0 : Math.min(7, Math.floor((a - M.deus) / 0.2) + 1)} /></S_>
      </>
    ),
  },
  // 52 · "Mas ele não odeia você." — a luz desce sobre a ovelha; coração atrás
  {
    de: M.mas - 0.15, cam: (a) => camEntre(a, M.mas, M.voce + 0.6, [1.0, 960, 560], [1.12, 960, 520]),
    cena: (a) => {
      const luz = k01(a, M.nao - 0.2, M.voce + 0.2);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Brilho cx={960} cy={620} rx={300 + 500 * luz} ry={300 + 400 * luz} cor="#fff1c4" op={0.7} />
            <Gloria a={a} x={960} y={140} r={120 + 80 * luz} />
            <Em x={960} y={520} s={0.9 * (0.6 + 0.4 * luz)} op={luz}><CoracaoGrande brilho={luz} /></Em>
            <Ov a={a} x={960} y={1120} s={1.9} expr={luz > 0.6 ? "feliz" : "doce"} piscar={luz < 0.3} olho={[0, -18]} maoE={luz > 0.6 ? [-150, -260] : [-70, -130]} maoD={luz > 0.6 ? [150, -260] : [70, -130]} />
            <Brilhos a={a} pts={luz > 0.5 ? [[700, 400, 22], [1220, 360, 20], [1360, 600, 18], [560, 620, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 53 · "Romanos 5:8: Deus prova o seu amor por nós, porque Cristo morreu por nós quando a gente ainda era pecador." — a cruz, a luz
  {
    de: T.F2 - 0.1, cam: (a) => camEntre(a, T.F2, M.pecador + 0.6, [1.0, 960, 560], [1.1, 960, 500]),
    cena: (a) => {
      const luz = k01(a, M.cristo - 0.1, M.morreu + 0.3);
      return (
        <>
          <F n="ep5/cruz" />
          <S_>
            {luz > 0 && <g transform={`rotate(${a * 4} 960 380)`}><Raios cx={960} cy={380} de={0} ate={360} n={50} r0={200} r1={1100} op={0.35 * luz} achata={1} seed={9} /></g>}
            {luz > 0 && <Brilho cx={960} cy={420} rx={600 * luz} ry={500 * luz} cor="#fff1c4" op={0.55} />}
            <Impacto a={a} de={M.cristo} x={960} y={380} r={160} />
            <Ov a={a} x={1160} y={1060} s={1.2} expr={luz > 0.5 ? "chora" : "doce"} lagrima={luz > 0.5 ? 1 : 0} olho={[-16, -20]} maoE={[-16, -96]} maoD={[16, -96]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("AINDA PECADORES", M.pecador - 0.2, 560, 860, 66, -2, COR.verm)}<Carimbo texto="RM 5:8" de={q(M.romanos + 0.3)} /></H>,
  },
  // 54 · "Ele odeia o pecado porque o pecado destrói quem ele ama." — Jesus protege a ovelha; a nuvem "PECADO" recua
  {
    de: T.F3 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const recua = ir(a, M.destroi, M.ama + 0.5, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Em x={1480 + recua * 600} y={360 - recua * 100} s={2.2} op={1 - recua * 0.7}><NuvemTriste a={a} /></Em>
            <text x={1480 + recua * 600} y={300 - recua * 100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill="#fbf8f1" opacity={1 - recua}>PECADO</text>
            <Ps id="js54" a={a} x={760} y={1040} s={1.5} {...JESUS} expr={a > M.ama - 0.3 ? "sorriso" : "calmo"} olho={[18, 4]} maoE={[-70, -110]} maoD={[190, -150]} />
            <Ov a={a} x={1000} y={1070} s={1.15} expr={a > M.ama - 0.3 ? "feliz" : "nervosa"} olho={[-14, -16]} maoE={[-70, -130]} maoD={[70, -130]} />
            <Brilhos a={a} pts={a > M.ama - 0.3 ? [[880, 560, 20], [1040, 520, 18]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ODEIA O PECADO", M.odeiaF3, 1440, 560, 60, 2)}{ET("AMA VOCÊ", M.ama - 0.1, 900, 360, 76, -3, COR.verm)}</H>,
  },
  // 55 · "Manda esse vídeo pra quem precisa ouvir a sétima. Você sabe quem é." — o aviãozinho voa até a casa
  {
    de: T.F4 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const sai = T.F4 + 0.25, chega = M.setima + 0.1;
      const [px, py] = arco(a, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic));
      const pisca = a > M.sabe && a < M.sabe + 0.5;
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Em x={1420} y={1010} s={1.4}><Silhueta cor="#5a5260" /></Em>
            <Ov a={a} x={480} y={1070} s={1.4} expr={pisca ? "ri" : a > sai ? "doce" : "fala"} piscar={pisca} olho={[16, -6]} maoE={[-70, -140]} maoD={a > sai - 0.1 && a < sai + 0.4 ? [160, -260] : [90, -180]} objD={<g transform="translate(30 -40) scale(0.5)"><Celular /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, chega, [520, 640], [1420, 540], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > sai && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1420} y={640} r={110} />
            {a > chega && <Em x={1420} y={740} s={0.75}><g opacity={k01(a, chega, chega + 0.4)}><Selo n={7} r={110} rot={-6} cor={COR.verm} /></g></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA ELE(A)", T.F4, 960, 200, 70, -3, COR.verm)}{ET("VOCÊ SABE QUEM É", M.voceF4, 1420, 420, 54, 3)}</H>,
  },
  // 56 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep8; fica até o fim
  {
    de: T.F5 - 0.1, cam: (a) => camEntre(a, M.segue - 0.2, M.segue + 0.6, [1.0, 960, 540], [1.04, 960, 560]),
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
