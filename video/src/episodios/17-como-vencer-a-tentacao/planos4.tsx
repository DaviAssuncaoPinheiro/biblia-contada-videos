// Planos do ep. 17 — PARTE 4: item 4 "CONTA PRA ALGUÉM" (Tg 5:16; Sansão, Jz 16:20) e o final:
// Deus avisa Caim (Gn 4:7, voz de Deus), a tese da porta, 1 Co 10:13 (a saída), força de vontade × saída, manda, EU QUERO, segue.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { acao, amassa, arco, balanco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { JESUS, Pt } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Sombra } from "../05-teste-dinamica/elenco";
import { k01, pk, Placa, PopIn } from "../07-juizo-final/fx";
import { Aviao, BalaoComentario } from "../08-o-que-deus-nao-pode/elenco";
import { CelDirect, PortaSaida } from "../16-frases-que-nao-estao-na-biblia/elenco3";
import { ET, F, Gloria, H, Ov, OndaVoz, Plano, Ps, push, S_ } from "./comum";
import { Caim, Sansao, TesouraMechas, Tranca } from "./elenco";
import { BalaoCochicho, CelularTela, CriaturaPorta, LuzTela, OvelhaAmiga, PauloEscreve, PortaGrande, RoloEscrito, Sofa } from "./elenco2";
import { BalaoEspera, BarraForca, Bau, BotaoSeguir, BracoOvelha, Cadeado, CasaPedra, CoracaoRemendado, DedoCursor, Feixe4, TocToc, Venezianas } from "./extra4";
import { DURACAO, T, palavra as w } from "./tempos";

const M = {
  quarta: w("I4a", "quarta."), vergonha: w("I4a", "vergonha:"), conta: w("I4a", "conta"), alguem: w("I4a", "alguém."),
  escreveu: w("I4b", "escreveu:"), confessem: w("I4b", "confessem"), pecados: w("I4b", "pecados"), uns: w("I4b", "uns"), outros: w("I4b", "outros"),
  orem: w("I4b", "orem"), outros2: w("I4b", "outros,"), serem: w("I4b", "serem"), curados: w("I4b", "curados."),
  segredo: w("I4c", "segredo."), quando: w("I4c", "Quando"), contaC: w("I4c", "conta,"), perde: w("I4c", "perde"), metade: w("I4c", "metade"), forca: w("I4c", "força."),
  guardou: w("I4d", "guardou"), sozinho: w("I4d", "sozinho."), ate: w("I4d", "Até"), dia: w("I4d", "dia"), acordou: w("I4d", "acordou"), sem: w("I4d", "sem"),
  forcaD: w("I4d", "força"), nenhuma: w("I4d", "nenhuma."),
  comeco: w("F1", "começo"), deus: w("F1", "Deus"), avisou: w("F1", "avisou"), caim: w("F1", "Caim:"),
  pecado: w("D1", "pecado"), esta: w("D1", "está"), porta: w("D1", "porta,"), querendo: w("D1", "querendo"), dominar: w("D1", "dominar."),
  mas: w("D1", "Mas"), voce: w("D1", "você"), deve: w("D1", "deve"), domina: w("D1", "dominá-lo."),
  tentacao: w("F2", "tentação"), nao: w("F2", "não"), arromba: w("F2", "arromba"), portaF: w("F2", "porta."), ela: w("F2", "Ela"), espera: w("F2", "espera"),
  voceF: w("F2", "você"), abrir: w("F2", "abrir."),
  abriu: w("F3", "abriu…"), primeira: w("F3", "Primeira"), dez: w("F3", "dez,"), treze: w("F3", "treze:"), deus3: w("F3", "Deus"), fiel: w("F3", "fiel."),
  com: w("F3", "Com"), sempre: w("F3", "sempre"), abre: w("F3", "abre"), saida: w("F3", "saída."),
  acaba: w("F4", "acaba."), a4: w("F4", "A"), saida4: w("F4", "saída"), abre4: w("F4", "abre,"), nao4: w("F4", "não."),
  video: w("F5", "vídeo"), lutando: w("F5", "lutando"), sozinho5: w("F5", "sozinho"), voce5: w("F5", "Você"), sabe: w("F5", "sabe"),
  quero: w("F6", "quero?"), olha: w("F6", "Olha"), direct: w("F6", "direct."), segue: w("F6", "segue"), contada: w("F6", "Contada."),
};

const ease = Easing.out(Easing.cubic);
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const lerpPt = (p: Pt, r: Pt, k: number): Pt => [lerp(p[0], r[0], k), lerp(p[1], r[1], k)];
const NOITE = "#3c4a72";
const TIAGO = { tunica: "#9a8a62", manto: { cor: "#5e7350", tipo: "xale" as const }, cabelo: "#3a2618", barba: "cheia" as const, barbaCor: "#3a2618", cabeloTipo: "curto" as const, idade: 0.2 };

/** véu de cor por cima do cenário (noite / escuro) */
const Veu: React.FC<{ cor: string; op: number }> = ({ cor, op }) => (op > 0.005 ? <rect x={-200} y={-200} width={2320} height={1480} fill={cor} opacity={op} /> : null);

/** linhas de texto em que cada palavra aparece na sua fala (fala de Deus / tese) */
type Pal = [string, number, boolean?];
const Linhas: React.FC<{ a: number; linhas: Pal[][]; x: number; y: number; fs: number; dy: number; cor?: string; contorno?: string }> = ({ a, linhas, x, y, fs, dy, cor = COR.tinta, contorno = COR.papelClaro }) => (
  <g>
    {linhas.map((l, i) => (
      <text key={i} x={x} y={y + i * dy} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} stroke={contorno} strokeWidth={fs * 0.16} paintOrder="stroke" strokeLinejoin="round" letterSpacing={2}>
        {l.map(([t, de, verm], j) => <tspan key={j} fill={verm ? COR.verm : cor} opacity={k01(a, de - 0.08, de + 0.12)}>{(j ? " " : "") + t}</tspan>)}
      </text>
    ))}
  </g>
);

