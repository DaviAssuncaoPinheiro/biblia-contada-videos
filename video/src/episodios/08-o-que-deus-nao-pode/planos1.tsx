// Planos do ep. 8 — gancho (0–25 s) e item 1 "Deus não pode mentir pra você" (Abraão).
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE, Nota, XErrado } from "../../estilo/tintaPapel";
import { amassa, arco, balanco, congela, QuadroImpacto, tremor } from "../../estilo/dinamica";
import { Brilhos, camEntre, CarimboGrande, Em, Impacto, ir, mola, q } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Ampulheta } from "../06-miguel-vs-diabo/elenco";
import { LivroGrande } from "../07-juizo-final/elenco";
import { Interroga, k01, pk, PopIn } from "../07-juizo-final/fx";
import { ET, F, Gloria, H, OndaVoz, Ov, Plano, Ps, push, S_ } from "./comum";
import { ABRAAO, Bebe, Berco, Estrela4, Folhinha, ListaErros, RoloFechado, SARA, Selo } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M1_ = {
  nao: w("H1", "Não"), impossivel: w("H1", "impossível"), escrito: w("H1", "escrito:"), hebreus: w("H1", "Hebreus"),
  imagina: T.H2, lista: w("H2", "lista"), falhar: w("H2", "falhar"), esquece: w("H2", "Esquece."),
  quatro: w("H3", "quatro"), quarta: w("H3", "quarta"), contradizer: w("H3", "contradizer"), terceira: w("H3", "terceira."),
  guarda: T.H4, final: w("H4", "final."),
  um: T.I1a, mentir: w("I1a", "mentir"),
  abraao: w("I1b", "Abraão"), setenta: w("I1b", "setenta"), prometeu: w("I1b", "prometeu:"),
  grande: w("D1", "grande"), nacao: w("D1", "nação."),
  filho: w("I1c", "filho."), ano: w("I1c", "ano."), dez: w("I1c", "Dez."), vinte: w("I1c", "Vinte."), cem: w("I1c", "cem"), sara: w("I1c", "Sara,"), noventa: w("I1c", "noventa."),
  genesis: w("I1d", "Gênesis"), senhor: w("I1d", "Senhor"), dito: w("I1d", "dito."), nasceu: w("I1d", "Nasceu"), isaque: w("I1d", "Isaque."), vinteC: w("I1d", "Vinte"), depois: w("I1d", "depois."),
  hebreus1: w("I1e", "Hebreus"), impossivel1: w("I1e", "impossível"), minta: w("I1e", "minta."),
  esperando: w("I1f", "esperando"), promessa: w("I1f", "promessa"), demora: w("I1f", "demora"), mentira: w("I1f", "mentira."),
};
const M = M1_;

