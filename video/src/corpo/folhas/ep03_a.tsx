// Folhas de modelo + testes de movimento do ep. 03 — LOTE A (elenco interno do intestino):
//   CAPITÃO CÁPSULA (antibiótico) + arsenal, FLORINHAS (bactérias boas), INFECTA (a vilã), LEVEDO (fungo), BOMBADÃO (superbactéria),
//   GLÓBI REPÓRTER (acessório). Kit em ../folha.tsx. Folha* = 1 quadro; Mov* = 240 quadros (8 s em loop). Registro: ./registroEp03A.tsx.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, Expr, FONTE, Pt, acao, amassa, c01, lerp, mola, respira, tagarela, tremor } from "../base";
import { Cabecalho, FundoFolha, GuiaAltura, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Globi } from "../personagens/globi";
import { BAZUCA, BazucaBlister, CAP_CORES, CapitaoCapsula, ExplosaoCapitao, MiraLaser, PoseCapitao, capitaoBazuca } from "../ep03/elenco_capitao";
import { CAPS, MunicaoCapsula, MunicaoComprimido, ProjetilCapsula } from "../ep03/elenco_comum";
import { CORES_FLORINHA, CORES_INFECTA, EstadoFlorinha, FLOR_BONE, FLOR_ESCUDO, Florinha, FlorinhaProps, Infecta, PoseInfecta, TipoFlorinha } from "../ep03/elenco_flora";
import { h01 } from "../fx";
import { BombadaoProps, Bombadao, CHAPEUS_FESTA, CORES_BOMBADAO, CORES_LEVEDO, HalterComprimido, Levedo, LevedoCacho, LevedoProps, PoseBombadao } from "../ep03/elenco_festa";
import { GlobiReporter, MicrofoneReporter, REPORTER_CORES } from "../ep03/elenco_globi";

const A0 = 1.35;
const giro5: [number, string][] = [[-0.7, "3/4 esq. forte"], [-0.35, "3/4 esq."], [0, "frente"], [0.35, "3/4 dir."], [0.7, "3/4 dir. forte"]];

/** cruzinha de ancoragem */
export const Ancora: React.FC<{ x: number; y: number; texto?: string; lado?: number; dy?: number }> = ({ x, y, texto, lado = 1, dy = -10 }) => (
  <g>
    <circle cx={x} cy={y} r={7} fill="none" stroke="#1d7fe0" strokeWidth={2.5} />
    <path d={`M${x - 12} ${y} L${x + 12} ${y} M${x} ${y - 12} L${x} ${y + 12}`} stroke="#1d7fe0" strokeWidth={2} />
    {texto && <text x={x + lado * 16} y={y + dy} textAnchor={lado > 0 ? "start" : "end"} fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill="#1d7fe0">{texto}</text>}
  </g>
);
/** recorte retangular (para poses que vazam: corda do rapel etc.) */
const Recorte: React.FC<{ id: string; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ id, x, y, w, h, children }) => (
  <g>
    <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);
const Painel: React.FC<{ i: number; n?: number; titulo: string; y?: number; h?: number }> = ({ i, n = 3, titulo, y = 130, h = 900 }) => {
  const w = (1860 - (n - 1) * 30) / n, x = 30 + i * (w + 30);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={26} fill="#fff" stroke={C.linha} strokeWidth={4} opacity={0.92} />
      <text x={x + 28} y={y + 56} fontFamily={FONTE.mao} fontSize={36} fill={C.linha}>{titulo}</text>
    </g>
  );
};
const TituloMov: React.FC<{ texto: string; cor: string }> = ({ texto, cor }) => (
  <text x={60} y={92} fontFamily={FONTE.titulo} fontSize={60} fill={cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">{texto}</text>
);

/* ================================================================== CAPITÃO CÁPSULA */
export const Ep03FolhaCapitao: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, Partial<React.ComponentProps<typeof CapitaoCapsula>>][] = [
    ["determinado", "focado", {}], ["bravo", "bravo", {}], ["neutro", "durão", { olhar: [0.5, 0] }], ["maroto", "sabichão", {}], ["fala", "ordens", { boca: 0.7 }],
    ["surpresa", "hã?!", {}], ["ri", "missão ok", {}], ["sono", "não escuto", { abafador: 1 }], ["determinado", "óculos", { oculos: 1 }], ["panico", "opa", {}],
  ];
  return (
    <FundoFolha cor="#f3f6ec">
      <Cabecalho nome="CAPITÃO CÁPSULA" cor={CAP_CORES.capacete} papel="ANTIBIÓTICO · soldado de elite · atira em tudo" frase="“Bactéria é bactéria. Não escuto ninguém.”" folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1250} chao={515} alturas={[[398 * 0.75, "abafador 398"], [350 * 0.75, "topo cápsula 350"], [240 * 0.75, "olhos 240"], [188 * 0.75, "emenda 188"]]} />
      <Em x={120} y={515} s={0.75}><Globi expr="surpresa" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={120} y={548} texto="Glóbi (escala)" tam={24} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={300 + i * 172} y={515} s={0.75}><CapitaoCapsula vira={v} a={a + i * 0.4} pisca={0} /></Em>
          <Rotulo x={300 + i * 172} y={548} texto={t} tam={24} />
        </g>
      ))}
      <Em x={1160} y={515} s={0.75}><CapitaoCapsula costas a={a} /></Em>
      <Rotulo x={1160} y={548} texto="costas" tam={24} />
      <Secao x={44} y={596} texto="expressões" />
      {exprs.map(([e, t, extra], i) => {
        const x = 84 + i * 118, y = 812;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.46}><CapitaoCapsula expr={e} a={a + i * 0.7} sombra={false} pisca={0} {...extra} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={884} texto="poses do vídeo" />
      {([
        ["rapel", "rapel (corda)", 90, {}], ["pouso", "pouso herói", 220, {}], ["duvida", "dúvida (coça)", 352, {}], ["ombros", "dá de ombros", 476, {}],
        ["mira", "mira + laser", 640, { oculos: 1, angMira: -4 }], ["disparo", "disparo (recuo 1)", 860, { recuo: 1, disparo: 0.12, oculos: 1 }],
        ["anda", "anda c/ bazuca", 1050, { bazuca: true, oculos: 1 }], ["continencia", "continência herói", 1180, { medalha: true, expr: "feliz" }],
      ] as [PoseCapitao, string, number, Partial<React.ComponentProps<typeof CapitaoCapsula>>][]).map(([pose, t, x, extra], i) => (
        <g key={i}>
          <Recorte id={`rc${i}`} x={x - 120} y={890} w={pose === "disparo" ? 300 : 240} h={190}>
            <Em x={x} y={1046} s={0.4}><CapitaoCapsula pose={pose} a={a + i * 0.3} {...extra} /></Em>
            {pose === "mira" && (() => { const b = capitaoBazuca(-4, 0); return <MiraLaser de={[x + b.laser[0] * 0.4, 1046 + b.laser[1] * 0.4]} ate={[x + 110, 1046 + b.laser[1] * 0.4 + 2]} a={a} trava={1} tam={0.45} />; })()}
          </Recorte>
          <Rotulo x={x} y={1072} texto={t} tam={21} />
        </g>
      ))}
      {/* coluna direita */}
      <Secao x={1300} y={174} texto="paleta" />
      <Paleta x={1300} y={222} col={2} cores={[["cápsula verm.", CAPS.verm], ["cápsula branca", CAPS.branco], ["capacete", CAP_CORES.capacete], ["redinha", CAP_CORES.rede], ["abafador", CAP_CORES.abaf],
        ["luva coiote", CAP_CORES.luva], ["coturno", CAP_CORES.bota], ["bandoleira", CAP_CORES.correia], ["lente tática", CAP_CORES.lente], ["blíster", CAP_CORES.tubo]]} />
      <Notas x={1292} y={548} w={600} titulo="regras do capitão" linhas={[
        "corpo = CÁPSULA (tampa branca c/ rosto)", "abafador laranja SEMPRE (ele não escuta)", "óculos: no capacete ↔ nos olhos (prop)",
        "bazuca-blíster: munição à mostra nos domos", "braços/pernas = vermelho-sombra", "rosto sério; sorri só como herói",
      ]} />
      <Secao x={1300} y={884} texto="óculos (prop oculos 0 → 1)" />
      {[0, 0.5, 0.75, 1].map((k, i) => (
        <g key={i}>
          <Recorte id={`oc${i}`} x={1290 + i * 150} y={900} w={150} h={145}>
            <Em x={1365 + i * 150} y={1158} s={0.6}><CapitaoCapsula oculos={k} a={a} pisca={0} expr={k > 0.6 ? "determinado" : "neutro"} /></Em>
          </Recorte>
          <Rotulo x={1365 + i * 150} y={1070} texto={`oculos ${k}`} tam={21} />
        </g>
      ))}
    </FundoFolha>
  );
};

