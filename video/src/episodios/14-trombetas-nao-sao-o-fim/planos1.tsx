// Planos do ep. 14 — gancho (0–31,5 s) e item 1 "a trombeta só toca depois da sua oração" (Ap 8:1-6).
// Regras: uma ideia por tela, objeto principal grande e central, nada de etiqueta repetindo a faixa de apoio.
import React from "react";
import { Easing } from "remotion";
import { COR } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Nuvem2 } from "../../estilo/v2/cenario2";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Interroga } from "../07-juizo-final/fx";
import { Aviao } from "../08-o-que-deus-nao-pode/elenco";
import { boca, ET, Escuro, F, H, k01, ORA_O, ORA_P, Ov, pk, Plano, PopIn, Ps, push, S_ } from "./comum";
import { Anjo, Cora, Estouro, Estrela5, Fumaca, Globo, Halo, HOMEM, Incensario, JOAO, NotaMus, NotaOracao, Pensa, Raio, Relogio, Terco, Tit, Toque, Trombeta, VERM, XV } from "./elenco";
import { T, palavra as w } from "./tempos";

void JESUS2;
export const M1_ = {
  nao: w("H1", "Não"), elas: w("H1", "As"), sete1: w("H1", "sete"), so: w("H1", "só"), terco: w("H1", "terço"), de: w("H1", "De"), escrito: w("H1", "escrito"), apoc: w("H1", "Apocalipse", 2),
  imagina: w("H2", "imagina"), perdendo: w("H2", "perdendo"), acabando: w("H2", "acabando"), tudo: w("H2", "tudo"), uma2: w("H2", "uma"), esquece: w("H2", "Esquece"),
  manda2: w("H2b", "Manda"), acha: w("H2b", "acha"), apoc2: w("H2b", "Apocalipse"), filme: w("H2b", "filme"), terror: w("H2b", "terror"),
  sete3: w("H3", "sete"), antes: w("H3", "antes"), primeira: w("H3", "primeira"), tocar: w("H3", "tocar"), ceu3: w("H3", "céu"), silencio: w("H3", "silêncio"), por: w("H3", "por"), voce3: w("H3", "você"), fez: w("H3", "fez"),
  guarda: w("H4", "Guarda"), um4: w("H4", "um"), ele: w("H4", "Ele"), volta: w("H4", "volta"), setima: w("H4", "sétima"), trombeta4: w("H4", "trombeta"), nao4: w("H4", "não"), nada: w("H4", "nada"),
  trombetaA: w("I1a", "trombeta"), so1: w("I1a", "só"), depois: w("I1a", "depois"), sua: w("I1a", "sua"), oracao: w("I1a", "oração"),
  viu: w("I1b", "viu"), nunca: w("I1b", "nunca"), cantar: w("I1b", "cantar"), ficar: w("I1b", "ficar"), silencioB: w("I1b", "silêncio"), meia: w("I1b", "Meia"),
  anjo: w("I1c", "anjo"), altar: w("I1c", "altar"), incensario: w("I1c", "incensário"), ouro: w("I1c", "ouro"), sabe: w("I1c", "Sabe"), dentro: w("I1c", "dentro"),
  oracoes: w("I1d", "orações"), santos: w("I1d", "santos"), aSua: w("I1d", "sua"), tambem: w("I1d", "também"),
  fumaca: w("I1e", "fumaça"), subiu: w("I1e", "subiu"), deus: w("I1e", "Deus"), eSo: w("I1e", "só"), sete: w("I1e", "sete"), pegaram: w("I1e", "pegaram"), trombetas: w("I1e", "trombetas"),
  voceF: w("I1f", "você"), ninguem: w("I1f", "ninguém"), ouviu: w("I1f", "ouviu"), fezF: w("I1f", "fez"), ceuF: w("I1f", "céu"), parar: w("I1f", "parar"),
};
const M = M1_;
/** posição dos sete anjos: 4 atrás, 3 na frente (x, y, escala) */
const AP = (i: number): [number, number, number] => (i < 4 ? [330 + i * 420, 800, 1.05] : [540 + (i - 4) * 420, 1060, 1.3]);
/** os sete anjos; `tem(i)` = já está com a trombeta; `tk(i)` = quanto levantou; `fila` = todos numa linha (x, y, s) */
export const SeteAnjos: React.FC<{ a: number; fila?: [number, number]; tem?: (i: number) => boolean; tk?: (i: number) => number; entra?: (i: number) => number; olho?: [number, number]; expr?: "sorri" | "clama" | "calmo" }> = ({ a, fila, tem = () => true, tk = () => 0, entra, olho, expr = "sorri" }) => (
  <g>
    {Array.from({ length: 7 }, (_, i) => {
      const [x, y, s] = fila ? [210 + i * 250, fila[0] + (i % 2) * 30, fila[1]] : AP(i);
      const an = <Anjo id={`sa${i}`} a={a} k={i + 2} x={0} y={0} s={s} semTrombeta={!tem(i)} tk={tk(i)} olho={olho} expr={tk(i) > 0.8 ? "olhos-fechados" : expr} />;
      return entra ? <PopIn key={i} a={a} t={entra(i)} x={x} y={y}>{an}</PopIn> : <Em key={i} x={x} y={y}>{an}</Em>;
    })}
  </g>
);

