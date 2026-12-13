// Planos do ep. 12 — item 4 "quando fecham a porta pros outros" (Mt 23:13, 16, 27, 33, 37; Lc 19:41).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { amassa, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { JESUS } from "../../estilo/personagens";
import { camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { LivroGrande } from "../07-juizo-final/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { Lupa, POVO } from "../06-miguel-vs-diabo/elenco";
import { Gota, LIDER } from "../11-coisas-que-deus-odeia/elenco";
import { F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, Galinha, LagrimaP, Portao, Sepulcro, Venda, Vibora } from "./elenco";
import { SeloItem } from "./planos1";
import { fala, T, palavra as w } from "./tempos";

export const M3_ = {
  fecham: w("I4a", "fecham"), porta: w("I4a", "porta"),
  tres: w("I4b", "três."), olhou: w("I4b", "olhou"), lideres: w("I4b", "líderes"), respeitados: w("I4b", "respeitados"), sete: w("I4b", "sete"), ai: w("I4b", "ai"), hipocritas: w("I4b", "hipócritas."),
  guias: w("I4c", "Guias"), cegos: w("I4c", "cegos."), sepulcros: w("I4c", "Sepulcros"), branco: w("I4c", "branco."), raca: w("I4c", "Raça"), viboras: w("I4c", "víboras."), que: w("I4c", "quê:"),
  fechamJ: w("J3", "fecham"), portaJ: w("J3", "porta"), caraJ: w("J3", "cara"), entram: w("J3", "entram,"), deixam: w("J3", "deixam"), entrar: w("J3", "entrar.", 2),
  olha: w("I4d", "olha"), discurso: w("I4d", "discurso:"),
  jerusalem: w("J4", "Jerusalém,"), jerusalem2: w("J4", "Jerusalém…"), quantas: w("J4", "quantas"), juntar: w("J4", "juntar"), filhos: w("J4", "filhos,"), galinha: w("J4", "galinha"), pintinhos: w("J4", "pintinhos"), asas: w("J4", "asas."), naoQ: w("J4", "não"), quiseram: w("J4", "quiseram."),
  lucas: w("I4e", "Lucas"), cidade: w("I4e", "cidade,"), chorou: w("I4e", "chorou"),
};
const M = M3_;

/** fileira de líderes religiosos com roupas finas, de nariz em pé */
const Lideres: React.FC<{ a: number; x: number; y?: number; s?: number; expr?: "calmo" | "espanto" | "medo" | "surpresa"; olho?: [number, number]; esp?: boolean; bracos?: boolean; gap?: number }> = ({ a, x, y = 1060, s = 1.15, expr = "calmo", olho = [-14, -10], esp, bracos, gap = 210 }) => (
  <g>{[0, 1, 2].map((i) => <Ps key={i} id={`ld${i}`} a={a} k={i} x={x + i * gap} y={y + (i % 2) * 12} s={s} esp={esp} {...LIDER(i)} expr={expr} olho={olho}
    maoE={bracos ? [-200, -200] : [-60, -120]} maoD={bracos ? [200, -200] : [60, -120]} />)}</g>
);

/** pintinho solto (fugindo da asa) */
const Pinto: React.FC = () => (
  <g>
    <ellipse cx={0} cy={-20} rx={22} ry={20} fill="#f6d65a" stroke={COR.tinta} strokeWidth={4} />
    <circle cx={-10} cy={-42} r={14} fill="#f6d65a" stroke={COR.tinta} strokeWidth={4} />
    <path d="M-22 -42 L-30 -38 L-22 -35 Z" fill="#e8a040" stroke={COR.tinta} strokeWidth={2} />
    <circle cx={-14} cy={-45} r={2.6} fill={COR.tinta} />
  </g>
);

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 4 · A PORTA FECHADA
  // 32 · "Quatro: quando fecham a porta pros outros." — selo 4; a ovelha chega e a porta bate na cara dela
  {
    de: T.I4a - 0.12, virada: true, cam: (a) => camEntre(a, M.fecham - 0.3, M.porta + 0.8, [1.0, 960, 540], [1.1, 860, 580]),
    cena: (a) => {
      const bate = M.fecham + 0.15;
      const abre = a < M.fecham - 0.15 ? 1 : ir(a, M.fecham - 0.15, bate, 1, 0, Easing.in(Easing.cubic));
      const anda = ir(a, T.I4a, M.fecham, 0, 1, Easing.out(Easing.cubic));
      const [sx, sy] = amassa(a, [bate], 0.3);
      const sai = k01(a, M.fecham - 0.4, M.fecham - 0.1);
      return (
        <>
          <F n="ep4/portao" />
          <S_>
            <Em x={1060} y={1000} s={1.25}><Portao abre={abre} /></Em>
            <Ov a={a} x={380 + anda * 300} y={1080} s={1.3} ss={[sx, sy]} expr={a > bate ? "boquiaberta" : "feliz"} reacao={a > bate} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
            <g opacity={1 - sai}><SeloItem a={a} t={T.I4a + 0.2} n={4} x={960} y={360} /></g>
            <QuadroImpacto a={a} t={bate} x={1060} y={640} r={300} />
            <Impacto a={a} de={bate} x={1060} y={700} r={200} n={10} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I4a + 0.2, M.fecham + 0.15], 22, 0.45),
  },
  // 33 · "Mateus 23. Jesus olhou pros líderes religiosos mais respeitados" — as coroas aparecem sobre eles
  {
    de: T.I4b - 0.12, cam: (a) => camEntre(a, T.I4b, M.respeitados + 0.8, [1.0, 960, 560], [1.08, 1000, 540]),
    cena: (a) => (
      <>
        <F n="ep9/templo" />
        <S_>
          <Ps id="j33" a={a} x={420} y={1060} s={1.45} {...JESUS} expr="calmo" olho={[18, 0]} frente={<Bravo k={k01(a, M.olhou, M.lideres)} />} />
          <Lideres a={a} x={1060} />
          {[0, 1, 2].map((i) => <PopIn key={i} a={a} t={M.respeitados + i * 0.1} x={1060 + i * 210} y={540 + (i % 2) * 12} s={0.8}><g><path d="M-40 0 L-30 -50 L-10 -20 L0 -60 L10 -20 L30 -50 L40 0 Z" fill={COR.ouro} stroke={COR.tinta} strokeWidth={4} /></g></PopIn>)}
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MT 23" de={q(M.tres)} /></H>,
  },
  // 34 · "e disse, sete vezes: ai de vocês, hipócritas." — 7 carimbos "AI DE VOCÊS"; HIPÓCRITAS grande
  {
    de: M.sete - 0.2, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const hit = M.hipocritas;
      return (
        <>
          <F n="ep9/templo" />
          <S_>
            <Lideres a={a} x={1060} expr={a > hit ? "espanto" : "calmo"} olho={[-14, -4]} />
            {Array.from({ length: 7 }, (_, i) => (
              <PopIn key={i} a={a} t={M.sete + 0.1 + i * 0.2} x={[990, 1210, 1430, 1650, 1100, 1320, 1540][i]} y={i < 4 ? 190 : 330} rot={[-8, 6, -4, 9, -6, 5, -9][i]} s={0.85}>
                <g><rect x={-115} y={-46} width={230} height={92} rx={10} fill="#f2e3c0" stroke={COR.verm} strokeWidth={7} /><text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.verm}>AI DE VOCÊS</text></g>
              </PopIn>
            ))}
            <CarimboGrande texto="HIPÓCRITAS" a={a} de={hit} x={560} y={680} rot={-6} s={0.62} />
            <QuadroImpacto a={a} t={hit} x={560} y={680} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.hipocritas], 20, 0.4),
  },
  // 35 · "Guias cegos." — um líder vendado guia uma fila que tropeça no buraco
  {
    de: M.guias - 0.12, cam: push(1.0, 1.08, 960, 560, 1000, 560),
    cena: (a) => {
      const anda = ir(a, M.guias, M.sepulcros, 0, 1);
      return (
        <>
          <F n="ep6/vale" />
          <S_>
            {[0, 1, 2].map((i) => <Ps key={i} id={`gc${i}`} a={a} k={i} x={1000 + anda * 260 - i * 260} y={1060} s={1.1} rot={Math.sin(a * 6 + i) * 4} {...(i === 0 ? LIDER(0) : POVO(i))} expr={i === 0 ? "calmo" : "medo"} olho={[16, 0]}
              maoE={[-60, -120]} maoD={i === 0 ? [180, -260] : [190, -220]} frente={i === 0 ? <Venda /> : null} />)}
            <Em x={1600} y={1050}><ellipse cx={0} cy={0} rx={170} ry={34} fill="#2e241e" stroke={COR.tinta} strokeWidth={6} /></Em>
          </S_>
        </>
      );
    },
  },
  // 36 · "Sepulcros pintados de branco." — raio-x revela os ossos
  {
    de: M.sepulcros - 0.12, cam: (a) => camEntre(a, M.sepulcros, M.raca, [1.0, 960, 580], [1.15, 960, 600]),
    cena: (a) => {
      const raio = k01(a, M.branco - 0.2, M.branco + 0.4);
      return (
        <>
          <F n="ep7/golgota" />
          <S_>
            <Em x={960} y={1000} s={1.7}><Sepulcro raio={raio} /></Em>
            {raio > 0 && raio < 1 && <path d={`M${560 + raio * 800} 380 L${560 + raio * 800} 1000`} stroke="#bfe0f0" strokeWidth={16} opacity={0.8} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.branco + 0.3], 10, 0.3),
  },
  // 37 · "Raça de víboras. E disse por quê:" — a víbora se ergue e chia
  {
    de: M.raca - 0.12, cam: (a) => camEntre(a, M.raca, M.viboras + 0.6, [1.0, 960, 600], [1.25, 960, 560], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep5/deserto" />
        <S_>
          <Em x={960} y={980} s={2.1}><Vibora a={a} sobe={mola(a, M.viboras - 0.1, { damping: 9, stiffness: 200 })} /></Em>
          <QuadroImpacto a={a} t={M.viboras} x={1040} y={560} r={260} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.viboras], 14, 0.3),
  },
  // 38 · "Vocês fecham a porta do reino na cara das pessoas. Vocês não entram, e não deixam entrar quem quer entrar." — os líderes barram a porta
  {
    de: T.J3 - 0.12, cam: (a) => camEntre(a, T.J3, M.entrar + 0.5, [1.0, 960, 560], [1.08, 960, 540]),
    cena: (a) => {
      const empurra = a > M.deixam ? Math.sin((a - M.deixam) * 8) * 12 : 0;
      const barra = mola(a, M.fechamJ - 0.1, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="ep4/portao" />
          <S_>
            <Em x={1040} y={1000} s={1.15}><Portao abre={0.25} /></Em>
            <Lideres a={a} x={830} y={1050} s={1.05} bracos={barra > 0.5} expr="calmo" olho={[-10, -8]} gap={200} />
            {[0, 1].map((i) => <Ps key={i} id={`pv38${i}`} a={a} k={i} x={170 + i * 170 + (i === 1 ? empurra : 0)} y={1060} s={0.95} {...POVO(i + 1)} expr="triste" olho={[16, -6]} maoE={[-60, -120]} maoD={i === 1 ? [160, -230] : [70, -130]} />)}
            <Ov a={a} x={560 + empurra} y={1080} s={1.15} expr="triste" olho={[16, -10]} maoE={[-70, -140]} maoD={[140, -200]} />
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="MT 23:13" de={q(M.fechamJ)} /></H>,
  },
  // 39 · "Mas olha como ele termina esse mesmo discurso:" — o livro de Mateus; a lupa desce no fim do capítulo
  {
    de: T.I4d - 0.15, cam: push(1.0, 1.1, 960, 560, 1100, 600),
    cena: (a) => {
      const lx = ir(a, M.olha, M.discurso, 1500, 1200, Easing.inOut(Easing.cubic));
      const ly = ir(a, M.olha, M.discurso, 300, 640, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={940} h={480} abre={1} titulo="MATEUS" capa="#6b3a2a"
              esq={<g>{["AI DE VOCÊS…", "GUIAS CEGOS…", "SEPULCROS…", "VÍBORAS…"].map((l, i) => <text key={i} x={0} y={-140 + i * 66} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={42} fill={COR.verm}>{l}</text>)}</g>}
              dir={<g><text x={0} y={-140} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.tinta}>CAPÍTULO 23</text><text x={0} y={100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.tinta}>v. 37 …</text></g>} /></Em>
            <Em x={lx} y={ly}><Lupa r={100} /></Em>
          </S_>
        </>
      );
    },
  },
  // 40 · "Jerusalém, Jerusalém… quantas vezes eu quis juntar os teus filhos," — Jesus no alto, olhando a cidade
  {
    de: T.J4 - 0.12, cam: (a) => camEntre(a, T.J4, M.filhos + 0.4, [1.0, 960, 560], [1.18, 760, 520]),
    cena: (a) => (
      <>
        <F n="ep7/vila" />
        <S_>
          <Brilho cx={960} cy={300} rx={700} ry={260} cor="#f6c98a" op={0.35} />
          <Ps id="j40" a={a} x={560} y={1080} s={1.8} {...JESUS} expr="triste" boca={0.1 + 0.5 * fala("J4", a)} olho={[18, -6]} maoE={[-70, -120]} maoD={[150, -230]} />
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MT 23:37" de={q(M.jerusalem + 0.3)} /></H>,
  },
  // 41 · "como a galinha junta os pintinhos debaixo das asas. E vocês não quiseram." — os pintinhos fogem da asa
  {
    de: M.galinha - 0.3, cam: (a) => camEntre(a, M.galinha, M.quiseram + 0.5, [1.1, 960, 600], [1.0, 960, 560]),
    cena: (a) => {
      const abre = k01(a, M.galinha, M.asas);
      const foge = k01(a, M.naoQ - 0.2, M.quiseram + 0.4);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Em x={960} y={880} s={2.2}><Galinha abre={abre} a={a} pintos={foge > 0 ? 0 : 5} /></Em>
            {foge > 0 && [0, 1, 2, 3, 4].map((i) => {
              const dir = i < 2 ? -1 : 1;
              const x = 960 + (-264 + i * 132) + dir * foge * (500 + i * 80);
              return <g key={i} transform={`translate(${x} ${924 - Math.abs(Math.sin(a * 14 + i)) * 20}) scale(${2.2 * dir * -1} 2.2)`}><Pinto /></g>;
            })}
          </S_>
        </>
      );
    },
  },
  // 42 · "E Lucas conta: quando Jesus viu essa cidade, chorou sobre ela." — close no rosto; a lágrima cai
  {
    de: T.I4e - 0.12, cam: (a) => camEntre(a, M.cidade - 0.3, M.chorou + 1.0, [1.1, 960, 520], [1.32, 860, 470], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const lag = k01(a, M.chorou - 0.1, M.chorou + 0.5);
      const cai = ir(a, M.chorou + 0.5, M.chorou + 1.3, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Brilho cx={1300} cy={380} rx={520} ry={260} cor="#f6c98a" op={0.3} />
            <Ps id="j42" a={a} x={760} y={1250} s={2.3} {...JESUS} expr="triste" olho={[16, 4]} frente={<LagrimaP k={lag} />} />
            {cai > 0 && cai < 1 && <Em x={760 + 16 * 2.3} y={1250 - 280 * 2.3 + cai * 460} s={1.1}><Gota cor="#6fa3c8" /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="LC 19:41" de={q(M.lucas)} /></H>,
  },
];
void M.ai; void M.cegos; void M.que; void M.portaJ; void M.caraJ; void M.entram; void M.jerusalem2; void M.quantas; void M.juntar; void M.pintinhos; void Impacto;
