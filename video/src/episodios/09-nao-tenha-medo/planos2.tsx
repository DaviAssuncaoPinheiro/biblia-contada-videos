// Planos do ep. 9 — item 2 "Querubins" (Gn 3:24; Ez 1) e o pedido de comentário "EU NÃO SABIA".
// A pausa "EU QUERO" fica entre o item 1 e este (src/estilo/pausaEuQuero.tsx); a cena da volta é cenaEden.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { amassa, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, Em, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Interroga, k01, pk } from "../07-juizo-final/fx";
import { Labaredas } from "../07-juizo-final/elenco";
import { BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { Raios } from "../../estilo/pecas";
import { PessoaProps } from "../../estilo/personagens";
import { Clarao, ET, F, H, Ondas, Ov, Plano, Ps, push, S_ } from "./comum";
import { EspadaFogo, EZEQUIEL, Querubim } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M2_ = {
  dois: T.I2a, querubins: w("I2a", "querubins."),
  adao: w("I2b", "Adão"), eva: w("I2b", "Eva"), eden: w("I2b", "Éden,"), colocou: w("I2b", "colocou"), querubins2: w("I2b", "querubins"), entrada: w("I2b", "entrada"), espada: w("I2b", "espada"), fogo: w("I2b", "fogo"), girava: w("I2b", "girava."),
  seculos: w("I2c", "Séculos"), ezequiel: w("I2c", "Ezequiel"), quatro: w("I2c", "quatro"), saindo: w("I2c", "saindo"), tempestade: w("I2c", "tempestade"), fogo2: w("I2c", "fogo."),
  quatroR: w("I2d", "quatro"), homem: w("I2d", "homem,"), leao: w("I2d", "leão,"), boi: w("I2d", "boi"), aguia: w("I2d", "águia."), quatroA: w("I2d", "Quatro", 2), asas: w("I2d", "asas."), pes: w("I2d", "pés"), brilhavam: w("I2d", "brilhavam"), bronze: w("I2d", "bronze"),
  voavam: w("I2e", "voavam,"), barulho: w("I2e", "barulho"), muitas: w("I2e", "muitas"), aguas: w("I2e", "águas."),
  sabia: w("M1", "sabia"), escreve: w("M1", "Escreve"), eu: w("M1", "eu"), sabia2: w("M1", "sabia.", 2),
};
const M = M2_;

const ADAO: Omit<PessoaProps, "id"> = { tunica: "#a07850", cabelo: "#3a2618", barba: "cheia", cabeloTipo: "curto" };
const EVA: Omit<PessoaProps, "id"> = { tunica: "#9a6e4a", cabelo: "#5a3923", barba: "nenhuma", cabeloTipo: "longo" };

/** silhueta escura (contraluz) */
const Contraluz: React.FC<{ children: React.ReactNode; op?: number; brilho?: number }> = ({ children, op = 0.92, brilho = 0 }) => (
  <div style={{ position: "absolute", inset: 0, filter: `brightness(${brilho})`, opacity: op }}>{children}</div>
);

/** o portão do Éden com os querubins em contraluz e a espada de fogo girando (cena da volta da pausa e do item 2) */
export const cenaEden = (a: number, espada = 1) => (
  <>
    <F n="eden" />
    <S_><Brilho cx={960} cy={560} rx={520} ry={360} cor="#fff3c4" op={0.8} /></S_>
    <Contraluz><S_>
      <Em x={660} y={720} s={0.5}><Querubim rostos={4} asas={1} bat={Math.sin(a * 3) * 4} /></Em>
      <Em x={1260} y={720} s={0.5} espelho><Querubim rostos={4} asas={1} bat={Math.sin(a * 3 + 1) * 4} /></Em>
    </S_></Contraluz>
    <S_>
      {espada > 0 && <Em x={960} y={560} s={0.75 * espada}><EspadaFogo a={a} gira={a * 220} /></Em>}
    </S_>
  </>
);

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 · QUERUBINS
  // 18 · "Dois: os querubins." — virada; a silhueta dentro da tempestade (a revelação fica para o EZ 1)
  {
    de: T.I2a - 0.12, virada: true, cam: (a) => camEntre(a, M.querubins, M.querubins + 1.4, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => (
      <>
        <F n="nuvemFogo" />
        <Contraluz op={0.95}><S_><Em x={960} y={940} s={1.05 * (0.9 + 0.1 * mola(a, M.querubins - 0.05))}><Querubim rostos={4} asas={ir(a, M.querubins - 0.1, M.querubins + 0.4, 0.3, 1, Easing.out(Easing.back(1.5)))} /></Em></S_></Contraluz>
        <S_>{a > M.querubins + 0.3 && <Em x={1420} y={330} s={1.4 * pk(a, M.querubins + 0.3)} rot={8}><Interroga /></Em>}</S_>
        <Clarao a={a} t={M.querubins} dur={0.4} cor="#ffd98a" />
      </>
    ),
    tremor: (a) => tremor(a, [M.querubins], 12, 0.35),
  },
  // 19 · "Quando Adão e Eva saíram do Éden," — os dois saem pelo caminho, de cabeça baixa
  {
    de: T.I2b - 0.1, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const k = ir(a, T.I2b, M.colocou, 0, 1);
      return (
        <>
          <F n="eden" />
          <S_>
            <Brilho cx={960} cy={560} rx={520} ry={360} cor="#fff3c4" op={0.6} />
            <Ps id="adao" a={a} {...ADAO} x={900 - 40 * k} y={740 + 240 * k} s={0.42 + 0.4 * k} rot={Math.sin(a * 6) * 2} expr="triste" olho={[0, 10]} maoE={[-60, -100]} maoD={[60, -110]} />
            <Ps id="eva" a={a} k={1} {...EVA} x={1020 + 40 * k} y={750 + 240 * k} s={0.4 + 0.38 * k} rot={Math.sin(a * 6 + 1) * 2} expr="triste" olho={[0, 10]} maoE={[-60, -110]} maoD={[60, -100]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ADÃO E EVA SAEM DO ÉDEN", M.adao, 960, 180, 64, -2)}</H>,
  },
  // 20 · "Deus colocou querubins na entrada do jardim, com uma espada de fogo que girava."
  {
    de: M.colocou - 0.1, cam: (a) => camEntre(a, M.espada - 0.2, M.girava + 0.6, [1.0, 960, 560], [1.22, 960, 560]),
    cena: (a) => (
      <>
        {cenaEden(a, k01(a, M.espada - 0.15, M.espada + 0.2))}
        <S_><Impacto9 a={a} t={M.espada} /></S_>
        <Clarao a={a} t={M.querubins2} dur={0.4} cor="#fff3c4" />
      </>
    ),
    tremor: (a) => tremor(a, [M.querubins2, M.espada], 10, 0.3),
    hud: () => <H>{ET("QUERUBINS NA ENTRADA", M.entrada - 0.2, 960, 180, 64, -2)}{ET("ESPADA DE FOGO QUE GIRAVA", M.girava - 0.6, 960, 860, 62, 2, COR.verm)}<Carimbo texto="GN 3:24" de={q(M.espada)} /></H>,
  },
  // 21 · "Séculos depois, o profeta Ezequiel viu quatro deles, saindo de uma tempestade de fogo."
  {
    de: T.I2c - 0.1, cam: (a) => camEntre(a, M.saindo - 0.3, M.fogo2 + 0.6, [1.0, 1100, 560], [1.12, 1000, 470], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const sai = k01(a, M.quatro - 0.2, M.fogo2 + 0.6);
      return (
        <>
          <F n="quebar" />
          <S_>
            <Brilho cx={520} cy={280} rx={380 + 200 * sai} ry={240 + 140 * sai} cor="#ffb04a" op={0.5 + 0.4 * sai} />
            <Labaredas a={a} x0={320} x1={740} y={360} n={7} alt={80 + 80 * sai} />
          </S_>
          <Contraluz op={0.75 * sai}><S_>
            {[0, 1, 2, 3].map((i) => <Em key={i} x={360 + i * 110} y={360} s={0.16 + 0.05 * sai}><Querubim rostos={4} asas={1} bat={Math.sin(a * 8 + i) * 10} /></Em>)}
          </S_></Contraluz>
          <S_>
            <Ps id="eze" a={a} {...EZEQUIEL} x={1500} y={960} s={1.0} esp expr={a > M.quatro ? "espanto" : "calmo"} olho={[-16, -14]} maoE={[-80, -150]} maoD={a > M.quatro ? [-150, -320] : [70, -110]} />
          </S_>
        </>
      );
    },
    tremor: (a) => (a > M.tempestade ? [Math.sin(a * 50) * 5, Math.cos(a * 43) * 4] : [0, 0]),
    hud: () => <H>{ET("SÉCULOS DEPOIS", M.seculos, 1380, 520, 64, -3)}{ET("EZEQUIEL", M.ezequiel, 1440, 640, 60, 3, COR.verm)}<Carimbo texto="EZ 1:4-5" de={q(M.tempestade)} /></H>,
  },
  // 22 · "Cada um tinha quatro rostos: de homem, de leão, de boi e de águia." — os rostos entram um por palavra
  {
    de: T.I2d - 0.1, cam: (a) => camEntre(a, T.I2d, M.aguia + 0.4, [1.5, 960, 400], [1.65, 960, 330]),
    cena: (a) => {
      const r = [M.homem, M.leao, M.boi, M.aguia].filter((t) => a > t - 0.1).length;
      const ult = [M.homem, M.leao, M.boi, M.aguia][Math.max(0, r - 1)];
      return (
        <>
          <F n="nuvemFogo" />
          <S_>
            <Em x={960} y={1000} s={1.15}><Querubim rostos={r - 1 + k01(a, ult - 0.1, ult + 0.25)} asas={1} bat={Math.sin(a * 3) * 4} /></Em>
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.homem, M.leao, M.boi, M.aguia], 8, 0.22),
    hud: () => <H>
      {ET("HOMEM", M.homem, 960, 820, 62, -2)}{ET("LEÃO", M.leao, 1400, 470, 62, 3)}{ET("BOI", M.boi, 540, 480, 62, -3)}{ET("ÁGUIA", M.aguia, 1220, 170, 62, 2)}
      {ET("4 ROSTOS", M.quatroR, 1640, 200, 80, 3, COR.verm)}<Carimbo texto="EZ 1:10" de={q(M.homem)} />
    </H>,
  },
  // 23 · "Quatro asas." — a câmera abre, as asas se estendem
  {
    de: M.quatroA - 0.1, cam: (a) => camEntre(a, M.quatroA, M.asas + 0.3, [1.4, 960, 380], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const abre = ir(a, M.asas - 0.15, M.asas + 0.25, 0.1, 1, Easing.out(Easing.back(1.8)));
      return (
        <>
          <F n="nuvemFogo" />
          <S_><Em x={960} y={960} s={1.0}><Querubim rostos={4} asas={abre} bat={Math.sin(a * 3) * 4} /></Em></S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.asas + 0.2], 12, 0.3),
    hud: () => <H>{ET("4 ASAS", M.asas, 1500, 380, 84, 3, COR.verm)}</H>,
  },
  // 24 · "E pés que brilhavam como bronze polido."
  {
    de: M.pes - 0.12, cam: (a) => camEntre(a, M.pes - 0.1, M.pes + 0.6, [1.2, 960, 700], [2.0, 960, 900], Easing.inOut(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="nuvemFogo" />
        <S_>
          <Em x={960} y={960} s={1.0}><Querubim rostos={4} asas={1} pes={k01(a, M.brilhavam - 0.1, M.brilhavam + 0.4)} /></Em>
          <Brilhos a={a} pts={a > M.brilhavam ? [[900, 930, 16], [1020, 920, 14], [960, 960, 20]] : []} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("COMO BRONZE POLIDO", M.bronze - 0.3, 960, 640, 64, -2, COR.verm)}<Carimbo texto="EZ 1:7" de={q(M.brilhavam)} /></H>,
  },
  // 25 · "E quando voavam, o barulho das asas era como o barulho de muitas águas."
  {
    de: T.I2e - 0.1, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => {
      const bat = Math.sin((a - M.voavam) * 9) * 28 * k01(a, M.voavam - 0.2, M.voavam);
      const agua = k01(a, M.barulho, M.aguas + 0.4);
      return (
        <>
          <F n="nuvemFogo" />
          <S_>
            <Em x={960} y={ir(a, M.voavam - 0.2, M.voavam + 0.6, 960, 880, Easing.out(Easing.cubic)) + Math.sin(a * 9) * 10} s={0.9}><Querubim rostos={4} asas={1} bat={bat} /></Em>
            <Ondas a={a} x={960} y={420} ts={[M.voavam, M.voavam + 0.45, M.barulho, M.barulho + 0.5, M.muitas, M.muitas + 0.4]} r={300} cor="#8fadc0" />
            {agua > 0 && <g opacity={agua}>
              {[0, 1, 2, 3, 4].map((i) => {
                const y = 980 - i * 34, f = a * 4 + i;
                let d = `M-40 ${y}`;
                for (let x = -40; x <= 1960; x += 80) d += ` Q${x + 40} ${y - 26 * Math.sin(f + x / 200)} ${x + 80} ${y}`;
                return <path key={i} d={d} stroke={i % 2 ? COR.azul2 : COR.azul} strokeWidth={14} fill="none" opacity={0.9} />;
              })}
            </g>}
          </S_>
        </>
      );
    },
    tremor: (a) => (a > M.voavam ? [Math.sin(a * 40) * 3, Math.cos(a * 37) * 3] : [0, 0]),
    hud: () => <H>{ET("COMO O BARULHO DE MUITAS ÁGUAS", M.muitas - 0.8, 960, 170, 60, -2, COR.verm)}<Carimbo texto="EZ 1:24" de={q(M.barulho)} /></H>,
  },
  // 26 · "Você sabia que isso tá na Bíblia? Escreve aqui: eu não sabia."
  {
    de: T.M1 - 0.1, cam: (a) => camEntre(a, M.eu - 0.1, M.eu + 0.15, [1.1, 960, 520], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const kb = mola(a, M.eu - 0.05, { damping: 9, stiffness: 260 });
      const [sx, sy] = amassa(a, [M.eu], 0.3);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 430)`}><Raios cx={960} cy={430} de={0} ate={360} n={60} r0={300} r1={1100} op={0.4} achata={1} seed={9} /></g>
            {a > M.eu - 0.05 && <Em x={960} y={420}><g transform={`scale(${2.3 - 1.3 * kb}) rotate(-3)`}><BalaoComentario txt="EU NÃO SABIA" tam={120} /></g></Em>}
            <QuadroImpacto a={a} t={M.eu} x={960} y={420} r={380} />
            <Ov a={a} x={1500} y={1060} s={1.5} ss={[sx, sy]} expr={a > M.escreve ? "ri" : "boquiaberta"} olho={[-16, -14]} maoE={a > M.escreve ? [-150, -290] : [-80, -150]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.eu], 18, 0.4),
    hud: () => <H>{ET("TÁ NA BÍBLIA?", T.M1 + 0.2, 960, 160, 70, -2)}{ET("ESCREVE AQUI 👇", M.escreve - 0.05, 640, 860, 62, 2, COR.verm)}</H>,
  },
];

/** impacto curto com brilho (sem tinta) */
const Impacto9: React.FC<{ a: number; t: number }> = ({ a, t }) => (a > t && a < t + 0.5 ? <Brilho cx={960} cy={560} rx={300 * (1 + (a - t) * 2)} ry={200 * (1 + (a - t) * 2)} cor="#ffd98a" op={0.9 * (1 - (a - t) / 0.5)} /> : null);
