// Planos do ep. 23 — PARTE 7 (O1 → fim): objeção, Q10 bet (PECADO), final (J2) e LOOP para o quadro 0.
// O1: a ovelha folheia a Bíblia freneticamente e não acha. Q10: o celular de aposta (desenho LOCAL, sem logo) vibra, fichas saltam, a tia carimba.
// R10: lupa "BET" não encontrado (X) · Paulo escreve (1CO 6:12) · fios de marionete prendem a ovelha no celular ·
// "É pecado." = carimbo grande (hit-stop + tremor) e a tesoura corta os fios. F1: 10 cartões se empilham, Jesus entra. J2: dois cartões
// dourados, Jesus abraça a tia e a ovelha. F2: placar "?/10", a ovelha manda o vídeo, a tia carimba o próprio celular e o último quadro
// ENCAIXA no quadro 0 (sala da tia, tia à direita com o carimbo erguido, cerveja na mesinha) — o loop.
import React from "react";
import { Easing } from "remotion";
import type { Ap } from "../../estilo/apoio";
import { acao, amassa, congela, QuadroImpacto, SS, tremor } from "../../estilo/dinamica";
import { COR, FONTE } from "../../estilo/tintaPapel";
import { JESUS2 } from "../../estilo/v2/pessoa2";
import { Brilho } from "../04-como-vai-ser-o-ceu/cenas";
import { Brilhos, camEntre, Cam3, Impacto, mola, Xis } from "../04-como-vai-ser-o-ceu/kit";
import { boca, ET, fimFala, INICIO_PARTE, Ov, Plano, Ps, T, T_VER, w } from "./comum";
import { Caneca, MesaToalha } from "./elenco1";
import { BibliaFolheio, Bloquinho, CartaMini, CartaoDourado, CelBet, CelTia, Coracoes, FichasPulo, Fio, FolhasVoando, Lapis, LupaGrande, Notif, PAULO2, Pena, PlacarGrande, Tesoura, VideoZinho } from "./elenco7_pecas";
import { CarimboVeredito, CartaoPergunta, MarcaPecado, PERGUNTAS, Plaquinha, SalaTia, TextoDestaque, Tia } from "./quiz";

type Pt = [number, number];
const lerp = (x: number, y: number, k: number) => x + (y - x) * k;
const mix = (p: Pt, q: Pt, k: number): Pt => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const k01 = (a: number, t0: number, t1: number) => c01((a - t0) / (t1 - t0));
const V: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <g filter="url(#t2)">{children}</g>;
const cam = (z0: number, x0: number, y0: number, z1: number, x1: number, y1: number) => (a: number, de: number, ate: number): Cam3 => camEntre(a, de, ate, [z0, x0, y0], [z1, x1, y1]);

// ================================================================== âncoras (todas das palavras da narração)
const TV = w("R10", "É", 2); // "É pecado." — o 1º "é" do bloco é o de "tudo me é permitido" (T_VER[10] pega esse; ver relatório)
const A = {
  nem: w("O1", "nem"), assunto: w("O1", "assunto"),
  dez: T.Q10, celular: w("Q10", "celular"), apostar: w("Q10", "apostar"), bet: w("Q10", "bet"), pecadoQ: w("Q10", "pecado"),
  palavra: w("R10", "palavra"), bet2: w("R10", "bet"), nao: w("R10", "não"), biblia: w("R10", "Bíblia"),
  paulo: w("R10", "Paulo"), tudo: w("R10", "tudo"), perm: w("R10", "permitido"), mas2: w("R10", "mas", 2), nao2: w("R10", "não", 2),
  dominar: w("R10", "dominar"), nada: w("R10", "nada"), se: w("R10", "Se"), parar: w("R10", "parar"), ja: w("R10", "já"), dominou: w("R10", "dominou"),
  f1: T.F1, jesus: w("F1", "Jesus"), lista: w("F1", "lista"), toda: w("F1", "toda"), duas: w("F1", "duas"),
  ame: w("J2", "Ame"), deus: w("J2", "Deus"), cora: w("J2", "coração"), e2: w("J2", "E"), proximo: w("J2", "próximo"), mesmo: w("J2", "mesmo"),
  quantas: w("F2", "Quantas"), acertou: w("F2", "acertou"), comenta: w("F2", "Comenta"), numero: w("F2", "número"),
  manda: w("F2", "manda"), video: w("F2", "vídeo"), tua: w("F2", "tua"), tia: w("F2", "tia"), que: w("F2", "que"), tudo2: w("F2", "tudo"), pecadoF: w("F2", "pecado"),
};
const D = [
  INICIO_PARTE[7], A.nem - 0.15, T.Q10 - 0.13, A.apostar - 0.2, fimFala("Q10") - 0.38, T.R10 - 0.07, w("R10", "Mas") - 0.1, A.mas2 - 0.15,
  A.se - 0.15, TV - 0.15, T.F1 - 0.15, T.J2 - 0.12, A.e2 - 0.15, T.F2 - 0.12, w("F2", "E") - 0.1, A.que - 0.1,
];

