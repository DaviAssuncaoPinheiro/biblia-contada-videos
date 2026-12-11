// Planos do ep. 12 — item 2 "quando a regra vale mais do que você" (Mc 3:1-5), item 3 "quando dizem que você é pequeno demais" (Mc 10:13-16)
// e o "escreve aqui: eu tenho lugar". O item 2 começa na volta da pausa (cenaSinagoga).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { amassa, arco, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { DISCIPULO, JESUS } from "../../estilo/personagens";
import { Brilhos, camEntre, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Balao } from "../05-o-que-o-diabo-nao-pode/comum";
import { RoloAcusacao } from "../05-o-que-o-diabo-nao-pode/elenco";
import { k01, PopIn } from "../07-juizo-final/fx";
import { BalaoComentario, Selo } from "../08-o-que-deus-nao-pode/elenco";
import { LIDER } from "../11-coisas-que-deus-odeia/elenco";
import { F, Gloria, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { Bravo, CRIANCA, LagrimaP, MAO_SECA } from "./elenco";
import { SeloItem } from "./planos1";
import { fala, T, palavra as w } from "./tempos";

export const M2_ = {
  regra: w("I2a", "regra"), voce: w("I2a", "você."),
  sabado: w("I2b", "sábado,"), homem: w("I2b", "homem"), mao: w("I2b", "mão"), religiosos: w("I2b", "religiosos"), olhando: w("I2b", "olhando,"), curar: w("I2b", "curar"), acusar: w("I2b", "acusar"),
  perguntou: w("I2c", "perguntou:"), bem: w("I2c", "bem"), mal: w("I2c", "mal?"), ninguem: w("I2c", "Ninguém"),
  cinco: w("I2d", "cinco:"), olhou: w("I2d", "olhou"), raiva: w("I2d", "raiva…"), triste: w("I2d", "triste,"), coracao: w("I2d", "coração"),
  estende: w("I2e", "estende"), ficou: w("I2e", "ficou"), boa: w("I2e", "boa."),
  caso: w("I2f", "caso."), jesusF: w("I2f", "Jesus,"), pessoa: w("I2f", "pessoa."),
  pequeno: w("I3a", "pequeno"), demais: w("I3a", "demais"),
  criancas: w("I3b", "crianças"), tocar: w("I3b", "tocar"), discipulos: w("I3b", "discípulos"), brigavam: w("I3b", "brigavam"),
  catorze: w("I3c", "catorze:"), jesusC: w("I3c", "Jesus"), indignado: w("I3c", "indignado."),
  deixem: w("J2", "Deixem"), virem: w("J2", "virem"), porque: w("J2", "Porque"), reino: w("J2", "reino"), elas: w("J2", "elas."),
  pegou: w("I3d", "pegou"), colo: w("I3d", "colo"), abencoou: w("I3d", "abençoou."),
  ocupado: w("I3e", "ocupado"), pra: w("I3e", "Pra"), nunca: w("I3e", "nunca"),
  longe: w("M1", "longe"), escreve: w("M1", "escreve"), eu: w("M1", "eu"), lugar: w("M1", "lugar."), fica: w("M1", "fica,"), quarta: w("M1", "quarta"), pesada: w("M1", "pesada."),
};
const M = M2_;

/** fariseus sentados de lado, olhando de canto */
const Fariseus: React.FC<{ a: number; x: number; olho?: [number, number]; s?: number; expr?: "calmo" | "surpresa" | "espanto" | "medo" | "fala"; gap?: number }> = ({ a, x, olho = [-16, 4], s = 1.05, expr = "calmo", gap = 190 }) => (
  <g>
    {[0, 1, 2].map((i) => <Ps key={i} id={`fr${i}`} a={a} k={i} x={x + i * gap} y={1050 + (i % 2) * 14} s={s} {...LIDER(i)} expr={expr} olho={olho} maoE={[-30, -150]} maoD={[30, -150]} />)}
  </g>
);

/** homem da mão seca: mão direita encolhida e cinza; `estende` 0..1 abre o braço; `cura` 0..1 dá cor */
export const HomemMao: React.FC<{ a: number; x: number; y: number; s?: number; estende?: number; cura?: number; expr?: "triste" | "espanto" | "choro-alegre" | "calmo" | "sorriso"; id?: string }> = ({ a, x, y, s = 1.2, estende = 0, cura = 0, expr = "triste", id = "hm" }) => {
  const mx = 50 + 150 * estende, my = -150 - 70 * estende;
  return (
    <Ps id={id} a={a} x={x} y={y} s={s} {...MAO_SECA} expr={expr} olho={[-12, 0]} maoE={[-60, -120]} maoD={[mx, my]}
      frente={cura < 1 ? <g opacity={1 - cura}><circle cx={mx} cy={my} r={22} fill="#9a9488" stroke={COR.tinta} strokeWidth={4} /><path d={`M${mx - 10} ${my - 6} q6 6 0 12 M${mx + 4} ${my - 10} q6 6 0 14`} stroke={COR.tinta} strokeWidth={2.4} fill="none" /></g> : null} />
  );
};

/** balança de dois pratos: `incl` em graus (negativo = prato esquerdo desce) */
const Balanca: React.FC<{ incl: number; esq?: React.ReactNode; dir?: React.ReactNode }> = ({ incl, esq, dir }) => {
  const r = (incl * Math.PI) / 180, L = 430;
  const ex = -L * Math.cos(r), ey = -L * Math.sin(r), dx = L * Math.cos(r), dy = L * Math.sin(r);
  const prato = (x: number, y: number, c?: React.ReactNode) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L-130 200 M0 0 L130 200" stroke={COR.tinta} strokeWidth={4} />
      <g transform="translate(0 200)">{c}</g>
      <path d="M-150 200 Q0 250 150 200 Z" fill="#c9a24a" stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
  return (
    <g>
      <path d="M-20 0 L-30 520 L30 520 L20 0 Z" fill="#8a6440" stroke={COR.tinta} strokeWidth={6} />
      <path d="M-160 520 L160 520 L130 470 L-130 470 Z" fill="#8a6440" stroke={COR.tinta} strokeWidth={6} />
      {prato(ex, ey, esq)}
      {prato(dx, dy, dir)}
      <g transform={`rotate(${incl})`}><rect x={-L - 10} y={-14} width={2 * L + 20} height={28} rx={12} fill="#a07a4c" stroke={COR.tinta} strokeWidth={6} /></g>
      <circle cx={0} cy={0} r={30} fill="#c9a24a" stroke={COR.tinta} strokeWidth={6} />
    </g>
  );
};

/** livro grosso de regras */
const LivroRegras: React.FC = () => (
  <g strokeLinejoin="round">
    <rect x={-150} y={-190} width={300} height={190} rx={10} fill="#5a3a2a" stroke={COR.tinta} strokeWidth={6} />
    <rect x={-138} y={-30} width={276} height={22} fill="#f2e3c0" stroke={COR.tinta} strokeWidth={3} />
    <text x={0} y={-90} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill="#f2e3c0">REGRAS</text>
  </g>
);

/** cena de abertura do item 2 (volta da pausa): selo 2; a regra pesa mais na balança do que a ovelha */
export const cenaSinagoga = (a: number) => {
  const cai = ir(a, M.regra - 0.3, M.regra, -700, 0, Easing.in(Easing.quad));
  const incl = a < M.regra ? 0 : -16 * mola(a, M.regra, { damping: 8, stiffness: 160 });
  return (
    <>
      <F n="ep7/casa" />
      <S_>
        <Em x={960} y={430}>
          <Balanca incl={incl}
            esq={a > M.regra - 0.3 ? <g transform={`translate(0 ${cai})`}><LivroRegras /></g> : null}
            dir={a > M.voce - 0.1 ? <PopIn a={a} t={M.voce - 0.1} x={0} y={0} s={0.62}><Ov a={a} x={0} y={0} expr="nervosa" olho={[-14, -6]} maoE={[-70, -140]} maoD={[70, -140]} suor /></PopIn> : null} />
        </Em>
        <SeloItem a={a} t={T.I2a + 0.2} n={2} x={960} y={200} s={0.8} />
        <Impacto a={a} de={M.regra} x={530} y={830} r={130} n={8} />
      </S_>
    </>
  );
};

export const PLANOS2: Plano[] = [
  // ================================================================ ITEM 2 · A REGRA ACIMA DE VOCÊ (I2a é a volta da pausa)
  // 16 · "Era sábado, na sinagoga. Tinha um homem com a mão seca." — close no homem; a mão
  {
    de: T.I2b - 0.12, cam: (a) => camEntre(a, M.homem, M.mao + 0.5, [1.0, 960, 560], [1.3, 900, 520]),
    cena: (a) => (
      <>
        <F n="ep7/casa" />
        <S_>
          <HomemMao a={a} x={900} y={1080} s={1.6} />
          <Impacto a={a} de={M.mao} x={900 + 50 * 1.6} y={1080 - 150 * 1.6} r={70} />
        </S_>
      </>
    ),
  },
  // 17 · "E os religiosos ficaram olhando, esperando Jesus curar pra poder acusar ele." — olhos de lado; o rolo de acusação
  {
    de: M.religiosos - 0.2, cam: (a) => camEntre(a, M.religiosos, M.acusar + 0.5, [1.0, 1100, 560], [1.12, 1200, 540]),
    cena: (a) => {
      const vira = a > M.olhando ? Math.sin(a * 3) * 14 : 0;
      const rolo = ir(a, M.acusar - 0.2, M.acusar + 0.5, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Ps id="j17" a={a} x={300} y={1060} s={1.2} {...JESUS} expr="calmo" olho={[16, 0]} />
            <HomemMao a={a} x={560} y={1070} s={1.15} />
            <Fariseus a={a} x={1000} olho={[-18 + vira * 0.2, 2]} gap={200} />
            {rolo > 0 && <Em x={1640} y={560} rot={-6}><RoloAcusacao comp={80 + rolo * 360} titulo="ACUSAÇÃO" /></Em>}
          </S_>
        </>
      );
    },
  },
  // 18 · "Jesus perguntou: no sábado, é permitido fazer o bem ou fazer o mal? Ninguém respondeu."
  {
    de: T.I2c - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep7/casa" />
        <S_>
          <Ps id="j18" a={a} x={520} y={1070} s={1.6} {...JESUS} expr="fala" boca={0.15 + 0.5 * fala("I2c", a) * (a < M.ninguem ? 1 : 0)} olho={[18, 0]} maoE={[-60, -120]} maoD={[150, -260]} />
          <Fariseus a={a} x={1130} olho={[-14, 0]} expr={a > M.ninguem ? "medo" : "calmo"} />
          {a > M.perguntou && a < M.ninguem - 0.1 && <Balao x={820} y={330} texto={"FAZER O BEM\nOU O MAL?"} k={mola(a, M.perguntou)} tam={62} cauda={[-160, 180]} />}
          {a > M.ninguem - 0.1 && <Balao x={1320} y={420} texto="…" k={mola(a, M.ninguem - 0.1)} tam={110} cauda={[0, 170]} />}
        </S_>
      </>
    ),
  },
  // 19 · "Marcos 3:5: Jesus olhou pra eles com raiva… e triste, pela dureza do coração deles." — close: raiva, depois tristeza
  {
    de: T.I2d - 0.12, cam: (a) => camEntre(a, M.olhou, M.raiva + 0.4, [1.0, 960, 560], [1.3, 860, 480], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const raiva = k01(a, M.olhou, M.raiva + 0.1) * (1 - k01(a, M.triste - 0.2, M.triste + 0.3) * 0.7);
      const triste = k01(a, M.triste - 0.2, M.triste + 0.3);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Fariseus a={a} x={1260} olho={[-14, 0]} expr={a > M.raiva ? "medo" : "calmo"} s={1.05} />
            <Ps id="j19" a={a} x={760} y={1250} s={2.3} {...JESUS} expr={triste > 0.5 ? "triste" : "calmo"} olho={[18, 0]} maoE={[-70, -120]} maoD={[70, -120]}
              frente={<><Bravo k={raiva} /><LagrimaP k={k01(a, M.coracao - 0.3, M.coracao + 0.4)} /></>} />
            <Impacto a={a} de={M.raiva} x={1000} y={320} r={110} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.raiva], 10, 0.3),
    hud: () => <H><Carimbo texto="MC 3:5" de={q(M.cinco)} /></H>,
  },
  // 20 · "Aí disse pro homem: estende a mão. E a mão ficou boa."
  {
    de: T.I2e - 0.12, cam: (a) => camEntre(a, M.estende, M.boa + 0.5, [1.0, 960, 560], [1.16, 1000, 500]),
    cena: (a) => {
      const est = mola(a, M.estende, { damping: 12, stiffness: 120 });
      const cura = k01(a, M.ficou - 0.1, M.boa + 0.2);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            <Ps id="j20" a={a} x={460} y={1060} s={1.4} {...JESUS} expr="sorriso" olho={[16, 0]} maoE={[-60, -120]} maoD={[150, -220]} />
            {cura > 0 && <Brilho cx={1080 + 200 * est} cy={760 - 90 * est} rx={260 * cura} ry={260 * cura} cor="#fff1c4" op={0.8} />}
            <HomemMao a={a} x={1080} y={1070} s={1.45} estende={est} cura={cura} expr={cura > 0.6 ? "choro-alegre" : est > 0.3 ? "espanto" : "triste"} />
            <Brilhos a={a} pts={cura > 0.5 ? [[1260, 520, 22], [1420, 640, 18], [1300, 760, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 21 · "Pra eles, aquele homem era um caso. Pra Jesus, era uma pessoa." — a etiqueta "CASO" cai; Jesus põe a mão no ombro
  {
    de: T.I2f - 0.12, cam: (a) => camEntre(a, T.I2f, M.pessoa + 0.6, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => {
      const cai = ir(a, M.jesusF, M.jesusF + 0.7, 0, 1, Easing.in(Easing.quad));
      const chega = ir(a, M.jesusF - 0.1, M.pessoa, 0, 1, Easing.out(Easing.cubic));
      const cinza = 1 - k01(a, M.jesusF, M.pessoa + 0.2);
      return (
        <>
          <F n="ep7/casa" />
          <S_>
            {cinza < 1 && <Brilho cx={960} cy={700} rx={420} ry={420} cor="#fff1c4" op={0.6 * (1 - cinza)} />}
            <g style={{ filter: `grayscale(${cinza})` }}><HomemMao a={a} x={960} y={1080} s={1.5} cura={1} expr={cinza < 0.5 ? "sorriso" : "triste"} id="hm21" /></g>
            {a > M.caso - 0.2 && (
              <Em x={960 + cai * 120} y={800 + cai * 500} rot={-8 + cai * 70}>
                <PopIn a={a} t={M.caso - 0.2} x={0} y={0}>
                  <g><path d="M0 -150 L0 -60" stroke={COR.tinta} strokeWidth={4} /><rect x={-170} y={-70} width={340} height={130} rx={10} fill="#d9d4c7" stroke={COR.tinta} strokeWidth={6} /><text x={0} y={26} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={COR.tinta}>CASO</text></g>
                </PopIn>
              </Em>
            )}
            <Fariseus a={a} x={1380} s={0.95} olho={[-14, 0]} expr={a > M.jesusF ? "surpresa" : "calmo"} gap={170} />
            {a > M.jesusF - 0.1 && <Ps id="j21" a={a} x={-200 + chega * 760} y={1060} s={1.45} {...JESUS} expr="sorriso" olho={[16, -4]} maoE={[-60, -120]} maoD={[60 + 170 * chega, -150 - 120 * chega]} />}
          </S_>
        </>
      );
    },
  },

  // ================================================================ ITEM 3 · PEQUENO DEMAIS
  // 22 · "Três: quando dizem que você é pequeno demais pra ele." — selo 3; régua de altura mínima, a ovelha abaixo da linha
  {
    de: T.I3a - 0.12, virada: true, cam: (a) => camEntre(a, M.pequeno - 0.2, M.demais + 0.8, [1.0, 960, 540], [1.08, 1080, 580]),
    cena: (a) => {
      const sobe = k01(a, M.pequeno - 0.5, M.pequeno - 0.1);
      const kr = mola(a, M.pequeno - 0.15, { damping: 11, stiffness: 200 });
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            <g opacity={1 - sobe}><SeloItem a={a} t={T.I3a + 0.2} n={3} /></g>
            {a > M.pequeno - 0.15 && (
              <Em x={1240} y={1060} s={kr}>
                <g strokeLinejoin="round">
                  <rect x={-60} y={-760} width={120} height={760} fill="#c9a87a" stroke={COR.tinta} strokeWidth={6} />
                  {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M-60 ${-50 - i * 50} L${i % 2 ? -30 : -10} ${-50 - i * 50}`} stroke={COR.tinta} strokeWidth={4} />)}
                  <path d="M-200 -560 L260 -560" stroke={COR.verm} strokeWidth={12} strokeDasharray="30 16" />
                  <g transform="translate(330 -620) rotate(4)"><rect x={-160} y={-62} width={320} height={124} rx={10} fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} /><text x={0} y={-6} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={COR.verm}>ALTURA</text><text x={0} y={44} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill={COR.verm}>MÍNIMA</text></g>
                </g>
              </Em>
            )}
            {a > M.pequeno - 0.15 && <Ov a={a} x={1000} y={1075} s={1.25} expr={a > M.demais ? "triste" : "surpresa"} olho={[16, -18]} maoE={[-70, -140]} maoD={[70, -140]} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I3a + 0.2], 14, 0.3),
  },
  // 23 · "Traziam crianças pra Jesus tocar nelas." — as crianças correm até ele
  {
    de: T.I3b - 0.12, cam: push(1.0, 1.06, 960, 560, 900, 560),
    cena: (a) => (
      <>
        <F n="ep8/estrada" />
        <S_>
          {[0, 1, 2, 3].map((i) => {
            const x = ir(a, T.I3b + i * 0.15, M.tocar + 0.4 + i * 0.15, -200 - i * 140, 420 + i * 170, Easing.out(Easing.quad));
            const pulo = Math.abs(Math.sin(a * 10 + i)) * 20;
            return <Ps key={i} id={`c23${i}`} a={a} k={i} x={x} y={1060 - pulo} s={0.62} {...CRIANCA(i)} expr="sorriso" olho={[16, -4]} maoE={[-70, -200]} maoD={[80, -200]} />;
          })}
          <Ps id="j23" a={a} x={1550} y={1060} s={1.4} {...JESUS} expr="sorriso" olho={[-16, 0]} maoE={[-150, -220]} maoD={[60, -120]} />
        </S_>
      </>
    ),
  },
  // 24 · "E os discípulos brigavam com quem trazia." — braços abertos barrando; balão "AGORA NÃO!"
  {
    de: M.discipulos - 0.3, cam: (a) => camEntre(a, M.discipulos, M.brigavam + 1.0, [1.0, 960, 560], [1.12, 860, 540]),
    cena: (a) => {
      const barra = mola(a, M.brigavam - 0.1, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            {[0, 1, 2, 3].map((i) => <Ps key={i} id={`c24${i}`} a={a} k={i} x={240 + i * 130 - barra * 60} y={1060} s={0.62} {...CRIANCA(i)} expr={barra > 0.5 ? "triste" : "sorriso"} olho={[16, 4]} />)}
            {[0, 1].map((i) => <Ps key={i} id={`d24${i}`} a={a} k={i} x={900 + i * 260} y={1060} s={1.25} {...DISCIPULO(i)} expr="fala" boca={0.4} olho={[-16, 0]} maoE={[-80 - 120 * barra, -200 - 40 * barra]} maoD={[80 + 80 * barra, -180]} />)}
            {a > M.brigavam - 0.1 && <Balao x={700} y={330} texto="AGORA NÃO!" k={mola(a, M.brigavam - 0.1)} tam={64} cauda={[220, 170]} />}
            <Ps id="j24" a={a} x={1650} y={1060} s={1.3} {...JESUS} expr="calmo" olho={[-16, 0]} />
          </S_>
        </>
      );
    },
  },
  // 25 · "Marcos 10:14: Jesus ficou indignado. E disse:" — Jesus vira; os discípulos se encolhem
  {
    de: T.I3c - 0.12, cam: (a) => camEntre(a, M.jesusC, M.indignado + 0.4, [1.0, 960, 560], [1.25, 1100, 500], Easing.inOut(Easing.cubic)),
    cena: (a) => {
      const hit = M.indignado;
      const [sx, sy] = amassa(a, [hit], 0.2);
      return (
        <>
          <F n="ep8/estrada" />
          <S_>
            {[0, 1].map((i) => <Ps key={i} id={`d25${i}`} a={a} k={i} x={700 + i * 230} y={1060} s={1.2} rot={a > hit ? 6 : 0} {...DISCIPULO(i)} expr={a > hit ? "medo" : "calmo"} olho={[14, -4]} maoE={a > hit ? [-100, -260] : [-60, -120]} maoD={a > hit ? [40, -280] : [60, -120]} />)}
            <Ps id="j25" a={a} x={1350} y={1080} s={1.6} ss={[sx, sy]} {...JESUS} expr="fala" boca={0.2} olho={[-18, 0]} frente={<Bravo k={k01(a, hit - 0.3, hit)} />} maoE={[-140, -200]} maoD={[60, -120]} dedoE />
            <QuadroImpacto a={a} t={hit} x={1350} y={420} r={240} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.indignado], 14, 0.35),
    hud: () => <H><Carimbo texto="MC 10:14" de={q(M.catorze)} /></H>,
  },
  // 26 · "Deixem as crianças virem a mim. Não impeçam." — Jesus de joelhos, braços abertos; elas passam correndo
  {
    de: T.J2 - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => (
      <>
        <F n="ep8/estrada" />
        <S_>
          {[0, 1].map((i) => <Ps key={i} id={`d26${i}`} a={a} k={i} x={560 + i * 200} y={1060} s={1.15} {...DISCIPULO(i)} expr="surpresa" olho={[16, -4]} />)}
          <Ps id="j26" a={a} x={1420} y={1130} s={1.5} {...JESUS} expr="sorriso" boca={0.15 + 0.5 * fala("J2", a)} olho={[-16, 4]} maoE={[-200, -240]} maoD={[200, -240]} />
          {[0, 1, 2, 3].map((i) => {
            const t0 = M.virem - 0.1 + i * 0.2;
            const [px, py] = arco(a, t0, t0 + 0.9, [200 + i * 60, 1060], [1180 + (i % 2) * 120 + i * 40, 1060 + (i % 2) * 10], 120, Easing.out(Easing.quad));
            return <Ps key={i} id={`c26${i}`} a={a} k={i} x={a < t0 ? 200 + i * 60 - 400 : px} y={py} s={0.62} {...CRIANCA(i)} expr="sorriso" olho={[16, -6]} maoE={[-60, -220]} maoD={[90, -220]} />;
          })}
        </S_>
      </>
    ),
  },
  // 27 · "Porque o reino de Deus é dos que são como elas." — a luz; a ovelha entre as crianças
  {
    de: M.porque - 0.12, cam: (a) => camEntre(a, M.porque, M.elas + 0.4, [1.0, 960, 560], [1.1, 960, 520]),
    cena: (a) => {
      const luz = k01(a, M.reino - 0.2, M.reino + 0.4);
      return (
        <>
          <F n="ep8/ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={160} r={110 + 60 * luz} />
            <Brilho cx={960} cy={760} rx={500 + 300 * luz} ry={360} cor="#fff1c4" op={0.6 * luz} />
            {[0, 1, 2, 3].map((i) => <Ps key={i} id={`c27${i}`} a={a} k={i} x={[520, 760, 1180, 1420][i]} y={1060 - Math.abs(Math.sin(a * 6 + i)) * 16} s={0.62} {...CRIANCA(i)} expr="sorriso" olho={[0, -12]} maoE={[-90, -260]} maoD={[90, -260]} />)}
            <Ov a={a} x={970} y={1070} s={1.1} expr="feliz" olho={[0, -16]} maoE={[-120, -230]} maoD={[120, -230]} />
            <Brilhos a={a} pts={luz > 0.4 ? [[640, 560, 18], [1300, 560, 20], [960, 520, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 28 · "E pegou as crianças no colo e abençoou."
  {
    de: T.I3d - 0.12, cam: push(1.04, 1.14, 960, 560, 960, 500),
    cena: (a) => {
      const sobe = mola(a, M.pegou, { damping: 12, stiffness: 140 });
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {a > M.abencoou - 0.1 && <Brilho cx={960} cy={560} rx={420} ry={420} cor="#fff1c4" op={0.55} />}
            <Ps id="j28" a={a} x={900} y={1080} s={1.6} {...JESUS} expr="sorriso" olho={[10, -4]} maoE={[-30, -100 - 60 * sobe]} maoD={a > M.abencoou ? [80, -380] : [110, -130 - 60 * sobe]} />
            <Ps id="c28" a={a} x={1000} y={1000 - 170 * sobe} s={0.62} {...CRIANCA(0)} expr="sorriso" olho={[-10, -12]} maoE={[-70, -150]} maoD={[70, -150]} />
            {[1, 2, 3].map((i) => <Ps key={i} id={`c28${i}`} a={a} k={i} x={[520, 1340, 1540][i - 1]} y={1060} s={0.62} {...CRIANCA(i)} expr="sorriso" olho={[i === 1 ? 16 : -16, -8]} maoE={[-70, -200]} maoD={[70, -200]} />)}
            <Brilhos a={a} pts={a > M.abencoou ? [[860, 440, 20], [1120, 460, 18], [1000, 360, 16]] : []} />
          </S_>
        </>
      );
    },
  },
  // 29 · "Os discípulos acharam que ele tava ocupado demais. Pra você, ele nunca tá." — a placa OCUPADO cai; ele abre os braços pra ovelha
  {
    de: T.I3e - 0.12, cam: (a) => camEntre(a, M.pra - 0.2, M.nunca + 0.8, [1.0, 960, 560], [1.12, 1060, 540]),
    cena: (a) => {
      const cai = ir(a, M.pra - 0.1, M.pra + 0.5, 0, 1, Easing.in(Easing.quad));
      const abre = mola(a, M.pra + 0.1);
      const anda = ir(a, M.pra + 0.1, M.nunca + 0.4, 0, 1, Easing.out(Easing.cubic));
      return (
        <>
          <F n="ep7/pasto" />
          <S_>
            {abre > 0.3 && <Brilho cx={1240} cy={760} rx={380} ry={380} cor="#fff1c4" op={0.55 * abre} />}
            <Ps id="j29" a={a} x={1260} y={1070} s={1.55} {...JESUS} expr="sorriso" olho={[-16, 4]} maoE={[-80 - 120 * abre, -140 - 100 * abre]} maoD={[80 + 90 * abre, -140 - 90 * abre]} />
            {cai < 1 && (
              <Em x={1260 + cai * 160} y={880 + cai * 300} rot={-4 + cai * 60}>
                <PopIn a={a} t={M.ocupado - 0.2} x={0} y={0}>
                  <g><path d="M-120 -170 L0 -260 L120 -170" stroke={COR.tinta} strokeWidth={5} fill="none" /><rect x={-230} y={-170} width={460} height={150} rx={12} fill="#f2e3c0" stroke={COR.tinta} strokeWidth={7} /><text x={0} y={-68} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={88} fill={COR.verm}>OCUPADO</text></g>
                </PopIn>
              </Em>
            )}
            <Ov a={a} x={420 + anda * 520} y={1075 - Math.abs(Math.sin(anda * 12)) * 14 * (1 - anda)} s={1.3} expr={anda > 0.5 ? "feliz" : "triste"} olho={[16, -10]} maoE={[-70, -140]} maoD={[80, -150]} />
            <Impacto a={a} de={M.pra + 0.5} x={1420} y={1060} r={90} n={6} />
          </S_>
        </>
      );
    },
  },

  // ================================================================ COMENTA
  // 30 · "Se alguém já te fez sentir longe demais de Deus, escreve aqui: eu tenho lugar." — o balão de comentário carimba
  {
    de: T.M1 - 0.15, virada: true, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const kb = mola(a, M.eu - 0.1, { damping: 10, stiffness: 240 });
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            {a > M.eu - 0.1 && <Em x={1200} y={430}><g transform={`scale(${(2.2 - 1.2 * kb) * 0.85}) rotate(-3)`}><BalaoComentario txt="EU TENHO LUGAR" tam={110} /></g></Em>}
            <Ov a={a} x={520} y={1080} s={1.7} expr={a > M.escreve ? "fala" : "triste"} boca={a > M.escreve ? 0.2 + 0.6 * fala("M1", a) : undefined} olho={[16, -14]} maoE={[-80, -150]} maoD={a > M.escreve ? [170, -320] : [80, -160]} />
            <QuadroImpacto a={a} t={M.eu} x={1200} y={430} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.eu], 12, 0.3),
  },
  // 31 · "E fica, que a quarta é a mais pesada." — o selo 4 despenca do alto como pedra
  {
    de: M.fica - 0.15, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const hit = M.pesada + 0.1;
      const y = ir(a, M.quarta, hit, -300, 600, Easing.in(Easing.quad));
      const [sx, sy] = amassa(a, [hit], 0.3);
      return (
        <>
          <F n="ep8/biblioteca" />
          <S_>
            <Em x={1200} y={y} rot={a > hit ? 4 : -10}><g transform={`scale(${2 * sx} ${2 * sy})`}><Selo n={4} r={110} /></g></Em>
            <Impacto a={a} de={hit} x={1200} y={820} r={220} n={10} />
            <Ov a={a} x={500} y={1080} s={1.5} expr={a > hit ? "boquiaberta" : "nervosa"} reacao={a > hit} suor={a > hit} olho={[16, -6]} maoE={[-130, -240]} maoD={[130, -240]} />
            <QuadroImpacto a={a} t={hit} x={1200} y={760} r={260} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.pesada + 0.1], 26, 0.5),
  },
];
void M.curar; void M.bem; void M.mal; void M.colo; void M.longe; void M.lugar; void M.deixem; void M.criancas; void M.sabado;