/** Folha do arsenal: bazuca, mira laser, munição, projétil (e o recuo) */
export const Ep03FolhaArsenal: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  return (
    <FundoFolha cor="#f3f6ec">
      <Cabecalho nome="ARSENAL" cor={CAPS.verm} papel="BAZUCA-BLÍSTER · MIRA LASER · MUNIÇÃO · PROJÉTIL" frase="“Cartela cheia, mira em tudo.”" folha="ep. 03 · objetos do Capitão" />
      <Secao x={44} y={174} texto="bazuca-blíster (origem = empunhadura)" />
      <g transform="translate(260 420) scale(1.5)">
        <BazucaBlister a={a} />
        <Ancora x={0} y={0} texto="origem (mão D)" lado={-1} dy={34} />
        <Ancora x={BAZUCA.pegaFrente[0]} y={BAZUCA.pegaFrente[1]} texto="pegaFrente (mão E)" dy={40} />
        <Ancora x={BAZUCA.boca[0]} y={BAZUCA.boca[1]} texto="boca" />
        <Ancora x={BAZUCA.laser[0]} y={BAZUCA.laser[1]} texto="laser" lado={-1} />
      </g>
      <Secao x={820} y={174} texto="disparo 0 → 1 (clarão, fumaça) + recuo" />
      {[0, 0.1, 0.22, 0.5, 0.85].map((d, i) => (
        <g key={i} transform={`translate(${900 + (i % 3) * 330} ${330 + Math.floor(i / 3) * 190}) scale(0.75)`}>
          <BazucaBlister a={a} disparo={d} recuo={d > 0 && d < 0.3 ? 1 - d / 0.3 : 0} municao={d > 0 ? 4 : 5} />
          <text x={30} y={80} textAnchor="middle" fontFamily={FONTE.mao} fontSize={34} fill={C.linha}>{`disparo ${d}`}</text>
        </g>
      ))}
      <Secao x={44} y={620} texto="mira laser (liga / trava)" />
      {[[0.5, 0], [1, 0], [1, 0.5], [1, 1]].map(([l, t], i) => (
        <g key={i}>
          <MiraLaser de={[70 + i * 300, 760]} ate={[290 + i * 300, 730]} a={a + i} liga={l} trava={t} />
          <Rotulo x={180 + i * 300} y={830} texto={`liga ${l} · trava ${t}`} tam={24} />
        </g>
      ))}
      <Secao x={44} y={890} texto="munição" />
      <g transform="translate(110 980)"><MunicaoCapsula comp={90} larg={38} /></g>
      <Rotulo x={110} y={1050} texto="MunicaoCapsula" tam={24} />
      <g transform="translate(300 980)"><MunicaoComprimido r={30} /></g>
      <Rotulo x={300} y={1050} texto="MunicaoComprimido" tam={24} />
      <g transform="translate(560 980)"><ProjetilCapsula a={a} /></g>
      <Rotulo x={540} y={1050} texto="ProjetilCapsula (rot = direção)" tam={24} />
      <g transform="translate(830 990)"><ProjetilCapsula a={a} rot={-35} vel={0.5} tam={0.8} /></g>
      <Secao x={1240} y={620} texto="explosão (sai andando)" />
      <g transform="translate(1540 1010) scale(0.9)"><ExplosaoCapitao a={a} t={A0 - 0.6} /></g>
      <Em x={1540} y={1040} s={0.42}><CapitaoCapsula pose="anda" a={a} costas /></Em>
    </FundoFolha>
  );
};