/** golpe do carimbo da tia: 0 = erguido, 1 = no alvo (passa um pouco e assenta), volta a subir em `volta` */
const golpe = (a: number, ts: number, volta: number) =>
  acao(a, ts, 0, 1, { prep: 0.35, dur: 0.1, recuo: 0.18, sobra: 0.08, assenta: 0.3 }) * (1 - Easing.inOut(Easing.quad)(k01(a, volta, volta + 0.45)));

// ================================================================== O1 — a ovelha folheia a Bíblia (2 planos, mesma cena)
const faseFolha = (a: number) => {
  const v = 2.6;
  return a < A.nem ? v * (a - D[0]) : v * (A.nem - D[0]) + (v / 6) * (1 - Math.exp(-6 * (a - A.nem)));
};
const cenaO1 = (a: number) => {
  const busca = a < A.nem;
  const qm = mola(a, A.assunto - 0.05, { damping: 8, stiffness: 240 });
  return (
    <V>
      <SalaTia a={a} />
      <FolhasVoando a={a} cx={860} cy={640} n={busca ? 6 : 3} />
      <g transform={`translate(860 ${690 + Math.sin(a * 17) * (busca ? 6 : 2)}) rotate(${Math.sin(a * 9) * (busca ? 2.2 : 0.8)}) scale(0.95)`}>
        <BibliaFolheio f={faseFolha(a)} w={300} h={380} n={6} />
      </g>
      <G>
        <Ov x={400} y={1000} s={2.05} a={a} k={1} expr={busca ? "surpresa" : "triste"} vira={0.55} incl={busca ? Math.sin(a * 8) * 5 : 6}
          olho={busca ? [Math.sin(a * 8) * 30, 4] : [10, -6]} maoE={[84, -112 + Math.sin(a * 10) * 6]} maoD={[132, -128 + Math.cos(a * 10) * 6]} orelha={busca ? 0 : 0.7} reacao={!busca} />
        <Tia id="tia7" x={1620} y={1000} s={1.6} a={a} esp expr={a < A.assunto ? "firme" : "sorri"} olho={[-40, 0]}
          maoD={mix([96, -250], [96, -276], 0.5 + 0.5 * Math.sin(a * 6) * (a < A.assunto ? 0.6 : 0.2))} />
      </G>
      {a >= A.assunto - 0.05 && (
        <g filter="url(#t2)">
          {([[430, 360, -10, 1], [560, 320, 8, 0.8], [330, 330, 12, 0.7]] as [number, number, number, number][]).map(([x, y, r, sc], i) => (
            <text key={i} transform={`translate(${x} ${y + Math.sin(a * 5 + i) * 6}) rotate(${r}) scale(${sc * (0.4 + 0.6 * mola(a, A.assunto - 0.05 + i * 0.1, { damping: 8, stiffness: 240 }))})`} fontFamily={FONTE.titulo} fontSize={170} fill={COR.verm} stroke="#3b2416" strokeWidth={5} paintOrder="stroke" textAnchor="middle" opacity={qm}>?</text>
          ))}
        </g>
      )}
    </V>
  );
};

// ================================================================== Q10 — o celular de aposta, a tia carimba (3 planos)
const PH: Pt = [1040, 640];
const H_UP: Pt = [60, -330], H_HIT: Pt = [182, -267];
const cenaQ10 = (a: number) => {
  const kP = mola(a, A.dez, { damping: 9, stiffness: 220 });
  const g = golpe(a, A.pecadoQ, A.pecadoQ + 1.15);
  const [sx, sy] = amassa(a, [A.pecadoQ], 0.12, 0.4);
  const vib = a < A.pecadoQ ? 1 : 0.45 * Math.exp(-(a - A.pecadoQ) * 0.6) + 0.12;
  const escolhe = k01(a, fimFala("Q10") - 0.2, fimFala("Q10") + 0.15);
  const on = a >= T.R10 - 0.55;
  const plac = escolhe > 0;
  return (
    <V>
      <SalaTia a={a} />
      {a >= A.dez && (
        <g transform={`translate(${PH[0]} ${PH[1] + Math.sin(a * 3.2) * 7}) scale(${1.25 * kP * sx} ${1.25 * kP * sy}) rotate(${(1 - kP) * -25})`}>
          <CelBet a={a} vib={vib} />
        </g>
      )}
      {a >= A.dez && <FichasPulo a={a} cx={PH[0]} cy={PH[1]} n={8} raio={330} vel={a < A.pecadoQ ? 1.5 : 0.9} />}
      <MarcaPecado a={a} de={A.pecadoQ} x={PH[0] + 40} y={PH[1] - 30} s={0.64} rot={-9} />
      <Impacto a={a} de={A.pecadoQ} x={PH[0] + 40} y={PH[1] - 30} r={90} />
      <G>
        <Ov x={320} y={1000} s={1.9} a={a} k={1} expr={escolhe > 0.5 ? (on ? "feliz" : "firme") : a < A.apostar ? "surpresa" : "medo"} vira={0.5}
          olho={[plac ? 10 : 70, 0]} orelha={a >= A.apostar && !plac ? 0.6 : 0}
          maoD={plac ? mix([70, -62], [104, -128], Easing.out(Easing.cubic)(escolhe)) : [70, -62]} maoE={[-70, -62]}
          objD={plac ? <Plaquinha tipo="PECADO" on={on} s={1} rot={Math.sin(a * 9) * 3} /> : undefined} />
        <Tia id="tia7" x={1400} y={1000} s={1.7} a={a} esp expr={g > 0.5 ? "sorri" : "firme"} olho={[-50, 0]} maoD={mix(H_UP, H_HIT, g)} />
      </G>
      <CartaoPergunta n={10} a={a} de={A.dez + 0.05} sai={T.R10 - 0.05} x={1350} y={150} s={0.94} />
    </V>
  );
};

