// Planos do ep. 10 — gancho (0–28 s) e item 1 "a oração de quem trata mal a esposa" (1Pe 3:7).
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Nuvem } from "../../estilo/pecas";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Lupa } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { Interroga, k01, PopIn } from "../07-juizo-final/fx";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { PEDRO, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Ate, ET, F, Gloria, H, ORA_O, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bilhete, Cadeado, Cancela, CasaNoite, ESPOSA, MARIDO, Raiva, RoloPaiNosso, Teto } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M1_ = {
  nao: w("H1", "No."), tem: w("H1", "There"), naoO: w("H1", "doesn't"), ouve: w("H1", "hear"), escrito: w("H1", "written:"), isaias: w("H1", "Isaiah"), dois: w("H1", "two."),
  imagina: w("H2", "imagine"), sobe: w("H2", "goes"), ceu: w("H2", "heaven."), so: w("H2", "Just"), pedir: w("H2", "ask."), esquece: w("H2", "Forget"),
  quatro: w("H3", "four"), naoH3: w("H3", "doesn't"), primeira: w("H3", "first"), voce: w("H3", "you"), trata: w("H3", "treat"), dentro: w("H3", "inside"), casa: w("H3", "home."),
  quarta: w("H4", "fourth"), escondida: w("H4", "hidden"), pai: w("H4", "Lord's"), vocePN: w("H4", "You"), reza: w("H4", "pray"), nem: w("H4", "even"), percebe: w("H4", "notice."),
  um: T.I1a, trataI: w("I1a", "who"), mal: w("I1a", "mistreats"), esposa: w("I1a", "wife."),
  pedro: w("I1b", "Peter"), maridos: w("I1b", "husbands:"), vivam: w("I1b", "live"), entendimento: w("I1b", "understanding."), deem: w("I1b", "Give"), honra: w("I1b", "honor,"),
  herdeira: w("I1b", "heir"), graca: w("I1b", "grace"), junto: w("I1b", "together"),
  termina: w("I1c", "ends"), para: w("I1c", "so"), oracoes: w("I1c", "prayers"), naoI: w("I1c", "won't"), impedidas: w("I1c", "hindered."),
  marido: w("I1d", "husband"), humilha: w("I1d", "humiliates"), depois: w("I1d", "then"), ora: w("I1d", "prays"), bonito: w("I1d", "beautifully"), culto: w("I1d", "church…"),
  oracaoD: w("I1d", "prayer"), trava: w("I1d", "stuck"), caminho: w("I1d", "way."),
  como: T.I1e, dorme: w("I1e", "sleeps"), lado: w("I1e", "next"), faz: w("I1e", "is"), parte: w("I1e", "part"), sua: w("I1e", "your"),
};
const M = M1_;

/** os 4 selos no pergaminho do gancho */
const SELOS: [number, number][] = [[480, 520], [800, 500], [1120, 520], [1440, 500]];

