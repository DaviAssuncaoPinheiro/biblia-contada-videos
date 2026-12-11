// Planos do ep. 13 — gancho (0–25 s) e item 1 "o silêncio que parece atraso" (Lázaro, Jo 11:1-44).
// Regras: uma ideia por tela, objeto principal grande e central, nada de etiqueta repetindo a faixa de apoio.
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE, XErrado } from "../../estilo/tintaPapel";
import { acao, amassa, arco, congela, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { DISCIPULO, JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, IconeHospital, Impacto, ir, mola, passo, Poeira, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Ampulheta } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { k01, PopIn, Interroga } from "../07-juizo-final/fx";
import { Folhinha, IcCoracao } from "../08-o-que-deus-nao-pode/elenco";
import { Bilhete, BolhaPensa } from "../10-oracao-que-deus-nao-ouve/elenco";
import { LagrimaP } from "../12-jesus-ficou-bravo/elenco";
import { Pergaminho4, SeloItem } from "../12-jesus-ficou-bravo/planos1";
import { ET, Escuro, F, H, Ov, OndaVoz, ORA_O, Plano, Ps, push, S_ } from "./comum";
import { BalaoMudo, Faixas, LAZARO, LAZARO_LINHO, MARIA_B, MARTA, MENSAGEIRO, Moldura, OPERARIO, PedraRedonda, SeloRef } from "./elenco";
import { BOCA_R, CHAO_Y, PEDRA_X, PEDRA_Y } from "./cenas";
import { fala, T, palavra as w } from "./tempos";
import { Crucificado } from "./planos3";

export const M1_ = {
  sempre: w("H1", "sempre"), responde: w("H1", "responde"), ora: w("H1", "ora"), nao: w("H1", "Não"), tem: w("H1", "Tem"), fica: w("H1", "fica"), silencio: w("H1", "silêncio"),
  de: w("H1", "De"), proposito: w("H1", "propósito"), escrito: w("H1", "escrito"), joao: w("H1", "João"), seis: w("H1", "seis"),
  voce2: w("H2", "Você"), imagina: w("H2", "imagina"), deus2: w("H2", "Deus"), calado: w("H2", "calado"), porque: w("H2", "porque"), naoOuviu: w("H2", "não"), ouviu: w("H2", "ouviu"), esquece: w("H2", "Esquece"),
  quatro: w("H3", "quatro"), silencios: w("H3", "silêncios"), biblia: w("H3", "Bíblia"), pelo: w("H3", "pelo"), um: w("H3", "um"), voce3: w("H3", "você"), vivendo: w("H3", "vivendo"), agora: w("H3", "agora"),
  quarto: w("H4", "quarto"), foi: w("H4", "foi"), proprio: w("H4", "próprio"), jesus4: w("H4", "Jesus"),
  atraso: w("I1a", "atraso"),
  marta: w("I1b", "Marta"), mandaram: w("I1b", "mandaram"), senhorB: w("I1b", "Senhor"), amas: w("I1b", "amas"), doente: w("I1b", "doente"),
  amava: w("I1c", "amava"), tres: w("I1c", "três"), soube: w("I1c", "soube"), ficouC: w("I1c", "ficou"), doisC: w("I1c", "dois"), estava: w("I1c", "estava"),
  chegou: w("I1d", "chegou"), lazaro: w("I1d", "Lázaro"), tumulo: w("I1d", "túmulo"), quatroD: w("I1d", "quatro"), martaD: w("I1d", "Marta"), disse: w("I1d", "disse"),
  aqui: w("MA1", "aqui"), irmao: w("MA1", "irmão"), morrido: w("MA1", "morrido"),
  quantas: w("I1e", "Quantas"), isso: w("I1e", "isso"),
  sermao: w("I1f", "sermão"), ai: w("I1f", "Aí"), versiculo: w("I1f", "versículo"), jesusF: w("I1f", "Jesus", 2), chorou: w("I1f", "chorou"),
  sabia: w("I1g", "sabia"), fazer: w("I1g", "fazer"), chorouG: w("I1g", "chorou"), assim: w("I1g", "assim"),
  mandou: w("I1h", "mandou"), pedra: w("I1h", "pedra"), gritouH: w("I1h", "gritou"),
  lazaroJ: w("J1", "Lázaro"), vem: w("J1", "vem"), fora: w("J1", "fora"),
  morto: w("I1i", "morto"), saiu: w("I1i", "saiu"), hora: w("I1i", "hora"), curar: w("I1i", "curar"), doenteI: w("I1i", "doente"), atrasado: w("I1i", "Atrasado"), ressuscitou: w("I1i", "ressuscitou"), mortoI: w("I1i", "morto", 2),
  demora: w("I1j", "demora"), descaso: w("I1j", "descaso"), espaco: w("I1j", "espaço"), milagre: w("I1j", "milagre"), maior: w("I1j", "maior"),
};
const M = M1_;

/** dia e noite passando (0 = dia, ~0,6 = noite), `n` ciclos entre t0 e t1 */
export const diaNoite = (a: number, t0: number, t1: number, n = 2) => {
  const p = ir(a, t0, t1, 0, 1, (x) => x);
  return p <= 0 || p >= 1 ? 0 : 0.58 * (1 - Math.cos(p * n * Math.PI * 2)) / 2;
};
const Estrelinhas: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}>{[[200, 120], [420, 220], [760, 90], [1100, 180], [1380, 80], [1660, 200], [1820, 110], [560, 300]].map(([x, y], i) => (
    <path key={i} d={`M${x - 8} ${y} L${x + 8} ${y} M${x} ${y - 8} L${x} ${y + 8}`} stroke="#f3ead2" strokeWidth={3} strokeLinecap="round" />
  ))}</g>
);

