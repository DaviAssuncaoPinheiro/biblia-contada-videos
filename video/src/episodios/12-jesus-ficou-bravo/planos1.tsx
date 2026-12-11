// Planos do ep. 12 — gancho (0–25 s) e item 1 "quando transformam a casa de Deus em comércio" (Jo 2:13-17).
// Regras desta versão: uma ideia por tela, objeto principal grande e central, nada de etiqueta repetindo a faixa de apoio.
import React from "react";
import { Easing } from "remotion";
import { COR, FONTE, XErrado } from "../../estilo/tintaPapel";
import { acao, amassa, arco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { Carneiro } from "../05-o-que-o-diabo-nao-pode/elenco";
import { POVO } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { Selo } from "../08-o-que-deus-nao-pode/elenco";
import { Cancela } from "../10-oracao-que-deus-nao-ouve/elenco";
import { Boi, Gota } from "../11-coisas-que-deus-odeia/elenco";
import { ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, CAMBISTA, Chicote, Gaiola, MesaCambista, MoedasVoando, Pomba } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M1_ = {
  fica: w("H1", "Fica.", 2), chicote: w("H1", "chicote"), mesas: w("H1", "mesas"), escrito: w("H1", "escrito:"), joao: w("H1", "João"), dois: w("H1", "dois,"),
  imagina: T.H2, cara: w("H2", "cara"), toda: w("H2", "toda"), erra: w("H2", "erra."), esquece: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), nenhuma: w("H3", "nenhuma"), chegar: w("H3", "chegar"), dele: w("H3", "dele."),
  quarta: w("H4", "quarta…"), chorando: w("H4", "chorando."),
  comercio: w("I1a", "comércio."),
  orar: w("I1b", "orar,"), bois: w("I1b", "bois,"), ovelhas: w("I1b", "ovelhas,"), pombas: w("I1b", "pombas"), dinheiro: w("I1b", "dinheiro."),
  trancou: w("I1c", "trançou"), cordas: w("I1c", "cordas,"), virou: w("I1c", "virou"), mesasC: w("I1c", "mesas,"), espalhou: w("I1c", "espalhou"), chao: w("I1c", "chão"), disse: w("I1c", "disse:"),
  tirem: w("J1", "Tirem"), daqui: w("J1", "daqui."), mercado: w("J1", "mercado."),
  encontrar: w("I1d", "encontrar"), cara1: w("I1d", "cara"), feira: w("I1d", "feira."),
  pagar: w("I1e", "pagar"), nao: w("I1e", "não"), precisa: w("I1e", "precisa.", 2),
};
const M = M1_;

/** os 4 selos no pergaminho (gancho e final) */
export const SELOS: [number, number][] = [[480, 520], [800, 500], [1120, 520], [1440, 500]];
export const Pergaminho4: React.FC<{ a: number; ts: number[]; titulo?: string; foco?: number; brilha?: number[] }> = ({ a, ts, titulo = "QUANDO JESUS FICOU BRAVO", foco = -1, brilha = [] }) => (
  <g>
    <path d="M240 330 L1680 316 L1690 730 L232 742 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
    <text x={960} y={400} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta}>{titulo}</text>
    {SELOS.map(([x, y], i) => {
      const t = ts[i];
      if (a < t) return null;
      const k = mola(a, q(t) / 30, { damping: 10, stiffness: 240 });
      const op = foco >= 0 && foco !== i ? 0.35 : 1;
      return (
        <g key={i} opacity={op}>
          {brilha.includes(i) && <Brilho cx={x} cy={y + 60} rx={170} ry={170} cor="#fff1c4" op={0.85} />}
          <Em x={x} y={y + 60}><g transform={`scale(${2 - k})`}><Selo n={i + 1} r={110} rot={[-8, 6, -4, 9][i]} /></g></Em>
          <Impacto a={a} de={t} x={x} y={y + 60} r={90} n={6} />
        </g>
      );
    })}
  </g>
);

