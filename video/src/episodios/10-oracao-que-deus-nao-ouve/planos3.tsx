// Planos do ep. 10 — item 3 "a oração que só pede pra gastar" (Tg 4:1-3; 1Rs 3:5-13).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, arco, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, Em, Impacto, ir, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Coroa, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Espada } from "../06-miguel-vs-diabo/elenco";
import { Interroga, k01, Placa, PopIn } from "../07-juizo-final/fx";
import { Moedas } from "../08-o-que-deus-nao-pode/elenco";
import { Ate, ET, F, Gloria, H, OndaVoz, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bilhete, BolhaPensa, BRIGA, CaixaEletronico, CoroaCabeca, Raiva, SALOMAO, TIAGO } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M3_ = {
  tres: T.I3a, pede: w("I3a", "pede"), gastar: w("I3a", "gastar."),
  tiago: w("I3b", "Tiago"), cristaos: w("I3b", "cristãos"), briga: w("I3b", "briga"), inveja: w("I3b", "inveja."), disse: w("I3b", "disse:"), pedem: w("I3b", "pedem"), recebem: w("I3b", "recebem,"),
  pedem2: w("I3b", "pedem", 2), mal: w("I3b", "mal."), gastarB: w("I3b", "gastar"), prazeres: w("I3b", "prazeres."),
  tratar: w("I3c", "tratar"), caixa: w("I3c", "caixa"), digita: w("I3c", "Digita"), pedido: w("I3c", "pedido"), espera: w("I3c", "espera"), dinheiro: w("I3c", "dinheiro"), sair: w("I3c", "sair."),
  salomao: w("I3d", "Salomão"), chance: w("I3d", "chance"), qualquer: w("I3d", "qualquer"), pediu: w("I3d", "pediu"), sabedoria: w("I3d", "sabedoria"), cuidar: w("I3d", "cuidar"), povo: w("I3d", "povo."),
  voceD: T.D1, riqueza: w("D1", "riqueza"), entao: w("D1", "Então"), dou: w("D1", "dou"), tambem: w("D1", "também"), pediuD: w("D1", "pediu.", 2),
  pergunta: w("I3e", "pergunta"), pedeE: w("I3e", "pede."), praque: w("I3e", "pra"), que: w("I3e", "quê.", 2),
};
const M = M3_;