// ================================================================== R10 — "BET" não achado (lupa)
const cenaLupa = (a: number) => {
  const t0 = T.R10 + 0.1, t1 = A.bet2 + 0.55;
  const kk = k01(a, t0, t1);
  const lx = a < t1 ? lerp(640, 1010, Easing.inOut(Easing.quad)(kk)) + Math.sin(kk * 9) * 40 : 1010 + Math.sin((a - t1) * 20) * Math.exp(-(a - t1) * 2) * 24;
  const ly = a < t1 ? lerp(470, 620, kk) + Math.sin(kk * 11) * 70 : 620;
  const achou = k01(a, A.bet2 + 0.1, A.bet2 + 0.35);
  const mao: Pt = [(lx - 262 - 470) / 1.9, (ly + 262 - 1000) / 1.9];
  return (
    <V>
      <SalaTia a={a} luz={0.35} />
      <g transform="translate(960 610) scale(1.0)"><BibliaFolheio f={0.5 + 0.02 * Math.sin(a * 2)} w={520} h={420} n={1} linhas={13} /></g>
      <G>
        <Ov x={470} y={1000} s={1.9} a={a} k={1} expr={a < A.nao ? "firme" : "triste"} vira={0.5} olho={[(lx - 470) / 12, -20]} maoD={mao} orelha={a >= A.nao ? 0.5 : 0} />
      </G>
      <g transform={`translate(${lx} ${ly}) scale(-1 1)`}><LupaGrande r={150} /></g>
      <g transform={`translate(${lx} ${ly})`}>
        <text y={44} fontFamily={FONTE.titulo} fontSize={130} fill="#c99538" stroke="#3b2416" strokeWidth={5} paintOrder="stroke" textAnchor="middle" letterSpacing={6} opacity={achou}>BET</text>
      </g>
      <Xis a={a} de={A.nao} cx={lx} cy={ly} tam={190} sw={22} />
      <Brilhos a={a} pts={a < A.nao ? [[760, 480, 20], [1180, 760, 16]] : []} />
    </V>
  );
};

// ================================================================== R10 — Paulo escreve (2 planos)
const PAULO_X = 600;
const LIN_Y = [560, 640, 720, 800];
const cenaPaulo = (a: number) => {
  const ks = [k01(a, A.tudo, A.tudo + 0.6), k01(a, A.tudo + 0.55, A.perm + 0.5), k01(a, A.mas2 + 0.05, A.mas2 + 0.7), k01(a, A.nada - 0.1, A.nada + 0.55)];
  const li = ks.findIndex((k) => k < 1);
  const escreve = li >= 0 && a >= A.tudo && (li !== 2 || a >= A.mas2);
  const idx = li < 0 ? 3 : li;
  const penY = LIN_Y[idx] - 26;
  const penX = lerp(790, 1020, ks[idx]);
  const hand: Pt = [(penX - PAULO_X) / 1.9, (penY - 1000) / 1.9];
  const dedo = a >= A.nada + 0.5;
  const dom = k01(a, A.dominar, A.dominar + 0.35);
  const linhas = ["TUDO É", "PERMITIDO", "MAS NADA", "ME DOMINA"];
  return (
    <V>
      <rect x={-200} y={-200} width={2320} height={1100} fill="#ecd7ad" />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={-200 + i * 100} y={-200} width={34} height={1100} fill="#e1c595" opacity={0.35} />)}
      <rect x={-200} y={850} width={2320} height={500} fill="#c99a6b" />
      <rect x={-200} y={840} width={2320} height={20} fill="#d9b98c" stroke="#3b2416" strokeWidth={4} />
      <g filter="url(#t2)">
        <path d="M1420 230 L1420 440 Q1420 330 1520 330 Q1620 330 1620 440 L1620 230 Z" fill="#cfe4ef" stroke="#3b2416" strokeWidth={5} transform="translate(0 40)" />
        <path d="M1520 270 L1520 480 M1420 380 L1620 380" stroke="#3b2416" strokeWidth={4} />
        <rect x={1150} y={330} width={200} height={14} fill="#8b5a35" stroke="#3b2416" strokeWidth={4} />
        {[0, 1, 2].map((i) => <g key={i}><rect x={1170 + i * 56} y={270} width={44} height={58} rx={9} fill={i % 2 ? "#f0dfb6" : "#e9d09c"} stroke="#3b2416" strokeWidth={4} /></g>)}
      </g>
      <Brilho cx={1520} cy={560} rx={420} ry={420} cor="#fff3c4" op={0.55} />
      {/* pergaminho pendurado na parede, à direita dele */}
      <g filter="url(#t2)">
        <path d="M930 440 L930 420" stroke="#3b2416" strokeWidth={4} />
        <circle cx={930} cy={418} r={9} fill="#8b5a35" stroke="#3b2416" strokeWidth={3.5} />
        <path d="M770 450 L1090 444 Q1100 640 1086 840 L776 846 Q762 640 770 450 Z" fill="#fdf6e4" stroke="#3b2416" strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={930} cy={444} rx={162} ry={14} fill="#c08350" stroke="#3b2416" strokeWidth={5} />
        <ellipse cx={930} cy={846} rx={158} ry={14} fill="#c08350" stroke="#3b2416" strokeWidth={5} />
        {linhas.map((t, i) => (
          <g key={i}>
            <clipPath id={`clpP${i}`}><rect x={770} y={LIN_Y[i] - 62} width={Math.max(0.01, 330 * ks[i])} height={86} /></clipPath>
            <g clipPath={`url(#clpP${i})`}>
              <text x={930} y={LIN_Y[i]} fontFamily={FONTE.titulo} fontSize={72} fill={i === 3 && dom > 0 ? COR.verm : "#3b2416"} textAnchor="middle" letterSpacing={2}>{t}</text>
            </g>
          </g>
        ))}
        {dom > 0 && <path d={`M790 ${LIN_Y[3] + 16} L${lerp(790, 1070, dom)} ${LIN_Y[3] + 14}`} stroke={COR.verm} strokeWidth={8} strokeLinecap="round" />}
      </g>
      <G>
        <Ps id="paulo" {...PAULO2} x={PAULO_X} y={1000} s={1.9} a={a} k={3} expr={a >= A.mas2 ? "firme" : "calmo"} vira={0.45} olho={[30, -6]}
          maoE={[-84, -120]} maoD={dedo ? [124, -300] : hand} dedoD={dedo}
          objD={!dedo ? <Pena /> : undefined} />
      </G>
      {escreve && <Brilhos a={a} pts={[]} />}
      {ET("1CO 6:12", A.tudo - 0.05, 1560, 150, 66, -2)}
    </V>
  );
};

