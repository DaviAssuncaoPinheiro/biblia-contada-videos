// Planos do ep. 7 — item 4 "A separação" (ovelhas e bodes, Mt 25 + Mt 7) e o pedido de comentário "sou ovelha".
import { Easing } from "remotion";
import { COR, Carimbo } from "../../estilo/tintaPapel";
import { JESUS } from "../../estilo/personagens";
import { amassa, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, Em, ir, q, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Celular } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Diabinho } from "../06-miguel-vs-diabo/elenco";
import { Balao, Bd, ET, F, H, Ov, Plano, Ps, push, S_ } from "./comum";
import { MENDIGO, RICO } from "./elenco";
import { Grade, Interroga, k01, PaoIc, pk, Placa, PopIn, Txt, Visto } from "./fx";
import { T, fala, palavra as w } from "./tempos";
import { POVO } from "../06-miguel-vs-diabo/elenco";

export const M3_ = {
  quatro: T.I4a, separacao: w("I4a", "separação."),
  jesus: T.I4b, separar: w("I4b", "separar"), pastor: w("I4b", "pastor"), ovelhas: w("I4b", "ovelhas"), ovelhas2: w("I4b", "ovelhas", 2), direita: w("I4b", "direita."), bodes2: w("I4b", "bodes", 2), esquerda: w("I4b", "esquerda."),
  venham: T.J1, benditos: w("J1", "benditos"), fome: w("J1", "fome,"), comer: w("J1", "comer."), preso: w("J1", "preso,"), visitar: w("J1", "visitar."),
  confusas: w("I4c", "confusas:"), senhor: w("I4c", "Senhor,"), quando: w("I4c", "quando"), fome2: w("I4c", "fome?"),
  toda: T.J2, irmaos: w("J2", "irmãos"), pequenos: w("J2", "pequenos,"), mim: w("J2", "mim"),
  bodesD: T.I4d, pergunta: w("I4d", "pergunta:"), quandoD: w("I4d", "quando?"), eles: w("I4d", "Eles"), ignorando: w("I4d", "ignorando"), perceberam: w("I4d", "perceberam."),
  chega: w("I4e", "chega"), grupo: w("I4e", "grupo"), profetizou: w("I4e", "profetizou"), expulsou: w("I4e", "Expulsou"), fez: w("I4e", "Fez"), milagre: w("I4e", "milagre."),
  nunca: T.J3, afastem: w("J3", "Afastem-se"),
  naoB: T.I4f, usar: w("I4f", "usar"), nome: w("I4f", "nome"), ele: w("I4f", "Ele"), conhecer: w("I4f", "conhecer."),
  cta: T.M1, direito: w("M1", "direito"), escreve: w("M1", "escreve"), sou: w("M1", "sou"), ovelha: w("M1", "ovelha."),
};
const M = M3_;
const PASTOR = { ...JESUS, cajado: true, marcas: true };

// rebanho misturado → ovelhas à direita DELE (esquerda da tela), bodes à esquerda dele (direita da tela)
const REBANHO: { b: boolean; x0: number; y0: number; x1: number; y1: number; s: number }[] = [
  { b: false, x0: 620, y0: 980, x1: 330, y1: 960, s: 0.85 }, { b: true, x0: 820, y0: 1040, x1: 1420, y1: 990, s: 0.85 },
  { b: false, x0: 1120, y0: 1000, x1: 520, y1: 1050, s: 0.95 }, { b: true, x0: 1320, y0: 970, x1: 1620, y1: 950, s: 0.8 },
  { b: true, x0: 460, y0: 1060, x1: 1720, y1: 1060, s: 0.95 }, { b: false, x0: 1500, y0: 1050, x1: 160, y1: 1050, s: 0.9 },
];

