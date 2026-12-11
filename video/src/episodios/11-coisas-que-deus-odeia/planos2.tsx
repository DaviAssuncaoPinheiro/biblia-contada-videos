// Planos do ep. 11 — item 2 "língua mentirosa" (At 5:1-4), item 3 "mãos que derramam sangue inocente" (Gn 4:8-10; 1Jo 3:15),
// item 4 "coração que planeja o mal" (Et 5:14; 7:10; Pv 26:27) e "comenta o número".
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { camEntre, CarimboGrande, Em, Impacto, ir, MaoAberta, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Carneiro, Celular, Pedra, Pergaminho, PEDRO } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Pa } from "../06-miguel-vs-diabo/elenco";
import { Interroga, k01, Placa, PopIn, SacoDinheiro } from "../07-juizo-final/fx";
import { BalaoComentario, Moedas, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { CoracaoGrande, Raiva } from "../10-oracao-que-deus-nao-ouve/elenco";
import { Ate, ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { ABEL, ANANIAS, CAIM, Forca, FOFOQUEIRO, Gota, HAMA, MARDOQUEU } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M2_ = {
  dois: T.I2a, lingua: w("I2a", "língua"), mentirosa: w("I2a", "mentirosa."),
  naoB: T.I2b, mentira: w("I2b", "mentira"), grande: w("I2b", "grande."), dia: w("I2b", "dia"), to: w("I2b", "Tô"), chegando: w("I2b", "chegando."), ja: w("I2b", "Já"), paguei: w("I2b", "paguei."), nao2: w("I2b", "Não", 2), eu: w("I2b", "eu."),
  ananias: w("I2c", "Ananias"), vendeu: w("I2c", "vendeu"), terreno: w("I2c", "terreno,"), guardou: w("I2c", "guardou"), dinheiro: w("I2c", "dinheiro"), disseC: w("I2c", "disse"), entregado: w("I2c", "entregado"), tudo: w("I2c", "tudo."),
  pedro: w("I2d", "Pedro"), olhou: w("I2d", "olhou"), disseD: w("I2d", "disse:"), voce: w("I2d", "você"), mentiu: w("I2d", "mentiu"), homens: w("I2d", "homens."), mentiu2: w("I2d", "Mentiu", 2), deus: w("I2d", "Deus."),
  tres: T.I3a, maos: w("I3a", "mãos"), derramam: w("I3a", "derramam"), sangue: w("I3a", "sangue"), inocente: w("I3a", "inocente."),
  caim: w("I3b", "Caim"), matou: w("I3b", "matou"), irmao: w("I3b", "irmão."), eB: w("I3b", "E"), deusB: w("I3b", "Deus"), voz: w("I3b", "voz"), sangueB: w("I3b", "sangue"), clama: w("I3b", "clama"), terra: w("I3b", "terra."),
  joao: w("I3c", "João"), escreveu: w("I3c", "escreveu:"), quem: w("I3c", "quem"), odeia: w("I3c", "odeia"), irmaoC: w("I3c", "irmão"), assassino: w("I3c", "assassino."), primeira: w("I3c", "Primeira"),
  quatro: T.I4a, coracao: w("I4a", "coração"), planeja: w("I4a", "planeja"), mal: w("I4a", "mal."),
  hama: w("I4b", "Hamã"), odiava: w("I4b", "odiava"), mardoqueu: w("I4b", "Mardoqueu."), mandou: w("I4b", "mandou"), levantar: w("I4b", "levantar"), forca: w("I4b", "forca"), altissima: w("I4b", "altíssima"), pendurar: w("I4b", "pendurar"),
  fim: w("I4c", "fim,"), pendurado: w("I4c", "pendurado"), proprio: w("I4c", "próprio"), hamaC: w("I4c", "Hamã."), ester: w("I4c", "Ester"),
  quemD: T.I4d, cava: w("I4d", "cava"), cova: w("I4d", "cova"), outros: w("I4d", "outros,"), cai: w("I4d", "cai"), nela: w("I4d", "nela."), proverbios: w("I4d", "Provérbios"),
  m1: T.M1, viu: w("M1", "viu"), perto: w("M1", "perto?"), comenta: w("M1", "Comenta"), numero: w("M1", "número"), fica: w("M1", "fica,"), setima: w("M1", "sétima"), chegandoM: w("M1", "chegando."),
};
const M = M2_;

/** dedos cruzados (mão atrás das costas) */
const DedosCruzados: React.FC = () => (
  <g stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={20} rx={40} ry={34} fill={COR.pele} />
    <path d="M-14 0 L10 -70" strokeWidth={26} /><path d="M-14 0 L10 -70" stroke={COR.pele} strokeWidth={16} />
    <path d="M14 0 L-12 -66" strokeWidth={26} /><path d="M14 0 L-12 -66" stroke={COR.pele} strokeWidth={16} />
  </g>
);

/** cama com cobertor (a ovelha fica "dentro") */
const Cama: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <g strokeLinejoin="round">
    <rect x={-520} y={-260} width={60} height={300} rx={14} fill="#8a6440" stroke={COR.tinta} strokeWidth={6} />
    <rect x={-470} y={-120} width={960} height={110} rx={20} fill="#efe6d2" stroke={COR.tinta} strokeWidth={6} />
    <ellipse cx={-360} cy={-150} rx={110} ry={50} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={5} />
    {children}
    <path d="M-250 -170 C-100 -200 300 -190 480 -150 L490 -20 L-260 -20 Z" fill="#6f8ea6" stroke={COR.tinta} strokeWidth={6} />
    <path d="M-200 -120 L440 -110 M-180 -70 L450 -60" stroke="#5a7890" strokeWidth={6} />
    <rect x={-470} y={-10} width={960} height={40} fill="#7a5434" stroke={COR.tinta} strokeWidth={5} />
  </g>
);

/** vaso quebrado no chão */
const VasoQuebrado: React.FC = () => (
  <g stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round">
    <path d="M-60 0 L-40 -70 L-10 -40 L0 -90 L20 -40 L50 -66 L60 0 Z" fill="#c9784a" />
    <path d="M70 -10 L120 -30 L110 0 Z M-120 -6 L-80 -24 L-86 0 Z" fill="#c9784a" />
    <path d="M-30 -20 L30 -24" stroke="#8a4a2a" strokeWidth={4} />
  </g>
);

/** buraco no chão (cova) */
const Cova: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <g strokeLinejoin="round">
    <ellipse cx={0} cy={0} rx={w / 2 + 40} ry={60} fill="#8a6a48" stroke={COR.tinta} strokeWidth={6} />
    <ellipse cx={0} cy={6} rx={w / 2} ry={44} fill="#2e2630" stroke={COR.tinta} strokeWidth={6} />
  </g>
);

