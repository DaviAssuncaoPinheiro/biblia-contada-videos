// Planos do ep. 11 — item 5 "pés que correm para o mal" (Pv 6:18; Gn 39:12), item 6 "testemunha falsa" (Mt 26:59; Êx 23:1)
// e item 7 "o que semeia briga entre irmãos" (Pv 6:16,19; Pv 16:28; Pv 26:20; Mt 5:9).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, Rastro, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { DISCIPULO, JESUS, MOISES } from "../../estilo/personagens";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { MarteloJuiz, Megafone, Pedra, Pergaminho } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Lupa } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { IRMAO, JOSE, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { Raiva } from "../10-oracao-que-deus-nao-ouve/elenco";
import { ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Balde, Fogueira, FOFOQUEIRO, GrupoFamilia, Lenha, LIDER, MULHER, Pipoca, PlacaSeta, Semente } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M3_ = {
  cinco: T.I5a, pes: w("I5a", "pés"), correm: w("I5a", "correm"), mal: w("I5a", "mal."),
  naoB: T.I5b, tropecar: w("I5b", "tropeçar"), querer: w("I5b", "querer."), eB: w("I5b", "é", 2), saber: w("I5b", "saber"), erro: w("I5b", "erro"), correndo: w("I5b", "correndo"), atras: w("I5b", "atrás"),
  jose: w("I5c", "José"), contrario: w("I5c", "contrário."), mulher: w("I5c", "mulher"), patrao: w("I5c", "patrão"), agarrou: w("I5c", "agarrou"), roupa: w("I5c", "roupa."),
  ele: w("I5c", "Ele"), largou: w("I5c", "largou"), mao: w("I5c", "mão"), fugiu: w("I5c", "fugiu."),
  seis: T.I6a, testemunha: w("I6a", "testemunha"), falsa: w("I6a", "falsa"), espalha: w("I6a", "espalha"), mentira: w("I6a", "mentira."),
  foi: T.I6b, condenaram: w("I6b", "condenaram"), jesus: w("I6b", "Jesus."), lideres: w("I6b", "líderes"), procuravam: w("I6b", "procuravam"), testemunhas: w("I6b", "testemunhas"), falsas: w("I6b", "falsas"), contra: w("I6b", "contra"),
  lei: w("I6c", "lei"), mandava: w("I6c", "mandava:"), naoC: w("I6c", "não"), espalhe: w("I6c", "espalhe"), noticia: w("I6c", "notícia"), falsaC: w("I6c", "falsa."), exodo: w("I6c", "Êxodo"),
  repassar: T.I6d, voceD: w("I6d", "você"), confirmou: w("I6d", "confirmou"), tambem: w("I6d", "também"), conta: w("I6d", "conta."),
  setima: w("I7a", "sétima."), olha: w("I7a", "Olha"), texto: w("I7a", "texto"), seisA: w("I7a", "seis"), senhor: w("I7a", "Senhor"), odeia: w("I7a", "odeia…"), setima2: w("I7a", "sétima,", 2), alma: w("I7a", "alma"), abomina: w("I7a", "abomina."),
  semeia: w("I7b", "semeia"), briga: w("I7b", "briga"), irmaos: w("I7b", "irmãos."),
  leva: w("I7c", "leva"), traz: w("I7c", "traz."), contaC: w("I7c", "Conta"), um: w("I7c", "um"), outro: w("I7c", "outro"), falou: w("I7c", "falou."), joga: w("I7c", "Joga"),
  contraC: w("I7c", "contra"), outro2: w("I7c", "outro…", 2), depois: w("I7c", "depois"), fica: w("I7c", "fica"), assistindo: w("I7c", "assistindo."),
  provD: T.I7d, dezesseis: w("I7d", "dezesseis:"), difamador: w("I7d", "difamador"), separa: w("I7d", "separa"), maiores: w("I7d", "maiores"), amigos: w("I7d", "amigos."),
  provE: w("I7e", "Provérbios"), sem: w("I7e", "sem"), lenha: w("I7e", "lenha,"), fogo: w("I7e", "fogo"), apaga: w("I7e", "apaga."), sem2: w("I7e", "Sem", 2), fofoqueiro: w("I7e", "fofoqueiro,"), brigaE: w("I7e", "briga"), acaba: w("I7e", "acaba."),
  jesusF: w("I7f", "Jesus"), contrarioF: w("I7f", "contrário:"),
  bem: T.J1, pacificadores: w("J1", "pacificadores,"), chamados: w("J1", "chamados"), filhos: w("J1", "filhos"), deusJ: w("J1", "Deus."),
  seja: T.I7g, voceG: w("I7g", "você"), apagaG: w("I7g", "apaga"), fogoG: w("I7g", "fogo."), naoG: w("I7g", "Não"), levaG: w("I7g", "leva"), lenhaG: w("I7g", "lenha."),
};
const M = M3_;