/** cena do casal em paz (último plano do item 1 — também é o quadro congelado da pausa) */
export const cenaCasalPaz = (a: number) => {
  const sobe = ir(a, M.faz - 0.2, M.sua + 0.4, 0, 1, Easing.inOut(Easing.cubic));
  return (
    <>
      <F n="ep8/lar" />
      <S_>
        <Brilho cx={960} cy={560} rx={620} ry={420} cor="#fff1c4" op={0.55} />
        <Ps id="mr16" a={a} x={800} y={1020} s={1.45} {...MARIDO} expr="sorriso" olho={[10, -4]} maoE={[-70, -110]} maoD={[120, -170]} />
        <Ps id="es16" a={a} k={2} x={1110} y={1020} s={1.4} {...ESPOSA} expr="sorriso" olho={[-10, -4]} maoE={[-110, -160]} maoD={[70, -110]} />
        <Em x={960} y={560 - sobe * 520} rot={-6 + Math.sin(a * 3) * 5} s={0.9}><Bilhete brilho={sobe} /></Em>
        <Brilhos a={a} pts={sobe > 0.3 ? [[880, 420 - sobe * 300, 22], [1050, 500 - sobe * 300, 18], [960, 300 - sobe * 300, 26]] : []} />
      </S_>
    </>
  );
};

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha enorme rezando de olhos fechados, "DOES GOD HEAR EVERY PRAYER?" já na tela; "NÃO" carimbado
  {
    de: 0, cam: (a) => camEntre(a, M.nao - 0.12, M.nao + 0.1, [1.28, 960, 470], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.nao;
      const [sx, sy] = amassa(a, [hit], 0.3);
      const depois = a > hit;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Ov a={a} x={960} y={1130} s={2.2} ss={[sx, sy]} expr={depois ? "boquiaberta" : "doce"} piscar={!depois} olho={depois ? [0, -10] : [0, 0]}
              maoE={depois ? [-130, -240] : ORA_O.maoE} maoD={depois ? [130, -240] : ORA_O.maoD} reacao={depois} boca={depois ? undefined : 0.15 + 0.25 * fala("H1", a)} />
            <CarimboGrande texto="NO" a={a} de={hit} x={960} y={330} rot={-7} s={1.1} />
            <QuadroImpacto a={a} t={hit} x={960} y={330} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nao], 22, 0.45),
    hud: () => <H>{ET("DOES GOD HEAR EVERY PRAYER?", -0.4, 960, 120, 84, -3)}</H>,
  },
  // 2 · "Tem oração que ele não ouve." — o bilhete sobe, uma nuvem escura cobre a luz e ele bate e cai (Is 59:2)
  {
    de: M.nao + 0.55, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => {
      const cobre = ir(a, M.naoO - 0.5, M.naoO, 0, 1, Easing.out(Easing.cubic));
      const bate = M.ouve + 0.05;
      const sobe = a < bate;
      const [bx, by, br] = sobe ? arco(a, M.tem - 0.1, bate, [1300, 820], [1010, 470], 80, Easing.out(Easing.quad)) : arco(a, bate, bate + 0.7, [1010, 470], [1180, 1000], 140, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={230} r={230} />
            <g transform={`translate(${(1 - cobre) * -1300} 0)`}>
              <Nuvem id="nv2" x0={420} x1={1500} yb={420} alt={190} seed={7} fill="#6b6878" />
            </g>
            <Em x={bx} y={by} rot={sobe ? -8 : br * 2} s={0.75}><Bilhete /></Em>
            <Impacto a={a} de={bate} x={1010} y={420} r={90} />
            <Ov a={a} x={1420} y={1040} s={1.35} expr={a > bate ? "surpresa" : "doce"} piscar={a < bate - 0.3} olho={[-14, -14]} {...(a > bate ? { maoE: [-70, -150] as [number, number], maoD: [60, -230] as [number, number] } : ORA_O)} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ouve + 0.05], 10, 0.3),
  },
  // 3 · "Tá escrito: Isaías 59:2" — livro abre na escrivaninha, carimbo na página
  {
    de: M.escrito - 0.45, cam: (a, de) => camEntre(a, de, M.dois + 0.6, [1.0, 960, 560], [1.16, 960, 520]),
    cena: (a) => {
      const de = M.escrito - 0.45;
      const abre = ir(a, de, de + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={980} h={520} abre={abre} titulo="ISAIAH" capa="#6b3a2a" brilho={0.6 * k01(a, M.isaias, M.isaias + 0.4)} esq={
              <g>{["YOUR INIQUITIES", "HAVE SEPARATED", "YOU AND YOUR GOD…", "…SO THAT HE", "WILL NOT HEAR."].map((l, i) => (
                <text key={i} x={0} y={-110 + i * 60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i >= 3 ? 44 : 40} fill={i >= 3 ? COR.verm : COR.tinta}>{l}</text>))}</g>} /></Em>
            {a > M.isaias && <Em x={1190} y={560} s={0.9}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.isaias))})`}><Selo n="59:2" r={130} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.isaias} x={1190} y={560} r={120} />
            <Ov a={a} x={330} y={1080} s={1.2} expr="surpresa" olho={[16, -6]} maoE={[-50, -130]} maoD={[90, -160]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.isaias], 12, 0.3),
    hud: () => <H><Carimbo texto="ISA 59:2" de={q(M.isaias)} /></H>,
  },
  // 4 · "Você imagina que toda oração sobe direto pro céu. É só pedir." — bilhetes sobem leves
  {
    de: T.H2 - 0.1, cam: (a) => camEntre(a, T.H2, M.esquece, [1.0, 960, 560], [1.08, 960, 500]),
    cena: (a) => {
      const ri = a > M.pedir - 0.1;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            {[0, 1, 2].map((i) => {
              const t0 = M.imagina + i * 0.85;
              if (a < t0) return null;
              const k = ir(a, t0, t0 + 2.6, 0, 1, Easing.inOut(Easing.quad));
              return <Em key={i} x={560 + i * 300 + Math.sin(a * 2 + i) * 30} y={860 - k * 820} rot={Math.sin(a * 3 + i) * 10} s={0.6} op={1 - Math.max(0, k - 0.8) * 5}><Bilhete /></Em>;
            })}
            <Brilhos a={a} pts={[[700, 260, 20], [1240, 200, 24], [980, 140, 18]]} />
            <Ov a={a} x={420} y={1040} s={1.5} expr={ri ? "ri" : "doce"} piscar={!ri} olho={[16, -14]} {...(ri ? { maoE: [-140, -250] as [number, number], maoD: [140, -250] as [number, number] } : ORA_O)} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("STRAIGHT TO HEAVEN?", M.sobe, 1450, 250, 60, 3)}</H>,
  },
  // 5 · "Esquece." — um teto de pedra desce, os bilhetes batem e caem
  {
    de: M.esquece - 0.06, cam: push(1.08, 1.0, 960, 500, 960, 540),
    cena: (a) => {
      const lt = congela(a, [M.esquece + 0.1], 5);
      const desce = ir(lt, M.esquece - 0.06, M.esquece + 0.1, -320, 0, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Em x={960} y={desce}><Teto racha={k01(a, M.esquece + 0.1, M.esquece + 0.5)} /></Em>
            {[0, 1, 2].map((i) => {
              const [x, y, r] = arco(lt, M.esquece + 0.1, M.esquece + 0.9 + i * 0.1, [600 + i * 330, 250], [700 + i * 260, 1000], 60, Easing.in(Easing.quad));
              return <Em key={i} x={x} y={y} rot={r * 3 + i * 40} s={0.6}><Bilhete /></Em>;
            })}
            <XErrado cx={960} cy={560} tam={460} de={q(M.esquece + 0.12)} />
            <Ov a={a} x={420} y={1040} s={1.5} expr="boquiaberta" olho={[16, -14]} maoE={[-140, -250]} maoD={[140, -250]} reacao />
            <QuadroImpacto a={a} t={M.esquece + 0.1} x={960} y={200} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.1], 24, 0.45),
    hud: () => <H>{ET("FORGET IT.", M.esquece + 0.1, 1460, 860, 96, -3, COR.verm)}</H>,
  },
  // 6 · "São quatro orações que Deus não ouve." — 4 selos no pergaminho
  {
    de: T.H3 - 0.05, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <path d="M240 330 L1680 316 L1690 740 L232 752 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
          <text x={960} y={410} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta}>PRAYERS GOD DOESN'T HEAR</text>
          {SELOS.map(([x, y], i) => {
            const t = M.quatro + 0.12 + i * 0.3;
            if (a < t) return null;
            const k = mola(a, q(t) / 30, { damping: 10, stiffness: 240 });
            return (
              <g key={i}>
                <Em x={x} y={y + 60}><g transform={`scale(${2 - k})`}><Selo n={i + 1} r={110} rot={[-8, 6, -4, 9][i]} /></g></Em>
                <Impacto a={a} de={t} x={x} y={y + 60} r={90} n={6} />
              </g>
            );
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("4 PRAYERS", M.quatro, 960, 170, 92, -2, COR.verm)}</H>,
  },
  // 7 · "E a primeira tem a ver com como você trata quem tá dentro da sua casa." — casa à noite, a câmera entra pela janela
  {
    de: M.primeira - 0.1, cam: (a) => camEntre(a, M.trata, M.casa + 0.5, [1.0, 960, 540], [1.3, 900, 600]),
    cena: (a) => (
      <>
        <F n="ep7/telhados" />
        <S_>
          <Em x={1040} y={1060} s={1.05}><CasaNoite a={a} /></Em>
          <PopIn a={a} t={M.primeira} x={430} y={330} s={0.9}><Selo n={1} r={110} rot={-8} /></PopIn>
          <Ov a={a} x={330} y={1090} s={1.3} expr={a > M.voce ? "sem-graca" : "doce"} suor={a > M.trata} olho={a > M.voce ? [0, 0] : [20, -14]} maoE={[-70, -140]} maoD={[60, -150]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("THE PEOPLE IN YOUR HOME", M.dentro - 0.2, 1240, 160, 62, 2)}</H>,
  },
  // 8 · "E a quarta tá escondida dentro do Pai Nosso." — rolo do Pai Nosso, lupa passando
  {
    de: T.H4 - 0.1, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const lx = ir(a, M.escondida, M.vocePN, 520, 1280, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={620} s={0.78}><RoloPaiNosso brilhoLinha={a > M.pai ? 3 : -1} /></Em>
            <PopIn a={a} t={M.quarta} x={1640} y={300} s={0.85}><Selo n={4} r={110} rot={8} /></PopIn>
            {a > M.escondida - 0.2 && <Em x={lx} y={640 + Math.sin(a * 4) * 20} s={0.8}><Lupa r={110} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("HIDDEN IN THE LORD'S PRAYER", M.escondida, 900, 160, 66, -2, COR.verm)}</H>,
  },
  // 9 · "Você reza ela… e nem percebe." — a ovelha reza de olhos fechados e abre um olho
  {
    de: M.vocePN - 0.1, cam: (a) => camEntre(a, M.vocePN, M.percebe + 0.4, [1.05, 960, 520], [1.18, 960, 470]),
    cena: (a) => {
      const abre = a > M.nem;
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Ov a={a} x={960} y={1130} s={2.2} expr={abre ? "surpresa" : "doce"} piscar={!abre} olho={abre ? [14, -16] : [0, 0]} {...ORA_O} boca={abre ? undefined : 0.15 + 0.3 * Math.abs(Math.sin(a * 11))} />
            <PopIn a={a} t={M.percebe} x={1350} y={360} s={1.1}><Interroga /></PopIn>
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 1 — TRATAR MAL A ESPOSA
  // 10 · "Um: a oração de quem trata mal a própria esposa."
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => {
      const bravo = a > M.trataI;
      const [sx, sy] = amassa(a, [M.mal], 0.2);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Ps id="mr10" a={a} x={760} y={1020} s={1.4} {...MARIDO} expr={bravo ? "fala" : "calmo"} boca={bravo ? 0.9 : undefined} olho={[14, 0]}
              maoE={[-70, -110]} maoD={bravo ? [190, -250] : [70, -110]} dedoD={bravo} />
            {bravo && <Em x={680} y={500}><Raiva a={a} /></Em>}
            <Ps id="es10" a={a} k={2} x={1180} y={1020} s={1.32} ss={bravo ? [1.04 * sx, 0.94 * sy] : [1, 1]} {...ESPOSA} expr={bravo ? "triste" : "calmo"} olho={[-12, 8]} maoE={[-50, -150]} maoD={[50, -150]} />
          </S_>
        </>
      );
    },
  },
  // 11 · "Pedro escreveu isso pros maridos:" — Pedro escrevendo
  {
    de: M.pedro - 0.15, cam: push(1.0, 1.08, 900, 560),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <Ps id="pd11" a={a} x={430} y={1060} s={1.3} {...PEDRO} expr="fala" boca={fala("I1b", a)} olho={[16, 4]} maoE={[-60, -120]} maoD={[120, -170]} />
          <Em x={1150} y={520}><Pergaminho linhas={["TO HUSBANDS:", "LIVE WITH UNDERSTANDING", "GIVE HER HONOR…"]} mostra={ir(a, M.pedro + 0.3, M.maridos + 0.6, 0, 1)} w={820} /></Em>
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="1 PET 3:7" de={q(M.maridos)} /></H>,
  },
  // 12 · "vivam com a sua esposa com entendimento. Deem honra a ela, porque ela é herdeira da graça junto com vocês."
  {
    de: M.vivam - 0.1, cam: (a) => camEntre(a, M.vivam, M.junto + 0.6, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => {
      const honra = a > M.honra - 0.1;
      const graca = k01(a, M.herdeira - 0.2, M.graca + 0.3);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            {graca > 0 && <Gloria a={a} x={960} y={200} r={170 * graca} />}
            {graca > 0 && <Brilho cx={960} cy={700} rx={700 * graca} ry={480 * graca} cor="#fff1c4" op={0.6} />}
            <Ps id="mr12" a={a} x={720} y={1020} s={1.4} {...MARIDO} ss={honra && a < M.herdeira ? [1, 0.95] : [1, 1]} expr={a > M.entendimento ? "sorriso" : "calmo"} olho={graca > 0.5 ? [8, -16] : [14, -2]}
              maoE={[-70, -110]} maoD={honra ? [180, -190] : [70, -110]} />
            <Ps id="es12" a={a} k={2} x={1200} y={1020} s={1.35} {...ESPOSA} expr={honra ? "sorriso" : "calmo"} olho={graca > 0.5 ? [-8, -16] : [-14, -2]} maoE={honra ? [-170, -190] : [-50, -120]} maoD={[60, -120]} />
          </S_>
        </>
      );
    },
    hud: () => (
      <H>
        <Ate t={M.deem - 0.1}>{ET("WITH UNDERSTANDING", M.entendimento - 0.3, 960, 380, 62)}</Ate>
        <Ate t={M.herdeira - 0.1}>{ET("GIVE HER HONOR", M.honra - 0.1, 960, 380, 66, 2)}</Ate>
        {ET("HEIR OF GRACE WITH YOU", M.herdeira, 960, 380, 64, -2, COR.verm)}
      </H>
    ),
  },
  // 13 · "E termina assim: para que as orações de vocês não sejam impedidas." — a cancela fecha na frente da oração
  {
    de: T.I1c - 0.1, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const fecha = ir(a, M.impedidas - 0.15, M.impedidas + 0.05, 0, 1, Easing.in(Easing.quad));
      const lt = congela(a, [M.impedidas + 0.05], 4);
      const y = Math.max(ir(lt, M.para - 0.2, M.impedidas + 0.1, 1000, 560, Easing.out(Easing.quad)), a > M.impedidas + 0.05 ? 700 : 0);
      const bate = a > M.impedidas + 0.05;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Gloria a={a} x={1120} y={170} r={170} />
            <Em x={620} y={560}><Cancela baixa={fecha} comp={900} /></Em>
            <Em x={1120 + (bate ? Math.sin(a * 50) * 8 * Math.max(0, 1 - (a - M.impedidas) * 2) : 0)} y={bate ? 690 : y} rot={bate ? 8 : -4} s={0.8}><Bilhete /></Em>
            <Impacto a={a} de={M.impedidas + 0.05} x={1120} y={600} r={100} />
            <QuadroImpacto a={a} t={M.impedidas + 0.05} x={1120} y={580} r={220} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.impedidas + 0.05], 16, 0.35),
    hud: () => <H>{ET("WON'T BE HINDERED", M.naoI - 0.1, 1240, 880, 66, -2, COR.verm)}<Carimbo texto="1 PET 3:7" de={q(M.termina)} /></H>,
  },
  // 14 · "O marido que humilha a esposa em casa" — o marido grita, ela encolhe
  {
    de: T.I1d - 0.1, cam: push(1.04, 1.12, 960, 580),
    cena: (a) => {
      const grita = a > M.humilha - 0.1;
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Ps id="mr14" a={a} x={820} y={1020} s={1.45} {...MARIDO} expr={grita ? "fala" : "calmo"} boca={grita ? 0.5 + 0.5 * Math.abs(Math.sin(a * 13)) : undefined} olho={[14, 0]}
              maoE={grita ? [-160, -230] : [-70, -110]} maoD={grita ? [190, -240] : [70, -110]} dedoD={grita} />
            {grita && <Em x={720} y={480}><Raiva a={a} /></Em>}
            <Ps id="es14" a={a} k={2} x={1240} y={1020} s={1.3} ss={grita ? [1.06, 0.9] : [1, 1]} {...ESPOSA} expr={grita ? "triste" : "calmo"} olho={[-10, 12]} maoE={[-30, -200]} maoD={[30, -200]} />
          </S_>
        </>
      );
    },
  },
  // 15 · "e depois ora bonito no culto… a oração dele trava no caminho." — no templo, o bilhete dourado sobe e trava com cadeado
  {
    de: M.depois - 0.1, cam: (a) => camEntre(a, M.oracaoD, M.trava + 0.4, [1.0, 960, 580], [1.12, 960, 460]),
    cena: (a) => {
      const sobe = ir(a, M.oracaoD - 0.2, M.trava, 0, 1, Easing.out(Easing.quad));
      const trava = a > M.trava;
      const treme = trava ? Math.sin(a * 55) * 10 * Math.max(0, 1 - (a - M.trava) * 1.6) : 0;
      return (
        <>
          <F n="ep9/templo" />
          <S_>
            <Ps id="mr15" a={a} x={960} y={1040} s={1.45} {...MARIDO} expr="olhos-fechados" olho={[0, -10]} maoE={[-160, -300]} maoD={[160, -300]} />
            <Brilhos a={a} pts={a > M.bonito - 0.2 ? [[760, 520, 22], [1160, 500, 20], [960, 420, 16]] : []} />
            {sobe > 0 && <Em x={960 + treme} y={620 - sobe * 340} rot={-6} s={0.85}><Bilhete dourado cadeado={trava ? Math.min(1, (a - M.trava) * 6) : 0} /></Em>}
            <Impacto a={a} de={M.trava} x={960} y={330} r={110} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.trava], 12, 0.3),
    hud: () => <H>{ET("STUCK ON THE WAY", M.trava, 1450, 440, 64, 3, COR.verm)}</H>,
  },
  // 16 · "Como você trata quem dorme do seu lado faz parte da sua oração." — casal em paz, a oração sobe livre
  {
    de: M.como - 0.1, cam: push(1.0, 1.08, 960, 540),
    cena: cenaCasalPaz,
    hud: () => <H>{ET("PART OF YOUR PRAYER", M.faz, 960, 380, 64, -2, COR.verm)}</H>,
  },
];

// reexporta para a pausa
export { Cadeado };