/** Mov: rapel → pouso (amassa) → dúvida → ombros → saca bazuca → mira → BLAM (recuo) → abafador. Loop de 8 s. */
export const Ep03MovCapitao: React.FC = () => {
  const a = useCurrentFrame() / 30;
  // painel 1: rapel desce e pousa (0–2,2), dúvida (2,2–4), ombros (4–5), mira/disparo (5–8)
  const yDesce = a < 1.2 ? lerp(-420, 0, (a / 1.2) ** 2) : 0;
  const pousou = a >= 1.2;
  const sq = amassa(a, [1.2], 0.2);
  let pose: PoseCapitao = a < 1.2 ? "rapel" : a < 2.2 ? "pouso" : a < 4 ? "duvida" : a < 5 ? "ombros" : "disparo";
  const recuo = a > 6.4 ? acao(a, 6.4, 0, 1, { prep: 0.02, dur: 0.06, sobra: 0.0 }) * (1 - c01((a - 6.6) / 0.6)) : 0;
  const disparo = a > 6.4 ? c01((a - 6.4) / 1.2) : 0;
  const [tx, ty] = tremor(a, [1.2, 6.42], 14, 0.4);
  const ocu = c01((a - 5.2) / 0.4);
  const angMira = -4 + Math.sin(a * 2) * 3 * c01(6.4 - a);
  const b = capitaoBazuca(angMira, recuo);
  const S = 1.05, X = 330, Y = 900;
  // painel 2: abafador (ele aperta) + notas
  const ab = a < 1 ? 0 : a < 1.5 ? (a - 1) / 0.5 : a < 5.5 ? 1 : a < 6 ? 1 - (a - 5.5) / 0.5 : 0;
  // painel 3: andar de costas (indo embora) + explosão
  const tEx = 1;
  return (
    <AbsoluteFill style={{ background: "#f3f6ec" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="CAPITÃO CÁPSULA · teste de movimento" cor={CAP_CORES.capacete} />
        <Painel i={0} titulo="rapel → pouso → dúvida → ombros → BLAM" />
        <Painel i={1} titulo="aperta o abafador (não escuta) ♪" />
        <Painel i={2} titulo="anda indo embora + explosão" />
        <ellipse cx={X} cy={Y + 6} rx={250} ry={24} fill="#dfe8cf" />
        <Recorte id="p1" x={30} y={130} w={600} h={900}>
          <g transform={`translate(${tx} ${ty})`}>
            <Em x={X - 120} y={Y + yDesce} s={S}><g transform={`scale(${sq[0]} ${sq[1]})`}><CapitaoCapsula pose={pose} a={a} recuo={recuo} disparo={disparo} angMira={angMira} oculos={pose === "disparo" ? ocu : 0} corda={!pousou} municao={a > 6.4 ? 4 : 5} /></g></Em>
            {pose === "disparo" && a < 6.4 && a > 5.4 && <MiraLaser de={[X - 120 + b.laser[0] * S, Y + b.laser[1] * S]} ate={[620, Y + b.laser[1] * S + 4]} a={a} liga={c01((a - 5.4) / 0.25)} trava={c01((a - 5.9) / 0.3)} />}
            {a > 6.42 && a < 7.2 && <g transform={`translate(${X - 120 + b.boca[0] * S + (a - 6.42) * 1400} ${Y + b.boca[1] * S})`}><ProjetilCapsula a={a} /></g>}
          </g>
        </Recorte>
        <text x={60} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`pose ${pose} · recuo ${recuo.toFixed(2)} · oculos ${ocu.toFixed(2)}`}</text>
        <ellipse cx={960} cy={Y + 6} rx={250} ry={24} fill="#dfe8cf" />
        <Em x={960} y={Y} s={S}><CapitaoCapsula a={a} abafador={ab} expr={ab > 0.6 ? "sono" : "determinado"} s={[1, respira(a, 0, 0.02)]} /></Em>
        <text x={690} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`abafador ${ab.toFixed(2)}`}</text>
        <Recorte id="p3" x={1290} y={130} w={600} h={900}>
          <g transform={`translate(1590 ${Y - 40})`}><ExplosaoCapitao a={(a % 4) + 0.001} t={0} tam={1.1} /></g>
          <ellipse cx={1590} cy={Y + 6} rx={250} ry={24} fill="#dfe8cf" />
          <Em x={1590} y={Y} s={S * lerp(0.9, 1.1, (a % 4) / 4)}><CapitaoCapsula pose="anda" a={a} bazuca oculos={1} expr="determinado" /></Em>
        </Recorte>
        <text x={1320} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`pose "anda" (vem pra câmera) · costas p/ ir embora`}</text>
        {tEx && null}
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== FLORINHAS */
export const Ep03FolhaFlorinha: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, TipoFlorinha, number][] = [
    ["feliz", "feliz", "bacilo", 1], ["ri", "rindo", "coco", 2], ["fala", "\u201ca gente mora aqui\u201d", "bacilo", 3], ["determinado", "vigia", "coco", 5], ["surpresa", "opa!", "bacilo", 4],
    ["medo", "medo", "coco", 7], ["panico", "pânico", "bacilo", 6], ["triste", "triste", "coco", 8], ["piscadinha", "piscadinha", "bacilo", 9], ["bravo", "protege!", "coco", 11],
  ];
  return (
    <FundoFolha cor="#effaf3">
      <Cabecalho nome="FLORINHAS" cor="#3fae7c" papel="BACTÉRIAS BOAS · vigias da Vila Flora · trilhões" frase="“A gente mora aqui. A gente te protege.”" folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala (bacilo e coco)" />
      <GuiaAltura x0={40} x1={1250} chao={500} alturas={[[196, "bacilo 196"], [184, "coco 184"], [112, "olhos 112"]]} />
      <Em x={120} y={500}><Globi expr="feliz" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={120} y={534} texto="Glóbi (escala)" tam={24} />
      {[-0.6, 0, 0.6].map((v, i) => (
        <g key={"b" + i}>
          <Em x={300 + i * 140} y={500}><Florinha tipo="bacilo" seed={1} vira={v} a={a + i} pisca={0} escudo={i === 1 ? 1 : 0} /></Em>
          <Rotulo x={300 + i * 140} y={534} texto={["3/4 esq.", "BACILO (menta)", "3/4 dir."][i]} tam={22} />
        </g>
      ))}
      {[-0.6, 0, 0.6].map((v, i) => (
        <g key={"c" + i}>
          <Em x={740 + i * 150} y={500}><Florinha tipo="coco" seed={2} vira={v} a={a + i} pisca={0} escudo={i === 1 ? 1 : 0} /></Em>
          <Rotulo x={740 + i * 150} y={534} texto={["3/4 esq.", "COCO (amarela)", "3/4 dir."][i]} tam={22} />
        </g>
      ))}
      <Em x={1195} y={500}><Florinha tipo="coco" seed={3} cor="menta" a={a} escudo={0} vira={-0.2} /></Em>
      <Rotulo x={1195} y={534} texto="escudo atrás" tam={22} />
      <Secao x={44} y={582} texto="expressões" />
      {exprs.map(([e, t, tp, sd], i) => {
        const x = 80 + i * 118, y = 780;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.82}><Florinha tipo={tp} seed={sd} expr={e} a={a} pisca={0} sombra={false} boca={e === "fala" ? 0.6 : 0} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={i === 2 ? 17 : 22} />
          </g>
        );
      })}
      <Secao x={44} y={862} texto="estados (prop estado)" />
      {([
        ["vivo", "vivo", 90, {}], ["mao", "mão levantada", 230, {}], ["placa", "placa", 400, { placa: "LAR DOCE LAR" }], ["bandeira", "bandeirinha", 580, { tipo: "coco" }],
        ["anjo", "anjo (sobe 0)", 720, {}], ["anjo", "anjo (sobe 0,2)", 860, { tipo: "coco", sobe: 0.2 }],
      ] as [EstadoFlorinha, string, number, Partial<FlorinhaProps>][]).map(([e, t, x, extra], i) => (
        <g key={i}>
          <Em x={x} y={1040} s={0.72}><Florinha estado={e} seed={i + 1} a={a + i * 0.4} {...extra} /></Em>
          <Rotulo x={x} y={1070} texto={t} tam={22} />
        </g>
      ))}
      {/* parede de escudos */}
      {Array.from({ length: 5 }, (_, i) => (
        <Em key={i} x={1000 + i * 52} y={1040} s={0.62}><Florinha tipo={i % 2 ? "coco" : "bacilo"} seed={i + 4} escudo={1} expr="determinado" a={a + i * 0.3} /></Em>
      ))}
      <Rotulo x={1105} y={1070} texto="parede de escudos (escudo 1)" tam={22} />
      {/* coluna direita */}
      <Secao x={1300} y={174} texto="paleta" />
      <Paleta x={1300} y={222} col={2} cores={[["menta", CORES_FLORINHA.menta[0][0]], ["menta sombra", CORES_FLORINHA.menta[0][1]], ["amarela", CORES_FLORINHA.amarela[0][0]], ["amarela sombra", CORES_FLORINHA.amarela[0][1]],
        ["boné", FLOR_BONE.cor], ["estrela", FLOR_BONE.estrela], ["escudo aro", FLOR_ESCUDO.aro], ["coração", FLOR_ESCUDO.coracao], ["sapatinho", "#8a5a3c"], ["linha", C.linha]]} />
      <Notas x={1292} y={548} w={600} titulo="regras das florinhas" linhas={[
        "2 formas: BACILO (pílula) e COCO (bolinha)", "menta ou amarela; sardinhas claras", "boné de vigia azul + estrelinha (sempre)",
        "escudinho: aro amarelo + coração rosa", "caiu = ANJINHO fofo (nunca macabro)", "multidão: seed muda tom/tamanho ±6%",
      ]} />
      <Secao x={1300} y={862} texto="multidão (seed 1–12)" />
      {Array.from({ length: 12 }, (_, i) => (
        <Em key={i} x={1330 + (i % 6) * 100 + (i >= 6 ? 50 : 0)} y={i >= 6 ? 1050 : 975} s={0.5}><Florinha tipo={h01(i, 4) > 0.5 ? "coco" : "bacilo"} seed={i + 1} a={a + i * 0.37} estado={i === 3 || i === 8 ? "mao" : "vivo"} expr={(["feliz", "ri", "feliz", "ri"] as Expr[])[i % 4]} vira={((i % 3) - 1) * 0.4} /></Em>
      ))}
    </FundoFolha>
  );
};