export const PLANOS3: Plano[] = [
  // ================================================================ ITEM 4 — A SEPARAÇÃO
  // 32 · rebanho misturado no campo
  {
    de: M.quatro, virada: true, cam: push(1.0, 1.08, 960, 600),
    cena: (a) => (
      <>
        <F n="pasto" />
        <S_>
          {REBANHO.map((r, i) => r.b
            ? <Bd key={i} a={a} k={i} x={r.x0 + Math.sin(a * 2 + i) * 20} y={r.y0} s={r.s * 1.2} expr="sonso" esp={i % 2 === 0} />
            : <Ov key={i} a={a} k={i} x={r.x0 + Math.sin(a * 2 + i) * 20} y={r.y0} s={r.s * 1.2} expr="feliz" pulo={Math.abs(Math.sin(a * 6 + i)) * 10} />)}
        </S_>
      </>
    ),
    hud: () => <H>{ET("OVELHAS E BODES", M.separacao, 1300, 330, 66, 3)}</H>,
  },
  // 33 · Jesus pastor separa: ovelhas à direita dele, bodes à esquerda
  {
    de: M.jesus - 0.1, cam: push(1.05, 1.0, 960, 560),
    cena: (a) => (
      <>
        <F n="pasto" />
        <S_>
          <Ps id="past" a={a} x={960} y={900} s={1.35} {...PASTOR} expr="calmo" maoE={a > M.separar ? [-170, -250] : [-70, -110]} maoD={a > M.separar ? [170, -250] : [110, -150]} />
          {REBANHO.map((r, i) => {
            const t0 = (r.b ? M.bodes2 : M.ovelhas2) - 0.6 + (i % 3) * 0.08;
            const x = ir(a, t0, t0 + 0.6, r.x0, r.x1, Easing.inOut(Easing.quad)), y = ir(a, t0, t0 + 0.6, r.y0, r.y1);
            const anda = a > t0 && a < t0 + 0.6 ? Math.abs(Math.sin(a * 16)) * 16 : 0;
            const [sx, sy] = amassa(a, [t0 + 0.6], 0.15);
            return r.b
              ? <Bd key={i} a={a} k={i} x={x} y={y - anda} s={r.s * 1.15} ss={[sx, sy]} expr={a > t0 + 0.6 ? "confuso" : "sonso"} esp={r.x1 > r.x0} />
              : <Ov key={i} a={a} k={i} x={x} y={y - anda} s={r.s * 1.15} ss={[sx, sy]} expr={a > t0 + 0.6 ? "ri" : "feliz"} />;
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("À DIREITA DELE", M.ovelhas2, 400, 560, 60, -3, "#3d5a2a")}{ET("À ESQUERDA", M.bodes2, 1520, 560, 60, 3, COR.verm)}<Carimbo texto="MATEUS 25:32-33" de={q(M.pastor)} /></H>,
  },
  // 34 · "Venham, benditos do meu Pai. Eu tive fome… estava preso…" — Jesus de braços abertos; ícones pipocam
  {
    de: M.venham - 0.1, cam: push(1.1, 1.22, 960, 520, 960, 480),
    cena: (a) => (
      <>
        <F n="tronoGloria" />
        <S_>
          <Brilho cx={960} cy={520} rx={600} ry={500} cor="#fff3c4" op={0.8} />
          <Ps id="jb" a={a} x={960} y={1120} s={1.8} {...JESUS} marcas expr="sorriso" boca={fala("J1", a) || undefined} maoE={[-200, -300]} maoD={[200, -300]} />
          <PopIn a={a} t={M.fome - 0.05} x={420} y={460} s={1.3}><PaoIc /></PopIn>
          <PopIn a={a} t={M.preso - 0.05} x={1500} y={460} s={1.1}><Grade /></PopIn>
        </S_>
      </>
    ),
    hud: () => <H>{ET("“VENHAM, BENDITOS”", M.venham, 960, 150, 80, -2, "#5a3a10", "#f6dc8a")}</H>,
  },
  // 35 · "as ovelhas ficam confusas: Senhor, quando…?"
  {
    de: M.confusas - 0.6, cam: push(1.0, 1.1, 960, 560, 900, 560),
    cena: (a) => (
      <>
        <F n="pasto" />
        <S_>
          {[[420, 980, 1.0], [1420, 990, 1.0]].map(([x, y, s], i) => (
            <g key={i}><Ov a={a} k={i + 2} x={x} y={y} s={s} expr="surpresa" olho={[i ? -12 : 12, -6]} /><PopIn a={a} t={M.confusas + i * 0.15} x={x + 60} y={y - 360}><Interroga s={0.6} /></PopIn></g>
          ))}
          <Ov a={a} x={900} y={1040} s={1.55} expr={a > M.senhor ? "fala" : "surpresa"} boca={a > M.senhor ? fala("I4c", a) || undefined : undefined} maoE={[-120, -230]} maoD={[120, -230]} />
          <Balao x={1280} y={330} texto={"SENHOR, QUANDO\nTE VIMOS COM FOME?"} k={pk(a, M.quando - 0.1)} tam={46} cauda={[-160, 120]} />
        </S_>
      </>
    ),
  },
  // 36 · "a um desses meus irmãos mais pequenos, foi a mim" — a ovelha dá pão ao pequeno; ele brilha e vira Jesus
  {
    de: M.toda - 0.1, cam: push(1.0, 1.12, 960, 560, 1100, 560),
    cena: (a) => {
      const vira = k01(a, M.mim - 0.3, M.mim + 0.3);
      return (
        <>
          <F n="vila" />
          <S_>
            <Ov a={a} x={700} y={1000} s={1.45} expr="doce" maoD={[150, -150]} objD={a < M.pequenos ? <g transform="translate(20 -10) scale(0.5)"><PaoIc /></g> : undefined} />
            <g opacity={1 - vira}><Ps id="pq" a={a} x={1240} y={1010} s={1.0} {...MENDIGO} expr={a > M.pequenos ? "sorriso" : "triste"} esp maoE={[-120, -160]} objE={a > M.pequenos ? <g transform="scale(0.5)"><PaoIc /></g> : undefined} /></g>
            {vira > 0 && <Brilho cx={1240} cy={700} rx={420 * vira} ry={480 * vira} cor="#fff3c4" op={0.9} />}
            {vira > 0 && <g opacity={vira}><Ps id="jm" a={a} x={1240} y={1010} s={1.4} {...JESUS} marcas expr="sorriso" brilho={0.4} esp maoE={[-120, -160]} /></g>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("OS MAIS PEQUENOS", M.pequenos, 1240, 170, 66, 3)}{ET("“FOI A MIM”", M.mim, 960, 300, 84, -2, COR.verm)}<Carimbo texto="MATEUS 25:40" de={q(M.mim)} /></H>,
  },
  // 37 · "os bodes fazem a mesma pergunta: quando?"
  {
    de: M.bodesD - 0.1, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => (
      <>
        <F n="pasto" />
        <S_>
          {[[560, 1000, 1.3], [960, 1030, 1.5], [1360, 1000, 1.3]].map(([x, y, s], i) => (
            <Bd key={i} a={a} k={i} x={x} y={y} s={s} expr="confuso" olho={[i === 0 ? 6 : i === 2 ? -6 : 0, -4]} maoE={[-110, -220]} maoD={[110, -220]} />
          ))}
          <Balao x={960} y={300} texto="QUANDO?" k={pk(a, M.quandoD - 0.1)} tam={84} cauda={[0, 130]} />
        </S_>
      </>
    ),
  },
  // 38 · "passaram a vida inteira ignorando Jesus, e nem perceberam" — o bode passa no celular sem ver
  {
    de: M.eles - 0.1, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const bx = ir(a, M.eles, M.perceberam, 1700, 700);
      const nota = a > M.perceberam;
      return (
        <>
          <F n="vila" />
          <S_>
            <Brilho cx={760} cy={720} rx={240} ry={300} cor="#fff3c4" op={0.45 + (nota ? 0.4 : 0)} />
            <Ps id="pq2" a={a} x={760} y={1010} s={1.0} {...MENDIGO} expr="triste" maoE={[-110, -170]} />
            {nota && <g opacity={k01(a, M.perceberam, M.perceberam + 0.3)}><Ps id="jm2" a={a} x={760} y={1010} s={1.05} {...JESUS} marcas expr="triste" brilho={0.3} maoE={[-110, -170]} /></g>}
            <Bd a={a} x={bx} y={1020 - (nota ? 0 : Math.abs(Math.sin(a * 9)) * 10)} s={1.35} expr={nota ? "susto" : "tedio"} olho={nota ? [-14, 0] : [0, 6]} maoD={[60, -200]} esp
              objD={nota ? undefined : <g transform="translate(0 -20) scale(0.55)"><Celular /></g>} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("IGNORANDO JESUS", M.ignorando, 1240, 220, 70, 3, COR.verm)}</H>,
  },
  // 39 · "E aí chega aquele grupo do começo… profetizou, expulsou demônio, fez milagre" — checklist orgulhosa
  {
    de: M.chega - 0.6, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => {
      const itens = [{ t: M.profetizou, s: "PROFETIZEI" }, { t: M.expulsou, s: "EXPULSEI DEMÔNIO" }, { t: M.fez, s: "FIZ MILAGRE" }];
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            {[0, 1, 2].map((i) => <Ps key={i} id={"g" + i} a={a} k={i} x={300 + i * 230} y={1020} s={1.15} {...(i === 1 ? RICO : POVO(i + 2))} expr="sorriso" maoE={[-70, -110]} maoD={i === 1 ? [120, -300] : [70, -110]} />)}
            <g transform="translate(1340 520) rotate(2)">
              <path d="M-360 -300 L360 -310 L370 300 L-366 310 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={6} />
              <Txt x={0} y={-220} t="“NÃO FIZEMOS?”" tam={56} cor={COR.verm} />
              {itens.map((it, i) => (
                <g key={i} opacity={k01(a, it.t - 0.1, it.t + 0.1)}>
                  <Txt x={-300} y={-110 + i * 130} t={it.s} tam={52} anc="start" />
                  <PopIn a={a} t={it.t + 0.15} x={270} y={-125 + i * 130} s={0.9}><Visto /></PopIn>
                </g>
              ))}
            </g>
            {a > M.expulsou && a < M.expulsou + 1 && <Em x={ir(a, M.expulsou, M.expulsou + 1, 900, 1950)} y={ir(a, M.expulsou, M.expulsou + 1, 600, 200)} rot={(a - M.expulsou) * 500}><Diabinho fase={a * 8} /></Em>}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("AQUELE GRUPO", M.grupo, 440, 400, 66, -3)}</H>,
  },
  // 40 · "Nunca conheci vocês. Afastem-se de mim." — Jesus sério; a porta se fecha (hit-stop)
  {
    de: M.nunca - 0.1, cam: push(1.15, 1.25, 960, 480),
    cena: (a) => {
      const hit = M.afastem + 0.1;
      const lt = congela(a, [hit], 5);
      const fecha = ir(lt, hit - 0.35, hit, 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <F n="tronoBranco" />
          <S_>
            <Ps id="jn" a={a} x={960} y={1150} s={1.9} {...JESUS} marcas expr="triste" boca={fala("J3", a) || undefined} maoE={[-80, -120]} maoD={[200, -260]} />
            {fecha > 0 && (
              <g>
                {[-1000 + 1000 * fecha - 40, 1960 - 1000 * fecha].map((x0, i) => (
                  <g key={i} transform={`translate(${x0} 0)`}>
                    <rect x={0} y={-40} width={1000} height={1160} fill="#5a3f30" stroke={COR.tinta} strokeWidth={8} />
                    {[200, 400, 600, 800].map((x) => <path key={x} d={`M${x} -40 L${x} 1120`} stroke="#3e2a1f" strokeWidth={6} />)}
                    {[180, 820].map((y) => <rect key={y} x={0} y={y} width={1000} height={46} fill="#3b3a40" stroke={COR.tinta} strokeWidth={5} />)}
                    {[180, 820].map((y) => [80, 300, 520, 740, 940].map((x) => <circle key={y + "-" + x} cx={x} cy={y + 23} r={9} fill="#8a8a90" stroke={COR.tinta} strokeWidth={3} />))}
                    <circle cx={i === 0 ? 900 : 100} cy={540} r={52} fill="none" stroke="#3b3a40" strokeWidth={16} />
                    <circle cx={i === 0 ? 900 : 100} cy={540} r={52} fill="none" stroke={COR.tinta} strokeWidth={3} />
                  </g>
                ))}
              </g>
            )}
            <QuadroImpacto a={a} t={hit} x={960} y={540} r={380} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.afastem + 0.1], 20, 0.45),
    hud: () => <H>{ET("“NUNCA CONHECI VOCÊS”", M.nunca, 960, 170, 80, -2, "#fff7e8", COR.verm)}<Carimbo texto="MATEUS 7:23" de={q(M.nunca + 0.3)} /></H>,
  },
  // 41 · "Não basta usar o nome de Jesus. Ele precisa te conhecer." — crachá riscado → abraço
  {
    de: M.naoB - 0.1, cam: push(1.0, 1.1, 960, 560),
    cena: (a) => {
      const abraco = a > M.ele - 0.1;
      return (
        <>
          <F n={abraco ? "tronoGloria" : "tronoBranco"} />
          <S_>
            {!abraco && (
              <>
                <g transform="translate(960 480) rotate(-4) scale(1.6)"><Placa texto="“EM TEU NOME…”" tam={70} /></g>
                <Xis a={a} de={M.nome + 0.2} cx={960} cy={480} tam={460} />
              </>
            )}
            {abraco && (
              <>
                <Brilho cx={960} cy={600} rx={520} ry={480} cor="#fff3c4" op={0.8} />
                <Ps id="ja" a={a} x={1060} y={1020} s={1.5} {...JESUS} marcas expr="sorriso" maoE={[-200, -200]} maoD={[60, -130]} />
                <Ov a={a} x={850} y={1010} s={1.3} expr="ri" maoD={[100, -200]} maoE={[-86, -66]} />
                <Brilhos a={a} pts={[[700, 360, 24], [1240, 340, 28], [980, 240, 20]]} />
              </>
            )}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO BASTA USAR O NOME", M.usar, 960, 300, 56, 2)}{ET("ELE PRECISA TE CONHECER", M.ele, 960, 170, 72, -2, COR.verm)}</H>,
  },
  // ================================================================ COMENTÁRIO — "SOU OVELHA"
  // 42 · ovelha segurando o celular; comentários "SOU OVELHA" pipocam
  {
    de: M.cta - 0.15, cam: push(1.0, 1.08, 960, 540),
    cena: (a) => (
      <>
        <F n="pasto" />
        <S_>
          <Ov a={a} x={560} y={1020} s={1.7} expr={a > M.sou ? "ri" : "fala"} boca={a < M.sou ? fala("M1", a) || undefined : undefined} maoD={[110, -200]}
            objD={<g transform="translate(20 -60) scale(0.9)"><Celular><Txt x={0} y={-10} t="🐑" tam={46} /></Celular></g>} pulo={a > M.ovelha ? Math.abs(Math.sin((a - M.ovelha) * 8)) * 20 : 0} />
          {[0, 1, 2, 3, 4].map((i) => {
            const t0 = M.escreve + i * 0.35;
            return <PopIn key={i} a={a} t={t0} x={1300 + (i % 2) * 120} y={220 + i * 150} rot={i % 2 ? 3 : -3}><Placa texto={i === 4 ? "SOU OVELHA ❤" : "SOU OVELHA 🐑"} tam={50} fundo={i % 2 ? "#fbf6ec" : COR.papelClaro} /></PopIn>;
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("LADO DIREITO", M.direito, 560, 170, 70, -3)}</H>,
  },
];
