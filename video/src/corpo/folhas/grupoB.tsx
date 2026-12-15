// Folhas de modelo + testes de movimento do GRUPO B: GOSMO (muco), TIJOLINHO (célula da parede), MICRÓBIO e GOTA.
// Mesmo padrão de folhas/globi.tsx (kit em ../folha.tsx). Folhas = 1 quadro; Mov = 6–8 s.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, Expr, FONTE, amassa, arco, balanco, c01, mola, piscar, respira, saida } from "../base";
import { Cabecalho, FundoFolha, GuiaAltura, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Gosmo, MuralhaMuco, EscudoMuco, Brilhinho } from "../personagens/gosmo";
import { Gota } from "../personagens/gota";
import { Microbio, BatataFrita, OculosEscuros, Fumacinha, CORES_MICROBIO } from "../personagens/microbio";
import { Tijolinho, ParedeTijolinhos, TIJ, TROCA_ENCAIXE } from "../personagens/tijolinho";

const A0 = 1.35; // tempo fixo das folhas (bolhas/brilhos num ponto bonito)

/* ================================================================== GOSMO */
export const FolhaGosmo: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const giro: [number, string][] = [[-0.8, "perfil 3/4 esq."], [-0.4, "3/4 esq."], [0, "frente"], [0.4, "3/4 dir."], [0.8, "perfil 3/4 dir."]];
  const exprs: [Expr | "bocejo" | "bocejo2", string][] = [["sono", "sono (padrão)"], ["bocejo", "bocejo"], ["bocejo2", "BOCEJÃO"], ["feliz", "feliz"], ["ri", "rindo"], ["fala", "fala"], ["surpresa", "uau!"], ["determinado", "firme"], ["tonto", "tonto"], ["piscadinha", "piscadinha"]];
  return (
    <FundoFolha cor="#eef9fd">
      <Cabecalho nome="GOSMO" cor={C.mucoS} papel="O ESCUDO · muco com bicarbonato · calmo, preguiçoso, invencível" frase="“Pode vir, ácido… (bocejo) …eu apago.”" folha="folha de modelo" />
      <Secao x={44} y={180} texto="giro (turnaround)" />
      <GuiaAltura x0={40} x1={1180} chao={470} alturas={[[180, "200 (×0,9) · topo"], [99, "olhos"]]} />
      {giro.map(([v, t], i) => (
        <g key={i}>
          <Em x={140 + i * 225} y={470} s={0.9}><Gosmo vira={v} a={a + i * 0.7} seed={i + 1} /></Em>
          <Rotulo x={140 + i * 225} y={512} texto={t} tam={26} />
        </g>
      ))}
      <Secao x={44} y={570} texto="expressões" />
      {exprs.map(([e, t], i) => {
        const x = 92 + i * 120, y = 770;
        const boc = e === "bocejo" ? 0.5 : e === "bocejo2" ? 1 : 0;
        return (
          <g key={e}>
            <Em x={x} y={y} s={0.54}><Gosmo expr={boc ? "sono" : (e as Expr)} boceja={boc} a={a + i} seed={i + 3} sombra={false} /></Em>
            <Rotulo x={x} y={y + 32} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={862} texto="poses do vídeo" />
      <Em x={150} y={1048} s={0.78}><Gosmo boceja={0.9} a={a} /></Em>
      <Rotulo x={150} y={1072} texto="sai da parede bocejando" tam={22} />
      <Em x={420} y={1048} s={0.78}><Gosmo escudo expr="sono" a={a} olhar={[0.6, 0]} /></Em>
      <Rotulo x={440} y={1072} texto="escudo (nem acorda)" tam={22} />
      <Em x={740} y={1048} s={0.78}><Gosmo escudo expr="determinado" a={0.18} ondula={0} olhar={[1, 0]} /></Em>
      <Em x={895} y={900} s={0.5} rot={-30}><Gota cor="neutra" expr="tonto" a={a} sombra={false} /></Em>
      <g transform="translate(870 885)">{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={Math.cos(i * 1.3) * 26} cy={Math.sin(i * 1.3) * 22} r={9 - i} fill="#fff" stroke={C.linha} strokeWidth={3} />)}</g>
      <Rotulo x={760} y={1072} texto="impacto → balança (ondula)" tam={22} />
      {/* paleta e regras */}
      <Secao x={1250} y={180} texto="paleta" />
      <Paleta x={1250} y={226} col={2} cores={[["gel", C.muco], ["gel sombra", C.mucoS], ["gel brilho", C.mucoB], ["pálpebra", "#c4ecfb"], ["borda funda", "#2f88bf"], ["bicarbonato", "#ffffff"], ["linha", C.linha], ["bochecha", C.rosaBochecha]]} />
      <Notas x={1240} y={480} w={650} titulo="regras do gosmo" linhas={[
        "corpo translúcido (op. 0,8), contorno SÓLIDO", "borda interna mais escura = gelatina", "reflexo branco grande em cima/esq.",
        "bolhas sobem SEMPRE; bicarbonato pisca", "cara de sono: pálpebra clara caída", "impacto → balança (ondula), nunca quebra",
      ]} />
      <Secao x={1250} y={862} texto="muralha de muco + escudo" />
      <Em x={1530} y={1050}><MuralhaMuco w={520} h={150} a={a + 0.1} impactos={[{ x: 60, t: a - 0.35, y: -80 }]} rostos={3} /></Em>
      <Em x={1845} y={985}><EscudoMuco r={58} a={a} rot={-8} /></Em>
    </FundoFolha>
  );
};

/* ================================================================== MOV GOSMO (7 s) */
export const MovGosmo: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  // 0–2,4 boceja · 2,4–3,6 pega o escudo · 4,4 / 5,6 impactos de Gota (ondula) · 6,3 boceja "próximo"
  const boc = a < 2.4 ? Math.sin(c01((a - 0.3) / 1.9) * Math.PI) ** 0.7 : a > 6.1 ? Math.sin(c01((a - 6.1) / 0.85) * Math.PI) * 0.75 : 0;
  const esc = a > 2.6;
  const imp = [4.4, 5.6];
  const pegou = mola(a, 2.6, 10, 6);
  const ePos: [number, number] = [118, -92];
  let rot = "bocejando (respira + bolhas)";
  if (a > 2.4) rot = "pega o escudo sem nem acordar";
  if (a > 4.1) rot = "toma impacto de Gota → balança como gelatina";
  if (a > 6.1) rot = "…“próximo” (boceja)";
  const sq = amassa(a, imp, 0.12, 0.5);
  return (
    <AbsoluteFill style={{ background: "#fde9ee" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <ellipse cx={960} cy={846} rx={700} ry={40} fill="#f6c9d1" />
        <Em x={880} y={840} s={2.3}>
          <g transform={`scale(${sq[0]} ${sq[1]})`}>
            <Gosmo a={a} boceja={boc} escudo={esc} escudoPos={[ePos[0], ePos[1] + (1 - pegou) * 40]} ondula={imp} s={[1, respira(a, 0, 0.02, 2)]}
              expr={a > 4.4 && a < 5.2 ? "surpresa" : "sono"} pisca={piscar(a, 3)} zzz={a < 2.4} olhar={a > 3.8 && a < 6 ? [0.8, 0] : [0, 0.3]} />
          </g>
        </Em>
        {/* Gotas vindo da direita, batendo no escudo e virando neutras */}
        {imp.map((t, i) => {
          const ida = arco(a, t - 0.7, t, [1750, 560 - i * 80], [1230, 680 - i * 40], 140);
          if (a < t - 0.7) return null;
          if (a < t) return <Em key={i} x={ida[0]} y={ida[1]} s={1.1} rot={ida[2] * 0.3}><Gota a={a} seed={i} expr="bravo" boca={0.6} maoE={[-70, -100]} maoD={[60, -110]} sombra={false} /></Em>;
          const v = arco(a, t, t + 1.3, [1230, 680 - i * 40], [1480 + i * 130, 846], -40, (x) => x);
          const p = c01((a - t) / 0.35);
          return (
            <g key={i}>
              {a < t + 0.5 && <g opacity={1 - p} transform={`translate(1220 ${620 - i * 40})`}>
                {[0, 1, 2, 3, 4, 5, 6].map((k) => <circle key={k} cx={Math.cos(k * 0.9) * (20 + p * 70)} cy={Math.sin(k * 0.9) * (16 + p * 50)} r={14 - k} fill="#fff" stroke={C.linha} strokeWidth={4} />)}
                <text x={30} y={-60 - p * 30} fontFamily={FONTE.titulo} fontSize={64} fill="#fff" stroke={C.linha} strokeWidth={8} paintOrder="stroke">PSSH</text>
              </g>}
              <Em x={v[0]} y={Math.min(846, v[1])} s={0.95} rot={a < t + 1.3 ? (a - t) * 300 : 0}><Gota a={a} cor="neutra" expr="tonto" seed={i} sombra={a > t + 1.2} /></Em>
            </g>
          );
        })}
        <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={C.muco} stroke={C.linha} strokeWidth={8} paintOrder="stroke">GOSMO · teste de movimento</text>
        <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{rot}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== TIJOLINHO */
export const FolhaTijolinho: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const giro: [number, string][] = [[-0.8, "perfil 3/4 esq."], [-0.4, "3/4 esq."], [0, "frente"], [0.4, "3/4 dir."], [0.8, "perfil 3/4 dir."]];
  const exprs: [Expr, string][] = [["feliz", "feliz"], ["ri", "rindo"], ["fala", "fala"], ["surpresa", "uau!"], ["medo", "medo"], ["panico", "pânico"], ["triste", "triste"], ["determinado", "firme"], ["sono", "cansado"], ["tonto", "tonto"]];
  return (
    <FundoFolha cor="#fff4ef">
      <Cabecalho nome="TIJOLINHO" cor="#e58a80" papel="CÉLULA DA PAREDE · operário · vários iguais" frase="“Caiu um? Bota outro! Obra que nunca termina.”" folha="folha de modelo" />
      <Secao x={44} y={180} texto="giro (turnaround)" />
      <GuiaAltura x0={40} x1={1180} chao={450} alturas={[[160, "160 · topo"], [92, "olhos"], [30, "base do bloco"]]} />
      {giro.map(([v, t], i) => (
        <g key={i}>
          <Em x={140 + i * 225} y={450} s={1.05}><Tijolinho vira={v} a={a} seed={i} pisca={0} /></Em>
          <Rotulo x={140 + i * 225} y={494} texto={t} tam={26} />
        </g>
      ))}
      <Secao x={44} y={552} texto="expressões" />
      {exprs.map(([e, t], i) => {
        const x = 90 + i * 120, y = 760;
        return (
          <g key={e}>
            <Em x={x} y={y} s={0.72}><Tijolinho expr={e} tonto={e === "tonto"} a={a + i} seed={i} sombra={false} maoE={e === "panico" || e === "medo" ? [-50, -150] : undefined} maoD={e === "panico" || e === "medo" ? [50, -150] : undefined} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={846} texto="poses do vídeo" />
      <Em x={120} y={1046} s={0.95}><Tijolinho capacete colher massa colherAng={-40} expr="determinado" a={a} maoE={[-80, -56]} /></Em>
      <Rotulo x={130} y={1072} texto="operário (capacete + colher)" tam={21} />
      <Em x={380} y={1046} s={0.95}><Tijolinho tonto a={a} incl={-12} vira={-0.2} maoE={[-90, -110]} maoD={[86, -40]} /></Em>
      <Rotulo x={380} y={1072} texto="levou golpe: tonto" tam={21} />
      <Em x={590} y={1046} s={0.95}><Tijolinho velho={1} expr="triste" a={a} maoE={[-70, -40]} maoD={[70, -40]} /></Em>
      <Rotulo x={590} y={1072} texto="célula velha (velho=1)" tam={21} />
      <Em x={790} y={1046} s={0.95}><Tijolinho encaixado expr="feliz" /></Em>
      <Rotulo x={790} y={1072} texto="encaixado" tam={21} />
      <Secao x={1250} y={180} texto="paleta" />
      <Paleta x={1250} y={226} col={2} cores={[["corpo", TIJ.cor], ["sombra", TIJ.sombra], ["topo", TIJ.topo], ["núcleo", TIJ.nucleo], ["núcleo sombra", TIJ.nucleoS], ["argamassa", TIJ.massa], ["velho", TIJ.velho], ["capacete", C.amarelo]]} />
      <Notas x={1240} y={480} w={650} titulo="regras do tijolinho" linhas={[
        "bloco fofo: lados estufados, cantos redondos", "topo e lateral aparecem (cubo), luz em cima/esq.", "NÚCLEO roxo = a pinta (sempre visível)",
        "operário: capacetinho + colher + botinha", "velho: acinzenta, racha, manchinhas", "na parede: só a face (encaixado)",
      ]} />
      <Secao x={1000} y={846} texto="parede de tijolinhos" />
      <Em x={1000} y={872} s={0.62}><ParedeTijolinhos cols={7} rows={3} a={a} faltando={[[2, 1]]} velhos={[[5, 0]]} trocando={[{ col: 4, row: 2, t: a - TROCA_ENCAIXE - 0.06 }]} /></Em>
      <Em x={1620} y={1050} s={0.7}><Tijolinho capacete colher massa colherAng={170} maoD={[-70, -60]} maoE={[-90, -40]} expr="feliz" a={a} vira={-0.4} /></Em>
    </FundoFolha>
  );
};

/* ================================================================== MICRÓBIO */
export const FolhaMicrobio: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const giro: [number, string][] = [[-0.8, "perfil 3/4 esq."], [-0.4, "3/4 esq."], [0, "frente"], [0.4, "3/4 dir."], [0.8, "perfil 3/4 dir."]];
  const exprs: [Expr, string, boolean | "baixo"][] = [["maroto", "metido", true], ["ri", "se achando", true], ["surpresa", "baixou os óculos", "baixo"], ["maroto", "sem óculos", false], ["feliz", "feliz", false], ["fala", "fala", false], ["surpresa", "uau!", false], ["medo", "medo", false], ["panico", "pânico", false], ["tonto", "tonto", false]];
  return (
    <FundoFolha cor="#f7f0fd">
      <Cabecalho nome="MICRÓBIO" cor={C.microbio} papel="O PENETRA · bactéria metida · se dá mal no ácido" frase="“Cheguei de carona na batata, galera!”" folha="folha de modelo" />
      <Secao x={44} y={180} texto="giro (turnaround)" />
      <GuiaAltura x0={40} x1={1180} chao={450} alturas={[[150, "150 · topo dos pili"], [94, "olhos"], [40, "quadril"]]} />
      {giro.map(([v, t], i) => (
        <g key={i}>
          <Em x={140 + i * 225} y={450} s={1.12}><Microbio vira={v} a={a + i * 0.3} seed={i} /></Em>
          <Rotulo x={140 + i * 225} y={494} texto={t} tam={26} />
        </g>
      ))}
      <Secao x={44} y={552} texto="expressões" />
      {exprs.map(([e, t, oc], i) => {
        const x = 90 + i * 120, y = 760;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.82}><Microbio expr={e} oculos={oc} a={a + i} seed={i} sombra={false} maoE={e === "panico" || e === "medo" ? [-50, -150] : undefined} maoD={e === "panico" || e === "medo" ? [50, -150] : oc === "baixo" ? [40, -70] : undefined} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={21} />
          </g>
        );
      })}
      <Secao x={44} y={846} texto="poses do vídeo" />
      <Em x={150} y={1046} s={0.92}><Microbio surfando a={a} expr="ri" /></Em>
      <Rotulo x={150} y={1072} texto="surfando na batata" tam={21} />
      <Em x={380} y={1046} s={0.92}><Microbio oculos="mao" expr="surpresa" a={a} olhar={[-0.6, 0]} /></Em>
      <Rotulo x={380} y={1072} texto="tira os óculos (choque)" tam={21} />
      <Em x={570} y={1046} s={0.92}><Microbio derrete={0.35} a={a} /></Em>
      <Rotulo x={570} y={1072} texto="derrete 0,35" tam={21} />
      <Em x={740} y={1046} s={0.92}><Microbio derrete={0.72} a={a} /></Em>
      <Rotulo x={740} y={1072} texto="0,72 · pof!" tam={21} />
      <Em x={910} y={1046} s={0.92}><Microbio derrete={0.97} a={a} /></Em>
      <Rotulo x={910} y={1072} texto="1 · fumacinha" tam={21} />
      <Secao x={1250} y={180} texto="paleta" />
      <Paleta x={1250} y={226} col={2} cores={[["roxo (tipo 1)", C.microbio], ["roxo sombra", C.microbioS], ["musgo (tipo 2)", CORES_MICROBIO[2].cor], ["laranja (tipo 3)", CORES_MICROBIO[3].cor], ["óculos", "#1d1824"], ["batata", "#ffd45a"], ["fumacinha", "#efe8f6"], ["linha", C.linha]]} />
      <Notas x={1240} y={480} w={650} titulo="regras do micróbio" linhas={[
        "pili = espinhos MACIOS de ponta redonda", "flagelo SEMPRE ondulando (a)", "óculos escuros + sorriso de canto = metido",
        "tira os óculos no choque (mão)", "derrete: encolhe → pof → fumacinha X", "cômico, NADA nojento (sem gosma)",
      ]} />
      <Secao x={1080} y={846} texto="variantes (tipo)" />
      {([1, 2, 3] as const).map((t, i) => (
        <g key={t}>
          <Em x={1150 + i * 190} y={1046} s={0.92}><Microbio tipo={t} a={a + i} seed={t} expr={t === 2 ? "ri" : "maroto"} /></Em>
          <Rotulo x={1150 + i * 190} y={1072} texto={`${t} · ${["redondo", "bastonete", "espiral"][i]}`} tam={21} />
        </g>
      ))}
      <Em x={1790} y={1040} s={0.7}><BatataFrita comp={200} rot={-3} /></Em>
      <Em x={1790} y={960} s={0.9} rot={-12}><OculosEscuros /></Em>
      <Em x={1840} y={900} s={0.8}><Fumacinha a={a} /></Em>
    </FundoFolha>
  );
};

/* ================================================================== GOTA */
/** pedacinho de hambúrguer mordido (para a pose "mordendo") */
const Pedaco: React.FC = () => (
  <g>
    <path d="M-30 -8 C-34 -30 20 -34 30 -14 C24 -10 26 -4 32 0 C26 10 28 16 30 22 C10 30 -26 28 -32 12 C-28 6 -34 0 -30 -8 Z" fill="#9a5a34" stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-30 -8 C-34 -30 20 -34 30 -14 L-30 -2 Z" fill="#f2b45a" stroke={C.linha} strokeWidth={4.5} strokeLinejoin="round" />
    <ellipse cx={-8} cy={-20} rx={10} ry={4} fill="#fff" opacity={0.5} />
    {[[-14, 8], [4, 14], [-2, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.5} fill="#6e3a1e" />)}
  </g>
);
const Migalhas: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>{[[0, 0, 5], [14, 10, 4], [-6, 18, 3.5], [22, -6, 3]].map(([a, b, r], i) => <rect key={i} x={a - r} y={b - r} width={r * 2} height={r * 2} rx={1.5} fill="#9a5a34" stroke={C.linha} strokeWidth={2.4} transform={`rotate(${i * 30} ${a} ${b})`} />)}</g>
);

export const FolhaGota: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const giro: [number, string][] = [[-0.8, "perfil 3/4 esq."], [-0.4, "3/4 esq."], [0, "frente"], [0.4, "3/4 dir."], [0.8, "perfil 3/4 dir."]];
  const exprs: [Expr, string, number][] = [["maroto", "maroto (padrão)", 0], ["ri", "rindo", 0], ["bravo", "presas!", 0.7], ["fala", "fala", 0.5], ["surpresa", "uau!", 0], ["medo", "medo", 0], ["panico", "pânico", 0], ["determinado", "decidida", 0], ["piscadinha", "piscadinha", 0], ["tonto", "tonta", 0]];
  return (
    <FundoFolha cor="#f6fde9">
      <Cabecalho nome="GOTA" cor={C.acidoS} papel="ÁCIDO CLORÍDRICO · encrenqueira · vem em bando" frase="“Hehe… o que é que a gente derrete hoje?”" folha="folha de modelo" />
      <Secao x={44} y={180} texto="giro (turnaround)" />
      <GuiaAltura x0={40} x1={1180} chao={450} alturas={[[210, "150 × 1,4 · ponta"], [87, "olhos"]]} />
      {giro.map(([v, t], i) => (
        <g key={i}>
          <Em x={140 + i * 225} y={450} s={1.4}><Gota vira={v} a={a + i * 0.4} seed={i} ponta={v * 10} maoE={[-62, -40]} maoD={[62, -40]} /></Em>
          <Rotulo x={140 + i * 225} y={494} texto={t} tam={26} />
        </g>
      ))}
      <Secao x={44} y={552} texto="expressões" />
      {exprs.map(([e, t, b], i) => {
        const x = 90 + i * 120, y = 760;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.98}><Gota expr={e} boca={b} a={a + i} seed={i} sombra={false} maoE={e === "panico" || e === "medo" ? [-46, -118] : undefined} maoD={e === "panico" || e === "medo" ? [46, -118] : e === "piscadinha" ? [66, -100] : undefined} /></Em>
            <Rotulo x={x} y={y + 30} texto={t} tam={21} />
          </g>
        );
      })}
      <Secao x={44} y={846} texto="poses do vídeo" />
      {/* pulo em bomba */}
      <g>
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${96 + i * 24} ${905 + (i % 2) * 10} l${-10} ${-36}`} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={0.5} />)}
        <Em x={150} y={1024} s={1.0} rot={16}><Gota expr="ri" a={a} s={[1.18, 0.8]} maoE={[-22, -36]} maoD={[24, -34]} ponta={-8} sombra={false} /></Em>
        <text x={196} y={930} fontFamily={FONTE.titulo} fontSize={34} fill={C.acido} stroke={C.linha} strokeWidth={6} paintOrder="stroke" transform="rotate(10 196 930)">BOMBA!</text>
        <ellipse cx={150} cy={1052} rx={80} ry={12} fill={C.acido} stroke={C.linha} strokeWidth={4} />
        <Rotulo x={150} y={1078} texto="pulo em bomba" tam={21} />
      </g>
      {/* mordendo */}
      <Em x={360} y={1048} s={1.05}><Gota expr="bravo" boca={0.95} a={a} maoE={[-60, -70]} maoD={[60, -80]} ponta={-12} vira={0.3} /></Em>
      <Em x={444} y={980} s={0.85} rot={14}><Pedaco /></Em>
      <Migalhas x={470} y={1030} />
      <Rotulo x={390} y={1078} texto="mordendo" tam={21} />
      {/* avançando em bando */}
      {[0, 1, 2, 3].map((i) => {
        const h = Math.abs(Math.sin(a * 5 + i * 0.9)) * 40;
        return <Em key={i} x={600 + i * 95} y={1048 - h} s={0.82 - (3 - i) * 0.03}><Gota expr={i === 3 ? "ri" : "maroto"} a={a + i} seed={i + 2} vira={0.5} olhar={[1, 0]} ponta={-10} s={amassa(0.1 + i * 0.05, [0], 0.2)} sombra={h < 10} /></Em>;
      })}
      <path d="M560 935 Q620 900 680 935 Q740 900 800 935 Q860 900 920 935" fill="none" stroke={C.linha} strokeWidth={3} strokeDasharray="8 10" opacity={0.6} />
      <Rotulo x={740} y={1078} texto="avançando em bando (pulinhos)" tam={21} />
      {/* neutra */}
      <Secao x={1000} y={846} texto="gota neutra (bateu no escudo)" />
      <Em x={1080} y={1048} s={1.05}><Gota cor="neutra" expr="tonto" a={a} /></Em>
      <Rotulo x={1080} y={1078} texto="tonta" tam={21} />
      <Em x={1240} y={1048} s={1.05}><Gota cor="neutra" expr="feliz" a={a} /></Em>
      <Rotulo x={1240} y={1078} texto="virou água" tam={21} />
      <Em x={1400} y={1048} s={1.05}><Gota cor="neutra" expr="surpresa" a={a} maoE={[-46, -118]} maoD={[46, -118]} /></Em>
      <Rotulo x={1400} y={1078} texto="“cadê meu ácido?”" tam={21} />
      <Secao x={1250} y={180} texto="paleta" />
      <Paleta x={1250} y={226} col={2} cores={[["ácido", C.acido], ["ácido sombra", C.acidoS], ["ácido brilho", C.acidoB], ["brilho (glow)", C.acidoBrilho], ["boca", C.acidoEscuro], ["neutra", "#d9f4ff"], ["neutra sombra", "#9fd3ea"], ["linha", C.linha]]} />
      <Notas x={1240} y={480} w={650} titulo="regras da gota" linhas={[
        "EMISSIVA: brilho verde em volta (glow)", "presinhas + sorriso de quem vai aprontar", "bolhas fervendo dentro, ponta balança (a)",
        "sem pernas: anda PULANDO (amassa no pouso)", "nunca sozinha: bando de 3+", "bicarbonato → vira gota NEUTRA (sem glow)",
      ]} />
      <Em x={1640} y={1048} s={0.62}><Gosmo escudo a={a} expr="sono" /></Em>
      <Em x={1800} y={1000} s={0.8} rot={-30}><Gota cor="neutra" expr="tonto" a={a} sombra={false} /></Em>
      <text x={1720} y={900} fontFamily={FONTE.titulo} fontSize={40} fill="#fff" stroke={C.linha} strokeWidth={7} paintOrder="stroke" transform="rotate(-8 1720 900)">PSSH</text>
    </FundoFolha>
  );
};

/* ================================================================== MOV TIJOLINHO (8 s) */
export const MovTijolinho: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const CH = 860;
  let rot = "parado (respira + pisca)";
  const els: React.ReactNode[] = [];
  if (a < 4) {
    // ATO 1 — leva golpe de Gota, fica tonto e cai
    const hit = 1.0, cai = 2.4, chao = 2.85;
    if (a > 0.5) rot = "leva golpe de Gota";
    if (a > 1.3) rot = "fica tonto (estrelinhas)";
    if (a > 2.3) rot = "…e cai (amassa no chão)";
    const sq = amassa(a, [hit], 0.2, 0.45);
    const bal = balanco(a, [hit], 9, 1.6, 1.4) + (a > hit + 0.4 && a < cai ? 6 * Math.sin(a * 5) : 0);
    const queda = a < cai ? 0 : a < chao ? -88 * Math.pow((a - cai) / (chao - cai), 2) : -88 + balanco(a, [chao], 6, 3, 5);
    const sqC = amassa(a, [chao], 0.25, 0.4);
    const ex: Expr = a < hit ? "feliz" : a < hit + 0.35 ? "surpresa" : "tonto";
    els.push(
      <Em key="t" x={880} y={CH} s={1.7}>
        <g transform={`rotate(${queda} -56 0) scale(${sq[0] * (a > chao ? sqC[1] : 1)} ${sq[1] * (a > chao ? sqC[0] : 1)})`}>
          <Tijolinho a={a} expr={ex} tonto={a > hit + 0.35} incl={bal} pisca={a < hit ? piscar(a, 2) : 0} s={[1, a < hit ? respira(a, 0, 0.02, 3) : 1]}
            maoE={a > hit && a < cai ? [-96, -110 + 10 * Math.sin(a * 6)] : undefined} maoD={a > hit && a < cai ? [92, -100 + 10 * Math.cos(a * 6)] : undefined} sombra={a < cai} />
        </g>
      </Em>,
    );
    if (a > cai) els.unshift(<ellipse key="s" cx={800} cy={CH + 4} rx={150} ry={18} fill="#3a0d1f" opacity={0.2} />);
    // a Gota
    if (a > 0.3) {
      const ida = a < hit ? arco(a, 0.3, hit, [1650, 420], [1000, 680], 120) : arco(a, hit, hit + 0.9, [1000, 680], [1500, CH], 160);
      if (a < hit + 0.95) els.push(<Em key="g" x={ida[0]} y={ida[1]} s={1.2} rot={a < hit ? -20 : (a - hit) * 300}><Gota a={a} expr={a < hit ? "bravo" : "ri"} boca={a < hit ? 0.7 : 0} sombra={false} /></Em>);
      else {
        const sqG = amassa(a, [hit + 0.9], 0.3, 0.4);
        els.push(<Em key="g" x={1500} y={CH} s={1.2}><Gota a={a} expr="ri" s={sqG} /></Em>);
      }
    }
    if (a > hit && a < hit + 0.15) els.push(<g key="imp" transform={`translate(990 660)`}>{Array.from({ length: 10 }, (_, i) => { const g = (i / 10) * Math.PI * 2; return <line key={i} x1={Math.cos(g) * 40} y1={Math.sin(g) * 40} x2={Math.cos(g) * 100} y2={Math.sin(g) * 100} stroke={C.linha} strokeWidth={8} strokeLinecap="round" />; })}</g>);
  } else {
    // ATO 2 — operário passa massa e encaixa tijolo novo
    const tEnc = 6.3;
    const ox = 300, oy = CH - 300;
    const hx = ox - 62 + 2 * 124 + 62, hy = oy + 150; // buraco (col 2, fiada 1)
    const chega = 5.0;
    const wx = a < chega ? 1600 - 840 * saida(c01((a - 4) / (chega - 4))) : 760;
    const andando = a < chega;
    const passa = a > 5.05 && a < 5.95;
    const pM = c01((a - 5.05) / 0.9);
    rot = andando ? "operário chega (capacete + colher)" : passa ? "passa a massa" : a < tEnc + 0.3 ? "encaixa o tijolo novo" : "tchan! (joinha)";
    const ciclo = Math.sin((a - 4) * Math.PI * 4.5);
    els.push(<Em key="p" x={ox} y={oy}><ParedeTijolinhos cols={5} rows={3} a={a} trocando={[{ col: 2, row: 1, t: tEnc - TROCA_ENCAIXE, soEntra: true }]} /></Em>);
    // massa no buraco
    if (a > 5.05 && a < tEnc) els.push(<rect key="m" x={hx - 56} y={hy - 44} width={112 * pM} height={88} rx={14} fill={TIJ.massa} stroke={C.linha} strokeWidth={4} opacity={0.95} />);
    const maoD: [number, number] = passa ? [88 + 10 * Math.sin(pM * Math.PI * 4), -96 + 26 * Math.sin(pM * Math.PI * 2)] : a > tEnc + 0.3 ? [70, -60] : [86, -70];
    const joinha = a > tEnc + 0.4;
    els.push(
      <Em key="w" x={wx} y={CH - (andando ? Math.abs(Math.cos((a - 4) * Math.PI * 4.5)) * 10 : 0)} s={1.5} sx={-1}>
        <Tijolinho a={a} capacete colher massa={a < 5.6} colherAng={passa ? -10 + 20 * Math.sin(pM * Math.PI * 4) : -30} passo={andando ? ciclo : 0} vira={0.3}
          expr={joinha ? "ri" : passa ? "determinado" : "feliz"} maoD={maoD} maoE={joinha ? [-70, -150] : andando ? [-84 + ciclo * 16, -46] : undefined} dedoE={joinha} fechaE={joinha ? 1 : 0.5}
          pisca={piscar(a, 6)} incl={andando ? -4 : 0} />
      </Em>,
    );
  }
  return (
    <AbsoluteFill style={{ background: "#fde9ee" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <ellipse cx={960} cy={866} rx={760} ry={40} fill="#f6c9d1" />
        {els}
        <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={TIJ.cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">TIJOLINHO · teste de movimento</text>
        <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{rot}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== MOV MICRÓBIO (8 s) */
export const MovMicrobio: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const CH = 860;
  const tPara = 3.0, tBaixa = 3.5, tTira = 4.1, tDer = 4.8, durDer = 2.6;
  const x = a < tPara ? 260 + 560 * (a / tPara) : 820 + 30 * saida(c01((a - tPara) / 0.4));
  const onda = a < tPara ? Math.sin(a * 5) : Math.sin(tPara * 5) * Math.exp(-3 * (a - tPara));
  const y = CH - 20 - onda * 14;
  const der = c01((a - tDer) / durDer);
  let rot = "surfando na batata (flagelo + pili balançam)";
  if (a > tPara) rot = "…uma Gota aparece";
  if (a > tBaixa) rot = "baixa os óculos";
  if (a > tTira) rot = "TIRA os óculos em choque";
  if (a > tDer) rot = "derrete…";
  if (a > tDer + durDer * 0.6) rot = "POF! → fumacinha com olhinhos X";
  const oc: boolean | "mao" | "baixo" = a < tBaixa ? true : a < tTira ? "baixo" : a < tDer ? "mao" : true;
  const ex: Expr = a < tPara ? "ri" : a < tBaixa ? "maroto" : a < tTira ? "surpresa" : "medo";
  const gx = 1560 - 230 * saida(c01((a - tPara) / 0.6)) - (a > tDer - 0.4 ? 50 * saida(c01((a - tDer + 0.4) / 0.4)) : 0);
  const gh = a < tPara ? -200 : a < tPara + 0.5 ? -200 + 200 * saida(c01((a - tPara) / 0.5)) : 0;
  const hop = a > tPara + 0.5 ? Math.abs(Math.sin((a - tPara) * 6)) * 18 : 0;
  return (
    <AbsoluteFill style={{ background: "#fde9ee" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <ellipse cx={960} cy={866} rx={760} ry={40} fill="#f6c9d1" />
        {/* linhas de velocidade enquanto surfa */}
        {a < tPara && [0, 1, 2, 3, 4].map((i) => { const ph = (a * 3 + i * 0.37) % 1; return <path key={i} d={`M${x - 160 - ph * 300} ${y - 40 - i * 34} l-120 0`} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={0.5 * (1 - ph)} />; })}
        <Em x={x} y={y} s={1.8} rot={a < tPara ? onda * 4 : 0}>
          <Microbio a={a} surfando expr={ex} oculos={oc} derrete={der} olhar={a > tPara ? [1, 0] : [0, 0]} pisca={piscar(a, 3)} batataRot={-4 + onda * 3}
            maoD={a > tTira && a < tDer ? [80, -118] : undefined} maoE={a > tTira && a < tDer ? [-60, -140] : undefined} />
        </Em>
        {a > tPara && <Em x={gx} y={CH + gh - hop} s={1.5}><Gota a={a} expr={a > tDer + durDer * 0.7 ? "ri" : "maroto"} boca={a > tDer - 0.3 && a < tDer + 0.4 ? 0.8 : 0} vira={-0.4} olhar={[-1, 0]} /></Em>}
        <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={C.microbio} stroke={C.linha} strokeWidth={8} paintOrder="stroke">MICRÓBIO · teste de movimento</text>
        <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{rot}</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== MOV GOTA (8 s) */
export const MovGota: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const CH = 860;
  const els: React.ReactNode[] = [];
  let rot = "bando: pulinhos sincronizados (amassa no pouso)";
  // ATO 1 (0–2,4): bando de 4 pulando para a direita
  if (a < 2.4) {
    const hop = 0.42;
    for (let i = 0; i < 4; i++) {
      const t = a - i * 0.07, ph = ((t % hop) + hop) % hop / hop, n = Math.floor(t / hop);
      const h = Math.sin(ph * Math.PI) * 70, x = 200 + i * 190 + (n + ph) * 60;
      const cont = Array.from({ length: 8 }, (_, k) => k * hop + i * 0.07);
      els.push(<Em key={i} x={x} y={CH - h} s={1.3}><Gota a={a} seed={i} expr={i === 2 ? "ri" : "maroto"} vira={0.4} olhar={[1, 0]} ponta={h > 5 ? -14 : 10} s={h > 5 ? [0.93, 1.08] : amassa(a, cont, 0.22, 0.3)} sombra /></Em>);
    }
  } else if (a < 4.6) {
    // ATO 2: pulo em bomba numa poça de ácido
    rot = "pulo em BOMBA: prepara → sobe encolhida → splash";
    const t0 = 2.6, t1 = 3.0, t2 = 3.75;
    const p0: [number, number] = [520, CH], p1: [number, number] = [1300, CH + 10];
    els.push(<ellipse key="poca" cx={1300} cy={CH + 10} rx={240} ry={34} fill={C.acido} stroke={C.linha} strokeWidth={5} />);
    els.push(<ellipse key="poca2" cx={1260} cy={CH + 2} rx={120} ry={10} fill={C.acidoB} opacity={0.7} />);
    if (a < t1) {
      const sq = 1 - 0.25 * Math.sin(c01((a - t0) / (t1 - t0)) * Math.PI * 0.5);
      els.push(<Em key="g" x={p0[0]} y={p0[1]} s={1.4}><Gota a={a} expr={a > t0 ? "determinado" : "maroto"} s={[2 - sq, sq]} maoE={[-70, -100]} maoD={[70, -100]} /></Em>);
    } else if (a < t2) {
      const [x, y] = arco(a, t1, t2, p0, p1, 330);
      const g = (a - t1) * 520;
      els.push(<Em key="g" x={x} y={y - 60} s={1.4} rot={g}><g transform="translate(0 60)"><Gota a={a} expr="ri" s={[1.05, 0.88]} maoE={[-14, -44]} maoD={[16, -40]} ponta={-20} sombra={false} /></g></Em>);
    } else {
      const p = c01((a - t2) / 0.6);
      const k = Math.sin(c01(p / 0.7) * Math.PI);
      const linguas: [number, number, number][] = [[-130, 70, -32], [-80, 120, -16], [80, 120, 16], [130, 70, 32], [-30, 60, -6], [30, 60, 6]];
      els.push(<g key="spl" transform={`translate(1300 ${CH})`}>
        {Array.from({ length: 9 }, (_, i) => { const g = Math.PI * 1.1 + (i / 8) * Math.PI * 0.8; const r = 60 + p * 260; return <circle key={i} cx={Math.cos(g) * r} cy={Math.sin(g) * r * 1.2 + p * p * 320} r={18 * (1 - p * 0.5)} fill={C.acido} stroke={C.linha} strokeWidth={4.5} opacity={p > 0.8 ? (1 - p) * 5 : 1} />; })}
        {linguas.slice(0, 4).map(([x, h, r], i) => <ellipse key={i} cx={x * (1 + p * 0.4)} cy={-h * k * 0.5} rx={20} ry={Math.max(1, h * k * 0.5)} transform={`rotate(${r} ${x * (1 + p * 0.4)} 0)`} fill={C.acido} stroke={C.linha} strokeWidth={4.5} />)}
        <ellipse cx={0} cy={6} rx={60 + p * 200} ry={12 + p * 30} fill="none" stroke={C.acidoB} strokeWidth={8 * (1 - p)} />
      </g>);
      const sq = amassa(a, [t2], 0.35, 0.6);
      els.push(<Em key="g" x={1300} y={CH} s={1.4}><Gota a={a} expr={a < t2 + 0.3 ? "ri" : "piscadinha"} s={sq} maoE={[-70, -110]} maoD={[70, -110]} /></Em>);
      if (k > 0.02) els.push(<g key="spl2" transform={`translate(1300 ${CH})`}>
        <ellipse cx={0} cy={0} rx={95 + p * 40} ry={22 * k + 4} fill={C.acido} stroke={C.linha} strokeWidth={4.5} />
        {linguas.slice(4).map(([x, h, r], i) => <ellipse key={i} cx={x * 1.6} cy={-h * k * 0.45} rx={15} ry={Math.max(1, h * k * 0.45)} transform={`rotate(${r * 3} ${x * 1.6} 0)`} fill={C.acido} stroke={C.linha} strokeWidth={4.5} />)}
        <ellipse cx={-20} cy={-6 * k} rx={50} ry={6 * k} fill={C.acidoB} opacity={0.8} />
      </g>);
    }
  } else {
    // ATO 3: batendo no escudo e virando gota neutra tonta
    rot = "bate no escudo → PSSH → vira gota NEUTRA tonta";
    const imp = [5.3, 6.4];
    els.push(<Em key="gm" x={1420} y={CH} s={1.5}><Gosmo escudo escudoLado={-1} a={a} expr="sono" ondula={imp} pisca={piscar(a, 2)} vira={-0.3} olhar={[-0.8, 0.2]} /></Em>);
    imp.forEach((t, i) => {
      const alvo: [number, number] = [1120, CH - 150 - i * 20];
      if (a < t - 0.8) return;
      if (a < t) {
        const [x, y] = arco(a, t - 0.8, t, [380, CH - 40], alvo, 200);
        els.push(<Em key={"g" + i} x={x} y={y + 60} s={1.3} rot={-10}><Gota a={a} seed={i} expr="bravo" boca={0.7} maoE={[-70, -100]} maoD={[60, -110]} sombra={false} /></Em>);
        return;
      }
      const p = c01((a - t) / 0.5);
      if (a < t + 0.6) els.push(<g key={"e" + i} transform={`translate(${alvo[0] - 20} ${alvo[1]})`} opacity={1 - p}>
        {Array.from({ length: 8 }, (_, k) => <circle key={k} cx={Math.cos(k * 0.8 + 2) * (16 + p * 80)} cy={Math.sin(k * 0.8 + 2) * (12 + p * 60)} r={13 - (k % 3) * 3} fill="#fff" stroke={C.linha} strokeWidth={4} />)}
        <text x={-60} y={-110 - p * 40} fontFamily={FONTE.titulo} fontSize={70} fill="#fff" stroke={C.linha} strokeWidth={9} paintOrder="stroke">PSSH</text>
      </g>);
      const tc = t + 0.8;
      const [x, y] = a < tc ? arco(a, t, tc, [alvo[0] - 60, alvo[1] + 60], [820 - i * 200, CH], 120) : [820 - i * 200, CH, 0];
      const sq = amassa(a, [tc], 0.3, 0.5);
      els.push(<Em key={"n" + i} x={x} y={y} s={1.25} rot={a < tc ? -(a - t) * 400 : balanco(a, [tc], 10, 1.5, 2)}>
        <Gota a={a} cor="neutra" expr="tonto" seed={i} s={a > tc ? sq : [1, 1]} sombra={a >= tc} />
      </Em>);
      if (a > tc) els.push(<g key={"st" + i} transform={`translate(${820 - i * 200} ${CH - 200})`}>{[0, 1, 2].map((k) => { const g = a * 4 + k * 2.1; return <Brilhinho key={k} x={Math.cos(g) * 46} y={Math.sin(g) * 10} r={12} cor={C.amarelo} />; })}</g>);
    });
  }
  return (
    <AbsoluteFill style={{ background: "#fde9ee" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <ellipse cx={960} cy={866} rx={760} ry={40} fill="#f6c9d1" />
        {els}
        <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={C.acido} stroke={C.linha} strokeWidth={8} paintOrder="stroke">GOTA · teste de movimento</text>
        <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{rot}</text>
      </svg>
    </AbsoluteFill>
  );
};