// ================================================================== R10 — fios de marionete e o veredito (2 planos)
const OV7: Pt = [500, 1000];
const CEL7: Pt = [1200, 610];
const cenaFios = (a: number) => {
  const ac = congela(a, [TV], 5);
  const veredito = a >= TV;
  const kPar = k01(a, A.parar - 0.1, A.parar + 0.35); // fios saem do celular e chegam nas mãos
  const luta = a >= A.ja - 0.05 && a < TV;
  const puxa = luta ? Easing.out(Easing.cubic)(k01(a, A.ja, A.ja + 0.22)) * (0.7 + 0.3 * Math.sin((a - A.ja) * 14)) : 0;
  const corta = TV + 0.38;
  const cortou = a >= corta;
  const maoD0: Pt = [150, -150], maoE0: Pt = [70, -98];
  const livre = cortou ? Easing.out(Easing.cubic)(k01(a, corta, corta + 0.3)) : 0;
  const maoD = mix(mix(maoD0, [40, -126], puxa), [96, -300], livre);
  const maoE = mix(mix(maoE0, [30, -90], puxa), [-96, -300], livre);
  const pulo = cortou && a > corta + 0.3 ? Math.abs(Math.sin((a - corta - 0.3) * 8)) * 40 * Math.exp(-(a - corta - 0.3) * 0.8) : 0;
  const w2 = (m: Pt): Pt => [OV7[0] + 2.0 * m[0], OV7[1] + 2.0 * m[1]];
  const hD = w2(maoD), hE = w2(maoE);
  const cx = CEL7[0] - puxa * 46 + (cortou ? Math.min(60, (a - corta) * 120) : 0), cy = CEL7[1];
  const tens = 0.5 + 0.5 * puxa + (kPar >= 1 ? 0.12 : 0);
  const ends: [Pt, Pt][] = [
    [[cx - 124, cy - 70], hD], [[cx - 124, cy + 10], hD], [[cx - 124, cy + 70], hE], [[cx - 100, cy + 150], hE],
  ];
  const ex = Math.sin((a - A.dominou) * 18) * 0.04;
  return (
    <V>
      <SalaTia a={ac} />
      <G>
        <Tia id="tia7" x={1640} y={1000} s={1.55} a={ac} esp expr={veredito ? "sorri" : "firme"} olho={[-40, 0]}
          maoD={mix([96, -250], [96, -282], 0.5 + 0.5 * Math.sin(ac * 6))} maoE={veredito ? mix([-66, -128], [-26, -300], Easing.out(Easing.cubic)(k01(a, TV + 0.1, TV + 0.3)) * (1 - k01(a, TV + 0.9, TV + 1.2))) : [-66, -128]} />
      </G>
      <g transform={`translate(${cx} ${cy + (cortou ? Math.min(0, 0) : Math.sin(a * 3) * 5)}) scale(1.1) rotate(${(cortou ? (a - corta) * 40 : 0) + (luta ? Math.sin(a * 40) * 2 : 0)})`}>
        <CelBet a={a} vib={cortou ? 0.2 : luta ? 1.2 : 0.7} />
      </g>
      <FichasPulo a={a} cx={cx} cy={cy} n={5} raio={290} vel={cortou ? 0.8 : 1.2} r={22} />
      {kPar > 0 && ends.map(([p, q], i) => {
        const q2: Pt = [lerp(p[0], q[0], Easing.out(Easing.cubic)(kPar)), lerp(p[1], q[1], Easing.out(Easing.cubic)(kPar))];
        return <Fio key={i} a={a} de={p} ate={q2} tens={kPar < 1 ? 0.35 : tens} corta={cortou ? corta : undefined} tremida={luta ? 1.2 : 0} sw={5} />;
      })}
      <G>
        <Ov x={OV7[0]} y={OV7[1]} s={2.0} a={ac} k={1}
          expr={cortou ? (a > corta + 0.35 ? "ri" : "surpresa") : a >= A.parar ? "medo" : "firme"} vira={0.5} incl={luta ? Math.sin(a * 30) * 4 : ex * 40}
          olho={[40, 0]} maoD={maoD} maoE={maoE} pulo={pulo} orelha={a >= A.parar && !cortou ? 0.7 : 0} reacao={luta}
          ss={luta ? [1 - 0.04 * puxa, 1 + 0.03 * puxa] : [1, 1]} />
      </G>
      {a >= corta - 0.18 && a < corta + 0.5 && (
        <g transform={`translate(${lerp(1500, 1010, k01(a, corta - 0.18, corta))} ${lerp(180, 640, Easing.out(Easing.cubic)(k01(a, corta - 0.18, corta)))})`}>
          <Tesoura ab={0.5 + 0.5 * Math.sin((a - corta) * 40)} s={1.15} rot={160} />
        </g>
      )}
      <QuadroImpacto a={a} t={corta} x={1010} y={640} r={160} />
      <CarimboVeredito tipo="PECADO" a={a} de={TV} x={900} y={470} s={1} />
    </V>
  );
};

