// Planos do ep. 12 — vez 4 "com os religiosos" (Mt 23:13, 16, 27, 33, 37).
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
import { CoracaoGrande } from "../10-oracao-que-deus-nao-ouve/elenco";
import { LIDER } from "../11-coisas-que-deus-odeia/elenco";
import { ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, Galinha, LagrimaP, Portao, Sepulcro, Venda, Vibora } from "./elenco";
import { fala, T, palavra as w } from "./tempos";

export const M3_ = {
  religiosos: w("I4a", "religiosos."),
  mateus: T.I4b, tres: w("I4b", "três."), olhou: w("I4b", "olhou"), lideres: w("I4b", "líderes"), respeitados: w("I4b", "respeitados"), cidade: w("I4b", "cidade"), disse: w("I4b", "disse"), sete: w("I4b", "sete"), ai: w("I4b", "ai"), hipocritas: w("I4b", "hipócritas."),
  guias: w("I4c", "guias"), cegos: w("I4c", "cegos."), sepulcros: w("I4c", "sepulcros"), branco: w("I4c", "branco:"), bonitos: w("I4c", "bonitos"), cheios: w("I4c", "cheios"), ossos: w("I4c", "ossos"), dentro: w("I4c", "dentro."), raca: w("I4c", "raça"), viboras: w("I4c", "víboras."),
  porque: w("I4d", "quê:"), fecham: w("I4d", "fecham"), porta: w("I4d", "porta"), reino: w("I4d", "reino."), naoEntram: w("I4d", "entram…"), deixam: w("I4d", "deixam"), ninguem: w("I4d", "ninguém"), entrar: w("I4d", "entrar."),
  olha: w("I4e", "olha"), termina: w("I4e", "termina"), capitulo: w("I4e", "capítulo:"),
  jerusalem: w("J3", "Jerusalém,"), jerusalem2: w("J3", "Jerusalém…"), quantas: w("J3", "quantas"), juntar: w("J3", "juntar"), filhos: w("J3", "filhos,"), galinha: w("J3", "galinha"), pintinhos: w("J3", "pintinhos"), asas: w("J3", "asas."), naoQ: w("J3", "não"), quiseram: w("J3", "quiseram."),
  raiva: w("I4f", "raiva"), terminou: w("I4f", "terminou"), dor: w("I4f", "dor."),
};
const M = M3_;

/** fileira de religiosos com roupas finas, de nariz em pé */
const Lideres: React.FC<{ a: number; x: number; y?: number; s?: number; expr?: "calmo" | "espanto" | "medo" | "surpresa"; olho?: [number, number]; esp?: boolean; bracos?: boolean }> = ({ a, x, y = 1060, s = 1.15, expr = "calmo", olho = [-14, -10], esp, bracos }) => (
  <g>{[0, 1, 2].map((i) => <Ps key={i} id={`ld${i}`} a={a} k={i} x={x + i * 210} y={y + (i % 2) * 12} s={s} esp={esp} {...LIDER(i)} expr={expr} olho={olho}
    maoE={bracos ? [30, -170] : [-60, -120]} maoD={bracos ? [-30, -150] : [60, -120]} />)}</g>
);