/** Jesus parado à beira do Jordão, esperando de propósito */
const JesusParado: React.FC<{ a: number; x?: number; y?: number; s?: number; expr?: "calmo" | "sorriso" | "olhos-fechados"; id?: string }> = ({ a, x = 960, y = 1090, s = 1.6, expr = "calmo", id = "jp" }) => (
  <Ps id={id} a={a} x={x} y={y} s={s} {...JESUS} expr={expr} olho={[0, 0]} maoE={[-60, -120]} maoD={[60, -120]} />
);

/** cena do fim do item 1 (também é o quadro congelado da pausa): a ampulheta vira espaço pra um milagre maior */
export const cenaMilagre = (a: number) => {
  const luz = k01(a, M.espaco - 0.1, M.maior + 0.3);
  const ouro = k01(a, M.milagre - 0.1, M.maior);
  return (
    <>
      <F n="ep8/amanhecer" />
      <S_>
        {luz > 0 && <Brilho cx={1120} cy={520} rx={300 + 300 * luz} ry={300 + 260 * luz} cor="#fff1c4" op={0.8 * luz} />}
        <Em x={1120} y={520} s={1.25} rot={Math.sin(a * 1.4) * 2}>
          <g>
            <Ampulheta areia={0.55 - 0.4 * k01(a, T.I1j, M.maior)} a={a} />
            {ouro > 0 && <circle r={240} fill="#ffe9a8" opacity={0.25 * ouro} />}
          </g>
        </Em>
        <Ov a={a} x={420} y={1080} s={1.45} expr={luz > 0.5 ? "feliz" : "triste"} olho={[16, -18]} maoE={[-70, -140]} maoD={luz > 0.5 ? [120, -250] : [60, -130]} />
        {a > M.descaso - 0.1 && a < M.espaco - 0.2 && <XErrado cx={1120} cy={300} tam={160} de={q(M.descaso - 0.1)} />}
        <Brilhos a={a} pts={luz > 0.5 ? [[960, 360, 22], [1300, 420, 18], [1180, 760, 16], [900, 700, 14]] : []} />
      </S_>
    </>
  );
};