const DESEJOS = ["CARRO NOVO", "CASA NA PRAIA", "CELULAR NOVO", "VIAGEM", "MAIS DINHEIRO", "MAIS…"];

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 3 — SÓ PRA GASTAR
  // 31 · "Três: a oração que só pede pra gastar." — lista de pedidos que não acaba
  {
    de: T.I3a - 0.12, virada: true, cam: (a) => camEntre(a, M.pede, M.gastar + 1, [1.0, 960, 540], [1.06, 1020, 600]),
    cena: (a) => {
      const mostra = ir(a, M.pede - 0.3, M.gastar + 0.6, 0.2, 1);
      return (
        <>
          <F n="ep4/campoCasa" />
          <S_>
            <Em x={1180} y={560} s={0.95}><Pergaminho linhas={DESEJOS} mostra={mostra} w={620} /></Em>
            <Ov a={a} x={560} y={1060} s={1.55} expr="ri" olho={[18, -12]} maoE={[-80, -150]} maoD={[150, -230]} />
            {[0, 1, 2].map((i) => <PopIn key={i} a={a} t={M.gastar - 0.2 + i * 0.15} x={380 + i * 170} y={360 + (i % 2) * 70} s={0.5}><Bilhete cifrao rot={-10 + i * 12} /></PopIn>)}
          </S_>
        </>
      );
    },
  },
  // 32 · "Tiago escreveu pra cristãos cheios de briga e inveja." — gente brigando, Tiago observa
  {
    de: M.tiago - 0.15, cam: push(1.0, 1.08, 1000, 560),
    cena: (a) => {
      const bravo = a > M.briga - 0.1;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Ps id="tg32" a={a} x={300} y={1030} s={1.3} {...TIAGO} expr={bravo ? "triste" : "fala"} boca={bravo ? undefined : fala("I3b", a)} olho={[16, 0]} maoE={[-60, -120]} maoD={[80, -150]} />
            <Ps id="b32a" a={a} x={900} y={1020} s={1.25} {...BRIGA(0)} expr={bravo ? "fala" : "calmo"} boca={bravo ? 0.4 + 0.5 * Math.abs(Math.sin(a * 12)) : undefined} olho={[14, 0]} maoE={[-70, -110]} maoD={bravo ? [170, -230] : [70, -110]} dedoD={bravo} />
            <Ps id="b32b" a={a} k={2} x={1300} y={1020} s={1.2} {...BRIGA(2)} expr={bravo ? "fala" : "calmo"} boca={bravo ? 0.4 + 0.5 * Math.abs(Math.sin(a * 11 + 1)) : undefined} olho={[-14, 0]} maoE={bravo ? [-170, -230] : [-70, -110]} maoD={[70, -110]} dedoE={bravo} />
            {bravo && <Em x={830} y={570}><Raiva a={a} s={0.9} /></Em>}
            {bravo && <Em x={1370} y={580}><Raiva a={a + 0.3} s={0.9} /></Em>}
            {a > M.inveja - 0.1 && <Ps id="b32c" a={a} k={3} x={1700} y={1030} s={1.1} {...BRIGA(1)} expr="triste" olho={[-18, -4]} maoE={[-30, -180]} maoD={[60, -120]} />}
          </S_>
        </>
      );
    },
    hud: () => <H><Ate t={M.inveja - 0.1}>{ET("BRIGA", M.briga, 1100, 400, 66, -3, COR.verm)}</Ate>{ET("E INVEJA", M.inveja, 1600, 420, 62, 3, COR.verm)}</H>,
  },
  // 33 · "E disse: vocês pedem e não recebem, porque pedem mal. Só pra gastar nos seus prazeres." — a carta de Tiago
  {
    de: M.disse - 0.1, cam: (a) => camEntre(a, M.disse, M.prazeres + 0.6, [1.0, 960, 560], [1.08, 960, 520]),
    cena: (a) => {
      const mostra = ir(a, M.pedem - 0.2, M.gastarB + 0.3, 0, 3);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={500}><Pergaminho linhas={["PEDIS E NÃO RECEBEIS,", "PORQUE PEDIS MAL,", "PARA GASTARDES EM VOSSOS PRAZERES"]} mostra={mostra / 3} w={1240} /></Em>
            {a > M.recebem && [0, 1, 2].map((i) => {
              const t0 = M.recebem + i * 0.4;
              const [x, y, r] = arco(a, t0, t0 + 1.1, [500 + i * 420, 1000], [560 + i * 420, 1020], 320, Easing.inOut(Easing.quad));
              return a > t0 ? <Em key={i} x={x} y={y} rot={r * 2} s={0.55}><Bilhete cifrao /></Em> : null;
            })}
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="TG 4:3" de={q(M.pedem)} /></H>,
  },
  // 34 · "É tratar Deus como caixa eletrônico. Digita o pedido e espera o dinheiro sair." — a ovelha no caixa
  {
    de: T.I3c - 0.1, cam: (a) => camEntre(a, M.digita, M.sair + 0.6, [1.0, 960, 540], [1.12, 1000, 520]),
    cena: (a) => {
      const txt = "CARRO NOVO";
      const n = Math.floor(ir(a, M.digita, M.pedido + 0.4, 0, txt.length));
      const aguarda = a > M.espera;
      const nada = a > M.sair + 0.3;
      const tecla = a > M.digita && a < M.pedido + 0.4 ? Math.floor(a * 9) % 9 : -1;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Em x={1120} y={760}><CaixaEletronico tela={aguarda ? "AGUARDE…" : "PEDIDO:"} tela2={nada ? "?" : aguarda ? "" : txt.slice(0, n)} erro={nada ? 1 : 0} aperta={tecla} /></Em>
            <Ov a={a} x={700} y={1060} s={1.5} expr={nada ? "tedio" : aguarda ? "doce" : "fala"} olho={[18, -6]} maoE={[-70, -150]} maoD={tecla >= 0 ? [160 + (tecla % 3) * 10, -230 + Math.abs(Math.sin(a * 20)) * 14] : [90, -150]} />
            <PopIn a={a} t={M.sair + 0.3} x={560} y={480} s={0.9}><Interroga /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DEUS É CAIXA ELETRÔNICO?", M.caixa, 1100, 200, 60, 2)}</H>,
  },
  // 35 · "Salomão teve a chance de pedir qualquer coisa. E pediu sabedoria pra cuidar do povo." — de noite, bolhas de desejos; ele escolhe sabedoria
  {
    de: M.salomao - 0.15, cam: (a) => camEntre(a, M.salomao, M.povo + 0.6, [1.0, 960, 560], [1.06, 960, 540]),
    cena: (a) => {
      const some = a > M.sabedoria - 0.1;
      const bolhas: [number, number, React.ReactNode][] = [[520, 400, <Moedas n={6} />], [1000, 300, <Coroa s={1} />], [1340, 440, <g transform="rotate(30) scale(0.45)"><Espada /></g>]];
      const povo = Math.floor(ir(a, M.cuidar - 0.1, M.povo + 0.5, 0, 14));
      return (
        <>
          <F n="ep8/estrelas" />
          <S_>
            <Gloria a={a} x={1500} y={220} r={150} />
            {!some && bolhas.map(([x, y, obj], i) => <PopIn key={i} a={a} t={M.qualquer + i * 0.2} x={x} y={y} s={0.95}><BolhaPensa>{obj}</BolhaPensa></PopIn>)}
            {some && <PopIn a={a} t={M.sabedoria - 0.05} x={960} y={360} s={1.1}><g><Brilho cx={0} cy={0} rx={260} ry={160} cor="#fff1c4" op={0.9} /><Placa texto="SABEDORIA" tam={70} cor={COR.verm} /></g></PopIn>}
            {Array.from({ length: povo }, (_, i) => {
              const x = 120 + ((i * 131) % 1680), y = 1000 + ((i * 37) % 40), s = 0.5 + ((i * 13) % 10) / 40;
              return <Em key={i} x={x} y={y} s={s}><path d="M-30 0 L-24 -110 Q0 -130 24 -110 L30 0 Z M0 -128 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0" fill="#5a5260" stroke={COR.tinta} strokeWidth={5} /></Em>;
            })}
            <Ps id="sl35" a={a} x={960} y={1040} s={1.35} {...SALOMAO} expr={some ? "sorriso" : "surpresa"} olho={[0, -16]} maoE={some ? [-150, -280] : [-70, -110]} maoD={some ? [150, -280] : [70, -110]} frente={<CoroaCabeca />} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="1RS 3:9" de={q(M.sabedoria)} /></H>,
  },
  // 36 · voz de Deus: "Você não pediu riqueza pra você. Então eu te dou também o que você não pediu." — ouro e coroa caem
  {
    de: T.D1 - 0.1, cam: (a) => camEntre(a, T.D1, M.pediuD + 0.6, [1.0, 960, 540], [1.1, 960, 580]),
    cena: (a) => {
      const chove = a > M.tambem - 0.1;
      const [sx, sy] = amassa(a, [M.tambem + 0.4], 0.2);
      return (
        <>
          <F n="ep8/estrelas" />
          <S_>
            <Gloria a={a} x={960} y={220} r={200} />
            <OndaVoz a={a} x={960} y={220} ts={[T.D1, M.riqueza, M.entao, M.tambem]} r={150} />
            {chove && [0, 1, 2, 3, 4].map((i) => {
              const t0 = M.tambem - 0.1 + i * 0.12;
              const [x, y] = arco(a, t0, t0 + 0.5, [700 + i * 130, 300], [620 + i * 170, 930], 40, Easing.in(Easing.quad));
              return a > t0 ? <Em key={i} x={x} y={y} s={1.15}>{i === 2 ? <Coroa s={1.2} /> : <Moedas n={5} />}</Em> : null;
            })}
            <Impacto a={a} de={M.tambem + 0.4} x={960} y={930} r={160} />
            <Ps id="sl36" a={a} x={960} y={1040} s={1.35} ss={[sx, sy]} {...SALOMAO} expr={chove ? "espanto" : "surpresa"} olho={[0, -16]} maoE={[-70, -110]} maoD={[70, -110]} frente={<CoroaCabeca />} />
            <Brilhos a={a} pts={chove ? [[700, 820, 22], [1220, 800, 24], [960, 700, 18]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.tambem + 0.4], 10, 0.3),
    hud: () => <H><Carimbo texto="1RS 3:11-13" de={q(M.entao)} /></H>,
  },
  // 37 · "A pergunta não é o que você pede. É pra quê." — ovelha com o bilhete, PRA QUÊ?
  {
    de: T.I3e - 0.1, cam: (a) => camEntre(a, M.praque - 0.1, M.que + 0.3, [1.0, 960, 560], [1.15, 960, 500], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep8/ceuAberto" />
        <S_>
          <Ov a={a} x={960} y={1120} s={2.0} expr={a > M.praque ? "surpresa" : "nervosa"} olho={[0, -14]} maoE={[-70, -150]} maoD={[120, -210]} objD={<g transform="translate(40 -60) scale(0.55) rotate(10)"><Bilhete /></g>} />
          <PopIn a={a} t={M.que - 0.05} x={1440} y={420} s={1.2}><Interroga /></PopIn>
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.que], 10, 0.3),
    hud: () => <H>{ET("PRA QUÊ?", M.praque - 0.05, 960, 220, 110, -4, COR.verm)}</H>,
  },
];

export const _k01 = k01;