/** cena que abre o item 2 (também é a "volta" da pausa): sorriso, dedos cruzados atrás das costas */
export const cenaLingua = (a: number) => {
  return (
    <>
      <F n="ep7/vila" />
      <S_>
        <Ps id="fl16" a={a} x={760} y={1040} s={1.5} {...FOFOQUEIRO} expr="sorriso" boca={0.3} olho={[16, -4]} maoE={[-40, -60]} maoD={[90, -170]} />
        <Em x={590} y={860} s={1.4} rot={-12}><DedosCruzados /></Em>
        <Balao x={1290} y={360} texto={"PODE CONFIAR\nEM MIM!"} k={1} tam={66} cauda={[-180, 170]} />
        <CarimboGrande texto="MENTIRA" a={a} de={M.mentirosa} x={1300} y={640} rot={-10} s={0.7} />
        <PopIn a={a} t={M.dois} x={1640} y={720} s={0.85}><Selo n={2} r={110} rot={8} /></PopIn>
      </S_>
    </>
  );
};

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 — LÍNGUA MENTIROSA
  // 16 · "Dois: língua mentirosa."
  { de: T.I2a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560), cena: cenaLingua, tremor: (a) => tremor(a, [M.mentirosa], 14, 0.3) },
  // 17 · "Não é só a mentira grande. É a do dia a dia." — placa grande × plaquinha
  {
    de: M.naoB - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/lar" />
        <S_>
          <PopIn a={a} t={M.mentira} x={620} y={420} s={1.0} rot={-4}><Placa texto="MENTIRA GRANDE" tam={84} /></PopIn>
          <PopIn a={a} t={M.dia - 0.15} x={1380} y={560} s={1.0} rot={5}><Placa texto="A DO DIA A DIA" tam={50} cor={COR.verm} /></PopIn>
          <Ov a={a} x={1420} y={1070} s={1.3} expr={a > M.dia ? "sem-graca" : "surpresa"} suor={a > M.dia} olho={[-16, -12]} maoE={[-70, -140]} maoD={[70, -140]} />
        </S_>
      </>
    ),
  },
  // 18 · "Tô chegando. Já paguei. Não fui eu." — a ovelha na cama digitando; os balões vão saindo; carimbo MENTIRA
  {
    de: M.to - 0.25, cam: (a) => camEntre(a, M.to, M.eu + 0.6, [1.0, 960, 560], [1.08, 960, 520]),
    cena: (a) => {
      const hit = M.eu + 0.35;
      return (
        <>
          <F n="ep6/quarto" />
          <S_>
            <Em x={820} y={1000}>
              <Cama><Ov a={a} x={-250} y={-60} s={1.05} expr={a > hit ? "sem-graca" : "ri"} olho={[16, -6]} maoE={[-60, -150]} maoD={[90, -170]} objD={<g transform="translate(20 -30) scale(0.55)"><Celular /></g>} /></Cama>
            </Em>
            {a > M.nao2 && <Em x={1500} y={1010}><VasoQuebrado /></Em>}
            <Balao x={1240} y={260} texto="TÔ CHEGANDO!" k={mola(a, M.to - 0.05)} tam={58} cauda={[-200, 160]} rot={-3} />
            <Balao x={1500} y={460} texto="JÁ PAGUEI!" k={mola(a, M.ja - 0.05)} tam={58} cauda={[-300, 140]} rot={3} />
            <Balao x={1180} y={640} texto="NÃO FUI EU!" k={mola(a, M.nao2 - 0.05)} tam={58} cauda={[-180, 120]} rot={-2} />
            <CarimboGrande texto="MENTIRA" a={a} de={hit} x={1300} y={460} rot={-12} s={1.0} />
            <QuadroImpacto a={a} t={hit} x={1300} y={460} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.eu + 0.35], 16, 0.35),
  },
  // 19 · "Ananias vendeu um terreno, guardou parte do dinheiro e disse que tinha entregado tudo." — esconde moedas; entrega o saco
  {
    de: M.ananias - 0.15, cam: push(1.0, 1.06, 900, 560),
    cena: (a) => {
      const esconde = a > M.guardou - 0.1;
      const entrega = ir(a, M.disseC - 0.2, M.disseC + 0.4, 0, 1, Easing.inOut(Easing.cubic));
      const [mx, my] = arco(a, M.guardou - 0.1, M.guardou + 0.35, [760, 720], [540, 900], 120, Easing.out(Easing.quad));
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Ps id="pd19" a={a} k={2} x={1480} y={1040} s={1.3} {...PEDRO} expr="calmo" olho={[-16, -2]} maoE={[-60, -110]} maoD={[60, -110]} />
            <Ps id="an19" a={a} x={700 + entrega * 200} y={1040} s={1.4} {...ANANIAS} expr={a > M.disseC ? "sorriso" : esconde ? "medo" : "calmo"} olho={esconde && a < M.disseC ? [-18, 0] : [16, -4]}
              maoE={esconde ? [-120, -60] : [-60, -110]} maoD={[120 + entrega * 60, -170 + entrega * 90]} />
            <Em x={830 + entrega * 380} y={800 + entrega * 160} s={1.1}><SacoDinheiro /></Em>
            {esconde && <Em x={mx + entrega * 200} y={my} s={0.6}><Moedas n={4} /></Em>}
            {a > M.disseC && <PopIn a={a} t={M.entregado} x={1040} y={420} s={1}><Placa texto="É TUDO!" tam={70} /></PopIn>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ANANIAS", M.ananias, 700, 380, 70, -2)}<Carimbo texto="AT 5:1-2" de={q(M.vendeu)} /></H>,
  },
  // 20 · "Pedro olhou pra ele e disse: você não mentiu pra homens. Mentiu pra Deus." — Pedro aponta; luz no fim
  {
    de: M.pedro - 0.15, cam: (a) => camEntre(a, M.pedro, M.deus + 0.5, [1.0, 960, 560], [1.1, 900, 520]),
    cena: (a) => {
      const luz = k01(a, M.deus - 0.1, M.deus + 0.2);
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            {luz > 0 && <Gloria a={a} x={960} y={120} r={170 * luz} pulso={1 - luz} />}
            <Ps id="pd20" a={a} x={620} y={1060} s={1.6} {...PEDRO} expr="fala" boca={fala("I2d", a)} olho={[16, -2]} maoE={[-60, -110]} maoD={a > M.disseD ? [220, -250] : [70, -120]} dedoD={a > M.disseD} />
            <Ps id="an20" a={a} k={2} x={1400} y={1060} s={1.4} {...ANANIAS} expr={luz > 0 ? "espanto" : "medo"} olho={luz > 0 ? [-10, -18] : [-18, 2]} maoE={[-80, -160]} maoD={[80, -160]} />
            <QuadroImpacto a={a} t={M.deus} x={960} y={300} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.deus], 14, 0.35),
    hud: () => <H>{ET("MENTIU PRA DEUS", M.deus, 1400, 400, 70, 3, COR.verm)}<Carimbo texto="AT 5:4" de={q(M.olhou)} /></H>,
  },

  // ================================================================ ITEM 3 — MÃOS QUE DERRAMAM SANGUE INOCENTE
  // 21 · "Três: mãos que derramam sangue inocente." — mãos abertas, gotas vermelhas caem
  {
    de: T.I3a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => (
      <>
        <F n="ep9/breu" />
        <S_>
          <Em x={760} y={520} rot={-12}><MaoAberta s={4.5} /></Em>
          <Em x={1160} y={520} rot={12} espelho><MaoAberta s={4.5} /></Em>
          {[0, 1, 2, 3].map((i) => {
            const t0 = M.sangue - 0.1 + i * 0.35;
            if (a < t0) return null;
            const k = ir(a, t0, t0 + 0.55, 0, 1, Easing.in(Easing.quad));
            return <Em key={i} x={[790, 1130, 840, 1090][i]} y={660 + k * 360} s={0.9 - k * 0.2} op={k < 1 ? 1 : 0}><Gota /></Em>;
          })}
          {[0, 1, 2, 3].map((i) => <Impacto key={i} a={a} de={M.sangue + 0.45 + i * 0.35} x={[790, 1130, 840, 1090][i]} y={1020} r={50} n={6} />)}
          <PopIn a={a} t={M.tres} x={1640} y={300} s={0.85}><Selo n={3} r={110} rot={-6} /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("SANGUE INOCENTE", M.sangue, 960, 860, 72, -2, COR.verm)}</H>,
  },
  // 22 · "Caim matou o próprio irmão." — Caim ergue a pedra atrás de Abel; corte para o campo vazio
  {
    de: M.caim - 0.15, cam: (a) => camEntre(a, M.caim, M.matou, [1.0, 960, 560], [1.12, 900, 540]),
    cena: (a) => {
      const depois = a > M.matou + 0.05;
      const ergue = ir(a, M.caim + 0.1, M.matou, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep4/campo" style={depois ? { filter: "saturate(0.4) brightness(0.85)" } : undefined} />
          <S_>
            {!depois && <Ps id="ab22" a={a} k={2} x={1180} y={1040} s={1.3} {...ABEL} cajado expr="sorriso" olho={[16, -4]} maoE={[-60, -110]} maoD={[60, -110]} />}
            {depois && <path d="M1060 1030 L1330 990" stroke={COR.tinta} strokeWidth={12} strokeLinecap="round" />}
            {depois && <path d="M1060 1030 L1330 990" stroke="#8a6440" strokeWidth={6} strokeLinecap="round" />}
            <Em x={1480} y={1040} s={0.9} espelho={!depois}><Carneiro /></Em>
            <Ps id="cm22" a={a} x={depois ? 620 : 760} y={1040} s={1.35} {...CAIM} expr={depois ? "medo" : "calmo"} olho={depois ? [-14, -6] : [18, 2]}
              maoE={depois ? [-120, -220] : [-60, -110]} maoD={depois ? [100, -120] : [60 + ergue * 40, -120 - ergue * 230]} objD={!depois ? <g transform="translate(0 -20) scale(0.6)"><Pedra /></g> : undefined} />
            <QuadroImpacto a={a} t={M.matou + 0.05} x={960} y={540} r={500} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.matou + 0.05], 18, 0.4),
    hud: () => <H>{ET("CAIM", M.caim, 760, 360, 66, -2)}<Ate t={M.matou}>{ET("ABEL", M.caim + 0.3, 1180, 360, 60, 2)}</Ate></H>,
  },
  // 23 · "E Deus disse: a voz do sangue do teu irmão clama a mim desde a terra." — luz no céu; ondas vermelhas sobem do chão
  {
    de: M.eB - 0.1, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => (
      <>
        <F n="ep4/campo" style={{ filter: "saturate(0.4) brightness(0.85)" }} />
        <S_>
          <Gloria a={a} x={960} y={140} r={170} pulso={a > M.deusB ? 0.5 + 0.5 * Math.sin(a * 6) : 0} />
          {[M.sangueB, M.clama, M.terra - 0.3].map((t, i) => {
            if (a < t || a > t + 1.4) return null;
            const k = (a - t) / 1.4;
            return <ellipse key={i} cx={1180} cy={900 - k * 600} rx={120 + k * 200} ry={30 + k * 40} fill="none" stroke={COR.verm} strokeWidth={10 * (1 - k)} opacity={1 - k} />;
          })}
          <path d="M1060 1030 L1330 990" stroke={COR.tinta} strokeWidth={12} strokeLinecap="round" />
          <path d="M1060 1030 L1330 990" stroke="#8a6440" strokeWidth={6} strokeLinecap="round" />
          <Ps id="cm23" a={a} x={620} y={1040} s={1.4} {...CAIM} expr="medo" olho={[14, -18]} maoE={a > M.voz ? [-50, -300] : [-120, -200]} maoD={a > M.voz ? [50, -300] : [120, -200]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("CLAMA DESDE A TERRA", M.clama, 1300, 400, 62, 3, COR.verm)}<Carimbo texto="GN 4:10" de={q(M.deusB)} /></H>,
  },
  // 24 · "E João escreveu: quem odeia o seu irmão é assassino. 1 João 3:15."
  {
    de: T.I3c - 0.1, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_>
          <Em x={1060} y={500}><Pergaminho linhas={["QUEM ODEIA", "O SEU IRMÃO", "É ASSASSINO."]} mostra={ir(a, M.quem - 0.1, M.assassino + 0.4, 0, 1)} w={820} /></Em>
          {a > M.assassino + 0.3 && <path d="M820 612 L1310 606" stroke={COR.verm} strokeWidth={12} strokeLinecap="round" />}
          <Impacto a={a} de={M.assassino + 0.3} x={1060} y={600} r={120} />
          <Ov a={a} x={330} y={1080} s={1.25} expr={a > M.assassino ? "boquiaberta" : "surpresa"} olho={[18, -8]} maoE={[-60, -140]} maoD={[90, -160]} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.assassino + 0.3], 12, 0.3),
    hud: () => <H><Carimbo texto="1JO 3:15" de={q(M.escreveu)} /></H>,
  },

  // ================================================================ ITEM 4 — CORAÇÃO QUE PLANEJA O MAL
  // 25 · "Quatro: o coração que planeja o mal." — coração escuro com um plano preso
  {
    de: T.I4a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const bate = 1 + 0.06 * Math.max(0, Math.sin(a * 7.5)) ** 8;
      return (
        <>
          <F n="ep9/breu" />
          <S_>
            <Em x={900} y={560} s={1.1 * bate}><CoracaoGrande mancha={k01(a, M.coracao, M.planeja)} cor="#8e2a20" /></Em>
            {a > M.planeja - 0.1 && <PopIn a={a} t={M.planeja - 0.1} x={1060} y={420} s={1} rot={8}><Placa texto="PLANO" tam={66} cor={COR.verm} /></PopIn>}
            {a > M.mal && <Em x={700} y={340}><Raiva a={a} s={1.4} /></Em>}
            <PopIn a={a} t={M.quatro} x={1600} y={360} s={0.85}><Selo n={4} r={110} rot={8} /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PLANEJA O MAL", M.planeja, 900, 900, 70, -2, COR.verm)}</H>,
  },
  // 26 · "Hamã odiava Mardoqueu." — Hamã passa; Mardoqueu não se curva
  {
    de: M.hama - 0.15, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const odeia = a > M.odiava - 0.1;
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Ps id="md26" a={a} k={2} x={1380} y={1040} s={1.3} {...MARDOQUEU} expr="calmo" olho={[-16, -2]} maoE={[-60, -110]} maoD={[60, -110]} />
            <Ps id="hm26" a={a} x={ir(a, M.hama - 0.15, M.odiava, 420, 700)} y={1040} s={1.45} {...HAMA} expr={odeia ? "fala" : "calmo"} boca={odeia ? 0.25 : undefined} olho={[18, 0]}
              maoE={[-70, -110]} maoD={odeia ? [150, -200] : [70, -110]} dedoD={odeia} />
            {odeia && <Em x={640} y={560}><Raiva a={a} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("HAMÃ", M.hama, 640, 330, 70, -2)}{ET("MARDOQUEU", M.mardoqueu - 0.1, 1380, 380, 60, 2)}</H>,
  },
  // 27 · "E mandou levantar uma forca altíssima pra pendurar ele." — a forca sobe com a placa MARDOQUEU
  {
    de: M.mandou - 0.1, cam: (a) => camEntre(a, M.levantar, M.pendurar + 0.6, [1.0, 960, 600], [1.0, 960, 500]),
    cena: (a) => {
      const sobe = ir(a, M.levantar - 0.1, M.forca + 0.3, 0, 1, Easing.out(Easing.back(1.3)));
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <g transform={`translate(1180 1050) scale(1 ${Math.max(0.01, sobe)})`}><Forca h={860} nome="MARDOQUEU" /></g>
            <Impacto a={a} de={M.forca + 0.1} x={1180} y={1040} r={120} />
            <Ps id="hm27" a={a} x={560} y={1050} s={1.45} {...HAMA} expr="sorriso" olho={[18, -16]} maoE={[-70, -110]} maoD={a > M.mandou ? [200, -280] : [70, -110]} dedoD={a > M.mandou} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.forca + 0.1], 10, 0.3),
    hud: () => <H>{ET("FORCA ALTÍSSIMA", M.altissima, 520, 380, 66, -3, COR.verm)}<Carimbo texto="ET 5:14" de={q(M.forca)} /></H>,
  },
  // 28 · "No fim, quem foi pendurado nela foi o próprio Hamã. Ester 7:10." — a placa troca de nome; Hamã apavorado
  {
    de: T.I4c - 0.1, cam: (a) => camEntre(a, M.pendurado, M.hamaC + 0.5, [1.0, 960, 540], [1.12, 1100, 470]),
    cena: (a) => {
      const troca = ir(a, M.pendurado - 0.1, M.hamaC + 0.1, 0, 1);
      return (
        <>
          <F n="ep8/palacio" style={{ filter: "saturate(0.6)" }} />
          <S_>
            <g transform="translate(1180 1050)"><Forca h={860} nome="MARDOQUEU" nome2="HAMÃ" troca={troca} /></g>
            <Impacto a={a} de={M.hamaC} x={1190} y={570} r={120} />
            <Ps id="hm28" a={a} x={560} y={1050} s={1.45} {...HAMA} expr={troca > 0.5 ? "medo" : "surpresa"} olho={[18, -18]} maoE={[-120, -230]} maoD={[120, -230]} />
            <QuadroImpacto a={a} t={M.hamaC} x={1190} y={560} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.hamaC], 14, 0.35),
    hud: () => <H><Carimbo texto="ET 7:10" de={q(M.ester)} /></H>,
  },
  // 29 · "Quem cava a cova pros outros, cai nela. Provérbios 26." — cava, cava… e cai no buraco
  {
    de: T.I4d - 0.1, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const hit = M.nela + 0.15;
      const lt = congela(a, [hit], 4);
      const cavando = a < M.cai - 0.1;
      const pa = cavando ? Math.sin(a * 9) * 25 : -40;
      const [px, py, pr] = arco(lt, M.cai - 0.1, hit, [900, 930], [1060, 1150], 120, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.cava, M.cova], 0.12);
      return (
        <>
          <F n="ep4/campo" />
          <S_>
            <Em x={1080} y={930}><Cova /></Em>
            <PopIn a={a} t={M.outros - 0.2} x={1500} y={760} s={1} rot={4}><Placa texto="PROS OUTROS" tam={50} /></PopIn>
            <Ps id="cv29" a={a} x={cavando ? 900 : px} y={cavando ? 930 : py} s={1.3} ss={[sx, sy]} rot={cavando ? 0 : pr * 4} {...HAMA} expr={cavando ? "sorriso" : "espanto"} olho={cavando ? [16, 14] : [0, -20]}
              maoE={cavando ? [90, -150] : [-170, -300]} maoD={cavando ? [150, -110] : [170, -300]} objD={cavando ? <g transform={`rotate(${170 + pa})`}><Pa /></g> : undefined} />
            {a > hit && <path d="M880 930 C980 910 1180 910 1280 930" fill="none" stroke={COR.tinta} strokeWidth={6} />}
            <Impacto a={a} de={hit} x={1080} y={1000} r={140} />
            <QuadroImpacto a={a} t={hit} x={1080} y={960} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nela + 0.15], 18, 0.4),
    hud: () => <H>{ET("CAI NELA", M.cai, 700, 380, 76, -3, COR.verm)}<Carimbo texto="PV 26:27" de={q(M.proverbios)} /></H>,
  },
  // 30 · "Qual dessas você já viu de perto? Comenta o número aqui embaixo. E fica, que a sétima tá chegando."
  {
    de: T.M1 - 0.1, cam: (a) => camEntre(a, M.comenta - 0.1, M.comenta + 0.15, [1.1, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const kb = mola(a, M.comenta - 0.05, { damping: 9, stiffness: 260 });
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 430)`}><Raios cx={960} cy={430} de={0} ate={360} n={60} r0={300} r1={1100} op={0.4} achata={1} seed={6} /></g>
            {a > M.comenta - 0.05 && <Em x={900} y={400}><g transform={`scale(${2.3 - 1.3 * kb}) rotate(3)`}><BalaoComentario txt="Nº ?" tam={130} /></g></Em>}
            {a > M.setima - 0.1 && <Em x={1560} y={300}><g transform={`scale(${(2 - mola(a, M.setima - 0.1, { damping: 9, stiffness: 240 })) * (1 + 0.06 * Math.sin(a * 9))})`}><Selo n={7} r={120} rot={-8} cor={COR.verm} /></g></Em>}
            <PopIn a={a} t={M.chegandoM} x={1720} y={150} s={0.8}><Interroga /></PopIn>
            <QuadroImpacto a={a} t={M.comenta} x={900} y={400} r={380} />
            <Ov a={a} x={1500} y={1060} s={1.5} expr={a > M.comenta ? "ri" : "doce"} olho={[-16, -14]} maoE={a > M.comenta ? [-150, -60] : [-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.comenta], 16, 0.4),
  },
];