/** Mov: ola de mãos, parede de escudos, cai → anjinho sobe. Loop 8 s. */
export const Ep03MovFlorinha: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const Y = 880;
  // painel 1: ola (mão levantada em onda) + placa
  // painel 2: escudo 0 → 1 em cascata + empurra
  const empurra = a > 4 && a < 6 ? Math.sin(((a - 4) / 2) * Math.PI) : 0;
  // painel 3: queda (squash) e anjinho subindo, loop 4 s
  const t3 = a % 4;
  const caiu = t3 > 0.9;
  const sobe = c01((t3 - 1.1) / 2.6);
  const sq3 = amassa(t3, [0.9], 0.3);
  return (
    <AbsoluteFill style={{ background: "#effaf3" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="FLORINHAS · teste de movimento" cor="#3fae7c" />
        <Painel i={0} titulo="“levantam a mão” (ola) + placa" />
        <Painel i={1} titulo="parede de escudos (escudo 0 → 1)" />
        <Painel i={2} titulo="cai → anjinho sobe (sobe 0 → 1)" />
        <ellipse cx={330} cy={Y + 6} rx={260} ry={24} fill="#d3efdd" />
        {Array.from({ length: 6 }, (_, i) => {
          const k = Math.sin((a * 1.6 - i * 0.22) * Math.PI);
          const sobeMao = k > 0.2;
          return <Em key={i} x={95 + i * 94} y={Y - (i % 2) * 36} s={0.9}><Florinha tipo={i % 2 ? "coco" : "bacilo"} seed={i + 1} a={a} estado={i === 3 && a > 5 ? "placa" : sobeMao ? "mao" : "vivo"} s={[1, sobeMao ? 1.04 : respira(a, i)]} /></Em>;
        })}
        <ellipse cx={960} cy={Y + 6} rx={260} ry={24} fill="#d3efdd" />
        {Array.from({ length: 5 }, (_, i) => {
          const k = c01((a - 1 - i * 0.18) / 0.35);
          const e = a < 6.6 ? mola(a, 1 + i * 0.18, 12, 6) * (k > 0 ? 1 : 0) : 1 - c01((a - 6.6) / 0.6);
          return <Em key={i} x={790 + i * 88 + empurra * 40} y={Y} s={1.05}><Florinha tipo={i % 2 ? "coco" : "bacilo"} seed={i + 3} a={a} escudo={c01(e)} expr={e > 0.5 ? "bravo" : "feliz"} incl={empurra * 8} passo={empurra * Math.sin(a * 12)} /></Em>;
        })}
        <ellipse cx={1590} cy={Y + 6} rx={260} ry={24} fill="#d3efdd" />
        <Recorte id="mf3" x={1290} y={200} w={600} h={830}>
        <Em x={1590} y={Y} s={1.5}>
          {!caiu ? <g transform={`scale(${sq3[0]} ${sq3[1]})`}><Florinha tipo="bacilo" seed={5} a={t3} expr={t3 > 0.5 ? "surpresa" : "feliz"} incl={t3 > 0.5 ? (t3 - 0.5) * 40 : 0} /></g>
            : <Florinha tipo="bacilo" seed={5} a={a} estado="anjo" sobe={sobe} />}
        </Em>
        </Recorte>
        {caiu && t3 < 1.3 && <circle cx={1590} cy={Y - 120} r={(t3 - 0.9) * 600} fill="none" stroke="#fff" strokeWidth={10 * (1 - (t3 - 0.9) / 0.4)} />}
        <text x={1320} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`sobe ${sobe.toFixed(2)}`}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== INFECTA */
export const Ep03FolhaInfecta: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string][] = [["maroto", "marota"], ["piscadinha", "piscadinha"], ["ri", "risada má"], ["fala", "fala"], ["neutro", "debochada"], ["bravo", "brava"],
    ["surpresa", "hein?!"], ["medo", "medo"], ["panico", "pânico"], ["nojo", "desdém"], ["determinado", "planejando"]];
  return (
    <FundoFolha cor="#fbeff1">
      <Cabecalho nome="INFECTA" cor={CORES_INFECTA.cor} papel="BACTÉRIA DA INFECÇÃO · a vilã de verdade" frase="“Pode mirar… eu me escondo no meio das boazinhas.”" folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1250} chao={500} alturas={[[205, "topete 205"], [175, "corpo 175"], [106, "olhos 106"]]} />
      <Em x={120} y={500}><Globi expr="nojo" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={120} y={534} texto="Glóbi (escala)" tam={24} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={330 + i * 195} y={500}><Infecta vira={v} a={a + i * 0.3} pisca={0} /></Em>
          <Rotulo x={330 + i * 195} y={534} texto={t} tam={22} />
        </g>
      ))}
      <Em x={1200} y={500} s={0.95}><Florinha tipo="bacilo" seed={1} a={a} expr="medo" escudo={1} /></Em>
      <Rotulo x={1200} y={534} texto="florinha (escala)" tam={22} />
      <Secao x={44} y={582} texto="expressões" />
      {exprs.map(([e, t], i) => {
        const x = 76 + i * 108, y = 780;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.72}><Infecta expr={e} a={a + i * 0.5} pisca={0} sombra={false} boca={e === "fala" ? 0.6 : 0} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={21} />
          </g>
        );
      })}
      <Secao x={44} y={862} texto="poses do vídeo" />
      {([["base", "base (marota)", 100], ["trama", "trama (esfrega)", 290], ["brava", "brava", 480], ["voa", "voa (expulsa)", 680], ["ko", "KO (tiro certeiro)", 900]] as [PoseInfecta, string, number][]).map(([pz, t, x], i) => (
        <g key={i}>
          <Em x={x} y={1040} s={0.72}><Infecta pose={pz} a={a + i * 0.2} /></Em>
          <Rotulo x={x} y={1070} texto={t} tam={22} />
        </g>
      ))}
      <Em x={1110} y={1040} s={0.72}><Infecta a={a} expr="medo" /></Em>
      <MiraLaser ate={[1110, 1040 - 99 * 0.72]} a={a} trava={1} feixe={false} tam={0.8} />
      <Rotulo x={1110} y={1070} texto="alvo (mira no centro)" tam={22} />
      <Secao x={1300} y={174} texto="paleta" />
      <Paleta x={1300} y={222} col={2} cores={[["corpo", CORES_INFECTA.cor], ["sombra", CORES_INFECTA.sombra], ["brilho", CORES_INFECTA.brilho], ["manchas", CORES_INFECTA.mancha], ["sapatinho", CORES_INFECTA.sapato], ["boca", "#4d0a18"], ["linha", C.linha]]} />
      <Notas x={1292} y={490} w={600} titulo="regras da infecta" linhas={[
        "bolota vermelho-ESCURA (≠ Glóbi: sem covinha)", "cílios em volta SEMPRE ondulando (prop a)", "topete de cílios compridos em cima",
        "sobrancelha de vilã + cílios de olho + dentinho", "expressão-base: MAROTA", "KO: olhos X, língua, estrelinhas, cílios murchos",
      ]} />
      <Secao x={1300} y={862} texto="≠ micróbio do ep. 01" />
      <text x={1300} y={920} fontFamily={FONTE.mao} fontSize={28} fill={C.linha}>sem óculos, sem espinhos, sem flagelo:</text>
      <text x={1300} y={956} fontFamily={FONTE.mao} fontSize={28} fill={C.linha}>pelinhos finos + topete; vermelho-vinho.</text>
    </FundoFolha>
  );
};

