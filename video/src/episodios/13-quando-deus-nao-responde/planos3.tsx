// Planos do ep. 13 — item 3 "o silêncio que dá vontade de gritar" (Habacuque 1:2; 2:1-3; 3:17-18)
// e item 4 "o mais pesado" (Jesus na cruz, Mt 27:45-46; Sl 22:1, 22:24; Mt 28:6).
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { acao, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { JESUS } from "../../estilo/personagens";
import { Nuvem } from "../../estilo/pecas";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, Notas, passo, Poeira } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { LivroGrande } from "../07-juizo-final/elenco";
import { k01, PopIn, Interroga, Visto } from "../07-juizo-final/fx";
import { Borracha } from "../08-o-que-deus-nao-pode/elenco";
import { LagrimaP } from "../12-jesus-ficou-bravo/elenco";
import { SeloItem } from "../12-jesus-ficou-bravo/planos1";
import { Escuro, F, Gloria, Ov, OndaVoz, Plano, Ps, push, S_ } from "./comum";
import { CoracaoLuz, Cruz, DiaSemana, FigueiraSeca, HABACUQUE, LinhoDobrado, PedraRedonda, Relogio, Tabua, VideiraSeca, SeloRef } from "./elenco";
import { AmeiasTorre, CHAO_Y, PEDRA_X, PEDRA_Y, TORRE_X, TORRE_Y } from "./cenas";
import { fala, T, palavra as w } from "./tempos";

export const M3_ = {
  gritar: w("I3a", "perguntar"),
  livro: w("I3b", "livro"), comeca: w("I3b", "começa"), reclamacao: w("I3b", "reclamação"), profeta: w("I3b", "profeta"), habacuque: w("I3b", "Habacuque"), gritou: w("I3b", "gritou"),
  ate: w("HB1", "Até"), quando: w("HB1", "quando"), senhor: w("HB1", "Senhor"), clamar: w("HB1", "clamar"), tu: w("HB1", "tu"), ouvir: w("HB1", "ouvir"),
  apagou: w("I3c", "apagou"), pergunta: w("I3c", "pergunta"), biblia: w("I3c", "Bíblia"), pra: w("I3c", "Pra"), pode: w("I3c", "pode"), perguntar: w("I3c", "perguntar"),
  subiu: w("I3d", "subiu"), torre: w("I3d", "torre"), esperar: w("I3d", "esperar"), deusD: w("I3d", "Deus"), respondeu: w("I3d", "respondeu"),
  demorar: w("D1", "demorar"), espera: w("D1", "espera"), porque: w("D1", "Porque"), certamente: w("D1", "certamente"), chegar: w("D1", "chegar"), naoD: w("D1", "Não"), atrasar: w("D1", "atrasar"),
  vcE: w("I3e", "você"), demora: w("I3e", "demora"), praDeus: w("I3e", "Pra", 2), deusE: w("I3e", "Deus"), horario: w("I3e", "horário"),
  livroF: w("I3f", "livro"), comecou: w("I3f", "começou"), ateF: w("I3f", "até"), termina: w("I3f", "termina"), ainda: w("I3f", "ainda"), figueira: w("I3f", "figueira"), floresca: w("I3f", "floresça"), eu: w("I3f", "eu"), alegrar: w("I3f", "alegrar"), senhorF: w("I3f", "Senhor"),
  nada: w("I3g", "Nada"), mudado: w("I3g", "mudado"), quem: w("I3g", "Quem"), mudou: w("I3g", "mudou"), ele: w("I3g", "ele"),
  quarto: w("I4a", "quarto"), pesado: w("I4a", "pesado"),
  sexta: w("I4b", "Sexta-feira"), meio: w("I4b", "meio-dia"), ceu: w("I4b", "céu"), escureceu: w("I4b", "escureceu"), tres: w("I4b", "Três"), horas: w("I4b", "horas"),
  jesusC: w("I4c", "Jesus"), pregado: w("I4c", "pregado"), cruz: w("I4c", "cruz"), gritouC: w("I4c", "gritou"),
  deus1: w("J2", "Deus"), deus2: w("J2", "Deus", 2), por: w("J2", "por"), desamparaste: w("J2", "desamparaste"),
  filho: w("I4d", "Filho"), pediu: w("I4d", "pediu"), resposta: w("I4d", "resposta"), ceuD: w("I4d", "céu"), calado: w("I4d", "calado"),
  abandonado: w("I4e", "abandonado"), jesusE: w("I4e", "Jesus"), primeiro: w("I4e", "primeiro"),
  grito: w("I4f", "grito"), salmo: w("I4f", "Salmo"), dois: w("I4f", "dois"), mesmo: w("I4f", "mesmo"), diz: w("I4f", "diz"),
  escondeu: w("I4g", "escondeu"), rosto: w("I4g", "rosto"), quandoG: w("I4g", "Quando"), gritouG: w("I4g", "gritou"), deusG: w("I4g", "Deus"), ouviu: w("I4g", "ouviu"),
  sextaH: w("I4h", "Sexta"), morreu: w("I4h", "morreu"), sabado: w("I4h", "Sábado"), silencio: w("I4h", "silêncio"), domingo: w("I4h", "domingo"),
  pedra: w("I4i", "pedra"), rolou: w("I4i", "rolou"), naoEsta: w("I4i", "não"), aqui: w("I4i", "aqui"), ressuscitou: w("I4i", "Ressuscitou"),
};
const M = M3_;

