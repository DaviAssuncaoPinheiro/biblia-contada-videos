// Planos do ep. 10 — item 2 "a oração com pecado guardado" (Sl 66:18; Sl 32:3-5; 1Jo 1:9) e "escreve: destrava".
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { NuvemTriste, Pedra } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { Ate, ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bau, Bilhete, BRIGA, Cadeado, CoracaoGrande, CoroaCabeca, DAVI } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M2_ = {
  dois: T.I2a, pecado: w("I2a", "pecado"), guardado: w("I2a", "guardado."),
  salmo: w("I2b", "Salmo"), se: w("I2b", "se"), guardadoB: w("I2b", "guardado"), coracao: w("I2b", "coração,"), senhor: w("I2b", "Senhor"), naoB: w("I2b", "não"), ouvido: w("I2b", "ouvido."),
  naoC: T.I2c, todo: w("I2c", "Todo"), tem: w("I2c", "tem."), esconder: w("I2c", "esconder"), continuar: w("I2c", "continuar."),
  davi: w("I2d", "Davi"), escreveu: w("I2d", "escreveu:"), calei: w("I2d", "calei"), pecadoD: w("I2d", "pecado,"), ossos: w("I2d", "ossos"), consumiam: w("I2d", "consumiam."),
  ai: T.I2e, abriu: w("I2e", "abriu"), boca: w("I2e", "boca."), confessei: w("I2e", "Confessei."), perdoaste: w("I2e", "perdoaste"), culpa: w("I2e", "culpa"),
  escondido: w("I2f", "escondido"), trava: w("I2f", "trava"), pecado2: w("I2f", "Pecado", 2), confessado: w("I2f", "confessado,"), perdoa: w("I2f", "perdoa."), primeira: w("I2f", "Primeira"),
  m1: T.M1, escreve: w("M1", "escreve"), destrava: w("M1", "destrava."),
};
const M = M2_;