/** Mov: trama → brava; expulsa voando; mira trava → tiro → KO. Loop 8 s. */
export const Ep03MovInfecta: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const Y = 880;
  const pose1: PoseInfecta = a % 4 < 2 ? "trama" : "brava";
  // painel 2: voa em arco (loop 2 s)
  const t2 = a % 2;
  const x2 = lerp(800, 1140, t2 / 2), y2 = Y - Math.sin((t2 / 2) * Math.PI) * 420;
  // painel 3: mira trava (0–1,5), tiro (1,5), KO
  const t3 = a % 4;
  const hit = 1.5;
  const [tx, ty] = tremor(t3, [hit], 18, 0.4);
  const sq = amassa(t3, [hit], 0.18);
  return (
    <AbsoluteFill style={{ background: "#fbeff1" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="INFECTA · teste de movimento" cor={CORES_INFECTA.cor} />
        <Painel i={0} titulo="trama (esfrega as mãos) → brava" />
        <Painel i={1} titulo="expulsa pelos escudos (voa)" />
        <Painel i={2} titulo="mira trava → tiro certeiro → KO" />
        <ellipse cx={330} cy={Y + 6} rx={250} ry={24} fill="#f3d3d9" />
        <Em x={330} y={Y} s={1.6}><Infecta pose={pose1} a={a} s={[1, respira(a, 0, 0.025)]} /></Em>
        <ellipse cx={960} cy={Y + 6} rx={250} ry={24} fill="#f3d3d9" />
        <g transform={`translate(${x2} ${y2}) rotate(${t2 * 260})`}><Em x={0} y={110} s={1.1}><Infecta pose="voa" a={a} sombra={false} /></Em></g>
        <ellipse cx={1590} cy={Y + 6} rx={250} ry={24} fill="#f3d3d9" />
        <g transform={`translate(${tx} ${ty})`}>
          <Em x={1590} y={Y} s={1.6}><g transform={`scale(${sq[0]} ${sq[1]})`}><Infecta pose={t3 > hit ? "ko" : "base"} expr={t3 > 0.8 ? "medo" : "maroto"} a={a} /></g></Em>
          {t3 < hit && <MiraLaser de={[1310, 600]} ate={[1590, Y - 99 * 1.6]} a={a} liga={c01(t3 / 0.3)} trava={c01((t3 - 0.4) / 0.6)} />}
          {t3 > hit - 0.12 && t3 < hit && <g transform={`translate(${lerp(1310, 1590, (t3 - hit + 0.12) / 0.12)} ${lerp(600, Y - 158, (t3 - hit + 0.12) / 0.12)})`}><ProjetilCapsula a={a} rot={37} /></g>}
          {t3 > hit && t3 < hit + 0.12 && <circle cx={1590} cy={Y - 158} r={60 + (t3 - hit) * 900} fill="none" stroke="#fff" strokeWidth={14} />}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== LEVEDO (fungo) */
export const Ep03FolhaLevedo: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, Partial<LevedoProps>][] = [["ri", "festa!", {}], ["feliz", "feliz", {}], ["piscadinha", "piscadinha", {}], ["maroto", "maroto", {}], ["fala", "fala", { boca: 0.6 }],
    ["surpresa", "uhuu?", {}], ["determinado", "multiplica", {}], ["nojo", "eca, remédio", {}], ["sono", "ressaca", {}], ["feliz", "sopra", { sopra: 1 }]];
  return (
    <FundoFolha cor="#fdf8ec">
      <Cabecalho nome="LEVEDO" cor="#e0a93c" papel="FUNGO (levedura) · brota de si mesmo · festeiro" frase="“Saiu todo mundo? Então é FESTA!”" folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1250} chao={500} alturas={[[196, "chapéu 196"], [136, "bola 136"], [74, "olhos 74"]]} />
      <Em x={120} y={500}><Globi expr="surpresa" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={120} y={534} texto="Glóbi (escala)" tam={24} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={330 + i * 150} y={500}><Levedo vira={v} a={a + i * 0.3} pisca={0} seed={1} /></Em>
          <Rotulo x={330 + i * 150} y={534} texto={t} tam={22} />
        </g>
      ))}
      <Em x={1070} y={500}><Levedo a={a} pes={false} bracos={false} seed={2} expr="feliz" /></Em>
      <Rotulo x={1060} y={534} texto="broto" tam={22} />
      <Em x={1200} y={500}><Levedo a={a} seed={3} sopra={1} confete /></Em>
      <Rotulo x={1200} y={534} texto="+ confete" tam={22} />
      <Secao x={44} y={582} texto="expressões" />
      {exprs.map(([e, t, extra], i) => {
        const x = 80 + i * 118, y = 790;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.85}><Levedo expr={e} a={a} pisca={0} seed={i} sombra={false} {...extra} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={872} texto="brota 0 → 1 (nasce com mola)" />
      {[0.15, 0.45, 0.7, 0.85, 1].map((b, i) => (
        <g key={i}>
          <Em x={100 + i * 130} y={1040} s={0.8}><Levedo brota={b} a={a} seed={4} /></Em>
          <Rotulo x={100 + i * 130} y={1070} texto={`brota ${b}`} tam={22} />
        </g>
      ))}
      <Secao x={760} y={872} texto="língua de sogra (sopra)" />
      {[0, 0.4, 0.75, 1].map((k, i) => (
        <g key={i}>
          <Em x={800 + i * 130} y={1040} s={0.8}><Levedo sopra={k} a={a} seed={5} bracos={false} /></Em>
          <Rotulo x={800 + i * 130} y={1070} texto={`sopra ${k}`} tam={22} />
        </g>
      ))}
      <Secao x={1300} y={174} texto="cacho brotando (LevedoCacho)" />
      {[0.25, 0.6, 1].map((b, i) => (
        <g key={i}>
          <Em x={1390 + i * 205} y={560} s={0.8}><LevedoCacho brota={b} a={a} seed={3} n={7} sopra={i === 2 ? 0.8 : 0} /></Em>
          <Rotulo x={1380 + i * 200} y={594} texto={`brota ${b}`} tam={22} />
        </g>
      ))}
      <Paleta x={1300} y={650} col={2} cores={[["creme", CORES_LEVEDO.cor], ["sombra", CORES_LEVEDO.sombra], ["pintinhas", CORES_LEVEDO.pinta], ["cicatriz broto", CORES_LEVEDO.cicatriz], ["chapéu A", CHAPEUS_FESTA[0][0]], ["chapéu B", CHAPEUS_FESTA[1][0]]]} />
      <Notas x={1292} y={850} w={600} titulo="regras do levedo" linhas={["bolinha creme + anéis de broto (cicatriz)", "SEMPRE em festa: chapéu, língua de sogra", "multiplica BROTANDO (pescocinho entre bolas)", "fofo e besta, nunca nojento"]} />
    </FundoFolha>
  );
};

