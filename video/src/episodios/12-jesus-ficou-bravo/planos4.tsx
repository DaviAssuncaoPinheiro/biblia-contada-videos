// Planos do ep. 12 — final: a lista volta (em todas ele defendia alguém), ele fica bravo com quem fecha o caminho,
// "quem vem a mim, de jeito nenhum mando embora" (Jo 6:37), manda, EU QUERO, segue.
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { POVO } from "../06-miguel-vs-diabo/elenco";
import { k01, pk, PopIn, Silhueta } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Navegador } from "../08-o-que-deus-nao-pode/elenco";
import { Cancela } from "../10-oracao-que-deus-nao-ouve/elenco";
import { LIDER } from "../11-coisas-que-deus-odeia/elenco";
import { F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, CartaoVez, CRIANCA, Portao } from "./elenco";
import { Orante, Pergaminho4 } from "./planos1";
import { HomemMao } from "./planos2";
import { T, palavra as w } from "./tempos";

export const M4_ = {
  lista: w("F1", "lista?"), defendendo: w("F1", "defendendo"), quem1: w("F1", "Quem"), orar: w("F1", "orar."), homem: w("F1", "homem"), criancas: w("F1", "crianças."), quem2: w("F1", "Quem", 2), fora: w("F1", "fora."),
  chegar: w("F2", "chegar"), perto: w("F2", "perto."), ficou2: w("F2", "ficou", 2), fechava: w("F2", "fechava"), caminho: w("F2", "caminho."),
  disse: w("F3", "disse:"), quem: w("F3", "quem"), mim: w("F3", "mim,"), embora: w("F3", "embora."), joao: w("F3", "João"),
  alguem: w("F4", "alguém"), bravo: w("F4", "bravo"), manda: w("F4", "Manda"), pessoa: w("F4", "pessoa."),
  quero: w("F5", "quero,"), direct: w("F5", "direct."), segue: w("F5", "Segue"),
};
const M = M4_;
const CARTOES = ["QUEM ORAVA", "A MÃO SECA", "AS CRIANÇAS", "QUEM FICOU FORA"];