/** cena de abertura do item 2 (também é a "volta" da pausa): baú trancado com a ovelha sentada na frente, nervosa */
export const cenaBau = (a: number) => {
  const vaza = 0.5 + 0.5 * Math.sin(a * 2.4);
  return (
    <>
      <F n="ep8/lar" />
      <S_>
        <Brilho cx={900} cy={760} rx={300} ry={160} cor="#3a2e40" op={0.35 + 0.2 * vaza} mult />
        <Em x={900} y={960} s={1.5}><Bau /></Em>
        <Ov a={a} x={1420} y={1060} s={1.45} expr="nervosa" suor olho={[-18, -6]} maoE={[-70, -140]} maoD={[60, -150]} />
      </S_>
    </>
  );
};

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 — PECADO GUARDADO
  // 24 · "Dois: a oração com pecado guardado." — baú trancado
  {
    de: T.I2a - 0.12, virada: true, cam: push(1.0, 1.1, 960, 600),
    cena: cenaBau,
  },
  // 25 · "Salmo 66: se eu tivesse guardado pecado no coração, o Senhor não me teria ouvido." — coração com mancha, cadeado
  {
    de: M.salmo - 0.1, cam: (a) => camEntre(a, M.salmo, M.ouvido + 0.5, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => {
      const mancha = ir(a, M.guardadoB - 0.1, M.coracao + 0.3, 0, 1, Easing.out(Easing.cubic));
      const tranca = a > M.naoB;
      const k = tranca ? mola(a, M.naoB, { damping: 10, stiffness: 240 }) : 0;
      return (
        <>
          <F n="ep8/ceuAberto" style={{ filter: `saturate(${1 - mancha * 0.4})` }} />
          <S_>
            <Em x={960} y={560} s={1.05}><CoracaoGrande mancha={mancha} /></Em>
            {tranca && <Em x={960} y={800}><g transform={`scale(${(2 - k) * 1.1})`}><Cadeado /></g></Em>}
            <Impacto a={a} de={M.naoB} x={960} y={780} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.naoB], 12, 0.3),
    hud: () => <H><Carimbo texto="SL 66:18" de={q(M.salmo)} /></H>,
  },
  // 26 · "Não é sobre ter pecado. Todo mundo tem. É sobre esconder e continuar." — todos seguram uma pedrinha; a ovelha esconde a dela
  {
    de: T.I2c - 0.1, cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const esconde = k01(a, M.esconder - 0.1, M.esconder + 0.3);
      const pedras = (i: number) => a > M.todo + i * 0.15;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            {[0, 1, 2].map((i) => (
              <Ps key={i} id={`br26${i}`} a={a} k={i} x={360 + i * 330} y={1000} s={1.1} {...BRIGA(i)} expr="calmo" olho={[0, 6]} maoE={[-70, -110]} maoD={[90, -170]}
                frente={pedras(i) ? <Em x={90} y={-170} s={0.42}><Pedra /></Em> : undefined} />
            ))}
            <Ov a={a} x={1500} y={1050} s={1.45} expr={esconde > 0.5 ? "sem-graca" : "nervosa"} olho={esconde > 0.5 ? [-20, -16] : [0, 8]}
              maoE={[-70, -140]} maoD={[ir(esconde, 0, 1, 80, 40), ir(esconde, 0, 1, -160, -60)]} objD={esconde < 0.6 ? <g transform="scale(0.5)"><Pedra /></g> : undefined} />
          </S_>
        </>
      );
    },
    hud: () => (
      <H>
        <Ate t={M.esconder - 0.1}>{ET("TODO MUNDO TEM", M.todo, 960, 380, 64)}</Ate>
        {ET("ESCONDER E CONTINUAR", M.esconder, 960, 380, 64, -2, COR.verm)}
      </H>
    ),
  },
  // 27 · "Davi conhecia isso. Ele escreveu: enquanto eu calei o meu pecado, os meus ossos se consumiam." — Davi curvado, pedra nas costas, nuvem
  {
    de: M.davi - 0.15, cam: (a) => camEntre(a, M.davi, M.consumiam + 0.5, [1.0, 960, 560], [1.12, 900, 600]),
    cena: (a) => {
      const peso = ir(a, M.calei - 0.1, M.consumiam, 0.3, 1.4, Easing.out(Easing.cubic));
      const curva = ir(a, M.calei, M.consumiam, 0, 1);
      return (
        <>
          <F n="ep6/quarto" style={{ filter: `saturate(${1 - curva * 0.6}) brightness(${1 - curva * 0.12})` }} />
          <S_>
            <Ps id="dv27" a={a} x={880} y={1030} s={1.45} ss={[1 + curva * 0.06, 1 - curva * 0.1]} {...DAVI} expr={curva > 0.3 ? "triste" : "calmo"} olho={[0, 12]}
              maoE={[-60, -140]} maoD={[60, -140]} frente={<CoroaCabeca />} />
            <Em x={980} y={560 + curva * 40} s={peso}><Pedra /></Em>
            {a > M.ossos - 0.3 && <Em x={880} y={240}><NuvemTriste a={a} k={k01(a, M.ossos - 0.3, M.ossos + 0.2)} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("OS OSSOS SE CONSUMIAM", M.ossos, 1420, 420, 58, 3)}<Carimbo texto="SL 32:3" de={q(M.escreveu)} /></H>,
  },
  // 28 · "Aí ele abriu a boca. Confessei. E tu perdoaste a culpa do meu pecado." — a pedra racha e cai, a luz volta
  {
    de: T.I2e - 0.1, cam: (a) => camEntre(a, M.confessei - 0.1, M.culpa + 0.5, [1.12, 900, 600], [1.0, 960, 540]),
    cena: (a) => {
      const cai = M.confessei + 0.1;
      const [px, py, pr] = arco(a, cai, cai + 0.6, [980, 600], [1400, 1000], 120, Easing.in(Easing.quad));
      const luz = k01(a, cai, M.perdoaste);
      const alivio = a > M.perdoaste - 0.1;
      const [sx, sy] = amassa(a, [cai], 0.25);
      return (
        <>
          <F n="ep6/quarto" style={{ filter: `saturate(${0.4 + 0.6 * luz}) brightness(${0.88 + 0.12 * luz})` }} />
          <S_>
            {luz > 0 && <Gloria a={a} x={880} y={170} r={180 * luz} />}
            {luz > 0 && <Brilho cx={880} cy={640} rx={520 * luz} ry={420 * luz} cor="#fff1c4" op={0.6} />}
            <Ps id="dv28" a={a} x={880} y={1030} s={1.45} ss={a < cai ? [1.06, 0.9] : [sx, sy]} {...DAVI} expr={alivio ? "choro-alegre" : a > M.abriu ? "fala" : "triste"} boca={a > M.abriu && !alivio ? fala("I2e", a) : undefined}
              olho={alivio ? [0, -16] : [0, 10]} maoE={alivio ? [-170, -300] : [-60, -140]} maoD={alivio ? [170, -300] : [60, -140]} frente={<CoroaCabeca />} />
            {a < cai + 0.7 && <Em x={a < cai ? 980 : px} y={a < cai ? 600 : py} rot={a < cai ? 0 : pr * 2} s={1.4}><Pedra /></Em>}
            <Impacto a={a} de={cai} x={980} y={600} r={150} />
            <Brilhos a={a} pts={alivio ? [[700, 420, 22], [1080, 380, 26], [880, 300, 18]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.confessei + 0.1], 14, 0.3),
    hud: () => <H>{ET("CONFESSEI", M.confessei, 1450, 440, 70, -3, COR.verm)}<Carimbo texto="SL 32:5" de={q(M.confessei)} /></H>,
  },
  // 29 · "Pecado escondido trava a oração. Pecado confessado, Deus perdoa. 1 João 1:9." — dois lados
  {
    de: T.I2f - 0.1, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const dir = k01(a, M.pecado2 - 0.2, M.pecado2 + 0.3);
      const sobe = ir(a, M.confessado, M.perdoa + 0.8, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <rect x={-40} y={-40} width={1000} height={1160} fill="#3a3440" opacity={0.55} />
            <path d="M960 -40 L960 1120" stroke={COR.tinta} strokeWidth={8} />
            {/* esquerda: escondido */}
            <Em x={480} y={880} s={1.1}><Bau /></Em>
            <Em x={480 + Math.sin(a * 40) * 5} y={440} rot={-6} s={0.8}><Bilhete cadeado={a > M.trava ? 1 : 0} /></Em>
            {/* direita: confessado */}
            {dir > 0 && <Brilho cx={1440} cy={500} rx={460 * dir} ry={460 * dir} cor="#fff1c4" op={0.8} />}
            {dir > 0 && <Ov a={a} x={1440} y={1060} s={1.35} expr="ri" olho={[0, -16]} maoE={[-140, -250]} maoD={[140, -250]} />}
            {dir > 0 && <Em x={1440} y={640 - sobe * 500} rot={Math.sin(a * 3) * 6} s={0.8}><Bilhete brilho={sobe} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => (
      <H>
        {ET("ESCONDIDO: TRAVA", M.escondido, 480, 380, 58, -2, COR.verm)}
        {ET("CONFESSADO: PERDÃO", M.confessado, 1440, 380, 58, 2)}
        <Carimbo texto="1JO 1:9" de={q(M.primeira)} />
      </H>
    ),
  },
  // 30 · "Se essa era pra você, escreve aqui: destrava."
  {
    de: T.M1 - 0.1, cam: (a) => camEntre(a, M.destrava - 0.1, M.destrava + 0.15, [1.1, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const kb = mola(a, M.destrava - 0.05, { damping: 9, stiffness: 260 });
      const abre = k01(a, M.destrava, M.destrava + 0.35);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 430)`}><Raios cx={960} cy={430} de={0} ate={360} n={60} r0={300} r1={1100} op={0.4} achata={1} seed={6} /></g>
            {a > M.destrava - 0.05 && <Em x={960} y={420}><g transform={`scale(${2.3 - 1.3 * kb}) rotate(3)`}><BalaoComentario txt="DESTRAVA" tam={130} /></g></Em>}
            <PopIn a={a} t={M.m1 + 0.2} x={480} y={720} s={1.1}><Cadeado aberto={abre} /></PopIn>
            <QuadroImpacto a={a} t={M.destrava} x={960} y={420} r={380} />
            <Ov a={a} x={1500} y={1060} s={1.5} expr={a > M.escreve ? "ri" : "doce"} olho={[-16, -14]} maoE={a > M.escreve ? [-150, -290] : [-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.destrava], 18, 0.4),
    hud: () => <H>{ET("ESCREVE AQUI 👇", M.escreve - 0.05, 640, 880, 62, 2, COR.verm)}</H>,
  },
];