/** Mov: cacho brota em cascata; sopra a língua de sogra; dança da festa. Loop 8 s. */
export const Ep03MovLevedo: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const Y = 880;
  const t1 = a % 4;
  const brota = c01((t1 - 0.3) / 2.8);
  const sopra = (a % 2) < 0.4 ? (a % 2) / 0.4 : (a % 2) < 1.1 ? 1 : 1 - c01(((a % 2) - 1.1) / 0.3);
  const pulo = Math.abs(Math.sin(a * Math.PI * 2));
  return (
    <AbsoluteFill style={{ background: "#fdf8ec" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="LEVEDO · teste de movimento" cor="#e0a93c" />
        <Painel i={0} titulo="brotamento em cascata (brota 0 → 1)" />
        <Painel i={1} titulo="língua de sogra (sopra) + bochechas" />
        <Painel i={2} titulo="festa: pulinho + confete" />
        <ellipse cx={330} cy={Y + 6} rx={250} ry={24} fill="#f3e6c8" />
        <Em x={330} y={Y} s={1.35}><LevedoCacho brota={brota} a={a} seed={3} n={7} confete={brota > 0.9} sopra={brota > 0.95 ? sopra : 0} /></Em>
        <text x={60} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`brota ${brota.toFixed(2)}`}</text>
        <ellipse cx={960} cy={Y + 6} rx={250} ry={24} fill="#f3e6c8" />
        <Em x={920} y={Y} s={2.2}><Levedo a={a} seed={1} sopra={sopra} /></Em>
        <text x={690} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`sopra ${sopra.toFixed(2)}`}</text>
        <ellipse cx={1590} cy={Y + 6} rx={250} ry={24} fill="#f3e6c8" />
        {[0, 1, 2].map((i) => {
          const pz = Math.abs(Math.sin(a * Math.PI * 2 + i * 1.2));
          const sq = pz < 0.15 ? [1.12, 0.88] : [0.96, 1.05];
          return <Em key={i} x={1450 + i * 140} y={Y - pz * 90} s={1.25}><Levedo a={a} seed={i + 2} confete={i === 1} s={sq as [number, number]} expr={i === 1 ? "ri" : "feliz"} sopra={i === 2 ? sopra : 0} sombra={false} maoE={[-84, -150 - pz * 20]} maoD={[84, -150 - pz * 20]} /></Em>;
        })}
        {pulo < 0 && null}
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== BOMBADÃO */
export const Ep03FolhaBombadao: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, Partial<BombadaoProps>][] = [["maroto", "convencido", {}], ["ri", "rindo do remédio", { oculos: 0 }], ["determinado", "treino", {}], ["fala", "fala", { boca: 0.6 }],
    ["piscadinha", "piscadinha", { oculos: 0 }], ["bravo", "bravo", { oculos: 0 }], ["surpresa", "hein?", { oculos: 0 }], ["nojo", "fraco…", { oculos: 0 }], ["feliz", "feliz", { oculos: 0 }], ["determinado", "óculos", { oculos: 1 }]];
  const S = 0.56;
  return (
    <FundoFolha cor="#fdf1e8">
      <Cabecalho nome="BOMBADÃO" cor={CORES_BOMBADAO.cor} papel="SUPERBACTÉRIA RESISTENTE · aprendeu a resistir" frase="“Remédio? Isso pra mim é chiclete.”" folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala (+ cresce)" />
      <GuiaAltura x0={40} x1={1250} chao={530} alturas={[[490 * S, "topete 490"], [372 * S, "olhos 372"], [240 * S, "peito 240"]]} />
      <Em x={110} y={530} s={S}><Globi expr="medo" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={110} y={562} texto="Glóbi" tam={24} />
      {[[-0.5, "3/4 esq."], [0, "frente"], [0.5, "3/4 dir."]].map(([v, t], i) => (
        <g key={i}>
          <Em x={330 + i * 250} y={530} s={S}><Bombadao vira={v as number} a={a + i * 0.3} pisca={0} oculos={i === 1 ? 1 : 0} /></Em>
          <Rotulo x={330 + i * 250} y={562} texto={t as string} tam={24} />
        </g>
      ))}
      <Em x={1080} y={530} s={0.47}><Bombadao cresce={1} pose="flexiona" a={a} oculos={1} /></Em>
      <Rotulo x={1080} y={562} texto="cresce 1 (×1,33)" tam={24} />
      <Secao x={44} y={606} texto="expressões" />
      {exprs.map(([e, t, extra], i) => {
        const x = 80 + i * 118, y = 830;
        return (
          <g key={i}>
            <Recorte id={`bx${i}`} x={x - 59} y={624} w={118} h={190}>
              <Em x={x} y={912} s={0.6}><Bombadao expr={e} a={a} pisca={0} sombra={false} {...extra} /></Em>
            </Recorte>
            <Rotulo x={x} y={y + 6} texto={t} tam={i === 1 ? 17 : 21} />
          </g>
        );
      })}
      <Secao x={44} y={872} texto="poses do vídeo" />
      {([["pisada", "entrada: pisada", 110, { pisada: 0.6 }], ["base", "BOING (boing 0,2)", 300, { boing: 0.2 }], ["mastiga", "mastiga", 490, {}], ["mastiga", "bola de chiclete", 680, { bola: 0.85 }],
        ["halter", "halter (levanta 0)", 880, { levanta: 0 }], ["halter", "halter (levanta 1)", 1100, { levanta: 1 }]] as [PoseBombadao, string, number, Partial<BombadaoProps>][]).map(([pz, t, x, extra], i) => (
        <g key={i}>
          <Recorte id={`bp${i}`} x={x - 98} y={i === 5 ? 856 : 884} w={196} h={i === 5 ? 224 : 196}>
            <Em x={x} y={1046} s={0.29}><Bombadao pose={pz} a={a + i * 0.2} {...extra} /></Em>
          </Recorte>
          <Rotulo x={x} y={1072} texto={t} tam={21} />
        </g>
      ))}
      <Secao x={1300} y={174} texto="paleta" />
      <Paleta x={1300} y={222} col={2} cores={[["corpo", CORES_BOMBADAO.cor], ["sombra", CORES_BOMBADAO.sombra], ["pili (topete)", CORES_BOMBADAO.pili], ["regata", CORES_BOMBADAO.regata], ["short", CORES_BOMBADAO.short],
        ["ouro", CORES_BOMBADAO.ouro], ["chiclete", CORES_BOMBADAO.chiclete], ["tênis", CORES_BOMBADAO.tenis]]} />
      <Notas x={1292} y={490} w={600} titulo="regras do bombadão" linhas={["corpo em V = cabeça + tronco (bactéria!)", "topete flat-top de pili; parede grossa", "regata c/ logo do comprimido proibido", "correntinha de ouro + pingente R", "cresce a cada repetição (prop cresce)", "comprimido QUICA nele (BOING)"]} />
      <Secao x={1300} y={872} texto="halter-comprimido" />
      <g transform="translate(1590 990) scale(0.55)"><HalterComprimido a={a} verga={0.6} /></g>
    </FundoFolha>
  );
};