export const PLANOS4: Plano[] = [
  // ================================================================ FINAL
  // 43 · "Lembra da lista? Em todas, ele tava defendendo alguém." — o pergaminho volta; os 4 selos brilham
  {
    de: T.F1 - 0.12, virada: true, cam: (a) => camEntre(a, M.lista, M.defendendo + 0.8, [1.0, 960, 540], [1.06, 960, 540]),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <Pergaminho4 a={a} ts={[0, 1, 2, 3].map((i) => M.lista - 0.2 + i * 0.15)} brilha={a > M.defendendo ? [0, 1, 2, 3] : []} />
          {a > M.defendendo && <Brilhos a={a} pts={[[480, 470, 18], [800, 450, 18], [1120, 470, 18], [1440, 450, 18]]} />}
        </S_>
      </>
    ),
  },
  // 44 · "Quem vinha orar. O homem da mão seca. As crianças. Quem ficou do lado de fora." — 4 retratos, um por fala
  {
    de: M.quem1 - 0.15, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const ts = [M.quem1, M.homem - 0.1, M.criancas - 0.25, M.quem2 - 0.1];
      const ret = [
        <Orante key="o" a={a} x={0} y={100} s={0.45} id="or44" />,
        <HomemMao key="h" a={a} x={0} y={100} s={0.45} cura={1} expr="sorriso" id="hm44" />,
        <g key="c">{[0, 1].map((i) => <Ps key={i} id={`c44${i}`} a={a} k={i} x={-60 + i * 120} y={100} s={0.36} {...CRIANCA(i)} expr="sorriso" olho={[0, -10]} maoE={[-70, -200]} maoD={[70, -200]} />)}</g>,
        <g key="f"><g transform="translate(70 100) scale(0.26)"><Portao abre={0} /></g><Ps id="pv44" a={a} x={-60} y={100} s={0.42} {...POVO(1)} expr="triste" olho={[16, -6]} /></g>,
      ];
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            {[0, 1, 2, 3].map((i) => (
              <PopIn key={i} a={a} t={ts[i]} x={300 + i * 440} y={560 + (i % 2) * 30} rot={[-4, 3, -3, 4][i]} s={1.1}>
                <CartaoVez n={i + 1} txt={CARTOES[i]}>{ret[i]}</CartaoVez>
              </PopIn>
            ))}
          </S_>
        </>
      );
    },
  },
  // 45 · "Ele nunca ficou bravo com quem queria chegar perto. Ficou bravo com quem fechava o caminho." — a cancela no caminho; ele quebra
  {
    de: T.F2 - 0.12, cam: (a) => camEntre(a, M.ficou2 - 0.2, M.caminho + 0.6, [1.0, 960, 560], [1.08, 1100, 540]),
    cena: (a) => {
      const hit = M.fechava + 0.1;
      const anda = ir(a, T.F2, M.perto, 0, 1, Easing.out(Easing.cubic));
      const sobe = a < hit ? 0 : ir(a, hit, hit + 0.25, 0, 1, Easing.out(Easing.back(1.6)));
      const foge = ir(a, hit + 0.1, hit + 1.2, 0, 1, Easing.in(Easing.quad));
      const bravo = k01(a, M.ficou2 - 0.1, M.ficou2 + 0.3);
      const [sx, sy] = amassa(a, [hit], 0.25);
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            {sobe > 0 && <Brilho cx={1300} cy={720} rx={500 * sobe} ry={400} cor="#fff1c4" op={0.5 * sobe} />}
            <Em x={1060} y={900} rot={-80 * sobe}><Cancela baixa={1} comp={520} /></Em>
            <Ps id="ld45" a={a} x={1000 + foge * 900} y={1060} s={1.15} rot={foge * 10} {...LIDER(0)} expr={a > hit ? "medo" : "calmo"} olho={[-14, -8]} maoE={a > hit ? [-150, -300] : [-60, -120]} maoD={a > hit ? [150, -300] : [80, -180]} />
            <Ps id="j45" a={a} x={1600} y={1070} s={1.5} ss={[sx, sy]} {...JESUS} expr={bravo > 0.5 ? "fala" : "sorriso"} boca={bravo > 0.5 ? 0.2 : undefined} olho={[-16, 0]} frente={<Bravo k={bravo * (1 - k01(a, hit + 0.6, hit + 1.2))} />}
              maoE={a > hit - 0.2 ? [-220, -240] : [-150, -200]} maoD={[60, -120]} />
            <Ov a={a} x={300 + anda * 360} y={1080} s={1.3} expr={a > hit + 0.3 ? "feliz" : a > M.ficou2 ? "nervosa" : "doce"} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
            <QuadroImpacto a={a} t={hit} x={1060} y={820} r={260} />
            <Impacto a={a} de={hit} x={1060} y={860} r={160} n={10} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.fechava + 0.1], 22, 0.45),
  },
  // 46 · "E ele mesmo disse: quem vem a mim, eu de jeito nenhum mando embora. João 6:37." — o abraço
  {
    de: T.F3 - 0.12, cam: (a) => camEntre(a, M.quem, M.joao + 1.0, [1.0, 960, 560], [1.14, 960, 520]),
    cena: (a) => {
      const anda = ir(a, M.quem - 0.1, M.mim + 0.6, 0, 1, Easing.inOut(Easing.cubic));
      const abraca = mola(a, M.mim + 0.5);
      return (
        <>
          <F n="ep8/amanhecer" />
          <S_>
            <Gloria a={a} x={960} y={200} r={130 + 40 * abraca} />
            <Brilho cx={960} cy={720} rx={420 + 260 * abraca} ry={420} cor="#fff1c4" op={0.5 + 0.2 * abraca} />
            <Ps id="j46" a={a} x={1080} y={1030} s={1.6} {...JESUS} expr={abraca > 0.5 ? "olhos-fechados" : "sorriso"} olho={[-16, 4]}
              maoE={[-120 - 60 * (1 - abraca), -150 - 40 * (1 - abraca)]} maoD={[40 + 60 * (1 - abraca), -150 - 60 * (1 - abraca)]} atras />
            <Ov a={a} x={300 + anda * 600} y={1020} s={1.25} expr={abraca > 0.5 ? "doce" : "feliz"} olho={[16, -14]} maoE={[-70, -140]} maoD={abraca > 0.5 ? [120, -220] : [80, -150]} />
            <Brilhos a={a} pts={abraca > 0.6 ? [[820, 560, 20], [1160, 520, 18], [980, 440, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="JO 6:37" de={q(M.joao)} /></H>,
  },
  // 47 · "Conhece alguém que acha que Jesus tá bravo com ele? Manda esse vídeo agora pra essa pessoa." — o aviãozinho chega; a cara fechada vira sorriso
  {
    de: T.F4 - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const sai = M.manda + 0.2, chega = M.pessoa + 0.05;
      const [px, py] = arco(a, sai, chega, [560, 640], [1400, 640], 260, Easing.inOut(Easing.cubic));
      const muda = k01(a, chega, chega + 0.4);
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            {muda > 0 && <Brilho cx={1420} cy={720} rx={360 * muda} ry={420 * muda} cor="#fff1c4" op={0.6} />}
            <Em x={1420} y={1010} s={1.4}><Silhueta cor="#5a5260" /></Em>
            {a > M.bravo - 0.3 && (
              <PopIn a={a} t={M.bravo - 0.3} x={1420} y={330} s={1}>
                <g>
                  <circle cx={-120} cy={170} r={16} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={4} />
                  <circle cx={-90} cy={130} r={24} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={4} />
                  <defs><clipPath id="cl47"><ellipse cx={0} cy={0} rx={164} ry={124} /></clipPath></defs>
                  <ellipse cx={0} cy={0} rx={170} ry={130} fill="#fbf8f1" />
                  <g clipPath="url(#cl47)"><g transform="translate(0 300)"><Ps id="j47" a={a} x={0} y={0} s={1} {...JESUS} expr={muda > 0.5 ? "sorriso" : "calmo"} olho={[0, 2]} frente={<Bravo k={1 - muda} />} /></g></g>
                  <ellipse cx={0} cy={0} rx={170} ry={130} fill="none" stroke={COR.tinta} strokeWidth={6} />
                </g>
              </PopIn>
            )}
            <Ov a={a} x={480} y={1070} s={1.4} expr={a > sai ? "doce" : "fala"} olho={[16, -6]} maoE={[-70, -140]} maoD={a > sai - 0.1 && a < sai + 0.4 ? [160, -260] : [90, -180]} objD={<g transform="translate(30 -40) scale(0.5)"><Celular /></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, sai, chega, [560, 640], [1400, 640], 260, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={30} />}
            {a > sai && a < chega + 0.1 && <Em x={px} y={py} rot={-10} s={0.8}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1400} y={700} r={110} />
          </S_>
        </>
      );
    },
  },
  // 48 · "E se você comentou eu quero, olha o seu direct. Segue o Bíblia Contada." — igual ao final do ep8; fica até o fim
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
  },
];
void M.orar; void M.fora; void M.chegar; void M.disse; void M.embora; void M.alguem; void M.criancas; void M.homem;