/** selo grande que carimba no centro da tela (abertura de cada item) */
export const SeloItem: React.FC<{ a: number; t: number; n: number; x?: number; y?: number; s?: number }> = ({ a, t, n, x = 960, y = 430, s = 1.5 }) => {
  if (a < t) return null;
  const k = mola(a, q(t) / 30, { damping: 10, stiffness: 220 });
  return (
    <g>
      <Brilho cx={x} cy={y} rx={330} ry={330} cor="#fff1c4" op={0.55} />
      <Em x={x} y={y}><g transform={`scale(${(2.2 - 1.2 * k) * s})`}><Selo n={n} r={110} rot={-6} /></g></Em>
      <Impacto a={a} de={t} x={x} y={y} r={170} />
    </g>
  );
};

/** homem que vinha orar (aparece de novo no final) */
export const Orante: React.FC<{ a: number; x: number; y: number; s?: number; expr?: "olhos-fechados" | "triste" | "surpresa" | "sorriso"; id?: string }> = ({ a, x, y, s = 1.2, expr = "olhos-fechados", id = "or" }) => (
  <Ps id={id} a={a} x={x} y={y} s={s} {...POVO(2)} expr={expr} olho={[0, -10]} maoE={[-70, -260]} maoD={[70, -260]} />
);

/** placa "PAGUE AQUI" */
const PlacaPreco: React.FC<{ txt?: string }> = ({ txt = "PAGUE AQUI" }) => (
  <g>
    <rect x={-8} y={0} width={16} height={260} fill="#8a6440" stroke={COR.tinta} strokeWidth={5} />
    <g transform="rotate(-4)">
      <rect x={-190} y={-110} width={380} height={120} rx={10} fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
      <text x={0} y={-28} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={COR.verm}>{txt}</text>
    </g>
  </g>
);

/** cena do fim do item 1 (também é o quadro congelado da pausa): a cancela "PAGUE AQUI" sobe; DE GRAÇA */
export const cenaGraca = (a: number) => {
  const sobe = k01(a, M.nao - 0.05, M.nao + 0.35);
  const luz = k01(a, M.nao, M.precisa + 0.4);
  return (
    <>
      <F n="ep5/templo" />
      <S_>
        {luz > 0 && <Brilho cx={1180} cy={620} rx={300 + 300 * luz} ry={420} cor="#fff1c4" op={0.75 * luz} />}
        <Em x={820} y={900} rot={-75 * sobe}><Cancela baixa={1} comp={760} /></Em>
        <Em x={700} y={620} rot={-8 * sobe}><PlacaPreco /></Em>
        <Ov a={a} x={420} y={1080} s={1.45} expr={luz > 0.4 ? "feliz" : "triste"} olho={luz > 0.4 ? [16, -14] : [10, 6]} maoE={[-70, -140]} maoD={luz > 0.4 ? [130, -250] : [60, -110]} />
        <CarimboGrande texto="DE GRAÇA" a={a} de={M.nao} x={1300} y={330} rot={-6} s={0.62} />
        <QuadroImpacto a={a} t={M.nao} x={1300} y={330} r={280} />
        <Brilhos a={a} pts={luz > 0.5 ? [[1100, 520, 22], [1320, 640, 18], [1200, 760, 16]] : []} />
      </S_>
    </>
  );
};