/** Mov: entrada com pisada; BOING + mastiga + bola; halter crescendo a cada repetição. Loop 8 s. */
export const Ep03MovBombadao: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const Y = 900, S = 0.95;
  // painel 1: pisada (ciclo 2 s, pisa em 1,4)
  const t1 = a % 2;
  const pis = c01(t1 / 1.4);
  const [tx, ty] = tremor(t1, [1.4], 16, 0.4);
  // painel 2: 0–2 comprimido voa e quica (BOING em 1); 2–4 mastiga; 4–8 bola cresce e estoura (7)
  const tHit = 1;
  const voo = a < tHit ? a / tHit : 0;
  const volta = a > tHit && a < 2.2 ? (a - tHit) / 1.2 : -1;
  const boing = a > tHit && a < tHit + 1 ? a - tHit : 0;
  const pose2: PoseBombadao = a < 2.2 ? "base" : "mastiga";
  const bola = a > 4 && a < 7 ? c01((a - 4) / 2.6) : 0;
  const peito: Pt = [960, Y - 240 * S];
  // painel 3: 3 repetições, cresce
  const rep = (a % 8) / 8 * 3, kRep = rep % 1, nRep = Math.floor(rep);
  const lev = Math.sin(kRep * Math.PI);
  const cresce = c01((nRep + (kRep > 0.5 ? 1 : 0)) / 3);
  return (
    <AbsoluteFill style={{ background: "#fdf1e8" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="BOMBADÃO · teste de movimento" cor={CORES_BOMBADAO.cor} />
        <Painel i={0} titulo="entrada: pisada (tremor no contato)" />
        <Painel i={1} titulo="BOING → mastiga → bola de chiclete" />
        <Painel i={2} titulo="halter: cresce a cada repetição" />
        <Recorte id="mb1" x={30} y={130} w={600} h={900}>
          <ellipse cx={330} cy={Y + 6} rx={250} ry={24} fill="#f4dccb" />
          <g transform={`translate(${tx} ${ty})`}><Em x={330} y={Y} s={S}><Bombadao pose="pisada" pisada={pis} a={a} /></Em></g>
        </Recorte>
        <Recorte id="mb2" x={660} y={130} w={600} h={900}>
          <ellipse cx={960} cy={Y + 6} rx={250} ry={24} fill="#f4dccb" />
          <Em x={960} y={Y} s={S}><Bombadao pose={pose2} boing={boing} bola={bola} a={a} expr={boing > 0 ? "ri" : undefined} /></Em>
          {voo > 0 && <g transform={`translate(${lerp(700, peito[0], voo)} ${lerp(420, peito[1], voo) - Math.sin(voo * Math.PI) * 80})`}><g transform={`rotate(${voo * 400})`}><MunicaoCapsula comp={60} larg={26} /></g></g>}
          {volta >= 0 && <g transform={`translate(${lerp(peito[0], 700, volta)} ${peito[1] - Math.sin(volta * Math.PI) * 260 + volta * 300})`}><g transform={`rotate(${-volta * 700})`}><MunicaoCapsula comp={60} larg={26} /></g></g>}
          {boing > 0 && boing < 0.7 && <g transform={`translate(${peito[0] - 150} ${peito[1] - 120}) rotate(-12) scale(${mola(boing, 0, 14, 6)})`}><text fontFamily="Lon" fontSize={70} fill={C.amarelo} stroke={C.linha} strokeWidth={10} paintOrder="stroke">BOING!</text></g>}
        </Recorte>
        <Recorte id="mb3" x={1290} y={130} w={600} h={900}>
          <ellipse cx={1590} cy={Y + 6} rx={250} ry={24} fill="#f4dccb" />
          <Em x={1590} y={Y} s={0.72}><Bombadao pose="halter" levanta={lev} cresce={cresce} a={a} /></Em>
        </Recorte>
        <text x={1320} y={990} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>{`levanta ${lev.toFixed(2)} · cresce ${cresce.toFixed(2)}`}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== GLÓBI REPÓRTER */
export const Ep03FolhaGlobiReporter: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string][] = [["fala", "ao vivo!"], ["surpresa", "olha isso!"], ["medo", "tá feio aqui"], ["panico", "socorro"], ["triste", "perdemos"], ["nojo", "eca, fungo"], ["determinado", "atenção!"], ["ri", "festa?!"]];
  return (
    <FundoFolha cor="#eef3fb">
      <Cabecalho nome="GLÓBI REPÓRTER" cor={REPORTER_CORES.capacete} papel="ACESSÓRIO DO EP. 03 · correspondente de guerra" frase="“Direto do intestino, ao vivo!”" folha="ep. 03 · acessório" />
      <Secao x={44} y={174} texto="giro (capacete PRESS + microfone)" />
      <GuiaAltura x0={40} x1={1250} chao={520} alturas={[[318, "capacete 318"], [188, "olhos 188"]]} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={140 + i * 230} y={520}><GlobiReporter vira={v} a={a + i} pisca={0} expr="fala" maoD={[62 + v * 20, -82]} angMic={-22} /></Em>
          <Rotulo x={140 + i * 230} y={552} texto={t} tam={22} />
        </g>
      ))}
      <Secao x={44} y={600} texto="expressões" />
      {exprs.map(([e, t], i) => (
        <g key={i}>
          <Em x={90 + i * 152} y={820} s={0.6}><GlobiReporter expr={e} a={a + i} pisca={0} sombra={false} maoD={[62, -82]} angMic={-22} /></Em>
          <Rotulo x={90 + i * 152} y={850} texto={t} tam={22} />
        </g>
      ))}
      <Secao x={44} y={890} texto="poses do vídeo" />
      <Em x={110} y={1048} s={0.5}><GlobiReporter expr="fala" boca={0.6} a={a} maoD={[62, -82]} angMic={-22} maoE={[-130, -250]} /></Em>
      <Rotulo x={110} y={1072} texto="apresenta (fala no mic)" tam={21} />
      <Em x={330} y={1048} s={0.5}><GlobiReporter expr="determinado" a={a} maoD={[170, -170]} angMic={60} /></Em>
      <Rotulo x={330} y={1072} texto="estende o mic" tam={21} />
      <Em x={540} y={1048} s={0.5}><GlobiReporter expr="triste" a={a} maoE={[-30, -196]} fechaE={0} microfone="D" maoD={[120, -100]} /></Em>
      <Rotulo x={540} y={1072} texto="facepalm" tam={21} />
      <Em x={740} y={1048} s={0.5}><GlobiReporter expr="piscadinha" a={a} maoE={[-150, -170]} dedoE microfone="D" maoD={[110, -140]} /></Em>
      <Rotulo x={740} y={1072} texto="aponta pra câmera" tam={21} />
      <Em x={950} y={1048} s={0.5}><GlobiReporter expr="medo" a={a} agacha={1} maoE={[-90, -150]} maoD={[90, -150]} /></Em>
      <Rotulo x={950} y={1072} texto="se abaixa (agacha 1)" tam={21} />
      <Em x={1150} y={1048} s={0.5}><GlobiReporter expr="surpresa" a={a} capacete microfone={null} maoE={[-140, -230]} maoD={[140, -230]} /></Em>
      <Rotulo x={1150} y={1072} texto="sem microfone" tam={21} />
      <Secao x={1300} y={174} texto="detalhe" />
      <g transform="translate(1440 470) scale(1.6)"><MicrofoneReporter ang={0} /></g>
      <Rotulo x={1440} y={520} texto="MicrofoneReporter (origem = punho)" tam={22} />
      <Paleta x={1600} y={240} cores={[["capacete", REPORTER_CORES.capacete], ["faixa PRESS", REPORTER_CORES.faixa], ["microfone", REPORTER_CORES.mic], ["cubo CORPO TV", REPORTER_CORES.cubo]]} />
      <Notas x={1292} y={600} w={600} titulo="regras" linhas={["óculos de aviador vão PRESOS no capacete", "alça do queixo solta (balança com a)", "mic na mão D por padrão (microfone)", "angMic: +10 em pé · −22 na boca · +60 estende", "use GlobiReporter no lugar do Glóbi"]} />
    </FundoFolha>
  );
};

