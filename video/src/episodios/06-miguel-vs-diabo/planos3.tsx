// Planos do ep. 6 — a parte que ninguém lê (Ap 12:11-12) e o final.
import React from "react";
import { Easing } from "remotion";
import { COR, Carimbo, FONTE } from "../../estilo/tintaPapel";
import { JESUS } from "../../estilo/personagens";
import { acao, amassa, arco, balanco, tremor, Velocidade } from "../../estilo/dinamica";
import { Brilhos, Em, ir, mola } from "../04-como-vai-ser-o-ceu/kit";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Aviaozinho, Livro, MarteloJuiz } from "../05-o-que-o-diabo-nao-pode/elenco";
import { Balao, ET, F, Gloria, H, Mg, Ov, Plano, Ps, push, S_, Sb } from "./comum";
import { Ampulheta, CartaoBatalha, Dragao, ListaNomes, Lupa, popK, POVO } from "./elenco";
import { T, palavra as w } from "./tempos";

export const M3_ = {
  r1: T.R1, parte: w("R1", "parte"), ninguem: w("R1", "ninguém"), le: w("R1", "lê."),
  logo: T.R2, quem: w("R2", "quem"), mais: w("R2", "mais"), venceu: w("R2", "venceu"), eNao: w("R2", "E"), nao: w("R2", "não"), anjos: w("R2", "anjos."),
  eles: T.R3, venceram: w("R3", "venceram"), sangue: w("R3", "sangue"), cordeiro: w("R3", "Cordeiro."), ePela: w("R3", "E"), palavra: w("R3", "palavra"), testemunho: w("R3", "testemunho"),
  gente: T.R4, creu: w("R4", "creu"), jesus: w("R4", "Jesus"), contou: w("R4", "contou"), se: w("R4", "Se"), cristo: w("R4", "Cristo,"), seu: w("R4", "seu"), nome: w("R4", "nome"), lista: w("R4", "lista."),
  r5: T.R5, diabo: w("R5", "diabo"), desceu: w("R5", "desceu"), raiva: w("R5", "raiva."), sabe: w("R5", "Sabe"), porque: w("R5", "Porque"), pouco: w("R5", "pouco"), tempo: w("R5", "tempo."),
  r6: T.R6, ganhando: w("R6", "ganhando."), e: w("R6", "É", 2), pressa: w("R6", "pressa."),
  f1: T.F1, perdeu: w("F1", "perdeu"), anjo: w("F1", "anjo."), perdeu2: w("F1", "Perdeu", 2), ceu: w("F1", "céu."), perdeu3: w("F1", "perdeu", 3), sangueF: w("F1", "sangue"), voce: w("F1", "Você"), venceuF: w("F1", "venceu."),
  f2: T.F2, batalha: w("F2", "batalha"), comenta: w("F2", "comenta:"), qual: w("F2", "qual"), tres: w("F2", "três"),
  f3: T.F3, proximo: w("F3", "próximo"), juizo: w("F3", "Juízo"), final: w("F3", "Final."),
};
const M = M3_;
const k01 = (a: number, t0: number, t1: number) => ir(a, t0, t1, 0, 1);

/** cruz com luz */
const CruzLuz: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <Brilho cx={0} cy={-260} rx={420} ry={420} cor="#fff3c4" op={0.85 * k} />
    <g stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round">
      <path d="M-34 0 L-30 -520 L30 -522 L34 0 Z" fill="#8a5d3b" />
      <path d="M-200 -400 L200 -404 L202 -346 L-202 -342 Z" fill="#8a5d3b" />
    </g>
  </g>
);
/** balão de luz (testemunho) */
const BalaoLuz: React.FC<{ k: number }> = ({ k }) => k <= 0.01 ? null : (
  <g transform={`scale(${k})`}>
    <circle r={46} fill="#fff3c4" opacity={0.6} />
    <path d="M-40 -26 C-40 -50 40 -50 40 -26 L40 14 C40 30 20 30 6 30 L-6 50 L-10 30 C-30 30 -40 30 -40 14 Z" fill="#fffaf0" stroke={COR.ouro} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-16 -8 L16 -8 M0 -24 L0 12" stroke={COR.ouro} strokeWidth={6} strokeLinecap="round" />
  </g>
);
/** vapor de raiva */
const Vapor: React.FC<{ a: number; x: number; y: number }> = ({ a, x, y }) => (
  <g>{[-1, 1].map((l) => [0, 1, 2].map((i) => { const t = ((a * 1.4) + i / 3) % 1; return <circle key={`${l}${i}`} cx={x + l * (40 + t * 90)} cy={y - t * 140} r={18 + t * 30} fill="#efe6d6" stroke={COR.tinta} strokeWidth={3} opacity={1 - t} />; }))}</g>
);