// ------------------------------------------------------------------ I4a: a ovelha com vergonha conta pra amiga (a sombra encolhe)
const Vergonha: React.FC<{ a: number }> = ({ a }) => {
  const cobre = Math.max(0, Math.min(1, acao(a, M.vergonha - 0.05, 0, 1, { prep: 0.1, dur: 0.2, recuo: 0.08, sobra: 0.05, assenta: 0.3 })));
  const conta = ir(a, M.conta - 0.05, M.conta + 0.3, 0, 1, ease);
  const k = cobre * (1 - conta);
  const treme = k > 0.5 ? Math.sin(a * 38) * 3 : 0;
  const maoE = lerpPt(lerpPt([-74, -92], [-26, -200], k), [-70, -100], conta * (1 - k));
  const maoD = lerpPt(lerpPt([74, -92], [26, -200], k), [64, -178], conta);
  const enc = mola(a, M.conta + 0.4, { damping: 9, stiffness: 150 });
  const sS = 2.35 - 1.15 * enc;
  const coch = k01(a, M.conta + 0.32, M.conta + 0.6);
  const ox = 760 + 100 * conta, rot = 7 * conta;
  const corado = Math.max(k01(a, M.quarta, M.vergonha), 1 - k01(a, M.alguem, M.alguem + 0.6));
  return (
    <>
      <F n="ep8/lar" style={{ filter: "brightness(0.82)" }} />
      <S_>
        <Veu cor={NOITE} op={0.22} />
        <Brilho cx={1330} cy={470} rx={420} ry={360} cor="#ffd88a" op={0.4} />
        {/* a sombra da tentação na parede, enorme — encolhe quando ela conta */}
        <g opacity={0.92}>
          <Em x={1010 + 120 * enc} y={935} s={sS}>
            <Sombra expr={enc > 0.15 ? "susto" : "ri"} fase={a * 3} olho={enc > 0.15 ? [10, -4] : [-14, 8]}
              maoE={enc > 0.15 ? [-90, -230] : [-150, -120 + Math.sin(a * 3) * 10]} maoD={enc > 0.15 ? [90, -230] : [120, -80]} />
          </Em>
        </g>
        <Em x={1170} y={960} s={1.5}>
          <OvelhaAmiga expr={coch > 0.2 ? (a > M.alguem + 0.4 ? "doce" : "surpresa") : "doce"} olho={[-16, 0]} piscar={Math.floor(a * 30) % 97 < 4}
            maoE={[-80, -80]} maoD={coch > 0.5 ? [-10, -100] : [80, -80]} balanco={Math.sin(a * 2) * 4} />
        </Em>
        <Ov a={a} x={ox} y={960} s={1.55} rot={rot} ss={[1, 1 + treme * 0.003]} expr={conta > 0.5 ? "fala" : k > 0.3 ? "sem-graca" : "nervosa"}
          boca={conta > 0.5 ? 0.15 + 0.2 * Math.abs(Math.sin(a * 13)) : undefined} olho={conta > 0.5 ? [16, 2] : [10, 8]} suor={k > 0.4} maoE={maoE} maoD={maoD} />
        {/* bochechas coradas (por cima) */}
        <Em x={ox} y={960} s={1.55} rot={rot}>
          <g opacity={0.8 * corado}>
            <ellipse cx={-42} cy={-174} rx={17} ry={9} fill="#e0645a" />
            <ellipse cx={42} cy={-174} rx={17} ry={9} fill="#e0645a" />
            <path d="M-52 -170 l6 -6 M-44 -168 l6 -6 M36 -170 l6 -6 M44 -168 l6 -6" stroke={COR.tinta} strokeWidth={2} />
          </g>
          {/* mãos tapando o rosto (por cima da cabeça) */}
          {k > 0.25 && ([[-50, -126, maoE], [50, -126, maoD]] as [number, number, Pt][]).map(([ox_, oy_, m], i) => {
            const d = `M${ox_} ${oy_} Q${ox_ * 1.5} ${(oy_ + m[1]) / 2} ${m[0]} ${m[1]}`;
            return <g key={i} opacity={Math.min(1, (k - 0.25) * 4)} fill="none" strokeLinecap="round">
              <path d={d} stroke={COR.tinta} strokeWidth={30} /><path d={d} stroke={COR.la} strokeWidth={21} />
              <circle cx={m[0]} cy={m[1]} r={15} fill={COR.casco} stroke={COR.tinta} strokeWidth={4} />
            </g>;
          })}
        </Em>
        <Em x={1010} y={420}><BalaoCochicho texto="psiu… posso te contar?" w={420} k={coch} cauda={[-150, 160]} tam={42} /></Em>
        <CarimboGrande texto="CONTA" a={a} de={M.conta} x={1380} y={235} s={0.72} />
      </S_>
    </>
  );
};

// ------------------------------------------------------------------ I4c: quarto escuro trancado (segredo) → a janela abre e a sombra perde metade
const Quarto: React.FC<{ a: number }> = ({ a }) => {
  const abre = Math.max(0, Math.min(1, acao(a, M.contaC + 0.02, 0, 1, { prep: 0.1, dur: 0.25, recuo: 0.08, sobra: 0.06, assenta: 0.3 })));
  const luz = k01(a, M.contaC, M.contaC + 0.5);
  const cresce = mola(a, M.segredo, { damping: 9, stiffness: 160 });
  const enc = mola(a, M.contaC + 0.12, { damping: 9, stiffness: 140 });
  const sS = (2.35 + 0.18 * cresce) * (1 - 0.5 * enc);
  const forca = a < M.metade ? 1 : 1 - 0.5 * ir(a, M.metade, M.metade + 0.5, 0, 1, ease);
  const [cx, cy] = arco(a, M.contaC + 0.05, M.contaC + 0.55, [1340, 420], [1250, 900], -60, Easing.in(Easing.quad));
  const fala = a > M.contaC - 0.2;
  return (
    <>
      <F n="ep6/quarto" style={{ filter: `brightness(${0.42 + 0.55 * luz}) saturate(${0.6 + 0.4 * luz})` }} />
      <S_>
        <Veu cor="#1c2236" op={0.38 * (1 - luz)} />
        <Feixe4 de={[1340, 520]} ate={[760, 960]} l0={300} l1={900} k={luz} />
        {/* janela fechada com venezianas e o cadeado */}
        <Em x={1340} y={520}><Venezianas w={330} h={490} abre={abre} /></Em>
        {a < M.contaC + 0.55 && <Em x={cx} y={cy} rot={a > M.contaC ? (a - M.contaC) * 200 : Math.sin(a * 9) * 3 * cresce} s={1.05}><Cadeado texto="SEGREDO" aberto={abre} /></Em>}
        {/* a sombra */}
        <Em x={985 + 160 * enc} y={905} s={sS}>
          <Sombra expr={enc > 0.1 ? "medo" : "ri"} fase={a * 3} olho={enc > 0.1 ? [16, -6] : [-16, 10]} suor={enc > 0.3}
            maoE={enc > 0.1 ? [-110, -230] : [-170, -100 + Math.sin(a * 2.4) * 12]} maoD={enc > 0.1 ? [80, -250] : [140, -60]} />
        </Em>
        {/* a amiga (entra quando ela conta) e a ovelha */}
        {fala && <Em x={lerp(-160, 330, k01(a, M.quando - 0.1, M.contaC + 0.1))} y={965} s={1.2}>
          <OvelhaAmiga expr={a > M.perde ? "doce" : "surpresa"} olho={[16, 0]} maoE={[-80, -80]} maoD={[90, -110]} balanco={Math.sin(a * 3) * 5} />
        </Em>}
        <Ov a={a} x={620} y={965} s={1.2} expr={fala ? "fala" : "triste"} boca={fala ? 0.15 + 0.25 * Math.abs(Math.sin(a * 12)) : undefined}
          olho={fala ? [-18, 0] : [0, 10]} lagrima={fala ? 0 : 0.8} maoE={fala ? [-74, -176] : [-30, -100]} maoD={fala ? [70, -90] : [30, -104]} />
        <Em x={1470} y={860}><BarraForca k={forca} rotulo="FORÇA DA TENTAÇÃO" w={520} a={a} cor="#5a4a66" /></Em>
        <Impacto a={a} de={M.metade + 0.5} x={1470} y={860} r={80} />
        <Brilhos a={a} pts={luz > 0.5 ? [[1240, 330, 20], [1450, 300, 24], [1500, 650, 16]] : []} />
      </S_>
    </>
  );
};