/** fim do item 1 (também é o quadro congelado da pausa): a oração que "ninguém ouviu" fez o céu inteiro parar */
export const cenaOracao = (a: number) => {
  const abre = k01(a, M.fezF - 0.1, M.ceuF + 0.5);
  const [nx, ny] = arco(a, T.I1f + 0.2, M.ouviu + 0.5, [960, 640], [1180, 200], 120, Easing.out(Easing.quad));
  const viu = a > M.fezF;
  return (
    <>
      <F n="ceuClaro" />
      <S_>
        {abre > 0 && <Halo x={960} y={40} r={560 * abre} op={0.95} />}
        {abre > 0 && <g opacity={Math.min(1, abre * 1.6)} transform={`translate(0 ${-140 * (1 - abre)})`}>
          {Array.from({ length: 7 }, (_, i) => <Nuvem2 key={i} x={210 + i * 250} y={512 + (i % 2) * 30} s={1.15} espelha={i % 2 === 1} />)}
          <SeteAnjos a={a} fila={[502, 0.6]} olho={[0, 16]} />
        </g>}
        {a < M.ouviu + 0.5 && <Em x={nx} y={ny} s={1.1} rot={-8} op={1 - k01(a, M.ouviu, M.ouviu + 0.5)}><NotaOracao /></Em>}
        <Ov a={a} x={960} y={1150} s={1.72} expr={viu ? (a > M.ceuF ? "feliz" : "surpresa") : "triste"} orelha={viu ? 0 : 0.8} olho={viu ? [0, -22] : [0, 12]} incl={viu ? 0 : 4}
          {...(viu ? { maoE: [-104, -170] as [number, number], maoD: [104, -170] as [number, number] } : ORA_O)} reacao={viu && a < M.parar + 0.4} />
        <Brilhos a={a} pts={a > M.parar ? [[420, 620, 18], [1500, 660, 16], [640, 520, 14], [1300, 540, 14]] : []} />
      </S_>
    </>
  );
};