/** cama simples com Lázaro doente, sentado */
const CamaLazaro: React.FC<{ a: number; x: number; y: number; s?: number; cura?: number }> = ({ a, x, y, s = 1, cura = 0 }) => (
  <Em x={x} y={y} s={s}>
    <g stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round">
      <rect x={-200} y={-90} width={400} height={70} rx={10} fill="#a8743f" />
      <path d="M-200 -20 L-200 10 M200 -20 L200 10" strokeWidth={12} />
    </g>
    <Ps id={`lz${x}`} a={a} x={0} y={-60} s={0.9} {...LAZARO} pele={cura > 0.5 ? COR.pele : "#e4c3a6"} expr={cura > 0.5 ? "sorriso" : "triste"} olho={[0, 6]} maoE={[-60, -120]} maoD={[60, -120]} />
    <g stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round"><path d="M-190 -90 C-120 -160 120 -160 190 -90 L190 -60 L-190 -60 Z" fill="#e9dcc0" /></g>
  </Em>
);

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO (fórmula dos vencedores: pergunta → NÃO → fato → "tá escrito")
  // 1 · quadro 0: ovelha enorme, de frente, orando; "DEUS SEMPRE RESPONDE?" já na tela; o bilhete sobe; "NÃO" carimbado
  {
    de: 0, cam: (a) => camEntre(a, M.nao - 0.12, M.nao + 0.1, [1.28, 960, 470], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.nao;
      const [sx, sy] = amassa(a, [hit], 0.3);
      const [bx, by, br] = arco(a, 0.35, hit, [960, 760], [1420, 140], 160);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            {a > 0.35 && <Em x={bx} y={by} rot={br * 0.2 + Math.sin(a * 6) * 8}><Bilhete s={0.9} /></Em>}
            <Ov a={a} x={960} y={1130} s={2.2} ss={[sx, sy]} expr={a > hit ? "boquiaberta" : "doce"} olho={a > hit ? [0, 0] : [0, -14]}
              {...(a > hit ? { maoE: [-130, -240] as [number, number], maoD: [130, -240] as [number, number] } : ORA_O)} reacao={a > hit} />
            <CarimboGrande texto="NÃO" a={a} de={hit} x={960} y={330} rot={-7} s={1.1} />
            <QuadroImpacto a={a} t={hit} x={960} y={330} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nao], 22, 0.45),
    hud: () => <H>{ET("DEUS SEMPRE RESPONDE?", -0.4, 960, 120, 92, -3)}</H>,
  },
  // 2 · "Tem vez que ele fica em silêncio." — o bilhete fica parado lá no alto; o balão de Deus vem vazio; o céu escurece
  {
    de: M.tem - 0.12, cam: (a) => camEntre(a, M.tem, M.silencio + 0.6, [1.0, 960, 540], [1.1, 1080, 470]),
    cena: (a) => {
      const k = 0.35 * k01(a, M.fica, M.silencio + 0.4);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Escuro k={k} cor="#2a2c48" />
            <Em x={1420} y={150 + Math.sin(a * 2) * 10} rot={Math.sin(a * 1.5) * 10}><Bilhete s={0.9} /></Em>
            <PopIn a={a} t={M.silencio - 0.1} x={1080} y={330} s={1.5}><BalaoMudo a={a} /></PopIn>
            <Ov a={a} x={620} y={1100} s={1.7} expr={a > M.silencio ? "triste" : "nervosa"} olho={[16, -20]} {...ORA_O} />
          </S_>
        </>
      );
    },
  },
  // 3 · "De propósito." — Jesus de frente, grande, parado à beira do Jordão; a folhinha marca 2 DIAS; carimbo ao lado do rosto
  {
    de: M.de - 0.12, cam: (a) => camEntre(a, M.de, M.proposito + 0.5, [1.0, 960, 540], [1.06, 960, 520], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/rio" />
        <S_>
          <JesusParado a={a} x={1000} y={1300} s={2.4} />
          <PopIn a={a} t={M.de} x={1580} y={330} s={0.85} rot={6}><Folhinha n="2" sub="DIAS" /></PopIn>
          <CarimboGrande texto="DE PROPÓSITO" a={a} de={M.proposito} x={470} y={330} rot={-8} s={0.55} />
          <QuadroImpacto a={a} t={M.proposito} x={470} y={330} r={260} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.proposito], 18, 0.4),
  },
  // 4 · "Tá escrito: João onze, seis." — o livro de João abre; o selo 11:6 cai na página
  {
    de: M.escrito - 0.3, cam: (a, de) => camEntre(a, de, M.seis + 0.8, [1.0, 960, 560], [1.14, 960, 520]),
    cena: (a) => {
      const de = M.escrito - 0.3;
      const abre = ir(a, de, de + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      const t = M.seis;
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={980} h={520} abre={abre} titulo="JOÃO" capa="#6b3a2a" brilho={0.6 * k01(a, t, t + 0.4)} /></Em>
            {a > t && <Em x={1190} y={560} s={0.9}><g transform={`scale(${1 + 0.6 * (1 - mola(a, t))})`}><SeloRef txt="JO 11:6" r={130} rot={-8} /></g></Em>}
            <Impacto a={a} de={t} x={1190} y={560} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.seis], 12, 0.3),
  },
  // 5 · "Você imagina que, se Deus ficou calado, é porque não ouviu." — a ovelha ora; os bilhetes sobem; um volta caindo; carimbo NÃO OUVIU
  {
    de: T.H2 - 0.1, cam: (a) => camEntre(a, T.H2, M.ouviu + 0.5, [1.0, 960, 560], [1.08, 960, 500]),
    cena: (a) => {
      const sobe = [T.H2 + 0.1, M.imagina + 0.3, M.deus2 - 0.3];
      const volta = M.calado;
      return (
        <>
          <F n="ep9/campoNoite" />
          <S_>
            {sobe.map((t, i) => {
              const [x, y, r] = arco(a, t, t + 1.1, [700 + i * 40, 760], [760 + i * 260, -120], 120);
              if (i === 2 && a > volta) {
                const [x2, y2] = arco(a, volta, volta + 0.9, [1220, 180], [1040, 900], -80, Easing.in(Easing.quad));
                return <Em key={i} x={x2} y={y2} rot={Math.sin(a * 9) * 30}><Bilhete s={0.75} /></Em>;
              }
              return a > t && a < t + 1.1 ? <Em key={i} x={x} y={y} rot={r * 0.2}><Bilhete s={0.75} /></Em> : null;
            })}
            <Ov a={a} x={620} y={1060} s={1.5} expr={a > M.naoOuviu ? "triste" : a > volta + 0.4 ? "nervosa" : "doce"} olho={[16, -18]} {...ORA_O} />
            <CarimboGrande texto="NÃO OUVIU" a={a} de={M.naoOuviu} x={1300} y={300} rot={-8} s={0.6} />
            <QuadroImpacto a={a} t={M.naoOuviu} x={1300} y={300} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.naoOuviu], 14, 0.3),
  },
  // 6 · "Esquece." — X vermelho no carimbo; ele racha e cai; a luz acende; a ovelha levanta a cabeça
  {
    de: M.esquece - 0.06, cam: push(1.08, 1.0, 960, 500, 960, 540),
    cena: (a) => {
      const lt = congela(a, [M.esquece], 5);
      const cai = ir(lt, M.esquece + 0.3, M.esquece + 0.9, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep9/campoNoite" />
          <S_>
            {cai > 0.3 && <Brilho cx={960} cy={300} rx={500 * cai} ry={300 * cai} cor="#fff1c4" op={0.5} />}
            <g transform={`translate(0 ${cai * 900}) rotate(${cai * 18} 1300 300)`} opacity={1 - cai * 0.5}><CarimboGrande texto="NÃO OUVIU" a={a} de={-9} x={1300} y={300} rot={-8} s={0.6} /></g>
            {cai < 0.4 && <XErrado cx={1300} cy={300} tam={420} de={q(M.esquece)} />}
            <Ov a={a} x={620} y={1060} s={1.5} expr={cai > 0.4 ? "surpresa" : "boquiaberta"} olho={[16, -18]} {...ORA_O} />
            <QuadroImpacto a={a} t={M.esquece} x={1300} y={300} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece], 18, 0.4),
  },
  // 7 · "São quatro silêncios de Deus na Bíblia." — pergaminho; os 4 selos batem um atrás do outro
  {
    de: T.H3 - 0.05, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_><Pergaminho4 a={a} ts={[0, 1, 2, 3].map((i) => M.quatro + 0.05 + i * 0.25)} titulo="OS 4 SILÊNCIOS DE DEUS" brilha={a > M.biblia ? [0, 1, 2, 3] : []} /></S_>
      </>
    ),
  },
  // 8 · "E pelo menos um deles você tá vivendo agora." — a ovelha sozinha à noite, de frente, com o bilhete na mão; a câmera fecha no "você"
  {
    de: M.pelo - 0.12, cam: (a) => camEntre(a, M.voce3 - 0.1, M.voce3 + 0.15, [1.0, 960, 560], [1.3, 960, 500], Easing.out(Easing.cubic)),
    cena: (a) => {
      const vira = a > M.voce3;
      return (
        <>
          <F n="ep9/campoNoite" />
          <S_>
            <Escuro k={0.25} cor="#10121f" />
            <Brilho cx={960} cy={640} rx={520} ry={460} cor="#f2d6a0" op={0.22} />
            <Ov a={a} x={960} y={1130} s={2.1} expr={vira ? "triste" : "nervosa"} olho={vira ? [0, 0] : [-18, -10]} reacao={vira}
              maoE={[-70, -150]} maoD={[90, -170]} objD={<g transform="translate(10 -20)"><Bilhete s={0.7} rot={-8} /></g>} />
            <PopIn a={a} t={M.agora - 0.05} x={1340} y={360} s={1.2}><BalaoMudo a={a} /></PopIn>
            <Impacto a={a} de={M.voce3} x={960} y={560} r={140} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.voce3], 10, 0.25),
  },
  // 9 · "E o quarto…" — o selo 4 vem pra frente
  {
    de: T.H4 - 0.1, cam: (a) => camEntre(a, M.quarto - 0.1, M.foi, [1.0, 960, 540], [1.5, 1440, 580], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_><Pergaminho4 a={a} ts={[-9, -9, -9, -9]} titulo="OS 4 SILÊNCIOS DE DEUS" foco={3} brilha={a > M.quarto ? [3] : []} /></S_>
      </>
    ),
  },
  // 10 · "foi com o próprio Jesus." — a cruz contra o céu escuro; o grito sobe; a ovelha arregala os olhos
  {
    de: M.foi - 0.12, cam: (a) => camEntre(a, M.foi, M.jesus4 + 0.8, [1.0, 960, 540], [1.12, 960, 500]),
    cena: (a) => (
      <>
        <F n="ep7/golgota" />
        <S_>
          <Brilho cx={960} cy={250} rx={400} ry={260} cor="#f2d6a0" op={0.25 + 0.15 * Math.sin(a * 3)} />
          <Escuro k={0.3} cor="#16142a" />
          <Crucificado a={a} id="j10" expr="triste" />
          <OndaVoz a={a} x={960} y={200} ts={[M.foi, M.foi + 0.3, M.proprio]} r={180} />
          <Ov a={a} x={1560} y={1100} s={1.4} expr={a > M.proprio ? "boquiaberta" : "nervosa"} reacao={a > M.jesus4} olho={[-16, -20]} maoE={[-70, -140]} maoD={[60, -150]} />
          <Impacto a={a} de={M.jesus4} x={1560} y={760} r={90} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.jesus4], 12, 0.3),
  },

  // ================================================================ ITEM 1 · O SILÊNCIO QUE PARECE ATRASO (Lázaro)
  // 10 · "Um: o silêncio que parece atraso." — selo 1 sobre Betânia; a ampulheta pinga
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep7/vila" />
        <S_>
          <SeloItem a={a} t={T.I1a + 0.2} n={1} x={760} y={430} s={1.3} />
          <PopIn a={a} t={M.atraso - 0.1} x={1340} y={560} s={0.9} rot={8}><Ampulheta areia={0.8 - 0.3 * k01(a, M.atraso, M.atraso + 1.2)} a={a} /></PopIn>
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [T.I1a + 0.2], 14, 0.3),
  },
  // 11 · "Marta e Maria mandaram avisar Jesus: Senhor, aquele que tu amas está doente." — dentro de casa; Lázaro doente; o recado sai correndo
  {
    de: T.I1b - 0.12, cam: (a) => camEntre(a, T.I1b, M.doente + 0.6, [1.0, 960, 560], [1.06, 900, 560]),
    cena: (a) => {
      const sai = ir(a, M.mandaram + 0.3, M.senhorB + 0.4, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <CamaLazaro a={a} x={1480} y={1020} s={1.15} />
            <Ps id="mt11" a={a} x={560} y={1070} s={1.45} {...MARTA} expr="triste" olho={[16, -6]} maoE={[-60, -150]} maoD={a < M.mandaram + 0.3 ? [140, -200] : [80, -140]} />
            <Ps id="mr11" a={a} x={860} y={1080} s={1.4} k={2} {...MARIA_B} expr="triste" olho={[16, 6]} maoE={[-14, -196]} maoD={[14, -196]} />
            {a < M.senhorB + 0.4 && (
              <Ps id="ms11" a={a} x={320 - sai * 900} y={1080 - passo(a, 4) * 14 * sai} s={1.4} rot={-sai * 6} {...MENSAGEIRO} expr="espanto" olho={[-16, -6]}
                maoE={[-130, -180]} maoD={[60, -120]} objE={<g transform="translate(-10 -20)"><Bilhete s={0.55} rot={-10} /></g>} />
            )}
            {a > M.mandaram + 0.3 && a < M.senhorB + 0.4 && <Rastro a={a} pos={(t) => [320 - ir(t, M.mandaram + 0.3, M.senhorB + 0.4, 0, 1, Easing.in(Easing.quad)) * 900, 860]} larg={34} />}
          </S_>
        </>
      );
    },
  },
  // 12 · "Jesus amava os três." — três retratos com coração
  {
    de: T.I1c - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const pre = [MARTA, MARIA_B, LAZARO];
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            {pre.map((p, i) => (
              <PopIn key={i} a={a} t={T.I1c + 0.05 + i * 0.22} x={520 + i * 440} y={520} rot={[-5, 3, -3][i]} s={1.05}>
                <g>
                  <Moldura id={`r12${i}`} r={150}><Ps id={`p12${i}`} a={a} k={i} x={0} y={360} s={1.25} {...p} expr="sorriso" olho={[0, 0]} /></Moldura>
                  <PopIn a={a} t={M.tres - 0.1 + i * 0.12} x={110} y={150} s={1.2}><IcCoracao /></PopIn>
                </g>
              </PopIn>
            ))}
          </S_>
        </>
      );
    },
  },
  // 13 · "E, quando soube, ficou mais dois dias onde estava." — o recado chega; Jesus lê e fica; o dia vira noite duas vezes
  {
    de: M.soube - 0.5, cam: (a) => camEntre(a, M.soube, M.estava + 0.6, [1.0, 960, 560], [1.08, 1000, 540]),
    cena: (a) => {
      const k = diaNoite(a, M.ficouC, M.estava + 0.6, 2);
      const le = k01(a, M.soube - 0.3, M.soube + 0.1);
      return (
        <>
          <F n="ep6/rio" />
          <S_>
            <Escuro k={k} cor="#1d2240" />
            <Estrelinhas k={Math.min(1, k * 1.8)} />
            <Ps id="j13" a={a} x={1080} y={1090} s={1.7} {...JESUS} expr={a > M.ficouC ? "olhos-fechados" : "calmo"} olho={[-14, 10]} maoE={[-60, -120]} maoD={le > 0.5 ? [40, -230] : [60, -120]}
              objD={le > 0.5 ? <g transform="translate(-10 -20)"><Bilhete s={0.6} rot={-6} /></g> : undefined} />
            <Ps id="ms13" a={a} x={620} y={1080} s={1.45} {...MENSAGEIRO} expr={a > M.ficouC + 0.6 ? "triste" : "espanto"} olho={[16, -6]} maoE={[-70, -150]} maoD={[90, -200]} />
            <PopIn a={a} t={M.ficouC} x={1620} y={420} s={0.9} rot={6}><Folhinha n={a > M.doisC - 0.05 ? "2" : "1"} sub={a > M.doisC - 0.05 ? "DIAS" : "DIA"} vira={ir(a, M.doisC - 0.25, M.doisC - 0.05, 0, 1)} /></PopIn>
          </S_>
        </>
      );
    },
  },
  // 14 · "Quando ele chegou, Lázaro tava no túmulo fazia quatro dias. E Marta disse:" — Betânia, o túmulo fechado; folhinha 4 DIAS; Marta corre
  {
    de: T.I1d - 0.12, cam: (a) => camEntre(a, M.chegou, M.quatroD + 0.4, [1.0, 960, 540], [1.08, 1100, 560]),
    cena: (a) => {
      const anda = ir(a, T.I1d, M.lazaro, 0, 1, Easing.out(Easing.cubic));
      const corre = ir(a, M.martaD - 0.3, M.disse + 0.4, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={PEDRA_X} y={PEDRA_Y} s={1}><PedraRedonda /></Em>
            <Ps id="d14" a={a} x={-260 + anda * 320} y={1080 - passo(a, 3) * 10 * (1 - anda)} s={1.3} k={3} {...DISCIPULO(1)} expr="triste" olho={[16, 0]} />
            <Ps id="j14" a={a} x={-80 + anda * 480} y={1085 - passo(a, 3) * 10 * (1 - anda)} s={1.45} {...JESUS} expr="calmo" olho={[16, 0]} maoE={[-60, -120]} maoD={[60, -120]} />
            <PopIn a={a} t={M.quatroD - 0.1} x={1650} y={330} s={0.85} rot={5}><Folhinha n="4" sub="DIAS" /></PopIn>
            {a > M.martaD - 0.3 && <Ps id="mt14" a={a} x={1900 - corre * 980} y={1080 - passo(a, 4) * 14 * (1 - corre)} s={1.45} esp {...MARTA} expr="triste" olho={[-16, -4]} maoE={[-110, -170]} maoD={[110, -170]} />}
          </S_>
        </>
      );
    },
  },
  // 15 · Marta: "Senhor, se o senhor estivesse aqui, o meu irmão não teria morrido." — close, chorando
  {
    de: T.MA1 - 0.12, cam: (a) => camEntre(a, T.MA1, M.morrido + 0.6, [1.25, 1100, 420], [1.4, 1100, 400]),
    cena: (a) => (
      <>
        <F n="ep13/tumulo" />
        <S_>
          <Em x={PEDRA_X} y={PEDRA_Y} s={1}><PedraRedonda /></Em>
          <Ps id="j15" a={a} x={620} y={1130} s={1.6} {...JESUS} expr="triste" olho={[16, 0]} maoE={[-60, -120]} maoD={[60, -120]} />
          <Ps id="mt15" a={a} x={1120} y={1130} s={1.75} esp {...MARTA} expr={a > M.irmao ? "triste" : "fala"} boca={0.15 + 0.5 * fala("MA1", a)} olho={[-14, -4]}
            maoE={[-90, -200 - 30 * k01(a, M.aqui, M.aqui + 0.3)]} maoD={[90, -200 - 30 * k01(a, M.aqui, M.aqui + 0.3)]} frente={<LagrimaP k={k01(a, M.irmao, M.morrido)} />} />
        </S_>
      </>
    ),
  },
  // 16 · "Quantas vezes você já disse isso pra Deus?" — a ovelha sozinha à noite, segurando o bilhete; a bolha do hospital
  {
    de: T.I1e - 0.15, cam: (a) => camEntre(a, T.I1e, M.isso + 0.8, [1.0, 960, 560], [1.12, 860, 560]),
    cena: (a) => (
      <>
        <F n="ep8/lar" />
        <S_>
          <Ov a={a} x={760} y={1070} s={1.6} expr="triste" lagrima={k01(a, M.quantas, M.isso)} olho={[16, -18]} maoE={[-60, -130]} maoD={[40, -150]} objD={<g transform="translate(10 -10)"><Bilhete s={0.55} rot={-8} /></g>} />
          <PopIn a={a} t={M.quantas + 0.2} x={1240} y={440} s={1}><BolhaPensa r={130}><g transform="scale(1.2)"><IconeHospital /></g></BolhaPensa></PopIn>
          <PopIn a={a} t={M.quantas + 0.05} x={1060} y={640} s={0.4}><circle r={40} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={8} /></PopIn>
          <PopIn a={a} t={M.quantas + 0.12} x={1130} y={570} s={0.6}><circle r={40} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={8} /></PopIn>
        </S_>
      </>
    ),
  },
  // 17 · "E Jesus não deu sermão." — Jesus chega perto de Marta e põe a mão no ombro dela
  {
    de: T.I1f - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const mao = k01(a, M.sermao - 0.3, M.sermao + 0.2);
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={PEDRA_X} y={PEDRA_Y} s={1}><PedraRedonda /></Em>
            <Ps id="mt17" a={a} x={1060} y={1080} s={1.5} esp {...MARTA} expr="triste" olho={[-14, 6]} maoE={[-14, -196]} maoD={[14, -196]} frente={<LagrimaP />} />
            <Ps id="j17" a={a} x={820} y={1080} s={1.55} {...JESUS} expr="triste" olho={[16, 4]} maoE={[-60, -120]} maoD={[60 + 90 * mao, -120 - 90 * mao]} />
          </S_>
        </>
      );
    },
  },
  // 18 · "Aí vem o versículo mais curto da Bíblia: Jesus chorou." — close no rosto; a lágrima desce; carimbo JO 11:35
  {
    de: M.ai - 0.12, cam: (a) => camEntre(a, M.ai, M.chorou + 0.8, [1.6, 960, 360], [2.0, 960, 330], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep13/tumulo" />
        <S_>
          <Ps id="j18" a={a} x={960} y={1130} s={2.2} {...JESUS} expr={a > M.jesusF ? "olhos-fechados" : "triste"} olho={[0, 6]} frente={<LagrimaP k={k01(a, M.chorou - 0.1, M.chorou + 0.9)} />} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("JO 11:35", M.chorou, 1480, 330, 70, -4, COR.verm)}</H>,
  },
  // 19 · "Ele sabia o que ia fazer. E chorou mesmo assim." — a bolha mostra Lázaro vivo; mesmo assim ele chora com as irmãs
  {
    de: T.I1g - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const bolha = k01(a, M.sabia, M.sabia + 0.3) * (1 - k01(a, M.chorouG - 0.2, M.chorouG + 0.2));
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={PEDRA_X} y={PEDRA_Y} s={1}><PedraRedonda /></Em>
            <Ps id="mr19" a={a} x={1320} y={1080} s={1.4} esp k={2} {...MARIA_B} expr="triste" olho={[-14, 6]} maoE={[-14, -196]} maoD={[14, -196]} frente={<LagrimaP />} />
            <Ps id="mt19" a={a} x={1050} y={1080} s={1.45} esp {...MARTA} expr="triste" olho={[-14, 6]} maoE={[-14, -196]} maoD={[14, -196]} frente={<LagrimaP />} />
            <Ps id="j19" a={a} x={800} y={1080} s={1.5} {...JESUS} expr={a > M.chorouG ? "olhos-fechados" : "triste"} olho={[16, 4]} maoE={[-60, -120]} maoD={[150, -210]} frente={<LagrimaP k={k01(a, M.chorouG, M.assim)} />} />
            {bolha > 0 && (
              <g opacity={bolha}>
                <circle cx={580} cy={360} r={18} fill="#fbf8f1" stroke={COR.tinta} strokeWidth={4} />
                <Em x={420} y={240} s={bolha}><BolhaPensa r={150}><g transform="translate(0 130)"><Ps id="lz19" a={a} x={0} y={0} s={0.7} {...LAZARO} expr="sorriso" olho={[0, -4]} maoE={[-110, -260]} maoD={[110, -260]} /></g></BolhaPensa></Em>
              </g>
            )}
          </S_>
        </>
      );
    },
  },
  // 20 · "Aí mandou tirar a pedra. E gritou:" — dois homens empurram; a pedra rola; a boca escura aparece
  {
    de: T.I1h - 0.12, cam: (a) => camEntre(a, M.pedra, M.gritouH + 0.4, [1.0, 1100, 560], [1.0, 1000, 560]),
    cena: (a) => {
      const rola = ir(a, M.pedra - 0.1, M.gritouH, 0, 1, Easing.inOut(Easing.quad));
      const px = PEDRA_X + rola * 400;
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={px} y={PEDRA_Y} s={1}><PedraRedonda rot={rola * 140} /></Em>
            <Poeira a={a} de={M.pedra} x={PEDRA_X + 150} y={CHAO_Y} />
            {[0, 1].map((i) => (
              <Ps key={i} id={`op20${i}`} a={a} k={i} x={px - 250 - i * 120} y={1060 + i * 10} s={1.25} rot={10} {...OPERARIO(i)} expr="fala" boca={0.3} olho={[16, 0]} maoE={[120, -220]} maoD={[150, -200]} />
            ))}
            <Ps id="j20" a={a} x={460} y={1080} s={1.5} {...JESUS} expr="calmo" olho={[16, -4]} maoE={[-60, -120]} maoD={a > M.mandou ? [180, -250] : [60, -120]} dedoD={a > M.mandou} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pedra + 0.1], 8, 0.5),
  },
  // 21 · "Lázaro, vem pra fora!" — o grito entra no túmulo
  {
    de: T.J1 - 0.12, cam: (a) => camEntre(a, T.J1, M.fora + 0.4, [1.0, 960, 540], [1.12, 1060, 560], Easing.out(Easing.cubic)),
    cena: (a) => {
      const g = acao(a, M.lazaroJ - 0.05, 0, 1, { prep: 0.2, dur: 0.12, recuo: 0.2 });
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={PEDRA_X + 400} y={PEDRA_Y} s={1}><PedraRedonda rot={140} /></Em>
            <OndaVoz a={a} x={PEDRA_X} y={PEDRA_Y + 40} ts={[M.lazaroJ, M.vem, M.fora]} r={160} />
            <Ps id="j21" a={a} x={560} y={1080} s={1.6} {...JESUS} expr="fala" boca={0.3 + 0.6 * fala("J1", a)} olho={[16, -6]} maoE={[-60, -120]} maoD={[120 + 120 * g, -260 - 60 * g]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.fora], 16, 0.4),
  },
  // 22 · "E o morto saiu." — Lázaro sai enfaixado da boca escura; luz
  {
    de: T.I1i - 0.12, cam: (a) => camEntre(a, T.I1i, M.saiu + 0.8, [1.15, PEDRA_X, 620], [1.0, 1100, 560]),
    cena: (a) => {
      const sai = ir(a, M.morto - 0.2, M.saiu + 0.6, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep13/tumulo" />
          <S_>
            <Em x={PEDRA_X + 400} y={PEDRA_Y} s={1}><PedraRedonda rot={140} /></Em>
            {sai > 0.3 && <Brilho cx={PEDRA_X} cy={PEDRA_Y + 40} rx={300 * sai} ry={260 * sai} cor="#fff1c4" op={0.6} />}
            <g opacity={Math.min(1, sai * 2)}>
              <Ps id="lz22" a={a} x={PEDRA_X} y={CHAO_Y + 20 + 90 * sai} s={0.9 + 0.5 * sai} {...LAZARO_LINHO} expr={sai > 0.8 ? "sorriso" : "olhos-fechados"} olho={[0, 0]} maoE={[-40, -110]} maoD={[40, -110]} frente={<Faixas solta={k01(a, M.saiu + 0.2, M.saiu + 1.0)} />} />
            </g>
            <Ps id="mt22" a={a} x={420} y={1080} s={1.45} {...MARTA} expr={sai > 0.6 ? "choro-alegre" : "espanto"} olho={[16, -4]} maoE={[-60, -240]} maoD={[60, -240]} />
            <Brilhos a={a} pts={sai > 0.8 ? [[PEDRA_X - 220, 560, 20], [PEDRA_X + 200, 520, 18], [PEDRA_X, 420, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 23 · "Na hora, Jesus ia curar um doente. Atrasado, ressuscitou um morto." — dois quadros: o pequeno encolhe, o grande cresce
  {
    de: M.hora - 0.4, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const g = mola(a, M.atrasado - 0.05);
      const s1 = 1 - 0.25 * g;
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <PopIn a={a} t={M.hora - 0.2} x={520 - 60 * g} y={520} s={0.95 * s1} rot={-4}>
              <g>
                <path d="M-330 -260 L330 -268 L340 250 L-336 258 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} />
                <text x={0} y={-190} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.tinta}>NA HORA</text>
                <CamaLazaro a={a} x={0} y={200} s={0.8} cura={k01(a, M.curar, M.doenteI)} />
              </g>
            </PopIn>
            <PopIn a={a} t={M.atrasado - 0.1} x={1340} y={520} s={0.95 + 0.2 * g} rot={3}>
              <g>
                <path d="M-330 -260 L330 -268 L340 250 L-336 258 Z" fill="#fff6dc" stroke={COR.tinta} strokeWidth={7} />
                <Brilho cx={0} cy={60} rx={300} ry={200} cor="#fff1c4" op={0.8} />
                <text x={0} y={-190} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.verm}>ATRASADO</text>
                <g transform="translate(0 220) scale(0.55)">
                  <path d="M-260 0 L-260 -200 A260 260 0 0 1 260 -200 L260 0 Z" fill="#a8957a" stroke={COR.tinta} strokeWidth={10} />
                  <path d="M-150 0 L-150 -170 A150 150 0 0 1 150 -170 L150 0 Z" fill="#1f1a1c" stroke={COR.tinta} strokeWidth={10} />
                  <Ps id="lz23" a={a} x={0} y={30} s={1.1} {...LAZARO_LINHO} expr="sorriso" olho={[0, 0]} maoE={[-140, -300]} maoD={[140, -300]} frente={<Faixas solta={1} />} />
                </g>
              </g>
            </PopIn>
            <Impacto a={a} de={M.ressuscitou} x={1340} y={420} r={200} />
          </S_>
        </>
      );
    },
  },
  // 24 · "A demora não era descaso. Era espaço pra um milagre maior." — a ampulheta vira luz
  {
    de: T.I1j - 0.12, cam: (a) => camEntre(a, T.I1j, M.maior + 0.6, [1.0, 960, 560], [1.08, 1000, 520]),
    cena: (a) => cenaMilagre(a),
  },
];
void M.sempre; void M.responde; void M.ora; void M.voce2; void M.um; void M.vivendo; void M.ouviu; void M.silencios; void BolhaPensa; void M.marta; void M.amas;
void M.amava; void M.tumulo; void M.versiculo; void M.fazer; void M.vem; void M.demora; void M.milagre; void M.joao; void BOCA_R; void Interroga;