export const PLANOS3: Plano[] = [
  // 63 · R1 "E agora, a parte que quase ninguém lê." — Bíblia + lupa nas letras miúdas
  {
    de: M.r1 - 0.12, virada: true, cam: push(1.0, 1.35, 960, 600, 1060, 500),
    cena: (a) => {
      const lx = ir(a, M.parte, M.le + 0.3, 700, 1060, Easing.out(Easing.cubic));
      return (
        <>
          <F n="escuro" />
          <S_>
            <g transform="translate(960 760)"><Livro aberto={1} brilho={0.3} s={2.6} /></g>
            {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${1000} ${440 + i * 26} l${220 - (i % 3) * 30} 0`} stroke={COR.tinta} strokeWidth={4} opacity={0.5} />)}
            <text x={1110} y={540} fontFamily={FONTE.mao} fontSize={22} fill={COR.verm} textAnchor="middle">Ap 12:11</text>
            <g transform={`translate(${lx} 520)`}><Lupa r={140} /></g>
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("QUASE NINGUÉM LÊ", M.ninguem, 600, 200, 72, -3, COR.verm)}</H>,
  },
  // 64 · R2 "Logo depois, a Bíblia diz quem mais venceu o diabo nessa guerra. E não foram anjos." — a lista volta; anjos saem
  {
    de: M.logo - 0.12, cam: push(1.0, 1.06, 960, 540),
    cena: (a) => {
      const sai = k01(a, M.nao, M.anjos + 0.4);
      return (
        <>
          <F n="escuro" />
          <S_>
            <g transform="translate(1180 520) scale(1.0)"><ListaNomes titulo="DERROTARAM O DIABO" nomes={["MIGUEL", null, null, null, null]} mostra={1 + Math.floor(ir(a, M.mais, M.venceu + 0.6, 0, 4.99))} /></g>
            {[0, 1, 2].map((i) => {
              const x = 360 + i * 150 - sai * 900;
              return <Ps key={i} id={`an${i}`} a={a} k={i} x={x} y={980} s={0.62} {...POVO(0)} tunica="#fffdf6" brilho={0.7} cabelo="#e9c46a" barba="nenhuma" cabeloTipo="curto" expr="calmo" />;
            })}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("QUEM MAIS VENCEU?", M.quem, 1180, 120, 64, -2)}{ET("NÃO FORAM ANJOS", M.nao, 520, 420, 62, 3, COR.verm)}</H>,
  },
  // 65 · R3 "Eles o venceram pelo sangue do Cordeiro. E pela palavra do testemunho deles." — cruz com luz; balões de luz; o diabo encolhe
  {
    de: M.eles - 0.12, cam: push(1.0, 1.05, 960, 540),
    cena: (a) => {
      const luz = k01(a, M.sangue - 0.1, M.cordeiro + 0.3);
      const encolhe = 1 - 0.6 * k01(a, M.palavra, M.testemunho + 0.6);
      return (
        <>
          <F n="cruz" />
          <S_>
            <Brilho cx={940} cy={420} rx={520} ry={460} cor="#fff3c4" op={0.85 * luz} />
            {[0, 1, 2].map((i) => {
              const t = M.palavra + i * 0.25;
              return (
                <g key={i}>
                  <Ps id={`tes${i}`} a={a} k={i} x={1180 + i * 200} y={1000} s={0.78} {...POVO(i + 1)} expr={a > t ? "sorriso" : "calmo"} maoD={a > t ? [110, -280] : [70, -120]} />
                  <g transform={`translate(${1290 + i * 200} ${640 - (a > t ? 20 * Math.sin(a * 3 + i) : 0)})`}><BalaoLuz k={popK(k01(a, t, t + 0.3))} /></g>
                </g>
              );
            })}
            <Sb x={1660} y={560} s={0.7 * encolhe} expr={a > M.palavra ? "medo" : "bravo"} olho={[-12, 0]} fase={a * 6} suor={a > M.testemunho} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("SANGUE DO CORDEIRO", M.sangue, 520, 160, 66, -2, COR.verm)}{ET("O TESTEMUNHO", M.palavra, 1380, 300, 58, 3)}<Carimbo texto="AP 12:11" de={Math.round(M.eles * 30)} /></H>,
  },
  // 66 · R4 "Gente comum, que creu em Jesus e contou o que Deus fez." — fila de gente comum entra pulando + ovelha
  {
    de: M.gente - 0.12, cam: push(1.0, 1.05, 960, 560),
    cena: (a) => (
      <>
        <F n="campo" />
        <S_>
          {[0, 1, 2, 3, 4].map((i) => {
            const t0 = M.gente + i * 0.28, t1 = t0 + 0.5;
            const x1 = 300 + i * 300;
            if (a < t0) return null;
            const [x, y] = a < t1 ? arco(a, t0, t1, [x1 - 260, 1000], [x1, 1000], 120) : [x1, 1000];
            const ss = amassa(a, [t1], 0.22);
            const fala = a > M.contou && i % 2 === 0;
            return i === 4
              ? <Ov key={i} a={a} x={x} y={y} s={0.95} ss={ss} expr="feliz" olho={[-10, -4]} />
              : <Ps key={i} id={`pc${i}`} a={a} k={i} x={x} y={y} s={0.82} ss={ss} {...POVO(i)} expr={fala ? "fala" : "sorriso"} boca={fala ? 0.3 + 0.4 * Math.abs(Math.sin(a * 12 + i)) : undefined} />;
          })}
        </S_>
      </>
    ),
    hud: () => <H>{ET("GENTE COMUM", M.gente, 960, 170, 80, -2, COR.verm)}{ET("CREU E CONTOU", M.contou, 960, 300, 58, 2)}</H>,
  },
  // 67 · "Se você tá em Cristo, o seu nome tá nessa lista." — fecha o loop: VOCÊ em ouro; ovelha pula de alegria
  {
    de: M.se - 0.12, cam: push(1.0, 1.08, 960, 540, 1080, 520),
    cena: (a) => {
      const pulo = M.lista, pousa = pulo + 0.5;
      const [x, y] = a > pulo ? arco(a, pulo, pousa, [480, 990], [480, 990], 180) : [480, 990];
      const ss = amassa(a, [pulo, pousa], 0.28);
      const ouro = k01(a, M.seu, M.nome + 0.4);
      return (
        <>
          <F n="escuro" />
          <S_>
            <Brilho cx={1240} cy={660} rx={420} ry={110} cor="#fff3c4" op={0.7 * ouro} />
            <g transform="translate(1240 520)"><ListaNomes titulo="DERROTARAM O DIABO" nomes={["MIGUEL", "PEDRO", "MARIA", ouro > 0.05 ? "VOCÊ" : null]} destaque={3} ouro={ouro > 0.05 ? 3 : -1} brilho={ouro} /></g>
            <Ov a={a} x={x} y={y} s={1.25} ss={ss} expr={a > M.lista ? "ri" : "boquiaberta"} olho={[16, -6]} maoE={a > pulo ? [-120, -250] : undefined} maoD={a > pulo ? [120, -250] : undefined} />
            {a > pousa && <Brilhos a={a} pts={[[1500, 640, 22], [980, 700, 16], [1240, 560, 14], [480, 640, 18]]} />}
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("EM CRISTO", M.cristo, 480, 400, 66, -3)}{ET("SEU NOME TÁ NA LISTA", M.nome, 1240, 150, 58, 2, COR.verm)}</H>,
  },
  // 68 · R5 "E tem mais: o diabo desceu pra terra cheio de raiva. Sabe por quê?" — pisa forte, vermelho, soltando vapor
  {
    de: M.r5 - 0.12, cam: push(1.0, 1.06, 960, 560),
    cena: (a) => {
      const passos = [M.desceu + 0.1, M.desceu + 0.55, M.raiva, M.raiva + 0.45];
      const pisa = passos.reduce((s, t) => s + (a > t - 0.2 && a < t + 0.15 ? Math.sin(((a - t + 0.2) / 0.35) * Math.PI) : 0), 0);
      const x = ir(a, M.desceu, M.sabe, 700, 1100);
      const [desceX, desceY] = a < M.desceu + 0.1 ? arco(a, M.diabo - 0.1, M.desceu + 0.1, [900, -300], [700, 980], 0, Easing.in(Easing.quad)) : [x, 980];
      return (
        <>
          <F n="deserto" />
          <S_>
            <g style={{ filter: a > M.raiva - 0.3 ? "hue-rotate(-30deg) saturate(1.8)" : undefined }}>
              <Sb x={desceX} y={desceY - pisa * 30} s={1.2} ss={amassa(a, passos, 0.2)} expr="bravo" olho={a > M.sabe ? [16, -8] : [14, 4]} fase={a * 6} maoE={[-140, -90]} maoD={[140, -90]} chifre={balanco(a, passos, 10, 4)} />
            </g>
            {a > M.raiva - 0.2 && <Vapor a={a} x={desceX} y={desceY - 330} />}
            {passos.map((t) => <ellipse key={t} cx={desceX} cy={990} rx={160 * Math.max(0, 1 - Math.abs(a - t) * 4)} ry={18} fill={COR.tinta} opacity={0.25} />)}
          </S_>
          <H>{a > M.sabe && <Balao x={1460} y={420} texto="POR QUÊ?" k={mola(a, M.sabe)} tam={64} cauda={[-120, 140]} />}</H>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.desceu + 0.1, M.desceu + 0.55, M.raiva, M.raiva + 0.45], 8, 0.25),
    hud: () => <H>{ET("CHEIO DE RAIVA", M.raiva, 500, 200, 72, -3, COR.verm)}</H>,
  },
  // 69 · "Porque ele sabe que tem pouco tempo." — ampulheta quase vazia; diabo suando
  {
    de: M.porque - 0.12, cam: push(1.0, 1.1, 960, 540, 1000, 520),
    cena: (a) => (
      <>
        <F n="escuro" />
        <S_>
          <Em x={1200} y={520} s={1.25}><Ampulheta areia={ir(a, M.porque, M.tempo + 0.6, 0.2, 0.05)} a={a} /></Em>
          <Sb x={560} y={990} s={1.15} expr="medo" olho={[16, -10]} fase={a * 8} suor maoE={[-100, -240]} maoD={[100, -240]} />
        </S_>
      </>
    ),
    hud: () => <H>{ET("POUCO TEMPO", M.pouco, 1200, 170, 76, -2, COR.verm)}<Carimbo texto="AP 12:12" de={Math.round(M.porque * 30)} /></H>,
  },
  // 70 · R6 "Não é ele que tá ganhando. É ele que tá com pressa." — corre desesperado; ovelha tranquila
  {
    de: M.r6 - 0.12, cam: push(1.0, 1.04, 960, 560),
    cena: (a) => {
      const x = ((a - M.r6) * 900) % 2600 - 300;
      const corre = Math.sin(a * 22);
      return (
        <>
          <F n="campo" />
          <S_>
            {a > M.e - 0.2 && <Velocidade a={a} de={M.e - 0.2} ate={T.F1} x={x - 130} y={600} r={100} n={8} abre={60} />}
            <Sb x={x} y={720 - Math.abs(corre) * 20} s={0.55} rot={10} expr="susto" olho={[18, -4]} fase={a * 14} suor maoE={[-60 + corre * 80, -130]} maoD={[60 - corre * 80, -130]} />
            <Ov a={a} x={1660} y={1040} s={1.0} expr="doce" olho={[-10, -2]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("NÃO TÁ GANHANDO", M.ganhando - 0.3, 700, 200, 66, -3)}{ET("TÁ COM PRESSA", M.pressa - 0.3, 1300, 330, 72, 3, COR.verm)}</H>,
  },
  // 71 · F1 "O diabo perdeu pra um anjo. Perdeu o céu. E perdeu pro sangue do Cordeiro." — 3 cartões com ✔
  {
    de: M.f1 - 0.12, virada: true, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const cards = [
        { t: M.perdeu, x: 440, n: 1, r: "DN 10 · JD 9", tt: "PRA UM ANJO" },
        { t: M.perdeu2, x: 960, n: 2, r: "AP 12:9", tt: "O CÉU" },
        { t: M.perdeu3, x: 1480, n: 3, r: "AP 12:11", tt: "PRO CORDEIRO" },
      ];
      return (
        <>
          <F n="ceu" />
          <S_>
            {cards.map((c, i) => {
              const k = popK(k01(a, c.t - 0.1, c.t + 0.25));
              if (k <= 0.01) return null;
              return (
                <g key={i} transform={`translate(${c.x} 500) rotate(${(i - 1) * 4}) scale(${0.85 * k})`}>
                  <CartaoBatalha n={c.n} ref_={c.r} titulo={c.tt} check={k01(a, c.t + 0.5, c.t + 0.8)}>
                    {i === 0 && <g transform="translate(0 170) scale(0.4)"><Mg a={a} x={0} y={0} expr="firme" espRot={20} /></g>}
                    {i === 1 && <g transform="translate(0 170) scale(0.24)"><Dragao fase={a * 2} expr="tonto" /></g>}
                    {i === 2 && <g transform="translate(0 170) scale(0.5)"><CruzLuz k={1} /></g>}
                  </CartaoBatalha>
                </g>
              );
            })}
          </S_>
        </>
      );
    },
  },
  // 72 · "Você tá do lado que já venceu." — ovelha entre Miguel e Jesus; nascer do sol
  {
    de: M.voce - 0.12, cam: push(1.12, 1.0, 960, 540),
    cena: (a) => {
      const sol = k01(a, M.voce - 0.1, M.venceuF + 0.8);
      return (
        <>
          <F n="campo" />
          <S_>
            <Brilho cx={960} cy={560 - sol * 120} rx={900 * sol + 10} ry={600 * sol + 10} cor="#ffe7a8" op={0.75} />
            <Mg a={a} x={560} y={990} s={1.1} expr="sorri" espRot={-6} espBrilho={0.4} olho={[10, 0]} bat={Math.sin(a * 2) * 4} />
            <Ps id="jes2" a={a} x={1360} y={990} s={1.12} {...JESUS} expr="sorriso" olho={[-10, 2]} maoE={[-120, -180]} />
            <Ov a={a} x={960} y={1000} s={1.1} ss={amassa(a, [M.venceuF], 0.2)} expr={a > M.venceuF ? "ri" : "feliz"} olho={[0, -6]} />
          </S_>
        </>
      );
    },
    hud: () => <H>{ET("JÁ VENCEU", M.venceuF, 960, 200, 96, -2, COR.verm)}</H>,
  },
  // 73 · F2 "Manda esse vídeo pra alguém que tá no meio de uma batalha agora. E comenta: qual das três você não conhecia?"
  {
    de: M.f2 - 0.12, cam: push(1.0, 1.04, 960, 540),
    cena: (a) => {
      const lanca = M.f2 + 0.7;
      const [x, y, g] = arco(a, lanca, M.comenta - 0.2, [520, 760], [2100, 200], 260);
      const cards = [{ x: 560, n: 1 }, { x: 960, n: 2 }, { x: 1360, n: 3 }];
      const mostraCards = a > M.comenta - 0.1;
      return (
        <>
          <F n="ceu" />
          <S_>
            {!mostraCards && <Ov a={a} x={420} y={990} s={1.2} expr="feliz" olho={[14, -8]} maoD={a < lanca ? [40, -180] : [160, -300]} />}
            {!mostraCards && a > lanca && <g transform={`translate(${x} ${y}) rotate(${g}) scale(2)`}><Aviaozinho /></g>}
            {mostraCards && cards.map((c, i) => {
              const k = popK(k01(a, M.qual + i * 0.18, M.qual + i * 0.18 + 0.3));
              return (
                <g key={i} transform={`translate(${c.x} 520) rotate(${(i - 1) * 4}) scale(${k})`}>
                  <path d="M-160 -200 L160 -206 L166 200 L-164 206 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" />
                  <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={200} fill={COR.tinta}>{c.n}</text>
                  <text x={110} y={-110} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={90} fill={COR.verm}>?</text>
                  <text x={0} y={160} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={COR.tinta}>{["A ORAÇÃO", "O CORPO", "A GUERRA"][i]}</text>
                </g>
              );
            })}
            {mostraCards && <Ov a={a} x={1700} y={1000} s={0.85} expr="fala" olho={[-14, -6]} />}
          </S_>
        </>
      );
    },
    hud: (a) => <H>{a < M.comenta - 0.1 && ET("MANDA PRA QUEM TÁ NA BATALHA", M.f2, 960, 160, 58, -2)}{ET("COMENTA: QUAL DAS 3?", M.comenta, 960, 160, 66, 2, COR.verm)}</H>,
  },
  // 74 · F3 "Segue o Bíblia Contada. O próximo é: como vai ser o Juízo Final."
  {
    de: M.f3 - 0.12, virada: true, cam: push(1.0, 1.03, 960, 540),
    cena: (a) => {
      const k = mola(a, M.proximo - 0.2, { damping: 14, stiffness: 120 });
      const acena = Math.sin(a * 8) * 30;
      const bate = M.juizo + 0.1;
      const rot = acao(a, bate, -40, 20, { prep: 0.25, recuo: 0.1, dur: 0.1, sobra: 0.15 });
      return (
        <>
          <F n="ceu" />
          <S_>
            <Ov a={a} x={480} y={940} s={1.2} expr="ri" olho={[10, -6]} maoD={[110 + acena, -250]} />
            <g transform={`translate(${1400 + (1 - k) * 700} 0)`}>
              <path d="M-420 120 L420 110 L430 900 L-416 910 Z" fill="#2f2a3a" stroke={COR.tinta} strokeWidth={7} />
              <Gloria a={a} x={0} y={460} r={150} pulso={0.3} />
              <g transform="translate(0 520)"><path d="M-150 120 L-130 -60 L130 -60 L150 120 Z" fill="#fbf8f1" stroke={COR.tinta} strokeWidth={6} /></g>
              <g transform={`translate(230 700) rotate(${rot}) scale(1.1)`}><MarteloJuiz /></g>
              <text x={0} y={210} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill={COR.papelClaro}>PRÓXIMO:</text>
              <text x={0} y={860} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={60} fill={COR.ouro}>O JUÍZO FINAL</text>
            </g>
          </S_>
        </>
      );
    },
    tremor: (a) => tremor(a, [M.juizo + 0.1], 8, 0.25),
    hud: () => <H>{ET("SEGUE O BÍBLIA CONTADA", M.f3, 520, 300, 60, -3)}{ET("COMENTA: QUAL DAS 3?", M.f3 + 1.2, 520, 420, 46, 2, COR.verm)}</H>,
  },
];
