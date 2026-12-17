// Folhas de modelo do ELENCO do ep. 18 (1920x1080). Cada uma vira a composição de mesmo id (Folha18-<nome>).
// Render: node tools/stills.mjs Folha18-<nome> <pasta>/x_ 0 1
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2, Pt } from "../../estilo/v2/base";
import { Ovelha2 } from "../../estilo/v2/ovelha2";
import type { Folha } from "./folhas";
import {
  AviaoPapel, BolaRabiscos, CamaSimples, CartaNumerada, Cansado, CasteloMente, CASTELO, Coracao, Corrente, Davi, DESCE, DiscipuloDorme, DISCIPULOS18,
  Escudo, Espinho, Fardo, GotasSuor, Jesus18, JesusOra, Lanca, MaosLuz, Mascara, MochilaPedras, NuvemAnsiedade, OvelhaAjoelhada, OvelhaDeitada,
  OvelhaLanca, OvelhaMae, OvelhaMascara, OvelhaMochila, OvelhaPedra, Paulo, PedraPeso, PEITO, PenaRolo, PilhaProblemas, PlacaPapel, Pomba,
  pulsoPaulo, pulsoSoldado, PulsoCoracao, RaioLuz, Relogio, SacoPreocupacao, SentinelaLuz, Soldado, Torneira, Zzz,
} from "./elenco";

type N = React.ReactNode;
const T = COR.tinta;