export const PLANOS1: Plano[] = [
  // 1 · "O Apocalipse é o fim do mundo? Não. As sete trombetas destroem só um terço." — quadro 0: ovelha GRANDE de frente, céu claro, pergunta em cima
  {
    de: 0, cam: (a) => camEntre(a, M.nao - 0.08, M.nao + 0.12, [1.0, 960, 540], [1.07, 960, 500], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.nao], 22, 0.45),
    hud: (a) => (
      <H>
        <g opacity={1 - k01(a, M.elas - 0.15, M.elas + 0.1)}>
          <g opacity={1 - 0.72 * k01(a, M.nao - 0.02, M.nao + 0.1)}>
            <Tit x={960} y={150} t="O APOCALIPSE" tam={128} />
            <Tit x={960} y={282} t="É O FIM DO MUNDO?" tam={128} cor={VERM} />
          </g>
          <CarimboGrande texto="NÃO" a={a} de={M.nao - 0.02} x={960} y={212} rot={-7} s={1.05} />
        </g>
      </H>
    ),
    cena: (a) => {
      const sac = a > M.nao && a < M.nao + 0.7 ? Math.sin((a - M.nao) * 20) * (1 - (a - M.nao) / 0.7) : 0;
      const [sx, sy] = amassa(a, [M.nao], 0.14);
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <Ov a={a} x={ir(a, M.so - 0.3, M.so + 0.1, 960, 700, Easing.inOut(Easing.cubic))} y={1290} s={2.9} ss={[sx, sy]} expr={a > M.nao && a < M.elas ? "firme" : "fala"} boca={boca(a, "H1")} vira={sac * 0.9}
              olho={a > M.so ? [14, -4] : [0, 0]} maoE={[-96, -150]} maoD={a > M.so ? [126, -176] : [78, -110]}
              objE={<g transform="scale(-1 1) rotate(-62)"><Trombeta c={150} /></g>} />
            <g transform="translate(479 472) rotate(-118)"><Toque a={a} de={M.sete1 - 0.05} ate={M.sete1 + 0.6} s={1.25} /></g>
            <PopIn a={a} t={M.so - 0.05} x={1440} y={590}><Terco r={220} /></PopIn>
            <QuadroImpacto a={a} t={M.terco} x={1440} y={590} r={310} />
          </S_>
        </>
      );
    },
  },
  // 2 · "De propósito. Tá escrito: Apocalipse oito, sete."
  {
    de: M.de - 0.1, cam: push(1.04, 1.1, 1000, 540),
    tremor: (a) => tremor(a, [M.de + 0.1], 14, 0.3),
    hud: () => <H>{ET("APOCALIPSE 8:7", M.escrito, 1300, 150, 84, -2, COR.verm)}</H>,
    cena: (a) => (
      <>
        <F n="ceuClaro" />
        <S_>
          <Em x={1300} y={520} rot={Math.sin(a * 1.3) * 2}><Terco r={250} /></Em>
          <CarimboGrande texto="DE PROPÓSITO" a={a} de={M.de + 0.08} x={1300} y={800} rot={-5} s={0.52} />
          <Ov a={a} x={520} y={1210} s={2.4} expr="fala" boca={boca(a, "H1")} olho={a < M.escrito ? [16, -6] : [0, 0]} maoE={[-70, -80]} maoD={[128, -170]} />
        </S_>
      </>
    ),
  },
  // 3 · "Você imagina Deus perdendo a paciência e acabando com tudo de uma vez. Esquece."
  {
    de: T.H2 - 0.1, cam: push(1.0, 1.06, 1000, 520),
    tremor: (a) => [tremor(a, [M.uma2 + 0.3], 26, 0.5)[0] + tremor(a, [M.esquece], 16, 0.3)[0], tremor(a, [M.uma2 + 0.3], 26, 0.5)[1] + tremor(a, [M.esquece], 16, 0.3)[1]],
    cena: (a) => {
      const bum = a > M.uma2 + 0.3;
      const esq = a > M.esquece;
      return (
        <>
          <F n="ceuTarde" />
          <S_>
            <Escuro k={0.25 * k01(a, M.perdendo, M.tudo) * (esq ? 0 : 1)} />
            <PopIn a={a} t={M.imagina - 0.1} x={1180} y={440} dur={0.4}>
              <Pensa x={0} y={0} rx={600} ry={360} px={-760} py={330}>
                <g opacity={esq ? 0.45 : 1}>
                  <Nuvem2 x={0} y={-200} s={1.9} cor="#8d8996" />
                  {a > M.perdendo && [-150, 20, 170].map((x, i) => a > M.perdendo + i * 0.3 && <g key={i} transform={`translate(${x} ${-70 + (i % 2) * 20}) scale(${pk(a, M.perdendo + i * 0.3, 0.25)})`}><Raio s={0.8} /></g>)}
                  {!bum && <g transform={`translate(${Math.sin(a * 50) * 8 * k01(a, M.acabando, M.uma2)} 130)`}><Globo r={150} id="gl3" /></g>}
                  {bum && <g transform={`translate(0 120) scale(${0.5 + 0.7 * mola(a, M.uma2 + 0.3, { damping: 9, stiffness: 240 })})`}><Estouro r={230} /></g>}
                </g>
                {esq && <XV k={k01(a, M.esquece, M.esquece + 0.3)} r={270} sw={30} />}
              </Pensa>
            </PopIn>
            <Ov a={a} x={300} y={1090} s={1.75} expr={esq ? "firme" : a > M.perdendo ? "medo" : "fala"} boca={boca(a, "H2")} orelha={esq ? 0 : k01(a, M.perdendo, M.acabando)} olho={[18, -16]}
              maoE={esq ? [-80, -70] : [-44, -150]} maoD={esq ? [110, -150] : [44, -150]} reacao={bum && !esq} />
          </S_>
        </>
      );
    },
  },
  // 3b · "Manda pra quem acha que o Apocalipse é só filme de terror." — pedido de envio com destinatário, ainda no gancho
  {
    de: T.H2b - 0.1, cam: push(1.0, 1.06, 1000, 560),
    hud: () => <H>{ET("FILME DE TERROR", M.filme - 0.05, 1560, 640, 62, -3, COR.verm)}</H>,
    cena: (a) => {
      const chega = M.terror + 0.3;
      const pos = (t: number) => arco(t, M.manda2 + 0.12, chega, [640, 640], [1120, 720], 300, Easing.inOut(Easing.cubic));
      const [ax, ay] = pos(a);
      const ok = a > chega;
      return (
        <>
          <F n="ceuTarde" />
          <S_>
            <PopIn a={a} t={M.acha - 0.1} x={1560} y={420} dur={0.35}>
              <g>
                <rect x={-240} y={-150} width={480} height={290} rx={16} fill="#33304a" stroke="#3b2416" strokeWidth={5} />
                <g opacity={ok ? 0.4 : 1}>
                  <g transform={`translate(${-70 + Math.sin(a * 40) * 4} -6) scale(${0.9 + 0.08 * Math.sin(a * 9)})`}><Estouro r={92} /></g>
                  <g transform="translate(130 -50) scale(0.75)"><Raio /></g>
                  <g transform="translate(-180 -80) scale(0.55)"><Raio /></g>
                </g>
                {ok && <XV k={k01(a, chega, chega + 0.3)} r={120} sw={22} />}
              </g>
            </PopIn>
            <Ps id="am3b" a={a} x={1150} y={1110} s={1.75} {...HOMEM} expr={ok ? "sorri" : "espanto"} olho={ok ? [-16, 0] : [16, -8]} maoE={ok ? [-96, -210] : [-30, -262]} maoD={ok ? [96, -210] : [30, -262]} />
            {a > M.manda2 + 0.12 && !ok && <Rastro a={a} pos={(t) => { const [x, y] = pos(t); return [x, y]; }} larg={30} />}
            {a > M.manda2 + 0.12 && !ok && <Em x={ax} y={ay} rot={-14} s={1.1}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1120} y={720} r={130} />
            <Ov a={a} x={400} y={1150} s={2.15} expr="fala" boca={boca(a, "H2b")} olho={[16, -6]} maoE={[-70, -80]} maoD={[124, -180]} />
            <Brilhos a={a} pts={ok ? [[980, 520, 18], [1320, 560, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 4 · "São sete trombetas."
  {
    de: T.H3 - 0.1, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => (
      <>
        <F n="gloria" />
        <S_><SeteAnjos a={a} entra={(i) => T.H3 + 0.02 + i * 0.11} tk={(i) => 0.5 * k01(a, M.sete3 + 0.4 + i * 0.05, M.sete3 + 0.8 + i * 0.05)} /></S_>
      </>
    ),
  },
  // 5 · "E antes da primeira tocar, o céu inteiro fica em silêncio…"
  {
    de: M.antes - 0.12, cam: (a) => camEntre(a, M.antes, M.silencio, [1.0, 960, 540], [1.1, 900, 500]),
    cena: (a) => {
      const sil = a > M.silencio - 0.05;
      const tk = sil ? 1 - k01(a, M.silencio - 0.05, M.silencio + 0.25) : k01(a, M.primeira - 0.2, M.tocar + 0.3);
      return (
        <>
          <F n="gloria" />
          <S_>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const ph = (a * 0.35 + i / 6) % 1;
              return <g key={i} opacity={(sil ? 1 - k01(a, M.silencio - 0.05, M.silencio + 0.3) : 1) * Math.min(1, ph * 6) * (1 - ph)} transform={`translate(${1060 + i * 150 + Math.sin(a * 2 + i) * 20} ${560 - ph * 380}) rotate(${Math.sin(a * 3 + i) * 12})`}><NotaMus s={1.5} cor={VERM} /></g>;
            })}
            <Anjo id="a5b" a={a} k={4} x={1320} y={1010} s={1.25} semTrombeta expr={sil ? "espanto" : "clama"} maoE={sil ? [-10, -262] : [-104, -196]} maoD={sil ? [66, -128] : [104, -196]} olho={[-14, 0]} />
            <Anjo id="a5c" a={a} k={6} x={1640} y={1050} s={1.25} semTrombeta expr={sil ? "espanto" : "clama"} maoE={sil ? [-66, -128] : [-104, -196]} maoD={sil ? [10, -262] : [104, -196]} olho={[-14, 0]} />
            <Anjo id="a5" a={a} x={600} y={1120} s={2.1} tk={tk} expr={sil ? "espanto" : tk > 0.7 ? "olhos-fechados" : "calmo"} olho={sil ? [0, -14] : [14, 0]} />
          </S_>
        </>
      );
    },
  },
  // 6 · "…por causa de uma coisa que você fez."
  {
    de: M.por - 0.12, cam: (a) => camEntre(a, M.voce3 - 0.06, M.voce3 + 0.14, [1.0, 960, 560], [1.1, 960, 520], Easing.out(Easing.cubic)),
    tremor: (a) => tremor(a, [M.voce3], 20, 0.4),
    hud: (a) => <H>{a > M.voce3 - 0.03 && <g transform={`translate(960 250) scale(${2 - mola(a, M.voce3 - 0.03, { damping: 10, stiffness: 240 })}) rotate(-4)`}><Tit x={0} y={60} t="VOCÊ" tam={250} cor={VERM} /></g>}</H>,
    cena: (a) => (
      <>
        <F n="ceuClaro" />
        <S_>
          <Ov a={a} x={960} y={1290} s={2.8} ss={amassa(a, [M.voce3], 0.16)} expr="fala" boca={boca(a, "H3")} maoE={a > M.voce3 ? [-112, -150] : [-70, -80]} maoD={a > M.voce3 ? [112, -150] : [70, -80]} />
          <QuadroImpacto a={a} t={M.voce3} x={960} y={250} r={420} />
        </S_>
      </>
    ),
  },
  // 7 · "Guarda esse número: um terço. Ele volta no final."
  {
    de: T.H4 - 0.1, cam: push(1.0, 1.05, 1000, 520),
    cena: (a) => {
      const vai = a > M.ele - 0.1;
      const [px, py] = vai ? arco(a, M.ele - 0.1, M.volta + 0.5, [1160, 480], [1470, 200], 160, Easing.inOut(Easing.cubic)) : [1160, 480];
      const s = (vai ? ir(a, M.ele - 0.1, M.volta + 0.5, 1, 0.34) : 1) * (1 + 0.12 * pk(a, M.um4, 0.3) * (a < M.um4 + 0.35 ? 1 : 0));
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            {vai && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.ele - 0.1, M.volta + 0.5, [1160, 480], [1470, 200], 160, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={50} cor={VERM} />}
            <PopIn a={a} t={T.H4 + 0.02} x={px} y={py} s={s}><Terco r={260} /></PopIn>
            <QuadroImpacto a={a} t={M.um4 + 0.1} x={1160} y={480} r={340} />
            <Ov a={a} x={440} y={1150} s={2.2} expr="fala" boca={boca(a, "H4")} olho={vai ? [18, -18] : [16, -8]} maoE={[-70, -80]} maoD={vai ? [120, -200] : [128, -160]} />
            <Brilhos a={a} pts={a > M.volta + 0.5 ? [[1370, 120, 14], [1580, 250, 14], [1400, 300, 12]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VOLTA NO FINAL", M.volta, 1470, 370, 62, 3, COR.verm)}</H>,
  },
  // 8 · "E a sétima trombeta… não destrói nada."
  {
    de: M.setima - 0.35, cam: (a) => camEntre(a, M.setima, M.nada + 0.6, [1.0, 960, 540], [1.1, 1000, 560]),
    tremor: (a) => tremor(a, [M.nao4], 12, 0.3),
    cena: (a) => {
      const toca = a > M.nao4 - 0.05;
      return (
        <>
          <F n="gloria" />
          <S_>
            {Array.from({ length: 6 }, (_, i) => <Em key={i} x={230 + i * 250} y={250} rot={-24} s={0.8}><Trombeta c={170} apagada /></Em>)}
            <Halo x={1000} y={600} r={380} cor="#fff3c4" op={0.9} />
            <g transform={`translate(560 760) rotate(-20) scale(${3.1 * (0.9 + 0.1 * mola(a, M.setima - 0.2, { damping: 10, stiffness: 200 }))})`}>
              <Trombeta c={200} />
              {toca && <g transform="translate(214 0)"><Toque a={a} de={M.nao4 - 0.05} ate={M.nada + 0.8} cor="#edbd4f" s={0.7} /></g>}
            </g>
            {!toca && <PopIn a={a} t={M.trombeta4} x={1240} y={250}><Interroga s={2.2} /></PopIn>}
            {toca && Array.from({ length: 12 }, (_, i) => {
              const t0 = M.nao4 + i * 0.07, k = (a - t0) / 1.3;
              if (k < 0 || k > 1) return null;
              const an = -0.9 + (i % 6) * 0.26, d = 120 + 560 * Math.sqrt(k);
              return <g key={i} opacity={1 - k * k} transform={`translate(${1180 + Math.cos(an) * d} ${530 + Math.sin(an) * d + 160 * k * k}) rotate(${i * 40 + a * 90}) scale(${0.7 + (i % 3) * 0.25})`}>{i % 2 ? <Cora /> : <Estrela5 r={34} />}</g>;
            })}
          </S_>
        </>
      );
    },
  },

  // ============ ITEM 1 ============
  // 9 · "Um: a trombeta só toca depois da sua oração."
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const sobe = a > M.depois;
      const [nx, ny] = arco(a, M.depois, M.oracao + 0.25, [600, 640], [1270, 420], 220, Easing.inOut(Easing.cubic));
      const chegou = a > M.oracao + 0.25;
      return (
        <>
          <F n="ceuClaro" />
          <S_>
            <Nuvem2 x={1440} y={720} s={2.0} />
            <Anjo id="a9" a={a} x={1440} y={710} s={1.35} tk={k01(a, M.oracao + 0.2, M.oracao + 0.5)} toque={[M.oracao + 0.5, T.I1b]} olho={chegou ? [14, 0] : [-16, 10]} expr={chegou ? "olhos-fechados" : "calmo"} />
            <Ov a={a} x={500} y={1120} s={2.2} expr={chegou ? "feliz" : "reza"} olho={chegou ? [16, -18] : [0, 0]} {...ORA_O} />
            {sobe && !chegou && <Rastro a={a} pos={(t) => { const [x, y] = arco(t, M.depois, M.oracao + 0.25, [600, 640], [1270, 420], 220, Easing.inOut(Easing.cubic)); return [x, y]; }} larg={34} cor="#edbd4f" />}
            {sobe && !chegou && <Em x={nx} y={ny} s={1.3} rot={-10 + Math.sin(a * 8) * 6}><NotaOracao /></Em>}
            <Impacto a={a} de={M.oracao + 0.25} x={1270} y={420} r={120} />
            <PopIn a={a} t={M.sua - 0.3} x={500} y={470}><Tit x={0} y={0} t="1º" tam={130} cor={VERM} /></PopIn>
            <PopIn a={a} t={M.oracao + 0.3} x={1440} y={150}><Tit x={0} y={0} t="2º" tam={130} cor={VERM} /></PopIn>
          </S_>
        </>
      );
    },
  },
  // 10 · "João viu o céu, que nunca para de cantar, ficar em silêncio. Meia hora."
  {
    de: T.I1b - 0.1, cam: (a) => camEntre(a, T.I1b, M.meia + 0.6, [1.0, 960, 540], [1.06, 1000, 500]),
    cena: (a) => {
      const sil = a > M.ficar + 0.15;
      return (
        <>
          <F n="gloria" />
          <S_>
            {[0, 1, 2, 3].map((i) => (
              <Anjo key={i} id={`c${i}`} a={a} k={i + 3} x={760 + i * 290} y={900 + (i % 2) * 40} s={1.05} semTrombeta expr={sil ? "calmo" : "clama"} olho={[0, 0]}
                maoE={sil ? (i % 2 ? [-10, -264] : [-66, -128]) : [-104, -196 + Math.sin(a * 5 + i) * 14]} maoD={sil ? (i % 2 ? [66, -128] : [10, -264]) : [104, -196 + Math.cos(a * 5 + i) * 14]} />
            ))}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const ph = (a * 0.4 + i / 7) % 1;
              return <g key={i} opacity={(sil ? 1 - k01(a, M.ficar + 0.15, M.ficar + 0.5) : 1) * Math.min(1, ph * 6) * (1 - ph)} transform={`translate(${700 + i * 170 + Math.sin(a * 2 + i) * 22} ${520 - ph * 420}) rotate(${Math.sin(a * 3 + i) * 12})`}><NotaMus s={1.4} cor={VERM} /></g>;
            })}
            <Ps id="jo" a={a} x={300} y={1100} s={1.75} {...JOAO} expr={sil ? "espanto" : "sorri"} olho={[18, -12]} maoE={[-66, -128]} maoD={sil ? [84, -230] : [96, -200]} />
            <PopIn a={a} t={M.meia - 0.08} x={1190} y={250}><Relogio r={150} k={k01(a, M.meia, M.meia + 0.9)} /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("30 MIN", M.meia + 0.3, 1500, 250, 80, 3, COR.verm)}</H>,
  },
  // 11 · "Aí um anjo chegou no altar com um incensário de ouro. Sabe o que tinha dentro?"
  {
    de: T.I1c - 0.1, cam: (a) => camEntre(a, M.sabe - 0.2, M.dentro + 0.5, [1.0, 960, 540], [1.55, 1180, 720], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const x = ir(a, T.I1c, M.altar + 0.2, 2100, 1440, Easing.out(Easing.cubic));
      return (
        <>
          <F n="altar" />
          <S_>
            <Halo x={1180} y={730} r={170 * k01(a, M.incensario, M.ouro + 0.3)} op={0.9} />
            <Anjo id="a11" a={a} x={x} y={1010} s={1.75} semTrombeta expr="calmo" olho={[-14, 8]} maoD={[66, -128]} maoE={[-98, -220]} objE={<Incensario rot={Math.sin(a * 3.2) * (a < M.sabe ? 14 : 5)} />} />
            <Brilhos a={a} pts={a > M.incensario ? [[1090, 640, 16], [1300, 700, 14], [1160, 880, 12]] : []} />
            <PopIn a={a} t={M.dentro - 0.1} x={1180} y={520} rot={8}><Interroga s={1.5} /></PopIn>
          </S_>
        </>
      );
    },
  },
  // 12 · "As orações de todos os santos. A sua também."
  {
    de: T.I1d - 0.1, cam: push(1.0, 1.06, 960, 520),
    tremor: (a) => tremor(a, [M.tambem + 0.25], 14, 0.3),
    cena: (a) => {
      const fim = M.tambem + 0.25;
      const pS = (t: number) => arco(t, M.aSua - 0.1, fim, [470, 760], [960, 470], 260, Easing.inOut(Easing.cubic));
      const [sx, sy] = pS(a);
      return (
        <>
          <F n="gloria" />
          <S_>
            <Halo x={960} y={520} r={300 + 160 * k01(a, fim, fim + 0.4)} op={0.9} />
            <Em x={960} y={520}><Fumaca a={a} de={M.oracoes} alt={520} larg={90} n={10} /></Em>
            <Em x={960} y={250} s={3.3}><Incensario /></Em>
            {Array.from({ length: 16 }, (_, i) => {
              const t0 = M.oracoes - 0.15 + i * 0.13, t1 = t0 + 0.75;
              if (a < t0 || a > t1) return null;
              const lado = i % 2 ? 1 : -1, x0 = 960 + lado * (700 + (i % 3) * 120), y0 = 180 + ((i * 97) % 640);
              const [x, y] = arco(a, t0, t1, [x0, y0], [960, 470], 160 + (i % 4) * 40, Easing.in(Easing.quad));
              return <Em key={i} x={x} y={y} s={1.15 - 0.6 * k01(a, t1 - 0.25, t1)} rot={(i * 53) % 40 - 20 + a * 60 * lado}><NotaOracao /></Em>;
            })}
            <Ov a={a} x={ir(a, M.aSua - 0.45, M.aSua - 0.1, -200, 330, Easing.out(Easing.cubic))} y={1110} s={1.9} expr={a > fim ? "ri" : "surpresa"} olho={[16, -16]} maoE={[-70, -80]} maoD={a > M.aSua ? [120, -200] : [70, -80]} />
            {a > M.aSua - 0.1 && a < fim && <Rastro a={a} pos={(t) => { const [x, y] = pS(t); return [x, y]; }} larg={40} cor={VERM} />}
            {a > M.aSua - 0.1 && a < fim && <Em x={sx} y={sy} s={1.9 - 0.9 * k01(a, fim - 0.3, fim)} rot={-8}><NotaOracao destaque txt="SUA" /></Em>}
            <QuadroImpacto a={a} t={fim} x={960} y={480} r={320} />
          </S_>
        </>
      );
    },
  },
  // 13 · "A fumaça subiu até Deus."
  {
    de: T.I1e - 0.1, cam: (a) => camEntre(a, T.I1e, M.eSo - 0.1, [1.12, 960, 640], [1.12, 960, 420]),
    cena: (a) => (
      <>
        <F n="altar" />
        <S_>
          <Halo x={960} y={110} r={300 + 260 * k01(a, M.subiu, M.deus + 0.5)} op={0.95} />
          <Em x={960} y={610}><Fumaca a={a} de={T.I1e - 2} alt={640} larg={110} n={12} vel={0.3} /></Em>
          <Em x={960} y={486} s={1.55}><Incensario /></Em>
          <Anjo id="a13" a={a} x={1500} y={1010} s={1.6} semTrombeta expr="olhos-fechados" {...ORA_P} />
        </S_>
      </>
    ),
  },
  // 14 · "E só então os sete anjos pegaram as trombetas."
  {
    de: M.eSo - 0.2, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="gloria" />
        <S_>
          <SeteAnjos a={a} tem={(i) => a > M.sete + i * 0.17} tk={(i) => 0.55 * k01(a, M.trombetas + i * 0.04, M.trombetas + 0.35 + i * 0.04)} />
          {Array.from({ length: 7 }, (_, i) => <Impacto key={i} a={a} de={M.sete + i * 0.17} x={AP(i)[0] + 80 * AP(i)[2]} y={AP(i)[1] - 150 * AP(i)[2]} r={80} />)}
        </S_>
      </>
    ),
  },
  // 15 · "A oração que você achou que ninguém ouviu… fez o céu inteiro parar."
  { de: T.I1f - 0.1, cam: (a) => camEntre(a, M.fezF - 0.1, M.parar + 0.6, [1.08, 960, 640], [1.0, 960, 540], Easing.out(Easing.cubic)), tremor: (a) => tremor(a, [M.fezF], 12, 0.3), cena: cenaOracao },
];
void q; void ORA_P;