// ================================================================== F1 — 10 cartões se empilham, Jesus entra
const cenaF1 = (a: number) => {
  const t0 = D[10] + 0.05;
  const pilha: Pt = [600, 620];
  const jx = lerp(2250, 1470, Easing.out(Easing.cubic)(k01(a, A.jesus + 0.5, A.jesus + 1.55)));
  const pulsoP = a >= A.toda ? Math.exp(-8 * (a - A.toda)) : 0;
  return (
    <V>
      <SalaTia a={a} />
      <Brilho cx={1400} cy={600} rx={560 * k01(a, A.jesus, A.jesus + 1.2)} ry={520 * k01(a, A.jesus, A.jesus + 1.2)} cor="#fff3c4" op={0.85} />
      <G>
        <Tia id="tia7" x={250} y={1000} s={1.55} a={a} expr="calmo" olho={[40, 0]} vira={0.4} />
        <Ov x={1000} y={1000} s={1.65} a={a} k={1} expr={a >= A.jesus + 0.7 ? "feliz" : "surpresa"} vira={a >= A.jesus + 0.7 ? 0.5 : -0.4} olho={[a >= A.jesus + 0.7 ? 60 : -50, -4]} />
      </G>
      {PERGUNTAS.map((p, i) => {
        const ti = t0 + i * 0.1, tf = ti + 0.5;
        const kk = k01(a, ti, tf);
        const fim = k01(a, A.lista, A.toda);
        const origem: Pt = [i % 2 ? 2100 : -200, 120 + (i * 97) % 700];
        const dest: Pt = [pilha[0] + (i % 3 - 1) * 14 * (1 - fim) + i * 2, pilha[1] - i * 7 + (i % 2 ? 8 : -8) * (1 - fim)];
        const px = lerp(origem[0], dest[0], Easing.out(Easing.cubic)(kk)), py = lerp(origem[1], dest[1], Easing.out(Easing.cubic)(kk)) - Math.sin(Math.PI * kk) * 160;
        if (a < ti) return null;
        const rot = lerp(i % 2 ? 220 : -220, ((i * 37) % 17 - 8) * (1 - fim), Easing.out(Easing.cubic)(kk));
        return <g key={i} transform={`translate(${px} ${py}) rotate(${rot}) scale(${1.15 + pulsoP * 0.12})`}><CartaMini n={p.n} v={p.v} /></g>;
      })}
      <G><Ps id="j2" {...JESUS2} x={jx} y={1000 + Math.abs(Math.sin(a * 6)) * (jx > 1500 ? 10 : 0)} s={2.0} a={a} k={5} expr="calmo" olho={[-30, 0]} maoE={[-70, -140]} maoD={[70, -140]} /></G>
      <Brilhos a={a} pts={[[1250, 420, 26], [1620, 380, 20], [1440, 250, 18]].filter(() => a > A.jesus + 0.6) as [number, number, number][]} />
    </V>
  );
};

