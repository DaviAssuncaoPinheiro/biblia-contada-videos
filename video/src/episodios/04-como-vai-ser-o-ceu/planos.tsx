// Planos do ep. 4 (decupagem em claude/roteiro-04-como-vai-ser-o-ceu.md). Cada plano começa num tempo (s) ancorado na
// narração; `cena` vai dentro da câmera, `hud` fica parado por cima (carimbos, etiquetas, notas).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, Etiqueta, Nota, XErrado } from "../../estilo/tintaPapel";
import { DISCIPULO, ELIAS, JESUS, JOAO, Lobo, MOISES, Ovelha, Pessoa, Pt } from "../../estilo/personagens";
import { Nuvem, Raios } from "../../estilo/pecas";
import { Harpa, RECIFE, SP, ESC, Estacao } from "./cenas";
import {
  Aureola, BarraOuro, Bengala, Brilhos, CarimboGrande, Carta, Cam3, Chama, Em, F, IconeHospital, IconeMala, IconeTumulo, Impacto, Lua,
  MaoAberta, Martelo, Notas, Papelzinho, Peixe, Poeira, Risco, S, Sol, T_, Uvas, Vara, Xis, camEntre, ir, linear, mola, passo, pisca, q,
} from "./kit";
import { T, fala, palavra as w } from "./tempos";

export type Plano = {
  de: number; nome: string; virada?: boolean;
  cam?: (a: number, de: number, ate: number) => Cam3;
  tremor?: (a: number) => [number, number];
  cena: (a: number) => React.ReactNode;
  hud?: (a: number) => React.ReactNode;
};
const push = (z0: number, z1: number, x0 = 960, y0 = 540, x1 = x0, y1 = y0) => (a: number, de: number, ate: number) => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1]);
const H: React.FC<{ children: React.ReactNode }> = ({ children }) => <S tinta={false}>{children}</S>;
const CB = (texto: string, t: number) => <Carimbo texto={texto} de={q(t)} />;
const ET = (texto: string, t: number, x: number, y: number, tam = 56, rot = -2, cor?: string) => <Etiqueta texto={texto} de={q(t)} x={x} y={y} tam={tam} rot={rot} cor={cor} />;
const lerpPt = (a: number, t0: number, t1: number, p0: Pt, p1: Pt): Pt => [ir(a, t0, t1, p0[0], p1[0]), ir(a, t0, t1, p0[1], p1[1])];
const caiEm = (x: number) => x * x; // queda acelerando

// ================================================================ cenas reaproveitadas
/** ovelha de túnica, entediada, numa nuvem com harpa (a ideia errada de céu) */
const cenaHarpa = (a: number, bocejo?: [number, number]) => {
  const boceja = bocejo && a >= bocejo[0] && a < bocejo[1];
  const dedilha = Math.sin(a * 5) * 6;
  return (
    <>
      <F n="nuvemHarpa" />
      <S>
        <Em x={960} y={985} s={1.15}>
          <Ovelha id="oh" roupa="tunica" expr={boceja ? "boquiaberta" : "tedio"} piscar={boceja || pisca(a, 1)} olho={[-3, 2]}
            maoD={[74, -96]} maoE={[-40 + dedilha, -110]} objD={<g transform="translate(-6 10)"><Harpa s={0.85} /></g>} />
          <Aureola y={-262} />
        </Em>
        <Nuvem id="p3n" x0={760} x1={1170} yb={1010} alt={86} seed={27} />
      </S>
    </>
  );
};
/** céu com a cidade descendo, nuvens e morro (o quadro de teste aprovado) */
const cenaCidade = (a: number, desce: [number, number, number], filhos?: React.ReactNode) => (
  <>
    <F n="ceu" />
    <F n="cidade" style={{ transform: `translateY(${ir(a, desce[0], desce[1], desce[2], 0)}px)` }} />
    <F n="nuvensBase" />
    <F n="morro" />
    {filhos}
  </>
);
/** Moisés em silhueta no monte (plano do "não" e do "sim") */
const cenaSinai = () => (
  <>
    <F n="sinai" />
    <S><Em x={1110} y={318} s={0.42}><Pessoa id="mosil" {...MOISES} silhueta={T_} maoD={[90, -360]} maoE={[-100, -150]} /></Em></S>
  </>
);
const discipulos = (a: number, medo: number, ids: [number, number, number, number][]) =>
  ids.map(([i, x, y, s], k) => {
    const encolhe = medo > 0 ? 1 - 0.05 * medo : 1;
    const treme = medo > 0 ? Math.sin(a * 40 + k) * 2.5 * medo : 0;
    return (
      <g key={k} transform={`translate(${x + treme} ${y}) scale(${s} ${s * encolhe})`}>
        <Pessoa id={`dis${i}${k}`} {...DISCIPULO(i)} expr={medo > 0.5 ? "medo" : "calmo"} piscar={pisca(a, k + 3)} olho={[x < 960 ? 6 : -6, 0]}
          maoE={medo > 0.5 ? [-60, -280] : [-70, -110]} maoD={medo > 0.5 ? [60, -280] : [70, -110]} />
      </g>
    );
  });

// ================================================================ PLANOS
const w1 = (b: string, p: string, n = 1) => w(b, p, n);