// ------------------------------------------------------------------ Caim e a porta (Gênesis, entardecer)
const PX = 1300, PY = 1000, PS = 0.9;
const Genesis: React.FC<{ a: number; children?: React.ReactNode; fresta?: number; brilho?: number }> = ({ a, children, fresta = 0, brilho = 0 }) => (
  <>
    <F n="ep14/ceuTarde" style={{ filter: `brightness(${1 + 0.1 * brilho})` }} />
    <S_>
      <path d="M-40 955 C400 925 1500 922 1960 948 L1960 1120 L-40 1120 Z" fill="#8f9a6c" stroke={COR.tinta} strokeWidth={5} />
      <path d="M200 1010 l20 -14 M560 990 l14 -12 M1580 1000 l18 -16 M1760 1030 l14 -14 M900 1040 l16 -12" stroke={COR.tinta} strokeWidth={3} opacity={0.6} />
      <Em x={PX} y={PY} s={PS}>
        <CasaPedra wl={330} wr={720} alto={720} vao={300} />
        <PortaGrande fresta={fresta} />
      </Em>
      {children}
    </S_>
  </>
);
const CaimCriatura: React.FC<{ a: number; criatura: number; bote: number; olhos?: number; caim: React.ReactNode }> = ({ a, criatura, bote, olhos = 1, caim }) => (
  <>
    {criatura > 0.01 && (
      <g opacity={criatura}>
        <Em x={1620} y={1004} s={0.95} espelho><CriaturaPorta fase={a} olhos={olhos * criatura} bote={bote} brilho={0.9} /></Em>
      </g>
    )}
    {caim}
  </>
);

// ------------------------------------------------------------------ dentro de casa, à noite, com a porta (PortaGrande à direita, PortaSaida à esquerda)
const DX = 1330, DY = 975, DS = 1.1;
const Casa: React.FC<{ a: number; luz?: number; children?: React.ReactNode }> = ({ luz = 0, children }) => (
  <>
    <F n="ep8/lar" style={{ filter: `brightness(${0.55 + 0.45 * luz}) saturate(${0.7 + 0.3 * luz})` }} />
    <S_>
      <Veu cor={NOITE} op={0.32 * (1 - luz)} />
      {children}
    </S_>
  </>
);

