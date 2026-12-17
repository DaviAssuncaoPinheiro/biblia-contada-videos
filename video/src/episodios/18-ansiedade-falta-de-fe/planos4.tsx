// Planos do ep. 18 — PARTE 4 (77,32 → 104,90 s): item 3 "ENTREGA". A carta 3 do gancho se abre; Paulo escreve
// Filipenses 4:6-7 (fechado nele: sem soldado nem corrente no quadro); REVELAÇÃO: a câmera abre e ele está
// ACORRENTADO a um soldado romano; "guardar" é palavra de soldado; FORA o soldado guarda Paulo / DENTRO a paz de Deus
// guarda a mente (mesma composição, mesma posição na tela); a corrente some… e volta: paz com o problema na mesa.
// O HUD (letreiro + rastreador) fica ligado a parte inteira: nada importante em x < 790, y < 300.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, congela, QuadroImpacto, Rastro, SS, tremor } from "../../estilo/dinamica";
import { Raios } from "../../estilo/pecas";
import { Pt } from "../../estilo/v2/base";
import { Brilhos, Cam3, camEntre, CarimboGrande, Impacto, ir, mola, pisca, Poeira, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { ET, F, H, pk, Plano, S_ } from "./comum";
import { Cadeado, CartaNumerada, Coracao, Corrente, Escudo, Lanca, NuvemAnsiedade, RaioLuz, Soldado } from "./elenco";
import { AuraCabeca, c01, Cela, FlashOuro, Puf, pulsoP, pulsoS, ROSTO_P, SOL } from "./extra4_cela";
import { Celular, Conta, Linha, MaoPena, MesaMadeira, Pergaminho, PergP, pontaPena, posLetra, Remedio } from "./extra4_insert";
import { Ataque, ESPELHO, MenteMergulho, PortaFora } from "./extra4_mente";
import { palavra as w, T } from "./tempos";

const M = {
  tres: T.I3a, entrega: w("I3a", "entrega."),
  paulo: T.I3b, escreveu: w("I3b", "escreveu:"), nao: w("I3b", "não"), ansiosos: w("I3b", "ansiosos"), nada: w("I3b", "nada."),
  apresentem: w("I3b", "Apresentem"), tudo: w("I3b", "tudo"), deus: w("I3b", "Deus"), oracao: w("I3b", "oração,"),
  paz: w("I3b", "paz"), guardara: w("I3b", "guardará"), mente: w("I3b", "mente"), voces: w("I3b", "vocês."),
  e: T.I3c, isso: w("I3c", "isso"), preso: w("I3c", "preso,"), vigiado: w("I3c", "vigiado"), soldado: w("I3c", "soldado."),
  guardar: T.I3d, ali: w("I3d", "ali,"), palavra: w("I3d", "palavra"), soldadoD: w("I3d", "soldado."),
  fora: w("I3d", "Fora,"), soldadoF: w("I3d", "soldado", 2), guardava: w("I3d", "guardava"), pauloD: w("I3d", "Paulo."),
  dentro: w("I3d", "Dentro,"), pazD: w("I3d", "paz"), guardava2: w("I3d", "guardava", 2), menteD: w("I3d", "mente"), dele: w("I3d", "dele."),
  naoE: T.I3e, problema: w("I3e", "problema"), sumiu: w("I3e", "sumiu."), e2: w("I3e", "É", 2), problema2: w("I3e", "problema", 2),
  ainda: w("I3e", "ainda"), paz2: w("I3e", "paz", 2), mesa: w("I3e", "mesa."),
};

const ease = Easing.out(Easing.cubic);
/** carimbo de versículo (pode ser menor) */
const Carimbo4: React.FC<{ texto: string; de: number; x?: number; y?: number; s?: number }> = ({ texto, de, x = 1742, y = 990, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`}><Carimbo texto={texto} de={q(de)} x={x} y={y} /></g>
);
const FP46 = () => <Carimbo4 texto="FP 4:6-7" de={M.nao} />;

// ------------------------------------------------------------------ a carta de Filipenses (inserto)
const PG = { x: 960, y: 560, w: 1500, h: 620, tam: 70, y0: 150, dy: 112 };
const VM = COR.verm, OU = "#c18a33";
const LINHAS = (guardaraCor = OU): Linha[] => [
  { partes: [{ t: "Não andem " }, { t: "ansiosos", cor: VM }, { t: " por nada." }], t0: M.nao, t1: M.nada + 0.25 },
  { partes: [{ t: "Apresentem " }, { t: "tudo", cor: VM }, { t: " a Deus" }], t0: M.apresentem, t1: M.deus + 0.15 },
  { partes: [{ t: "em oração," }], t0: M.deus + 0.2, t1: M.oracao + 0.7 },
  { partes: [{ t: "e a paz de Deus " }, { t: "guardará", cor: guardaraCor }], t0: M.oracao + 0.8, t1: M.guardara + 0.35 },
  { partes: [{ t: "a mente de vocês." }], t0: M.guardara + 0.4, t1: M.voces + 0.8 },
];
const pg = (a: number, linhas = LINHAS()): PergP => ({ a, ...PG, linhas });
const Carta: React.FC<{ a: number; mao?: boolean; linhas?: Linha[] }> = ({ a, mao = true, linhas }) => {
  const p = pg(a, linhas);
  return (
    <>
      <MesaMadeira a={a} />
      <g filter="url(#t2)"><Pergaminho {...p} /></g>
      {mao && <g filter="url(#t2)"><MaoPena p={pontaPena(p)} s={1.35} /></g>}
    </>
  );
};

// ------------------------------------------------------------------ "apresentem tudo": a fila de coisas subindo para a luz
const RAIO: Pt = [1470, 690];
const ITENS = [
  { el: (a: number) => <Conta />, t: M.apresentem + 0.1, rot: -8 },
  { el: (a: number) => <Celular a={a} />, t: M.apresentem + 0.42, rot: 6 },
  { el: (a: number) => <Coracao s={1.35} a={a} bpm={150} />, t: M.tudo + 0.05, rot: -4 },
  { el: (a: number) => <Remedio />, t: M.tudo + 0.38, rot: 8 },
];
const Fila: React.FC<{ a: number }> = ({ a }) => {
  const orig = posLetra(pg(a), 1, 13);
  return (
    <g>
      {ITENS.map((it, i) => {
        const t0 = it.t, t1 = t0 + 0.75, t2 = t1 + 0.9;
        if (a < t0 || a > t2) return null;
        let x: number, y: number, s: number, op = 1, r = it.rot;
        if (a < t1) {
          [x, y] = arco(a, t0, t1, [orig[0], orig[1] - 30], [RAIO[0] - 40 + i * 26, RAIO[1] - 120 - i * 10], 230, Easing.inOut(Easing.quad));
          s = Math.min(1, pk(a, t0, 0.3)) * 1.2;
          r = it.rot + 10 * Math.sin((a - t0) * 7);
        } else {
          const k = c01((a - t1) / (t2 - t1));
          x = RAIO[0] - 40 + i * 26 + 18 * Math.sin(k * 7);
          y = RAIO[1] - 120 - i * 10 - 760 * Easing.in(Easing.quad)(k);
          s = 1.2 * (1 - 0.45 * k); op = 1 - k * k;
          r = it.rot * (1 - k);
        }
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={op} filter="url(#t2)">
            <ellipse rx={80} ry={86} fill="#fff4cf" opacity={0.35 + 0.4 * c01((a - t1 + 0.2) / 0.3)} filter="url(#bri2)" />
            {it.el(a)}
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ câmeras da cela
const CLOSE_P: Cam3 = [2.3, 742, 474];
const CLOSE_P2: Cam3 = [2.45, 716, 470];

// ------------------------------------------------------------------ "dentro": ataques das nuvens
const ATAQUES: Ataque[] = [
  { hit: M.pazD + 0.1, de: [-160, 520], sai: [-320, 820], y: 560, s: 1.3, seed: 3 },
  { hit: M.guardava2 + 0.02, de: [-180, 780], sai: [960, -320], y: 700, s: 1.2, seed: 5 },
  { hit: M.menteD + 0.05, de: [-200, 380], sai: [-320, 420], y: 470, s: 1.15, seed: 7 },
  { hit: M.dele + 0.2, de: [-160, 640], sai: [-320, 900], y: 620, s: 1.3, seed: 2 },
];

// ------------------------------------------------------------------ PLANOS
export const PLANOS4: Plano[] = [
  // 1 · "Três: entrega." — a carta 3 do gancho (com cadeado) treme; o cadeado estoura e a carta se abre num estouro de luz
  {
    de: T.I3a - 0.1, virada: true,
    cam: (a) => a < M.entrega ? camEntre(a, T.I3a - 0.1, M.entrega, [1.0, 960, 560], [1.08, 960, 545]) : camEntre(a, M.entrega, M.entrega + 0.9, [1.13, 960, 520], [1.18, 960, 500], ease),
    cena: (a) => {
      const E = M.entrega;
      const chega = mola(a, M.tres - 0.05, { damping: 12, stiffness: 170 });
      const prep = ir(a, E - 0.3, E, 0, 1, Easing.in(Easing.quad)) * (a < E ? 1 : 0);
      const abre = ir(a, E + 0.02, E + 0.4, 0, 1, Easing.out(Easing.back(1.6)));
      const brilho = 0.5 + 0.5 * Math.sin(a * 6) * 0.3 + ir(a, E, E + 0.25, 0, 0.7);
      const ss: [number, number] = a < E ? [1 + 0.05 * prep, 1 - 0.07 * prep] : amassa(a, [E], 0.16, 0.4);
      const [cx, cy] = [960, 600];
      const cad: Pt = [cx + 0.34 * 500, cy + 0.24 * 340];
      const voo = (t: number): Pt => { const [x, y] = arco(t, E, E + 0.75, cad, [1760, 1240], 260, Easing.in(Easing.quad)); return [x, y]; };
      const [vx, vy, vang] = arco(a, E, E + 0.75, cad, [1760, 1240], 260, Easing.in(Easing.quad));
      const onda = c01((a - E) / 0.6);
      return (
        <>
          <F n="mesaPapel" />
          <S_ tinta={false}>
            <Brilho cx={cx} cy={cy - 40} rx={700} ry={520} cor="#fff1c4" op={0.25 + 0.55 * ir(a, E, E + 0.3, 0, 1)} />
            {a > E && <g opacity={ir(a, E, E + 0.3, 0, 0.75)}><g transform={`translate(${cx} ${cy - 120}) rotate(${a * 10})`}><Raios cx={0} cy={0} de={0} ate={359} n={40} r0={240} r1={900} op={0.55} cor={COR.ouro2} /></g></g>}
            {/* as cartas 1 e 2 já abertas (feitas) */}
            {[{ n: 1, x: 470, y: 770, r: -7 }, { n: 2, x: 1460, y: 790, r: 6 }].map((c, i) => (
              <g key={c.n} transform={`translate(${c.x} ${c.y + 4 * Math.sin(a * 2 + i)}) rotate(${c.r})`} filter="url(#t2)" opacity={0.92}>
                <CartaNumerada n={c.n} w={240} abre={1} id={`c4_${c.n}`} />
                <path d="M54 -28 l22 26 l44 -58" fill="none" stroke={COR.tinta} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
                <path d="M54 -28 l22 26 l44 -58" fill="none" stroke="#7f9a50" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ))}
            <g transform={`translate(${cx} ${cy}) scale(${0.78 + 0.22 * chega})`} filter="url(#t2)">
              <SS s={ss} py={170}>
                <CartaNumerada n={3} w={500} abre={abre} cadeado={a < E ? 1 : 0} brilho={Math.min(1, brilho)} treme={a < E ? 0.35 + 0.65 * prep : 0} a={a} id="c4_3" />
              </SS>
            </g>
            {/* onda de luz do estouro */}
            {a > E && onda < 1 && <circle cx={cx} cy={cy} r={120 + 1100 * onda} fill="none" stroke="#fff6d6" strokeWidth={60 * (1 - onda)} opacity={0.9 * (1 - onda)} />}
            {a > E && a < E + 0.8 && (
              <>
                <Rastro a={a} pos={voo} n={6} larg={40} cor="#f3d27a" min={60} />
                <g transform={`translate(${vx} ${vy}) rotate(${vang + 90})`} filter="url(#t2)">
                  <g transform="translate(0 -26)"><path d="M-16 -10 L-16 -40 C-16 -62 16 -62 16 -40" fill="none" stroke="#3b2416" strokeWidth={13} strokeLinecap="round" /><path d="M-16 -10 L-16 -40 C-16 -62 16 -62 16 -40" fill="none" stroke="#d9c49a" strokeWidth={6} strokeLinecap="round" /></g>
                  <Cadeado s={1.9} />
                </g>
              </>
            )}
            <Brilhos a={a} pts={a > E + 0.1 ? [[700, 380, 24], [1230, 360, 28], [640, 640, 18], [1290, 660, 20], [960, 230, 22]] : []} />
            <Impacto a={a} de={E} x={cad[0]} y={cad[1]} r={110} n={12} />
            <CarimboGrande texto="ENTREGA" a={a} de={E + 0.12} x={1000} y={340} rot={-7} s={0.55} />
            <QuadroImpacto a={a} t={E} x={cad[0]} y={cad[1]} r={200} />
            <FlashOuro k={ir(a, E + 0.62, M.paulo - 0.12, 0, 0.92, Easing.in(Easing.quad))} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.entrega, M.entrega + 0.12], 14, 0.4),
  },

  // 2 · "Paulo escreveu:" — fechado no Paulo (cela romana, luz da janelinha), escrevendo; ergue o rosto e sorri
  {
    de: M.paulo - 0.1, cam: (a) => camEntre(a, M.paulo - 0.1, M.nao, CLOSE_P, [2.38, 736, 472]),
    cena: (a) => {
      const ergue = ir(a, M.escreveu - 0.1, M.escreveu + 0.25, 0, 1, Easing.out(Easing.back(1.8))) * (1 - ir(a, M.nao - 0.35, M.nao, 0, 1));
      return (
        <>
          <Cela a={a} bg="blur(2px)" paulo={{ pose: "escreve", expr: ergue > 0.5 ? "sorri" : "calmo", incl: 5 - 11 * ergue, vira: 0.25 * ergue, escreve: ergue > 0.5 ? 1 : 0.5 }} />
          <S_ tinta={false}><FlashOuro k={ir(a, M.paulo - 0.1, M.paulo + 0.2, 0.92, 0)} /></S_>
        </>
      );
    },
    hud: () => <H>{ET("PAULO", M.paulo + 0.05, 1330, 430, 72, -3)}</H>,
  },

  // 3 · "não andem ansiosos por nada." — inserto da carta: a frase se escreve; a nuvenzinha de ansiedade sobe da palavra e se desfaz
  {
    de: M.nao - 0.1, cam: (a) => camEntre(a, M.nao - 0.1, M.apresentem, [1.12, 820, 470], [1.18, 870, 450]),
    cena: (a) => {
      const p0 = posLetra(pg(a), 0, 14);
      const sobe = ir(a, M.ansiosos + 0.05, M.ansiosos + 0.7, 0, 1, ease);
      const k = pk(a, M.ansiosos + 0.05, 0.35);
      const prep = ir(a, M.nada - 0.15, M.nada + 0.05, 0, 1);
      const some = a > M.nada + 0.08;
      const nx = p0[0] + 200 * sobe, ny = p0[1] - 70 - 110 * sobe;
      return (
        <S_ tinta={false}>
          <Carta a={a} />
          {k > 0 && !some && (
            <g transform={`translate(${nx} ${ny}) rotate(${6 * Math.sin(a * 8)})`} filter="url(#t2)">
              <SS s={[1 + 0.25 * prep, 1 - 0.3 * prep]}><NuvemAnsiedade s={1.45 * k} a={a} cara="preocupada" seed={4} /></SS>
            </g>
          )}
          <Puf a={a} de={M.nada + 0.08} pts={[[nx - 60, ny], [nx + 60, ny + 10], [nx, ny - 40]]} r={46} />
          <Brilhos a={a} pts={a > M.nada + 0.15 && a < M.nada + 0.9 ? [[nx - 90, ny - 30, 22], [nx + 80, ny - 60, 18], [nx + 10, ny + 40, 16]] : []} />
        </S_>
      );
    },
    hud: () => <H><FP46 /></H>,
  },

  // 4 · "Apresentem tudo a Deus em oração," — conta, celular, coração e remédio saem da carta e sobem em fila para a luz
  {
    de: M.apresentem - 0.1, cam: (a) => camEntre(a, M.apresentem - 0.1, M.oracao + 0.7, [1.0, 960, 540], [1.06, 1010, 520]),
    cena: (a) => {
      const kR = ir(a, M.apresentem - 0.05, M.apresentem + 0.4, 0, 1);
      const flare = Math.exp(-4 * Math.max(0, a - M.oracao)) * (a > M.oracao ? 1 : 0);
      return (
        <S_ tinta={false}>
          <Carta a={a} />
          <g transform={`translate(${RAIO[0]} ${RAIO[1]})`}><RaioLuz id="r4b" a={a} k={kR} w={380 + 140 * flare} h={860} topo={190} /><RaioLuz id="r4b2" a={a + 1} k={kR * 0.6} w={240} h={860} topo={120} /></g>
          <Brilho cx={RAIO[0]} cy={RAIO[1] - 300} rx={360 + 200 * flare} ry={560} cor="#fff6d6" op={0.35 + 0.4 * flare} />
          <Fila a={a} />
          <Brilhos a={a} pts={a > M.deus ? [[1380, 260, 20], [1560, 330, 24], [1450, 470, 16]] : []} />
        </S_>
      );
    },
    hud: () => <H><FP46 /></H>,
  },

  // 5 · "e a paz de Deus guardará a mente de vocês." — fechado no Paulo: luz dourada desce e envolve a cabeça; o anel se fecha
  {
    de: M.paz - 0.3, cam: (a) => camEntre(a, M.paz - 0.3, M.voces + 0.9, CLOSE_P, CLOSE_P2),
    cena: (a) => {
      const luz = ir(a, M.paz - 0.05, M.paz + 0.6, 0, 1);
      const fecha = ir(a, M.guardara, M.guardara + 0.45, 0, 1, ease);
      const olha = ir(a, M.paz - 0.1, M.paz + 0.25, 0, 1, Easing.out(Easing.back(1.5)));
      const sereno = a > M.mente;
      return (
        <Cela a={a} bg="blur(2px)" luz={luz}
          paulo={{ pose: "escreve", escreve: olha > 0.5 ? 1 : 0.5, expr: sereno ? "sorri" : olha > 0.5 ? "espanto" : "calmo", incl: 5 - 12 * olha + (sereno ? 4 : 0), vira: sereno ? 0 : -0.15 * olha }}
          frente={<AuraCabeca a={a} c={[ROSTO_P[0], ROSTO_P[1] + 6]} r={124} k={luz * 0.7} fecha={fecha} />} />
      );
    },
    hud: () => <H><FP46 /></H>,
  },

  // 6 · "E ele escreveu isso preso," — REVELAÇÃO: a câmera recua e mostra a corrente até o soldado; "preso" = CLANC (hit-stop)
  {
    de: T.I3c - 0.1,
    cam: (a) => {
      const t0 = M.isso + 0.06, t1 = M.preso - 0.03;
      if (a < t0) return camEntre(a, T.I3c - 0.1, t0, CLOSE_P2, [2.62, 712, 470], Easing.inOut(Easing.quad));
      if (a < t1) return camEntre(a, t0, t1, [2.62, 712, 470], [1.0, 960, 540], Easing.inOut(Easing.cubic));
      return camEntre(a, M.preso, M.soldado, [1.0, 960, 540], [1.05, 980, 560]);
    },
    cena: (a) => {
      const P = M.preso, ac = congela(a, [P], 4), dt = ac - P;
      const folga = dt < 0 ? 96 : 30 + 66 * (1 - Math.exp(-5 * dt)) - 22 * Math.exp(-4 * dt) * Math.cos(dt * 16);
      const bal = balanco(ac, [P], 0.9, 1.4, 2.2);
      const olhaC = ir(ac, P + 0.1, P + 0.4, 0, 1), olhaS = ir(ac, M.vigiado - 0.05, M.vigiado + 0.25, 0, 1);
      const meio: Pt = [(pulsoP(ac)[0] + pulsoS(ac)[0]) / 2, Math.max(pulsoP(ac)[1], pulsoS(ac)[1]) + 40];
      return (
        <Cela a={ac} bg={a < P - 0.2 ? "blur(2px)" : undefined} folga={folga} balanco={bal}
          paulo={{ pose: "escreve", escreve: a < P ? 0.5 : 1, expr: a < P ? "sorri" : olhaS > 0.5 ? "calmo" : "espanto", incl: a < P ? 0 : 10 * olhaC * (1 - olhaS), vira: -0.35 * olhaC * (1 - olhaS) + 0.55 * olhaS }}
          soldado={{ pose: "guarda", expr: "firme" }}
          frente={<>
            <Impacto a={a} de={P} x={pulsoP(ac)[0]} y={pulsoP(ac)[1]} r={70} n={9} />
            <Impacto a={a} de={P} x={pulsoS(ac)[0]} y={pulsoS(ac)[1]} r={70} n={9} />
            <QuadroImpacto a={a} t={P} x={meio[0]} y={meio[1] - 30} r={170} />
            <Brilhos a={a} pts={a > P + 0.15 && a < P + 1 ? [[pulsoP(ac)[0] - 10, pulsoP(ac)[1] - 30, 16], [pulsoS(ac)[0] + 10, pulsoS(ac)[1] - 30, 16]] : []} />
          </>} />
      );
    },
    tremor: (a) => tremor(a, [M.preso], 18, 0.45),
    hud: () => (
      <H>
        {ET("PRESO", M.preso + 0.02, 1010, 520, 100, -5, COR.verm)}
        <Carimbo4 texto="FP 1:13" de={M.preso + 0.1} x={1745} y={928} s={0.72} />
        <Carimbo4 texto="AT 28:16" de={M.vigiado} x={1736} y={1012} s={0.72} />
      </H>
    ),
  },

  // 7 · "…vigiado por um soldado." — o soldado boceja de guarda e pisca
  {
    de: M.soldado - 0.15, cam: (a) => camEntre(a, M.soldado - 0.15, T.I3d, [1.78, 1310, 520], [1.9, 1318, 506]),
    cena: (a) => {
      const kb = ir(a, M.soldado - 0.05, M.soldado + 0.2, 0, 1) * (1 - ir(a, M.soldado + 0.55, M.soldado + 0.75, 0, 1));
      const boc = kb > 0.05;
      const [sx, sy] = [SOL.x + 2, SOL.y - 270 * SOL.s];
      return (
        <Cela a={a} soldado={{ pose: "guarda", expr: boc ? "olhos-fechados" : "firme", piscar: boc ? true : a > M.soldado + 0.8 && a < M.soldado + 0.92 }} paulo={{ pose: "escreve", escreve: 0.5, vira: 0.3 }}
          frente={boc ? (
            <g filter="url(#t2)">
              <ellipse cx={sx} cy={sy + 4 * kb} rx={11 + 5 * kb} ry={6 + 16 * kb} fill="#5a2a22" stroke={COR.tinta} strokeWidth={4} />
              <ellipse cx={sx} cy={sy + 12 * kb} rx={7 * kb} ry={5 * kb} fill="#e0705f" />
              <text x={sx + 95} y={sy - 110 - 20 * kb} fontFamily={FONTE.mao} fontSize={50} fill={COR.tinta} opacity={kb} transform={`rotate(-8 ${sx + 95} ${sy - 110})`}>ahhh…</text>
            </g>
          ) : null} />
      );
    },
    hud: () => (
      <H>
        <Carimbo4 texto="FP 1:13" de={0} x={1745} y={928} s={0.72} />
        <Carimbo4 texto="AT 28:16" de={0} x={1736} y={1012} s={0.72} />
      </H>
    ),
  },

  // 8 · "Guardar, ali, é palavra de soldado." — GUARDARÁ sai da carta e cresce; (phroureō = montar guarda); escudo e lança batem
  {
    de: T.I3d - 0.1, cam: (a) => camEntre(a, T.I3d - 0.1, M.fora, [1.0, 960, 540], [1.06, 960, 520]),
    cena: (a) => {
      const G = M.guardar;
      const p0 = posLetra(pg(a), 3, 16);
      const k = ir(a, G - 0.05, G + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      const kp = ir(a, G - 0.05, G + 0.4, 0, 1, Easing.inOut(Easing.quad));
      const x = p0[0] + 150 + (960 - p0[0] - 150) * kp, y = p0[1] + (440 - p0[1]) * kp - 120 * Math.sin(Math.PI * kp);
      const fs = 70 + 150 * k;
      const sentido = ir(a, M.palavra - 0.05, M.palavra + 0.12, 0, 1) * (1 - ir(a, M.palavra + 0.12, M.palavra + 0.45, 0, 1));
      const S = M.soldadoD;
      const [ex, ey] = arco(a, S - 0.28, S, [-200, 620], [300, 470], 120, Easing.in(Easing.quad));
      const ly = ir(a, S - 0.22, S + 0.02, -700, 0, Easing.in(Easing.quad));
      const ssL = amassa(a, [S + 0.02], 0.12, 0.3), ssE = amassa(a, [S], 0.14, 0.3);
      const kSub = pk(a, M.ali - 0.05, 0.4);
      const kCr = pk(a, M.palavra, 0.35);
      return (
        <>
          <S_ tinta={false}>
            <g filter="url(#blur4)"><Carta a={a} mao={false} linhas={LINHAS("transparent")} /></g>
            <defs><filter id="blur4" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={5} /></filter></defs>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#1e1512" opacity={0.42 * kp} />
            <Brilho cx={960} cy={440} rx={900} ry={420} cor="#fff1c4" op={0.5 * kp} />
            {/* a palavra */}
            <g transform={`translate(${x} ${y}) scale(1 ${1 + 0.14 * sentido})`}>
              {kCr > 0 && (
                <g transform={`translate(0 ${-fs * 0.3}) scale(${kCr})`} filter="url(#t2)">
                  <path d="M-70 -150 C-60 -240 60 -240 70 -150 C40 -164 -40 -164 -70 -150 Z" fill="#c8372d" stroke="#3b2416" strokeWidth={6} strokeLinejoin="round" />
                  <path d="M-46 -160 L-50 -200 M-22 -166 L-22 -214 M0 -167 L0 -220 M22 -166 L22 -214 M46 -160 L50 -200" stroke="#3b2416" strokeWidth={4} opacity={0.45} />
                  <path d="M-130 -20 C-136 -110 -70 -160 0 -160 C70 -160 136 -110 130 -20 Z" fill="#bdb8ae" stroke="#3b2416" strokeWidth={6} strokeLinejoin="round" />
                  <path d="M-70 -128 C-40 -144 30 -146 60 -132" stroke="#e6e2da" strokeWidth={9} strokeLinecap="round" fill="none" />
                  <path d="M-150 -26 C-60 -48 60 -48 150 -26 L146 0 C60 -20 -60 -20 -146 0 Z" fill="#d9a75a" stroke="#3b2416" strokeWidth={6} strokeLinejoin="round" />
                </g>
              )}
              <text x={0} y={fs * 0.34} textAnchor="middle" fontFamily={k < 0.15 ? FONTE.mao : FONTE.titulo} fontSize={fs} fill="#edbd4f" stroke={COR.tinta} strokeWidth={4 + 6 * k} paintOrder="stroke" letterSpacing={2 + 6 * k}>
                {k < 0.15 ? "guardará" : "GUARDARÁ"}
              </text>
            </g>
            {kSub > 0 && (
              <g transform={`translate(960 640) scale(${kSub}) rotate(-1.5)`}>
                <path d="M-430 -46 L430 -52 L436 44 L-426 50 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={5} strokeLinejoin="round" />
                <text x={0} y={22} textAnchor="middle" fontFamily={FONTE.mao} fontSize={62} fill={COR.tinta}>(phroureō = <tspan fill={COR.verm}>montar guarda</tspan>)</text>
              </g>
            )}
            {a > S - 0.28 && <g transform={`translate(${ex} ${ey}) rotate(${-8 + 20 * (1 - c01((a - S + 0.28) / 0.28))})`} filter="url(#t2)"><SS s={ssE}><g transform="scale(1.55)"><Escudo /></g></SS></g>}
            {a > S - 0.22 && <g transform={`translate(1560 ${860 + ly})`} filter="url(#t2)"><SS s={ssL}><g transform="scale(1.25)"><Lanca h={520} brilho={ir(a, S, S + 0.2, 0, 1) * (1 - ir(a, S + 0.4, S + 0.8, 0, 1))} /></g></SS></g>}
            <Impacto a={a} de={S} x={370} y={470} r={150} n={10} />
            <Poeira a={a} de={S + 0.02} x={1560} y={860} s={1.2} />
            <Brilhos a={a} pts={a > S + 0.1 ? [[640, 300, 20], [1290, 300, 24], [1500, 220, 18]] : []} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.soldadoD], 10, 0.3),
  },

  // 9 · "Fora, um soldado guardava Paulo." — o soldado de sentinela na porta da cela, lança firme (composição espelhada com o 10)
  {
    de: M.fora - 0.1, cam: (a) => camEntre(a, M.fora - 0.1, M.dentro, [1.0, 960, 540], [1.05, 1040, 560]),
    cena: (a) => {
      const bate = [M.fora + 0.08, M.guardava + 0.05];
      const hop = bate.reduce((s, t, i) => s + (i ? 0.6 : 1) * (a > t - 0.25 && a < t ? Math.sin(Math.PI * (a - t + 0.25) / 0.25) * 22 : 0), 0);
      const ss = amassa(a, bate, 0.06, 0.3);
      const [px, py] = ESPELHO.pe, s = ESPELHO.solS;
      const pul: Pt = [px + (-72) * s, py + (-120) * s];
      const bal = balanco(a, [M.pauloD], 1, 1.5, 2.5);
      return (
        <S_ tinta={false}>
          <PortaFora a={a} />
          <g transform={`translate(${px} ${py - hop * 0.4}) scale(${s})`} filter="url(#t2)">
            <SS s={[ss[0] * (1 - 0.003 * Math.sin(a * 1.8)), ss[1] * (1 + 0.008 * Math.sin(a * 1.8))]}><Soldado id="s4f" pose="guarda" a={a} algema piscar={pisca(a, 5) || (a > M.soldadoF && a < M.soldadoF + 0.12)} /></SS>
          </g>
          <g filter="url(#t2)"><Corrente de={pul} ate={[-80, 900 + 20 * Math.sin(a * 1.1)]} folga={70} balanco={bal} elo={28} algemas={false} /></g>
          {bate.map((t) => <Impacto key={t} a={a} de={t} x={px + 96 * s} y={py} r={60} n={8} />)}
          {bate.map((t) => <Poeira key={`p${t}`} a={a} de={t} x={px + 96 * s} y={py + 6} s={0.8} />)}
        </S_>
      );
    },
    tremor: (a) => tremor(a, [M.fora + 0.08], 7, 0.25),
    hud: () => <H>{ET("FORA", M.fora, 470, 800, 104, -4)}</H>,
  },

  // 10 · "Dentro, a paz de Deus guardava a mente dele." — a janela abre na cabeça do Paulo, a câmera entra: a sentinela de luz
  //      no portão da mente, no mesmo lugar do soldado; nuvenzinhas de ansiedade tentam entrar e quicam no escudo
  {
    de: M.dentro - 0.1,
    cena: (a) => {
      const k = ir(a, M.dentro - 0.02, M.dentro + 0.3, 0, 1, Easing.out(Easing.back(1.3)));
      const z = a < M.dentro + 0.32 ? 1 : a < M.dentro + 0.75 ? ir(a, M.dentro + 0.32, M.dentro + 0.75, 1, 2.19, Easing.in(Easing.cubic)) : ir(a, M.dentro + 0.75, M.dele + 0.7, 2.19, 2.26);
      const firme = ATAQUES.reduce((s, at) => s + (a >= at.hit ? Math.exp(-6 * (a - at.hit)) : 0), 0);
      return (
        <>
          <S_ tinta={false}>
            <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2c34" />
            <Brilho cx={960} cy={520} rx={900} ry={640} cor="#f3dcb4" op={0.55} />
          </S_>
          <S_ tinta={false}><g filter="url(#t2)"><MenteMergulho a={a} k={k} z={z} ataques={ATAQUES} firme={Math.min(1, firme)} /></g></S_>
        </>
      );
    },
    hud: () => <H>{ET("DENTRO", M.dentro + 0.25, 470, 800, 104, -4)}</H>,
  },

  // 11 · "Não é paz porque o problema sumiu." — a corrente some num puf… e volta: CLANC (X: não!)
  {
    de: T.I3e - 0.1, cam: (a) => camEntre(a, T.I3e - 0.1, M.paz2, [1.22, 930, 610], [1.3, 920, 620]),
    cena: (a) => {
      const SOME = M.problema + 0.05, VOLTA = M.sumiu + 0.42;
      const ac = congela(a, [VOLTA], 4), dt = ac - VOLTA;
      const sumida = a >= SOME && a < VOLTA;
      const folga = dt < 0 ? 96 : 34 + 62 * (1 - Math.exp(-5 * dt)) - 18 * Math.exp(-4 * dt) * Math.cos(dt * 16);
      const espanto = sumida && a > SOME + 0.1;
      const pp = pulsoP(ac), ps = pulsoS(ac);
      const pts: Pt[] = [pp, ps, [(pp[0] + ps[0]) / 2, Math.max(pp[1], ps[1]) + 60], [(pp[0] * 3 + ps[0]) / 4, pp[1] + 60], [(pp[0] + ps[0] * 3) / 4, ps[1] + 60]];
      return (
        <Cela a={ac} corrente={sumida ? 0 : 1} folga={folga} balanco={balanco(ac, [VOLTA], 0.9, 1.4, 2.2)}
          paulo={{ pose: "escreve", escreve: espanto ? 1 : 0.5, expr: espanto ? "espanto" : a > VOLTA ? "sorri" : "calmo", vira: espanto ? -0.35 : 0, incl: espanto ? 8 : 0 }}
          soldado={{ pose: "guarda", expr: espanto ? "espanto" : "firme" }}
          frente={<>
            <Puf a={a} de={SOME} pts={pts} r={40} />
            <Puf a={a} de={VOLTA - 0.05} pts={pts} r={34} dur={0.4} />
            <Impacto a={a} de={VOLTA} x={pp[0]} y={pp[1]} r={70} n={9} />
            <Impacto a={a} de={VOLTA} x={ps[0]} y={ps[1]} r={70} n={9} />
            <QuadroImpacto a={a} t={VOLTA} x={pts[2][0]} y={pts[2][1] - 40} r={150} />
            <Brilhos a={a} pts={sumida && a > SOME + 0.2 ? [[pp[0] - 40, pp[1] - 70, 18], [ps[0] + 30, ps[1] - 80, 16]] : []} />
          </>} />
      );
    },
    tremor: (a) => tremor(a, [M.sumiu + 0.42], 15, 0.4),
    hud: (a) => {
      const VOLTA = M.sumiu + 0.42;
      return (
        <H>
          {a < M.paz2 && ET("SUMIU?", M.sumiu - 0.02, 1080, 400, 88, 4)}
          <Xis a={a} de={VOLTA + 0.08} cx={1080} cy={398} tam={190} sw={18} />
          {a > VOLTA + 0.3 && ET("NÃO!", VOLTA + 0.3, 1320, 300, 64, -6, COR.verm)}
        </H>
      );
    },
  },

  // 12 · "É paz com o problema ainda na mesa." — Paulo sorri escrevendo, corrente no pulso, a pilha de problemas cai na mesa,
  //      luz dourada calma; o soldado espia a carta, curioso
  {
    de: M.paz2 - 0.1, cam: (a) => camEntre(a, M.paz2 - 0.1, M.mesa + 1.0, [1.14, 960, 570], [1.22, 930, 590]),
    cena: (a) => {
      const espia = ir(a, M.ainda - 0.1, M.ainda + 0.35, 0, 1, Easing.out(Easing.back(1.4)));
      const calma = ir(a, M.mesa - 0.4, M.mesa + 0.5, 0.15, 1);
      return (
        <Cela a={a} calma={calma} pilhaEm={M.problema2 + 0.12}
          paulo={{ pose: "escreve", expr: "sorri", escreve: 0.5, incl: 4 }}
          soldado={espia > 0.4 ? { pose: "espia", dx: -70 * espia, rot: -5 * espia } : { pose: "guarda" }}
          frente={<>
            <Poeira a={a} de={M.problema2 + 0.12} x={1030} y={706} s={1} />
            <AuraCabeca a={a} c={[ROSTO_P[0], ROSTO_P[1] + 6]} r={124} k={0.5 * calma} />
            <Brilhos a={a} pts={a > M.mesa ? [[560, 420, 18], [860, 380, 22], [640, 300, 14], [1010, 560, 16]] : []} />
          </>} />
      );
    },
  },
];

/** frases da faixa de apoio desta parte (≤ 38 caracteres, *destaque*) */
export const APOIO_4: Ap[] = [
  { t: T.I3a, txt: "3: *ENTREGA*" },
  { t: M.nao - 0.05, txt: "NÃO ANDEM *ANSIOSOS* POR NADA" },
  { t: M.apresentem - 0.05, txt: "*APRESENTEM TUDO* EM ORAÇÃO" },
  { t: M.paz - 0.3, txt: "A PAZ DE DEUS *GUARDARÁ*" },
  { t: T.I3c - 0.05, txt: "ELE ESCREVEU ISSO *PRESO*" },
  { t: T.I3d - 0.05, txt: "GUARDAR = *PALAVRA DE SOLDADO*" },
  { t: M.fora - 0.05, txt: "FORA: UM *SOLDADO*" },
  { t: M.dentro - 0.05, txt: "DENTRO: A *PAZ DE DEUS*" },
  { t: T.I3e - 0.05, txt: "NÃO PORQUE O PROBLEMA *SUMIU*" },
  { t: M.e2 - 0.05, txt: "PAZ COM O PROBLEMA *NA MESA*" },
];

/** o item 3 acende quando a frase fecha ("…ainda na MESA") */
export const ACENDE4: number[] = [M.mesa + 0.2];

/** marcas (para lista de sons e stills) */
export const M4_18 = M;
void [Lanca, mola];