export const PLANOS: Plano[] = [
  // ---------------------------------------------------------- ABERTURA
  {
    de: 0, nome: "01 ovelha olha pra cima", cam: push(1, 1.08, 960, 540, 960, 520),
    cena: (a) => (
      <>
        <F n="ceu" />
        <S>
          <Em x={960} y={1235} s={2.3}>
            <Ovelha id="o1" expr="boquiaberta" olho={[2, -8]} piscar={pisca(a, 2)} maoE={[-104, -150]} maoD={[104, -150]} reacao />
          </Em>
        </S>
      </>
    ),
    hud: () => <H>{ET("O CÉU VEM ATÉ AQUI", -0.6, 960, 160, 76, -3)}</H>,
  },
  {
    de: 2.25, nome: "02 cidade desce", cam: push(1.12, 1.0, 1120, 460, 960, 540),
    cena: (a) => cenaCidade(a, [2.25, 5.6, -240], (
      <S><Em x={300} y={826} s={0.78}><Ovelha id="o2" expr="boquiaberta" olho={[8, -7]} piscar={pisca(a, 4)} maoE={[-80, -150]} maoD={[96, -170]} reacao /></Em></S>
    )),
    hud: () => <H>{CB("AP 21:2", w1("H1", "Apocalipse"))}</H>,
  },
  {
    de: 5.55, nome: "03 nuvem e harpa", cam: (a, de) => camEntre(a, de, 12.85, [1.12, 860, 560], [1.12, 1060, 560], linear),
    cena: (a) => cenaHarpa(a, [w1("H2", "sempre.") - 0.1, w1("H2", "Esquece.") + 0.2]),
  },
  {
    de: w1("H2", "Esquece.") - 0.2, nome: "04 esquece", cam: () => [1.32, 960, 640],
    cena: (a) => cenaHarpa(a, [0, w1("H2", "Esquece.") + 0.25]),
    hud: () => <H><XErrado cx={960} cy={520} tam={520} de={q(w1("H2", "Esquece."))} /></H>,
  },
  {
    de: w1("H2", "A") - 0.12, nome: "05 rolo", cam: push(1.0, 1.06, 960, 520),
    cena: (a) => {
      const p = ir(a, w1("H2", "A") - 0.1, w1("H2", "A") + 0.55, 50, 0, Easing.out(Easing.cubic));
      return <F n="rolo" style={{ clipPath: `inset(0 ${p}% 0 ${p}%)` }} />;
    },
    hud: () => <H>{ET("APOCALIPSE 21–22", w1("H2", "jeito"), 960, 1010, 54, -2)}</H>,
  },
  {
    de: T.H3 - 0.1, nome: "06 cinco coisas", cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const sobe = mola(a, w1("H3", "cinco") - 0.15);
      const mao: Pt = [70 + 60 * sobe, -110 - 300 * sobe];
      return (
        <>
          <F n="campo" />
          <S>
            <Em x={700} y={1010} s={1.25}><Pessoa id="j6" {...JESUS} expr="sorriso" piscar={pisca(a, 1)} olho={[4, 0]} maoD={mao} objD={sobe > 0.6 ? <MaoAberta s={1.05} /> : undefined} /></Em>
            <Em x={1200} y={1000} s={1.1}><Ovelha id="o6" expr="surpresa" olho={[-7, -4]} piscar={pisca(a, 5)} maoE={[-90, -120]} /></Em>
          </S>
        </>
      );
    },
    hud: () => <H><Nota x={930} y={330} grande="5" pequena="coisas" de={q(w1("H3", "cinco"))} /></H>,
  },
  {
    de: w1("H3", "quinta,") - 0.05, nome: "07 moisés ouviu não", cam: push(1.25, 1.15, 1100, 380, 1100, 420),
    cena: () => cenaSinai(),
    hud: (a) => <H><CarimboGrande texto="NÃO" a={a} de={w1("H3", "não.")} x={960} y={600} /></H>,
  },
  {
    de: T.H4 - 0.15, nome: "08 pista lâmpada", cam: (a, de, ate) => camEntre(a, de, ate, [1.0, 960, 560], [1.55, 940, 600], Easing.in(Easing.quad)),
    cena: (a) => <><F n="lamparina" /><S><Em x={940} y={672} s={1.15 + 0.15 * mola(a, w1("H4", "sol."))}><Chama a={a} /></Em></S></>,
    hud: () => <H>{ET("PISTA: A LÂMPADA", w1("H4", "lâmpada"), 960, 160, 64, -3)}</H>,
  },

  // ---------------------------------------------------------- 1 · NÃO É NUVEM, É TERRA
  {
    de: T.I1a - 0.15, nome: "09 item 1 campo", virada: true, cam: push(1.05, 1.0, 960, 560),
    cena: (a) => {
      const chega = w1("I1a", "terra.");
      const x = ir(a, T.I1a, chega, 1560, 1080, linear);
      const pisou = mola(a, chega, { damping: 9, stiffness: 200 });
      return (
        <>
          <F n="campo" />
          <S>
            <Em x={680} y={1010} s={1.2}><Pessoa id="j9" {...JESUS} expr="sorriso" piscar={pisca(a, 2)} olho={[6, 2]} maoD={[150, -130]} dedoD /></Em>
            <Em x={x} y={1000} s={1.05}><Ovelha id="o9" expr={a < chega ? "fala" : "ri"} boca={a < chega ? 0.3 : undefined} piscar={pisca(a, 3)} pulo={a < chega ? passo(a) * 16 : 30 * (1 - pisou)} maoE={[-90, -80 - passo(a) * 20]} /></Em>
            <Poeira a={a} de={chega + 0.05} x={1080} y={1000} />
          </S>
          <H><Xis a={a} de={w1("I1a", "nuvem.")} cx={980} cy={160} tam={150} /></H>
        </>
      );
    },
  },
  {
    de: T.I1b - 0.12, nome: "10 joão em patmos", cam: push(1.0, 1.3, 960, 600, 960, 640),
    cena: (a) => (
      <>
        <F n="patmos" />
        <S>
          <Raios cx={960} cy={-80} de={40} ate={140} n={40} r0={200} r1={700} op={0.35 + 0.15 * Math.sin(a * 2)} achata={1} />
          <Em x={960} y={872} s={0.78}><Pessoa id="jo10" {...JOAO} expr={a > w1("I1b", "novo") ? "espanto" : "calmo"} olho={[0, -9]} piscar={pisca(a, 6)} maoD={[70, -170]} objD={<g transform="translate(14 10) rotate(-10)"><Papelzinho /></g>} /></Em>
        </S>
      </>
    ),
    hud: () => <H>{CB("AP 21:1", w1("I1b", "viu"))}</H>,
  },
  {
    de: w1("I1b", "E", 2) - 0.1, nome: "11 criação libertada", cam: () => [1.02, 960, 540],
    cena: (a) => {
      const t0 = w1("I1b", "libertada.") - 0.3;
      const x = ir(a, t0, t0 + 1.5, -150, 2150, Easing.inOut(Easing.quad));
      return (
        <>
          <F n="campoCinza" />
          <F n="campo" style={{ clipPath: `polygon(0 0, ${x + 90}px 0, ${x - 90}px 100%, 0 100%)` }} />
          <S><path d={`M${x + 90} -10 C${x + 60} 300 ${x - 20} 500 ${x - 30} 700 S${x - 80} 1000 ${x - 92} 1100`} stroke={COR.salvia2} strokeWidth={10} fill="none" opacity={a > t0 && a < t0 + 1.5 ? 0.8 : 0} /></S>
        </>
      );
    },
    hud: () => <H>{CB("RM 8:21", w1("I1b", "Paulo"))}</H>,
  },
  {
    de: w1("I1b", "Não") - 0.1, nome: "12 abraça o globo", cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="globo" />
        <S>
          <Em x={1110} y={1010} s={1.1}><Ovelha id="o12" expr="doce" piscar={a > w1("I1b", "este") || pisca(a, 7)} maoE={[-132, -150]} maoD={[132, -150]} /></Em>
          {a > w1("I1b", "refeito.") && <Brilhos a={a} pts={[[760, 360, 26], [1180, 420, 20], [880, 760, 22], [1100, 640, 16]]} />}
        </S>
      </>
    ),
    hud: () => <H>{ET("ESTE MUNDO, REFEITO", w1("I1b", "refeito."), 700, 980, 60, -2)}</H>,
  },
  {
    de: T.I1c - 0.12, nome: "13 constrói casa", cam: push(1.0, 1.1, 1100, 600, 1250, 620),
    cena: (a) => {
      const batidas = [w1("I1c", "construir"), w1("I1c", "casa"), w1("I1c", "morar"), w1("I1c", "nela.")];
      const bate = batidas.map((h) => (a >= h - 0.12 && a < h + 0.2 ? ir(a, h - 0.12, h, 0, 1, linear) * (1 - ir(a, h, h + 0.2, 0, 1)) : 0)).reduce((x, y) => Math.max(x, y), 0);
      return (
        <>
          <F n="campoCasa" />
          <S>
            <Em x={1660} y={935} s={0.92}>
              <Pessoa id="j13" {...JESUS} expr="sorriso" olho={[-6, -2]} piscar={pisca(a, 4)} maoE={[-130, -410]} maoD={[80, -410]} />
              <path d="M-300 -440 L160 -446 L162 -414 L-298 -408 Z" fill="#b98a55" stroke={T_} strokeWidth={5} strokeLinejoin="round" />
            </Em>
            <Em x={1110} y={950} s={0.85}><Ovelha id="o13" expr={bate > 0.5 ? "nervosa" : "feliz"} piscar={pisca(a, 8)} olho={[6, 0]} maoD={[110, -150 + bate * 40]} objD={<Martelo rot={-70 + 95 * bate} />} /></Em>
            {batidas.map((h, i) => <Impacto key={i} a={a} de={h} x={1210} y={830} r={40} />)}
          </S>
        </>
      );
    },
    hud: () => <H>{CB("IS 65:21", w1("I1c", "Isaías"))}</H>,
  },
  {
    de: w1("I1c", "Plantar") - 0.1, nome: "14 come uva", cam: push(1.7, 1.8, 560, 760, 560, 790),
    cena: (a) => {
      const come = w1("I1c", "comer");
      const mastiga = a > come ? Math.abs(Math.sin((a - come) * 12)) : 0;
      return (
        <>
          <F n="campoCasa" />
          <S>
            <Em x={560} y={1000} s={0.9}>
              <Ovelha id="o14" expr={a > come ? "doce" : "feliz"} boca={a > come ? 0.2 + mastiga * 0.5 : undefined} piscar={a > come + 0.3 && a < come + 0.9}
                maoD={a > come - 0.3 ? [96, -150] : [90, -90]} objD={<g transform="translate(10 -6)"><Uvas s={1.1} comidas={a > come ? Math.min(4, Math.floor((a - come) * 3)) : 0} /></g>} />
              {a > come && <g fill={COR.la} stroke={T_} strokeWidth={3}><ellipse cx={-46} cy={-170} rx={14 + mastiga * 4} ry={11 + mastiga * 3} /><ellipse cx={46} cy={-170} rx={14 + mastiga * 4} ry={11 + mastiga * 3} /></g>}
            </Em>
          </S>
        </>
      );
    },
  },
  {
    de: w1("I1c", "E", 3) - 0.1, nome: "15 lobo e cordeiro", cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const lobo = w1("I1c", "lobo"), juntos = w1("I1c", "comer", 2);
      const xl = ir(a, lobo - 0.4, lobo + 0.6, -260, 720, Easing.out(Easing.quad));
      const paz = a > juntos;
      return (
        <>
          <F n="campo" />
          <S>
            <Em x={xl} y={1010} s={1.1}><Lobo id="lb15" expr={paz ? "come" : "serio"} olho={[6, 0]} /></Em>
            <Em x={1200} y={1010} s={1.05}>
              <Ovelha id="o15" expr={paz ? "ri" : a > lobo ? "nervosa" : "feliz"} suor={!paz && a > lobo} piscar={pisca(a, 9)} olho={[-6, 0]}
                maoE={paz ? [-150, -140] : [-80, -90]} objE={paz ? <g transform="translate(-14 -6)"><Uvas s={1.15} /></g> : undefined}
                maoD={paz ? [80, -100] : [70, -150]} objD={paz ? undefined : <g transform="translate(0 -6)"><Uvas s={1.0} /></g>} />
            </Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("IS 65:25", w1("I1c", "lobo"))}</H>,
  },
  {
    de: T.I1d - 0.1, nome: "16 viver (3 quadrinhos)", cam: () => [1, 960, 540],
    cena: (a) => {
      const P = [
        { x: 70, y: 330, de: T.I1d, f: "campo", rot: -2 },
        { x: 680, y: 300, de: w1("I1d", "parado.") - 0.1, f: "campoLago", rot: 1.5 },
        { x: 1290, y: 340, de: w1("I1d", "viver"), f: "campoCasa", rot: -1.5 },
      ];
      const k = 560 / 1920;
      return (
        <>
          {P.map((p, i) => {
            const m = mola(a, p.de);
            if (m <= 0) return null;
            return (
              <div key={i} style={{ position: "absolute", left: p.x, top: p.y, width: 560, height: 315, overflow: "hidden", transform: `rotate(${p.rot}deg) scale(${0.7 + 0.3 * m})`, opacity: Math.min(1, m * 2), border: `6px solid ${T_}`, boxSizing: "content-box" }}>
                <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${k})`, transformOrigin: "0 0" }}>
                  <F n={p.f} />
                  <S>
                    {i === 0 && <Em x={ir(a, p.de, p.de + 2.2, 500, 1450, linear)} y={1010} s={1.6}><Ovelha id="o16a" expr="ri" pulo={passo(a, 3) * 50} maoE={[-110, -150 + Math.sin(a * 18) * 40]} maoD={[110, -150 - Math.sin(a * 18) * 40]} /></Em>}
                    {i === 1 && <Em x={300} y={980} s={1.5}><Ovelha id="o16b" expr="doce" piscar={pisca(a, 2)} maoD={[90, -120]} objD={<Vara a={a} />} /></Em>}
                    {i === 2 && (
                      <g>
                        <Em x={560} y={1040} s={1.25}><Pessoa id="d16a" {...DISCIPULO(3)} expr="fala" boca={0.3 + 0.4 * Math.abs(Math.sin(a * 6))} maoE={[-90, -260]} maoD={[90, -260]} /></Em>
                        <Em x={1380} y={1040} s={1.25}><Pessoa id="d16b" {...DISCIPULO(0)} expr="fala" boca={0.3 + 0.4 * Math.abs(Math.sin(a * 6 + 1))} maoE={[-90, -260]} maoD={[90, -260]} /></Em>
                        <Em x={960} y={1060} s={1.5}><Ovelha id="o16c" expr="ri" maoE={[-120, -170]} maoD={[120, -170]} pulo={passo(a, 2) * 20} /></Em>
                        <Notas a={a} x={900} y={520} />
                      </g>
                    )}
                  </S>
                </div>
              </div>
            );
          })}
        </>
      );
    },
    hud: () => <H>{ET("VIVER, NÃO FLUTUAR", w1("I1d", "viver"), 960, 840, 66, -2)}</H>,
  },
  {
    de: w1("I1d", "do") - 0.1, nome: "17 éden", cam: (a, de, ate) => camEntre(a, de, ate, [1.12, 860, 560], [1.12, 1060, 540], linear),
    cena: (a) => <><F n="eden" /><S><Em x={ir(a, 57, 60.4, 640, 760, linear)} y={960} s={0.62}><Ovelha id="o17" expr="doce" olho={[6, -5]} pulo={passo(a, 1.5) * 10} piscar={pisca(a, 3)} /></Em></S></>,
  },

  // ---------------------------------------------------------- 2 · UMA CIDADE QUE DESCE DO CÉU
  {
    de: T.I2a - 0.15, nome: "18 item 2 cidade (quadro aprovado)", virada: true, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => cenaCidade(a, [T.I2a, w1("I2a", "céu.") + 0.4, -150], (
      <S>
        <Em x={470} y={1012} s={1.3}><Pessoa id="j18" {...JESUS} expr="fala" boca={0.3} piscar={pisca(a, 1)} olho={[6, -3]} maoD={[200, -330]} dedoD /></Em>
        <Em x={790} y={1000} s={1.15}><Ovelha id="o18" expr="surpresa" olho={[7, -7]} piscar={pisca(a, 5)} reacao maoE={[-100, -150]} maoD={[96, -164]} /></Em>
      </S>
    )),
  },
  {
    de: T.I2b - 0.12, nome: "19 nova jerusalém (grua)", cam: (a, de) => camEntre(a, de, de + 2.8, [1.4, 960, 860], [1.04, 960, 480]),
    cena: (a) => (
      <>
        <F n="ceuFundoAlto" />
        <F n="cidadeGrande" />
        <S><Brilhos a={a} pts={[[760, 760, 20], [1180, 800, 22], [960, 920, 18], [640, 600, 14], [1300, 560, 16]]} /></S>
      </>
    ),
    hud: () => <H>{CB("AP 21:16", w1("I2b", "medida:"))}</H>,
  },
  {
    de: w1("I2b", "doze") - 0.15, nome: "20 medida 2.200 km", cam: () => [1.0, 960, 540],
    cena: (a) => {
      const t0 = w1("I2b", "doze");
      const p = ir(a, t0, t0 + 0.9, 0, 1, linear);
      const [x0, y0, x1, y1] = [974, 76, 1350, 216];
      const L = Math.hypot(x1 - x0, y1 - y0);
      return (
        <>
          <F n="ceuFundoAlto" />
          <F n="cidadeGrande" />
          <S>
            <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={COR.verm} strokeWidth={6} strokeDasharray={L} strokeDashoffset={L * (1 - p)} />
            {p > 0.02 && <path d={`M${x0 - 10} ${y0 - 26} L${x0 + 10} ${y0 + 26}`} stroke={COR.verm} strokeWidth={6} />}
            {p > 0.98 && <path d={`M${x1 - 10} ${y1 - 26} L${x1 + 10} ${y1 + 26}`} stroke={COR.verm} strokeWidth={6} />}
          </S>
        </>
      );
    },
    hud: () => (
      <H>
        <Nota x={1390} y={330} grande="12.000 estádios" de={q(w1("I2b", "doze"))} />
        <Nota x={1420} y={500} grande="≈ 2.200 km" pequena="de cada lado" de={q(w1("I2b", "dois"))} />
      </H>
    ),
  },
  {
    de: T.I2c - 0.12, nome: "21 mapa sp-recife", cam: push(1.0, 1.08, 960, 540, 1080, 560),
    cena: (a) => {
      const t0 = w1("I2c", "São"), t1 = w1("I2c", "Recife.") + 0.2;
      const p = ir(a, t0, t1, 0, 1, linear);
      const n = 18, seg = Array.from({ length: n }, (_, i) => i).filter((i) => i / n < p && i % 2 === 0);
      const P = (u: number): Pt => [SP[0] + (RECIFE[0] - SP[0]) * u, SP[1] + (RECIFE[1] - SP[1]) * u];
      const qd = mola(a, w1("I2c", "Recife.") + 0.45, { damping: 12, stiffness: 180 });
      return (
        <>
          <F n="mapa" />
          <S>
            {a > t0 - 0.2 && <g><circle cx={SP[0]} cy={SP[1]} r={12} fill={COR.verm} stroke={T_} strokeWidth={3} /><text x={SP[0] - 30} y={SP[1] + 56} fontFamily="Cav" fontSize={44} fill={T_}>São Paulo</text></g>}
            {seg.map((i) => { const [ax, ay] = P(i / n), [bx, by] = P(Math.min(p, (i + 1) / n)); return <path key={i} d={`M${ax} ${ay} L${bx} ${by}`} stroke={COR.verm} strokeWidth={7} strokeLinecap="round" />; })}
            {p >= 1 && <g><circle cx={RECIFE[0]} cy={RECIFE[1]} r={12} fill={COR.verm} stroke={T_} strokeWidth={3} /><text x={RECIFE[0] + 22} y={RECIFE[1] - 20} fontFamily="Cav" fontSize={44} fill={T_}>Recife</text></g>}
            {qd > 0 && (
              <g transform={`translate(1060 500) scale(${qd})`}>
                <rect x={-200} y={-200} width={400} height={400} fill={COR.ouro} opacity={0.42} />
                <rect x={-200} y={-200} width={400} height={400} fill="none" stroke={T_} strokeWidth={6} />
                <text x={0} y={-216} fontFamily="Cav" fontSize={40} fill={T_} textAnchor="middle">base da cidade</text>
              </g>
            )}
          </S>
        </>
      );
    },
    hud: () => <H><Nota x={1240} y={880} grande="SP → RECIFE" pequena="≈ 2.100 km" de={q(w1("I2c", "distância"))} /></H>,
  },
  {
    de: w1("I2c", "E", 2) - 0.1, nome: "22 escala de altura", cam: (a) => camEntre(a, w1("I2c", "altura") - 0.2, w1("I2c", "mais", 2) + 0.3, [1.5, 700, 820], [1.0, 960, 540]),
    cena: (a) => {
      const h = ir(a, w1("I2c", "altura") - 0.1, w1("I2c", "mesma:") + 0.4, 0, 2200 * ESC.pxkm, Easing.out(Easing.cubic));
      const top = ESC.chao - h;
      const est = mola(a, w1("I2c", "Estação"));
      const yIss = ESC.chao - 410 * ESC.pxkm;
      return (
        <>
          <F n="escala" />
          <S>
            <clipPath id="torreC"><rect x={1060} y={top} width={814} height={h} /></clipPath>
            <rect x={1060} y={top} width={814} height={h} fill={COR.ouro} />
            <g clipPath="url(#torreC)">
              <path d={Array.from({ length: 22 }, (_, i) => `M1060 ${ESC.chao - (i + 1) * 38} L1874 ${ESC.chao - (i + 1) * 38}`).join(" ")} stroke={T_} strokeWidth={1.6} opacity={0.45} />
              <path d={Array.from({ length: 22 }, (_, i) => Array.from({ length: 9 }, (_, j) => `M${1060 + j * 100 + (i % 2) * 50} ${ESC.chao - (i + 1) * 38} l0 38`).join(" ")).join(" ")} stroke={T_} strokeWidth={1.4} opacity={0.35} />
              {Array.from({ length: 16 }, (_, j) => <rect key={j} x={1060 + j * 51} y={ESC.chao - 70} width={51} height={70} fill={["#c25a4a", "#5f8fb0", "#7aa06a", "#9a6fb0", "#d9a03a", "#4f9a94", "#b0566e", "#6d7fc0"][j % 8]} stroke={T_} strokeWidth={2.5} />)}
              {[1240, 1467, 1694].map((x) => <path key={x} d={`M${x - 50} ${ESC.chao - 70} L${x - 50} ${ESC.chao - 200} Q${x} ${ESC.chao - 270} ${x + 50} ${ESC.chao - 200} L${x + 50} ${ESC.chao - 70} Z`} fill="#fbf6ea" stroke={T_} strokeWidth={3.5} />)}
              {Array.from({ length: 10 }, (_, j) => <path key={j} d={`M${1100 + j * 78} ${top + 90} L${1100 + j * 78} ${top + 50} Q${1116 + j * 78} ${top + 30} ${1132 + j * 78} ${top + 50} L${1132 + j * 78} ${top + 90} Z`} fill="#fbf6ea" stroke={T_} strokeWidth={2.5} />)}
              <path d={Array.from({ length: 30 }, (_, i) => `M${1600 + (i % 6) * 40} ${top + 120 + i * 24} l60 -40`).join(" ")} stroke={T_} strokeWidth={1.6} opacity={0.4} />
            </g>
            <rect x={1060} y={top} width={814} height={h} fill="none" stroke={T_} strokeWidth={6} />
            {h > 760 && <text x={1467} y={top - 22} fontFamily="Cav" fontSize={46} fill={T_} textAnchor="middle">Nova Jerusalém · 2.200 km</text>}
            {est > 0 && (
              <g opacity={Math.min(1, est * 2)}>
                <path d={`M600 ${yIss} L1060 ${yIss}`} stroke={T_} strokeWidth={2.4} strokeDasharray="10 10" />
                <g transform={`translate(520 ${yIss})`}><Estacao s={1.2 * est} /></g>
                <text x={330} y={yIss - 50} fontFamily="Cav" fontSize={40} fill={T_}>Estação Espacial · 400 km</text>
              </g>
            )}
          </S>
        </>
      );
    },
    hud: () => <H><Nota x={250} y={380} grande="5× mais alto" pequena="que a Estação Espacial" de={q(w1("I2c", "cinco"))} /></H>,
  },
  {
    de: T.I2d - 0.12, nome: "23 portão de pérola", cam: push(1.0, 1.14, 960, 540, 960, 640),
    cena: (a) => (
      <>
        <F n="portao" />
        <S>
          <Brilhos a={a} pts={[[720, 400, 26], [1210, 460, 22], [960, 300, 20], [660, 700, 18], [1260, 760, 20]]} />
          <Em x={960} y={1032} s={0.52}><Ovelha id="o23" expr="boquiaberta" olho={[0, -9]} piscar={pisca(a, 2)} reacao /></Em>
        </S>
        <H>
          {ET("MURO DE JASPE", w1("I2d", "Muro"), 300, 430, 44, -3)}
          {ET("12 PORTAS", w1("I2d", "Doze"), 1620, 430, 44, 2)}
          {ET("CADA PORTA = 1 PÉROLA", w1("I2d", "cada"), 960, 640, 52, -2)}
        </H>
      </>
    ),
    hud: () => <H>{CB("AP 21:21", w1("I2d", "pérola"))}</H>,
  },
  {
    de: w1("I2d", "E", 3) - 0.1, nome: "24 rua de ouro e reflexo", cam: push(1.0, 1.12, 960, 600, 960, 700),
    cena: (a) => {
      const olha = a > w1("I2d", "vidro.") - 0.4;
      const pulo = olha ? 0 : passo(a, 1.8) * 12;
      const o = (id: string) => <Ovelha id={id} expr={olha ? "sem-graca" : "feliz"} olho={olha ? [0, 8] : [0, 0]} reacao={olha} piscar={pisca(a, 4)} pulo={pulo} maoE={[-86, -66 - pulo]} />;
      return (
        <>
          <F n="rua" />
          <S>
            <clipPath id="ruaC"><path d="M-40 1120 L880 470 L1040 470 L1960 1120 Z" /></clipPath>
            <g clipPath="url(#ruaC)" opacity={0.32}><g transform="translate(960 990) scale(0.95 -0.95)">{o("o24r")}</g></g>
            <Em x={960} y={985} s={0.95}>{o("o24")}</Em>
            <Brilhos a={a} pts={[[700, 770, 14], [1260, 900, 16], [1100, 700, 12]]} />
          </S>
        </>
      );
    },
  },
  {
    de: T.I2e - 0.12, nome: "25 aqui tesouro / lá chão", cam: () => [1, 960, 540],
    cena: (a) => {
      const briga = Math.sin(a * 22) * 10;
      const pisa = Math.abs(Math.sin(a * Math.PI * 2.2));
      return (
        <>
          <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden" }}><F n="rua" style={{ left: -480 }} /></div>
          <S>
            <rect x={-20} y={-20} width={980} height={1120} fill="#8c857a" opacity={0.28} style={{ mixBlendMode: "multiply" }} />
            <g transform={`translate(${briga} 0)`}>
              {[[-40, 760, 380, 560, "#a29b8e"], [1000, 780, 580, 560, "#8e8a80"]].map(([x0, y0, x1, y1, c], i) => (
                <g key={i} fill="none" strokeLinecap="round">
                  <path d={`M${x0} ${y0} Q${((x0 as number) + (x1 as number)) / 2} ${(y0 as number) + 60} ${x1} ${y1}`} stroke={T_} strokeWidth={64} />
                  <path d={`M${x0} ${y0} Q${((x0 as number) + (x1 as number)) / 2} ${(y0 as number) + 60} ${x1} ${y1}`} stroke={c as string} strokeWidth={52} />
                  <circle cx={x1 as number} cy={y1 as number} r={34} fill="#d9b48f" stroke={T_} strokeWidth={5} />
                </g>
              ))}
              <g transform="translate(480 540)"><BarraOuro s={1.5} cinza /></g>
            </g>
            <Impacto a={a} de={93.6} x={480} y={520} r={110} n={10} />
            <Impacto a={a} de={94.4} x={480} y={520} r={110} n={10} />
            <Em x={1440} y={1000} s={0.95}><Ovelha id="o25" expr="ri" piscar={pisca(a, 2)} pulo={pisa * 22} maoE={[-110, -150]} maoD={[110, -150]} /></Em>
            {pisa < 0.15 && <Brilhos a={a} pts={[[1350, 1000, 16], [1530, 1000, 16]]} />}
            <path d="M962 -20 L952 260 L968 540 L950 820 L962 1100" stroke={T_} strokeWidth={8} fill="none" />
          </S>
        </>
      );
    },
    hud: () => (
      <H>
        {ET("AQUI: TESOURO", w1("I2e", "aqui"), 480, 330, 62, -3)}
        {ET("LÁ: CHÃO", w1("I2e", "lá"), 1440, 330, 62, 2, COR.verm)}
      </H>
    ),
  },

  // ---------------------------------------------------------- 3 · CORPO DE VERDADE
  {
    de: T.I3a - 0.15, nome: "26 item 3 se apalpando", virada: true, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => {
      const k = Math.sin(a * 9);
      const ver = a > w1("I3a", "verdade.");
      return (
        <>
          <F n="campoLago" />
          <S>
            <Em x={960} y={1130} s={1.7}>
              <Ovelha id="o26" expr={ver ? "ri" : "surpresa"} reacao={ver} piscar={pisca(a, 6)} olho={[0, 5]}
                maoE={ver ? [-120, -170] : k > 0 ? [-40, -90] : [-70, -140]} maoD={ver ? [120, -170] : k > 0 ? [70, -130] : [40, -80]} />
            </Em>
          </S>
        </>
      );
    },
  },
  {
    de: T.I3b - 0.12, nome: "27-28 sala: fantasma?", cam: push(1.0, 1.1, 960, 560, 960, 600),
    cena: (a) => {
      const aparece = mola(a, w1("I3b", "Jesus") - 0.1, { damping: 20, stiffness: 60 });
      const medo = ir(a, w1("I3b", "fantasma.") - 0.3, w1("I3b", "fantasma."), 0, 1);
      return (
        <>
          <F n="sala" />
          <S>
            {discipulos(a, medo, [[0, 300, 1050, 1.0], [1, 560, 1070, 1.05]])}
            <g opacity={aparece}><Em x={960} y={1010} s={1.15}><Pessoa id="j27" {...JESUS} brilho={0.45} expr="sorriso" piscar={pisca(a, 2)} /></Em></g>
            {discipulos(a, medo, [[2, 1340, 1050, 1.0], [3, 1620, 1075, 1.05]])}
          </S>
        </>
      );
    },
    hud: () => <H>{CB("LC 24:37", w1("I3b", "discípulos."))}{ET("FANTASMA?", w1("I3b", "fantasma."), 960, 170, 80, -4)}</H>,
  },
  {
    de: T.J1 - 0.15, nome: "29 olhem as minhas mãos", cam: push(1.0, 1.08, 960, 560, 960, 600),
    cena: (a) => {
      const abre = mola(a, T.J1 - 0.1, { damping: 16, stiffness: 90 });
      return (
        <>
          <F n="sala" />
          <S>
            <Em x={960} y={1400} s={2.2}>
              <Pessoa id="j29" {...JESUS} brilho={0.25} expr="fala" boca={fala("J1", a)} piscar={pisca(a, 3)}
                maoE={[-70 - 60 * abre, -110 - 60 * abre]} maoD={[70 + 60 * abre, -110 - 60 * abre]}
                objE={abre > 0.5 ? <g transform="scale(-1 1)"><MaoAberta marca /></g> : undefined} objD={abre > 0.5 ? <MaoAberta marca /> : undefined} />
            </Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("LC 24:39", w1("J1", "mãos"))}</H>,
  },
  {
    de: T.I3c - 0.12, nome: "30 come peixe", cam: push(1.0, 1.06, 960, 580),
    cena: (a) => {
      const come = w1("I3c", "comeu,");
      const leva = ir(a, come - 0.45, come - 0.05, 0, 1);
      const mastiga = a > come ? Math.abs(Math.sin((a - come) * 12)) * ir(a, come, come + 1.6, 1, 0) : 0;
      return (
        <>
          <F n="sala" />
          <S>
            {discipulos(a, 0, [[1, 1640, 1065, 1.0]])}
            <Em x={420} y={1050} s={1.05}><Pessoa id="d30a" {...DISCIPULO(0)} expr={a > come ? "espanto" : "calmo"} olho={[7, 0]} piscar={pisca(a, 5)} maoE={[-50, -300]} /></Em>
            <Em x={900} y={1040} s={1.15}>
              <Pessoa id="j30" {...JESUS} expr={a > come ? "fala" : "sorriso"} boca={a > come ? 0.1 + mastiga * 0.5 : undefined} piscar={pisca(a, 2)}
                maoD={[80 - 10 * leva, -140 - 150 * leva]} objD={<g transform={`translate(${34 - 30 * leva} -18) rotate(${-20 - 15 * leva})`}><Peixe s={1.3} mordido={a > come + 0.1} /></g>} />
            </Em>
            <Em x={1380} y={1050} s={1.05}><Pessoa id="d30b" {...DISCIPULO(2)} expr={a > come ? "espanto" : "calmo"} olho={[-7, 0]} piscar={pisca(a, 7)} /></Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("LC 24:43", w1("I3c", "peixe"))}{ET("FANTASMA NÃO COME", w1("I3c", "frente") - 0.2, 960, 170, 70, -3)}</H>,
  },
  {
    de: T.I3d - 0.12, nome: "31 velhinha → pulando", cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const vira = w1("I3d", "Sem") - 0.12;
      const jovem = a >= vira;
      return (
        <>
          <F n="campo" />
          <S>
            {!jovem && <Em x={760} y={1000} s={1.1} rot={Math.sin(a * 20) * 0.8}><Ovelha id="o31v" velha expr="sem-graca" piscar={pisca(a, 3)} maoD={[84, -120]} objD={<Bengala />} /></Em>}
            {jovem && <Em x={760} y={1000} s={1.1}><Ovelha id="o31" expr="ri" pulo={passo(a, 1.6) * 70} maoE={[-120, -190]} maoD={[120, -190]} /></Em>}
            <Impacto a={a} de={vira} x={760} y={800} r={150} n={12} />
            <Poeira a={a} de={vira} x={760} y={1000} s={1.3} />
          </S>
        </>
      );
    },
    hud: () => (
      <H>
        {CB("FP 3:21", w1("I3d", "igual"))}
        {ET("SEM DOENÇA", w1("I3d", "Sem", 1), 1440, 380, 58, -2)}
        {ET("SEM CANSAÇO", w1("I3d", "Sem", 2), 1440, 500, 58, 1)}
        {ET("SEM ENVELHECER", w1("I3d", "Sem", 3), 1440, 620, 58, -2)}
      </H>
    ),
  },
  {
    de: T.I3e - 0.12, nome: "32 tomé e as marcas", cam: push(1.0, 1.32, 960, 600, 880, 700),
    cena: (a) => {
      const toca = lerpPt(a, T.I3e + 0.2, w1("I3e", "marcas"), [80, -120], [144, -206]);
      return (
        <>
          <F n="sala" />
          <S>
            <Em x={1060} y={1060} s={1.25}><Pessoa id="j32" {...JESUS} expr="sorriso" olho={[-6, 2]} piscar={pisca(a, 1)} marcas maoE={[-150, -190]} /></Em>
            <Em x={700} y={1070} s={1.2}><Pessoa id="t32" {...DISCIPULO(1)} expr={a > w1("I3e", "reconheceram.") ? "choro-alegre" : "surpresa"} olho={[7, 3]} piscar={pisca(a, 4)} maoD={toca} /></Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("JO 20:27", w1("I3e", "marcas"))}</H>,
  },
  {
    de: w1("I3e", "Você") - 0.12, nome: "33 reflexo: você = você", cam: push(1.28, 1.42, 640, 800, 620, 830),
    cena: (a) => (
      <>
        <F n="campoLago" />
        <S>
          <clipPath id="lagoC"><ellipse cx={560} cy={960} rx={330} ry={70} /></clipPath>
          <g clipPath="url(#lagoC)" opacity={0.6}><g transform="translate(560 915) scale(0.62 -0.4)"><Ovelha id="o33r" brilho expr="ri" piscar={pisca(a, 2)} /></g></g>
          <Em x={560} y={905} s={0.62}><Ovelha id="o33" expr="doce" olho={[0, 8]} piscar={pisca(a, 2)} /></Em>
          <Brilhos a={a} pts={[[460, 950, 12], [660, 960, 14], [560, 990, 10]]} />
        </S>
      </>
    ),
    hud: () => <H>{ET("VOCÊ = VOCÊ", w1("I3e", "Você"), 1360, 360, 80, -3)}</H>,
  },
  {
    de: T.M1 - 0.12, nome: "34 CTA: quem você quer abraçar", cam: push(1.0, 1.03, 960, 540),
    cena: (a) => (
      <>
        <F n="portao" />
        <S>
          {[[660, 0], [760, 1], [1160, 2], [1260, 3]].map(([x, i]) => (
            <Em key={i} x={x} y={1000 - Math.abs(Math.sin(a * 3 + i)) * 4} s={0.3}><Pessoa id={`sil${i}`} silhueta="#8a7d68" maoE={[-60, -150]} maoD={[60, -150]} /></Em>
          ))}
          <Em x={960} y={1135} s={1.65}><Ovelha id="o34" expr="doce" piscar={pisca(a, 6)} maoE={[-150, -170 + Math.sin(a * 2) * 6]} maoD={[150, -170 - Math.sin(a * 2) * 6]} /></Em>
        </S>
      </>
    ),
    hud: () => <H>{ET("COMENTA: QUEM VOCÊ QUER ABRAÇAR LÁ?", w1("M1", "quem"), 960, 300, 54, -2)}</H>,
  },

  // ---------------------------------------------------------- 4 · O QUE NÃO VAI TER
  {
    de: T.I4a - 0.15, nome: "35 item 4 lista na mão", virada: true, cam: push(1.0, 1.08, 760, 600, 700, 620),
    cena: (a) => (
      <>
        <F n="ceuFundoAlto" />
        <F n="morro" />
        <S><Em x={560} y={818} s={1.1}><Ovelha id="o35" expr="fala" boca={0.2} olho={[0, 6]} piscar={pisca(a, 3)} maoE={[-40, -126]} maoD={[40, -126]} objD={<g transform="translate(-40 -30)"><Papelzinho /></g>} /></Em></S>
      </>
    ),
  },
  {
    de: T.I4b - 0.12, nome: "36 enxuga a lágrima", cam: push(1.0, 1.05, 960, 540, 960, 560),
    cena: (a) => {
      const vem = w1("I4b", "enxugar") - 0.4, limpa = w1("I4b", "toda"), vai = w1("I4b", "lágrima.") + 0.5;
      const ent = ir(a, vem, vem + 0.45, 0, 1, Easing.out(Easing.quad)) * (1 - ir(a, vai, vai + 0.5, 0, 1));
      const swipe = ir(a, limpa - 0.3, limpa + 0.3, -18, 22);
      const limpou = a > limpa;
      const lag = limpou ? 0 : ((a * 0.9) % 1);
      const hx = -120 + (885 + swipe + 120) * ent, hy = 1150 - (1150 - 870) * ent;
      return (
        <>
          <F n="ceuFundoAlto" />
          <S>
            <Em x={960} y={1320} s={2.5}><Ovelha id="o36" expr={limpou ? "doce" : "chora"} lagrima={lag} piscar={limpou && a < limpa + 0.6} /></Em>
            {ent > 0.01 && (
              <g fill="none" strokeLinecap="round">
                <path d={`M-160 1240 Q${(hx - 160) * 0.35} ${hy + 260} ${hx - 70} ${hy + 40}`} stroke={T_} strokeWidth={74} />
                <path d={`M-160 1240 Q${(hx - 160) * 0.35} ${hy + 260} ${hx - 70} ${hy + 40}`} stroke={COR.pele} strokeWidth={60} />
                <path d={`M-160 1240 Q${(hx - 160) * 0.2} ${hy + 330} ${(hx - 160) * 0.55} ${hy + 170}`} stroke={T_} strokeWidth={150} />
                <path d={`M-160 1240 Q${(hx - 160) * 0.2} ${hy + 330} ${(hx - 160) * 0.55} ${hy + 170}`} stroke={COR.la} strokeWidth={134} />
                <path d={`M${(hx - 160) * 0.55 - 40} ${hy + 120} q30 60 60 110`} stroke={T_} strokeWidth={3} />
                <ellipse cx={hx} cy={hy} rx={46} ry={40} fill={COR.pele} stroke={T_} strokeWidth={6} />
                <path d={`M${hx + 10} ${hy - 30} Q${hx + 40} ${hy - 60} ${hx + 56} ${hy - 40}`} stroke={T_} strokeWidth={30} />
                <path d={`M${hx + 10} ${hy - 30} Q${hx + 40} ${hy - 60} ${hx + 56} ${hy - 40}`} stroke={COR.pele} strokeWidth={18} />
                <circle cx={hx - 4} cy={hy + 4} r={7} fill="#9c3f38" stroke={T_} strokeWidth={2} />
              </g>
            )}
          </S>
        </>
      );
    },
    hud: () => <H>{CB("AP 21:4", T.I4b)}</H>,
  },
  {
    de: T.I4c - 0.12, nome: "37-38 lista riscada", cam: push(1.0, 1.04, 960, 560, 960, 600),
    cena: (a) => {
      const itens: [string, number][] = [["morte.", 210], ["luto.", 165], ["choro.", 210], ["dor.", 130]];
      const icones: [React.FC, string, number][] = [[IconeHospital, "hospital,", 760], [IconeTumulo, "enterro,", 960], [IconeMala, "despedida.", 1160]];
      return (
        <>
          <F n="lista" />
          <S>
            {itens.map(([p, L], i) => <Risco key={i} a={a} de={w1("I4c", p) + 0.1} x0={690} y0={302 + i * 120} x1={690 + L} y1={296 + i * 120} sw={13} />)}
            {icones.map(([Ic, p, x], i) => {
              const m = mola(a, w1("I4c", p) - 0.25);
              return m > 0 ? <g key={i}><g transform={`translate(${x} 870) scale(${m})`}><Ic /></g><Xis a={a} de={w1("I4c", p) + 0.2} cx={x} cy={870} tam={130} sw={12} /></g> : null;
            })}
          </S>
        </>
      );
    },
  },
  {
    de: T.I4d - 0.12, nome: "39 sem noite, portas abertas", cam: push(1.06, 1.0, 960, 560),
    cena: (a) => (
      <>
        <F n="ceuNoite" />
        <F n="cidadeNoite" />
        <S><Brilhos a={a} pts={[[200, 160, 10], [400, 330, 8], [1700, 220, 10], [1560, 420, 8], [300, 600, 7], [1780, 640, 8], [760, 900, 18], [1160, 920, 18]]} /></S>
      </>
    ),
    hud: () => <H>{CB("AP 21:25", w1("I4d", "portas"))}{ET("AS PORTAS NUNCA FECHAM", w1("I4d", "nunca"), 960, 1000, 54, -2)}</H>,
  },
  {
    de: T.I4e - 0.12, nome: "40 lâmpada: sem sol, sem lua", cam: push(1.0, 1.06, 960, 560, 940, 560),
    cena: (a) => {
      const sol = w1("I4e", "sol"), lua = w1("I4e", "lua.");
      const ms = mola(a, sol - 0.15), ml = mola(a, lua - 0.15);
      return (
        <>
          <F n="lamparina" />
          <S>
            <Em x={940} y={672} s={1.2}><Chama a={a} /></Em>
            {ms > 0 && <g transform={`translate(760 360) scale(${ms})`}><Sol /></g>}
            {ml > 0 && <g transform={`translate(1320 330) scale(${ml})`}><Lua /></g>}
            <Xis a={a} de={sol + 0.3} cx={760} cy={360} tam={190} />
            <Xis a={a} de={lua + 0.3} cx={1320} cy={330} tam={170} />
          </S>
        </>
      );
    },
    hud: () => <H>{ET("SEM SOL · SEM LUA", w1("I4e", "lua.") + 0.5, 960, 1000, 60, -2)}</H>,
  },
  {
    de: w1("I4e", "A", 2) - 0.1, nome: "41 a lâmpada é o Cordeiro (eu?)", cam: push(1.0, 1.05, 900, 560),
    cena: (a) => {
      const eu = w1("I4e", "Cordeiro.");
      return cenaCidade(a, [0, 1, 0], (
        <S>
          <Raios cx={1270} cy={230} de={0} ate={360} n={50} r0={60} r1={320} achata={0.8} op={0.35 + 0.25 * Math.abs(Math.sin(a * 2.4))} />
          <Em x={1270} y={262} s={0.2}><Pessoa id="lz41" silhueta="#fffaf0" maoE={[-110, -260]} maoD={[110, -260]} /></Em>
          <Brilhos a={a} pts={[[1270, 160, 22], [1180, 230, 12], [1360, 230, 12]]} />
          <Em x={420} y={828} s={1.1}>
            <Ovelha id="o41" expr={a > eu ? "surpresa" : "boquiaberta"} reacao={a > eu} olho={a > eu ? [0, 7] : [7, -5]} piscar={pisca(a, 5)}
              maoD={a > eu ? [8, -112] : [86, -66]} />
          </Em>
        </S>
      ));
    },
    hud: () => <H>{CB("AP 21:23", w1("I4e", "glória"))}</H>,
  },
  {
    de: T.I4f - 0.12, nome: "42 não essa ovelhinha", cam: push(1.0, 1.03, 960, 540),
    cena: (a) => {
      const pete = T.I4f + 0.45;
      const sx = ir(a, T.I4f, pete, 1700, 560, Easing.in(Easing.quad)), sy = ir(a, T.I4f, pete, 160, 560, Easing.in(Easing.quad));
      const leva = a > pete;
      const jesus = mola(a, w1("I4f", "Cordeiro") - 0.1, { damping: 20, stiffness: 60 });
      return (
        <>
          <F n="ceuFundoAlto" />
          <F n="morro" />
          <F n="nuvensBase" />
          <S>
            {!leva && <Brilhos a={a} pts={[[sx, sy, 22]]} cor="#f6d77e" />}
            <Em x={560} y={815} s={1.15} rot={leva ? ir(a, pete, pete + 0.15, 0, -6) * (1 - ir(a, pete + 0.15, pete + 0.6, 0, 1)) : 0}>
              <Ovelha id="o42" expr={a > w1("I4f", "Jesus.") ? "feliz" : leva ? "sem-graca" : "fala"} boca={leva ? undefined : 0.2} reacao={leva}
                olho={a > w1("I4f", "Jesus.") - 0.3 ? [8, -2] : [0, 0]} piscar={pisca(a, 7)} maoD={leva && a < w1("I4f", "Cordeiro") ? [40, -230] : [86, -66]} />
            </Em>
            <Impacto a={a} de={pete} x={560} y={500} r={50} />
            <g opacity={jesus}><Em x={1270} y={1040} s={1.3}><Pessoa id="j42" {...JESUS} brilho={0.9} expr="sorriso" olho={[-6, 0]} piscar={pisca(a, 2)} /></Em></g>
          </S>
        </>
      );
    },
    hud: () => <H>{ET("O CORDEIRO = JESUS", w1("I4f", "Jesus."), 1270, 160, 70, -3)}</H>,
  },

  // ---------------------------------------------------------- 5 · VER O ROSTO DE DEUS
  {
    de: T.I5a - 0.15, nome: "43 item 5 escuro", virada: true, cam: push(1.0, 1.12, 960, 540, 960, 420),
    cena: (a) => <><F n="escuro" /><S><Brilhos a={a} pts={[[960, 260, 30 + 6 * Math.sin(a * 3)], [870, 330, 10], [1060, 200, 10]]} /></S></>,
  },
  {
    de: T.I5b - 0.12, nome: "44 moisés e a tenda", cam: push(1.0, 1.1, 800, 560, 760, 600),
    cena: (a) => {
      const vento = (a * 260) % 2200;
      return (
        <>
          <F n="tenda" />
          <S>
            <Em x={930} y={935} s={0.9}><Pessoa id="m44" {...MOISES} expr={a > w1("I5b", "pediu") ? "fala" : "calmo"} boca={a > w1("I5b", "pediu") ? 0.25 : undefined} olho={[-8, -2]} piscar={pisca(a, 4)} maoE={[-100, -150]} maoD={[90, -220 + Math.sin(a * 2) * 10]} /></Em>
            <path d={[0, 1, 2, 3].map((i) => `M${vento - 300 + i * 520} ${820 + i * 70} q60 -10 140 0`).join(" ")} stroke={T_} strokeWidth={3} fill="none" opacity={0.5} />
          </S>
        </>
      );
    },
    hud: () => <H>{CB("ÊX 33:11", w1("I5b", "amigo."))}</H>,
  },
  {
    de: T.MO1 - 0.15, nome: "45 mostra-me a tua glória", cam: push(1.0, 1.06, 960, 540, 960, 580),
    cena: (a) => (
      <>
        <F n="tenda" style={{ filter: "blur(3px)" }} />
        <S>
          <Em x={1000} y={1560} s={2.6}>
            <Pessoa id="m45" {...MOISES} expr={fala("MO1", a) > 0 ? "fala" : "triste"} boca={fala("MO1", a) || undefined} olho={[0, -7]} piscar={pisca(a, 6)} maoE={[-100, -150]} maoD={[24, -262]} />
            <path d="M-20 -306 q5 10 0 15 q-5 -5 0 -15 z M22 -300 q5 10 0 15 q-5 -5 0 -15 z" fill="#bcd6e6" stroke={T_} strokeWidth={1.6} />
          </Em>
        </S>
      </>
    ),
    hud: () => <H>{CB("ÊX 33:18", T.MO1)}</H>,
  },
  {
    de: T.I5c - 0.12, nome: "46 deus responde (luz no monte)", cam: push(1.6, 1.4, 1100, 380, 1100, 420),
    tremor: (a) => (a > T.D1 && a < w1("D1", "vivo.") + 0.4 ? [Math.sin(a * 53) * 5, Math.cos(a * 47) * 4] : [0, 0]),
    cena: (a) => {
      const cobre = a > T.D1 - 0.1;
      return (
        <>
          <F n="sinai" />
          <S>
            <Raios cx={1180} cy={170} de={0} ate={360} n={60} r0={140} r1={700} achata={0.8} op={a > T.D1 ? 0.45 + 0.3 * Math.abs(Math.sin(a * 4)) : 0.3} cor="#fff7d8" />
            <Em x={1005} y={345} s={0.45}><Pessoa id="m46" {...MOISES} expr={cobre ? "medo" : "espanto"} olho={[4, -8]} piscar={pisca(a, 2)} maoE={cobre ? [-30, -316] : [-100, -150]} maoD={cobre ? [30, -316] : [70, -110]} /></Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("ÊX 33:20", w1("D1", "rosto."))}</H>,
  },
  {
    de: T.I5d - 0.12, nome: "47 fenda da pedra", cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const cobre = ir(a, w1("I5d", "costas") - 0.6, w1("I5d", "costas"), 0, 1) * (1 - ir(a, w1("I5d", "escondido"), w1("I5d", "escondido") + 0.5, 0, 1));
      const passa = ir(a, w1("I5d", "escondido"), w1("I5d", "pedra.") + 0.4, -600, 2500, linear);
      return (
        <>
          <F n="fenda" />
          <S>
            <Em x={960} y={1090} s={1.35}><Pessoa id="m47" {...MOISES} expr="medo" olho={[-5, -7]} piscar={pisca(a, 3)} maoE={[-100, -150]} maoD={[46, -300]} /></Em>
            <rect x={passa} y={-20} width={520} height={1120} fill="#fff4cf" opacity={0.55} style={{ mixBlendMode: "screen" }} />
            {cobre > 0.01 && (
              <g transform={`translate(${ir(cobre, 0, 1, -500, 0)} 0)`} opacity={cobre}>
                <path d="M-40 160 C300 120 600 150 820 220 L1200 230 C1240 236 1240 290 1200 296 L860 300 L1220 330 C1262 336 1262 392 1220 398 L860 400 L1180 430 C1220 436 1220 490 1180 496 L840 494 L1100 528 C1140 534 1138 586 1100 590 L800 580 C600 640 300 640 -40 620 Z" fill="#fff4cf" stroke={T_} strokeWidth={6} strokeLinejoin="round" />
                <path d="M820 220 C760 260 700 300 660 360" stroke={T_} strokeWidth={4} fill="none" />
              </g>
            )}
          </S>
        </>
      );
    },
    hud: () => <H>{CB("ÊX 33:22", w1("I5d", "fenda"))}</H>,
  },
  {
    de: T.I5e - 0.12, nome: "48 folheando até o fim", cam: () => [1, 960, 540],
    cena: (a) => {
      const t0 = T.I5e + 0.05, dur = 0.34, n = 7;
      const i = Math.floor((a - t0) / dur), p = ((a - t0) / dur) % 1;
      const vira = a > t0 && i < n;
      const cx = Math.cos(Math.PI * p);
      const linhas = (x0: number) => Array.from({ length: 9 }, (_, k) => `M${x0} ${330 + k * 52} L${x0 + 380 - (k % 3) * 40} ${330 + k * 52}`).join(" ");
      return (
        <>
          <S>
            <rect x={-20} y={-20} width={1960} height={1120} fill="#3b4652" opacity={0.5} />
            <path d="M330 900 L960 940 L1590 900 L1590 230 L960 270 L330 230 Z" fill="#7a4c2c" stroke={T_} strokeWidth={6} />
            <path d="M360 880 L960 915 L960 280 L360 250 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={5} />
            <path d="M1560 880 L960 915 L960 280 L1560 250 Z" fill={COR.papelClaro} stroke={T_} strokeWidth={5} />
            <path d={linhas(420) + " " + linhas(1040)} stroke={T_} strokeWidth={3} opacity={0.5} />
            {vira && <g transform={`translate(960 0) scale(${cx} 1) translate(-960 0)`}><path d="M1560 880 L960 915 L960 280 L1560 250 Z" fill={cx > 0 ? COR.papelClaro : "#e6d7b6"} stroke={T_} strokeWidth={5} /></g>}
          </S>
        </>
      );
    },
    hud: () => <H>{ET("ÚLTIMO CAPÍTULO", w1("I5e", "último"), 960, 140, 70, -3)}</H>,
  },
  {
    de: w1("I5e", "Apocalipse") - 0.1, nome: "48b-49 apocalipse 22:4 (a luz invade)", cam: (a, de, ate) => camEntre(a, T.I5f, ate, [1.0, 960, 540], [1.12, 960, 500]),
    cena: (a) => {
      const L: [string, string, string, string, number][] = [["I5f", "verão", "I5f", "Deus.", 382], ["I5f", "nome", "I5f", "dele", 476], ["I5f", "estar", "I5f", "deles.", 568]];
      const luz = ir(a, T.I5f, T.I5f + 1.6, 0, 1);
      return (
        <>
          <F n="rolo22" />
          <S tinta={false}>
            {L.map(([b0, p0, b1, p1, y], i) => {
              const x = ir(a, w1(b0, p0) - 0.2, w1(b1, p1) + 0.3, 330, 1600, linear);
              return <rect key={i} x={x} y={y} width={1600 - x + 20} height={i === 0 ? 86 : 76} fill="#f4e9cf" />;
            })}
            <rect x={-20} y={-20} width={1960} height={1120} fill="#3b4652" opacity={0.55 * (1 - luz)} style={{ mixBlendMode: "multiply" }} />
            <g opacity={luz}>
              <defs><radialGradient id="luz49"><stop offset="0" stopColor="#fff3c8" stopOpacity={0.7} /><stop offset="1" stopColor="#fff3c8" stopOpacity={0} /></radialGradient></defs>
              <ellipse cx={960} cy={480} rx={900} ry={560} fill="url(#luz49)" style={{ mixBlendMode: "screen" }} />
              <Raios cx={960} cy={480} de={0} ate={360} n={80} r0={560} r1={1100} achata={0.6} op={0.35} cor={COR.ouro2} />
            </g>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("AP 22:4", T.I5f)}{ET("VERÃO A SUA FACE", w1("I5f", "rosto"), 960, 1010, 64, -2, COR.verm)}</H>,
  },
  {
    de: T.I5g - 0.12, nome: "50 negado × dado", cam: () => [1, 960, 540],
    cena: (a) => (
      <>
        <div style={{ position: "absolute", left: 0, top: 0, width: 960, height: 1080, overflow: "hidden", filter: "grayscale(1) brightness(0.92)" }}>
          <F n="fenda" style={{ left: -480 }} />
          <S><Em x={480} y={1090} s={1.25}><Pessoa id="m50" {...MOISES} expr="triste" olho={[-4, -6]} piscar={pisca(a, 3)} maoE={[-100, -150]} maoD={[46, -300]} /></Em></S>
        </div>
        <div style={{ position: "absolute", left: 960, top: 0, width: 960, height: 1080, overflow: "hidden" }}>
          <F n="transfig" style={{ left: -480 }} />
          <S style={{ left: -960 }}><Em x={1440} y={1040} s={1.15}><Ovelha id="o50" brilho expr="doce" olho={[0, -8]} piscar={pisca(a, 5)} maoE={[-110, -150]} maoD={[110, -150]} /></Em></S>
        </div>
        <S><path d="M962 -20 L952 260 L968 540 L950 820 L962 1100" stroke={T_} strokeWidth={8} fill="none" /></S>
      </>
    ),
    hud: () => (
      <H>
        {ET("MOISÉS", T.I5g, 480, 300, 50, -2)}
        {ET("VOCÊ", w1("I5g", "você."), 1440, 300, 50, 2)}
        {ET("NÃO → SIM", w1("I5g", "dado"), 960, 540, 84, -3, COR.verm)}
      </H>
    ),
  },
  {
    de: T.I5h - 0.12, nome: "51 transfiguração", cam: (a, de) => camEntre(a, de, de + 3.2, [1.35, 960, 760], [1.0, 960, 540]),
    cena: (a) => {
      const mo = mola(a, w1("I5h", "Moisés") - 0.1, { damping: 20, stiffness: 50 });
      return (
        <>
          <F n="transfig" />
          <S>
            <g opacity={mo}><Em x={520} y={880} s={1.15}><Pessoa id="m51" {...MOISES} expr="sorriso" olho={[8, -2]} piscar={pisca(a, 2)} maoE={[-100, -150]} /></Em></g>
            <Em x={960} y={860} s={1.25}><Pessoa id="j51" {...JESUS} brilho={1} expr="fala" boca={0.25 + 0.2 * Math.abs(Math.sin(a * 5))} piscar={pisca(a, 4)} maoE={[-110, -200]} maoD={[110, -200]} /></Em>
            <Em x={1400} y={880} s={1.15}><Pessoa id="e51" {...ELIAS} expr="sorriso" olho={[-8, -2]} piscar={pisca(a, 6)} /></Em>
          </S>
        </>
      );
    },
    hud: () => <H>{CB("MT 17:3", w1("I5h", "monte."))}</H>,
  },
  {
    de: w1("I5h", "Conversando") - 0.15, nome: "52 cara a cara", cam: push(1.0, 1.08, 960, 560, 960, 600),
    cena: (a) => (
      <>
        <F n="transfig" />
        <S>
          <Em x={700} y={1420} s={2.3}><Pessoa id="m52" {...MOISES} expr={a > w1("I5h", "Cara") ? "choro-alegre" : "sorriso"} olho={[10, -2]} piscar={pisca(a, 3)} maoE={[-100, -150]} /></Em>
          <Em x={1250} y={1420} s={2.3}><Pessoa id="j52" {...JESUS} expr="fala" boca={0.2 + 0.25 * Math.abs(Math.sin(a * 5))} olho={[-10, -2]} piscar={pisca(a, 5)} /></Em>
        </S>
      </>
    ),
  },
  {
    de: T.I5i - 0.15, nome: "53 o não virou sim", cam: push(1.15, 1.1, 1100, 420),
    cena: () => cenaSinai(),
    hud: (a) => (
      <H>
        <g opacity={1 - ir(a, w1("I5i", "virou"), w1("I5i", "sim.") - 0.05, 0, 1)}><CarimboGrande texto="NÃO" a={a} de={T.I5i - 2} x={960} y={600} /></g>
        <CarimboGrande texto="SIM" a={a} de={w1("I5i", "sim.")} x={960} y={600} cor={COR.ouro2} rot={5} s={1.1} />
      </H>
    ),
  },

  // ---------------------------------------------------------- FECHAMENTO
  {
    de: T.F1 - 0.2, nome: "54 volta a nuvem e a harpa", cam: push(1.12, 1.18, 960, 560),
    cena: (a) => cenaHarpa(a),
  },
  {
    de: w1("F1", "O") - 0.15, nome: "55 cai no campo", cam: push(1.0, 1.03, 960, 560),
    cena: (a) => {
      const t0 = w1("F1", "O") - 0.1, pousa = t0 + 0.75;
      const y = a < pousa ? -420 + 1420 * caiEm(ir(a, t0, pousa, 0, 1, linear)) : 1000;
      const hy = a < pousa + 0.25 ? -500 + 1500 * caiEm(ir(a, t0 + 0.15, pousa + 0.25, 0, 1, linear)) : 1000;
      const assenta = mola(a, pousa, { damping: 8, stiffness: 220 });
      return (
        <>
          <F n="campo" />
          <S>
            <Em x={1330} y={hy} s={1.1} rot={a < pousa + 0.25 ? a * 300 : 78}><g transform="translate(0 -40)"><Harpa /></g></Em>
            <Em x={860} y={y} s={1.1}><Ovelha id="o55" roupa="tunica" expr={a < pousa ? "surpresa" : "ri"} piscar={pisca(a, 2)} maoE={a < pousa ? [-120, -230] : [-90, -80]} maoD={a < pousa ? [120, -230] : [90, -80]} pulo={a > pousa ? 18 * (1 - assenta) : 0} /></Em>
            <Poeira a={a} de={pousa} x={860} y={1000} s={1.2} />
            <Impacto a={a} de={pousa + 0.25} x={1330} y={990} r={40} />
          </S>
        </>
      );
    },
  },
  {
    de: w1("F1", "É", 3) - 0.15, nome: "56 deus vindo morar aqui (abraço)", cam: push(1.0, 1.05, 900, 560),
    cena: (a) => {
      const anda = w1("F1", "É", 3) - 0.1, abraco = w1("F1", "Com") - 0.1;
      const xj = ir(a, anda, abraco - 0.2, 140, 560, Easing.out(Easing.quad));
      const ab = mola(a, abraco, { damping: 16, stiffness: 120 });
      return cenaCidade(a, [w1("F1", "É", 3) - 0.2, w1("F1", "aqui.") + 0.3, -170], (
        <S>
          <Em x={xj} y={1012} s={1.3}><Pessoa id="j56" {...JESUS} expr="sorriso" piscar={ab > 0.5 || pisca(a, 1)} olho={[6, 0]} maoE={[-70, -110]} maoD={[70 + 110 * ab, -110 - 50 * ab]} /></Em>
          <Em x={780} y={1000} s={1.15}><Ovelha id="o56" roupa="tunica" expr="doce" piscar={ab > 0.5 || pisca(a, 3)} olho={[-6, 0]} maoE={[-86 - 40 * ab, -66 - 100 * ab]} /></Em>
        </S>
      ));
    },
    hud: () => <H>{CB("AP 21:3", w1("F1", "morar"))}{ET("DEUS MORANDO AQUI", w1("F1", "aqui."), 1380, 960, 60, -2)}</H>,
  },
  {
    de: T.F2 - 0.15, nome: "57 manda pra quem perdeu alguém", cam: push(1.0, 1.06, 960, 560, 960, 600),
    cena: (a) => (
      <>
        <F n="eden" />
        <S>
          <Em x={960} y={1090} s={1.5}><Ovelha id="o57" expr="doce" piscar={pisca(a, 4)} maoE={[-44, -76]} maoD={[44, -76]} objD={<g transform="translate(-44 4)"><Carta /></g>} /></Em>
          {a > w1("F2", "enxugar") && <Brilhos a={a} pts={[[760, 520, 18], [1170, 500, 16], [960, 380, 14]]} />}
        </S>
      </>
    ),
    hud: () => <H>{ET("MANDA PRA QUEM PERDEU ALGUÉM", w1("F2", "manda"), 960, 300, 58, -2)}</H>,
  },
  {
    de: T.F3 - 0.15, nome: "58-59 tela final", cam: () => [1, 960, 540],
    cena: (a) => {
      const diabo = w1("F3", "diabo");
      const olho = a > diabo ? 1 + 0.6 * Math.abs(Math.sin((a - diabo) * 6)) : 1;
      return (
        <>
          <F n="final" />
          <S>
            <Em x={500} y={900} s={1.25}><Ovelha id="o58" expr={a > diabo ? "surpresa" : "feliz"} olho={a > diabo ? [8, 0] : [0, 0]} piscar={pisca(a, 2)} maoD={[118 + Math.sin(a * 9) * 22, -236]} reacao={a > diabo} /></Em>
            <g fill="#f2c14e" stroke={T_} strokeWidth={2}><circle cx={1450} cy={520} r={10 * olho} /><circle cx={1520} cy={520} r={10 * olho} /></g>
          </S>
        </>
      );
    },
    hud: () => <H>{ET("SEGUE @bibliacontada", w1("F3", "Segue"), 520, 300, 62, -3)}</H>,
  },
];