/** manto solto (pedaço de pano) */
const Manto: React.FC<{ cor?: string }> = ({ cor = "#d9b36a" }) => (
  <g stroke={COR.tinta} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-34 -70 C-10 -84 20 -84 40 -72 C56 -10 76 50 90 110 C66 126 40 112 20 128 C0 112 -24 130 -44 114 C-60 126 -84 116 -96 104 C-74 40 -56 -20 -34 -70 Z" fill={cor} strokeWidth={6} />
    <path d="M-20 -50 C-34 10 -50 60 -60 104 M6 -50 C4 20 0 70 -6 116 M28 -50 C40 10 52 60 56 112" fill="none" stroke="#8a6a3a" strokeWidth={5} />
    <path d="M-40 -72 C-10 -60 20 -60 46 -74" fill="none" strokeWidth={6} />
  </g>
);

/** letras saindo do megafone */
const Letras: React.FC<{ a: number; t0: number; txt: string; x: number; y: number }> = ({ a, t0, txt, x, y }) => (
  <g>
    {txt.split("").map((c, i) => {
      const t = t0 + i * 0.06;
      if (a < t) return null;
      const k = Math.max(0, a - t0);
      const pop = Math.min(1, (a - t) * 8);
      return <text key={i} x={x + i * 64 + k * 260} y={y - k * 60 + Math.sin(a * 7 + i * 0.9) * 14} fontFamily={FONTE.titulo} fontSize={92 * pop} fill={COR.verm} stroke={COR.tinta} strokeWidth={3} opacity={Math.max(0, 1 - Math.max(0, k - 1.6) * 0.8)} textAnchor="middle">{c}</text>;
    })}
  </g>
);

/** dois irmãos (esquerda e direita) — raiva 0..1, abraço 0..1 */
const Irmaos: React.FC<{ a: number; raiva: number; abraco?: number; xe?: number; xd?: number; susto?: boolean; id: string }> = ({ a, raiva, abraco = 0, xe = 520, xd = 1400, susto, id }) => {
  const xl = xe + abraco * 260, xr = xd - abraco * 260;
  const bravo = raiva > 0.5;
  return (
    <g>
      <Ps id={`${id}a`} a={a} x={xl} y={1040} s={1.35} {...IRMAO(0)} expr={abraco > 0.5 ? "sorriso" : bravo ? "fala" : susto ? "surpresa" : "calmo"} boca={bravo && abraco < 0.5 ? 0.3 + 0.5 * Math.abs(Math.sin(a * 12)) : undefined} olho={[16, 0]}
        maoE={[-70, -110]} maoD={abraco > 0.3 ? [200, -220] : bravo ? [180, -240] : [70, -110]} dedoD={bravo && abraco < 0.3} />
      <Ps id={`${id}b`} a={a} k={2} x={xr} y={1040} s={1.35} {...IRMAO(1)} expr={abraco > 0.5 ? "sorriso" : bravo ? "fala" : susto ? "surpresa" : "calmo"} boca={bravo && abraco < 0.5 ? 0.3 + 0.5 * Math.abs(Math.sin(a * 11 + 1)) : undefined} olho={[-16, 0]}
        maoE={abraco > 0.3 ? [-200, -220] : bravo ? [-180, -240] : [-70, -110]} maoD={[70, -110]} dedoE={bravo && abraco < 0.3} />
      {raiva > 0.05 && abraco < 0.5 && <><Em x={xl - 40} y={560}><Raiva a={a} s={raiva} /></Em><Em x={xr + 40} y={560}><Raiva a={a + 0.3} s={raiva} /></Em></>}
    </g>
  );
};

