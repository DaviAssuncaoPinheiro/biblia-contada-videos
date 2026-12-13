// Planos do ep. 6 — abertura (gancho), item 1 (Daniel 10: a oração de 21 dias) e o pedido de comentário.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, Nota, XErrado } from "../../estilo/tintaPapel";
import { Pt } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, congela, QuadroImpacto, Rastro, SS, tremor, Velocidade } from "../../estilo/dinamica";
import { Brilhos, CarimboGrande, Carta, Em, Impacto, ir, mola, Poeira, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Sombra } from "../05-teste-dinamica/elenco";
import { Aviaozinho, Celular, Livro } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Balao, ET, F, Gloria, H, Mg, OracaoSobe, Ov, Plano, Ps, push, S_, Sb } from "./comum";
import { CalendarioDias, Carne, CartaoBatalha, CintoOuro, ColunaLuz, Dragao, Faiscas, LINHO, DANIEL, ListaNomes, Miguel, Placar, popK, Principe, Taca } from "./elenco";
import { T, fala, palavra as w } from "./tempos";

// ------------------------------------------------------------------ marcas (palavras)
export const M1_ = {
  diabo: w("H1", "diabo"), expulso: w("H1", "expulso"), ceu: w("H1", "céu."), e: T.H1 + 2.49, deus: w("H1", "Deus"), nem: w("H1", "nem"), levantar: w("H1", "levantar"), trono: w("H1", "trono."), mandou: w("H1", "Mandou"), anjo: w("H1", "anjo."),
  nome: w("H2", "nome"), miguel: w("H2", "Miguel."), biblia: w("H2", "Bíblia"), mostra: w("H2", "mostra"), miguel2: w("H2", "Miguel", 2), enfrentando: w("H2", "enfrentando"), tres: w("H2", "três"), vezes: w("H2", "vezes."),
  ultima: w("H3", "última,"), quem: w("H3", "quem"), derrotou: w("H3", "derrotou"), guerra: w("H3", "guerra."), seu: w("H3", "seu"), nomeL: w("H3", "nome"), lista: w("H3", "lista."),
  muita: w("H4", "Muita"), imagina: w("H4", "imagina"), rivais: w("H4", "rivais,"), empatados: w("H4", "empatados."), esquece: w("H4", "Esquece."), deus2: w("H4", "Deus", 2), rival: w("H4", "rival."), pro: w("H4", "Pro"), basta: w("H4", "basta"), anjo2: w("H4", "anjo."),
  um: T.I1a, oracao: w("I1a", "oração"), vinte: w("I1a", "vinte"), dias: w("I1a", "dias."),
  daniel: w("I1b", "Daniel"), orou: w("I1b", "orou."), tres2: w("I1b", "Três"), sem1: w("I1b", "sem"), carne: w("I1b", "carne,"), sem2: w("I1b", "sem", 2), vinho: w("I1b", "vinho."), nada: w("I1b", "nada"), resposta: w("I1b", "resposta."),
  ate: T.I1c, tigre: w("I1c", "Tigre,"), aparece: w("I1c", "aparece"), linho: w("I1c", "linho."), rosto: w("I1c", "Rosto"), relampago: w("I1c", "relâmpago."), olhos: w("I1c", "Olhos"), fogo: w("I1c", "fogo."),
  danielC: w("I1c", "Daniel"), cai: w("I1c", "cai"), chao: w("I1c", "chão,"), forca: w("I1c", "força."),
  naoT: T.A1, medo: w("A1", "medo,"), desde: w("A1", "Desde"), primeiro: w("A1", "primeiro"), dia: w("A1", "dia,"), palavras: w("A1", "palavras"), ouvidas: w("A1", "ouvidas."), eVim: w("A1", "E"), vim: w("A1", "vim"), delas: w("A1", "delas."),
  desde2: T.I1d, entao: w("I1d", "Então"), demorou: w("I1d", "demorou"), vinte2: w("I1d", "vinte"),
  principe: w("A2", "príncipe"), persia: w("A2", "Pérsia"), resistiu: w("A2", "resistiu"), vinte3: w("A2", "vinte"), masA: w("A2", "Mas"), miguelA: w("A2", "Miguel,"), primeiros: w("A2", "primeiros"), veio: w("A2", "veio"), ajudar: w("A2", "ajudar."),
  enquanto: T.I1e, calado: w("I1e", "calado,"), tinha: w("I1e", "tinha"), guerraE: w("I1e", "guerra"), oracaoE: w("I1e", "oração"), eMig: w("I1e", "E"), miguelE: w("I1e", "Miguel"), entrou: w("I1e", "entrou"),
  repara: T.I1f, oracaoF: w("I1f", "oração"), naoF: w("I1f", "não"), ignorada: w("I1f", "ignorada."), respondida: w("I1f", "respondida"), primeiroF: w("I1f", "primeiro"), so: w("I1f", "Só"), caminho: w("I1f", "caminho."),
  cta: T.M1, esperando: w("M1", "esperando"), escreve: w("M1", "escreve"), ta: w("M1", "tá", 2), caminhoM: w("M1", "caminho."),
};
const M = M1_;
// golpes fortes (para tremor/som)
export const GOLPE_GANCHO = M.expulso;
export const POUSO_MIGUEL = M.anjo;
export const GOLPE_PRINCIPE = M.miguelA + 0.32;