const Moldura: React.FC<{ titulo: string; sub: string; children: N }> = ({ titulo, sub, children }) => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <TintaDefs ferver={false} />
      <Defs2 />
      <rect width={1920} height={1080} fill={COR.papel} />
      <g stroke={T} strokeWidth={1} opacity={0.05}>
        {Array.from({ length: 48 }, (_, i) => <path key={`v${i}`} d={`M${i * 40} 100 L${i * 40} 1080`} />)}
        {Array.from({ length: 25 }, (_, i) => <path key={`h${i}`} d={`M0 ${120 + i * 40} L1920 ${120 + i * 40}`} />)}
      </g>
      <path d="M-10 -10 L1930 -10 L1930 92 C1500 102 1100 88 700 98 C400 104 200 92 -10 98 Z" fill={T} />
      <text x={40} y={70} fontFamily={FONTE.titulo} fontSize={58} fill={COR.papelClaro} letterSpacing={2}>{titulo}</text>
      <text x={40 + titulo.length * 33 + 30} y={66} fontFamily={FONTE.mao} fontSize={34} fill={COR.ouro}>{sub}</text>
      <g transform="translate(1790 50) rotate(-4)">
        <path d="M-100 -30 L100 -34 L104 30 L-104 34 Z" fill="none" stroke={COR.verm} strokeWidth={4} />
        <text x={0} y={-4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill={COR.verm} letterSpacing={2}>FOLHA DE MODELO</text>
        <text x={0} y={24} textAnchor="middle" fontFamily={FONTE.mao} fontSize={24} fill={COR.verm}>ep. 18 · ansiedade</text>
      </g>
      {children}
    </svg>
  </AbsoluteFill>
);
/** rótulo à mão */
const R: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 28, cor = T }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={tam} fill={cor}>{t}</text>
);
/** figura com pés em (x,y), escala s, tremor de tinta */
const Fig: React.FC<{ x: number; y: number; s?: number; esp?: boolean; children: N }> = ({ x, y, s = 1, esp, children }) => (
  <g transform={`translate(${x} ${y}) scale(${esp ? -s : s} ${s})`} filter="url(#t2)">{children}</g>
);
const Sec: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => (
  <g>
    <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={30} fill={T} letterSpacing={2}>{t}</text>
    <path d={`M${x} ${y + 9} L${x + t.length * 16.5} ${y + 7}`} stroke={COR.verm} strokeWidth={4} strokeLinecap="round" />
  </g>
);
/** caixa de close no rosto */
const Close: React.FC<{ x: number; y: number; w?: number; h?: number; foco: Pt; s?: number; t: string; id: string; children: N }> = ({ x, y, w = 190, h = 170, foco, s = 1.3, t, id, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={6} fill={COR.papelClaro} stroke={T} strokeWidth={3} />
    <clipPath id={`cl${id}`}><rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx={4} /></clipPath>
    <g clipPath={`url(#cl${id})`}>
      <g transform={`translate(${x + w / 2 - foco[0] * s} ${y + h / 2 - foco[1] * s}) scale(${s})`} filter="url(#t2)">{children}</g>
    </g>
    <R x={x + w / 2} y={y + h + 30} t={t} tam={26} />
  </g>
);
const A = 1.3; // tempo fixo das folhas (s)

/* ================================================================== 1. OVELHA "VOCÊ" */
const FolhaOvelha: React.FC = () => (
  <Moldura titulo="OVELHA (VOCÊ)" sub="Ovelha2 padrão · deitada, de joelhos, máscara, mochila, pedra, lançando · coração">
    <Sec x={40} y={150} t="NA CAMA (origem = borda do cobertor)" />
    {[
      { x: 290, r: { rosto: "teto" as const, bpm: 140 }, t: "03:12 · olhos pro teto · coração 140" },
      { x: 790, r: { rosto: "camera" as const, bpm: 140, reacao: true }, t: "\"NÃO.\" · vira pra câmera" },
      { x: 1290, r: { dorme: true, bpm: 56, tum: true }, t: "fim · dorme · coração 56" },
    ].map(({ x, r, t }, i) => (
      <g key={i}>
        <Fig x={x} y={340} s={0.66}><CamaSimples /></Fig>
        <Fig x={x} y={340} s={0.66}><OvelhaDeitada id={`od${i}`} a={A + i * 0.21} {...r} /></Fig>
        <Fig x={x} y={340} s={0.66}><CamaSimples parte="frente" /></Fig>
        <R x={x} y={620} t={t} />
      </g>
    ))}
    <Sec x={1580} y={150} t="CORAÇÃO" />
    <g transform="translate(1690 300)"><PulsoCoracao a={A + 0.02} bpm={140} s={1} /></g>
    <R x={1690} y={420} t="PulsoCoracao bpm 140" />
    <g transform="translate(1690 520)"><PulsoCoracao a={A + 0.3} bpm={56} s={1} /></g>
    <R x={1690} y={620} t="bpm 56 (calmo)" />
    <Sec x={40} y={680} t="POSES" />
    {[
      { x: 140, el: <OvelhaAjoelhada id="p1" />, t: "ajoelhada orando" },
      { x: 345, el: <OvelhaMascara id="p2" mascara={1} />, t: "máscara no rosto" },
      { x: 560, el: <OvelhaMascara id="p3" mascara={0} expr="triste" />, t: "máscara abaixada" },
      { x: 790, el: <OvelhaMochila id="p4" a={A} peso={1} />, t: "mochila de pedras" },
      { x: 1050, el: <OvelhaPedra id="p5" a={A} treme={1} />, t: "pedra nas costas" },
      { x: 1300, el: <OvelhaLanca id="p6" k={0} a={A} />, t: "junta (k 0)" },
      { x: 1510, el: <OvelhaLanca id="p7" k={0.5} a={A} />, t: "arma (k .5)" },
      { x: 1730, el: <OvelhaLanca id="p8" k={1} a={A} bola={false} />, t: "lança (k 1)" },
    ].map(({ x, el, t }) => (
      <g key={t}>
        <Fig x={x} y={1010} s={0.7}>{el}</Fig>
        <R x={x} y={1050} t={t} />
      </g>
    ))}
    <g transform="translate(1800 760)" filter="url(#t2)"><BolaRabiscos r={30} a={A} luz={0} /></g>
  </Moldura>
);

/* ================================================================== 2. MÃE */
const FolhaMae: React.FC = () => (
  <Moldura titulo="MÃE OVELHA" sub="lenço amarrado + avental · chora no banheiro · olha pra cima aliviada">
    <Sec x={40} y={150} t="GIRO / POSES" />
    {[
      { x: 170, el: <OvelhaMae id="m1" vira={-0.6} />, t: "3/4 esq." },
      { x: 430, el: <OvelhaMae id="m2" />, t: "frente" },
      { x: 690, el: <OvelhaMae id="m3" vira={0.6} expr="fala" boca={0.7} maoD={[90, -140]} />, t: "3/4 dir. · fala" },
      { x: 990, el: <OvelhaMae id="m4" pose="abraca" expr="chora" lagrima={0.6} orelha={0.8} incl={-6} />, t: "abraça os joelhos · chora" },
      { x: 1310, el: <OvelhaMae id="m5" pose="abraca" expr="reza" lagrima={0.9} soluco={1} incl={8} />, t: "soluço (olhos fechados)" },
      { x: 1640, el: <OvelhaMae id="m6" pose="sentada" expr="feliz" olhar={[0, -6]} incl={-10} lagrima={0.3} maoD={[30, -110]} />, t: "olha pra cima · aliviada" },
    ].map(({ x, el, t }) => (
      <g key={t}>
        <Fig x={x} y={600} s={1.08}>{el}</Fig>
        <R x={x} y={650} t={t} />
      </g>
    ))}
    <Sec x={40} y={730} t="EXPRESSÕES" />
    {(["feliz", "triste", "chora", "medo", "surpresa", "doce", "reza", "firme"] as const).map((e, i) => (
      <Close key={e} id={`me${i}`} x={60 + i * 228} y={760} w={200} h={200} foco={[0, -226]} s={0.95} t={e}>
        <OvelhaMae id={`mx${i}`} expr={e} lagrima={e === "chora" ? 0.6 : 0} />
      </Close>
    ))}
  </Moldura>
);

/* ================================================================== 3. DAVI + POMBA */
const FolhaDavi: React.FC = () => (
  <Moldura titulo="DAVI (REI) + POMBA" sub="Salmo 55: coração dispara · sacos de preocupação · mãos de luz">
    <Sec x={40} y={150} t="POSES" />
    <Fig x={210} y={620} s={1.05}><Davi id="d1" pose="escreve" a={A} escreve={0.7} /></Fig>
    <g transform={`translate(${210 + PEITO.sentado[0] * 1.05} ${620 + PEITO.sentado[1] * 1.05}) scale(0.5)`}><PulsoCoracao a={A} bpm={150} texto={false} /></g>
    <R x={210} y={665} t="escreve (rolo no colo, pena)" />
    <Fig x={530} y={620} s={1.05}><Davi id="d2" pose="peito" a={A} /></Fig>
    <g transform={`translate(${530 + 16 * 1.05} ${620 + PEITO.sentado[1] * 1.05}) scale(0.45)`}><Coracao a={A} bpm={150} /></g>
    <R x={530} y={665} t="mão no peito (dispara)" />
    <Fig x={890} y={620} s={1.05}><Davi id="d3" pose="clama" sacos={["MEDO", "TRAIÇÃO", "FUGA"]} /></Fig>
    <R x={890} y={665} t="de joelhos · braços abertos · sacos" />
    <Fig x={1240} y={620} s={1.05}><Davi id="d4" pose="alivio" /></Fig>
    <R x={1240} y={665} t="alívio (sem os sacos)" />
    <Fig x={1550} y={620} s={1.05}><Davi id="d5" pose="pe" expr="sorri" /></Fig>
    <R x={1550} y={665} t="em pé" />
    <Sec x={40} y={740} t="POMBA" />
    <Fig x={170} y={960} s={1.2}><Pomba pousada /></Fig>
    <R x={170} y={1010} t="pousada" />
    {[0, 0.25, 0.5, 0.75].map((f, i) => (
      <g key={f}>
        <Fig x={400 + i * 210} y={900} s={1.1}><Pomba fase={f} /></Fig>
        <R x={400 + i * 210} y={1010} t={`voando fase ${f}`} />
      </g>
    ))}
    <Sec x={1250} y={740} t="SACOS" />
    {["MEDO", "TRAIÇÃO", "FUGA"].map((t, i) => (
      <g key={t}>
        <Fig x={1340 + i * 190} y={890} s={1.05}><SacoPreocupacao texto={t} rot={(i - 1) * 6} /></Fig>
      </g>
    ))}
    <R x={1530} y={1010} t="SacoPreocupacao {texto}" />
  </Moldura>
);

/* ================================================================== 4. JESUS + DISCÍPULOS */
const FolhaJesus: React.FC = () => (
  <Moldura titulo="JESUS + DISCÍPULOS" sub="Getsêmani (gotas estilizadas) · acolhe os cansados · mão no ombro">
    <Sec x={40} y={150} t="POSES" />
    <Fig x={200} y={560} s={0.98}><JesusOra id="j1" a={A} gotas={1} /></Fig>
    <R x={230} y={610} t="ora na pedra · gotas" />
    <Fig x={520} y={560} s={0.98}><JesusOra id="j2" a={A} olharCima expr="triste" /></Fig>
    <R x={550} y={610} t="ora · olha pro alto" />
    <Fig x={830} y={560} s={0.98}><Jesus18 id="j3" pose="acolhe" /></Fig>
    <R x={830} y={610} t="acolhe (braços abertos)" />
    <Fig x={1090} y={560} s={0.98}><Jesus18 id="j4" pose="fala" boca={0.8} /></Fig>
    <R x={1090} y={610} t="fala (boca)" />
    <Fig x={1350} y={560} s={0.98}><Jesus18 id="j5" pose="triste" /></Fig>
    <R x={1350} y={610} t="triste (alma)" />
    <Fig x={1600} y={560} s={0.98}><Jesus18 id="j6" pose="ombro" vira={0.3} expr="sorri" /></Fig>
    <Fig x={1760} y={560} s={0.98}><Ovelha2 id="j6o" expr="doce" vira={-0.4} incl={-6} /></Fig>
    <R x={1680} y={610} t="mão no ombro" />
    <Sec x={40} y={690} t="DISCÍPULOS DORMINDO" />
    {DISCIPULOS18.map((pre, i) => (
      <Fig key={i} x={200 + i * 300} y={1010} s={0.82}><DiscipuloDorme id={`dd${i}`} pre={pre} a={A + i} lado={i % 2 ? -1 : 1} fase={i} /></Fig>
    ))}
    <R x={500} y={1050} t="Pedro · João · Tiago (cabeça caída, zzz)" />
    <Sec x={1100} y={690} t="GOTAS (close 3x)" />
    <rect x={1110} y={720} width={420} height={300} rx={8} fill="#f0c9a6" stroke={T} strokeWidth={3} />
    <g transform="translate(1320 790) scale(3)"><GotasSuor a={A} k={1} /></g>
    <g transform="translate(1680 900) scale(2)"><GotasSuor a={A + 0.8} k={0.4} /></g>
    <R x={1680} y={1040} t="k 0.4" />
  </Moldura>
);

/* ================================================================== 5. CANSADOS */
const FolhaCansados: React.FC = () => (
  <Moldura titulo="CANSADOS E SOBRECARREGADOS" sub="Mt 11:28 · velho, mãe, trabalhador · com e sem fardo">
    <Sec x={40} y={150} t="COM FARDO (peso 1, andando)" />
    {(["velho", "mae", "trabalhador"] as const).map((q, i) => (
      <g key={q}>
        <Fig x={200 + i * 300} y={600} s={1}><Cansado id={`c${i}`} quem={q} a={A + i * 0.3} /></Fig>
        <R x={200 + i * 300} y={650} t={q} />
      </g>
    ))}
    <Sec x={1000} y={150} t="ALIVIADOS (peso 0)" />
    {(["velho", "mae", "trabalhador"] as const).map((q, i) => (
      <g key={q}>
        <Fig x={1120 + i * 270} y={600} s={1}><Cansado id={`a${i}`} quem={q} peso={0} fardo={false} andar={false} lado={-1} /></Fig>
        <R x={1120 + i * 270} y={650} t={`${q} · aliviado`} />
      </g>
    ))}
    <Sec x={40} y={730} t="FARDOS" />
    {(["saco", "lenha", "trouxa"] as const).map((t, i) => (
      <g key={t}>
        <Fig x={240 + i * 300} y={880} s={0.9}><Fardo tipo={t} /></Fig>
        <R x={240 + i * 300} y={1010} t={t} />
      </g>
    ))}
    <Fig x={1300} y={1000} s={0.85}><OvelhaMochila id="cm" a={A} mochila={false} peso={0} andar={false} expr="ri" maoE={[-96, -156]} maoD={[96, -156]} /></Fig>
    <R x={1300} y={1050} t="ovelha sem a mochila (leve)" />
    <Fig x={1640} y={930} s={0.85}><MochilaPedras /></Fig>
    <R x={1640} y={1050} t="MochilaPedras" />
  </Moldura>
);

/* ================================================================== 6. PAULO + SOLDADO */
const FolhaPaulo: React.FC = () => {
  const P = { x: 230, y: 590, s: 0.95 }, S = { x: 540, y: 590, s: 0.78 };
  const pp = pulsoPaulo("escreve"), ps = pulsoSoldado("guarda");
  return (
    <Moldura titulo="PAULO + SOLDADO ROMANO" sub="preso, escrevendo · corrente no pulso · espinho · 3 orações">
      <Sec x={40} y={150} t="PRESO E VIGIADO" />
      <Fig x={P.x} y={P.y} s={P.s}><Paulo id="p1" pose="escreve" a={A} escreve={0.6} algema /></Fig>
      <Fig x={S.x} y={S.y} s={S.s}><Soldado id="s1" pose="guarda" a={A} algema /></Fig>
      <g filter="url(#t2)"><Corrente de={[P.x + pp[0] * P.s, P.y + pp[1] * P.s]} ate={[S.x + ps[0] * S.s, S.y + ps[1] * S.s]} folga={90} algemas={false} /></g>
      <R x={380} y={640} t="escreve + Corrente (pulsoPaulo → pulsoSoldado)" />
      <Fig x={830} y={590} s={0.78}><Soldado id="s2" pose="boceja" a={A} /></Fig>
      <R x={830} y={640} t="boceja" />
      <Fig x={1080} y={590} s={0.78}><Soldado id="s3" pose="espia" a={A} /></Fig>
      <R x={1080} y={640} t="espia" />
      <Fig x={1350} y={590} s={0.78}><Soldado id="s4" pose="guarda" a={A} escudo="braco" lado={-1} /></Fig>
      <R x={1350} y={640} t="escudo no braço · lado −1" />
      <Fig x={1650} y={440} s={1.2}><Escudo /></Fig>
      <Fig x={1800} y={590} s={0.75}><Lanca /></Fig>
      <R x={1700} y={640} t="Escudo · Lanca" />
      <Sec x={40} y={700} t="ORAÇÃO (3 VEZES) + ESPINHO" />
      {[
        { x: 200, el: <Paulo id="p2" pose="ora" espinho a={A} />, t: "1 · ora sentado" },
        { x: 520, el: <Paulo id="p3" pose="clama" espinho a={A} />, t: "2 · clama de joelhos" },
        { x: 840, el: <Paulo id="p4" pose="ajoelha" espinho a={A} />, t: "3 · de joelhos" },
        { x: 1140, el: <Paulo id="p5" pose="sereno" espinho a={A} />, t: "graça basta (sereno)" },
        { x: 1420, el: <Paulo id="p6" pose="pe" expr="sorri" />, t: "em pé" },
      ].map(({ x, el, t }) => (
        <g key={t}>
          <Fig x={x} y={1010} s={0.8}>{el}</Fig>
          <R x={x} y={1050} t={t} />
        </g>
      ))}
      <Fig x={1680} y={960} s={1.6}><Espinho a={A} /></Fig>
      <R x={1720} y={1050} t="Espinho (origem = ponta)" />
    </Moldura>
  );
};

/* ================================================================== 7. LUZ */
const FolhaLuz: React.FC = () => (
  <Moldura titulo="LUZ DE DEUS (SEM ROSTO)" sub="mãos que amparam · sentinela de guarda · raio do alto · castelo da mente">
    <rect x={0} y={100} width={1920} height={980} fill="#2c3558" opacity={0.0} />
    <Sec x={40} y={150} t="MAOSLUZ (amparam por baixo)" />
    <g transform="translate(330 560)"><MaosLuz a={A} s={0.72} /></g>
    <Fig x={330} y={560} s={0.72}><OvelhaPedra id="lp" a={A} treme={0} expr="doce" peso={0.6} suor={0} /></Fig>
    <R x={330} y={700} t="MaosLuz + OvelhaPedra (firme)" />
    <Sec x={720} y={150} t="SENTINELA" />
    <g transform="translate(830 640)"><SentinelaLuz a={A} /></g>
    <R x={850} y={700} t="SentinelaLuz" />
    <Sec x={1060} y={150} t="RAIO" />
    <g transform="translate(1170 680)"><RaioLuz a={A} h={520} w={260} /></g>
    <Fig x={1170} y={680} s={0.7}><Paulo id="lr" pose="sereno" assento="nenhum" /></Fig>
    <R x={1170} y={720} t="RaioLuz" />
    <Sec x={1400} y={150} t="CASTELO DA MENTE" />
    <g transform="translate(1640 720) scale(0.85)" filter="url(#t2)">
      <CasteloMente a={A} porta={0} />
      <g transform={`translate(${CASTELO.porta[0] - 120} ${CASTELO.porta[1] - 70})`}><NuvemAnsiedade s={0.45} a={A} cara="tonta" /></g>
      <g transform={`translate(${CASTELO.porta[0] - 170} ${CASTELO.porta[1] - 160})`}><NuvemAnsiedade s={0.4} a={A + 1} seed={5} /></g>
    </g>
    <R x={1640} y={760} t="CasteloMente + nuvens barradas" />
    <Sec x={40} y={820} t="SURGINDO (k)" />
    {[0.25, 0.6, 1].map((k, i) => <g key={k} transform={`translate(${200 + i * 260} 1040) scale(0.4)`}><SentinelaLuz id={`sk${i}`} a={A} k={k} /></g>)}
    {[0.3, 0.7].map((k, i) => <g key={k} transform={`translate(${1000 + i * 380} 960) scale(0.4)`}><MaosLuz id={`mk${i}`} a={A} k={k} /></g>)}
  </Moldura>
);

/* ================================================================== 8. OBJETOS */
const FolhaObjetos: React.FC = () => (
  <Moldura titulo="OBJETOS" sub="lado a lado, com rótulos">
    {[
      { x: 150, y: 260, el: <Mascara />, t: "Mascara" },
      { x: 370, y: 260, el: <Mascara cabo rot={12} rachada={1} sorriso={0.6} />, t: "cabo · rachada" },
      { x: 620, y: 260, el: <CartaNumerada n={1} a={A} />, t: "CartaNumerada 1" },
      { x: 880, y: 272, el: <CartaNumerada n={2} abre={1} a={A} id="c2" />, t: "2 · abre" },
      { x: 1140, y: 260, el: <CartaNumerada n={3} cadeado={1} brilho={0.8} a={A} id="c3" />, t: "3 · cadeado + brilho" },
      { x: 1400, y: 260, el: <NuvemAnsiedade a={A} />, t: "NuvemAnsiedade" },
      { x: 1620, y: 260, el: <NuvemAnsiedade a={A} cara="tonta" seed={6} />, t: "tonta (barrada)" },
      { x: 1810, y: 260, el: <NuvemAnsiedade a={A} cara="brava" seed={8} s={0.8} />, t: "brava" },
    ].map(({ x, y, el, t }) => (
      <g key={t}>
        <g transform={`translate(${x} ${y})`} filter="url(#t2)">{el}</g>
        <R x={x} y={390} t={t} />
      </g>
    ))}
    {[
      { x: 170, y: 640, el: <BolaRabiscos a={A} junta={0} r={40} />, t: "BolaRabiscos solta" },
      { x: 420, y: 640, el: <BolaRabiscos a={A} junta={1} />, t: "junta" },
      { x: 620, y: 640, el: <BolaRabiscos a={A} junta={1} luz={1} />, t: "vira luz" },
      { x: 880, y: 700, el: <PilhaProblemas a={A} />, t: "PilhaProblemas" },
      { x: 1130, y: 640, el: <AviaoPapel rastro a={A} />, t: "AviaoPapel" },
      { x: 1370, y: 720, el: <Torneira a={A} queda={120} />, t: "Torneira (água anda)" },
      { x: 1640, y: 700, el: <Relogio />, t: "Relogio 03:12" },
    ].map(({ x, y, el, t }) => (
      <g key={t}>
        <g transform={`translate(${x} ${y})`} filter="url(#t2)">{el}</g>
        <R x={x} y={790} t={t} />
      </g>
    ))}
    {[
      { x: 200, y: 950, el: <PenaRolo a={A} escreve={0.55} />, t: "PenaRolo escrevendo" },
      { x: 520, y: 925, el: <g transform="scale(0.72)"><MochilaPedras /></g>, t: "MochilaPedras" },
      { x: 820, y: 1030, el: <g transform="scale(0.7)"><PedraPeso rotulo="PESO" /></g>, t: "PedraPeso" },
      { x: 1140, y: 960, el: <PlacaPapel texto={"PRIMEIRO\nSE RESOLVE"} tam={44} risco={1} />, t: "PlacaPapel + risco" },
      { x: 1460, y: 960, el: <PlacaPapel texto="TÁ TUDO BEM" tam={44} rot={3} />, t: "PlacaPapel" },
      { x: 1740, y: 930, el: <g><Zzz a={A} /></g>, t: "Zzz" },
    ].map(({ x, y, el, t }) => (
      <g key={t}>
        <g transform={`translate(${x} ${y})`} filter="url(#t2)">{el}</g>
        <R x={x} y={1060} t={t} />
      </g>
    ))}
  </Moldura>
);

const comTempo = (C: React.FC): React.FC => () => { useCurrentFrame(); return <C />; };
export const FOLHAS_ELENCO: Folha[] = [
  { id: "Folha18-Ovelha", C: comTempo(FolhaOvelha) },
  { id: "Folha18-Mae", C: comTempo(FolhaMae) },
  { id: "Folha18-Davi", C: comTempo(FolhaDavi) },
  { id: "Folha18-Jesus", C: comTempo(FolhaJesus) },
  { id: "Folha18-Cansados", C: comTempo(FolhaCansados) },
  { id: "Folha18-Paulo", C: comTempo(FolhaPaulo) },
  { id: "Folha18-Luz", C: comTempo(FolhaLuz) },
  { id: "Folha18-Objetos", C: comTempo(FolhaObjetos) },
];
void DESCE; void Corrente;