/** Jesus pregado na cruz; pé da cruz em (x, y) */
export const Crucificado: React.FC<{ a: number; x?: number; y?: number; s?: number; expr?: "triste" | "fala" | "olhos-fechados"; boca?: number; id: string; luz?: number }> = ({ a, x = 960, y = 747, s = 0.9, expr = "triste", boca, id, luz = 0 }) => (
  <Em x={x} y={y} s={s}>
    <g>
      {luz > 0 && <Brilho cx={0} cy={-560} rx={520 * luz} ry={560 * luz} cor="#fff1c4" op={0.7 * luz} />}
      <Cruz />
      <Ps id={id} a={a} x={0} y={-262} s={1} {...JESUS} marcas expr={expr} boca={boca} olho={expr === "fala" ? [0, -16] : [0, 10]} maoE={[-236, -262]} maoD={[236, -262]} />
    </g>
  </Em>
);

/** escurecer do céu ao meio-dia */
const ceuEscuro = (a: number) => k01(a, M.ceu, M.escureceu + 0.9) * 0.62;

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 3 · O SILÊNCIO QUE DÁ VONTADE DE GRITAR (Habacuque)
  // 36 · "Três: o silêncio de Deus não te proíbe de perguntar." — selo 3; a ovelha aperta os punhos
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const g = acao(a, M.gritar - 0.05, 0, 1, { prep: 0.25, dur: 0.12, recuo: 0.3 });
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <SeloItem a={a} t={T.I3a + 0.15} n={3} x={760} y={430} s={1.3} />
            <Ov a={a} x={1420} y={1080} s={1.5} expr={a > M.gritar - 0.1 ? "surpresa" : "nervosa"} boca={a > M.gritar - 0.1 ? 1.2 : undefined} olho={[0, -24]}
              maoE={[-90 - 40 * g, -170 - 80 * g]} maoD={[90 + 40 * g, -170 - 80 * g]} />
            <OndaVoz a={a} x={1420} y={760} ts={[M.gritar, M.gritar + 0.25]} r={200} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I3a + 0.15, M.gritar], 14, 0.35),
  },
  // 37 · "Tem um livro da Bíblia que começa com uma reclamação." — o livro de Habacuque abre: "ATÉ QUANDO?"
  {
    de: T.I3b - 0.12, cam: (a) => camEntre(a, T.I3b, M.reclamacao + 0.8, [1.0, 960, 560], [1.15, 1060, 540]),
    cena: (a) => {
      const abre = ir(a, M.livro - 0.1, M.livro + 0.4, 0, 1, Easing.out(Easing.back(1.4)));
      const escreve = k01(a, M.reclamacao - 0.1, M.reclamacao + 0.5);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}>
              <LivroGrande w={1000} h={540} abre={abre} titulo="HABACUQUE" capa="#4f6a5a"
                dir={<g><clipPath id="hbcl"><rect x={-220} y={-120} width={440 * escreve} height={240} /></clipPath><g clipPath="url(#hbcl)"><text x={0} y={-10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={86} fill={COR.verm}>ATÉ</text><text x={0} y={90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={86} fill={COR.verm}>QUANDO?</text></g></g>} />
            </Em>
          </S_>
        </>
      );
    },
  },
  // 38 · "O profeta Habacuque gritou: Até quando, Senhor, eu vou clamar… e tu não vais ouvir?" — nos telhados, o grito sobe e bate num céu calado
  {
    de: M.profeta - 0.15, cam: (a) => camEntre(a, M.profeta, M.ouvir + 0.6, [1.0, 960, 560], [1.12, 900, 480], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const g = acao(a, M.ate - 0.05, 0, 1, { prep: 0.2, dur: 0.15, recuo: 0.2 });
      return (
        <>
          <F n="ep7/telhados" />
          <S_>
            <Escuro k={0.18} cor="#3a3a52" />
            <Nuvem id="hb38" x0={360} x1={1560} yb={220} alt={120} seed={1331} fill="#cfc6b6" />
            <OndaVoz a={a} x={900} y={420} ts={[M.ate, M.senhor, M.clamar, M.ouvir]} r={180} />
            <Ps id="hb38" a={a} x={900} y={1090} s={1.7} {...HABACUQUE} expr={a > T.HB1 - 0.1 ? "fala" : "triste"} boca={a > T.HB1 - 0.1 ? 0.25 + 0.7 * fala("HB1", a) : undefined} olho={[0, -22]}
              maoE={[-140 - 40 * g, -300 - 60 * g]} maoD={[140 + 40 * g, -300 - 60 * g]} />
            {a > M.ouvir && <PopIn a={a} t={M.ouvir} x={1320} y={300} s={1.2} rot={8}><Interroga s={1.3} /></PopIn>}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ate, M.ouvir], 10, 0.3),
  },
  // 39 · "Deus não apagou essa pergunta da Bíblia. Pra você saber que pode perguntar." — a borracha chega perto e recua; a ovelha levanta a mão
  {
    de: T.I3c - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const vem = ir(a, T.I3c, M.apagou + 0.1, 0, 1, Easing.out(Easing.cubic));
      const volta = ir(a, M.apagou + 0.25, M.pergunta + 0.5, 0, 1, Easing.in(Easing.quad));
      const bx = 1700 - 420 * vem + 700 * volta;
      const ov = mola(a, M.pra - 0.1);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={860} y={540}>
              <LivroGrande w={1000} h={540} abre={1} titulo="HABACUQUE" capa="#4f6a5a" brilho={0.4 * k01(a, M.biblia, M.biblia + 0.4)}
                dir={<g><text x={0} y={-10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={86} fill={COR.verm}>ATÉ</text><text x={0} y={90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={86} fill={COR.verm}>QUANDO?</text></g>} />
            </Em>
            <Em x={bx} y={400 + 30 * Math.sin(a * 8) * vem * (1 - volta)} rot={-20} s={1.6}><Borracha /></Em>
            {a > M.apagou - 0.1 && a < M.pergunta + 0.4 && <Em x={1490} y={320}><g transform={`scale(${mola(a, M.apagou - 0.1)})`}><circle r={70} fill="none" stroke={COR.verm} strokeWidth={12} /><path d="M-50 -50 L50 50" stroke={COR.verm} strokeWidth={12} strokeLinecap="round" /></g></Em>}
            {a > M.pra - 0.1 && <Ov a={a} x={1600} y={1080 + 200 * (1 - ov)} s={1.4} expr="feliz" olho={[-16, -16]} maoE={[-70, -140]} maoD={[120, -330]}
              objD={a > M.pode ? <g transform="translate(20 -60)"><Interroga s={0.7} /></g> : undefined} />}
          </S_>
        </>
      );
    },
  },
  // 40 · "Habacuque subiu na torre de vigia pra esperar. E Deus respondeu:" — a torre; ele espera olhando o horizonte; a luz chega
  {
    de: T.I3d - 0.12, cam: (a) => camEntre(a, M.torre, M.respondeu + 0.5, [1.0, 960, 540], [1.25, 800, 450], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const sobe = ir(a, M.subiu - 0.1, M.torre + 0.5, 0, 1, Easing.inOut(Easing.cubic));
      const luz = k01(a, M.deusD - 0.2, M.respondeu + 0.3);
      return (
        <>
          <F n="ep13/torre" />
          <S_>
            {luz > 0 && <Gloria a={a} x={1300} y={240} r={120 * luz} pulso={luz} />}
            <Ps id="hb40" a={a} x={TORRE_X} y={TORRE_Y + 640 * (1 - sobe)} s={0.95} {...HABACUQUE} expr={luz > 0.4 ? "surpresa" : "calmo"} olho={[16, -14]}
              maoE={[-60, -140]} maoD={sobe > 0.95 && a < M.deusD ? [70, -310] : [60, -140]} rot={sobe < 1 ? passo(a, 3) * 3 : 0} />
            <AmeiasTorre />
          </S_>
        </>
      );
    },
  },
  // 41 · Deus: "Se demorar, espera. Porque certamente vai chegar. Não vai atrasar." — a luz fala; a tábua escreve; selo HC 2:3
  {
    de: T.D1 - 0.12, cam: push(1.25, 1.3, 800, 450, 830, 440),
    cena: (a) => {
      const escreve = ir(a, M.certamente, M.chegar + 0.4, 0, 1);
      return (
        <>
          <F n="ep13/torre" />
          <S_>
            <Gloria a={a} x={1300} y={240} r={120} pulso={fala("D1", a)} />
            <OndaVoz a={a} x={1300} y={240} ts={[M.demorar, M.espera, M.certamente, M.chegar, M.naoD, M.atrasar]} r={160} />
            <Ps id="hb41" a={a} x={TORRE_X} y={TORRE_Y} s={0.95} {...HABACUQUE} expr="surpresa" olho={[16, -16]} maoE={[-60, -140]} maoD={[60, -140]} />
            <AmeiasTorre />
            <PopIn a={a} t={M.porque - 0.2} x={1080} y={560} s={1.0} rot={-3}><Tabua txt="VAI CHEGAR" escreve={escreve} /></PopIn>
            {a > M.atrasar && <Em x={1330} y={640}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.atrasar))})`}><SeloRef txt="HC 2:3" r={110} rot={8} /></g></Em>}
            <Impacto a={a} de={M.atrasar} x={1330} y={640} r={110} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.atrasar], 10, 0.3),
  },
  // 42 · "Pra você, parece demora. Pra Deus, tá no horário." — o relógio da ovelha gira impaciente; o de Deus marca a hora certa
  {
    de: T.I3e - 0.12, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const deus = k01(a, M.praDeus - 0.15, M.praDeus + 0.2);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Em x={560} y={420} s={1 - 0.3 * deus}><Relogio h={(a * 3) % 12} m={(a * 36 * 60) % 60} r={150} /></Em>
            <Ov a={a} x={520} y={1070} s={1.35 - 0.2 * deus} expr="nervosa" suor olho={[0, -18]} maoE={[-90, -120]} maoD={[90, -120]} pulo={Math.abs(Math.sin(a * 9)) * 14} />
            {deus > 0 && (
              <Em x={1340} y={520} s={0.6 + 0.6 * mola(a, M.praDeus - 0.15)}>
                <g>
                  <Brilho cx={0} cy={0} rx={360} ry={360} cor="#fff1c4" op={0.8} />
                  <Relogio h={3} m={0} r={210} aro={COR.ouro} marca={3} />
                </g>
              </Em>
            )}
            {a > M.horario && <PopIn a={a} t={M.horario} x={1600} y={300} s={1.3}><Visto s={1.4} /></PopIn>}
          </S_>
        </>
      );
    },
  },
  // 43 · "E o livro que começou com até quando termina assim: ainda que a figueira não floresça… eu vou me alegrar no Senhor." — campo seco; ele canta
  {
    de: T.I3f - 0.12, cam: (a) => camEntre(a, T.I3f, M.senhorF + 0.6, [1.0, 960, 560], [1.08, 900, 560]),
    cena: (a) => {
      const canta = a > M.eu - 0.1;
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Escuro k={0.08} cor="#8a6a3a" />
            <PopIn a={a} t={M.figueira - 0.1} x={1420} y={940} s={1.3}><FigueiraSeca /></PopIn>
            <PopIn a={a} t={M.floresca - 0.1} x={1720} y={940} s={1.1}><VideiraSeca /></PopIn>
            {a > M.ateF - 0.1 && a < M.ainda && <PopIn a={a} t={M.ateF - 0.1} x={960} y={300} s={1} rot={-4}><g><path d="M-250 -60 L250 -66 L256 56 L-254 62 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={6} /><text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={76} fill={COR.verm}>ATÉ QUANDO?</text></g></PopIn>}
            <Ps id="hb43" a={a} x={760} y={1080} s={1.6} {...HABACUQUE} expr={canta ? "fala" : "calmo"} boca={canta ? 0.3 + 0.4 * Math.abs(Math.sin(a * 6)) : undefined} olho={canta ? [0, -20] : [16, -4]}
              maoE={canta ? [-150, -320] : [-60, -140]} maoD={canta ? [150, -320] : [60, -140]} />
            {canta && <Notas a={a} x={880} y={560} />}
            {canta && <Notas a={a + 0.4} x={600} y={600} />}
            {a > M.senhorF && <Em x={1220} y={420}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.senhorF))})`}><SeloRef txt="HC 3:17" r={110} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.senhorF} x={1220} y={420} r={110} />
          </S_>
        </>
      );
    },
  },
  // 44 · "Nada tinha mudado ainda. Quem mudou foi ele." — o campo seco igual; o coração dele acende
  {
    de: T.I3g - 0.12, cam: (a) => camEntre(a, M.quem - 0.2, M.ele + 0.6, [1.0, 960, 560], [1.3, 780, 480], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const k = k01(a, M.mudou - 0.1, M.mudou + 0.5);
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Escuro k={0.08} cor="#8a6a3a" />
            <Em x={1420} y={940} s={1.3}><FigueiraSeca /></Em>
            <Em x={1720} y={940} s={1.1}><VideiraSeca /></Em>
            {a > M.nada && a < M.quem && <Em x={1500} y={360}><g transform={`scale(${mola(a, M.nada)})`}><circle r={70} fill="none" stroke={COR.tinta} strokeWidth={8} /><path d="M-40 0 L40 0" stroke={COR.tinta} strokeWidth={10} strokeLinecap="round" /></g></Em>}
            {k > 0 && <Brilho cx={760} cy={720} rx={460 * k} ry={460 * k} cor="#fff1c4" op={0.6 * k} />}
            <Ps id="hb44" a={a} x={760} y={1080} s={1.6} {...HABACUQUE} expr={k > 0.4 ? "sorriso" : "calmo"} olho={[0, -6]} maoE={[-60, -140]} maoD={[60, -140]}
              frente={k > 0 ? <g transform="translate(0 -170)"><CoracaoLuz k={0.5 + 0.5 * k} /></g> : undefined} />
            <Brilhos a={a} pts={k > 0.6 ? [[640, 560, 16], [880, 540, 18], [760, 440, 14]] : []} />
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 4 · O MAIS PESADO (Jesus)
  // 45 · "E o quarto. O mais pesado." — o selo 4 cai pesado num papel escuro
  {
    de: T.I4a - 0.12, virada: true, cam: (a) => camEntre(a, T.I4a, M.pesado + 0.8, [1.0, 960, 540], [1.1, 960, 500]),
    cena: (a) => {
      const t = M.pesado - 0.05;
      return (
        <>
          <F n="ep7/golgota" />
          <S_>
            <Escuro k={0.45} cor="#1f1d2c" />
            <SeloItem a={a} t={M.quarto} n={4} x={960} y={500} s={1.5} />
            <Poeira a={a} de={t} x={960} y={720} s={1.6} />
            <QuadroImpacto a={a} t={t} x={960} y={500} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quarto, M.pesado], 22, 0.5),
  },
  // 46 · "Sexta-feira, meio-dia. O céu escureceu. Três horas." — o Gólgota; o céu apaga; o relógio corre de 12 a 3
  {
    de: T.I4b - 0.12, cam: (a) => camEntre(a, T.I4b, M.horas + 0.8, [1.0, 960, 540], [1.06, 960, 560]),
    cena: (a) => {
      const k = ceuEscuro(a);
      const h = 12 + 3 * ir(a, M.tres - 0.6, M.horas + 0.2, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep7/golgota" />
          <S_>
            <Escuro k={k} cor="#16142a" />
            <Crucificado a={a} id="j46" expr="triste" />
            <Em x={1600} y={300} s={0.75}><Relogio h={h} m={(h % 1) * 60} r={150} /></Em>
            <PopIn a={a} t={T.I4b + 0.05} x={320} y={560} s={0.6} rot={-6}><DiaSemana dia="SEXTA" /></PopIn>
          </S_>
        </>
      );
    },
  },
  // 47 · "E Jesus, pregado na cruz, gritou: Deus meu, Deus meu… por que me desamparaste?" — close; o grito sobe no escuro
  {
    de: T.I4c - 0.12, cam: (a) => camEntre(a, T.I4c, M.desamparaste + 1.0, [1.0, 960, 540], [1.6, 960, 330], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const g = a > T.J2 - 0.1;
      return (
        <>
          <F n="ep7/golgota" />
          <S_>
            <Escuro k={0.62} cor="#16142a" />
            <Crucificado a={a} id="j47" expr={g ? "fala" : "triste"} boca={g ? 0.3 + 0.6 * fala("J2", a) : undefined} />
            <OndaVoz a={a} x={960} y={215} ts={[M.deus1, M.deus2, M.por, M.desamparaste]} r={200} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.deus1, M.desamparaste], 10, 0.4),
  },
  // 48 · "O Filho de Deus pediu resposta. E o céu ficou calado." — plano aberto; a cruz pequena; o céu enorme e mudo
  {
    de: T.I4d - 0.12, cam: (a) => camEntre(a, T.I4d, M.calado + 0.8, [1.15, 960, 620], [1.0, 960, 540]),
    cena: (a) => (
      <>
        <F n="ep7/golgota" />
        <S_>
          <Escuro k={0.66} cor="#16142a" />
          <Crucificado a={a} id="j48" expr="olhos-fechados" />
          {a < M.calado && <OndaVoz a={a} x={960} y={220} ts={[M.pediu, M.resposta]} r={260} />}
          <Ov a={a} x={1380} y={1070} s={0.95} expr="triste" lagrima={k01(a, M.ceuD, M.calado + 0.4)} olho={[-16, -22]} maoE={[-70, -140]} maoD={[70, -140]} />
        </S_>
      </>
    ),
  },
  // 49 · "Se você já se sentiu abandonado por Deus… Jesus sentiu primeiro." — a ovelha sozinha à noite; Jesus (mãos marcadas) senta do lado
  {
    de: T.I4e - 0.12, cam: (a) => camEntre(a, T.I4e, M.primeiro + 0.6, [1.1, 820, 600], [1.0, 960, 560]),
    cena: (a) => {
      const vem = ir(a, M.jesusE - 0.3, M.primeiro + 0.1, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Escuro k={0.4} cor="#1d2240" />
            {vem > 0 && <Brilho cx={1080} cy={700} rx={420 * vem} ry={420 * vem} cor="#fff1c4" op={0.45} />}
            <Ov a={a} x={800} y={1070} s={1.45} expr="chora" lagrima={1} olho={[0, 12]} maoE={[-40, -110]} maoD={[40, -110]} />
            {vem > 0 && <Ps id="j49" a={a} x={1500 - 450 * vem} y={1090} s={1.45} {...JESUS} marcas expr="triste" olho={[-16, 10]} maoE={[-70 - 80 * vem, -130 - 40 * vem]} maoD={[60, -130]} frente={<LagrimaP k={k01(a, M.primeiro, M.primeiro + 0.6)} />} />}
          </S_>
        </>
      );
    },
  },
  // 50 · "Mas esse grito é o começo do Salmo vinte e dois. E o mesmo salmo diz:" — o livro de Salmos abre no 22
  {
    de: T.I4f - 0.12, cam: (a) => camEntre(a, T.I4f, M.diz + 0.4, [1.0, 960, 560], [1.12, 1080, 540]),
    cena: (a) => {
      const abre = ir(a, M.grito - 0.2, M.grito + 0.4, 0, 1, Easing.out(Easing.back(1.4)));
      const desce = k01(a, M.mesmo - 0.1, M.diz + 0.3);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}>
              <LivroGrande w={1000} h={540} abre={abre} titulo="SALMOS" capa="#3f4f7a"
                esq={<g><text x={0} y={-60} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill={COR.tinta}>22</text><text x={0} y={30} textAnchor="middle" fontFamily={FONTE.mao} fontSize={40} fill={COR.tinta}>"Deus meu, Deus meu…"</text></g>}
                dir={<g opacity={desce}><text x={0} y={-20} textAnchor="middle" fontFamily={FONTE.mao} fontSize={48} fill={COR.tinta}>versículo 24</text><path d="M-170 30 L170 26 M-170 80 L140 76" stroke={COR.tinta} strokeWidth={3} opacity={0.4} /></g>} />
            </Em>
            {a > M.dois && <Em x={1600} y={780}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.dois))})`}><SeloRef txt="SL 22:1" r={100} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.dois} x={1600} y={780} r={100} />
          </S_>
        </>
      );
    },
  },
  // 51 · "Ele não escondeu o rosto. Quando gritou, Deus ouviu." — a luz rompe o escuro sobre a cruz; selo SL 22:24
  {
    de: T.I4g - 0.12, cam: (a) => camEntre(a, T.I4g, M.ouviu + 0.8, [1.1, 960, 480], [1.0, 960, 540]),
    cena: (a) => {
      const luz = k01(a, M.escondeu, M.ouviu + 0.4);
      return (
        <>
          <F n="ep7/golgota" />
          <S_>
            <Escuro k={0.62 * (1 - luz * 0.75)} cor="#16142a" />
            {luz > 0 && <Gloria a={a} x={960} y={170} r={100 + 80 * luz} pulso={luz} />}
            <Crucificado a={a} id="j51" expr="olhos-fechados" luz={luz} />
            {a > M.ouviu && <Em x={1500} y={760}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.ouviu))})`}><SeloRef txt="SL 22:24" r={110} rot={8} /></g></Em>}
            <Impacto a={a} de={M.ouviu} x={1500} y={760} r={110} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ouviu], 10, 0.3),
  },
  // 52 · "Sexta, ele morreu. Sábado, silêncio. E no domingo…" — as páginas do calendário viram; o sábado é o túmulo fechado à noite
  {
    de: T.I4h - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const sab = a >= M.sabado - 0.1, dom = a >= M.domingo - 0.15;
      const luz = k01(a, M.domingo, M.domingo + 1.2);
      return (
        <>
          <F n={sab ? "ep13/tumuloNoite" : "ep7/golgota"} />
          <S_>
            {!sab && <Escuro k={0.62} cor="#16142a" />}
            {!sab && <Crucificado a={a} id="j52" expr="olhos-fechados" />}
            {sab && <Em x={PEDRA_X} y={PEDRA_Y}><PedraRedonda /></Em>}
            {dom && <Brilho cx={PEDRA_X} cy={PEDRA_Y} rx={300 * luz} ry={300 * luz} cor="#fff1c4" op={0.5 * luz} />}
            <Em x={460} y={420} s={0.95} rot={-4}>
              <g>
                <g transform={`scale(${mola(a, T.I4h)})`}><DiaSemana dia={dom ? "DOMINGO" : sab ? "SÁBADO" : "SEXTA"} cor={dom ? COR.ouro : sab ? "#4f5a7a" : COR.verm} brilho={dom ? luz : 0} /></g>
                {(Math.abs(a - (M.sabado - 0.1)) < 0.25 || Math.abs(a - (M.domingo - 0.15)) < 0.25) && <path d="M-190 -120 L190 -120 L190 100 L-190 100 Z" fill="#efe4cc" stroke={COR.tinta} strokeWidth={5} opacity={0.8} />}
              </g>
            </Em>
          </S_>
        </>
      );
    },
  },
  // 53 · "a pedra rolou. Ele não está aqui. Ressuscitou." — o jardim ao amanhecer; a pedra rola; o linho dobrado; Jesus de pé, com luz
  {
    de: T.I4i - 0.15, cam: (a) => camEntre(a, T.I4i, M.ressuscitou + 1.0, [1.1, PEDRA_X, 620], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const rola = ir(a, M.pedra - 0.1, M.rolou + 0.6, 0, 1, Easing.inOut(Easing.quad));
      const ressu = mola(a, M.ressuscitou - 0.1, { damping: 12, stiffness: 160 });
      return (
        <>
          <F n="ep13/jardim" />
          <S_>
            <Brilho cx={PEDRA_X} cy={PEDRA_Y + 40} rx={220 + 200 * rola} ry={220 + 160 * rola} cor="#fff1c4" op={0.75 * rola} />
            {a > M.aqui - 0.3 && <Em x={PEDRA_X} y={CHAO_Y - 4} s={0.7}><LinhoDobrado /></Em>}
            <Em x={PEDRA_X + 400 * rola} y={PEDRA_Y}><PedraRedonda rot={rola * 140} /></Em>
            <Poeira a={a} de={M.rolou} x={PEDRA_X + 200} y={CHAO_Y} />
            {a > M.ressuscitou - 0.1 && (
              <g opacity={Math.min(1, ressu * 1.5)}>
                <Ps id="j53" a={a} x={560} y={1080 + 60 * (1 - ressu)} s={1.6} {...JESUS} marcas brilho={0.35} expr="sorriso" olho={[16, -4]} maoE={[-150, -260]} maoD={[150, -260]} />
              </g>
            )}
            <CarimboGrande texto="RESSUSCITOU" a={a} de={M.ressuscitou + 0.25} x={1100} y={260} rot={-6} s={0.55} />
            <Brilhos a={a} pts={a > M.ressuscitou ? [[420, 520, 22], [720, 500, 20], [560, 360, 18], [PEDRA_X, 640, 16]] : []} />
            <QuadroImpacto a={a} t={M.ressuscitou + 0.25} x={1100} y={260} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.rolou, M.ressuscitou + 0.25], 16, 0.4),
  },
];
void M.comeca; void M.habacuque; void M.gritou; void M.quando; void M.tu; void M.perguntar; void M.esperar; void M.vcE; void M.demora; void M.deusE; void M.livroF; void M.comecou;
void M.termina; void M.alegrar; void M.mudado; void M.sexta; void M.meio; void M.jesusC; void M.pregado; void M.cruz; void M.gritouC; void M.filho; void M.abandonado; void M.salmo;
void M.rosto; void M.quandoG; void M.gritouG; void M.deusG; void M.sextaH; void M.morreu; void M.silencio; void M.naoEsta; void M.espera;
