// Planos do ep. 16 — gancho (H1–H4), item 1 "Deus ajuda quem se ajuda" (I1a–I1e + J1), "eu já" (M1) e a venda curta (V1–V3).
// Todos os instantes vêm das palavras da narração (tempos.ts); nada de segundo fixo.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import type { Ap } from "../../estilo/apoio";
import { amassa, arco, balanco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS } from "../../estilo/personagens";
import { Brilhos, Cam3, camEntre, CarimboGrande, Em, Impacto, ir, mola, passo, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { NuvemTriste } from "../05-o-que-o-diabo-nao-pode/elenco";
import { MaoGrande } from "../05-teste-dinamica/elenco";
import { Lupa } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { Interroga, k01, Placa, PopIn, Txt, Visto } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario, Lombadas66, Navegador, Pausa, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { MaoLuz } from "../09-nao-tenha-medo/elenco";
import { Ate, ET, F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import {
  BalaoTarja, Buraco, Canteiro, Carroca, CARROCEIRO, Chuva, Clava, CobertaSentado, CONSOLA, CoroaFlores, DOENTE, Enxada, FORTAO,
  HERCULES, Lenco, LivroFabulaVazio, Mesinha, PedestalGrego, PlacaFrase, Podio, QuadroParede, Retrato, Trofeu, Vela, VIUVA, VIZINHA, VIZINHO,
} from "./elenco1";
import { fala, palavra, T } from "./tempos";

/** âncora numa palavra; se a narração mudar e a palavra sumir, cai no início do bloco (nunca quebra o vídeo) */
const w = (bloco: string, txt: string, n = 1) => {
  try { return palavra(bloco, txt, n); } catch { return T[bloco]; }
};

export const M1_ = {
  // gancho
  deus: T.H1, ajudaH: w("H1", "ajuda", 2), ta: w("H1", "Tá"), bibliaH: w("H1", "Bíblia?"), nao: w("H1", "Não."), e: w("H1", "E"), ensina: w("H1", "ensina"), outra: w("H1", "outra"),
  voce: T.H2, repete: w("H2", "repete"), achando: w("H2", "achando"), versiculo: w("H2", "versículo."), esquece: w("H2", "Esquece."),
  sao: T.H3, quatro: w("H3", "quatro."), uma: w("H3", "uma"), voceH3: w("H3", "você"), ouviu: w("H3", "ouviu"), velorio: w("H3", "velório."),
  e4: T.H4, quarta: w("H4", "quarta…"), voce4: w("H4", "você"), falado: w("H4", "falado"), semana: w("H4", "semana."), pra4: w("H4", "Pra"), consolar: w("H4", "consolar"), alguem: w("H4", "alguém."),
  // item 1
  um: T.I1a, deusA: w("I1a", "Deus"), ajudaA: w("I1a", "ajuda.", 1),
  isso: T.I1b, bibliaB: w("I1b", "Bíblia."), ideia: w("I1b", "A"), fabula: w("I1b", "fábula"), grega: w("I1b", "grega."),
  bibliaC: T.I1c, manda: w("I1c", "manda"), trabalhar: w("I1c", "trabalhar,"), sim: w("I1c", "sim."), mas: w("I1c", "Mas"), ajudaC: w("I1c", "ajuda"), naoC: w("I1c", "não"),
  premio: w("I1c", "prêmio"), praC: w("I1c", "pra"), vira: w("I1c", "vira"), sozinho: w("I1c", "sozinho."), quando: w("I1c", "Quando"), fracos: w("I1c", "fracos,"),
  cristo: w("I1c", "Cristo"), morreu: w("I1c", "morreu"), nos: w("I1c", "nós.", 2),
  ej: T.I1d, jesus: w("I1d", "Jesus"), disse: w("I1d", "disse:"),
  j1: T.J1, sanos: w("J1", "sãos"), medico: w("J1", "médico."), saoJ: w("J1", "São", 2), doentes: w("J1", "doentes."),
  deusE: T.I1e, espera: w("I1e", "espera"), ajudarE: w("I1e", "ajudar"), teE: w("I1e", "te"), ele: w("I1e", "Ele"), ajudaE: w("I1e", "ajuda"), naoE: w("I1e", "não", 2), consegue: w("I1e", "consegue"), mais: w("I1e", "mais."),
  // eu já
  m1: T.M1, ouviuM: w("M1", "ouviu"), comentaM: w("M1", "comenta:"), euM: w("M1", "eu"), jaM: w("M1", "já.", 2),
  // venda
  v1: T.V1, fiz: w("V1", "fiz"), bibliaV: w("V1", "Bíblia"), inteira: w("V1", "inteira,"), contada: w("V1", "contada"), explicada: w("V1", "explicada,"), livro: w("V1", "livro"), livroF: w("V1", "livro.", 2),
  v2: T.V2, comentaV: w("V2", "Comenta:"), euV: w("V2", "eu"), queV: w("V2", "Que"), mando: w("V2", "mando"), direct: w("V2", "direct."),
  v3: T.V3, volta: w("V3", "volta."), segunda: w("V3", "segunda"), velorioV: w("V3", "velório."),
};
const M = M1_;

/** pulo (altura) entre t0 e t0+dur */
const pulo = (a: number, t0: number, dur: number, h: number) => (a < t0 || a > t0 + dur ? 0 : 4 * h * ((a - t0) / dur) * (1 - (a - t0) / dur));
/** boca "falando" por um trecho */
const tagarela = (a: number, t0: number, t1: number) => (a >= t0 && a <= t1 ? 0.3 + 0.55 * Math.abs(Math.sin((a - t0) * 14)) : undefined);
/** hand-off: mão de Pessoa pousada no ombro esquerdo de outra (coordenadas locais do que toca) */
const noOmbro = (px: number, py: number, ps: number, ox: number, oy: number, os: number): [number, number] => [(px - 42 * ps - ox) / os, (py - 232 * ps - oy) / os];

// ------------------------------------------------------------------ cenas reaproveitadas
const SELOS: [number, number][] = [[480, 540], [800, 520], [1120, 540], [1440, 520]];
/** pergaminho das 4 frases (gancho) — `ate4` = quantos selos já bateram; `vira4` 0..1 vira o 4º em "?" */
const cenaPergaminho = (a: number, tSelos: number[], vira4 = 0) => (
  <>
    <F n="ep8/escrivaninha" />
    <S_>
      <path d="M220 300 L1700 286 L1712 790 L210 804 Z" fill={COR.tinta} opacity={0.25} transform="translate(14 16)" />
      <path d="M220 300 L1700 286 L1712 790 L210 804 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
      <text x={960} y={390} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={62} fill={COR.tinta}>FRASES QUE <tspan fill={COR.verm}>NÃO</tspan> ESTÃO NA BÍBLIA</text>
      <path d="M520 418 L1400 412" stroke={COR.tinta} strokeWidth={3} opacity={0.5} />
      {SELOS.map(([x, y], i) => <circle key={"v" + i} cx={x} cy={y + 80} r={100} fill="none" stroke={COR.tinta} strokeWidth={4} strokeDasharray="14 12" opacity={0.35} />)}
      {SELOS.map(([x, y], i) => {
        const t = tSelos[i];
        if (a < t) return null;
        const k = mola(a, t, { damping: 10, stiffness: 240 });
        const fl = i === 3 ? Math.abs(Math.cos(Math.PI * vira4)) : 1;
        return (
          <g key={i}>
            <Em x={x} y={y + 80}><g transform={`scale(${(2 - k) * fl} ${2 - k})`}><Selo n={i + 1} r={120} rot={[-8, 6, -4, 9][i]} interroga={i === 3 && vira4 > 0.5} /></g></Em>
            <Impacto a={a} de={t} x={x} y={y + 80} r={100} n={6} />
          </g>
        );
      })}
    </S_>
  </>
);

/** velório delicado: retrato da vovó, velas, coroa de flores, viúva consolada (também é a "volta" da venda) */
export const cenaVelorio = (a: number, selo2 = -1) => {
  // abraço de lado: o braço dele passa POR TRÁS dela; só a mão aparece no ombro de lá
  const VX = 600, VS = 1.3, CX = 420, CS = 1.35, Y = 1030;
  const ombroLa: [number, number] = [VX + 42 * VS, Y - 236 * VS];
  const viu: [number, number] = [(ombroLa[0] - CX) / CS, (ombroLa[1] - Y) / CS];
  return (
    <>
      <F n="ep8/lar" style={{ filter: "saturate(0.8) brightness(0.93)" }} />
      <S_>
        <Brilho cx={1190} cy={640} rx={560} ry={420} cor="#ffe7a8" op={0.45 + 0.05 * Math.sin(a * 5)} />
        <Em x={1600} y={1012} s={0.9}><CoroaFlores /></Em>
        <Em x={1180} y={1000} s={1.05}><Retrato /></Em>
        <Em x={1185} y={1004}><Mesinha w={560} h={196} /></Em>
        <Em x={985} y={812} s={0.85}><Vela a={a} h={150} /></Em>
        <Em x={1385} y={812} s={0.85}><Vela a={a} h={150} k={2} /></Em>
        <Ps id="co5" a={a} k={3} x={CX} y={Y} s={CS} {...CONSOLA} expr="triste" olho={[14, 6]} maoE={[-60, -120]} maoD={viu} />
        <Ps id="vi5" a={a} k={1} x={VX} y={Y} s={VS} {...VIUVA} expr="triste" olho={[14, 6]} maoE={[-26, -292]} maoD={[50, -130]} objE={<Lenco />} />
        <circle cx={ombroLa[0]} cy={ombroLa[1]} r={15 * CS} fill={COR.pele} stroke={COR.tinta} strokeWidth={4 * CS} />
        {selo2 >= 0 && <PopIn a={a} t={selo2} x={1700} y={250} s={0.8}><Selo n={2} r={110} rot={7} /></PopIn>}
      </S_>
    </>
  );
};

/** câmera: empurra até t1, depois soco curto em t2 */
const camSoco = (a: number, t0: number, t1: number, c0: Cam3, c1: Cam3, t2: number, c2: Cam3): Cam3 =>
  a < t2 - 0.04 ? camEntre(a, t0, t1, c0, c1) : camEntre(a, t2 - 0.04, t2 + 0.16, camEntre(t2 - 0.04, t0, t1, c0, c1), c2, Easing.out(Easing.cubic));

/** pessoa sentada no chão (pernas sob a coberta): `chao` = y do chão */
const Sentado: React.FC<{ id: string; a: number; x: number; chao: number; s: number; pre: Omit<React.ComponentProps<typeof Ps>, "id" | "a" | "x" | "y" | "s">; k?: number; coberta?: string }> = ({ id, a, x, chao, s, pre, k, coberta }) => (
  <g>
    <Ps id={id} a={a} k={k} x={x} y={chao + 150 * s} s={s} {...pre} />
    <Em x={x + 10} y={chao + 10} s={s}><CobertaSentado w={300} cor={coberta} /></Em>
  </g>
);

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha enorme, orgulhosa, erguendo a placa "DEUS AJUDA QUEM SE AJUDA"; em "Não." o carimbo NÃO
  {
    de: 0, cam: (a) => camSoco(a, 0, M.nao, [1.0, 960, 540], [1.06, 960, 530], M.nao, [1.12, 960, 520]),
    cena: (a) => {
      const hit = M.nao, depois = a > hit;
      const duvida = a > M.ta - 0.05 && !depois;
      const sag = depois ? ir(a, hit + 0.1, hit + 0.6, 0, 46, Easing.out(Easing.cubic)) : Math.sin(a * 5.2) * 8;
      const rot = depois ? ir(a, hit + 0.1, hit + 0.6, 0, -4) : Math.sin(a * 4.1) * 1.6;
      const [sx, sy] = amassa(a, [hit], 0.18);
      const cx = 960, cy = 270 + sag, OX = 960, OY = 1075, OS = 1.8;
      const r = (rot * Math.PI) / 180;
      const canto = (dx: number): [number, number] => [(cx + dx * Math.cos(r) - 190 * Math.sin(r) - OX) / OS, (cy + dx * Math.sin(r) + 190 * Math.cos(r) - OY) / OS];
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Brilhos a={a} pts={[[300, 230, 22], [1640, 180, 26], [1500, 520, 16], [420, 560, 18]]} />
            <Em x={cx} y={cy} rot={rot}><PlacaFrase linhas={["DEUS AJUDA", "QUEM SE AJUDA"]} w={1120} h={380} tam={124} /></Em>
            <Ov a={a} x={OX} y={OY} s={OS} ss={[sx, sy]} expr={depois ? "boquiaberta" : duvida ? "nervosa" : "fala"} boca={depois || duvida ? undefined : 0.25 + 0.6 * fala("H1", a)}
              olho={depois ? [0, -14] : duvida ? [-14, -16] : [0, -4]} reacao={depois} suor={depois || duvida} maoE={canto(-300)} maoD={canto(300)} />
            <PopIn a={a} t={M.bibliaH} x={1560} y={690} s={0.9} rot={10}><Interroga /></PopIn>
            <CarimboGrande texto="NÃO" a={a} de={hit} x={960} y={290} rot={-8} s={1.15} />
            <Impacto a={a} de={hit} x={960} y={290} r={330} n={12} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nao], 12, 0.35),
  },
  // 2 · "E ela ensina outra coisa." — a Bíblia abre, luz quente sobe das páginas
  {
    de: M.e - 0.08, cam: push(1.06, 1.14, 900, 600, 960, 580),
    cena: (a) => {
      const de = M.e - 0.08;
      const abre = ir(a, de, de + 0.5, 0, 1, Easing.out(Easing.back(1.3)));
      const luz = k01(a, de + 0.3, de + 1.1);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <rect x={-40} y={-40} width={2000} height={1160} fill="#3a2e30" opacity={0.35 * (1 - luz)} />
            <Brilho cx={1120} cy={560} rx={300 + 560 * luz} ry={260 + 380 * luz} cor="#fff1c4" op={0.85} />
            {luz > 0 && <g opacity={luz} transform={`rotate(${a * 6} 1120 600)`}><Raios cx={1120} cy={600} de={0} ate={360} n={56} r0={330} r1={900} op={0.4} achata={1} seed={4} /></g>}
            <Em x={1120} y={700} rot={-3}><LivroGrande w={760} h={400} abre={abre} capa="#6b3a2a" brilho={luz} linhas={7} /></Em>
            <Txt x={1120} y={460 - 30 * luz} t="BÍBLIA" tam={64} cor={COR.verm} />
            <Brilhos a={a} pts={luz > 0.3 ? [[880, 470, 24], [1380, 440, 28], [1120, 360, 20], [1440, 640, 16]] : []} />
            <Ov a={a} x={440} y={1010} s={1.75} expr={luz > 0.5 ? "ri" : "surpresa"} olho={[20, -6]} maoE={[-130, -250]} maoD={[140, -260]} reacao={luz < 0.5} />
          </S_>
        </>
      );
    },
  },
  // 3 · "Você repete achando que é versículo. Esquece." — balões de clichê na praça; em "Esquece." são riscados e caem
  {
    de: T.H2 - 0.1, cam: (a) => camSoco(a, T.H2, M.esquece, [1.0, 960, 560], [1.06, 960, 530], M.esquece, [1.0, 960, 540]),
    cena: (a) => {
      const E = M.esquece;
      const bal: [number, number, number, string, [number, number]][] = [
        [M.repete - 0.05, 400, 300, "DEUS AJUDA\nQUEM SE AJUDA!", [30, 200]],
        [M.achando, 960, 260, "AMÉM!\nTÁ ESCRITO!", [-10, 200]],
        [M.versiculo - 0.05, 1510, 300, "É VERSÍCULO,\nIRMÃO!", [-30, 190]],
      ];
      const susto = a > E + 0.1;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Ov a={a} x={400} y={1050} s={1.5} expr={susto ? "boquiaberta" : "fala"} boca={susto ? undefined : tagarela(a, M.repete - 0.05, M.achando - 0.1)} olho={susto ? [0, -14] : [16, -4]}
              maoE={[-80, -150]} maoD={susto ? [130, -260] : [120, -200]} reacao={susto} />
            <Ps id="vz3" a={a} k={2} x={960} y={1040} s={1.3} {...VIZINHO} expr={susto ? "surpresa" : "fala"} boca={susto ? undefined : tagarela(a, M.achando, M.versiculo - 0.15)} olho={susto ? [0, -10] : [-12, 0]}
              maoE={[-70, -120]} maoD={susto ? [100, -260] : [120, -210]} dedoD={!susto} />
            <Ps id="va3" a={a} k={4} x={1510} y={1040} s={1.3} {...VIZINHA} expr={susto ? "espanto" : "fala"} boca={susto ? undefined : tagarela(a, M.versiculo - 0.05, E - 0.1)} olho={susto ? [0, -10] : [-14, 0]}
              maoE={susto ? [-120, -250] : [-70, -150]} maoD={[60, -130]} />
            {bal.map(([t, x, y, txt, cauda], i) => {
              const k = a < t ? 0 : mola(a, t, { damping: 12, stiffness: 220 });
              const tc = E + 0.14 + i * 0.1;
              const p = k01(a, tc + 0.25, tc + 0.9);
              return (
                <g key={i} opacity={1 - p} transform={`translate(${(i - 1) * 120 * p} ${700 * p * p}) rotate(${(i - 1 || 1) * 30 * p} ${x} ${y})`}>
                  <Balao x={x} y={y} texto={txt} k={k} tam={50} cauda={cauda} rot={[-3, 2, -2][i]} />
                  <Xis a={a} de={tc} cx={x} cy={y} tam={190} sw={16} />
                </g>
              );
            })}
            <Impacto a={a} de={E + 0.14} x={400} y={300} r={220} n={10} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece + 0.14], 10, 0.3),
    hud: () => <H>{ET("ESQUECE.", M.esquece + 0.12, 960, 470, 100, -3, COR.verm)}</H>,
  },
  // 4 · "São quatro." — 4 selos batem no pergaminho
  {
    de: T.H3 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => cenaPergaminho(a, [0, 1, 2, 3].map((i) => M.quatro + 0.05 + i * 0.17)),
  },
  // 5 · "E uma delas você já ouviu num velório." — vinheta delicada: velas, retrato da vovó, coroa de flores
  {
    de: M.uma - 0.12, cam: push(1.12, 1.02, 1000, 600, 980, 560),
    cena: (a) => cenaVelorio(a, M.velorio),
  },
  // 6 · "E a quarta…" — de volta ao pergaminho, o 4º selo vira "?"
  {
    de: T.H4 - 0.1, cam: (a) => camEntre(a, T.H4 - 0.1, M.quarta + 0.2, [1.0, 960, 560], [1.85, 1440, 735], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const tS = [0, 1, 2, 3].map(() => -1);
      return (
        <>
          {cenaPergaminho(a, tS, k01(a, M.quarta + 0.15, M.quarta + 0.55))}
          <S_><PopIn a={a} t={M.quarta + 0.5} x={1610} y={580} s={0.55} rot={12}><Interroga /></PopIn></S_>
        </>
      );
    },
  },
  // 7 · "você deve ter falado essa semana. Pra consolar alguém." — a ovelha consola um amigo; o balão dela está tarjado
  {
    de: M.voce4 - 0.1, cam: (a) => camEntre(a, M.pra4 - 0.1, M.alguem + 0.3, [1.3, 900, 700], [1.42, 950, 720]),
    cena: (a) => {
      const AX = 1130, AY = 1040, AS = 1.5, OX = 800, OY = 1050, OS = 1.5;
      const la: [number, number] = [AX - 70 * AS, AY - 125 * AS];
      const ombro: [number, number] = [(la[0] - OX) / OS, (la[1] - OY) / OS];
      const tapinha = a > M.consolar ? Math.abs(Math.sin((a - M.consolar) * 9)) * 10 : 0;
      const kb = a < M.voce4 ? 0 : mola(a, M.voce4, { damping: 12, stiffness: 200 });
      const olha = a > M.consolar + 0.2;
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Brilho cx={950} cy={640} rx={620} ry={420} cor="#fff1c4" op={0.35} />
            <Ov a={a} x={OX} y={OY} s={OS} expr={a > M.consolar ? "triste" : "fala"} boca={a > M.consolar ? undefined : tagarela(a, M.voce4, M.semana + 0.4)} olho={[16, -2]}
              maoE={[-110, -190]} maoD={ombro} />
            <Ov a={a} k={2} x={AX} y={AY} s={AS} esp velha expr="triste" olho={olha ? [-14, 4] : [0, 12]} lagrima={olha ? ((a - M.consolar) / 1.6) % 1 : undefined}
              maoE={[-60, -96]} maoD={[30, -100]} />
            <circle cx={la[0]} cy={la[1] + tapinha} r={12.5 * OS} fill={COR.casco} stroke={COR.tinta} strokeWidth={4 * OS} />
            <Em x={700} y={470}><g transform="scale(0.9)"><BalaoTarja k={kb} a={a} cauda={[60, 190]} /></g></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ESSA SEMANA", M.semana - 0.05, 1500, 300, 66, 3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 1 — "DEUS AJUDA QUEM SE AJUDA"
  // 8 · "Um: Deus ajuda quem se ajuda." — o quadrinho bordado cai no prego da parede; a ovelha recita, orgulhosa
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.12, 960, 560, 1040, 560),
    cena: (a) => {
      const t0 = T.I1a + 0.25;
      const y = a < t0 ? -400 : 520 - (1 - mola(a, t0, { damping: 11, stiffness: 180 })) * 900;
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Brilho cx={1230} cy={520} rx={520} ry={360} cor="#fff1c4" op={0.4} />
            <Em x={1240} y={y}><QuadroParede linhas={["Deus ajuda", "quem se ajuda"]} w={760} h={420} tam={82} balanco={balanco(a, [t0 + 0.25], 5, 1.6, 2.5)} /></Em>
            <Ov a={a} x={480} y={1060} s={1.65} expr={a > M.deusA - 0.1 ? "fala" : "feliz"} boca={a > M.deusA - 0.1 ? 0.25 + 0.6 * fala("I1a", a) : undefined} olho={[18, -12]}
              maoE={[-20, -140]} maoD={[160, -270]} />
          </S_>
        </>
      );
    },
  },
  // 9 · "Isso nem é da Bíblia." — a lupa varre a Bíblia toda e não acha
  {
    de: T.I1b - 0.1, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const lx = ir(a, T.I1b, M.bibliaB, 560, 1380, Easing.inOut(Easing.cubic));
      const ly = 660 + Math.sin(a * 7) * 50;
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={650}><LivroGrande w={1240} h={480} titulo="" capa="#6b3a2a" linhas={7} /></Em>
            <Txt x={650} y={458} t="SALMOS" tam={36} cor={COR.verm} rot={-1} />
            <Txt x={1270} y={458} t="PROVÉRBIOS" tam={36} cor={COR.verm} rot={1} />
            <Em x={lx} y={ly}><Lupa r={120} /></Em>
            <PopIn a={a} t={M.bibliaB} x={1680} y={500} s={1.5} rot={12}><Interroga /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NEM É DA BÍBLIA", M.bibliaB, 1400, 220, 64, -2, COR.verm)}</H>,
  },
  // 10 · "A ideia vem de uma fábula grega." — livro de fábulas: o carroceiro atolado pede socorro a Hércules (Esopo)
  {
    de: M.ideia - 0.12, cam: push(1.0, 1.08, 960, 600, 920, 620),
    cena: (a) => {
      const de = M.ideia - 0.12;
      const abre = ir(a, de, de + 0.45, 0.2, 1, Easing.out(Easing.back(1.2)));
      const vis = k01(a, de + 0.3, de + 0.55);
      const reza = Math.sin(a * 5) * 10;
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Em x={960} y={610}><LivroGrande w={1520} h={600} abre={abre} capa="#3f5f86" linhas={0} /></Em>
            <g opacity={vis}>
              <LivroFabulaVazio />
              <Txt x={585} y={412} t="HÉRCULES E O CARROCEIRO" tam={34} cor={COR.verm} />
              <Em x={640} y={790} s={0.78}><Carroca afunda={1} balanco={Math.sin(a * 9) * 0.8} /></Em>
              <Ps id="cr10" a={a} k={1} x={360} y={800} s={0.7} {...CARROCEIRO} expr="triste" olho={[14, -14]} maoE={[-70, -330 + reza]} maoD={[70, -330 - reza]} />
              <Em x={1340} y={830} s={0.9}><PedestalGrego w={220} h={120} txt="ΗΡΑΚΛΗΣ" /></Em>
              <Ps id="hc10" a={a} k={3} x={1340} y={722} s={0.78} {...HERCULES} expr="calmo" olho={[-16, 6]} maoE={[-170, -210]} dedoE maoD={[90, -130]}
                atras={<g transform="translate(90 -130)"><Clava rot={24} /></g>} />
            </g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("FÁBULA GREGA", M.fabula - 0.05, 1320, 210, 64, 2, COR.verm)}</H>,
  },
  // 11 · "A Bíblia manda trabalhar, sim." — a ovelha capina com a enxada, no sol
  {
    de: T.I1c - 0.1, cam: push(1.04, 1.12, 900, 600, 900, 560),
    cena: (a) => {
      const OX = 860, OY = 940, OS = 1.7;
      const fi = -12 + 24 * Math.sin((a - T.I1c) * Math.PI * 2 * 0.95 - 1);
      const r = (fi * Math.PI) / 180, dx = Math.cos(r), dy = Math.sin(r);
      const Hm: [number, number] = [80, -100];
      const mE: [number, number] = [Hm[0] - 44 * dx, Hm[1] - 44 * dy], mD: [number, number] = [Hm[0] + 44 * dx, Hm[1] + 44 * dy];
      const golpe = fi > 5;
      return (
        <>
          <F n="ep4/campo" />
          <S_>
            <Brilho cx={1600} cy={180} rx={420} ry={300} cor="#fff1c4" op={0.6} />
            <Em x={960} y={860}><Canteiro w={1500} brotos={1} /></Em>
            <Em x={OX} y={OY} s={OS}>
              <Ov a={a} x={0} y={0} s={1} expr={golpe ? "nervosa" : "feliz"} olho={[16, 8]} maoE={mE} maoD={mD} suor />
              <g transform={`translate(${Hm[0]} ${Hm[1]})`}><Enxada ang={fi} L={340} de={-40} /></g>
              {[mE, mD].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={12.5} fill={COR.casco} stroke={COR.tinta} strokeWidth={4} />)}
            </Em>
            <PopIn a={a} t={M.sim} x={1560} y={700} s={1.8} rot={-8}><Visto /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TRABALHAR? SIM.", M.sim - 0.05, 1460, 300, 64, 2)}</H>,
  },
  // 12 · "Mas a ajuda de Deus não é prêmio pra quem se vira sozinho." — pódio com troféu; o fortão vai pegar e o prêmio é riscado
  {
    de: M.mas - 0.1, cam: (a) => camEntre(a, M.mas, M.sozinho + 0.5, [1.0, 960, 560], [1.08, 1000, 560]),
    cena: (a) => {
      const pega = k01(a, M.premio - 0.3, M.premio + 0.1);
      const murcha = a > M.vira;
      const [sx, sy] = amassa(a, [M.naoC + 0.05], 0.12);
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Brilho cx={1200} cy={560} rx={420} ry={420} cor="#fff1c4" op={0.55} />
            <Em x={1200} y={300} rot={-2}><Placa texto="AJUDA DE DEUS" tam={56} /></Em>
            <path d="M1060 254 L1120 170 M1340 254 L1280 170" stroke={COR.tinta} strokeWidth={5} />
            <Em x={1200} y={1010}><Podio /></Em>
            <Em x={1200} y={762} s={1.05}><Trofeu txt="PRÊMIO" brilho={0.6} /></Em>
            <Ps id="ft12" a={a} k={2} x={520 + 130 * pega} y={1030} s={1.5} ss={[sx, sy]} {...FORTAO} expr={murcha ? "surpresa" : "sorriso"} olho={murcha ? [0, 6] : [16, -8]}
              maoE={murcha ? [-60, -120] : [-150, -320]} maoD={murcha ? [60, -120] : pega > 0.1 ? [150 + 60 * pega, -320 + 90 * pega] : [150, -320]} />
            {!murcha && <g stroke={COR.tinta} strokeWidth={5} fill="none" strokeLinecap="round">
              <path d={`M${520 + 130 * pega - 280} 560 q-20 -30 0 -60 M${520 + 130 * pega + 280} 560 q20 -30 0 -60`} />
            </g>}
            <XErrado cx={1200} cy={560} tam={300} de={q(M.naoC)} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.naoC + 0.05], 8, 0.25),
    hud: () => <H>{ET("NÃO É PRÊMIO", M.naoC, 1560, 540, 64, 3, COR.verm)}</H>,
  },
  // 13 · "Quando nós ainda éramos fracos," — a ovelha caída na chuva fria, sem forças
  {
    de: M.quando - 0.12, cam: push(1.0, 1.08, 1000, 580, 1080, 600),
    cena: (a) => (
      <>
        <F n="ep5/deserto" style={{ filter: "saturate(0.35) brightness(0.78) contrast(0.95)" }} />
        <S_>
          <rect x={-50} y={-50} width={2020} height={1180} fill="#5f6f8a" opacity={0.28} />
          <Em x={1100} y={360} s={1.6}><NuvemTriste a={a} /></Em>
          <Chuva a={a} x0={-60} x1={1980} y0={-40} y1={1080} n={60} op={0.45} />
          <Ov a={a} x={1100} y={1000} s={1.8} ss={[1.07, 0.9]} expr="chora" lagrima={0.4 + 0.4 * ((a * 0.8) % 1)} olho={[0, 12]} maoE={[-96, -44]} maoD={[96, -44]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("QUANDO AINDA ÉRAMOS FRACOS…", M.quando + 0.1, 480, 560, 52, -2)}</H>,
  },
  // 14 · "Cristo morreu por nós." — a cruz; a luz chega até a ovelha caída
  {
    de: M.cristo - 0.12, cam: (a) => camEntre(a, M.cristo - 0.12, M.nos + 0.8, [1.1, 900, 640], [1.0, 960, 540]),
    cena: (a) => {
      const luz = k01(a, M.cristo, M.morreu + 0.4);
      const ergue = k01(a, M.morreu + 0.2, M.nos + 0.3);
      return (
        <>
          <F n="ep5/cruz" style={{ filter: `saturate(${0.5 + 0.5 * luz}) brightness(${0.85 + 0.15 * luz})` }} />
          <S_>
            <g opacity={luz}><Raios cx={1010} cy={330} de={0} ate={360} n={64} r0={230} r1={560} op={0.3} cor={COR.ouro} seed={16} achata={1} /></g>
            <Brilho cx={1010} cy={360} rx={360 + 160 * luz} ry={320 + 120 * luz} cor="#fff1c4" op={0.25 + 0.3 * luz} />
            <g opacity={0.7 * luz}><Brilho cx={620} cy={760} rx={620} ry={320} cor="#fff1c4" op={0.7} /></g>
            <Ov a={a} x={400} y={1060} s={1.6} ss={[1.07 - 0.07 * ergue, 0.9 + 0.1 * ergue]} expr={ergue > 0.5 ? "doce" : "triste"} lagrima={0.6} olho={[16, -18 * ergue + 8 * (1 - ergue)]}
              maoE={[-90 - 20 * ergue, -50 - 120 * ergue]} maoD={[90 + 30 * ergue, -50 - 150 * ergue]} />
            <Brilhos a={a} pts={luz > 0.5 ? [[640, 620, 18], [760, 500, 22], [540, 520, 14]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("…CRISTO MORREU", M.morreu - 0.1, 1460, 760, 66, 2, COR.verm)}<Carimbo texto="RM 5:6" de={q(M.morreu)} /></H>,
  },
  // 15 · "E Jesus disse:" — Jesus chega na vila, direto até o doente sentado no chão
  {
    de: T.I1d - 0.12, cam: push(1.0, 1.08, 960, 560, 1040, 580),
    cena: (a) => {
      const x = ir(a, T.I1d - 0.12, M.disse + 0.3, 330, 900, Easing.out(Easing.quad));
      const anda = a < M.disse + 0.3;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Sentado id="dt15" a={a} x={1350} chao={920} s={1.35} k={2} pre={{ ...DOENTE, expr: "triste", olho: [-10, 10], maoE: [-62, -204], maoD: [62, -204] }} />
            <Ps id="js15" a={a} x={x} y={1040 - (anda ? passo(a, 1.8) * 10 : 0)} s={1.5} {...JESUS} expr="calmo" olho={[14, 4]} maoE={[-70, -110 + (anda ? Math.sin(a * 11) * 14 : 0)]} maoD={[70, -110 - (anda ? Math.sin(a * 11) * 14 : 0)]} />
          </S_>
        </>
      );
    },
  },
  // 16 · "Não são os sãos que precisam de médico. São os doentes." — Jesus põe a mão no ombro do doente e fala
  {
    de: T.J1 - 0.1, cam: (a) => camEntre(a, M.saoJ - 0.3, M.doentes + 0.6, [1.08, 1000, 560], [1.22, 1050, 600]),
    cena: (a) => {
      const MX = 1250, CH = 900, MS = 1.4, JX = 970, JY = 1040, JS = 1.55;
      const ombro = noOmbro(MX, CH + 150 * MS, MS, JX, JY, JS);
      const quente = k01(a, M.saoJ - 0.2, M.doentes + 0.4);
      const sorri = a > M.doentes;
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Brilho cx={1060} cy={600} rx={560 + 200 * quente} ry={460} cor="#fff1c4" op={0.3 + 0.45 * quente} />
            <Sentado id="dt16" a={a} x={MX} chao={CH} s={MS} k={2} pre={{ ...DOENTE, expr: sorri ? "sorriso" : "triste", olho: [-12, -10], maoE: [-62, -204], maoD: [62, -204] }} />
            <Ps id="js16" a={a} x={JX} y={JY} s={JS} {...JESUS} expr="fala" boca={fala("J1", a)} olho={[12, 8]} maoE={[-80, -150]} maoD={ombro} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("OS SÃOS NÃO PRECISAM DE MÉDICO", M.sanos, 1440, 230, 50, -2)}<Carimbo texto="MT 9:12" de={q(M.medico)} /></H>,
  },
  // 17 · "Deus não espera você se ajudar pra te ajudar." — a ovelha no fundo do buraco tenta pular e não consegue
  {
    de: T.I1e - 0.1, cam: (a) => camEntre(a, T.I1e - 0.1, M.ele, [1.2, 960, 700], [1.0, 960, 540]),
    cena: (a) => {
      const p1 = M.deusE + 0.15, p2 = M.espera + 0.25;
      const h = pulo(a, p1, 0.55, 150) + pulo(a, p2, 0.5, 120);
      const desiste = a > M.teE;
      const [sx, sy] = amassa(a, [p1 + 0.55, p2 + 0.5, M.teE], 0.22);
      return (
        <>
          <S_ tinta={false}><g filter="url(#tinta)"><Buraco /></g></S_>
          <S_>
            <Brilho cx={960} cy={120} rx={460} ry={180} cor="#e8f0f2" op={0.5} />
            <Ov a={a} x={960} y={1000} s={1.5} ss={desiste ? [1.08 * sx, 0.9 * sy] : [sx, sy]} pulo={h / 1.5} expr={desiste ? "chora" : "nervosa"} lagrima={desiste ? 0.6 : 0} suor={!desiste}
              olho={desiste ? [0, 12] : [0, -16]} maoE={h > 5 ? [-90, -300] : desiste ? [-96, -44] : [-110, -220]} maoD={h > 5 ? [90, -300] : desiste ? [96, -44] : [110, -220]} />
          </S_>
        </>
      );
    },
  },
  // 18 · "Ele ajuda quem não consegue mais." — a luz dourada inunda o buraco e uma mão de luz desce
  {
    de: M.ele - 0.1, cam: push(1.0, 1.06, 960, 560, 960, 520),
    cena: (a) => {
      const luz = k01(a, M.ele - 0.1, M.ajudaE + 0.3);
      const my = ir(a, M.ele, M.naoE, -260, 430, Easing.out(Easing.cubic));
      return (
        <>
          <S_ tinta={false}><g filter="url(#tinta)"><Buraco luz={luz} /></g></S_>
          <S_>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#ffe9a8" opacity={0.22 * luz} style={{ mixBlendMode: "multiply" }} />
            <Gloria a={a} x={960} y={40} r={180 + 80 * luz} pulso={luz} />
            <g opacity={luz}><Brilho cx={960} cy={620} rx={420} ry={560} cor="#fff3c4" op={0.55} /></g>
            <Em x={960} y={my} s={1.9} rot={90}><MaoLuz k={luz} /></Em>
            <Ov a={a} x={960} y={1000} s={1.5} ss={[1.04, 0.94]} expr="surpresa" lagrima={0.6} olho={[0, -18]} maoE={[-100, -250]} maoD={[100, -250]} />
          </S_>
        </>
      );
    },
  },
  // 19 · "…não consegue mais." — a mão de luz ergue a ovelha para fora, no céu dourado (o item acende)
  {
    de: M.consegue - 0.1, cam: (a) => camEntre(a, M.consegue - 0.1, T.M1, [1.12, 960, 640], [1.0, 960, 540]),
    cena: (a) => {
      const sobe = ir(a, M.consegue - 0.1, M.mais + 0.5, 420, 0, Easing.out(Easing.cubic));
      const HX = 980, HY = 820 + sobe, HS = 1.5;
      const fecha = 0.25;
      const ri = a > M.mais;
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={300} r={260} pulso={0.5 + 0.5 * Math.sin(a * 2)} />
            <Brilho cx={960} cy={620} rx={760} ry={480} cor="#fff1c4" op={0.6} />
            <g transform={`translate(${HX} ${HY}) scale(${HS})`}><MaoGrande luz fecha={fecha} /></g>
            <Ov a={a} x={HX + 40 * HS} y={HY - 44 * HS} s={1.15} expr={ri ? "ri" : "surpresa"} lagrima={0.6} olho={[0, -14]} maoE={[-110, -240]} maoD={[110, -240]} />
            <g transform={`translate(${HX} ${HY}) scale(${HS})`}><MaoGrande luz fecha={fecha} parte="frente" /></g>
            <Brilhos a={a} pts={[[700, 360, 24], [1240, 320, 28], [1120, 520, 18], [800, 560, 16]]} />
          </S_>
        </>
      );
    },
  },

  // ================================================================ "EU JÁ"
  // 20 · "Se você já ouviu essa, comenta: eu já." — o quadrinho é riscado; balão EU JÁ
  {
    de: T.M1 - 0.1, cam: (a) => camSoco(a, T.M1, M.euM, [1.0, 960, 540], [1.05, 960, 520], M.euM, [1.0, 960, 540]),
    cena: (a) => {
      const hit = M.euM;
      const kb = mola(a, hit - 0.02, { damping: 9, stiffness: 260 });
      const [sx, sy] = amassa(a, [hit], 0.25);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 430)`}><Raios cx={960} cy={430} de={0} ate={360} n={60} r0={300} r1={1100} op={0.4} achata={1} seed={6} /></g>
            <Em x={420} y={600} s={0.56} rot={-4}><QuadroParede linhas={["Deus ajuda", "quem se ajuda"]} w={760} h={420} tam={82} risco={k01(a, M.ouviuM, M.ouviuM + 0.6)} /></Em>
            <QuadroImpacto a={a} t={hit} x={1000} y={400} r={300} />
            {a > hit - 0.02 && <Em x={1000} y={400}><g transform={`scale(${2.3 - 1.3 * kb}) rotate(3)`}><BalaoComentario txt="EU JÁ" tam={150} /></g></Em>}
            <Ov a={a} x={1530} y={1060} s={1.55} ss={[sx, sy]} pulo={a > hit ? Math.abs(Math.sin((a - hit) * 7)) * 40 : 0} expr={a > hit ? "ri" : "fala"} boca={a > hit ? undefined : tagarela(a, T.M1, hit - 0.1)} olho={[-16, -14]}
              maoE={a > hit ? [-150, -300] : [-90, -160]} maoD={[80, -150]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.euM], 8, 0.3),
    hud: () => <H>{ET("COMENTA", M.comentaM - 0.05, 960, 140, 80, -3)}</H>,
  },

  // ================================================================ VENDA CURTA
  // 21 · "Rapidinho: eu fiz a Bíblia inteira, contada e explicada," — a ovelha entra correndo; o site aparece
  {
    de: T.V1 - 0.12, virada: true, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const [x, y] = arco(a, T.V1, T.V1 + 0.45, [2200, 1030], [1620, 1030], 240, Easing.out(Easing.quad));
      const [sx, sy] = amassa(a, [T.V1 + 0.45, M.fiz], 0.25);
      const corre = a < T.V1 + 0.45;
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_ tinta={false}>
            {a > M.fiz - 0.05 && <Em x={760} y={510}><g transform={`scale(${2 - mola(a, M.fiz - 0.05, { damping: 11, stiffness: 220 })})`}>
              <Navegador w={1160} h={740} src="ep8/site/home_longa.png" vista={[300, ir(a, M.bibliaV, M.explicada + 0.6, 0, 560, Easing.inOut(Easing.cubic)), 2280]} />
            </g></Em>}
          </S_>
          <S_>
            <Ov a={a} x={x} y={y} s={1.6} ss={[sx, sy]} expr={corre ? "fala" : a > M.fiz ? "ri" : "fala"} boca={corre || a > M.fiz ? undefined : tagarela(a, T.V1 + 0.45, M.fiz)} olho={[-16, -6]}
              maoE={a > M.fiz ? [-150, -230] : [-80, -150]} maoD={corre ? [120, -240] : [80, -150]} />
            <Impacto a={a} de={M.fiz} x={760} y={510} r={200} />
          </S_>
        </>
      );
    },
    hud: () => (
      <H>
        <Ate t={M.contada - 0.05}>{ET("A BÍBLIA INTEIRA", M.inteira - 0.1, 1580, 330, 62, 3, COR.verm)}</Ate>
        {ET("CONTADA E EXPLICADA", M.contada - 0.05, 1560, 330, 58, -2, COR.verm)}
      </H>
    ),
  },
  // 22 · "livro por livro." — as 66 lombadas acendem em fila
  {
    de: M.livro - 0.1, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/biblioteca" />
        <S_>
          <rect x={-40} y={-40} width={2000} height={1160} fill={COR.papel} opacity={0.6} />
          <Em x={960} y={760}><Lombadas66 mostra={ir(a, M.livro - 0.05, M.livroF + 0.35, 0, 66)} w={1560} h={320} /></Em>
          <path d="M160 770 L1760 770" stroke={COR.tinta} strokeWidth={8} />
          <Txt x={260} y={830} t="GÊNESIS" tam={46} />
          <Txt x={1640} y={830} t="APOCALIPSE" tam={46} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("LIVRO POR LIVRO", M.livro - 0.05, 960, 260, 92, -2, COR.verm)}</H>,
  },
  // 23 · "Quer? Comenta: eu quero. Que eu te mando no direct." — EU QUERO enorme; o aviãozinho vai pro canto
  {
    de: T.V2 - 0.1, cam: (a) => camEntre(a, M.euV - 0.1, M.euV + 0.15, [1.1, 860, 560], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.euV;
      const kb = mola(a, hit - 0.02, { damping: 9, stiffness: 260 });
      const [sx, sy] = amassa(a, [hit], 0.3);
      const voo = (t: number) => arco(t, M.mando - 0.15, M.direct + 0.3, [960, 470], [1760, 170], 220, Easing.inOut(Easing.cubic));
      const [px, py] = voo(a);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <g transform={`rotate(${a * 4} 960 470)`}><Raios cx={960} cy={470} de={0} ate={360} n={60} r0={300} r1={1100} op={0.45} achata={1} seed={5} /></g>
            {a < hit && <PopIn a={a} t={T.V2 + 0.05} x={640} y={600} s={1.2} rot={10}><Interroga /></PopIn>}
            <QuadroImpacto a={a} t={hit} x={960} y={430} r={360} />
            {a > hit - 0.02 && <Em x={960} y={430}><g transform={`scale(${2.4 - 1.4 * kb}) rotate(-4)`}><BalaoComentario txt="EU QUERO" tam={160} /></g></Em>}
            <Ov a={a} x={420} y={1060} s={1.5} ss={[sx, sy]} pulo={a > hit ? Math.abs(Math.sin((a - hit) * 7)) * 50 : 0} expr={a > hit ? "ri" : "fala"} boca={a > hit ? undefined : tagarela(a, T.V2, hit - 0.1)} olho={[16, -14]}
              maoE={[-80, -150]} maoD={a > hit ? [150, -300] : [90, -160]} />
            {a > M.mando - 0.15 && a < M.direct + 0.35 && <Rastro a={a} pos={(t) => { const [x, y] = voo(t); return [x, y]; }} larg={30} />}
            {a > M.mando - 0.15 && <Em x={px} y={py} rot={-20} s={0.9}><Aviao /></Em>}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.euV], 10, 0.3),
    hud: () => <H>{ET("COMENTA", M.comentaV - 0.05, 960, 140, 84, -3)}</H>,
  },
  // 24 · "Agora volta. A segunda é a do velório." — play; a cor volta na cena do velório
  {
    de: T.V3 - 0.1, cam: (a) => camEntre(a, M.segunda - 0.2, M.velorioV + 1.2, [1.0, 960, 540], [1.1, 1000, 560]),
    cena: (a) => {
      const cinza = 1 - k01(a, M.volta - 0.05, M.volta + 0.3);
      return (
        <>
          <div style={{ position: "absolute", inset: 0, filter: `grayscale(${cinza})` }}>{cenaVelorio(a)}</div>
          <S_>
            {a < M.volta + 0.6 && <Em x={960} y={480}><g opacity={1 - k01(a, M.volta + 0.35, M.volta + 0.6)} transform={`scale(${(2 - mola(a, T.V3 - 0.05, { damping: 10, stiffness: 240 })) * 1.2}) rotate(5)`}><Pausa play /></g></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A 2ª É A DO VELÓRIO", M.segunda - 0.1, 1440, 150, 70, -2, COR.verm)}</H>,
  },
];

export const APOIO_1: Ap[] = [
  // gancho
  { t: 0, txt: "TÁ NA *BÍBLIA*?" },
  { t: M.nao - 0.05, txt: "*NÃO.*" },
  { t: M.e - 0.05, txt: "ELA ENSINA *OUTRA COISA*" },
  { t: T.H2, txt: "VOCÊ REPETE ACHANDO QUE É *VERSÍCULO*" },
  { t: M.esquece - 0.05, txt: "*ESQUECE.*" },
  { t: T.H3, txt: "SÃO *4 FRASES*" },
  { t: M.uma - 0.1, txt: "UMA VOCÊ JÁ OUVIU NUM *VELÓRIO*" },
  { t: T.H4, txt: "E A *4ª*…" },
  { t: M.voce4 - 0.05, txt: "VOCÊ FALOU *ESSA SEMANA*" },
  { t: M.pra4 - 0.05, txt: "PRA *CONSOLAR* ALGUÉM" },
  // item 1
  { t: T.I1a, txt: "1: “DEUS AJUDA *QUEM SE AJUDA*”" },
  { t: T.I1b, txt: "ISSO *NEM É DA BÍBLIA*" },
  { t: M.ideia - 0.05, txt: "VEM DE UMA *FÁBULA GREGA*" },
  { t: T.I1c, txt: "A BÍBLIA MANDA *TRABALHAR*, SIM" },
  { t: M.mas - 0.05, txt: "MAS A AJUDA DE DEUS *NÃO É PRÊMIO*…" },
  { t: M.praC - 0.05, txt: "…PRA QUEM *SE VIRA SOZINHO*" },
  { t: M.quando - 0.05, txt: "QUANDO AINDA ÉRAMOS *FRACOS*…" },
  { t: M.cristo - 0.05, txt: "…*CRISTO MORREU* POR NÓS" },
  { t: T.I1d, txt: "E *JESUS* DISSE:" },
  { t: T.J1, txt: "OS SÃOS NÃO PRECISAM DE *MÉDICO*…" },
  { t: M.saoJ - 0.05, txt: "…*OS DOENTES* PRECISAM" },
  { t: T.I1e, txt: "DEUS NÃO ESPERA VOCÊ *SE AJUDAR*" },
  { t: M.ele - 0.05, txt: "ELE AJUDA QUEM *NÃO CONSEGUE MAIS*" },
  // eu já
  { t: T.M1, txt: "JÁ OUVIU ESSA?" },
  { t: M.comentaM - 0.05, txt: "COMENTA: *EU JÁ*" },
  // venda
  { t: T.V1, txt: "*RAPIDINHO*:" },
  { t: M.fiz - 0.1, txt: "EU FIZ A *BÍBLIA INTEIRA*" },
  { t: M.contada - 0.05, txt: "*CONTADA E EXPLICADA*" },
  { t: M.livro - 0.05, txt: "*LIVRO POR LIVRO*" },
  { t: T.V2, txt: "QUER? COMENTA *EU QUERO*" },
  { t: M.queV - 0.05, txt: "TE MANDO NO *DIRECT*" },
  { t: T.V3, txt: "AGORA *VOLTA*" },
  { t: M.segunda - 0.1, txt: "A 2ª É A DO *VELÓRIO*" },
];

/** o item 1 "acende" no rastreador na virada do I1e */
export const ACENDE1: number[] = [M.consegue];