const k01 = (a: number, t0: number, t1: number) => ir(a, t0, t1, 0, 1);
/** chamas nos olhos (coordenadas da Pessoa) */
const OlhosFogo: React.FC<{ a: number; k: number }> = ({ a, k }) => k <= 0 ? null : (
  <g opacity={k}>
    {[-12, 13].map((x, i) => (
      <g key={x} transform={`translate(${x} -322) scale(${0.9 + 0.12 * Math.sin(a * 22 + i)})`}>
        <circle r={13} fill="#ffcf6a" opacity={0.7} />
        <path d="M0 6 C-10 0 -8 -12 0 -22 C2 -12 10 -10 6 0 C5 4 3 6 0 6 Z" fill="#f2903d" stroke={COR.tinta} strokeWidth={1.6} />
      </g>
    ))}
  </g>
);
/** zigue-zagues de relâmpago em volta de um ponto */
const Relampagos: React.FC<{ a: number; de: number; x: number; y: number; r?: number }> = ({ a, de, x, y, r = 200 }) => {
  if (a < de) return null;
  const f = Math.floor(a * 30 / 2);
  return (
    <g stroke="#f6e7a6" strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round">
      {[0, 1, 2, 3, 4, 5].map((i) => {
        if ((f + i) % 3 === 0) return null;
        const g = (i / 6) * Math.PI * 2 + 0.4, x0 = x + Math.cos(g) * r, y0 = y + Math.sin(g) * r;
        const d = `M${x0} ${y0} l${Math.cos(g) * 40 + 18} ${Math.sin(g) * 40 - 10} l-20 14 l${Math.cos(g) * 50} ${Math.sin(g) * 50}`;
        return <g key={i}><path d={d} /><path d={d} stroke={COR.tinta} strokeWidth={2} /></g>;
      })}
    </g>
  );
};

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · "O diabo já foi EXPULSO do céu" — diabo convencido no céu; coluna de luz; voa em arco pra fora (hit-stop + impacto)
  {
    de: 0, cam: push(1.0, 1.08, 960, 560, 960, 620),
    cena: (a) => {
      const hit = M.expulso;
      const lt = congela(a, [hit], 5);
      const P0: Pt = [960, 960], P1: Pt = [1780, 1500];
      const voa = lt > hit;
      const [x, y] = voa ? arco(lt, hit, hit + 0.9, P0, P1, 520, Easing.in(Easing.quad)) : [P0[0], P0[1], 0];
      const pos = (t: number): [number, number] => { const tt = congela(t, [hit], 5); if (tt <= hit) return P0; const [px, py] = arco(tt, hit, hit + 0.9, P0, P1, 520, Easing.in(Easing.quad)); return [px, py - 200]; };
      const [sx, sy] = amassa(a, [hit], 0.45);
      const olhaCima = a > hit - 0.35;
      return (
        <>
          <F n="ceu" />
          <S_>
            <ColunaLuz x={960} y={960} k={ir(a, hit - 0.25, hit, 0, 1) * (1 - k01(a, hit + 0.5, hit + 1.0))} larg={340} />
            {voa && <Rastro a={a} pos={pos} larg={110} cor="#3b3040" />}
            <Sb x={x} y={y} s={1.55} ss={voa ? [sx, sy] : [1, 1]} rot={voa ? (lt - hit) * 420 : 0} expr={voa ? "susto" : olhaCima ? "medo" : "ri"} olho={olhaCima ? [0, -14] : [6, 2]} fase={a * 5}
              chifre={balanco(a, [hit], 16, 3)} maoE={voa ? [-170, -300] : olhaCima ? [-150, -200] : [-70, -40]} maoD={voa ? [170, -300] : olhaCima ? [150, -200] : [70, -40]} />
            <QuadroImpacto a={a} t={hit} x={960} y={700} r={330} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.expulso], 22, 0.5),
    hud: () => <H>{ET("EXPULSO DO CÉU", M.ceu, 960, 170, 84, -3, COR.verm)}</H>,
  },
  // 2 · "E Deus nem precisou levantar do trono" — trono de luz tranquilo; o diabo passa caindo lá atrás
  {
    de: M.e - 0.08, cam: push(1.05, 1.14, 960, 520, 960, 500),
    cena: (a) => {
      const [x, y] = arco(a, M.e, M.e + 1.6, [1500, -200], [1700, 1300], -80, Easing.in(Easing.quad));
      return (
        <>
          <F n="trono" />
          <S_>
            <Gloria a={a} x={960} y={520} r={190} pulso={0.4 + 0.3 * Math.sin(a * 3)} />
            <Em x={x} y={y} s={0.4} rot={(a - M.e) * 300}><Sombra expr="susto" fase={a * 8} maoE={[-150, -260]} maoD={[150, -260]} /></Em>
            <Rastro a={a} pos={(t) => { const [px, py] = arco(t, M.e, M.e + 1.6, [1500, -200], [1700, 1300], -80, Easing.in(Easing.quad)); return [px, py - 60]; }} larg={40} cor="#3b3040" />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NEM LEVANTOU DO TRONO", M.nem, 960, 160, 66, -2)}</H>,
  },
  // 3 · "Mandou um anjo" — Miguel desce em arco e pousa (amassa + poeira), asas abrem com balanço
  {
    de: M.mandou - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const pouso = M.anjo + 0.05;
      const [x, y] = arco(a, M.mandou - 0.1, pouso, [1500, -420], [960, 980], 120, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [pouso], 0.3);
      const asas = a < pouso ? 0.35 : acao(a, pouso + 0.08, 0.35, 1, { prep: 0.1, recuo: 0.1, dur: 0.18, sobra: 0.15 });
      return (
        <>
          <F n="ceu" />
          <S_>
            <Mg a={a} x={x} y={y} s={1.25} ss={[sx, sy]} expr="firme" asas={asas} bat={balanco(a, [pouso + 0.2], 10, 1.6)} manto={balanco(a, [pouso], 18, 2)} espRot={-10} />
            <Poeira a={a} de={pouso} x={960} y={985} s={2.2} />
            <Impacto a={a} de={pouso} x={960} y={960} r={180} n={10} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.anjo + 0.05], 12, 0.35),
    hud: () => <H>{ET("UM ANJO", M.anjo, 1500, 300, 80, 3)}</H>,
  },
  // 4 · "O nome dele é Miguel" — close; a espada sobe e brilha
  {
    de: M.nome - 0.12, cam: push(1.15, 1.3, 960, 520, 960, 500),
    cena: (a) => {
      const rot = acao(a, M.miguel, 150, 0, { prep: 0.25, recuo: 0.12, dur: 0.16, sobra: 0.1 });
      return (
        <>
          <F n="ceu" />
          <S_>
            <Brilho cx={960} cy={520} rx={600} ry={420} cor="#fff3c4" op={0.6} />
            <Mg a={a} x={960} y={1150} s={1.6} expr={a > M.miguel ? "firme" : "calmo"} espRot={rot} maoD={[120, -170]} espBrilho={k01(a, M.miguel + 0.1, M.miguel + 0.4)} bat={balanco(a, [M.miguel], 6, 1.4)} />
            <Brilhos a={a} pts={[[1300, 220, 30], [1160, 140, 18], [1420, 320, 22]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MIGUEL", M.miguel, 520, 300, 120, -4, COR.verm)}{ET("O ARCANJO", M.miguel + 0.4, 520, 430, 60, 3)}</H>,
  },
  // 5 · "E a Bíblia mostra Miguel enfrentando o diabo três vezes" — a Bíblia abre e solta 3 cartões
  {
    de: M.biblia - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const abre = M.biblia + 0.1;
      const cards: { t: number; p: Pt; n: number; r: string; tt: string }[] = [
        { t: M.mostra, p: [430, 470], n: 1, r: "DN 10", tt: "A ORAÇÃO" },
        { t: M.miguel2, p: [960, 430], n: 2, r: "JD 9", tt: "O CORPO" },
        { t: M.enfrentando, p: [1490, 470], n: 3, r: "AP 12", tt: "A GUERRA" },
      ];
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform="translate(960 880)"><Livro aberto={a > abre ? 1 : 0} brilho={k01(a, abre, abre + 0.4)} s={2.2} /></g>
            {cards.map((c) => {
              if (a < c.t) return null;
              const [x, y, g] = arco(a, c.t, c.t + 0.45, [960, 840], c.p, 220, Easing.out(Easing.quad));
              const [sx, sy] = amassa(a, [c.t + 0.45], 0.18);
              return (
                <g key={c.n} transform={`translate(${x} ${y}) rotate(${(1 - k01(a, c.t, c.t + 0.45)) * (g * 0.2) + (c.n - 2) * 4}) scale(${0.75 * sx} ${0.75 * sy})`}>
                  <CartaoBatalha n={c.n} ref_={c.r} titulo={c.tt} escuro={c.n === 3}>
                    <g transform="translate(-80 150) scale(0.32)"><Miguel expr="firme" espRot={20} /></g>
                    {c.n === 3 ? <g transform="translate(90 160) scale(0.2)"><Dragao fase={a * 2} /></g> : <g transform="translate(90 150) scale(0.42)"><Sombra expr={c.n === 1 ? "bravo" : "sonso"} fase={a * 4} /></g>}
                  </CartaoBatalha>
                </g>
              );
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("3 VEZES", M.tres, 960, 150, 92, -3, COR.verm)}</H>,
  },
  // 6 · "E na última…" — o cartão 3 cresce e escurece: dragão contra Miguel
  {
    de: M.ultima - 0.15, cam: push(1.0, 1.18, 960, 540, 960, 520),
    cena: (a) => (
      <>
        <F n="guerra" />
        <S_>
          <g transform={`translate(960 560) scale(${1.45 + k01(a, M.ultima, M.ultima + 1.6) * 0.15}) rotate(-2)`}>
            <CartaoBatalha n={3} ref_="AP 12" titulo="A GUERRA" escuro>
              <g transform="translate(-90 160) scale(0.36)"><Miguel expr="firme" espRot={acao(a, M.ultima + 0.6, 30, -40, { recuo: 0.3 })} espBrilho={0.6} bat={Math.sin(a * 5) * 6} /></g>
              <g transform="translate(100 170) scale(0.22)"><Dragao fase={a * 2.4} boca={0.3 + 0.3 * Math.sin(a * 4)} /></g>
            </CartaoBatalha>
          </g>
        </S_>
      </>
    ),
  },
  // 7 · "quem mais derrotou o diabo naquela guerra" — lista com nomes borrados
  {
    de: M.quem - 0.15, cam: push(1.05, 1.15, 960, 520),
    cena: (a) => (
      <>
        <F n="escuro" />
        <S_>
          <g transform="translate(960 540) scale(1.05)"><ListaNomes titulo="DERROTARAM O DIABO" nomes={["MIGUEL", null, null, null, null]} mostra={1 + Math.floor(ir(a, M.derrotou, M.guerra + 0.3, 0, 4.99))} /></g>
          <Brilhos a={a} pts={[[640, 300, 16], [1300, 280, 20], [1360, 760, 14]]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("QUEM MAIS?", M.derrotou, 1500, 300, 80, 4, COR.verm)}</H>,
  },
  // 8 · "E o seu nome pode estar nessa lista" — a ovelha pula de surpresa; linha vazia brilha "VOCÊ?"
  {
    de: M.seu - 0.25, cam: push(1.0, 1.08, 960, 540, 1000, 520),
    cena: (a) => {
      const pulo = M.seu + 0.05, pousa = pulo + 0.45;
      const [x, y] = a > pulo ? arco(a, pulo, pousa, [520, 980], [520, 980], 140) : [520, 980];
      const [sx, sy] = amassa(a, [pulo, pousa], 0.25);
      return (
        <>
          <F n="escuro" />
          <S_>
            <g transform="translate(1250 520)"><ListaNomes titulo="DERROTARAM O DIABO" nomes={["MIGUEL", null, null, "VOCÊ?"]} destaque={3} brilho={k01(a, M.nomeL, M.nomeL + 0.4)} /></g>
            <Brilho cx={1250} cy={680} rx={360} ry={90} cor="#fff3c4" op={0.5 * k01(a, M.nomeL, M.nomeL + 0.4)} />
            <Ov a={a} x={x} y={y} s={1.3} ss={[sx, sy]} expr={a > pulo ? "boquiaberta" : "surpresa"} olho={[14, -6]} maoD={a > pulo ? [90, -200] : undefined} />
            <Brilhos a={a} pts={[[1500, 640, 18], [1010, 700, 14]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("O SEU NOME?", M.nomeL, 520, 300, 70, -3, COR.verm)}</H>,
  },
  // 9 · "Muita gente imagina Deus e o diabo como dois rivais, empatados" — placar 0 × 0, dois exércitos
  {
    de: M.muita - 0.12, cam: push(1.0, 1.06, 960, 520),
    cena: (a) => {
      const pisc = a > M.empatados && Math.floor(a * 6) % 2 === 0;
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform={`translate(960 ${acao(a, M.muita + 0.1, -500, 360, { prep: 0.1, recuo: 0.02, dur: 0.2, sobra: 0.06 })}) scale(1.05)`}>
              <Placar pisca={pisc} />
            </g>
            {[0, 1, 2, 3].map((i) => <Ps key={i} id={`an${i}`} a={a} k={i} x={180 + i * 120} y={1000 - (i % 2) * 30} s={0.5} {...LINHO} brilho={0.3} expr="calmo" />)}
            {[0, 1, 2, 3].map((i) => <Sb key={i} x={1360 + i * 130} y={1000 - (i % 2) * 30} s={0.55} expr="bravo" fase={a * 4 + i} olho={[-10, 0]} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("RIVAIS?", M.rivais, 960, 820, 72, -2)}{ET("EMPATADOS?", M.empatados, 960, 820, 72, 2, COR.verm)}</H>,
  },
  // 10 · "Esquece." — o placar amassa e é jogado fora (hit-stop + X)
  {
    de: M.esquece - 0.1, cam: push(1.06, 1.06, 960, 520),
    cena: (a) => {
      const hit = M.esquece + 0.05;
      const lt = congela(a, [hit], 5);
      const [sx, sy] = amassa(a, [hit], 0.45);
      const [x, y, g] = lt > hit + 0.35 ? arco(lt, hit + 0.35, hit + 1.0, [960, 360], [1900, 1300], 260, Easing.in(Easing.quad)) : [960, 360, 0];
      const amassado = k01(a, hit, hit + 0.3);
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform={`translate(${x} ${y}) rotate(${g * 0.6}) scale(${1.05 * sx * (1 - amassado * 0.55)} ${1.05 * sy * (1 - amassado * 0.4)})`}><Placar /></g>
            <QuadroImpacto a={a} t={hit} x={960} y={380} r={300} />
          </S_>
          <H><XErrado cx={960} cy={380} tam={360} de={q(M.esquece)} /></H>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.05], 18, 0.45),
  },
  // 11 · "Deus não tem rival" — luz gigante; o diabo é do tamanho de um inseto
  {
    de: M.deus2 - 0.12, cam: push(1.0, 1.1, 960, 560, 960, 700),
    cena: (a) => (
      <>
        <F n="trono" />
        <S_>
          <Gloria a={a} x={960} y={420} r={360} pulso={0.5 + 0.2 * Math.sin(a * 2)} />
          <Sb x={1380} y={880} s={0.36} ss={amassa(a, [M.rival], 0.3)} expr="medo" olho={[0, -12]} fase={a * 6} suor={a > M.rival} maoE={[-60, -200]} maoD={[60, -200]} />
          <Impacto a={a} de={M.rival} x={1380} y={840} r={50} n={6} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("DEUS NÃO TEM RIVAL", M.deus2, 960, 160, 76, -2)}</H>,
  },
  // 12 · "Pro diabo, basta um anjo" — Miguel bate a espada na mão; o diabo sua
  {
    de: M.pro - 0.12, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const bate = [M.basta, M.anjo2];
      const rot = -70 + 25 * Math.max(0, ...bate.map((t) => (a > t - 0.15 && a < t + 0.25 ? Math.sin(((a - t + 0.15) / 0.4) * Math.PI) : 0)));
      return (
        <>
          <F n="ceu" />
          <S_>
            <Mg a={a} x={620} y={990} s={1.2} expr="firme" espRot={rot} maoD={[110, -170]} maoE={[60, -150]} olho={[8, 0]} />
            <Sb x={1340} y={990} s={1.25} expr="medo" olho={[-14, 0]} fase={a * 5} suor={a > M.basta} ss={amassa(a, bate, 0.12)} maoE={[-130, -60]} maoD={[130, -60]} />
            <Impacto a={a} de={M.basta} x={690} y={810} r={50} n={6} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("BASTA UM ANJO", M.basta, 960, 160, 84, -2, COR.verm)}</H>,
  },

  // ================================================================ ITEM 1 · DANIEL 10
  // 13 · "Um: a oração que demorou vinte e um dias" — calendário riscando 1→21
  {
    de: M.um - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <g transform="translate(980 560) scale(1.05)"><CalendarioDias titulo="ORAÇÃO DE DANIEL" riscados={ir(a, M.oracao, M.dias + 0.2, 0, 21)} /></g>
          <Ov a={a} x={300} y={990} s={1.0} expr={a > M.dias ? "boquiaberta" : "surpresa"} olho={[14, -8]} />
        </S_>
        <H><Nota x={1380} y={950} grande="21 DIAS" de={q(M.vinte)} rot={-6} /></H>
      </>
    ),
  },
  // 14 · "O profeta Daniel orou. Três semanas de luto" — Daniel na janela; a oração sobe
  {
    de: T.I1b - 0.12, cam: push(1.0, 1.1, 1100, 560, 1150, 520),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <Ps id="dan" a={a} x={1000} y={990} s={1.45} {...DANIEL} expr="olhos-fechados" maoE={[-22, -180 + Math.sin(a * 2) * 3]} maoD={[22, -180 + Math.sin(a * 2) * 3]} />
          <OracaoSobe a={a} de={M.orou} x={1000} y={520} alt={480} />
          <g transform={`translate(1640 ${acao(a, M.tres2, -400, 300, { prep: 0.1, recuo: 0.03, dur: 0.18, sobra: 0.08 })}) rotate(${balanco(a, [M.tres2 + 0.3], 6, 1.4)}) scale(0.36)`}>
            <CalendarioDias titulo="3 SEMANAS" riscados={ir(a, M.tres2 + 0.3, T.I1c, 0, 21)} />
          </g>
        </S_>
      </>
    ),
    hud: () => <H>{ET("DANIEL", M.daniel, 640, 300, 72, -3)}{ET("3 SEMANAS DE LUTO", M.tres2, 640, 420, 54, 2, COR.verm)}</H>,
  },
  // 15 · "sem carne, sem vinho" — prato e taça com X
  {
    de: M.sem1 - 0.12, cam: push(1.05, 1.1, 960, 560),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <path d="M260 760 L1660 760 L1700 820 L220 820 Z" fill="#9c7a52" stroke={COR.tinta} strokeWidth={6} />
          <g transform={`translate(640 ${700 - 40 * popK(k01(a, M.sem1 - 0.1, M.sem1 + 0.25))}) scale(${1.4 * popK(k01(a, M.sem1 - 0.15, M.sem1 + 0.2))})`}><Carne /></g>
          <g transform={`translate(1280 ${750}) scale(${1.5 * popK(k01(a, M.sem2 - 0.15, M.sem2 + 0.2))})`}><Taca /></g>
          <Xis a={a} de={M.carne} cx={640} cy={640} tam={260} sw={18} />
          <Xis a={a} de={M.vinho} cx={1280} cy={600} tam={260} sw={18} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("SEM CARNE", M.carne, 640, 300, 64, -2)}{ET("SEM VINHO", M.vinho, 1280, 300, 64, 2)}</H>,
  },
  // 16 · "E nada de resposta." — Daniel olha a janela; balão vazio "…"
  {
    de: M.nada - 0.35, cam: push(1.12, 1.0, 1150, 520, 960, 540),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <Ps id="dan2" a={a} x={1000} y={990} s={1.45} {...DANIEL} expr="triste" olho={[10, -8]} maoE={[-70, -110]} maoD={[70, -110]} />
          <Balao x={1340} y={420} texto="…" k={mola(a, M.nada + 0.2)} tam={90} cauda={[-200, 200]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("NADA DE RESPOSTA", M.resposta, 600, 300, 66, -2)}</H>,
  },
  // 17 · "Até que, na beira do rio Tigre…" — Daniel caminha à beira do rio
  {
    de: M.ate - 0.12, cam: push(1.0, 1.08, 900, 560, 980, 560),
    cena: (a) => {
      const x = ir(a, M.ate, M.aparece, 520, 820);
      const passo = Math.abs(Math.sin(a * 6)) * 10;
      return (
        <>
          <F n="rio" />
          <S_>
            <Ps id="dan3" a={a} x={x} y={960 - passo} s={1.0} {...DANIEL} expr="triste" olho={[10, 2]} maoE={[-60, -110 + passo]} maoD={[60, -110 - passo]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("RIO TIGRE", M.tigre, 1300, 300, 72, 2)}</H>,
  },
  // 18 · "aparece um homem vestido de linho" — estouro de luz; Daniel recua
  {
    de: M.aparece - 0.2, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const t = M.aparece + 0.05;
      const sobe = acao(a, t, 0, 1, { prep: 0.2, recuo: 0.1, dur: 0.18, sobra: 0.1 });
      const recua = acao(a, t + 0.1, 0, -120, { prep: 0.08, recuo: 0.1, dur: 0.15, sobra: 0.1 });
      return (
        <>
          <F n="rio" />
          <S_>
            <Brilho cx={1250} cy={620} rx={520 * Math.max(0.01, sobe)} ry={480 * Math.max(0.01, sobe)} cor="#fff6d8" op={0.95} />
            {a > t && <g opacity={Math.min(1, sobe)}><Ps id="lin" a={a} x={1250} y={980} s={1.35 * (0.5 + 0.5 * sobe)} {...LINHO} expr="calmo" frente={<CintoOuro />} /></g>}
            <Ps id="dan4" a={a} x={620 + recua} y={980} s={1.1} {...DANIEL} expr={a > t ? "espanto" : "triste"} olho={[14, -4]} maoE={a > t ? [-90, -280] : [-60, -110]} maoD={a > t ? [90, -280] : [60, -110]} />
            <QuadroImpacto a={a} t={t} x={1250} y={640} r={300} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VESTIDO DE LINHO", M.linho, 1250, 200, 62, 2)}</H>,
  },
  // 19 · "Rosto como relâmpago. Olhos como tochas de fogo." — close no rosto
  {
    de: M.rosto - 0.12, cam: push(1.0, 1.12, 960, 520, 960, 500),
    cena: (a) => (
      <>
        <F n="rio" />
        <S_>
          <Brilho cx={960} cy={560} rx={700} ry={520} cor="#fff6d8" op={0.9} />
          <Ps id="lin2" a={a} x={960} y={1560} s={2.75} {...LINHO} expr="calmo" frente={<><CintoOuro /><OlhosFogo a={a} k={k01(a, M.olhos, M.olhos + 0.3)} /></>} />
          <Relampagos a={a} de={M.relampago} x={960} y={680} r={260} />
        </S_>
      </>
    ),
    tremor: (a) => (a > M.relampago && a < M.relampago + 0.6 ? tremor(a, [M.relampago], 8, 0.5) : [0, 0]),
    hud: () => <H>{ET("RELÂMPAGO", M.relampago, 400, 400, 66, -4)}{ET("TOCHAS DE FOGO", M.olhos, 1500, 400, 62, 4, COR.verm)}</H>,
  },
  // 20 · "Daniel cai no chão, sem força." — cai para trás (arco curto) e amassa
  {
    de: M.danielC - 0.1, cam: push(1.0, 1.05, 960, 580),
    cena: (a) => {
      const t = M.cai, chao = M.chao + 0.05;
      const g = a < t ? 0 : ir(a, t, chao, 0, -78, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [chao], 0.3);
      return (
        <>
          <F n="rio" />
          <S_>
            <Brilho cx={1400} cy={600} rx={460} ry={420} cor="#fff6d8" op={0.9} />
            <Ps id="lin3" a={a} x={1400} y={980} s={1.3} {...LINHO} expr="calmo" olho={[-10, 4]} frente={<CintoOuro />} />
            <Em x={720} y={960} rot={g}><SS s={[sx, sy]}><Ps id="dan5" a={a} x={0} y={0} s={1.1} {...DANIEL} expr={a > chao ? "olhos-fechados" : "espanto"} maoE={[-120, -300]} maoD={[120, -300]} /></SS></Em>
            <Poeira a={a} de={chao} x={600} y={965} s={1.6} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.chao + 0.05], 8, 0.3),
    hud: () => <H>{ET("SEM FORÇA", M.forca, 640, 300, 72, -3)}</H>,
  },
  // 21 · "Não tenha medo, Daniel." — o anjo se inclina e toca Daniel (boca sincronizada)
  {
    de: M.naoT - 0.12, cam: push(1.05, 1.12, 960, 560, 920, 540),
    cena: (a) => {
      const toca = acao(a, M.medo, 0, 1, { prep: 0.2, recuo: 0.15, dur: 0.25, sobra: 0.05 });
      return (
        <>
          <F n="rio" />
          <S_>
            <Brilho cx={1180} cy={600} rx={500} ry={440} cor="#fff6d8" op={0.9} />
            <Em x={1180} y={980} rot={-8}><Ps id="lin4" a={a} x={0} y={0} s={1.3} {...LINHO} expr="fala" boca={fala("A1", a)} olho={[-14, 6]} maoE={[-80 - 90 * toca, -170 + 30 * toca]} frente={<CintoOuro />} /></Em>
            <Ps id="dan6" a={a} x={700} y={1030} s={1.1} rot={-6} {...DANIEL} expr={a > M.medo + 0.4 ? "surpresa" : "medo"} olho={[14, -10]} maoE={[-80, -60]} maoD={[80, -60]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO TENHA MEDO", M.medo, 700, 300, 66, -3)}</H>,
  },
  // 22 · "Desde o primeiro dia, as suas palavras foram ouvidas." — DIA 1 carimbado
  {
    de: M.desde - 0.12, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => (
      <>
        <F n="quarto" />
        <S_>
          <g transform="translate(960 540) scale(1.05)"><CalendarioDias titulo="ORAÇÃO DE DANIEL" destaque={a > M.primeiro ? 0 : -1} /></g>
          <OracaoSobe a={a} de={M.palavras} x={690} y={430} alt={430} n={6} />
        </S_>
        <H>
          <CarimboGrande texto="OUVIDA" a={a} de={M.ouvidas} x={1180} y={700} s={0.6} rot={-10} />
        </H>
      </>
    ),
    tremor: (a) => tremor(a, [M.ouvidas], 10, 0.3),
    hud: () => <H>{ET("DESDE O 1º DIA", M.primeiro, 960, 120, 64, -2, COR.verm)}<Carimbo texto="DN 10:12" de={q(M.desde)} /></H>,
  },
  // 23 · "E eu vim por causa delas." — o anjo desce do céu seguindo o rastro da oração
  {
    de: M.eVim - 0.1, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const [x, y] = arco(a, M.eVim, M.delas + 0.3, [1700, -200], [1100, 900], 60, Easing.out(Easing.quad));
      return (
        <>
          <F n="ceu" />
          <S_>
            <OracaoSobe a={a} de={M.eVim - 2} x={1100} y={1000} alt={900} n={9} />
            <Brilho cx={x} cy={y - 260} rx={260} ry={300} cor="#fff6d8" op={0.9} />
            <Ps id="lin5" a={a} x={x} y={y} s={0.9} {...LINHO} expr="fala" boca={fala("A1", a)} maoE={[-110, -260]} maoD={[110, -260]} frente={<CintoOuro />} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("POR CAUSA DELAS", M.vim, 600, 300, 64, -3)}</H>,
  },
  // 24 · "Desde o primeiro dia? Então por que demorou vinte e um?" — ovelha confusa diante do calendário
  {
    de: M.desde2 - 0.12, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const coca = Math.sin(a * 14) * 8;
      return (
        <>
          <F n="quarto" />
          <S_>
            <g transform="translate(1180 520) scale(0.95)"><CalendarioDias titulo="ORAÇÃO DE DANIEL" destaque={a > M.demorou ? 20 : 0} riscados={a > M.entao ? ir(a, M.entao, M.vinte2 + 0.3, 1, 21) : 1} /></g>
            <Ov a={a} x={420} y={990} s={1.25} expr="nervosa" olho={[16, -6]} maoD={a > M.entao ? [40 + coca, -250] : undefined} />
            {a > M.entao && <text x={430} y={560 - 30 * popK(k01(a, M.entao, M.entao + 0.3))} fontFamily={FONTE.titulo} fontSize={140 * popK(k01(a, M.entao, M.entao + 0.3))} fill={COR.verm} textAnchor="middle">?</text>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DIA 1 → DIA 21?", M.demorou, 1180, 950, 60, 2, COR.verm)}</H>,
  },
  // 25 · "O príncipe do reino da Pérsia me resistiu vinte e um dias" — empurra-empurra no céu escuro
  {
    de: M.principe - 0.2, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const hit = M.resistiu;
      const tr = a > hit ? Math.sin(a * 60) * 4 : 0;
      const choque = acao(a, hit, 0, 1, { prep: 0.25, recuo: 0.4, dur: 0.1, sobra: 0.05 });
      const dia = Math.min(21, Math.max(1, Math.floor(ir(a, M.vinte3 - 0.6, M.vinte3 + 0.7, 1, 21.99))));
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={560 + choque * 130 + tr} y={980} rot={10 * choque}><Ps id="lin6" a={a} x={0} y={0} s={1.2} {...LINHO} brilho={0.6} expr={a > hit ? "medo" : "fala"} boca={fala("A2", a)} maoE={[60, -230]} maoD={[110, -200]} frente={<CintoOuro />} /></Em>
            <Em x={1280 - choque * 40 - tr} y={980}><Principe expr={a > hit ? "esforco" : "ri"} olho={[-14, 0]} fase={a * 5} capa={Math.sin(a * 3) * 10} maoE={[-160, -200]} maoD={[150, -60]} /></Em>
            <Impacto a={a} de={hit} x={900} y={760} r={90} n={10} />
            {a > hit && <Velocidade a={a} de={hit} ate={M.masA} x={900} y={760} r={110} n={7} abre={160} />}
          </S_>
          <H>{a > M.vinte3 - 0.6 && <g filter="url(#tinta)"><text x={960} y={230} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={130} fill="#f6edd8" stroke={COR.tinta} strokeWidth={5}>DIA {dia}</text></g>}</H>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.resistiu], 12, 0.4),
    hud: () => <H>{ET("PRÍNCIPE DA PÉRSIA", M.persia, 1280, 400, 58, 3, COR.verm)}</H>,
  },
  // 26 · "Mas Miguel, um dos primeiros príncipes, veio me ajudar." — Miguel mergulha; o príncipe é arremessado
  {
    de: M.masA - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const hit = GOLPE_PRINCIPE;
      const lt = congela(a, [hit], 5);
      const [mx, my, mg] = lt < hit ? arco(lt, M.miguelA - 0.15, hit, [1900, -300], [1120, 980], 60, Easing.in(Easing.quad)) : [1120, 980, 0];
      const posM = (t: number): [number, number] => { const tt = congela(t, [hit], 5); const [px, py] = tt < hit ? arco(tt, M.miguelA - 0.15, hit, [1900, -300], [1120, 980], 60, Easing.in(Easing.quad)) : [1120, 980]; return [px, py - 300]; };
      const [px, py] = lt > hit ? arco(lt, hit, hit + 0.8, [1300, 980], [2300, 400], 320, Easing.out(Easing.quad)) : [1300, 980];
      const [sx, sy] = amassa(a, [hit], 0.4);
      const voando = lt < hit;
      return (
        <>
          <F n="guerra" />
          <S_>
            <Ps id="lin7" a={a} x={520} y={980} s={1.15} {...LINHO} brilho={0.6} expr={a > M.veio ? "sorriso" : "surpresa"} boca={fala("A2", a)} olho={[14, -4]} frente={<CintoOuro />} />
            {lt < hit + 0.8 && <Em x={px} y={py} rot={lt > hit ? (lt - hit) * 500 : 0}><SS s={[sx, sy]}><Principe expr={lt > hit ? "tonto" : "susto"} olho={[14, -10]} fase={a * 6} maoE={[-160, -260]} maoD={[160, -260]} /></SS></Em>}
            {voando && <Rastro a={a} pos={posM} larg={90} cor="#e2b44a" />}
            <Mg a={a} x={mx} y={my} s={1.2} rot={voando ? mg * 0.15 - 20 : 0} expr={a > M.veio + 0.2 ? "sorri" : "grita"} asas={voando ? 0.5 : 1} bat={balanco(a, [hit], 14, 2)} espRot={voando ? -60 : acao(a, hit, -60, 40, { prep: 0.05, recuo: 0.05, dur: 0.1, sobra: 0.15 })} espBrilho={0.8} manto={balanco(a, [hit], 20, 2)} />
            <QuadroImpacto a={a} t={hit} x={1250} y={720} r={340} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [GOLPE_PRINCIPE], 24, 0.5),
    hud: () => <H>{ET("MIGUEL!", M.miguelA, 1500, 200, 92, 4, COR.verm)}{ET("UM DOS PRIMEIROS PRÍNCIPES", M.primeiros, 960, 330, 52, -2)}<Carimbo texto="DN 10:13" de={q(M.miguelA + 0.3)} /></H>,
  },
  // 27 · "Enquanto Daniel achava que Deus estava calado, tinha uma guerra acontecendo" — tela dividida
  {
    de: M.enquanto - 0.12, cam: push(1.0, 1.03, 960, 540),
    cena: (a) => {
      const exp = a > M.guerraE;
      const clash = [M.guerraE, M.guerraE + 0.8, M.oracaoE, M.oracaoE + 0.7];
      const lado = (t: number) => clash.some((c) => t > c && t < c + 0.12);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 50% 0 0)" }}>
            <div style={{ position: "absolute", inset: 0, transform: "translateX(-860px)" }}>
              <F n="quarto" />
              <S_>
                <Ps id="dan7" a={a} x={1340} y={990} s={1.3} {...DANIEL} expr="olhos-fechados" maoE={[-22, -180]} maoD={[22, -180]} />
                <OracaoSobe a={a} de={M.enquanto} x={1340} y={560} alt={500} n={5} />
              </S_>
            </div>
          </div>
          <div style={{ position: "absolute", inset: 0, clipPath: "inset(0 0 0 50%)", transform: exp ? `translate(${Math.sin(a * 70) * (lado(a) ? 10 : 2)}px, 0)` : undefined }}>
            <F n="guerra" />
            <S_>
              <Em x={1250 + (lado(a) ? 30 : 0)} y={900}><Principe expr={exp ? "esforco" : "ri"} olho={[14, 0]} fase={a * 5} maoE={[-150, -200]} maoD={[160, -220]} /></Em>
              <Mg a={a} x={1620} y={920} s={0.95} esp expr="grita" espRot={exp ? -30 + Math.sin(a * 9) * 40 : -20} espBrilho={0.6} bat={Math.sin(a * 6) * 8} />
              {clash.map((c) => <Faiscas key={c} a={a} t={c} x={1450} y={560} r={150} />)}
            </S_>
          </div>
          <S_><path d="M960 -20 L956 1100" stroke={COR.tinta} strokeWidth={12} /></S_>
        </>
      );
    },
    hud: () => <H>{ET("AQUI: SILÊNCIO", M.calado, 480, 160, 58, -2)}{ET("LÁ: GUERRA", M.guerraE, 1440, 160, 64, 2, COR.verm)}</H>,
  },
  // 28 · "E Miguel entrou nela." — golpe de Miguel em close
  {
    de: M.eMig - 0.1, cam: push(1.15, 1.25, 1100, 520),
    cena: (a) => {
      const hit = M.entrou + 0.05;
      const rot = acao(a, hit, -80, 60, { prep: 0.25, recuo: 0.2, dur: 0.1, sobra: 0.15 });
      return (
        <>
          <F n="guerra" />
          <S_>
            <Em x={1460 + acao(a, hit, 0, 120, { prep: 0.1, recuo: 0, dur: 0.12 })} y={960}><Principe expr={a > hit ? "tonto" : "esforco"} olho={[-14, 0]} fase={a * 5} maoE={[-150, -230]} maoD={[150, -230]} /></Em>
            <Mg a={a} x={860} y={980} s={1.2} expr="grita" espRot={rot} maoD={[120, -240]} espBrilho={0.9} bat={balanco(a, [hit], 12, 2)} manto={balanco(a, [hit], 18, 2)} />
            <Faiscas a={a} t={hit} x={1240} y={660} r={200} />
            <QuadroImpacto a={a} t={hit} x={1240} y={660} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.entrou + 0.05], 18, 0.4),
  },
  // 29 · "Repara: a oração não foi ignorada. Foi respondida no primeiro dia." — carta da oração; IGNORADA riscado; RESPONDIDA
  {
    de: M.repara - 0.12, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S_>
          <g transform={`translate(960 520) rotate(-3) scale(${4.2 * popK(k01(a, M.repara - 0.1, M.repara + 0.3))})`}><Carta /></g>
          <text x={960} y={330} textAnchor="middle" fontFamily={FONTE.mao} fontSize={54} fill={COR.tinta} opacity={k01(a, M.repara, M.repara + 0.3)}>a oração de Daniel</text>
        </S_>
        <H>
          {a > M.oracaoF && a < M.respondida - 0.1 && <g>{ET("IGNORADA", M.oracaoF, 960, 820, 84, -2, COR.tinta)}<Xis a={a} de={M.ignorada} cx={960} cy={820} tam={320} sw={20} /></g>}
          <CarimboGrande texto="RESPONDIDA" a={a} de={M.respondida} x={960} y={560} s={0.55} rot={-9} />
          {a > M.primeiroF && <Nota x={1240} y={860} grande="no 1º dia" de={q(M.primeiroF)} rot={-4} />}
        </H>
      </>
    ),
    tremor: (a) => tremor(a, [M.respondida], 10, 0.3),
  },
  // 30 · "Só estava a caminho." — aviãozinho atravessa as nuvens; barra A CAMINHO…
  {
    de: M.so - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const [x, y, g] = arco(a, M.so, M.cta - 0.2, [200, 360], [1500, 640], 160);
      const prog = k01(a, M.so, M.cta - 0.2);
      return (
        <>
          <F n="ceu" />
          <S_>
            <g transform={`translate(${x} ${y}) rotate(${g}) scale(2.2)`}><Aviaozinho /></g>
            <Ov a={a} x={1640} y={990} s={1.0} expr={a > M.caminho ? "feliz" : "surpresa"} olho={[-14, -10]} />
            <g transform="translate(960 840)">
              <rect x={-360} y={-36} width={720} height={72} rx={36} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <rect x={-350} y={-26} width={700 * prog} height={52} rx={26} fill="#5f8a62" />
              <text x={0} y={18} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={50} fill={COR.tinta}>A CAMINHO…</text>
            </g>
          </S_>
        </>
      );
    },
  },
  // 31 · M1 "Se você tá esperando a resposta de uma oração, escreve aqui embaixo: tá a caminho." — celular + comentários pipocando
  {
    de: M.cta - 0.12, virada: true, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const txt = "TÁ A CAMINHO";
      const n = Math.round(ir(a, M.escreve, M.caminhoM + 0.3, 0, txt.length));
      const bolhas: [number, number, number][] = [[380, 300, M.ta], [1500, 360, M.ta + 0.35], [420, 620, M.ta + 0.7], [1560, 680, M.ta + 1.0]];
      return (
        <>
          <F n="ceu" />
          <S_>
            <Ov a={a} x={560} y={1010} s={1.2} expr="doce" olho={[16, -10]} maoE={[60, -170]} maoD={[110, -180]} />
            <g transform="translate(1060 500) scale(2.3) rotate(4)">
              <Celular>
                <text x={0} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={13} fill={COR.tinta}>comentar</text>
                <rect x={-42} y={-30} width={84} height={34} rx={6} fill="#fff" stroke={COR.tinta} strokeWidth={2} />
                <text x={0} y={-8} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={12} fill={COR.verm}>{txt.slice(0, n)}{Math.floor(a * 3) % 2 ? "|" : ""}</text>
              </Celular>
            </g>
            {bolhas.map(([x, y, t], i) => <Balao key={i} x={x} y={y} texto="tá a caminho" k={mola(a, t)} tam={44} cauda={[i % 2 ? -60 : 60, 90]} rot={i % 2 ? 3 : -3} />)}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ESCREVE: TÁ A CAMINHO", M.escreve, 960, 120, 70, -2, COR.verm)}</H>,
  },
];