/** livro de Provérbios aberto em 6:16 (mesmas linhas do gancho) */
const LINHAS = ["SEIS COISAS", "O SENHOR", "ODEIA…", "E A SÉTIMA", "A SUA ALMA", "ABOMINA."];
const LivroPv: React.FC<{ a: number; destaque?: number }> = ({ destaque = -1 }) => (
  <LivroGrande w={980} h={520} abre={1} titulo="PROVÉRBIOS" capa="#6b3a2a" esq={
    <g>{LINHAS.map((l, i) => (
      <text key={i} x={0} y={-160 + i * 64} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={i === 2 || i === 5 ? 48 : 42} fill={i === destaque || i === destaque + 1 ? COR.verm : COR.tinta}>{l}</text>))}</g>} />
);

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 5 — PÉS QUE CORREM PARA O MAL
  // 31 · "Cinco: pés que correm para o mal." — a ovelha dispara na direção da placa MAL
  {
    de: T.I5a - 0.12, virada: true, cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const x = ir(a, M.correm - 0.1, M.mal + 0.8, 380, 1240, Easing.in(Easing.quad));
      const pos = (t: number): [number, number] => [ir(t, M.correm - 0.1, M.mal + 0.8, 380, 1240, Easing.in(Easing.quad)), 1000];
      const corre = a > M.correm - 0.1;
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Em x={1600} y={1040}><PlacaSeta txt="MAL" /></Em>
            {corre && <Rastro a={a} pos={pos} larg={40} />}
            <Ov a={a} x={x} y={1060} s={1.3} rot={corre ? 8 : 0} pulo={corre ? Math.abs(Math.sin(a * 14)) * 26 : 0} expr={corre ? "ri" : "doce"} olho={[18, -4]} maoE={corre ? [-150, -100] : [-60, -130]} maoD={corre ? [150, -200] : [60, -130]} />
            <PopIn a={a} t={M.cinco} x={420} y={330} s={0.85}><Selo n={5} r={110} rot={-6} /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("CORRENDO PRO MAL", M.correm, 960, 640, 66, -2, COR.verm)}</H>,
  },
  // 32 · "Não é tropeçar sem querer." — tropeça na pedra e cai
  {
    de: M.naoB - 0.1, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const hit = M.querer;
      const x = ir(a, M.naoB, M.tropecar + 0.1, 600, 860);
      const cai = ir(a, M.tropecar + 0.1, hit, 0, 1, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [hit], 0.3);
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Em x={960} y={1050} s={0.9}><Pedra /></Em>
            <Ov a={a} x={x + cai * 160} y={1060 + cai * 20} s={1.3} ss={[sx, sy]} rot={cai * 75} expr={cai > 0 ? "surpresa" : "doce"} olho={[18, 4]} maoE={cai > 0 ? [-150, -260] : [-60, -130]} maoD={cai > 0 ? [150, -260] : [60, -130]} />
            <Impacto a={a} de={hit} x={1160} y={1020} r={90} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.querer], 12, 0.3),
    hud: () => <H>{ET("TROPEÇAR SEM QUERER", M.tropecar, 960, 340, 64, -2)}</H>,
  },
  // 33 · "É saber onde tá o erro e ir correndo atrás dele." — vê a placa ERRO e corre na direção dela
  {
    de: M.eB - 0.12, cam: (a) => camEntre(a, M.correndo, M.atras + 0.6, [1.0, 960, 560], [1.08, 1200, 560]),
    cena: (a) => {
      const t0 = M.correndo - 0.1;
      const pos = (t: number): [number, number] => [ir(t, t0, t0 + 1.1, 420, 1320, Easing.in(Easing.quad)), 1000];
      const corre = a > t0;
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            <Em x={1560} y={1040}><PlacaSeta txt="ERRO" /></Em>
            {a > M.erro - 0.1 && a < t0 && <circle cx={1540} cy={670} r={170 + Math.sin(a * 10) * 8} fill="none" stroke={COR.verm} strokeWidth={9} />}
            {corre && <Rastro a={a} pos={pos} larg={40} />}
            <Ov a={a} x={pos(a)[0]} y={1060} s={1.3} rot={corre ? 8 : 0} pulo={corre ? Math.abs(Math.sin(a * 14)) * 26 : 0} expr={corre ? "ri" : a > M.erro ? "ri" : "doce"} olho={[18, -6]}
              maoE={corre ? [-150, -100] : [-60, -130]} maoD={corre ? [150, -200] : [60, -130]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SABE… E VAI ASSIM MESMO", M.saber, 760, 340, 60, -2, COR.verm)}</H>,
  },
  // 34 · "José fez o contrário. A mulher do patrão agarrou ele pela roupa."
  {
    de: M.jose - 0.15, cam: push(1.0, 1.08, 1000, 560),
    cena: (a) => {
      const agarra = a > M.agarrou - 0.05;
      const [sx, sy] = amassa(a, [M.agarrou], 0.15);
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Ps id="mu34" a={a} k={2} x={agarra ? 800 : 620} y={1040} s={1.35} {...MULHER} expr={agarra ? "fala" : "sorriso"} boca={agarra ? 0.4 : undefined} olho={[16, -4]} maoE={[-60, -110]} maoD={agarra ? [230, -200] : [70, -120]} />
            <Ps id="js34" a={a} x={1180} y={1040} s={1.4} ss={[sx, sy]} {...JOSE(false)} expr={agarra ? "espanto" : "calmo"} olho={agarra ? [-18, -6] : [-14, 0]} maoE={[-60, -110]} maoD={agarra ? [140, -260] : [60, -110]} />
            {agarra && <Em x={1110} y={800} s={0.9}><Manto /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("JOSÉ", M.jose, 1180, 380, 70, 2)}{ET("FEZ O CONTRÁRIO", M.contrario, 1180, 480, 54, -2)}</H>,
  },
  // 35 · "Ele largou a roupa na mão dela e fugiu." — José dispara pra fora; o manto fica na mão dela
  {
    de: M.ele - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const t0 = M.largou + 0.1;
      const pos = (t: number): [number, number] => {
        const [x, y] = arco(t, t0, M.fugiu + 0.4, [1180, 1040], [2200, 1040], 140, Easing.in(Easing.quad));
        return [x, y - 200];
      };
      const [jx, jy, jr] = arco(a, t0, M.fugiu + 0.4, [1180, 1040], [2200, 1040], 140, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep8/palacio" />
          <S_>
            <Ps id="mu35" a={a} k={2} x={800} y={1040} s={1.35} {...MULHER} expr={a > t0 ? "espanto" : "fala"} olho={[16, -4]} maoE={[-60, -110]} maoD={[230, -200]} />
            <Em x={1110} y={800 + (a > t0 ? Math.sin(a * 6) * 6 : 0)} s={0.9} rot={a > t0 ? 8 : 0}><Manto /></Em>
            {a > t0 && <Rastro a={a} pos={pos} larg={50} />}
            <Ps id="js35" a={a} x={jx} y={jy} s={1.4} rot={a > t0 ? 6 + jr : 0} {...JOSE(false)} tunicaSombra={false} expr="espanto" olho={[18, -4]} maoE={a > t0 ? [-160, -120] : [-60, -110]} maoD={a > t0 ? [170, -240] : [60, -110]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("FUGIU!", M.fugiu, 1500, 360, 96, -4, COR.verm)}<Carimbo texto="GN 39:12" de={q(M.largou)} /></H>,
  },

  // ================================================================ ITEM 6 — TESTEMUNHA FALSA
  // 36 · "Seis: a testemunha falsa que espalha mentira." — megafone, letras voando
  {
    de: T.I6a - 0.12, virada: true, cam: push(1.0, 1.06, 900, 560),
    cena: (a) => (
      <>
        <F n="ep7/vila" />
        <S_>
          <Ps id="fl36" a={a} x={560} y={1040} s={1.5} {...FOFOQUEIRO} expr="fala" boca={0.4 + 0.5 * Math.abs(Math.sin(a * 12))} olho={[18, -6]} maoE={[-60, -110]} maoD={[150, -230]} />
          <Em x={800} y={640} rot={-10}><Megafone /></Em>
          <Letras a={a} t0={M.espalha} txt="MENTIRA" x={880} y={470} />
          <PopIn a={a} t={M.seis} x={1620} y={340} s={0.85}><Selo n={6} r={110} rot={7} /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("TESTEMUNHA FALSA", M.testemunha, 960, 880, 68, -2, COR.verm)}</H>,
  },
  // 37 · "Foi assim que condenaram Jesus. Os líderes procuravam testemunhas falsas contra ele."
  {
    de: T.I6b - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const bate = ir(a, M.condenaram - 0.25, M.condenaram, -40, 30, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/pretorio" />
          <S_>
            <Em x={250} y={260}><MarteloJuiz rot={a < M.condenaram + 0.3 ? bate : 30} /></Em>
            <Impacto a={a} de={M.condenaram} x={340} y={380} r={80} />
            <Ps id="jc37" a={a} x={960} y={1050} s={1.4} {...JESUS} expr="calmo" olho={[0, 6]} maoE={[-40, -100]} maoD={[40, -100]} />
            {[0, 1, 2].map((i) => (
              <Ps key={i} id={`ld37${i}`} a={a} k={i + 2} x={[420, 1500, 1720][i]} y={1050} s={[1.25, 1.2, 1.1][i]} {...LIDER(i)} esp={i > 0}
                expr={a > M.testemunhas ? "fala" : "calmo"} boca={a > M.testemunhas ? 0.3 + 0.4 * Math.abs(Math.sin(a * 11 + i)) : undefined} olho={[16, -2]}
                maoE={[-60, -110]} maoD={a > M.lideres ? [190, -240] : [60, -110]} dedoD={a > M.lideres} />
            ))}
            <Balao x={520} y={420} texto="EU VI!" k={mola(a, M.testemunhas - 0.05)} tam={60} cauda={[-40, 150]} rot={-4} />
            <Balao x={1480} y={420} texto="ELE DISSE!" k={mola(a, M.falsas - 0.05)} tam={60} cauda={[40, 150]} rot={3} />
            <CarimboGrande texto="FALSO" a={a} de={M.contra} x={960} y={330} rot={-8} s={0.8} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.condenaram], 12, 0.3),
    hud: () => <H><Carimbo texto="MT 26:59" de={q(M.lideres)} /></H>,
  },
  // 38 · "E a lei já mandava: não espalhe notícia falsa. Êxodo 23:1."
  {
    de: T.I6c - 0.1, cam: push(1.0, 1.08, 1000, 540),
    cena: (a) => (
      <>
        <F n="ep4/sinai" />
        <S_>
          <Ps id="mo38" a={a} x={420} y={1060} s={1.4} {...MOISES} expr="fala" boca={fala("I6c", a) * 0.8} olho={[18, -4]} maoE={[-60, -110]} maoD={[150, -220]} />
          <Em x={1150} y={500}><Pergaminho linhas={["NÃO ESPALHE", "NOTÍCIA FALSA."]} mostra={ir(a, M.naoC - 0.1, M.falsaC + 0.3, 0, 1)} w={800} /></Em>
          <Impacto a={a} de={M.falsaC + 0.1} x={1150} y={540} r={110} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("A LEI JÁ MANDAVA", M.lei, 1150, 820, 58, 2)}<Carimbo texto="EX 23:1" de={q(M.exodo)} /></H>,
  },
  // 39 · "Repassar o que você não confirmou também conta." — o dedo vai encaminhar… X
  {
    de: T.I6d - 0.1, cam: (a) => camEntre(a, M.repassar, M.conta + 0.5, [1.0, 960, 540], [1.08, 1100, 560]),
    cena: (a) => {
      const dedo = ir(a, M.repassar, M.confirmou, 0, 1, Easing.inOut(Easing.cubic));
      const xis = a > M.confirmou + 0.1;
      return (
        <>
          <F n="ep8/lar" />
          <S_>
            <Em x={1120} y={480} rot={-3} s={0.9}>
              <GrupoFamilia titulo="GRUPO" msgs={[{ de: "ENCAMINHADA", txt: "URGENTE!!! repassem", ruim: true }, { de: "ENCAMINHADA", txt: "vejam o que fizeram…", ruim: true }]} n={2} />
              <rect x={-190} y={320} width={380} height={86} rx={20} fill="#5f8a6e" stroke={COR.tinta} strokeWidth={6} />
              <text x={0} y={378} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#fbf8f1">ENCAMINHAR</text>
            </Em>
            {xis && <XErrado cx={1120} cy={810} tam={240} de={q(M.confirmou + 0.1)} />}
            <Ov a={a} x={420} y={1080} s={1.4} expr={xis ? "sem-graca" : "doce"} olho={[18, -6]} maoE={[-60, -130]} maoD={[90 + dedo * 260, -160 - dedo * 40]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("TAMBÉM CONTA", M.tambem, 470, 360, 70, -3, COR.verm)}</H>,
  },

  // ================================================================ ITEM 7 — SEMEIA BRIGA ENTRE IRMÃOS
  // 40 · "E a sétima." — o selo 7 vermelho cai com peso
  {
    de: T.I7a - 0.12, virada: true, cam: (a) => camEntre(a, M.setima, M.setima + 0.3, [1.15, 960, 540], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const k = mola(a, M.setima - 0.05, { damping: 9, stiffness: 260 });
      return (
        <>
          <F n="ep9/breu" />
          <S_>
            <g transform={`rotate(${a * 5} 960 540)`}><Raios cx={960} cy={540} de={0} ate={360} n={50} r0={260} r1={1100} op={0.25} achata={1} seed={4} /></g>
            {a > M.setima - 0.05 && <Em x={960} y={540}><g transform={`scale(${2.6 - 1.6 * k})`}><Selo n={7} r={200} rot={-8} cor={COR.verm} /></g></Em>}
            <QuadroImpacto a={a} t={M.setima} x={960} y={540} r={360} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.setima], 22, 0.45),
  },
  // 41 · "Olha como o texto fala: seis coisas o Senhor odeia… e a sétima, a alma dele abomina." — lupa nas linhas; ABOMINA carimbado
  {
    de: M.olha - 0.1, cam: (a) => camEntre(a, M.olha, M.abomina + 0.4, [1.0, 960, 560], [1.14, 820, 520]),
    cena: (a) => {
      const dest = a > M.setima2 - 0.1 ? 3 : a > M.seisA - 0.1 ? 0 : -1;
      const ly = ir(a, M.setima2 - 0.3, M.setima2, 400, 592, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroPv a={a} destaque={dest} /></Em>
            {a > M.seisA - 0.2 && <Em x={900 + Math.sin(a * 3) * 10} y={ly} s={0.9}><Lupa r={120} /></Em>}
            <CarimboGrande texto="ABOMINA" a={a} de={M.abomina} x={1200} y={600} rot={-8} s={0.9} />
            <QuadroImpacto a={a} t={M.abomina} x={1200} y={600} r={320} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.abomina], 20, 0.4),
    hud: () => <H><Carimbo texto="PV 6:16" de={q(M.texto)} /></H>,
  },
  // 42 · "O que semeia briga entre irmãos." — sementes jogadas entre dois irmãos; brota raiva
  {
    de: T.I7b - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const raiva = k01(a, M.briga + 0.3, M.irmaos + 0.3);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Irmaos id="ir42" a={a} raiva={raiva} />
            <Ps id="fl42" a={a} k={3} x={960} y={1060} s={1.25} {...FOFOQUEIRO} expr="sorriso" olho={[0, -6]} maoE={a > M.semeia ? [-160, -260] : [-60, -110]} maoD={a > M.semeia + 0.3 ? [160, -260] : [60, -110]} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const t0 = M.semeia + (i % 3) * 0.12 + (i > 2 ? 0.3 : 0);
              if (a < t0) return null;
              const [x, y] = arco(a, t0, t0 + 0.6, [i > 2 ? 1120 : 800, 760], [i > 2 ? 1380 - (i % 3) * 60 : 540 + (i % 3) * 60, 640 + (i % 3) * 30], 140);
              return <Em key={i} x={x} y={y}><Semente /></Em>;
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SEMEIA BRIGA", M.semeia, 960, 330, 76, -2, COR.verm)}</H>,
  },
  // 43 · "É quem leva e traz. Conta pra um o que o outro falou." — o fofoqueiro vai de um ouvido ao outro
  {
    de: T.I7c - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const marcas = [M.leva, M.traz, M.contaC, M.outro];
      const lado = marcas.filter((t) => a >= t - 0.2).length % 2 === 1 ? -1 : 1;
      const x = 960 + lado * -300 * Math.min(1, marcas.filter((t) => a >= t - 0.2).length);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Irmaos id="ir43" a={a} raiva={k01(a, M.falou, M.falou + 0.6) * 0.8} susto={a > M.contaC} />
            <Ps id="fl43" a={a} k={3} x={x} y={1060} s={1.25} {...FOFOQUEIRO} esp={lado > 0} expr="fala" boca={0.2 + 0.3 * Math.abs(Math.sin(a * 13))} olho={[18, -10]} maoE={[-60, -110]} maoD={[80, -290]} />
            <Balao x={x + lado * -40} y={460} texto={lado < 0 ? "PSIU… ELE DISSE…" : "E ELE FALOU QUE…"} k={1} tam={44} cauda={[lado * 60, 120]} rot={lado * 2} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("LEVA E TRAZ", M.leva, 960, 340, 72, -2, COR.verm)}</H>,
  },
  // 44 · "Joga um contra o outro… e depois fica só assistindo." — os irmãos brigam; ele senta com pipoca
  {
    de: M.joga - 0.1, cam: (a) => camEntre(a, M.depois, M.assistindo + 0.6, [1.0, 960, 560], [1.12, 1200, 640]),
    cena: (a) => {
      const senta = a > M.depois - 0.1;
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Irmaos id="ir44" a={a} raiva={1} xe={600} xd={1060} />
            {a > M.contraC && (() => {
              const bs = [0, 1, 2, 3, 4].map((i) => [830 + Math.sin(a * 9 + i * 1.3) * 80, 800 + Math.cos(a * 7 + i * 2) * 50, 62 + (i % 3) * 12] as const);
              return (
                <g>
                  {bs.map(([cx, cy, r], i) => <circle key={"o" + i} cx={cx} cy={cy} r={r + 6} fill={COR.tinta} />)}
                  {bs.map(([cx, cy, r], i) => <circle key={"f" + i} cx={cx} cy={cy} r={r} fill="#f1e9d8" />)}
                  {[0, 1, 2].map((i) => {
                    const ang = a * 5 + i * 2.1;
                    return <path key={"e" + i} transform={`translate(${830 + Math.cos(ang) * 150} ${790 + Math.sin(ang) * 110}) scale(0.9)`} d="M0 -26 L7 -8 L26 -8 L11 4 L17 24 L0 12 L-17 24 L-11 4 L-26 -8 L-7 -8 Z" fill={COR.verm} stroke={COR.tinta} strokeWidth={3} strokeLinejoin="round" />;
                  })}
                </g>
              );
            })()}
            <Ps id="fl44" a={a} k={3} x={senta ? 1560 : 1700} y={senta ? 1110 : 1060} s={1.2} {...FOFOQUEIRO} esp expr="sorriso" olho={[-18, -2]}
              maoE={senta ? [-90, -150] : [-60, -110]} maoD={senta ? [40, -230] : [60, -110]} boca={senta && a > M.assistindo ? 0.2 + 0.4 * Math.abs(Math.sin(a * 14)) : undefined} />
            {senta && <Em x={1470} y={990} s={0.9}><Pipoca a={a} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SÓ ASSISTINDO", M.fica, 1480, 360, 70, 3, COR.verm)}</H>,
  },
  // 45 · "Provérbios 16: o difamador separa os maiores amigos." — o chão racha entre dois amigos abraçados
  {
    de: T.I7d - 0.1, cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const abre = ir(a, M.separa - 0.05, M.separa + 0.5, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep4/campo" />
          <S_>
            {abre > 0.01 && (() => {
              const zz: [number, number][] = [[0, 860], [-14, 890], [16, 925], [-18, 965], [20, 1010], [-12, 1050], [6, 1090]];
              const ws = zz.map((_, i) => abre * (4 + (i / (zz.length - 1)) * 46));
              const esq = zz.map(([x, y], i) => `${960 + x - ws[i]},${y}`).join(" ");
              const dir = zz.slice().reverse().map(([x, y], i) => `${960 + x + ws[zz.length - 1 - i]},${y}`).join(" ");
              return <polygon points={`${esq} ${dir}`} fill="#2e2630" stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />;
            })()}
            <Irmaos id="ir45" a={a} raiva={0} abraco={1 - abre} xe={700 - abre * 140} xd={1220 + abre * 140} susto={abre > 0.3} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.separa], 16, 0.4),
    hud: () => <H>{ET("SEPARA OS MAIORES AMIGOS", M.difamador, 960, 330, 60, -2, COR.verm)}<Carimbo texto="PV 16:28" de={q(M.dezesseis)} /></H>,
  },
  // 46 · "E Provérbios 26: sem lenha, o fogo apaga." — a lenha "FOFOCA" alimenta o fogo; ela para e o fogo morre
  {
    de: T.I7e - 0.1, cam: push(1.0, 1.06, 960, 600),
    cena: (a) => {
      const fogo = a < M.sem ? 1 : ir(a, M.sem, M.apaga + 0.1, 1, 0, Easing.in(Easing.quad));
      const fum = k01(a, M.fogo, M.apaga + 0.3);
      const joga = (t: number) => arco(a, t, t + 0.5, [560, 720], [930, 900], 180, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Em x={960} y={960} s={1.2}><Fogueira a={a} k={fogo} fumaca={fum} /></Em>
            {[T.I7e + 0.2, M.provE + 0.8].map((t, i) => {
              if (a < t || a > t + 0.5) return null;
              const [x, y, r] = joga(t);
              return <Em key={i} x={x} y={y} rot={r * 3} s={0.6}><Lenha /></Em>;
            })}
            <Ps id="fl46" a={a} k={3} x={380} y={1060} s={1.25} {...FOFOQUEIRO} expr={a > M.sem ? "surpresa" : "sorriso"} olho={[18, -6]}
              maoE={[-60, -110]} maoD={a < M.sem ? [140, -250] : [70, -110]} objE={a > M.sem ? <g transform="translate(-20 -40) scale(0.45)"><Lenha rotulo="FOFOCA" /></g> : undefined} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="PV 26:20" de={q(M.provE)} /></H>,
  },
  // 47 · "Sem fofoqueiro, a briga acaba." — a raiva some, os irmãos se abraçam
  {
    de: M.sem2 - 0.1, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const raiva = 1 - k01(a, M.fofoqueiro + 0.2, M.brigaE);
      const abraco = ir(a, M.brigaE, M.acaba + 0.3, 0, 1, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            {abraco > 0.5 && <Brilho cx={960} cy={700} rx={600} ry={420} cor="#fff1c4" op={0.5} />}
            <Irmaos id="ir47" a={a} raiva={raiva} abraco={abraco} xe={560} xd={1360} />
            <Brilhos a={a} pts={abraco > 0.7 ? [[860, 520, 20], [1060, 500, 22], [960, 420, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A BRIGA ACABA", M.acaba - 0.2, 960, 330, 76, -2, COR.verm)}</H>,
  },
  // 48 · "E Jesus disse o contrário:" — Jesus ensina no monte
  {
    de: T.I7f - 0.1, cam: push(1.0, 1.08, 760, 560),
    cena: (a) => (
      <>
        <F n="ep7/monte" />
        <S_>
          {[0, 1, 2, 3].map((i) => <Ps key={i} id={`dc48${i}`} a={a} k={i + 1} x={1160 + i * 190} y={1040 + (i % 2) * 20} s={0.95 - (i % 2) * 0.08} {...DISCIPULO(i)} expr="calmo" olho={[-18, -2]} maoE={[-70, -110]} maoD={[70, -110]} />)}
          <Ps id="js48" a={a} x={640} y={1030} s={1.45} {...JESUS} expr="sorriso" olho={[18, -2]} maoE={[-70, -110]} maoD={a > M.jesusF ? [190, -240] : [80, -120]} />
        </S_>
      </>
    ),
  },
  // 49 · voz de Jesus: "Bem-aventurados os pacificadores, porque eles serão chamados filhos de Deus."
  {
    de: T.J1 - 0.1, cam: (a) => camEntre(a, T.J1, M.deusJ + 0.5, [1.0, 960, 540], [1.08, 960, 500]),
    cena: (a) => {
      const luz = k01(a, M.filhos - 0.3, M.deusJ + 0.2);
      return (
        <>
          <F n="ep7/monte" style={{ filter: "blur(3px)" }} />
          <S_>
            <Brilho cx={960} cy={420} rx={560 + luz * 300} ry={460 + luz * 200} cor="#fff1c4" op={0.6 + luz * 0.2} />
            <Ps id="js49" a={a} x={960} y={1260} s={2.4} {...JESUS} expr="fala" boca={fala("J1", a)} olho={[0, 0]} maoE={a > M.pacificadores ? [-130, -250] : [-70, -110]} maoD={a > M.pacificadores ? [130, -250] : [70, -110]} />
            <Brilhos a={a} pts={luz > 0.3 ? [[620, 300, 22], [1300, 260, 20], [1460, 520, 18], [480, 560, 16]] : []} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("PACIFICADORES", M.pacificadores, 1480, 300, 66, 3, COR.verm)}{ET("FILHOS DE DEUS", M.filhos, 1480, 420, 56, -2)}<Carimbo texto="MT 5:9" de={q(M.bem + 0.3)} /></H>,
  },
  // 50 · "Seja você quem apaga o fogo. Não quem leva a lenha." — a ovelha vira o balde; a lenha FOFOCA leva X
  {
    de: T.I7g - 0.1, cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const vira = ir(a, M.apagaG - 0.25, M.apagaG + 0.1, 0, 1, Easing.in(Easing.quad));
      const fogo = 1 - k01(a, M.apagaG + 0.05, M.fogoG + 0.2);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Em x={1080} y={980}><Fogueira a={a} k={fogo} fumaca={1 - fogo} /></Em>
            <Ov a={a} x={600} y={1070} s={1.35} expr={fogo < 0.3 ? "ri" : "nervosa"} olho={[18, -8]} maoE={[60, -240]} maoD={[150, -230]} />
            <Em x={820} y={760} s={0.9}><Balde vira={vira} a={a} /></Em>
            <Impacto a={a} de={M.apagaG + 0.1} x={1080} y={900} r={110} />
            {a > M.naoG - 0.1 && <PopIn a={a} t={M.naoG - 0.1} x={1520} y={480} s={1.1} rot={-6}><Lenha rotulo="FOFOCA" /></PopIn>}
            {a > M.naoG && <XErrado cx={1520} cy={470} tam={300} de={q(M.naoG)} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("APAGUE O FOGO", M.apagaG, 600, 360, 70, -3, COR.verm)}</H>,
  },
];