export const PLANOS3: Plano[] = [
  // ================================================================ VEZ 4 · COM OS RELIGIOSOS
  // 30 · "Quatro: com os religiosos." — os líderes posando nos degraus do templo
  {
    de: T.I4a - 0.12, virada: true, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => (
      <>
        <F n="ep9/templo" />
        <S_><Lideres a={a} x={740} y={1000} s={1.2} /></S_>
      </>
    ),
  },
  // 31 · "Mateus 23. Jesus olhou pros líderes mais respeitados da cidade"
  {
    de: T.I4b - 0.12, cam: (a) => camEntre(a, T.I4b, M.cidade, [1.0, 960, 560], [1.1, 1000, 540]),
    cena: (a) => (
      <>
        <F n="ep9/patio" />
        <S_>
          <Ps id="j31" a={a} x={420} y={1060} s={1.45} {...JESUS} expr="calmo" olho={[18, 0]} frente={<Bravo k={k01(a, M.olhou, M.lideres)} />} />
          <Lideres a={a} x={1060} />
          {[0, 1, 2].map((i) => <PopIn key={i} a={a} t={M.respeitados + i * 0.1} x={1060 + i * 210} y={540} s={0.7}><g><path d="M-40 0 L-30 -50 L-10 -20 L0 -60 L10 -20 L30 -50 L40 0 Z" fill={COR.ouro} stroke={COR.tinta} strokeWidth={4} /></g></PopIn>)}
        </S_>
      </>
    ),
    hud: () => <H><Carimbo texto="MT 23" de={q(M.tres)} />{ET("OS MAIS RESPEITADOS", M.respeitados, 1270, 360, 60, 2)}</H>,
  },
  // 32 · "e disse sete vezes: ai de vocês, hipócritas." — 7 carimbos "AI DE VOCÊS"; HIPÓCRITAS grande
  {
    de: M.disse - 0.15, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const hit = M.hipocritas;
      return (
        <>
          <F n="ep9/patio" />
          <S_>
            <Lideres a={a} x={1060} expr={a > hit ? "espanto" : "calmo"} olho={[-14, -4]} />
            {Array.from({ length: 7 }, (_, i) => (
              <PopIn key={i} a={a} t={M.sete + i * 0.13} x={190 + (i % 4) * 230} y={260 + Math.floor(i / 4) * 150} rot={[-8, 6, -4, 9, -6, 5, -9][i]} s={0.85}>
                <g><rect x={-105} y={-46} width={210} height={92} rx={10} fill="none" stroke={COR.verm} strokeWidth={7} /><text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.verm}>AI DE VOCÊS</text></g>
              </PopIn>
            ))}
            <CarimboGrande texto="HIPÓCRITAS" a={a} de={hit} x={560} y={700} rot={-6} s={0.62} />
            <QuadroImpacto a={a} t={hit} x={560} y={700} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.hipocritas], 20, 0.4),
    hud: () => <H>{ET("7 VEZES", M.sete, 1500, 360, 80, 3, COR.verm)}</H>,
  },
  // 33 · "Chamou de guias cegos." — um líder vendado guia uma fila que tropeça
  {
    de: T.I4c - 0.12, cam: push(1.0, 1.08, 960, 560, 1000, 560),
    cena: (a) => {
      const anda = ir(a, T.I4c, M.sepulcros, 0, 1);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {[0, 1, 2].map((i) => <Ps key={i} id={`gc${i}`} a={a} k={i} x={1100 + anda * 220 - i * 260} y={1060} s={1.1} rot={Math.sin(a * 6 + i) * 4} {...(i === 0 ? LIDER(0) : POVO(i))} expr={i === 0 ? "calmo" : "medo"} olho={[16, 0]}
              maoE={i === 0 ? [-60, -120] : [-60, -120]} maoD={i === 0 ? [180, -260] : [190, -220]} frente={i === 0 ? <Venda /> : null} />)}
            <Em x={1640} y={1040}><path d="M-120 0 C-80 40 80 40 120 0" fill="#3a2e26" stroke={COR.tinta} strokeWidth={6} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("GUIAS CEGOS", M.guias, 960, 320, 80, -3, COR.verm)}</H>,
  },
  // 34 · "De sepulcros pintados de branco: bonitos por fora, cheios de ossos por dentro." — raio-x revela os ossos
  {
    de: M.sepulcros - 0.3, cam: (a) => camEntre(a, M.sepulcros, M.dentro, [1.0, 960, 580], [1.15, 960, 600]),
    cena: (a) => {
      const raio = k01(a, M.cheios - 0.1, M.ossos + 0.2);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Em x={960} y={980} s={1.6}><Sepulcro raio={raio} /></Em>
            {raio > 0 && raio < 1 && <path d={`M${560 + raio * 800} 380 L${560 + raio * 800} 990`} stroke="#bfe0f0" strokeWidth={16} opacity={0.8} />}
            <Ov a={a} x={1600} y={1080} s={1.2} expr={raio > 0.5 ? "boquiaberta" : "doce"} reacao={raio > 0.5} olho={[-16, -10]} maoE={[-70, -140]} maoD={[70, -140]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.ossos], 12, 0.3),
    hud: () => <H>{ET("BONITO POR FORA", M.bonitos - 0.05, 560, 300, 64, -3)}{ET("OSSOS POR DENTRO", M.ossos - 0.1, 1360, 300, 64, 3, COR.verm)}</H>,
  },
  // 35 · "De raça de víboras." — a víbora se ergue e chia
  {
    de: M.raca - 0.2, cam: (a) => camEntre(a, M.raca, M.viboras + 0.6, [1.0, 960, 600], [1.25, 960, 560], Easing.out(Easing.cubic)),
    cena: (a) => (
      <>
        <F n="ep6/vale" />
        <S_>
          <Em x={960} y={980} s={2}><Vibora a={a} sobe={mola(a, M.viboras - 0.1, { damping: 9, stiffness: 200 })} /></Em>
          <QuadroImpacto a={a} t={M.viboras} x={1040} y={560} r={260} />
        </S_>
      </>
    ),
    tremor: (a) => tremor(a, [M.viboras], 14, 0.3),
    hud: () => <H>{ET("RAÇA DE VÍBORAS", M.raca, 960, 260, 84, -2, COR.verm)}</H>,
  },
  // 36 · "E disse por quê: vocês fecham a porta do reino. Não entram… e não deixam ninguém entrar." — os líderes barram a porta
  {
    de: T.I4d - 0.12, cam: (a) => camEntre(a, T.I4d, M.entrar + 0.5, [1.0, 960, 560], [1.08, 960, 540]),
    cena: (a) => {
      const empurra = a > M.deixam ? Math.sin((a - M.deixam) * 8) * 10 : 0;
      return (
        <>
          <F n="ep4/portao" />
          <S_>
            <Em x={960} y={1000} s={1.1}><Portao abre={0} /></Em>
            <Lideres a={a} x={750} y={1050} s={1.05} bracos expr="calmo" olho={[-10, -8]} />
            {[0, 1, 2].map((i) => <Ps key={i} id={`pv36${i}`} a={a} k={i} x={160 + i * 170 + (i === 2 ? empurra : 0)} y={1060} s={0.95} {...POVO(i + 1)} expr="triste" olho={[16, -6]} maoE={[-60, -120]} maoD={i === 2 ? [160, -230] : [70, -130]} />)}
            <Ov a={a} x={1620} y={1080} s={1.15} expr="triste" olho={[-16, -6]} maoE={[-140, -200]} maoD={[70, -130]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("FECHAM A PORTA", M.fecham - 0.05, 960, 220, 76, -3, COR.verm)}{ET("E NÃO DEIXAM NINGUÉM ENTRAR", M.deixam - 0.1, 960, 340, 56, 2)}<Carimbo texto="MT 23:13" de={q(M.fecham)} /></H>,
  },
  // 37 · "Mas olha como ele termina esse mesmo capítulo:" — o livro de Mateus; a lupa desce no fim da página
  {
    de: T.I4e - 0.15, cam: push(1.0, 1.1, 960, 600, 1100, 680),
    cena: (a) => {
      const lx = ir(a, M.olha, M.capitulo, 1500, 1200, Easing.inOut(Easing.cubic));
      const ly = ir(a, M.olha, M.capitulo, 340, 720, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="ep8/escrivaninha" />
          <S_>
            <Em x={960} y={650}><LivroGrande w={940} h={500} abre={1} titulo="MATEUS" capa="#6b3a2a"
              esq={<g>{["AI DE VÓS…", "GUIAS CEGOS…", "SEPULCROS…", "VÍBORAS…"].map((l, i) => <text key={i} x={0} y={-150 + i * 70} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.verm}>{l}</text>)}</g>}
              dir={<g><text x={0} y={-150} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill={COR.tinta}>CAPÍTULO 23</text><text x={0} y={120} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.tinta}>v. 37 …</text></g>} /></Em>
            <Em x={lx} y={ly}><Lupa r={100} /></Em>
          </S_>
        </>
      );
    },
  },
  // 38 · "Jerusalém, Jerusalém… quantas vezes eu quis juntar os teus filhos" — Jesus no monte olhando a cidade; lágrima
  {
    de: T.J3 - 0.12, cam: (a) => camEntre(a, T.J3, M.filhos + 0.4, [1.0, 960, 560], [1.18, 760, 520]),
    cena: (a) => (
      <>
        <F n="ep7/vila" />
        <S_>
          <Brilho cx={960} cy={300} rx={700} ry={260} cor="#f6c98a" op={0.35} />
          <Ps id="j38" a={a} x={560} y={1080} s={1.8} {...JESUS} expr="triste" boca={0.1 + 0.5 * fala("J3", a)} olho={[18, -6]} maoE={[-70, -120]} maoD={[150, -230]}
            frente={<LagrimaP k={k01(a, M.jerusalem2, M.quantas)} />} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("JERUSALÉM, JERUSALÉM…", M.jerusalem, 1300, 300, 70, -2)}<Carimbo texto="MT 23:37" de={q(M.jerusalem + 0.3)} /></H>,
  },
  // 39 · "como a galinha junta os pintinhos debaixo das asas. E vocês não quiseram." — os pintinhos fogem da asa
  {
    de: M.galinha - 0.35, cam: (a) => camEntre(a, M.galinha, M.quiseram + 0.5, [1.1, 960, 600], [1.0, 960, 560]),
    cena: (a) => {
      const abre = k01(a, M.galinha, M.asas);
      const foge = k01(a, M.naoQ - 0.2, M.quiseram + 0.4);
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <Em x={960} y={1000} s={2.2}><Galinha abre={abre} a={a} pintos={foge > 0 ? 0 : 5} /></Em>
            {foge > 0 && [0, 1, 2, 3, 4].map((i) => {
              const dir = i < 2 ? -1 : 1;
              const x = 960 + (-264 + i * 132) + dir * foge * (500 + i * 80);
              return (
                <g key={i} transform={`translate(${x} ${1044 - Math.abs(Math.sin(a * 14 + i)) * 20}) scale(${2.2 * dir * -1} 2.2)`}>
                  <ellipse cx={0} cy={-20} rx={22} ry={20} fill="#f6d65a" stroke={COR.tinta} strokeWidth={4} />
                  <circle cx={-10} cy={-42} r={14} fill="#f6d65a" stroke={COR.tinta} strokeWidth={4} />
                  <path d="M-22 -42 L-30 -38 L-22 -35 Z" fill="#e8a040" stroke={COR.tinta} strokeWidth={2} />
                </g>
              );
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DEBAIXO DAS ASAS", M.asas - 0.3, 960, 230, 70, -2)}{ET("E VOCÊS NÃO QUISERAM", M.naoQ - 0.2, 960, 340, 64, 2, COR.verm)}</H>,
  },
  // 40 · "A raiva dele terminou em dor." — close: as sobrancelhas soltam, a lágrima cai; o coração racha
  {
    de: T.I4f - 0.12, cam: push(1.15, 1.3, 960, 520, 900, 480),
    cena: (a) => {
      const dor = k01(a, M.terminou - 0.2, M.dor + 0.3);
      const [sx, sy] = amassa(a, [M.dor], 0.15);
      return (
        <>
          <F n="ep7/vila" />
          <S_>
            <Em x={1380} y={460} s={0.7 * sx}><g transform={`scale(1 ${sy / sx})`}><CoracaoGrande racha={dor} /></g></Em>
            <Ps id="j40" a={a} x={760} y={1250} s={2.3} {...JESUS} expr={dor > 0.5 ? "triste" : "calmo"} olho={[14, 6]}
              frente={<><Bravo k={1 - dor} /><LagrimaP k={dor} /></>} />
            <Impacto a={a} de={M.dor} x={1380} y={460} r={140} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("A RAIVA…", M.raiva - 0.05, 1380, 160, 70, -3)}{ET("…VIROU DOR", M.dor - 0.1, 1380, 780, 80, 2, COR.verm)}</H>,
  },
];
void Ov; void Impacto;