/** Mov: reportagem (fala no mic), estende o mic, facepalm → aponta. Loop 8 s. */
export const Ep03MovGlobiReporter: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const Y = 880;
  const fala = tagarela(a % 4, 0.3, 3.2);
  const est = a % 4 < 1.5 ? 0 : a % 4 < 2 ? (a % 4 - 1.5) / 0.5 : a % 4 < 3.5 ? 1 : 1 - (a % 4 - 3.5) / 0.5;
  const t3 = a % 4;
  const face = t3 < 2 ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "#eef3fb" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <TituloMov texto="GLÓBI REPÓRTER · teste de movimento" cor={REPORTER_CORES.capacete} />
        <Painel i={0} titulo="ao vivo (fala no microfone)" />
        <Painel i={1} titulo="estende o microfone (angMic)" />
        <Painel i={2} titulo="facepalm → aponta pra câmera" />
        <ellipse cx={330} cy={Y + 6} rx={250} ry={24} fill="#d9e3f2" />
        <Em x={330} y={Y} s={1.5}><GlobiReporter a={a} expr="fala" boca={fala} maoD={[62, -82]} angMic={-22} maoE={[-130, -150 - fala * 40]} lenco={Math.sin(a * 4) * 10} s={[1, respira(a)]} /></Em>
        <ellipse cx={960} cy={Y + 6} rx={250} ry={24} fill="#d9e3f2" />
        <Em x={900} y={Y} s={1.5}><GlobiReporter a={a} expr={est > 0.5 ? "surpresa" : "feliz"} maoD={[lerp(62, 170, est), lerp(-82, -180, est)]} angMic={lerp(-22, 60, est)} lenco={Math.sin(a * 4) * 10} /></Em>
        <ellipse cx={1590} cy={Y + 6} rx={250} ry={24} fill="#d9e3f2" />
        <Em x={1590} y={Y} s={1.5}><GlobiReporter a={a} expr={face ? "triste" : "piscadinha"} maoE={face ? [-24, -196] : [-160, -170]} fechaE={face ? 0 : 0.6} dedoE={!face} maoD={[110, -120]} incl={face ? 6 : -4} /></Em>
      </svg>
    </AbsoluteFill>
  );
};