// ================================================================== J2 — dois cartões dourados, Jesus abraça os dois
const cenaJ2 = (a: number) => {
  const ab = Easing.inOut(Easing.cubic)(k01(a, A.e2 + 0.25, A.e2 + 1.0)); // aproxima e abraça
  const fala = boca(a, "J2");
  const jx = lerp(1500, 1210, ab);
  const tx = lerp(430, 880, ab), ox = lerp(800, 1020, ab);
  return (
    <V>
      <SalaTia a={a} luz={0} />
      <Brilho cx={jx} cy={560} rx={640} ry={560} cor="#fff3c4" op={0.9} />
      <CartaoDourado a={a} de={A.ame + 0.3} txt="AME A DEUS" x={720} y={150} w={780} rot={-3} s={0.7} />
      <CartaoDourado a={a} de={A.e2 + 0.1} txt="AME O PRÓXIMO" x={800} y={318} w={920} rot={2} tam={116} s={0.7} />
      <G>
        <Tia id="tia7" x={tx} y={1000} s={1.65} a={a} expr={ab > 0.8 ? "sorri" : "calmo"} vira={0.5 * ab + 0.3} olho={[50, 0]} carimbo={false} incl={ab * 6} />
        <Ov x={ox} y={1000} s={1.75} a={a} k={1} expr={ab > 0.8 ? "ri" : "doce"} vira={0.5} olho={[60, 0]} maoE={ab > 0.5 ? [-40, -150] : [-70, -62]} incl={ab * -6} />
        <Ps id="j2" {...JESUS2} x={jx} y={1000} s={2.0} a={a} k={5} expr={fala > 0.3 ? "fala" : "calmo"} boca={fala} olho={[-30, 0]}
          maoE={mix([-104, -196], [-150, -176], ab)} maoD={mix([104, -196], [-62, -126], ab)} />
      </G>
      <Coracoes a={a} cx={960} cy={760} de={A.e2 + 0.7} n={6} />
      <Brilhos a={a} pts={[[jx - 120, 300, 24], [jx + 160, 360, 18], [jx + 30, 220, 20]]} />
      {ET("MT 22:37-39", A.cora, 1580, 100, 62, 2)}
    </V>
  );
};