// ------------------------------------------------------------------ a tese: ELA ESPERA VOCÊ ABRIR
const Tese: React.FC<{ a: number }> = ({ a }) => {
  const k = mola(a, M.ela - 0.06, { damping: 12, stiffness: 220 });
  if (a < M.ela - 0.06) return null;
  return (
    <g filter="url(#tinta)" transform={`translate(960 250) rotate(-1.5) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 2)}>
      <path d="M-640 -160 L620 -172 L652 150 L-628 166 Z" transform="translate(14 16)" fill={COR.tinta} opacity={0.3} />
      <path d="M-640 -160 L620 -172 L652 150 L-628 166 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={9} strokeLinejoin="round" />
      <Linhas a={a} x={0} y={-24} fs={128} dy={140} contorno={COR.papelClaro} linhas={[
        [["ELA", M.ela], ["ESPERA", M.espera, true]],
        [["VOCÊ", M.voceF], ["ABRIR.", M.abrir, true]],
      ]} />
      {a > M.abrir + 0.3 && <path d={`M60 136 Q250 150 ${60 + 520 * ir(a, M.abrir + 0.3, M.abrir + 0.6, 0, 1)} 128`} stroke={COR.verm} strokeWidth={11} fill="none" strokeLinecap="round" />}
    </g>
  );
};

export const PLANOS4: Plano[] = [
  // ================================================================ ITEM 4 — CONTA PRA ALGUÉM
  // 1 · "E a quarta. A que dá mais vergonha:" — a ovelha corada esconde o rosto; a sombra enorme na parede
  {
    de: T.I4a - 0.12, virada: true,
    cam: (a) => camEntre(a, T.I4a, M.vergonha + 0.4, [1.02, 960, 560], [1.16, 840, 610], ease),
    cena: (a) => <Vergonha a={a} />,
  },
  // 2 · "conta pra alguém." — carimbo CONTA; ela cochicha pra amiga; a sombra encolhe
  {
    de: M.conta - 0.1, cam: push(1.06, 1.0, 1010, 560),
    cena: (a) => <Vergonha a={a} />,
    tremor: (a) => tremor(a, [M.conta], 10, 0.3),
  },
  // 3 · "Tiago escreveu: confessem os pecados" — Tiago no pupitre; o rolo CONFESSEM se abre
  {
    de: T.I4b - 0.12, cam: (a) => camEntre(a, T.I4b, M.pecados + 0.3, [1.1, 820, 600], [1.0, 960, 540], ease),
    cena: (a) => {
      const abre = ir(a, M.confessem - 0.15, M.confessem + 0.35, 0, 1, ease);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Brilho cx={760} cy={520} rx={560} ry={460} cor="#ffd88a" op={0.45} />
            <Em x={540} y={1010} s={1.55}><PauloEscreve id="tg3" a={a} {...TIAGO} expr="calmo" olho={[14, 8]} escreve={ir(a, M.escreveu, M.confessem + 0.4, 0.1, 1)} /></Em>
            {abre > 0 && <Em x={1390} y={560} rot={-2}><RoloEscrito abre={abre} brilho={k01(a, M.pecados - 0.1, M.pecados + 0.4)} texto="CONFESSEM" ref_="TIAGO 5:16" w={640} /></Em>}
            <Brilhos a={a} pts={a > M.pecados ? [[1120, 420, 20], [1660, 450, 22], [1400, 700, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TIAGO", T.I4b + 0.05, 560, 360, 72, -3)}<Carimbo texto="TG 5:16" de={q(M.escreveu)} /></H>,
  },
  // 4 · "uns aos outros" — uma conta, a outra conta de volta; a mão no ombro
  {
    de: M.uns - 0.12, cam: push(1.12, 1.18, 960, 600),
    cena: (a) => {
      const volta = k01(a, M.outros - 0.1, M.outros + 0.2);
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Brilho cx={960} cy={560} rx={700} ry={460} cor="#ffd88a" op={0.5} />
            <Ov a={a} x={760} y={970} s={1.5} rot={4 * (1 - volta)} expr={volta > 0.5 ? "doce" : "fala"} boca={volta > 0.5 ? undefined : 0.2 + 0.2 * Math.abs(Math.sin(a * 13))}
              olho={[16, 2]} maoE={[-70, -96]} maoD={volta > 0.5 ? [84, -100] : [62, -176]} />
            <Em x={1170} y={970} s={1.5} rot={-4 * volta}>
              <OvelhaAmiga expr={volta > 0.5 ? "fala" : "doce"} boca={volta > 0.5 ? 0.2 + 0.2 * Math.abs(Math.sin(a * 12)) : undefined} olho={[-16, 2]}
                maoE={volta > 0.3 ? [-150, -150] : [-80, -86]} maoD={[80, -86]} balanco={Math.sin(a * 3) * 4} />
            </Em>
            <Em x={860} y={420}><BalaoCochicho texto="eu caí de novo…" w={360} k={k01(a, M.uns - 0.05, M.uns + 0.2) * (1 - volta)} cauda={[-60, 150]} tam={42} /></Em>
            <Em x={1100} y={420}><BalaoCochicho texto="eu também…" w={320} k={volta} cauda={[60, 150]} tam={42} /></Em>
          </S_>
        </>
      );
    },
  },
  // 5 · "e orem uns pelos outros, pra serem curados." — a roda de mãos dadas orando; o coração remendado sara
  {
    de: M.orem - 0.12, cam: (a) => camEntre(a, M.orem, M.curados + 0.5, [1.0, 960, 580], [1.08, 960, 560], ease),
    cena: (a) => {
      const sway = Math.sin(a * 2.2) * 2.5;
      const cura = ir(a, M.curados, M.curados + 0.45, 0, 1, ease);
      const luz = k01(a, M.orem, M.curados + 0.6);
      const xs = [470, 800, 1120, 1450];
      return (
        <>
          <F n="ep7/casa" style={{ filter: `brightness(${0.85 + 0.15 * luz})` }} />
          <S_>
            <Brilho cx={960} cy={600} rx={800 + 200 * luz} ry={520} cor="#ffd88a" op={0.4 + 0.35 * luz} />
            <g transform={`rotate(${a * 5} 960 330)`}><Raios cx={960} cy={330} de={0} ate={359} n={40} r0={170} r1={520 + 200 * cura} op={0.15 + 0.3 * cura} achata={1} cor={COR.ouro} /></g>
            {xs.map((x, i) => {
              const ponta = i === 0 || i === 3;
              const mE: Pt = i === 0 ? [-80, -80] : [-128, -104];
              const mD: Pt = i === 3 ? [80, -80] : [128, -104];
              const p = { a, k: i, x, y: 900 + (ponta ? -10 : 0), s: 1.3, rot: sway * (i % 2 ? 1 : -1), expr: (cura > 0.4 ? "feliz" : "doce") as "feliz" | "doce", piscar: true, maoE: mE, maoD: mD };
              if (i === 2) return <Em key={i} x={x} y={900} s={1.3} rot={p.rot}><OvelhaAmiga expr={p.expr} piscar maoE={mE} maoD={mD} balanco={sway} /></Em>;
              return <Ov key={i} {...p} velha={i === 0} roupa={i === 3 ? "tunica" : "pastor"} />;
            })}
            {a > M.orem && <Em x={960} y={330 - 10 * Math.sin(a * 3)} s={0.95 * pk(a, M.orem, 0.4) * (1 + 0.12 * Math.max(0, Math.sin((a - M.curados) * 9)) * (1 - cura))}>
              <CoracaoRemendado brilho={0.3 + 0.7 * cura} cura={cura} />
            </Em>}
            <Impacto a={a} de={M.curados + 0.2} x={960} y={330} r={150} />
            <Brilhos a={a} pts={cura > 0.3 ? [[780, 240, 24], [1150, 250, 26], [1090, 450, 18], [820, 430, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 6 · "Tentação vive de segredo." — quarto escuro, janela trancada (cadeado SEGREDO), a sombra enorme; força 100%
  {
    de: T.I4c - 0.12, cam: (a) => camEntre(a, T.I4c, M.segredo + 0.6, [1.0, 960, 540], [1.1, 960, 520], ease),
    cena: (a) => <Quarto a={a} />,
    tremor: (a) => tremor(a, [M.segredo + 0.05], 6, 0.25),
  },
  // 7 · "Quando você conta, ela perde metade da força." — a janela abre, a luz entra, a sombra encolhe; 100% → 50%
  {
    de: M.quando - 0.12, cam: (a) => camEntre(a, M.quando, M.metade + 0.6, [1.1, 880, 560], [1.0, 960, 540], ease),
    cena: (a) => <Quarto a={a} />,
    tremor: (a) => tremor(a, [M.contaC + 0.1, M.metade + 0.5], 8, 0.3),
    hud: () => <H>{ET("−50%", M.metade + 0.5, 1730, 640, 70, 4, COR.verm)}</H>,
  },
  // 8 · "Sansão guardou tudo sozinho." — abraçado no baú SEGREDO, desconfiado, sozinho na tenda
  {
    de: T.I4d - 0.12, cam: (a) => camEntre(a, T.I4d, M.sozinho + 0.3, [1.28, 700, 640], [1.0, 900, 540], ease),
    cena: (a) => {
      const olhaD = Math.sin((a - M.guardou) * 5) > 0;
      const bal = balanco(a, [T.I4d, M.guardou, M.sozinho], 6, 2.2, 2.5);
      return (
        <>
          <F n="ep8/tendaDentro" style={{ filter: "brightness(0.7)" }} />
          <S_>
            <Veu cor={NOITE} op={0.3} />
            <Brilho cx={960} cy={320} rx={300} ry={260} cor="#ffd88a" op={0.5} />
            <Em x={640} y={1000} s={1.5}>
              <Sansao id="ss8" a={a} pose="pe" balanco={bal} expr="calmo" bravo={0.4} olho={olhaD ? [16, 2] : [-16, 2]} cab={olhaD ? 4 : -4}
                bracos={[[[-66, -228], [-122, -160], [-92, -100]], [[66, -228], [122, -160], [92, -100]]]}
                frente={<g>
                  <g transform="translate(0 -8) scale(0.85)"><Bau texto="SEGREDO" w={200} /></g>
                  <circle cx={-92} cy={-100} r={16} fill="#cf9468" stroke={COR.tinta} strokeWidth={4} />
                  <circle cx={92} cy={-100} r={16} fill="#cf9468" stroke={COR.tinta} strokeWidth={4} />
                </g>} />
            </Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SOZINHO", M.sozinho, 1300, 420, 78, 3, COR.verm)}</H>,
  },
  // 9 · "Até o dia…" — a tesoura corta as tranças (silhueta, sem violência)
  {
    de: M.ate - 0.1, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const abre = a < M.dia ? 0.9 : ir(a, M.dia, M.dia + 0.08, 0.9, 0.05);
      const cai = ir(a, M.dia + 0.05, M.dia + 0.75, 0, 1, Easing.in(Easing.quad));
      const SIL = "#241c28";
      return (
        <>
          <F n="ep9/breu" />
          <S_>
            <Brilho cx={1100} cy={420} rx={700} ry={480} cor="#7f9ab0" op={0.35} />
            {/* cabeça dormindo de perfil, em silhueta, com as tranças */}
            <ellipse cx={760} cy={600} rx={170} ry={150} fill={SIL} stroke={COR.tinta} strokeWidth={6} />
            {[[0, 0], [20, 30], [40, 60], [-10, 70]].map(([dx, dy], i) => <Tranca key={i} de={[860 + dx, 560 + dy]} c={[960 + dx, 620 + dy]} ate={[1040 + dx, 640 + dy]} cor={SIL} larg={12} />)}
            <path d="M600 760 C700 720 900 730 1000 780 L1100 1100 L500 1100 Z" fill={SIL} stroke={COR.tinta} strokeWidth={6} />
            <text x={700} y={420} fontFamily={FONTE.mao} fontSize={70} fill="#8fa0bc" opacity={0.8}>z z z</text>
            <Em x={1060} y={600} s={2.3} rot={8}><TesouraMechas abre={abre} cai={cai} n={7} queda={210} /></Em>
            {a > M.dia && a < M.dia + 0.35 && <text x={1260} y={430} fontFamily={FONTE.titulo} fontSize={90} fill={COR.papelClaro} transform="rotate(-8 1260 430)">TEC!</text>}
            <QuadroImpacto a={a} t={M.dia + 0.05} x={1060} y={600} r={220} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.dia + 0.05], 10, 0.3),
  },
  // 10 · "…em que acordou sem força nenhuma." — Sansão acorda tonto, raspado; tenta o bíceps e… pfff
  {
    de: M.acordou - 0.12, cam: (a) => camEntre(a, M.acordou, M.nenhuma + 0.6, [1.0, 900, 540], [1.12, 820, 560], ease),
    cena: (a) => {
      const flex = Math.max(0, Math.min(1, acao(a, M.sem, 0, 1, { prep: 0.1, dur: 0.18, recuo: 0.06, sobra: 0.04, assenta: 0.2 })));
      const murcha = ir(a, M.nenhuma, M.nenhuma + 0.5, 0, 1, Easing.in(Easing.quad));
      const kk = Math.max(0, flex * (1 - murcha) * (0.9 + 0.1 * Math.sin(a * 40)));
      const tont = a < M.sem - 0.08;
      const O = (l: number): Pt => [l * 66, -228];
      const br = (l: number): [Pt, Pt, Pt] => [O(l), lerpPt([l * 82, -160], [l * 138, -250], kk), lerpPt([l * 66, -96 + 10 * murcha], [l * 118, -334], kk)];
      const [sx, sy] = amassa(a, [M.nenhuma + 0.45], 0.1);
      return (
        <>
          <F n="ep8/tendaDentro" style={{ filter: "brightness(1.05)" }} />
          <S_>
            <Brilho cx={1640} cy={540} rx={420} ry={460} cor="#fff1c4" op={0.5} />
            <Em x={1150} y={1000} s={1.3}><TesouraMechas mostraTesoura={false} cai={1} n={7} queda={6} /></Em>
            <Em x={760} y={1000} s={1.55}>
              {tont
                ? <Sansao id="ss10" a={a} pose="atordoado" />
                : <Sansao id="ss10b" a={a} pose="fraco" bracos={[br(-1), br(1)]} ss={[sx, sy * (0.96 + 0.04 * kk)]} expr={murcha > 0.3 ? "triste" : "espanto"} boca={murcha > 0.3 ? undefined : 0.3}
                    olho={murcha > 0.3 ? [0, 8] : [18, -10]} cab={murcha > 0.3 ? 10 : -4} lagrima={murcha * 0.8} />}
            </Em>
            {a > M.nenhuma + 0.15 && <text x={1060} y={500} fontFamily={FONTE.mao} fontSize={84} fill={COR.tinta} opacity={1 - k01(a, M.nenhuma + 1.0, M.nenhuma + 1.3)} transform="rotate(-6 1060 500)">pfff…</text>}
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="JZ 16:20" de={q(M.acordou)} y={770} /></H>,
  },
  // ================================================================ FINAL — o pecado à porta (Gn 4:7)
  // 11 · "Lá no começo da Bíblia, Deus avisou Caim:" — virada para Gênesis, entardecer; Caim chega diante da porta
  {
    de: T.F1 - 0.12, virada: true,
    cam: (a) => camEntre(a, T.F1 + 0.3, M.caim + 0.3, [1.0, 960, 540], [1.1, 1000, 590], ease),
    cena: (a) => {
      const anda = ir(a, T.F1, M.avisou, 0, 1, Easing.out(Easing.quad));
      const parado = anda >= 1;
      return (
        <Genesis a={a} fresta={k01(a, M.avisou, M.caim)}>
          <Em x={lerp(330, 690, anda)} y={1010} s={1.35}>
            {parado ? <Caim id="cm11" a={a} pose="olhaPorta" /> : <Caim id="cm11w" a={a} pose="pe" corrida={(a * 1.5) % 1} amp={18} olho={[12, 0]} />}
          </Em>
        </Genesis>
      );
    },
    hud: () => <H>{ET("GÊNESIS 4", T.F1 + 0.25, 420, 170, 76, -3)}</H>,
  },
  // 12 · voz de Deus: "O pecado está à porta, querendo te dominar." — luz do alto (sem rosto); a criatura agachada respira ao lado da porta
  {
    de: T.D1 - 0.12, cam: (a) => camEntre(a, T.D1, M.dominar + 0.4, [1.0, 960, 540], [1.06, 1000, 560], ease),
    cena: (a) => {
      const surge = k01(a, M.pecado - 0.1, M.porta + 0.1);
      const bote = 0.15 + 0.6 * mola(a, M.dominar, { damping: 9, stiffness: 160 });
      const pulso = Math.max(0, 1 - Math.abs(a - M.porta) * 3);
      return (
        <Genesis a={a} brilho={0.6}>
          <Gloria a={a} x={260} y={120} r={150} pulso={pulso} />
          <OndaVoz a={a} x={260} y={120} ts={[T.D1, M.pecado, M.porta, M.querendo, M.dominar]} r={200} />
          <Feixe4 de={[300, 120]} ate={[700, 1000]} l0={120} l1={420} k={0.8} />
          <CaimCriatura a={a} criatura={surge} bote={bote} caim={
            <Em x={690} y={1010} s={1.35}><Caim id="cm12" a={a} pose={a > M.porta ? "medo" : "pe"} expr={a > M.porta ? "medo" : "surpresa"} olho={a > M.porta ? [16, 0] : [-12, -14]} cab={a > M.porta ? 4 : -8} /></Em>
          } />
          <Impacto a={a} de={M.porta + 0.1} x={1600} y={880} r={90} />
        </Genesis>
      );
    },
    hud: (a) => <H>
      <Linhas a={a} x={1180} y={150} fs={84} dy={100} linhas={[
        [["“O", T.D1], ["PECADO", M.pecado], ["ESTÁ", M.esta], ["À", M.porta - 0.1], ["PORTA,", M.porta, true]],
        [["QUERENDO", M.querendo], ["TE", M.querendo + 0.35], ["DOMINAR.”", M.dominar, true]],
      ]} />
      <Carimbo texto="GN 4:7" de={q(T.D1 + 0.3)} />
    </H>,
  },
  // 13 · "Mas você deve dominá-lo." — perto: Caim × a criatura; a luz pulsa
  {
    de: M.mas - 0.12, cam: push(1.18, 1.24, 1000, 660),
    cena: (a) => {
      const pulso = Math.max(0, 1 - Math.abs(a - M.domina - 0.2) * 2.5);
      const bote = 0.75 - 0.45 * k01(a, M.domina, M.domina + 0.5);
      return (
        <Genesis a={a} brilho={0.6 + 0.4 * pulso}>
          <Feixe4 de={[300, 120]} ate={[700, 1000]} l0={120} l1={460} k={0.8 + 0.2 * pulso} />
          <Gloria a={a} x={300} y={150} r={150} pulso={pulso} />
          <OndaVoz a={a} x={300} y={150} ts={[M.mas, M.voce, M.deve, M.domina]} r={220} />
          <CaimCriatura a={a} criatura={1} bote={bote} olhos={1 - 0.5 * k01(a, M.domina, M.domina + 0.4)} caim={
            <Em x={690} y={1010} s={1.35}><Caim id="cm13" a={a} pose="pe" expr="calmo" bravo={0.6 * k01(a, M.deve, M.domina)} olho={[16, 2]} maoE={[-96, -120]} maoD={[96, -120]} /></Em>
          } />
        </Genesis>
      );
    },
    hud: (a) => <H>
      <Linhas a={a} x={960} y={190} fs={96} dy={112} linhas={[
        [["“MAS", M.mas], ["VOCÊ", M.voce], ["DEVE", M.deve]],
        [["DOMINÁ-LO.”", M.domina, true]],
      ]} />
    </H>,
  },
  // 14 · "A tentação não arromba a porta." — dentro de casa: batidas na porta trancada; ela não cede
  {
    de: T.F2 - 0.12, cam: push(1.0, 1.06, 1060, 560),
    cena: (a) => {
      const batidas = [M.tentacao + 0.05, M.tentacao + 0.3, M.arromba, M.arromba + 0.25];
      const treme = Math.max(0, ...batidas.map((t) => (a >= t && a < t + 0.22 ? 1 - (a - t) / 0.22 : 0)));
      return (
        <Casa a={a}>
          <Em x={DX} y={DY} s={DS}><PortaGrande tranca={1} treme={treme} a={a} fresta={1} /></Em>
          <Brilho cx={DX} cy={DY - 6} rx={200} ry={30} cor="#f3df72" op={0.35} />
          <Em x={DX + 290} y={410}><TocToc k={ir(a, batidas[0], batidas[1] + 0.35, 0, 1)} /></Em>
          <Em x={DX + 290} y={520}><TocToc k={ir(a, batidas[2], batidas[3] + 0.35, 0, 1)} rot={6} /></Em>
          <Ov a={a} x={640} y={980} s={1.5} expr="nervosa" olho={[18, 0]} suor maoE={[-60, -110]} maoD={[60, -110]} ss={[1, 1 + treme * 0.02]} />
        </Casa>
      );
    },
    tremor: (a) => tremor(a, [M.tentacao + 0.05, M.arromba], 5, 0.2),
    hud: () => <H>{ET("NÃO ARROMBA", M.nao, 1330, 190, 80, -3, COR.verm)}</H>,
  },
  // 15 · "Ela espera…" — lá fora: a criatura sentada diante da porta, só esperando (respira, rabo mexe)
  {
    de: M.portaF - 0.05, cam: push(1.1, 1.04, 1060, 680),
    cena: (a) => (
      <Genesis a={a}>
        <Em x={860} y={1004} s={1.05}><CriaturaPorta fase={a} olhos={1} bote={0.05} brilho={0.8} /></Em>
        <Em x={880} y={700}><BalaoEspera a={a} k={k01(a, M.portaF + 0.15, M.portaF + 0.45)} /></Em>
      </Genesis>
    ),
    hud: (a) => <H><Tese a={a} /></H>,
  },
  // 16 · "…você abrir." — close na argola do lado de DENTRO: o casco chega, hesita… e solta
  {
    de: M.voceF - 0.12, cam: (a) => camEntre(a, M.voceF, M.abrir + 0.5, [1.0, 960, 540], [1.06, 1000, 560], ease),
    cena: (a) => {
      const vem = ir(a, M.voceF - 0.1, M.voceF + 0.25, 0, 1, ease);
      const volta = ir(a, M.abrir + 0.15, M.abrir + 0.6, 0, 1, Easing.inOut(Easing.cubic));
      const hes = vem >= 1 && volta <= 0 ? Math.sin(a * 34) * 5 : 0;
      const mao = lerpPt(lerpPt([1020, 980], [1085, 565], vem), [1000, 1060], volta);
      const ombro: Pt = [930, 1260];
      return (
        <>
          <F n="ep8/lar" style={{ filter: "brightness(0.5) blur(3px)" }} />
          <S_>
            <Veu cor={NOITE} op={0.3} />
            <Em x={926} y={1070} s={2.2}><PortaGrande fresta={1} a={a} /></Em>
            <Brilho cx={910} cy={1070} rx={300} ry={40} cor="#f3df72" op={0.5} />
            <Ov a={a} x={410} y={1210} s={2.1} expr={volta > 0.5 ? "sem-graca" : "nervosa"} olho={volta > 0.5 ? [-10, 6] : [18, -4]} suor={volta < 0.5} maoE={[-70, -100]} maoD={[70, -100]} />
            <BracoOvelha de={ombro} ate={[mao[0] + hes, mao[1]]} larg={64} />
          </S_>
        </>
      );
    },
    hud: (a) => <H><Tese a={a} /></H>,
  },
  // 17 · "E se você já abriu…" — a porta aberta; a criatura já dentro; a ovelha triste no chão
  {
    de: M.abriu - 0.12, cam: push(1.08, 1.0, 960, 560),
    cena: (a) => {
      const ab = 0.55 + 0.45 * ir(a, M.abriu - 0.1, M.abriu + 0.3, 0, 1, ease);
      return (
        <Casa a={a}>
          <Em x={DX} y={DY} s={DS}><PortaGrande aberta={ab} tranca={0.4} /></Em>
          <Em x={1000} y={985} s={1.0} espelho><CriaturaPorta fase={a} olhos={1} bote={0.3} brilho={0.9} /></Em>
          <Ov a={a} x={520} y={990} s={1.4} ss={[1.04, 0.94]} expr="triste" olho={[14, 8]} lagrima={ir(a, M.abriu, M.abriu + 1.2, 0.2, 1)} maoE={[-40, -90]} maoD={[40, -90]} />
        </Casa>
      );
    },
  },
  // 18 · "Primeira Coríntios dez, treze: Deus é fiel." — o rolo se abre; DEUS É FIEL brilha
  {
    de: M.primeira - 0.12, cam: (a) => camEntre(a, M.primeira, M.fiel + 0.4, [1.0, 960, 540], [1.1, 960, 520], ease),
    cena: (a) => {
      const brilho = k01(a, M.deus3 - 0.05, M.fiel + 0.3);
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Brilho cx={960} cy={520} rx={760} ry={480} cor="#fff1c4" op={0.3 + 0.35 * brilho} />
            {brilho > 0 && <g transform={`rotate(${a * 4} 900 610)`}><Raios cx={900} cy={610} de={0} ate={359} n={56} r0={330} r1={700} op={0.5 * brilho} achata={0.6} cor={COR.ouro} /></g>}
            <Brilho cx={900} cy={610} rx={700} ry={380} cor="#fff1c4" op={0.6 * brilho} />
            <Em x={900} y={610} rot={-1.5}><RoloEscrito abre={ir(a, M.primeira, M.treze, 0, 1, ease)} brilho={brilho} halo={false} texto="DEUS É FIEL" ref_="1 CORÍNTIOS 10:13" w={1000} /></Em>
            <Ov a={a} x={1330} y={1000} s={1.0} expr={brilho > 0.4 ? "doce" : "surpresa"} olho={[-14, -16]} maoE={[-80, -90]} maoD={[80, -90]} />
            <Brilhos a={a} pts={brilho > 0.4 ? [[560, 320, 24], [1380, 300, 26], [1420, 700, 18], [520, 690, 18]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="1 CO 10:13" de={q(M.dez)} /></H>,
  },
  // 19 · "Com a tentação, ele sempre abre uma saída." — na parede oposta abre-se uma PORTA DE LUZ (SAÍDA)
  {
    de: M.com - 0.12, cam: (a) => camEntre(a, M.com, M.saida + 0.6, [1.0, 1000, 540], [1.04, 900, 540], ease),
    cena: (a) => {
      const abre = Math.max(0, Math.min(1, acao(a, M.abre, 0, 1, { prep: 0.12, dur: 0.3, recuo: 0.06, sobra: 0.05, assenta: 0.4 })));
      const luz = k01(a, M.abre, M.saida + 0.3);
      return (
        <Casa a={a} luz={0.45 * luz}>
          <Em x={DX} y={DY} s={DS}><PortaGrande aberta={1} tranca={0.4} /></Em>
          <Em x={700} y={975}><PortaSaida a={a} abre={abre} /></Em>
          {abre > 0.05 && <PopIn a={a} t={M.abre + 0.1} x={700} y={300} rot={-3}><Placa texto="SAÍDA" tam={62} cor={COR.verm} /></PopIn>}
          <Em x={1440} y={985} s={1.0 - 0.15 * luz} espelho><CriaturaPorta fase={a} olhos={1 - 0.7 * luz} bote={0.3 * (1 - luz)} brilho={0.9 * (1 - luz)} /></Em>
          <Ov a={a} x={1000} y={990} s={1.4} ss={[1.04 - 0.04 * luz, 0.94 + 0.06 * luz]} expr={luz > 0.6 ? "feliz" : luz > 0.05 ? "surpresa" : "triste"}
            olho={luz > 0.05 ? [-18, -6] : [10, 8]} lagrima={luz > 0.05 ? 0 : 0.9} maoE={luz > 0.6 ? [-110, -190] : [-40, -90]} maoD={[40, -90]} />
          {luz > 0 && <Brilho cx={1000} cy={760} rx={260} ry={300} cor="#fff1c4" op={0.45 * luz} />}
          <Brilhos a={a} pts={luz > 0.5 ? [[560, 420, 22], [860, 380, 26], [860, 700, 18]] : []} />
        </Casa>
      );
    },
  },
  // 20 · "Força de vontade acaba." — callback do gancho: a ovelha segurando a porta, a barra esvazia e ela escorrega
  {
    de: T.F4 - 0.12, cam: (a) => camEntre(a, T.F4, M.acaba + 0.3, [1.0, 1000, 540], [1.08, 1060, 560], ease),
    cena: (a) => {
      const k = a < T.F4 ? 0.35 : ir(a, T.F4, M.acaba, 0.35, 0, Easing.in(Easing.quad));
      const cede = ir(a, M.acaba, M.acaba + 0.35, 0, 1, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [M.acaba + 0.35], 0.18);
      const treme = 0.7;
      return (
        <Casa a={a}>
          <Em x={DX} y={DY} s={DS}><PortaGrande treme={treme} a={a} fresta={1} /></Em>
          <Ov a={a} x={1060 - 30 * cede} y={985 + 40 * cede} s={1.5} rot={10 - 16 * cede} ss={[sx, sy]} expr={cede > 0.3 ? "chora" : "nervosa"} suor olho={[16, -2]}
            maoE={lerpPt([70, -170], [-80, -60], cede)} maoD={lerpPt([120, -140], [80, -60], cede)} lagrima={cede} />
          <Em x={960} y={200}><BarraForca k={k} a={a} pisca={k < 0.2 ? 1 : 0} w={720} /></Em>
          <Impacto a={a} de={M.acaba} x={620} y={200} r={70} />
          <Poeirinha a={a} de={M.acaba + 0.35} x={1030} y={1000} />
        </Casa>
      );
    },
    tremor: (a) => tremor(a, [M.acaba + 0.35], 8, 0.3),
  },
  // 21 · "A saída que Deus abre, não." — a porta de luz continua aberta; a ovelha atravessa
  {
    de: M.a4 - 0.12, cam: (a) => camEntre(a, M.a4, M.nao4 + 0.5, [1.0, 960, 540], [1.08, 820, 560], ease),
    cena: (a) => {
      const anda = ir(a, M.saida4, M.nao4 + 0.1, 0, 1, Easing.inOut(Easing.quad));
      const bob = anda > 0 && anda < 1 ? Math.abs(Math.sin(a * 9)) * 14 : 0;
      const entra = k01(a, M.nao4 - 0.1, M.nao4 + 0.5);
      return (
        <Casa a={a} luz={0.5}>
          <Em x={DX} y={DY} s={DS}><PortaGrande fresta={1} /></Em>
          <Em x={700} y={975}><PortaSaida a={a} abre={1} /></Em>
          <Em x={700} y={300} rot={-3}><Placa texto="SAÍDA" tam={62} cor={COR.verm} /></Em>
          <Brilho cx={700} cy={700} rx={420} ry={460} cor="#fff1c4" op={0.5 + 0.2 * Math.sin(a * 3)} />
          <Ov a={a} x={lerp(1220, 720, anda)} y={985 - bob} s={1.4 - 0.25 * entra} expr={anda > 0.6 ? "feliz" : "doce"} olho={[-18, -4]} maoE={[-96, -140]} maoD={[90, -90]} />
          <Brilhos a={a} pts={[[560, 420, 22], [860, 380, 26], [600, 760, 18], [850, 640, 16]]} />
          <g opacity={0.8}><Em x={1330} y={240} s={0.75}><BarraForca k={0} a={a} w={560} cor="#9a948a" /></Em></g>
        </Casa>
      );
    },
    hud: () => <H>{ET("ESSA NÃO FECHA", M.nao4 - 0.1, 1100, 420, 70, 4, COR.verm)}</H>,
  },
  // 22 · "Manda esse vídeo pra quem…" — a ovelha manda; o aviãozinho sai voando
  {
    de: T.F5 - 0.12, virada: true, cam: push(1.0, 1.05, 900, 540),
    cena: (a) => {
      const sai = M.video, chega = M.lutando + 0.05;
      const traj = (t: number): Pt => arco(t, sai, chega, [660, 560], [2080, 300], 260, Easing.inOut(Easing.cubic)).slice(0, 2) as Pt;
      const [px, py] = traj(a);
      const toca = a > T.F5 && a < sai + 0.15;
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Ov a={a} x={560} y={950} s={1.6} expr={a > sai ? "feliz" : "doce"} olho={[18, -8]} maoE={toca ? [30, -170] : [-84, -80]} maoD={[60, -170]}
              objD={<g><g transform="translate(4 -50) scale(0.55)"><Celular><g transform="translate(0 -6) scale(0.42)"><Aviao /></g></Celular></g></g>} />
            {a > sai && a < chega && <Rastro a={a} pos={traj} larg={26} />}
            {a > sai && a < chega && <Em x={px} y={py} rot={-12} s={0.8}><Aviao /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("MANDA PRA ELE(A)", T.F5 + 0.1, 1280, 200, 74, -3, COR.verm)}</H>,
  },
  // 23 · "…tá lutando sozinho com alguma coisa. Você sabe quem é." — a amiga sozinha no sofá à noite; a mensagem chega; ela sorri
  {
    de: M.lutando - 0.1, cam: (a) => camEntre(a, M.lutando, M.sabe + 0.5, [1.0, 960, 560], [1.14, 1060, 620], ease),
    cena: (a) => {
      const chega = M.lutando + 1.05;
      const [px, py] = arco(a, chega - 0.7, chega, [260, 380], [1100, 705], 120, Easing.inOut(Easing.quad));
      const lido = k01(a, chega, chega + 0.3);
      const sorri = a > M.sabe;
      const recua = k01(a, M.sabe, M.sabe + 0.6);
      return (
        <>
          <F n="ep4/sala" style={{ filter: "brightness(0.55)" }} />
          <S_>
            <Veu cor={NOITE} op={0.3} />
            <g opacity={0.85 - 0.6 * recua}><Em x={1350 + 200 * recua} y={760} s={1.2 - 0.4 * recua}><Sombra expr="ri" fase={a * 3} olho={[-14, 10]} maoE={[-130, -60]} maoD={[110, -80]} /></Em></g>
            <Em x={1060} y={1010} s={1.45}>
              <Sofa parte="tras" />
              <g transform="translate(0 -96)">
                <OvelhaAmiga expr={sorri ? "feliz" : lido > 0.5 ? "surpresa" : "triste"} olho={lido > 0.2 ? [6, 10] : [-10, 8]} lagrima={sorri ? 0 : 0.7} maoE={[-36, -92]} maoD={[32, -84]} />
                <g transform="translate(28 -114) rotate(-10) scale(0.42)"><CelularTela a={a} brilho={lido} /></g>
                <circle cx={32} cy={-84} r={12.5} fill={COR.casco} stroke={COR.tinta} strokeWidth={4} />
                {lido > 0 && <LuzTela de={[28, -150]} ate={[0, -196]} r={62} k={lido} id="lt23" />}
                {lido > 0 && <g transform={`translate(30 -170) scale(${0.25 * pk(a, chega, 0.3)})`}><Aviao /></g>}
              </g>
              <Sofa parte="frente" />
            </Em>
            {a > chega - 0.7 && a < chega && <Em x={px} y={py} rot={10} s={0.5}><Aviao /></Em>}
            <Impacto a={a} de={chega} x={1100} y={705} r={70} />
            {sorri && <Brilho cx={1060} cy={700} rx={260} ry={260} cor="#fff1c4" op={0.5 * recua} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("VOCÊ SABE QUEM É", M.voce5, 1300, 200, 70, 2)}</H>,
  },
  // 24 · "Comentou eu quero? Olha o seu direct." — balão EU QUERO e o direct chegando
  {
    de: T.F6 - 0.12, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const kb = mola(a, M.quero - 0.05, { damping: 10, stiffness: 240 });
      const kc = mola(a, M.olha - 0.1, { damping: 11, stiffness: 200 });
      const bx = 900 - 300 * ir(a, M.olha - 0.1, M.olha + 0.3, 0, 1, ease);
      const pulsa = 1 + 0.05 * Math.max(0, Math.sin((a - M.direct) * 10)) * (a > M.direct ? 1 : 0);
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <g transform={`rotate(${a * 3} 960 500)`}><Raios cx={960} cy={500} de={0} ate={360} n={60} r0={300} r1={1100} op={0.35} achata={1} seed={8} /></g>
            {a > M.quero - 0.05 && <Em x={bx} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.85}) rotate(-3)`}><BalaoComentario txt="EU QUERO" tam={150} /></g></Em>}
            {a > M.olha - 0.1 && <Em x={1330} y={520} rot={5} s={0.95 * kc * pulsa}><CelDirect k={k01(a, M.direct - 0.15, M.direct + 0.25)} /></Em>}
            <Ov a={a} x={1690} y={1060} s={1.3} expr="ri" olho={[-16, -10]} maoE={[-150, -230]} maoD={[80, -140]} />
            <QuadroImpacto a={a} t={M.quero} x={900} y={430} r={340} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.quero], 12, 0.3),
    hud: () => <H>{ET("OLHA O SEU DIRECT", M.direct - 0.2, 1380, 150, 60, 3)}</H>,
  },
  // 25 · "E segue o Bíblia Contada." — quadro final: o botão SEGUIR é apertado; a ovelha e Jesus acenam (fica até o fim)
  {
    de: M.segue - 0.3, cam: (a) => camEntre(a, M.segue - 0.3, M.contada + 0.4, [1.06, 960, 560], [1.0, 960, 540], ease),
    cena: (a) => {
      const press = M.segue + 0.12;
      const [dx, dy] = arco(a, M.segue - 0.3, press, [1500, 900], [1040, 600], 80, ease);
      const solta = ir(a, press + 0.2, press + 0.6, 0, 1, ease);
      const aperta = a < press ? 0 : 1 - k01(a, press + 0.1, press + 0.25);
      const seguindo = a > press + 0.12;
      const kt = mola(a, M.segue - 0.3, { damping: 12, stiffness: 200 });
      const kb = mola(a, M.segue - 0.2, { damping: 10, stiffness: 220 });
      const onda = Math.sin(a * 9) * 22;
      return (
        <>
          <F n="ep14/ceuClaro" />
          <S_>
            <Brilho cx={960} cy={420} rx={900} ry={520} cor="#fff1c4" op={0.55} />
            <g transform={`rotate(${a * 4} 960 420)`}><Raios cx={960} cy={420} de={0} ate={360} n={48} r0={260} r1={1100} op={0.22} achata={1} cor={COR.ouro} /></g>
            <g transform={`translate(960 215) scale(${0.6 + 0.4 * kt}) rotate(-2)`} opacity={Math.min(1, kt * 2)}>
              <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={150} fill={COR.tinta} stroke={COR.papelClaro} strokeWidth={22} paintOrder="stroke" letterSpacing={4}>BÍBLIA CONTADA</text>
              <text x={0} y={80} textAnchor="middle" fontFamily={FONTE.mao} fontSize={64} fill={COR.verm} stroke={COR.papelClaro} strokeWidth={12} paintOrder="stroke">de Gênesis a Apocalipse</text>
            </g>
            <Em x={960} y={580} s={(0.6 + 0.4 * kb) * (1 + 0.04 * Math.sin(a * 4))}><BotaoSeguir aperta={aperta} seguindo={seguindo} /></Em>
            <Impacto a={a} de={press} x={960} y={580} r={180} />
            <Ps id="jsf" a={a} x={1490} y={985} s={1.45} {...JESUS} expr="sorriso" olho={[-10, 0]} maoE={[-70, -110]} maoD={[120 + onda * 0.4, -290 + onda]} />
            <Ov a={a} x={470} y={980} s={1.55} pulo={seguindo ? Math.abs(Math.sin((a - press) * 5)) * 26 * (1 - k01(a, press + 1.5, press + 2.2)) : 0} expr="ri" olho={[14, -6]}
              maoE={[-80, -100]} maoD={[120 - onda * 0.4, -250 + onda]} />
            {a < press + 0.8 && <Em x={dx + 60 * solta} y={dy + 160 * solta} rot={-10}><DedoCursor s={1.1} /></Em>}
            <Brilhos a={a} pts={seguindo ? [[700, 520, 22], [1230, 500, 26], [1220, 680, 18], [690, 690, 16]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.segue + 0.12], 6, 0.25),
  },
];

/** nuvenzinhas de poeira (pouso da ovelha que escorrega) */
function Poeirinha({ a, de, x, y }: { a: number; de: number; x: number; y: number }) {
  const p = ir(a, de, de + 0.6, 0, 1);
  if (a < de || p >= 1) return null;
  return (
    <g opacity={1 - p} fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={3}>
      {[-1, 1].map((l) => [0, 1, 2].map((k) => <circle key={`${l}${k}`} cx={x + l * (50 + k * 36 + p * 90)} cy={y - 10 - k * 8 - p * 20} r={(18 - k * 4) * (1 - p * 0.4)} />))}
    </g>
  );
}

export const APOIO_4: Ap[] = [
  { t: T.I4a, txt: "4: A QUE DÁ MAIS *VERGONHA*" },
  { t: M.conta - 0.1, txt: "*CONTA* PRA ALGUÉM" },
  { t: T.I4b, txt: "*TIAGO* ESCREVEU:" },
  { t: M.confessem - 0.1, txt: "*CONFESSEM* UNS AOS OUTROS" },
  { t: M.orem - 0.1, txt: "OREM… PRA SEREM *CURADOS*" },
  { t: T.I4c, txt: "TENTAÇÃO VIVE DE *SEGREDO*" },
  { t: M.quando - 0.1, txt: "CONTOU? ELA PERDE *METADE DA FORÇA*" },
  { t: T.I4d, txt: "SANSÃO GUARDOU *SOZINHO*" },
  { t: M.acordou - 0.1, txt: "ACORDOU *SEM FORÇA*" },
  { t: T.F1, txt: "DEUS AVISOU *CAIM*" },
  { t: T.D1, txt: "O PECADO ESTÁ *À PORTA*" },
  { t: M.mas - 0.1, txt: "MAS VOCÊ DEVE *DOMINÁ-LO*" },
  { t: T.F2, txt: "A TENTAÇÃO NÃO *ARROMBA*" },
  { t: M.ela - 0.1, txt: "A MAÇANETA TÁ *DO SEU LADO*" },
  { t: T.F3, txt: "E SE VOCÊ *JÁ ABRIU*?" },
  { t: M.primeira - 0.1, txt: "*1 CORÍNTIOS 10:13*" },
  { t: M.deus3 - 0.1, txt: "*DEUS É FIEL*" },
  { t: M.com - 0.1, txt: "ELE SEMPRE ABRE *UMA SAÍDA*" },
  { t: T.F4, txt: "FORÇA DE VONTADE *ACABA*" },
  { t: M.a4 - 0.1, txt: "A SAÍDA QUE DEUS ABRE, *NÃO*" },
  { t: T.F5, txt: "*MANDA* PRA QUEM TÁ LUTANDO SOZINHO" },
  { t: M.voce5 - 0.1, txt: "VOCÊ *SABE QUEM É*" },
  { t: T.F6, txt: "COMENTOU *EU QUERO*? OLHA O *DIRECT*" },
  { t: M.segue - 0.1, txt: "*SEGUE* O BÍBLIA CONTADA", ate: DURACAO + 1 },
];

/** o item 4 acende no "conta" (carimbo CONTA) */
export const ACENDE4: number[] = [M.conta];