/** pátio virando feira em volta de quem veio orar */
const Feira: React.FC<{ a: number; ts: number[] }> = ({ a, ts }) => (
  <g>
    <PopIn a={a} t={ts[0]} x={300} y={940} s={0.95}><Boi a={a} /></PopIn>
    <PopIn a={a} t={ts[1]} x={600} y={860} s={1.9}><Carneiro /></PopIn>
    <PopIn a={a} t={ts[1] + 0.12} x={1310} y={870} s={1.8}><Carneiro esp /></PopIn>
    <PopIn a={a} t={ts[2]} x={1500} y={840} s={1.1}><Gaiola a={a} /></PopIn>
    <PopIn a={a} t={ts[3]} x={1640} y={1030}><MesaCambista /></PopIn>
  </g>
);

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: o rosto de Jesus, bravo, olhando pra você. "JESUS FICA BRAVO?" já na tela; "FICA." carimbado
  {
    de: 0, cam: (a) => camEntre(a, M.fica - 0.1, M.fica + 0.15, [1.06, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.fica;
      const [sx, sy] = amassa(a, [hit], 0.3);
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Ps id="j1" a={a} x={820} y={1720} s={3.1} ss={[sx, sy]} {...JESUS} expr="calmo" olho={[0, 2]} frente={<Bravo />} />
            <CarimboGrande texto="FICA." a={a} de={hit} x={1460} y={470} rot={-8} s={0.95} />
            <QuadroImpacto a={a} t={hit} x={1460} y={470} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.fica], 24, 0.45),
    hud: () => <H>{ET("JESUS FICA BRAVO?", -0.4, 960, 110, 92, -3)}</H>,
  },
  // 2 · "Ele fez um chicote e virou as mesas do templo." — estalo do chicote; a mesa tomba; pombas e moedas voam
  {
    de: M.fica + 0.75, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const crack = M.chicote + 0.12, hit = M.mesas + 0.05;
      const ang = acao(a, crack - 0.05, -60, 70, { prep: 0.22, dur: 0.14, recuo: 0.2 });
      const vira = ir(a, hit, hit + 0.3, 0, 1, Easing.in(Easing.quad));
      const foge = ir(a, hit + 0.1, hit + 1.4, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Em x={1180} y={1010}><MesaCambista vira={vira} /></Em>
            <Em x={1330} y={890}><MoedasVoando k={a - hit} n={14} /></Em>
            {[0, 1, 2].map((i) => {
              const [px, py, pr] = arco(a, hit + i * 0.1, hit + 1.2 + i * 0.1, [1000 + i * 40, 820], [1700 + i * 80, 160 + i * 60], 200);
              return a > hit + i * 0.1 ? <Em key={i} x={px} y={py} rot={pr * 0.3 - 10} s={0.9}><Pomba a={a} voa /></Em> : null;
            })}
            <Ps id="cb2" a={a} x={1500 + foge * 600} y={1060} s={1.15} rot={foge * 8} {...CAMBISTA(1)} expr={a > hit ? "medo" : "sorriso"} olho={[-14, -6]}
              maoE={a > hit ? [-150, -320] : [-60, -120]} maoD={a > hit ? [150, -320] : [60, -120]} />
            <Ps id="j2" a={a} x={640} y={1060} s={1.5} {...JESUS} expr="fala" boca={0.3} olho={[16, 0]} maoE={[-80, -130]} maoD={[160, -330]}
              frente={<Bravo />} objD={<g transform="translate(0 -10)"><Chicote ang={ang} a={a} /></g>} />
            <Impacto a={a} de={crack + 0.06} x={900} y={330} r={110} n={10} />
            <QuadroImpacto a={a} t={hit} x={1180} y={900} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.chicote + 0.18, M.mesas + 0.05], 18, 0.4),
  },
  // 3 · "Tá escrito: João 2:15." — o livro de João abre na escrivaninha; o selo 2:15 cai na página
  {
    de: M.escrito - 0.3, cam: (a, de) => camEntre(a, de, M.dois + 1.0, [1.0, 960, 560], [1.14, 960, 520]),
    cena: (a) => {
      const de = M.escrito - 0.3;
      const abre = ir(a, de, de + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      const t = M.dois;
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={980} h={520} abre={abre} titulo="JOÃO" capa="#6b3a2a" brilho={0.6 * k01(a, t, t + 0.4)} /></Em>
            {a > t && <Em x={1190} y={560} s={0.9}><g transform={`scale(${1 + 0.6 * (1 - mola(a, t))})`}><Selo n="2:15" r={130} rot={-8} /></g></Em>}
            <Impacto a={a} de={t} x={1190} y={560} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.dois], 12, 0.3),
  },
  // 4 · "Você imagina Jesus de cara fechada pra você, toda vez que você erra." — o rosto bravo nas nuvens; a ovelha pequena
  {
    de: M.imagina - 0.1, cam: (a) => camEntre(a, M.imagina, M.esquece, [1.0, 960, 540], [1.1, 960, 500]),
    cena: (a) => {
      const sobe = ir(a, M.imagina, M.cara + 0.3, 300, 0, Easing.out(Easing.cubic));
      const erros = [M.toda, M.toda + 0.4, M.erra];
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g opacity={0.92}><Ps id="j4" a={a} x={1180} y={1500 + sobe} s={2.7} {...JESUS} expr="calmo" olho={[-14, 16]} frente={<Bravo />} /></g>
            {erros.map((t, i) => (
              <PopIn key={i} a={a} t={t} x={[200, 640, 420][i]} y={[560, 520, 330][i]} s={1.6} rot={[-10, 8, -4][i]}>
                <g><path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke={COR.verm} strokeWidth={16} strokeLinecap="round" /></g>
              </PopIn>
            ))}
            <Ov a={a} x={400} y={1070} s={1.25} expr={a > M.toda ? "nervosa" : "triste"} suor={a > M.erra} olho={[16, -16]} maoE={[-70, -140]} maoD={[60, -150]} />
          </S_>
        </>
      );
    },
  },
  // 5 · "Esquece." — X vermelho na cara fechada; o rosto vira sorriso
  {
    de: M.esquece - 0.06, cam: push(1.1, 1.0, 960, 500, 960, 540),
    cena: (a) => {
      const lt = congela(a, [M.esquece], 5);
      const sorri = k01(lt, M.esquece + 0.45, M.esquece + 0.8);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            {sorri > 0 && <Brilho cx={1180} cy={640} rx={420 * sorri} ry={420 * sorri} cor="#fff1c4" op={0.7} />}
            <g opacity={0.92}><Ps id="j5" a={a} x={1180} y={1500} s={2.7} {...JESUS} expr={sorri > 0.5 ? "sorriso" : "calmo"} olho={[-14, 16]} frente={<Bravo k={1 - sorri} />} /></g>
            {sorri < 1 && <g opacity={1 - sorri}><XErrado cx={1180} cy={640} tam={560} de={q(M.esquece)} /></g>}
            <Ov a={a} x={400} y={1070} s={1.25} expr={sorri > 0.5 ? "feliz" : "boquiaberta"} olho={[16, -16]} maoE={[-70, -140]} maoD={[60, -150]} />
            <QuadroImpacto a={a} t={M.esquece} x={1180} y={640} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece], 18, 0.4),
  },
  // 6 · "Separei quatro vezes que Jesus ficou bravo." — pergaminho; os 4 selos carimbam
  {
    de: T.H3 - 0.05, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => (
      <>
        <F n="ep8/escrivaninha" />
        <S_><Pergaminho4 a={a} ts={[0, 1, 2, 3].map((i) => M.quatro + 0.1 + i * 0.3)} /></S_>
      </>
    ),
  },
  // 7 · "E em nenhuma delas ele tava bravo com quem queria chegar perto dele." — a ovelha chega perto; ele abre os braços
  {
    de: M.nenhuma - 0.3, cam: (a) => camEntre(a, M.nenhuma, M.dele + 0.6, [1.0, 960, 560], [1.1, 1040, 540]),
    cena: (a) => {
      const anda = ir(a, M.nenhuma - 0.2, M.dele, 0, 1, Easing.inOut(Easing.cubic));
      const abre = mola(a, M.chegar - 0.2);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {abre > 0.3 && <Brilho cx={1300} cy={760} rx={360} ry={360} cor="#fff1c4" op={0.5 * abre} />}
            <Ps id="j7" a={a} x={1360} y={1060} s={1.5} {...JESUS} expr="sorriso" olho={[-16, 4]} maoE={[-80 - 120 * abre, -140 - 100 * abre]} maoD={[80 + 60 * abre, -140 - 80 * abre]} />
            <Ov a={a} x={380 + anda * 620} y={1075 - Math.abs(Math.sin(anda * 14)) * 12 * (1 - anda)} s={1.3} expr={anda > 0.7 ? "feliz" : "doce"} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
  },
  // 8 · "E a quarta… termina com ele chorando." — o selo 4 vem pra frente; uma lágrima cai nele
  {
    de: T.H4 - 0.1, cam: (a) => camEntre(a, M.quarta - 0.1, M.chorando + 0.6, [1.0, 960, 540], [1.55, 1440, 580], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const [gx, gy] = arco(a, M.chorando - 0.25, M.chorando + 0.2, [1440, 120], [1440, 520], 0, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Pergaminho4 a={a} ts={[-9, -9, -9, -9]} foco={3} brilha={a > M.quarta ? [3] : []} />
            {a > M.chorando - 0.25 && a < M.chorando + 0.2 && <Em x={gx} y={gy} s={1.3}><Gota cor="#6fa3c8" /></Em>}
            {a > M.chorando + 0.2 && <Em x={1440} y={560} s={1.2}><path d="M-60 0 Q-30 -20 0 0 Q30 -20 60 0" fill="none" stroke="#6fa3c8" strokeWidth={6} opacity={1 - k01(a, M.chorando + 0.2, M.chorando + 0.9)} /></Em>}
            <Impacto a={a} de={M.chorando + 0.2} x={1440} y={560} r={70} n={6} />
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 1 · QUANDO VIRA COMÉRCIO
  // 9 · "Um: quando transformam a casa de Deus em comércio." — selo 1 sobre o templo; moedas caem em volta
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ep5/templo" />
        <S_>
          <SeloItem a={a} t={T.I1a + 0.2} n={1} />
          {a > M.comercio - 0.1 && <Em x={960} y={420}><MoedasVoando k={a - M.comercio + 0.1} n={16} seed={5} /></Em>}
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [T.I1a + 0.2], 14, 0.3),
  },
  // 10 · "Era Páscoa. O pátio do templo, onde o povo vinha orar, tava lotado de bois, ovelhas, pombas e mesas de dinheiro."
  //      — começa no homem orando; a feira pipoca em volta dele
  {
    de: T.I1b - 0.12, cam: (a) => camEntre(a, M.orar, M.dinheiro + 0.6, [1.35, 960, 560], [1.0, 960, 540], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Feira a={a} ts={[M.bois - 0.05, M.ovelhas - 0.05, M.pombas - 0.05, M.dinheiro - 0.15]} />
          <Orante a={a} x={960} y={1060} s={1.3} expr={a > M.dinheiro ? "triste" : "olhos-fechados"} />
          {a > M.dinheiro && <Balao x={1540} y={520} texto={"2 POMBAS,\n1 MOEDA!"} k={mola(a, M.dinheiro + 0.1)} tam={46} cauda={[90, 150]} />}
        </S_>
      </>
    ),
  },
  // 11 · "Jesus trançou um chicote de cordas," — close nas mãos: as cordas aparecem uma a uma
  {
    de: T.I1c - 0.12, cam: (a) => camEntre(a, T.I1c, M.cordas + 0.3, [1.12, 960, 520], [1.25, 960, 480]),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Ps id="j11" a={a} x={960} y={1300} s={2.4} {...JESUS} expr="calmo" olho={[0, 14]} maoE={[-40, -150]} maoD={[40, -150]}
            frente={<Bravo k={0.6} />} objD={<g transform="translate(-20 -10)"><Chicote a={a} trancando={k01(a, M.trancou, M.cordas + 0.2)} /></g>} />
        </S_>
      </>
    ),
  },
  // 12 · "virou as mesas, espalhou as moedas no chão" — antecipação, tombo, moedas voando
  {
    de: M.virou - 0.2, cam: (a) => camEntre(a, M.virou, M.chao + 0.4, [1.08, 1000, 580], [1.0, 960, 540]),
    cena: (a) => {
      const hit = M.mesasC;
      const empurra = acao(a, hit - 0.1, 0, 1, { prep: 0.3, dur: 0.12, recuo: 0.15 });
      const vira = ir(a, hit, hit + 0.35, 0, 1, Easing.in(Easing.quad));
      const hit2 = M.espalhou + 0.1;
      const [sx, sy] = amassa(a, [hit], 0.25);
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Em x={1150} y={1010}><MesaCambista vira={vira} /></Em>
            <Em x={1300} y={880}><MoedasVoando k={a - hit} n={14} /></Em>
            <Em x={1550} y={1010}><MesaCambista vira={ir(a, hit2, hit2 + 0.35, 0, 1, Easing.in(Easing.quad))} /></Em>
            <Em x={1700} y={880}><MoedasVoando k={a - hit2} n={14} seed={3} /></Em>
            <Ps id="j12" a={a} x={720 + empurra * 140} y={1060} s={1.45} ss={[sx, sy]} rot={empurra * 6} {...JESUS} expr="fala" boca={0.3} olho={[16, 6]} frente={<Bravo />}
              maoE={[-60 + empurra * 200, -150 - empurra * 30]} maoD={[60 + empurra * 230, -140 - empurra * 20]} />
            <QuadroImpacto a={a} t={hit} x={1150} y={900} r={260} />
            <Impacto a={a} de={hit2} x={1550} y={900} r={120} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.mesasC, M.espalhou + 0.1], 20, 0.4),
  },
  // 13 · "e disse: Tirem isso daqui. Não façam da casa do meu Pai um mercado." — os vendedores fogem
  {
    de: M.disse - 0.12, cam: (a) => camEntre(a, M.disse, M.mercado + 0.5, [1.0, 960, 560], [1.16, 820, 500]),
    cena: (a) => {
      const aponta = mola(a, M.tirem);
      const sai = ir(a, M.daqui, M.mercado, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Ps id="cb13" a={a} x={1400 + sai * 700} y={1060} s={1.1} {...CAMBISTA(2)} expr="medo" olho={[-12, -4]} maoE={[-110, -260]} maoD={[90, -150]} objD={<g transform="translate(0 20) scale(0.5)"><Gaiola /></g>} />
            <Ps id="cb13b" a={a} x={1150 + sai * 900} y={1070} s={1.05} {...CAMBISTA(0)} expr="medo" olho={[-12, -4]} maoE={[-150, -300]} maoD={[150, -300]} k={3} />
            <Ps id="j13" a={a} x={640} y={1080} s={1.75} {...JESUS} expr="fala" boca={0.15 + 0.6 * fala("J1", a)} olho={[16, -2]} frente={<Bravo />}
              maoE={[-80, -140]} maoD={[90 + 140 * aponta, -200 - 40 * aponta]} dedoD={aponta > 0.5} />
          </S_>
        </>
      );
    },
  },
  // 14 · "Quem chegava pra encontrar Deus dava de cara com uma feira." — a ovelha chega na porta do templo; um balcão na frente
  {
    de: T.I1d - 0.12, cam: (a) => camEntre(a, T.I1d, M.feira + 0.5, [1.0, 960, 540], [1.1, 900, 560]),
    cena: (a) => {
      const anda = ir(a, T.I1d, M.encontrar + 0.4, 0, 1, Easing.out(Easing.cubic));
      const balcao = M.cara1 - 0.1;
      const [sx, sy] = amassa(a, [balcao + 0.25], 0.25);
      return (
        <>
          <F n="ep5/templo" />
          <S_>
            <Ov a={a} x={240 + anda * 360} y={1075} s={1.35} ss={[sx, sy]} expr={a > balcao + 0.2 ? "boquiaberta" : "feliz"} reacao={a > balcao + 0.2} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
            <PopIn a={a} t={balcao} x={1100} y={1030} s={1.1}><MesaCambista /></PopIn>
            <PopIn a={a} t={balcao + 0.08} x={1320} y={1060} s={1.1}><Ps id="cb14" a={a} x={0} y={0} {...CAMBISTA(1)} expr="sorriso" olho={[-14, 0]} maoE={[-150, -240]} maoD={[60, -120]} /></PopIn>
            {a > M.feira - 0.1 && <Balao x={1450} y={460} texto={"OFERTA\nDO DIA!"} k={mola(a, M.feira - 0.1)} tam={52} cauda={[-80, 160]} />}
          </S_>
        </>
      );
    },
  },
  // 15 · "Se alguém já te fez sentir que precisa pagar pra chegar perto de Deus… não precisa." — a cancela sobe; DE GRAÇA
  {
    de: T.I1e - 0.12, cam: (a) => camEntre(a, T.I1e, M.precisa + 0.6, [1.0, 960, 560], [1.06, 980, 540]),
    cena: (a) => cenaGraca(a),
    tremor: (a) => tremor(a, [M.nao], 14, 0.3),
  },
];
void M.pagar; void M.joao;