// ================================================================== F2 — sala da tia (o último quadro = quadro 0 da parte 1)
// Quadro 0 (planos1): SalaTia + MesaToalha(850,1400,832,1012) + Caneca em (1120,850) s1.5 espelhada + Tia(1500,1010,s1.75,esp,firme, maoD [118,-312], carimboRot −22)
// + título "CERVEJA / É PECADO?" no papel em (600,214) rot −1,6; câmera [1,960,540]. Aqui as mesmas peças (Caneca/MesaToalha importadas de elenco1).
const TIA_FIM = { x: 1500, y: 1010, s: 1.75 };
const UP: Pt = [118, -312.1], HIT: Pt = [-40, -222];
const PHONE_W: Pt = [TIA_FIM.x + 34 * TIA_FIM.s, TIA_FIM.y - 190 * TIA_FIM.s]; // centro do celular da tia no mundo
const TituloLoop: React.FC = () => (
  <g transform={`translate(600 214) rotate(-1.6)`} filter="url(#tinta)">
    <path d="M-452 -176 L444 -186 L458 168 L-446 182 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-424 -152 L418 -160 L430 146 L-418 156 Z" fill="none" stroke={COR.tinta} strokeWidth={3} opacity={0.5} />
    <TextoDestaque txt="*CERVEJA*" x={0} y={-12} tam={184} />
    <TextoDestaque txt="É PECADO?" x={0} y={136} tam={128} />
  </g>
);
const cenaFinal = (a: number, parte: "a" | "b" | "c") => {
  const mandou = a >= A.manda + 0.1;
  const tv = k01(a, A.manda + 0.1, A.tua + 0.25);
  const chega = a >= A.tua + 0.2;
  const g = golpe(a, A.pecadoF, A.pecadoF + 0.22);
  const guarda = Easing.inOut(Easing.cubic)(k01(a, A.pecadoF + 0.3, A.pecadoF + 0.7));
  const tit = Easing.out(Easing.cubic)(k01(a, A.pecadoF + 0.5, A.pecadoF + 0.85));
  const fim = k01(a, A.pecadoF + 0.55, A.pecadoF + 0.85);
  const up: Pt = [118 + 5 * Math.sin(a * 6.5) * (1 - fim), -318 + 7 * Math.sin(a * 5 + 1) * (1 - fim) + (fim > 0 ? 0 : 0)];
  const upF: Pt = mix(up, UP, fim);
  const maoD = mix(upF, HIT, g);
  const marca = a >= A.pecadoF ? mola(a, A.pecadoF, { damping: 12, stiffness: 300 }) : 0;
  const maoE = mix([-30, -120], [-66, -128], guarda);
  const ovx = a < A.pecadoF + 0.1 ? 470 : lerp(470, -260, Easing.in(Easing.quad)(k01(a, A.pecadoF + 0.1, A.pecadoF + 0.65)));
  return (
    <V>
      <SalaTia a={a} />
      <MesaToalha x0={850} x1={1400} y0={832} yf={1012} />
      <g transform={`translate(1120 850) scale(-1.5 1.5)`} filter="url(#t2)"><Caneca a={a} esp={1} /></g>
      {parte === "a" && <PlacarGrande a={a} de={A.quantas - 0.05} pulsos={[A.quantas, A.acertou, A.comenta, A.numero]} />}
      {parte === "a" && a >= A.comenta && (
        <g transform={`translate(1290 ${430 + Math.sin(a * 4) * 6}) scale(${mola(a, A.comenta, { damping: 9, stiffness: 240 })})`} filter="url(#t2)">
          <path d="M-120 -56 L120 -62 Q146 -62 146 -34 L146 26 Q146 52 120 52 L-20 56 L-62 98 L-58 58 L-120 60 Q-146 60 -146 32 L-146 -30 Q-146 -56 -120 -56 Z" fill={COR.papelClaro} stroke="#3b2416" strokeWidth={6} strokeLinejoin="round" />
          {[-52, 0, 52].map((x, i) => <circle key={i} cx={x} cy={-4 + Math.sin(a * 9 - i * 0.9) * 12} r={13} fill="#3b2416" />)}
        </g>
      )}
      <G>
        <Ov x={ovx} y={1000} s={1.85} a={a} k={1} vira={0.5} passo={a > A.pecadoF + 0.1 ? Math.sin(a * 14) : 0}
          expr={parte === "a" ? "feliz" : a >= A.pecadoF ? "ri" : "doce"} olho={[parte === "a" ? 20 : 60, -4]}
          maoE={parte === "a" ? [-72 + Math.sin(a * 7) * 3, -90] : mandou ? [92, -150] : [-70, -62]}
          maoD={parte === "a" ? [90 + Math.sin(a * 11) * 20, -100 + Math.cos(a * 11) * 8] : [80, -80]}
          objE={parte === "a" ? <g transform="translate(-6 -6)"><Bloquinho /></g> : mandou ? <g transform="translate(14 -66)"><CelTia a={a} luz={1} /></g> : undefined}
          objD={parte === "a" ? <Lapis /> : undefined} />
        <Tia id="tia7" x={TIA_FIM.x} y={TIA_FIM.y} s={TIA_FIM.s} a={a} esp
          expr={parte === "a" ? "firme" : a >= A.pecadoF ? "firme" : chega ? "espanto" : "firme"} olho={[-30, 0]} incl={-3 * (1 - g)}
          carimboRot={lerp(-22, 0, g)}
          maoD={parte === "c" ? maoD : upF}
          maoE={parte === "a" ? [-66, -128] : maoE}
          objE={parte !== "a" && guarda < 1 ? <g transform={`translate(-4 ${-70 + guarda * 40}) scale(${0.8 * (1 - guarda * 0.9)})`}><CelTia a={a} luz={chega ? 1 : 0} marca={marca} vib={chega && a < A.pecadoF ? 1 : 0} /></g> : undefined} />
      </G>
      {parte !== "a" && mandou && a < A.tua + 0.3 && (() => {
        const p = tv, x0 = 640, y0 = 740;
        const x = lerp(x0, PHONE_W[0], p), y = lerp(y0, PHONE_W[1], p) - 4 * 200 * p * (1 - p);
        return <g transform={`translate(${x} ${y}) rotate(${p * 360}) scale(${0.85 - 0.25 * tv})`}><VideoZinho /></g>;
      })()}
      {parte !== "a" && a < A.pecadoF + 0.05 && (
        <g transform={`translate(${PHONE_W[0]} ${PHONE_W[1] - 190})`}><Notif a={a} de={A.tua + 0.18} txt="VÍDEO NOVO" /></g>
      )}
      {parte === "c" && a >= A.pecadoF && <Impacto a={a} de={A.pecadoF} x={PHONE_W[0]} y={PHONE_W[1]} r={90} />}
      {tit > 0 && <g opacity={tit}><TituloLoop /></g>}
    </V>
  );
};