/** caneta vermelha grande (o "fiscal" que a gente imagina) */
const Caneta: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot})`} stroke={COR.tinta} strokeWidth={6} strokeLinejoin="round">
    <rect x={-26} y={-300} width={52} height={250} rx={14} fill={COR.verm} />
    <rect x={-26} y={-300} width={52} height={60} rx={14} fill={COR.verm2} />
    <path d="M-26 -50 L26 -50 L0 20 Z" fill="#e9dcc0" />
    <path d="M-8 0 L8 0 L0 20 Z" fill={COR.verm} />
  </g>
);

/** os 4 selos alinhados (posições fixas usadas no gancho e no item 4) */
export const SELOS: [number, number][] = [[480, 470], [800, 440], [1120, 470], [1440, 440]];

export const PLANOS1: Plano[] = [
  // ================================================================ GANCHO
  // 1 · quadro 0: ovelha enorme olhando pra cima, "DEUS PODE TUDO?" já na tela; "NÃO" carimbado
  {
    de: 0, cam: (a) => camEntre(a, M.nao - 0.12, M.nao + 0.1, [1.28, 960, 470], [1.0, 960, 540], Easing.out(Easing.cubic)),
    cena: (a) => {
      const hit = M.nao;
      const [sx, sy] = amassa(a, [hit], 0.3);
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Ov a={a} x={960} y={1130} s={2.2} ss={[sx, sy]} expr={a > hit ? "boquiaberta" : "doce"} olho={a > hit ? [0, 0] : [0, -14]}
              maoE={a > hit ? [-130, -240] : [-70, -150]} maoD={a > hit ? [130, -240] : [70, -150]} reacao={a > hit} />
            <CarimboGrande texto="NÃO" a={a} de={hit} x={960} y={330} rot={-7} s={1.1} />
            <QuadroImpacto a={a} t={hit} x={960} y={330} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.nao], 22, 0.45),
    hud: () => <H>{ET("DEUS PODE TUDO?", -0.4, 960, 120, 92, -3)}</H>,
  },
  // 2 · "Tem coisa que é impossível pra Deus" — luz no alto, ovelha intrigada
  {
    de: M.nao + 0.55, cam: push(1.0, 1.08, 960, 520),
    cena: (a) => (
      <>
        <F n="ceuAberto" />
        <S_>
          <Gloria a={a} x={960} y={260} r={230} pulso={pk(a, M.impossivel) * 0.6} />
          <Ov a={a} x={1350} y={1010} s={1.45} expr="surpresa" olho={[-10, -14]} maoE={[-70, -150]} maoD={[60, -250]} />
          <PopIn a={a} t={M.impossivel - 0.1} x={1520} y={560} s={1.1}><Interroga /></PopIn>
        </S_>
      </>
    ),
    
  },
  // 3 · "Tá escrito: Hebreus 6:18" — livro abre na escrivaninha, carimbo na página
  {
    de: M.escrito - 0.45, cam: (a, de) => camEntre(a, de, M.hebreus + 1.2, [1.0, 960, 560], [1.16, 960, 520]),
    cena: (a) => {
      const de = M.escrito - 0.45;
      const abre = ir(a, de, de + 0.45, 0, 1, Easing.out(Easing.back(1.4)));
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            <Em x={960} y={560}><LivroGrande w={980} h={520} abre={abre} titulo="HEBREUS" capa="#6b3a2a" brilho={0.6 * k01(a, M.hebreus, M.hebreus + 0.4)} /></Em>
            {a > M.hebreus && <Em x={1190} y={560} s={0.9}><g transform={`scale(${1 + 0.6 * (1 - mola(a, M.hebreus))})`}><Selo n="6:18" r={130} rot={-8} /></g></Em>}
            <Impacto a={a} de={M.hebreus} x={1190} y={560} r={120} />
            <Ov a={a} x={330} y={1080} s={1.2} expr="surpresa" olho={[16, -6]} maoE={[-50, -130]} maoD={[90, -160]} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.hebreus], 12, 0.3),
    hud: () => <H><Carimbo texto="HB 6:18" de={q(M.hebreus)} /></H>,
  },
  // 4 · "Você imagina Deus lá em cima, com uma lista dos seus erros, esperando você falhar de novo"
  {
    de: M.imagina - 0.1, cam: (a) => camEntre(a, M.lista, M.esquece, [1.0, 960, 540], [1.12, 960, 470]),
    cena: (a) => {
      const comp = ir(a, M.lista - 0.1, M.lista + 0.9, 0, 640, Easing.out(Easing.back(1.1)));
      const marcas = Math.floor(ir(a, M.falhar - 1.4, M.esquece - 0.2, 0, 6.99));
      const toque = Math.sin(a * 18) * 8;
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            {comp > 0 && <Em x={960} y={110}><ListaErros comp={comp} marcas={marcas} /></Em>}
            {a > M.lista + 0.6 && <Em x={1300 + (marcas % 2) * 10} y={250 + marcas * 64 + toque}><Caneta rot={28} /></Em>}
            <Ov a={a} x={420} y={1040} s={1.5} expr={a > M.lista ? "nervosa" : "triste"} olho={a > M.lista ? [16, -14] : [0, 0]} suor={a > M.lista + 0.5}
              maoE={[-70, -140]} maoD={[60, -150]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("LÁ EM CIMA…", M.imagina + 0.3, 1500, 230, 60, 3)}</H>,
  },
  // 5 · "Esquece." — X vermelho, a lista sobe e some
  {
    de: M.esquece - 0.06, cam: push(1.12, 1.0, 960, 470, 960, 540),
    cena: (a) => {
      const lt = congela(a, [M.esquece], 5);
      const comp = ir(lt, M.esquece + 0.55, M.esquece + 0.95, 640, 0, Easing.in(Easing.back(1.4)));
      const sobe = ir(lt, M.esquece + 0.95, M.esquece + 1.25, 0, -900, Easing.in(Easing.quad));
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Em x={960} y={110 + sobe}><ListaErros comp={comp} marcas={7} /></Em>
            <XErrado cx={960} cy={430} tam={520} de={q(M.esquece)} />
            <Ov a={a} x={420} y={1040} s={1.5} expr={a > M.esquece + 0.6 ? "feliz" : "boquiaberta"} olho={[16, -14]} maoE={[-70, -140]} maoD={[60, -150]} />
            <QuadroImpacto a={a} t={M.esquece} x={960} y={430} r={300} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.esquece], 18, 0.4),
    hud: () => <H>{ET("ESQUECE.", M.esquece, 1460, 860, 96, -3, COR.verm)}</H>,
  },
  // 6 · "São quatro coisas que Deus não pode fazer com você. E a quarta parece contradizer a terceira."
  {
    de: T.H3 - 0.05, cam: (a) => camEntre(a, M.quarta - 0.2, M.terceira + 0.3, [1.0, 960, 540], [1.18, 1280, 500]),
    cena: (a) => (
      <>
        <F n="escrivaninha" />
        <S_>
          {/* pergaminho estendido na mesa */}
          <path d="M240 300 L1680 286 L1690 700 L232 712 Z" fill="#f2e3c0" stroke={COR.tinta} strokeWidth={6} />
          <text x={960} y={370} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={COR.tinta}>O QUE DEUS NÃO PODE FAZER</text>
          {SELOS.map(([x, y], i) => {
            const t = M.quatro + 0.12 + i * 0.32;
            if (a < t) return null;
            const k = mola(a, q(t) / 30, { damping: 10, stiffness: 240 });
            const treme = i === 3 && a > M.quarta ? Math.sin(a * 40) * 6 * Math.max(0, 1 - (a - M.quarta) * 0.8) : 0;
            const destaque = (i === 3 && a > M.quarta) || (i === 2 && a > M.terceira - 0.15);
            return (
              <g key={i}>
                {destaque && <Brilho cx={x} cy={y + 60} rx={190} ry={190} cor="#fff1c4" op={0.9} />}
                <Em x={x + treme} y={y + 60} rot={treme}><g transform={`scale(${(2 - k) * (destaque ? 1.15 : 1)})`}><Selo n={i + 1} r={110} rot={[-8, 6, -4, 9][i]} /></g></Em>
                <Impacto a={a} de={t} x={x} y={y + 60} r={90} n={6} />
              </g>
            );
          })}
          {a > M.contradizer - 0.1 && (
            <g>
              <path d={`M1420 640 C1360 ${720} 1200 720 1140 640`} stroke={COR.verm} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`${400 * k01(a, M.contradizer - 0.1, M.contradizer + 0.3)} 400`} />
              <PopIn a={a} t={M.contradizer + 0.25} x={1280} y={760} s={0.9}><Interroga /></PopIn>
            </g>
          )}
        </S_>
      </>
    ),
    hud: () => <H>{ET("4 COISAS", M.quatro, 960, 170, 92, -2, COR.verm)}</H>,
  },
  // 7 · "Guarda essa lista. Ela volta no final." — a lista enrolada vai pro bolso da ovelha
  {
    de: T.H4 - 0.05, cam: push(1.05, 1.15, 960, 560),
    cena: (a) => {
      const [x, y, r] = arco(a, T.H4, T.H4 + 0.8, [960, 200], [1080, 760], 120, Easing.inOut(Easing.cubic));
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            <Ov a={a} x={960} y={1080} s={1.9} expr={a > M.final ? "fala" : "nervosa"} olho={[10, -20]} maoE={[-80, -170]} maoD={a > T.H4 + 0.7 ? [110, -250] : [140, -300]} />
            <Em x={x} y={y} rot={r * 0.4 + 10} s={0.8}><RoloFechado /></Em>
          </S_>
        </>
      );
    },
    
  },

  // ================================================================ ITEM 1 — NÃO PODE MENTIR
  // 8 · "Um: Deus não pode mentir pra você." — selo 1 carimba sobre o céu estrelado
  {
    de: T.I1a - 0.12, virada: true, cam: push(1.0, 1.1, 960, 540),
    cena: (a) => {
      const t = T.I1a + 0.2;
      const k = mola(a, q(t) / 30, { damping: 10, stiffness: 220 });
      return (
        <>
          <F n="estrelas" />
          <S_>
            {a > t && <Brilho cx={960} cy={480} rx={360} ry={360} cor="#fff1c4" op={0.5} />}
            {a > t && <Em x={960} y={480}><g transform={`scale(${(2.2 - 1.2 * k) * 1.6})`}><Selo n={1} r={110} rot={-6} /></g></Em>}
            <Impacto a={a} de={t} x={960} y={480} r={170} />
            {a > M.mentir - 0.1 && <XErrado cx={960} cy={760} tam={260} de={q(M.mentir + 0.25)} />}
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [T.I1a + 0.2], 14, 0.3),
    hud: () => <H>{ET("MENTIR", M.mentir - 0.05, 960, 760, 110, -3, COR.tinta)}</H>,
  },
  // 9 · "Abraão tinha setenta e cinco anos quando Deus prometeu:"
  {
    de: M.abraao - 0.15, cam: push(1.0, 1.1, 900, 560),
    cena: (a) => (
      <>
        <F n="estrada" />
        <S_>
          <Ps id="ab9" a={a} x={760} y={1010} s={1.55} {...ABRAAO(0.55)} expr={a > M.prometeu ? "surpresa" : "calmo"} olho={a > M.prometeu ? [6, -12] : [0, 0]}
            maoE={[-80, -130]} maoD={[86, -150]} />
          <Ps id="sa9" a={a} k={2} x={420} y={1000} s={1.35} {...SARA(0.5)} expr="calmo" maoE={[-60, -120]} maoD={[60, -120]} />
        </S_>
      </>
    ),
    hud: () => <H><Nota x={1160} y={520} grande="75 ANOS" pequena="de idade" de={q(M.setenta)} /><Carimbo texto="GN 12:4" de={q(M.setenta + 0.4)} /></H>,
  },
  // 10 · voz de Deus: "Eu vou fazer de você uma grande nação."
  {
    de: T.D1 - 0.1, cam: (a) => camEntre(a, T.D1, M.nacao + 0.4, [1.0, 960, 540], [1.08, 960, 500]),
    cena: (a) => {
      const pessoas = Math.floor(ir(a, M.grande, M.nacao + 0.6, 0, 18));
      return (
        <>
          <F n="ceuAberto" />
          <S_>
            <Gloria a={a} x={960} y={250} r={240} pulso={pk(a, M.grande) * 0.8} />
            <OndaVoz a={a} x={960} y={250} ts={[T.D1, M.grande, M.nacao]} r={160} />
            {/* a "grande nação": multidão de silhuetas que surge na linha do horizonte */}
            {Array.from({ length: pessoas }, (_, i) => {
              const x = 160 + ((i * 97) % 1600), y = 930 + ((i * 37) % 50), s = 0.5 + ((i * 13) % 10) / 40;
              return <Em key={i} x={x} y={y} s={s}><path d="M-30 0 L-24 -110 Q0 -130 24 -110 L30 0 Z M0 -128 m-26 0 a26 26 0 1 0 52 0 a26 26 0 1 0 -52 0" fill="#7a6a5a" stroke={COR.tinta} strokeWidth={5} /></Em>;
            })}
            <Ps id="ab10" a={a} x={960} y={1040} s={1.25} {...ABRAAO(0.55)} expr="espanto" olho={[0, -16]} maoE={[-140, -300]} maoD={[140, -300]} />
          </S_>
        </>
      );
    },
    
  },
  // 11 · "E ele não tinha nem um filho." — berço vazio na tenda
  {
    de: T.I1c - 0.08, cam: push(1.0, 1.12, 960, 620),
    cena: (a) => (
      <>
        <F n="tendaDentro" />
        <S_>
          <Ps id="ab11" a={a} x={560} y={1000} s={1.4} {...ABRAAO(0.6)} expr="triste" olho={[16, 10]} maoE={[-60, -110]} maoD={[70, -110]} />
          <Ps id="sa11" a={a} k={3} x={1360} y={1000} s={1.35} {...SARA(0.6)} expr="triste" olho={[-16, 10]} maoE={[-60, -120]} maoD={[50, -140]} />
          <Em x={960} y={930}><Berco /></Em>
        </S_>
      </>
    ),
    hud: () => <H><Nota x={960} y={560} grande="0 FILHOS" de={q(M.filho - 0.1)} /></H>,
  },
  // 12 · "Passou um ano. Dez. Vinte." — folhinha virando, os dois envelhecendo
  {
    de: M.ano - 0.7, cam: push(1.0, 1.08, 960, 560),
    cena: (a) => {
      const n = a < M.ano ? "0" : a < M.dez ? "1" : a < M.vinte ? "10" : "20";
      const vira = [M.ano, M.dez, M.vinte].map((t) => (a > t - 0.18 && a < t ? (a - t + 0.18) / 0.18 : 0)).reduce((x, y) => x + y, 0);
      const idade = ir(a, M.ano, M.vinte + 0.6, 0.6, 0.85);
      return (
        <>
          <F n="tendaDentro" />
          <S_>
            <Ps id="ab12" a={a} x={460} y={1000} s={1.3} {...ABRAAO(idade)} expr="triste" maoE={[-60, -110]} maoD={[70, -110]} />
            <Ps id="sa12" a={a} k={3} x={1460} y={1000} s={1.25} {...SARA(idade)} expr="triste" maoE={[-60, -120]} maoD={[50, -120]} />
            <Em x={960} y={500} s={1.25} rot={balanco(a, [M.ano, M.dez, M.vinte], 4)}><Folhinha n={n} vira={vira} /></Em>
          </S_>
        </>
      );
    },
  },
  // 13 · "Abraão fez cem anos. Sara, noventa." — sob as estrelas (Gn 15:5)
  {
    de: M.cem - 0.75, cam: push(1.0, 1.1, 960, 520),
    cena: (a) => (
      <>
        <F n="estrelas" />
        <S_>
          <Ps id="ab13" a={a} x={640} y={1010} s={1.45} {...ABRAAO(0.98)} expr="calmo" olho={[10, -18]} maoE={[-70, -110]} maoD={[60, -170]} />
          <Ps id="sa13" a={a} k={4} x={1240} y={1010} s={1.4} {...SARA(0.98)} expr="calmo" olho={[-10, -18]} maoE={[-60, -120]} maoD={[60, -120]} />
          {[[520, 220, 30], [880, 140, 24], [1300, 200, 34], [1620, 120, 22]].map(([x, y, r], i) => <PopIn key={i} a={a} t={M.cem - 0.6 + i * 0.15} x={x} y={y}><Estrela4 r={r} /></PopIn>)}
        </S_>
      </>
    ),
    hud: () => <H><Nota x={640} y={400} grande="100" pequena="anos" de={q(M.cem)} /><Nota x={1240} y={400} grande="90" pequena="anos" de={q(M.noventa)} /></H>,
  },
  // 14 · "Aí, Gênesis 21: o Senhor fez com Sara como tinha dito." — luz desce sobre a tenda
  {
    de: T.I1d - 0.1, virada: false, cam: (a) => camEntre(a, T.I1d, M.dito + 0.4, [1.0, 960, 540], [1.15, 1360, 600]),
    cena: (a) => {
      const luz = k01(a, M.senhor - 0.2, M.senhor + 0.5);
      return (
        <>
          <F n="manre" />
          <S_>
            {luz > 0 && <g opacity={luz}><path d="M1250 -40 L1610 -40 L1560 880 L1300 880 Z" fill="#fff3c4" opacity={0.75} /><Brilho cx={1430} cy={760} rx={320} ry={200} cor="#fff1c4" op={0.9} /></g>}
            <Brilhos a={a} pts={a > M.senhor ? [[1330, 500, 24], [1520, 420, 20], [1440, 640, 28]] : []} />
            {a > M.dito - 0.1 && <Em x={1430} y={420}><g transform={`scale(${(2 - mola(a, q(M.dito) / 30)) * 0.8})`}><Selo n={1} r={110} rot={-6} /></g></Em>}
            <Impacto a={a} de={M.dito} x={1430} y={420} r={100} />
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.dito], 10, 0.3),
    hud: () => <H><Carimbo texto="GN 21:1" de={q(M.genesis)} /></H>,
  },
  // 15 · "Nasceu Isaque. Vinte e cinco anos depois." — Sara rindo com o bebê
  {
    de: M.nasceu - 0.08, cam: push(1.05, 1.15, 960, 560),
    cena: (a) => {
      const [sx, sy] = amassa(a, [M.nasceu], 0.25);
      return (
        <>
          <F n="tendaDentro" />
          <S_>
            <Brilho cx={960} cy={600} rx={560} ry={420} cor="#fff1c4" op={0.7 * k01(a, M.nasceu, M.nasceu + 0.4)} />
            <Ps id="ab15" a={a} x={620} y={1010} s={1.4} ss={[sx, sy]} {...ABRAAO(0.98)} expr="choro-alegre" maoE={[-150, -280]} maoD={[90, -180]} />
            <Ps id="sa15" a={a} k={2} x={1180} y={1010} s={1.4} ss={[sx, sy]} {...SARA(0.98)} expr="choro-alegre" maoE={[-90, -170]} maoD={[60, -170]}
              objE={<g transform="translate(40 -40) scale(0.75)"><Bebe ri /></g>} />
            <Brilhos a={a} pts={[[900, 330, 30], [1320, 300, 24], [1460, 520, 20], [760, 480, 22]]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("ISAQUE", M.isaque, 1180, 240, 96, -3)}<Nota x={1440} y={760} grande="25 ANOS" pequena="depois da promessa" de={q(M.vinteC)} /></H>,
  },
  // 16 · "Hebreus usa essa história pra dizer: é impossível que Deus minta."
  {
    de: T.I1e - 0.08, cam: (a) => camEntre(a, T.I1e, M.minta + 0.5, [1.0, 960, 560], [1.12, 1100, 600]),
    cena: (a) => {
      const linhas = ["É IMPOSSÍVEL", "QUE DEUS", "MINTA"];
      const mostra = k01(a, M.impossivel1 - 0.2, M.minta + 0.3);
      return (
        <>
          <F n="escrivaninha" />
          <S_>
            <Em x={960} y={620}><LivroGrande w={920} h={490} abre={1} titulo="HEBREUS 6:18" capa="#6b3a2a" brilho={0.5}
              dir={<g>{linhas.map((l, i) => { const v = Math.max(0, Math.min(1, mostra * 3 - i)); return <text key={i} x={0} y={-110 + i * 110} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={78} fill={i === 2 ? COR.verm : COR.tinta}>{l.slice(0, Math.round(l.length * v))}</text>; })}</g>}
              esq={<g transform="translate(0 0) scale(1.2)"><Selo n={1} r={90} rot={-8} /></g>} /></Em>
          </S_>
        </>
      );
    },
    hud: () => <H><Carimbo texto="HB 6:18" de={q(M.hebreus1)} /></H>,
  },
  // 17 · "Se você tá esperando uma promessa há anos, demora não é mentira."
  {
    de: T.I1f - 0.08, cam: push(1.0, 1.12, 960, 600),
    cena: (a) => {
      const brilha = k01(a, M.mentira - 0.1, M.mentira + 0.4);
      return (
        <>
          <F n="estrelas" />
          <S_>
            <Ov a={a} x={760} y={1020} s={1.6} expr={a > M.mentira ? "doce" : "triste"} olho={a > M.mentira ? [16, -22] : [0, 8]}
              maoE={[-60, -130]} maoD={[90, -170]} objD={<g transform="translate(20 -40) scale(0.32)"><Ampulheta areia={ir(a, T.I1f, M.mentira, 0.7, 0.2)} a={a} /></g>} />
            {brilha > 0 && <Brilho cx={1400} cy={260} rx={300} ry={300} cor="#fff1c4" op={0.8 * brilha} />}
            <PopIn a={a} t={M.mentira - 0.05} x={1400} y={260} s={1.3}><Estrela4 r={70} cor="#fff6d8" /></PopIn>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("DEMORA ≠ MENTIRA", M.demora, 1340, 700, 84, 2, COR.verm)}</H>,
  },
];