// ================================================================== os planos
export const PLANOS_7: Plano[] = [
  { de: D[0], cam: cam(1, 960, 540, 1.1, 900, 600), cena: cenaO1 },
  { de: D[1], cam: cam(1.14, 860, 640, 1.22, 760, 660), cena: cenaO1 },
  { de: D[2], cam: cam(1, 960, 540, 1.08, 1000, 600), cena: cenaQ10 },
  { de: D[3], cam: cam(1.08, 1100, 540, 1.14, 1120, 540), cena: cenaQ10 },
  { de: D[4], cam: cam(1, 960, 540, 1.05, 940, 560), cena: cenaQ10 },
  { de: D[5], cam: cam(1, 960, 540, 1.12, 1000, 620), cena: cenaLupa },
  { de: D[6], cam: cam(1, 960, 600, 1.1, 900, 640), cena: cenaPaulo },
  { de: D[7], cam: cam(1.25, 860, 640, 1.35, 880, 650), cena: cenaPaulo },
  { de: D[8], cam: cam(1, 960, 560, 1.12, 900, 620), cena: cenaFios, tremor: (a) => tremor(a, [TV], 0, 0.1) },
  { de: D[9], cam: cam(1.2, 900, 640, 1.3, 940, 640), cena: cenaFios, tremor: (a) => tremor(a, [TV], 20, 0.45) },
  { de: D[10], cam: cam(1, 960, 540, 1.06, 1000, 560), cena: cenaF1 },
  { de: D[11], cam: cam(1, 1000, 560, 1.06, 1040, 580), cena: cenaJ2 },
  { de: D[12], cam: cam(1.0, 960, 540, 1.06, 1000, 560), cena: cenaJ2 },
  { de: D[13], cam: cam(1, 960, 540, 1.1, 1000, 580), cena: (a) => cenaFinal(a, "a") },
  { de: D[14], cam: cam(1, 960, 540, 1.12, 1100, 640), cena: (a) => cenaFinal(a, "b") },
  { de: D[15], cam: (a, de, ate) => (a < A.pecadoF + 0.4 ? cam(1.12, 1100, 640, 1.2, 1180, 660)(a, de, A.pecadoF + 0.4) : camEntre(a, A.pecadoF + 0.4, ate - 0.1, [1.2, 1180, 660], [1, 960, 540], Easing.inOut(Easing.cubic))), cena: (a) => cenaFinal(a, "c") },
];

// ================================================================== faixa de apoio
export const APOIO_7: Ap[] = [
  { t: T.O1 - 0.05, txt: "E QUANDO A BÍBLIA *NÃO* FALA?" },
  { t: A.dez - 0.05, txt: "APOSTAR NA *BET*: PECADO?" },
  { t: T.R10 - 0.05, txt: "*BET* NÃO APARECE NA BÍBLIA" },
  { t: A.paulo - 0.1, txt: "PAULO: TUDO É *PERMITIDO*" },
  { t: A.mas2 - 0.1, txt: "MAS NADA ME *DOMINA*" },
  { t: A.se - 0.1, txt: "NÃO CONSEGUE PARAR? *DOMINOU*" },
  { t: TV - 0.1, txt: "BET: *É PECADO*" },
  { t: A.f1 - 0.05, txt: "JESUS RESUMIU A LISTA *TODA*" },
  { t: A.ame - 0.1, txt: "AME A *DEUS* DE TODO O CORAÇÃO" },
  { t: A.e2 - 0.1, txt: "AME O *PRÓXIMO* COMO A SI MESMO" },
  { t: A.quantas - 0.1, txt: "QUANTAS VOCÊ *ACERTOU*?" },
  { t: A.comenta - 0.1, txt: "*COMENTA* O NÚMERO" },
  { t: A.manda - 0.1, txt: "MANDA PRA *TUA TIA*" },
  { t: A.que - 0.1, txt: "QUE ACHA QUE TUDO É *PECADO*", ate: A.pecadoF + 0.5 },
];

// ================================================================== sons
export const SFX_7: { t: number; sfx: string; forca?: number }[] = [
  ...[0.1, 0.5, 0.9, 1.3, 1.7].map((d) => ({ t: D[0] + d, sfx: "pagina", forca: 0.35 })),
  { t: A.assunto - 0.05, sfx: "pop", forca: 0.5 },
  { t: A.dez, sfx: "pop", forca: 0.6 },
  { t: A.dez + 0.05, sfx: "tilintar", forca: 0.35 },
  { t: A.apostar - 0.4, sfx: "zumbido", forca: 0.2 },
  { t: A.pecadoQ, sfx: "carimbo", forca: 0.5 },
  { t: T.R10 - 0.05, sfx: "whoosh", forca: 0.4 },
  { t: A.nao, sfx: "risco", forca: 0.6 },
  { t: A.tudo, sfx: "caneta", forca: 0.4 },
  { t: A.mas2 + 0.1, sfx: "caneta", forca: 0.4 },
  { t: A.parar - 0.1, sfx: "corrente", forca: 0.4 },
  { t: A.ja, sfx: "esticar", forca: 0.4 },
  { t: TV, sfx: "carimbo_forte", forca: 1 },
  { t: TV + 0.38, sfx: "snip", forca: 0.7 },
  { t: TV + 0.7, sfx: "risadinha", forca: 0.35 },
  { t: A.jesus + 0.1, sfx: "whoosh", forca: 0.35 },
  { t: A.jesus + 0.5, sfx: "luz", forca: 0.4 },
  { t: A.ame + 0.3, sfx: "coral_brilho", forca: 0.35 },
  { t: A.e2 + 0.1, sfx: "ding", forca: 0.4 },
  { t: A.e2 + 0.7, sfx: "abraco", forca: 0.5 },
  { t: A.quantas, sfx: "pop", forca: 0.5 },
  { t: A.comenta, sfx: "pop", forca: 0.4 },
  { t: A.manda + 0.1, sfx: "whoosh", forca: 0.4 },
  { t: A.tua + 0.18, sfx: "notificacao", forca: 0.6 },
  { t: A.pecadoF, sfx: "carimbo", forca: 0.8 },
];
void T_VER; void SS; void PERGUNTAS;
