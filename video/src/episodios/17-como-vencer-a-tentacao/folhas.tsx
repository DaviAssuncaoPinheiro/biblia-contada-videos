// FOLHAS DE MODELO (model sheets) do ep. 17 — 1920x1080, traço Tinta e Papel. Registradas em Root via FOLHAS17.
// Render: node tools/stills.mjs <id> out/ep17/folhas/<id>_ 0 1   (Folha17Mov é animada: 60 quadros em loop)
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COR, FONTE, PapelPorCima, TintaDefs } from "../../estilo/tintaPapel";
import { JESUS, Ovelha, Pessoa, Pt } from "../../estilo/personagens";
import { CarimboGrande } from "../04-como-vai-ser-o-ceu/kit";
import {
  Caim, CamaPalacio, CORRIDA_FASES, DaviNaCama, DaviRei, Jarro17, Jose, MANTO_JOSE, MantoPuxado, MantoSolto, MulherPotifar, Parapeito,
  RoloContas, Sansao, SANSAO, SANSAO_RASPADO, TesouraMechas, DAVI_REI, JOSE17, POTIFAR, CAIM17,
} from "./elenco";
import {
  BalaoCochicho, BanhoDistante, CartaFoge, CelularTela, CriaturaPorta, Exercito, JesusDeserto, OvelhaAmiga, OvelhaSofa, PauloEscreve, PedraPao,
  PortaGrande, RoloEscrito, SeloVerbo, SOMBRA, Tentador17, TimoteoLe, VERBOS17,
} from "./elenco2";

const T = COR.tinta;
type N = React.ReactNode;

// ------------------------------------------------------------------ moldura e peças da folha
const Folha: React.FC<{ titulo: string; sub: string; fala?: string; children: N }> = ({ titulo, sub, fala, children }) => {
  const tw = titulo.length * 44 + 40;
  const livre = 1680 - (44 + tw + 20);
  const tam = (t: string, base: number) => Math.min(base, livre / (t.length * 0.44));
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <TintaDefs ferver />
        <rect width={1920} height={1080} fill={COR.papel} />
        <g stroke={T} strokeWidth={1} opacity={0.06}>
          {Array.from({ length: 48 }, (_, i) => <path key={`v${i}`} d={`M${i * 40} 110 L${i * 40} 1080`} />)}
          {Array.from({ length: 25 }, (_, i) => <path key={`h${i}`} d={`M0 ${120 + i * 40} L1920 ${120 + i * 40}`} />)}
        </g>
        <g filter="url(#tinta)">
          <path d="M-10 -10 L1930 -10 L1930 104 C1500 116 1100 100 700 112 C400 118 200 104 -10 112 Z" fill={T} />
          <text x={44} y={86} fontFamily={FONTE.titulo} fontSize={78} fill={COR.papelClaro} letterSpacing={2}>{titulo}</text>
          <text x={44 + tw + 20} y={52} fontFamily={FONTE.mao} fontSize={tam(sub, 36)} fill={COR.papelClaro}>{sub}</text>
          {fala && <text x={44 + tw + 20} y={92} fontFamily={FONTE.mao} fontSize={tam(fala, 32)} fill={COR.ouro}>{fala}</text>}
          <g transform="translate(1790 58) rotate(-5)">
            <path d="M-96 -34 L96 -38 L100 34 L-100 38 Z" fill="none" stroke={COR.verm} strokeWidth={4} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={28} fill={COR.verm} letterSpacing={2}>FOLHA DE MODELO</text>
            <text x={0} y={26} textAnchor="middle" fontFamily={FONTE.mao} fontSize={26} fill={COR.verm}>ep. 17 · tentação</text>
          </g>
        </g>
        {children}
        <PapelPorCima />
      </svg>
    </AbsoluteFill>
  );
};
const Sec: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => (
  <g filter="url(#tinta)">
    <text x={x} y={y} fontFamily={FONTE.titulo} fontSize={32} fill={T} letterSpacing={2}>{t}</text>
    <path d={`M${x} ${y + 10} L${x + t.length * 17.5} ${y + 8}`} stroke={COR.verm} strokeWidth={4} strokeLinecap="round" />
  </g>
);
const Rot: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string; anc?: "middle" | "start" | "end" }> = ({ x, y, t, tam = 30, cor = T, anc = "middle" }) => (
  <text x={x} y={y} textAnchor={anc} fontFamily={FONTE.mao} fontSize={tam} fill={cor}>{t}</text>
);
const Caixa: React.FC<{ x: number; y: number; w: number; h: number; fill?: string; sw?: number }> = ({ x, y, w, h, fill = COR.papelClaro, sw = 4 }) => (
  <path filter="url(#tinta)" d={`M${x} ${y + 2} L${x + w} ${y} L${x + w + 2} ${y + h} L${x + 1} ${y + h + 2} Z`} fill={fill} stroke={T} strokeWidth={sw} strokeLinejoin="round" />
);
/** figura: pés em (x,y), escala s */
const Fig: React.FC<{ x: number; y: number; s?: number; esp?: boolean; children: N }> = ({ x, y, s = 1, esp, children }) => (
  <g transform={`translate(${x} ${y}) scale(${esp ? -s : s} ${s})`} filter="url(#tinta)">{children}</g>
);
/** caixa de expressão: recorta o personagem com foco no rosto */
const Rosto: React.FC<{ x: number; y: number; w?: number; h?: number; t: string; s?: number; foco?: Pt; id: string; children: N }> = ({ x, y, w = 182, h = 172, t, s = 1.55, foco = [0, -318], id, children }) => (
  <g>
    <Caixa x={x} y={y} w={w} h={h} />
    <clipPath id={`rc${id}`}><rect x={x + 4} y={y + 4} width={w - 6} height={h - 6} /></clipPath>
    <g clipPath={`url(#rc${id})`}>
      <g transform={`translate(${x + w / 2 - foco[0] * s} ${y + h / 2 + 8 - foco[1] * s}) scale(${s})`} filter="url(#tinta)">{children}</g>
    </g>
    <Rot x={x + w / 2} y={y + h + 30} t={t} />
  </g>
);
const Paleta: React.FC<{ x: number; y: number; cores: [string, string][]; cols?: number; dx?: number }> = ({ x, y, cores, cols = 3, dx = 200 }) => (
  <g>
    {cores.map(([n, c], i) => {
      const cx = x + (i % cols) * dx, cy = y + Math.floor(i / cols) * 58;
      return (
        <g key={i}>
          <circle cx={cx + 20} cy={cy} r={20} fill={c} stroke={T} strokeWidth={3.5} filter="url(#tinta)" />
          <text x={cx + 50} y={cy - 2} fontFamily={FONTE.mao} fontSize={26} fill={T}>{n}</text>
          <text x={cx + 50} y={cy + 20} fontFamily={FONTE.corrido} fontSize={18} fill={T} opacity={0.7}>{c}</text>
        </g>
      );
    })}
  </g>
);
const Regras: React.FC<{ x: number; y: number; w: number; h: number; linhas: string[]; titulo?: string; tam?: number }> = ({ x, y, w, h, linhas, titulo = "REGRAS DO PERSONAGEM", tam = 27 }) => (
  <g>
    <Caixa x={x} y={y} w={w} h={h} />
    <text x={x + 22} y={y + 42} fontFamily={FONTE.titulo} fontSize={28} fill={T} letterSpacing={2}>{titulo}</text>
    {linhas.map((l, i) => <text key={i} x={x + 22} y={y + 82 + i * (tam + 9)} fontFamily={FONTE.mao} fontSize={tam} fill={T}>• {l}</text>)}
  </g>
);
/** linhas-guia de altura (escala s, chão em y0) */
const Guias: React.FC<{ x0: number; x1: number; y0: number; s: number; linhas: [number, string][] }> = ({ x0, x1, y0, s, linhas }) => (
  <g>
    <path d={`M${x0} ${y0} L${x1} ${y0}`} stroke={T} strokeWidth={4} filter="url(#tinta)" />
    {linhas.map(([y, t], i) => (
      <g key={i}>
        <path d={`M${x0} ${y0 + y * s} L${x1} ${y0 + y * s}`} stroke={T} strokeWidth={1.6} strokeDasharray="10 9" opacity={0.45} />
        <text x={x1} y={y0 + y * s - 6} textAnchor="end" fontFamily={FONTE.corrido} fontSize={19} fill={T} opacity={0.75}>{t}</text>
      </g>
    ))}
  </g>
);
/** escala: o personagem ao lado do Jesus (mesma escala) + régua */
const Escala: React.FC<{ x: number; y: number; s?: number; children: N; alt?: string }> = ({ x, y, s = 0.42, children, alt = "≈ 380 px" }) => (
  <g>
    <Caixa x={x} y={y - 210} w={260} h={236} fill="#efe5cf" />
    <text x={x + 130} y={y - 180} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill={T} letterSpacing={1}>MESMA ESCALA</text>
    <Fig x={x + 70} y={y} s={s}><Pessoa id={`esc${x}`} {...JESUS} silhueta="#b9ab90" /></Fig>
    <Fig x={x + 170} y={y} s={s}>{children}</Fig>
    <path d={`M${x + 236} ${y} L${x + 236} ${y - 380 * s}`} stroke={COR.verm} strokeWidth={3} />
    <path d={`M${x + 228} ${y - 380 * s} l16 0 M${x + 228} ${y} l16 0`} stroke={COR.verm} strokeWidth={3} />
    <text x={x + 130} y={y + 22} textAnchor="middle" fontFamily={FONTE.corrido} fontSize={18} fill={T}>Jesus · personagem · {alt}</text>
  </g>
);
const Seta: React.FC<{ x0: number; y0: number; x1: number; y1: number }> = ({ x0, y0, x1, y1 }) => {
  const a = Math.atan2(y1 - y0, x1 - x0);
  return (
    <g stroke={COR.verm} strokeWidth={4} strokeLinecap="round" fill="none" filter="url(#tinta)">
      <path d={`M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - 14} ${x1} ${y1}`} />
      <path d={`M${x1 - Math.cos(a - 0.5) * 18} ${y1 - Math.sin(a - 0.5) * 18} L${x1} ${y1} L${x1 - Math.cos(a + 0.5) * 18} ${y1 - Math.sin(a + 0.5) * 18}`} />
    </g>
  );
};
const Chao: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => <path d={`M${x0} ${y} L${x1} ${y}`} stroke={T} strokeWidth={3.5} filter="url(#tinta)" />;
/** gira um ponto (para levar coordenadas de uma figura para outra inclinada) */
const gira = ([x, y]: Pt, g: number): Pt => { const r = (g * Math.PI) / 180; return [x * Math.cos(r) + y * Math.sin(r), -x * Math.sin(r) + y * Math.cos(r)]; };

// ------------------------------------------------------------------ 1. DAVI
const FolhaDavi: React.FC = () => {
  const G = 540, s = 0.9;
  return (
    <Folha titulo="DAVI REI" sub="jovem rei de Israel · ficou no palácio quando os reis saíam pra guerra (2 Sm 11)" fala="“Todo mundo na guerra… e eu aqui, de bobeira na cama.”">
      <Sec x={40} y={160} t="VISTAS" />
      <Guias x0={40} x1={1010} y0={G} s={s} linhas={[[-392, "coroa · −392"], [-320, "olhos · −320"], [-236, "gola · −236"], [-74, ""]]} />
      <Fig x={150} y={G} s={s}><DaviRei id="dv1" vira={-1} /></Fig>
      <Fig x={350} y={G} s={s}><DaviRei id="dv2" /></Fig>
      <Fig x={550} y={G} s={s}><DaviRei id="dv3" vira={1} /></Fig>
      <Fig x={780} y={G} s={s}><DaviRei id="dv4" pose="tedio" /></Fig>
      <Rot x={150} y={G + 36} t="← vira −1" /><Rot x={350} y={G + 36} t="frente" /><Rot x={550} y={G + 36} t="vira 1 →" /><Rot x={780} y={G + 36} t="entediado" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {([["calmo", { expr: "calmo" }], ["tédio", { pose: "tedio" }], ["bocejo", { pose: "bocejo" }], ["viu!", { pose: "viu" }], ["culpa", { pose: "culpa", lagrima: 0.8 }]] as [string, object][]).map(([t, p], i) => (
        <Rosto key={t} id={`dvr${i}`} x={40 + i * 196} y={648} t={t} s={1.45} foco={[i === 3 ? 30 : 0, -330]}><DaviRei id={`dvx${i}`} {...p} /></Rosto>
      ))}
      <Sec x={40} y={900} t="MOVIMENTO · andando no terraço (fase 0 → 1)" />
      {[0, 0.25, 0.5, 0.75].map((f, i) => <Fig key={i} x={110 + i * 130} y={1052} s={0.34}><DaviRei id={`dva${i}`} pose="andando" fase={f} /></Fig>)}
      <Chao x0={50} x1={560} y={1052} />
      <Rot x={300} y={1078} t="fase 0 · 0.25 · 0.5 · 0.75 (≈160 px por passada)" tam={22} />
      <Fig x={800} y={1046} s={0.46}><Parapeito w={420} id="pp0" /></Fig>
      <Rot x={800} y={1074} t="Parapeito (w) · vaso" tam={22} />

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["cabelo ruivo", DAVI_REI.cabelo!], ["túnica roxa", DAVI_REI.tunica!], ["capa", "#c0392b"], ["capa sombra", "#8e2a20"], ["arminho", "#fbf8f1"], ["coroa", COR.ouro], ["pele", COR.pele], ["cama roxa", "#6f3a64"], ["linha", T]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["é o Davi do ep. 10, só que jovem: ruivo cacheado", "coroa SEMPRE; gola de arminho por cima da capa", "“viu”: inclina, olhar travado, 3 risquinhos", "o que ele viu NUNCA aparece: corta pro BanhoDistante"]} />
      <Escala x={1640} y={560}><DaviRei id="dvesc" /></Escala>

      <Sec x={1060} y={622} t="POSES PRONTAS" />
      <Fig x={1250} y={1010} s={0.6}><DaviNaCama id="dvc" bocejo={1} /></Fig>
      <Rot x={1250} y={1050} t="na cama · bocejo 1" />
      <Fig x={1610} y={1010} s={0.68}>
        <DaviRei id="dvv" pose="viu" />
        <g transform="translate(40 0)"><Parapeito w={420} vaso={false} id="pp1" /></g>
      </Fig>
      <Rot x={1600} y={1050} t="“viu” (atrás do parapeito)" />
      <Fig x={1838} y={1010} s={0.68}><DaviRei id="dvcu" pose="culpa" lagrima={0.8} /></Fig>
      <Rot x={1820} y={1050} t="culpa" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 2. JOSÉ
const FolhaJose: React.FC = () => {
  const G = 540, s = 0.9;
  return (
    <Folha titulo="JOSÉ" sub="jovem hebreu, escravo na casa de Potifar · trabalha bem, foge rápido (Gn 39)" fala="“Como eu faria uma coisa dessas e pecaria contra Deus?”">
      <Sec x={40} y={160} t="VISTAS" />
      <Guias x0={40} x1={1010} y0={G} s={s} linhas={[[-372, "topo · −372"], [-320, "olhos"], [-150, "cinto de corda · −150"], [-74, "barra (correndo) · −74"]]} />
      <Fig x={130} y={G} s={s}><Jose id="js1" vira={-1} /></Fig>
      <Fig x={310} y={G} s={s}><Jose id="js2" /></Fig>
      <Fig x={490} y={G} s={s}><Jose id="js3" veste="vestido" /></Fig>
      <Fig x={680} y={G} s={s}><Jose id="js4" pose="trabalha" /></Fig>
      <Fig x={880} y={G} s={s}><Jose id="js5" pose="rolo" /></Fig>
      <Rot x={130} y={G + 36} t="← vira −1" /><Rot x={310} y={G + 36} t="frente" /><Rot x={490} y={G + 36} t="com o manto" /><Rot x={680} y={G + 36} t="trabalha (jarro)" /><Rot x={880} y={G + 36} t="rolo de contas" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {([["calmo", { expr: "calmo" }], ["sorriso", { expr: "sorriso" }], ["“não!”", { expr: "fala", boca: 0.8, bravo: 0.5 }], ["medo", { expr: "medo", olho: [-10, 0] }], ["susto", { expr: "espanto" }]] as [string, object][]).map(([t, p], i) => (
        <Rosto key={t} id={`jsr${i}`} x={40 + i * 196} y={648} t={t}><Jose id={`jsx${i}`} {...p} /></Rosto>
      ))}
      <Sec x={40} y={900} t="MOVIMENTO · ciclo de corrida (fase 0 → 1, 6 fases)" />
      {CORRIDA_FASES.map((f, i) => <Fig key={i} x={110 + i * 158} y={1046} s={0.36}><Jose id={`jsc${i}`} pose="corre" fase={f} /></Fig>)}
      <Chao x0={50} x1={1010} y={1046} />
      {["contato", "desce", "passa", "impulso", "voo", "contato"].map((t, i) => <Rot key={i} x={110 + i * 158} y={1074} t={`${i + 1} · ${t}`} tam={22} />)}

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["túnica clara", JOSE17.tunica!], ["pele", JOSE17.pele!], ["cabelo", JOSE17.cabelo!], ["manto", MANTO_JOSE.cor], ["manto sombra", MANTO_JOSE.cor2], ["barra manto", MANTO_JOSE.barra], ["corda", "#c9a46a"], ["sandália", COR.couro], ["linha", T]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["sem barba, cabelo curto escuro, cinto de corda", "correndo: túnica sobe até −74, pernas de fora", "foge = corre + cabeça virada pra trás + medo", "o manto azul fica na mão DELA (MantoSolto)"]} />
      <Escala x={1640} y={560}><Jose id="jsesc" /></Escala>

      <Sec x={1060} y={622} t="POSES PRONTAS · O MANTO" />
      <Fig x={1150} y={1010} s={0.54}><Jose id="jsf" pose="foge" fase={0.15} /></Fig>
      <Rot x={1150} y={1050} t="foge (olha pra trás)" />
      {[0, 1].map((k, i) => (
        <Fig key={i} x={1430 + i * 220} y={1010} s={0.46}>
          <Jose id={`jsm${i}`} pose="corre" fase={0.3} atras={<MantoPuxado ate={gira([-250, -232], 9)} tensao={k} />} />
          <circle cx={-250 - 26} cy={-232 + 34} r={15} fill={POTIFAR.pele} stroke={T} strokeWidth={4} />
        </Fig>
      ))}
      <Rot x={1430} y={1050} t="puxado · tensao 0" /><Rot x={1650} y={1050} t="tensao 1" />
      <Fig x={1835} y={850} s={0.62}><MantoSolto balanco={6} /><circle r={15} fill={POTIFAR.pele} stroke={T} strokeWidth={4} /></Fig>
      <Rot x={1830} y={1050} t="MantoSolto" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 3. MULHER DE POTIFAR
const FolhaPotifar: React.FC = () => {
  const G = 540, s = 0.9;
  const jx = 300; // José à direita dela (coord. sem escala)
  const mao: Pt = [126 - jx, -236];
  return (
    <Folha titulo="MULHER DE POTIFAR" sub="nobre egípcia · insiste todo dia, agarra o manto, fica com ele na mão" fala="(sempre vestida até os pés: NADA sensual — a cena é insistência, não corpo)">
      <Sec x={40} y={160} t="VISTAS" />
      <Guias x0={40} x1={1010} y0={G} s={s} linhas={[[-382, "peruca · −382"], [-341, "franja · −341"], [-258, "colar largo"], [-4, "vestido até os pés"]]} />
      <Fig x={140} y={G} s={s}><MulherPotifar id="pt1" vira={-1} /></Fig>
      <Fig x={330} y={G} s={s}><MulherPotifar id="pt2" /></Fig>
      <Fig x={520} y={G} s={s}><MulherPotifar id="pt3" vira={1} /></Fig>
      <Fig x={720} y={G} s={s}><MulherPotifar id="pt4" pose="chama" /></Fig>
      <Fig x={900} y={G} s={s}><MulherPotifar id="pt5" pose="insiste" /></Fig>
      <Rot x={140} y={G + 36} t="← vira −1" /><Rot x={330} y={G + 36} t="frente" /><Rot x={520} y={G + 36} t="vira 1 →" /><Rot x={740} y={G + 36} t="chama" /><Rot x={920} y={G + 36} t="insiste" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {([["calma", { expr: "calmo" }], ["chamando", { expr: "fala", boca: 0.5, olho: [10, 0] }], ["insistindo", { expr: "sorriso", bravo: 0.35, olho: [10, 0] }], ["espanto", { expr: "espanto" }], ["raiva", { expr: "triste", bravo: 1 }]] as [string, object][]).map(([t, p], i) => (
        <Rosto key={t} id={`ptr${i}`} x={40 + i * 196} y={648} t={t} s={1.4} foco={[0, -322]}><MulherPotifar id={`ptx${i}`} {...p} /></Rosto>
      ))}
      <Sec x={40} y={900} t="DETALHES" />
      <Rosto id="ptd1" x={40} y={920} w={230} h={120} t="" s={2.2} foco={[0, -330]}><MulherPotifar id="ptd" /></Rosto>
      <Rot x={300} y={970} t="← franja reta cobre a testa;" anc="start" tam={26} />
      <Rot x={300} y={1004} t="delineado = traço fino + risquinho pra fora" anc="start" tam={26} />
      <Rot x={300} y={1038} t="colar largo: ouro · turquesa · vermelho" anc="start" tam={26} />

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["vestido linho", POTIFAR.tunica!], ["xale", "#3f7f86"], ["peruca", POTIFAR.cabelo!], ["pele", POTIFAR.pele!], ["colar ouro", COR.ouro], ["colar verm.", COR.verm], ["turquesa", "#3f7f86"], ["manto de José", MANTO_JOSE.cor], ["linha", T]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["vestido longo + xale: braços e colo cobertos", "peruca preta de franja reta, tiara dourada", "olho delineado (fino), nada de “olhar sensual”", "pegou o manto? ele fica na mão até o fim"]} />
      <Escala x={1640} y={560}><MulherPotifar id="ptesc" /></Escala>

      <Sec x={1060} y={622} t="POSES PRONTAS (storyboard)" />
      <Fig x={1130} y={1010} s={0.58}><MulherPotifar id="pts1" pose="chama" /></Fig>
      <Rot x={1140} y={1050} t="1 · chama" />
      <Fig x={1280} y={1010} s={0.58}>
        <MulherPotifar id="pts2" pose="agarra" />
        <g transform={`translate(${jx} 0)`}><Jose id="pts2j" pose="foge" fase={0.2} atras={<MantoPuxado ate={gira(mao, 11)} tensao={0.9} />} /></g>
      </Fig>
      <Rot x={1370} y={1050} t="2 · agarra (José foge)" />
      <Fig x={1610} y={1010} s={0.58}><MulherPotifar id="pts3" pose="sobra" /></Fig>
      <Rot x={1610} y={1050} t="3 · sobra com o manto" />
      <Fig x={1800} y={1010} s={0.58}><MulherPotifar id="pts4" pose="raiva" /></Fig>
      <Rot x={1800} y={1050} t="4 · raiva" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 4. SANSÃO
const FolhaSansao: React.FC = () => {
  const G = 540, s = 0.88;
  return (
    <Folha titulo="SANSÃO" sub="o homem mais forte · a força ligada ao voto (7 tranças) — e o dia em que acordou sem ela (Jz 16)" fala="“Vou sair como das outras vezes…” — e não sabia que o Senhor tinha se retirado dele.">
      <Sec x={40} y={160} t="VISTAS" />
      <Guias x0={40} x1={1010} y0={G} s={s} linhas={[[-372, "topo · −372"], [-228, "ombros (±66) · corpo ×1.25"], [-150, "cinto"], [-176, ""]]} />
      <Fig x={140} y={G} s={s}><Sansao id="ss1" vira={-1} /></Fig>
      <Fig x={350} y={G} s={s}><Sansao id="ss2" /></Fig>
      <Fig x={580} y={G} s={s}><Sansao id="ss3" pose="forca" /></Fig>
      <Fig x={820} y={G} s={s}><Sansao id="ss4" pose="orgulho" /></Fig>
      <Rot x={140} y={G + 36} t="← vira −1" /><Rot x={350} y={G + 36} t="frente (7 tranças)" /><Rot x={580} y={G + 36} t="força" /><Rot x={820} y={G + 36} t="orgulhoso" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {([["calmo", { pose: "pe" }, [0, -312]], ["confiante", { pose: "pe", expr: "sorriso", bravo: 0.4 }, [0, -312]], ["bravo", { pose: "pe", expr: "fala", boca: 0.6, bravo: 1 }, [0, -312]], ["atordoado", { pose: "atordoado", a: 0.5 }, [-26, -318]], ["triste", { pose: "triste" }, [8, -292]]] as [string, object, Pt][]).map(([t, p, fo], i) => (
        <Rosto key={t} id={`ssr${i}`} x={40 + i * 196} y={648} t={t} s={1.3} foco={fo}><Sansao id={`ssx${i}`} {...p} /></Rosto>
      ))}
      <Sec x={40} y={900} t="TESOURA E MECHAS (cai 0 → 1)" />
      {[0, 0.35, 0.7, 1].map((k, i) => <Fig key={i} x={170 + i * 240} y={950} s={0.6}><TesouraMechas abre={i % 2 ? 0.9 : 0.15} cai={k} queda={170} /></Fig>)}
      <Chao x0={40} x1={1010} y={1052} />
      {[0, 0.35, 0.7, 1].map((k, i) => <Rot key={`t${i}`} x={170 + i * 240} y={1078} t={`cai ${k}`} tam={24} />)}

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["pele", SANSAO.pele!], ["cabelo/tranças", SANSAO.cabelo!], ["raspado", SANSAO_RASPADO], ["túnica couro", SANSAO.tunica!], ["faixa", "#6b4a2c"], ["cinto/munhequeira", COR.couro], ["fivela", COR.ouro], ["tesoura", "#b9bcc0"], ["linha", T]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["corpo 1.25× mais largo; cabeça do tamanho normal", "braços nus (BracoForte) com bíceps e munhequeira", "SEMPRE 7 tranças (4 à esquerda, 3 à direita)", "sem força: raspado, ombro caído, nada de bíceps"]} />
      <Escala x={1640} y={560}><Sansao id="ssesc" /></Escala>

      <Sec x={1060} y={622} t="POSES PRONTAS · SEM FORÇA" />
      <Fig x={1170} y={1010} s={0.68}><Sansao id="ssp1" pose="fraco" /></Fig>
      <Rot x={1170} y={1050} t="fraco (encolhido)" />
      <Fig x={1440} y={1010} s={0.68}><Sansao id="ssp2" pose="atordoado" a={0.4} /></Fig>
      <Rot x={1430} y={1050} t="acordando atordoado" />
      <Fig x={1720} y={1010} s={0.68}><Sansao id="ssp3" pose="triste" /></Fig>
      <Rot x={1700} y={1050} t="triste" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 5. TENTADOR + JESUS + PEDRA/PÃO
const FolhaTentador: React.FC = () => {
  const G = 540, s = 0.7;
  return (
    <Folha titulo="O TENTADOR" sub="Mateus 4 · a mesma Sombra dos eps. 5–7, agora de “vendedor” (capinha e medalhão)" fala="“Se você é o Filho de Deus, manda essa pedra virar pão.”">
      <Sec x={40} y={160} t="VISTAS / POSES" />
      <Guias x0={40} x1={1010} y0={G} s={s} linhas={[[-368, "chifres · −368"], [-310, "cabeça · −310"], [-80, "medalhão"]]} />
      <Fig x={140} y={G} s={s}><Tentador17 /></Fig>
      <Fig x={360} y={G} s={s}><Tentador17 expr="fala" oferece={1} fase={1} /></Fig>
      <Fig x={670} y={G} s={s}><Tentador17 expr="irritado" fase={2} a={0.3} /></Fig>
      <Fig x={895} y={G} s={s}><Tentador17 expr="derrotado" fase={3} /></Fig>
      <Rot x={140} y={G + 36} t="sorriso falso" /><Rot x={400} y={G + 36} t="oferece a pedra" /><Rot x={670} y={G + 36} t="irritado" /><Rot x={895} y={G + 36} t="derrotado" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {(["falso", "fala", "ri", "irritado", "derrotado"] as const).map((e, i) => (
        <Rosto key={e} id={`tnr${i}`} x={40 + i * 196} y={648} t={e === "falso" ? "sorriso falso" : e} s={1.05} foco={[0, -200]}><Tentador17 expr={e} capa={false} pedra={false} fase={i} /></Rosto>
      ))}
      <Sec x={40} y={900} t="MOVIMENTO · PedraPao (k 0 → 1)" />
      {[0, 0.33, 0.66, 1].map((k, i) => <Fig key={i} x={120 + i * 170} y={1000} s={1.05}><PedraPao k={k} /></Fig>)}
      {[0, 0.33, 0.66, 1].map((k, i) => <Rot key={`k${i}`} x={120 + i * 170} y={1068} t={`k ${k}`} tam={24} />)}
      <Fig x={830} y={990} s={0.5}><RoloEscrito brilho={1} ref_="DT 8:3" /></Fig>
      <Rot x={830} y={1068} t="RoloEscrito brilho 0..1" tam={24} />

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["corpo", SOMBRA.corpo], ["brilho", SOMBRA.luz], ["olhos", SOMBRA.olho], ["capa", "#4e3b63"], ["medalhão", COR.ouro], ["pedra", "#a39a8c"], ["pão", "#d79a52"], ["Jesus · manto", COR.verm], ["linha", T]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["é a Sombra dos eps. 5–7: mesma forma e olhos", "“vendedor”: sorriso de um lado, mão que oferece", "não assusta: sem garra afiada, sem sangue", "Jesus responde com o rolo; ele murcha e sai"]} />
      <Escala x={1640} y={560} alt="tentador ≈ 330 px"><Tentador17 /></Escala>

      <Sec x={1060} y={622} t="JESUS NO DESERTO" />
      <Fig x={1170} y={1010} s={0.6}><JesusDeserto id="jd1" pose="firme" /></Fig>
      <Rot x={1170} y={1050} t="firme · mão erguida" />
      <Fig x={1430} y={1010} s={0.6}><JesusDeserto id="jd2" pose="rolo" brilho={1} ref_="DT 8:3" /></Fig>
      <Rot x={1430} y={1050} t="“está escrito” (brilho 1)" />
      <Fig x={1600} y={1010} s={0.6}><JesusDeserto id="jd3" pose="fala" olho={[12, 0]} /></Fig>
      <Fig x={1790} y={1010} s={0.52} esp><Tentador17 expr="fala" oferece={1} pedraK={0} olho={[10, 0]} /></Fig>
      <Rot x={1700} y={1050} t="cena: oferta x resposta" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 6. CAIM + PECADO À PORTA
const FolhaCaim: React.FC = () => {
  const G = 540, s = 0.9;
  return (
    <Folha titulo="CAIM" sub="agricultor, túnica de pele · e o pecado agachado à porta (Gn 4:7)" fala="“O pecado está à porta, desejando você. Mas você deve dominá-lo.”">
      <Sec x={40} y={160} t="VISTAS" />
      <Guias x0={40} x1={700} y0={G} s={s} linhas={[[-390, "cabelo · −390"], [-320, "olhos"], [-150, ""], [-30, "barra de pelo"]]} />
      <Fig x={120} y={G} s={s}><Caim id="cm1" vira={-1} /></Fig>
      <Fig x={290} y={G} s={s}><Caim id="cm2" /></Fig>
      <Fig x={460} y={G} s={s}><Caim id="cm3" pose="oferta" /></Fig>
      <Fig x={630} y={G} s={s}><Caim id="cm4" pose="emburrado" /></Fig>
      <Rot x={120} y={G + 36} t="← vira −1" /><Rot x={290} y={G + 36} t="frente" /><Rot x={470} y={G + 36} t="oferta" /><Rot x={630} y={G + 36} t="emburrado" />
      <Fig x={890} y={G} s={0.62}><PortaGrande tranca={1} fresta={1} /></Fig>
      <Rot x={890} y={G + 36} t="PortaGrande (fresta)" />
      <Sec x={40} y={622} t="EXPRESSÕES" />
      {([["calmo", { pose: "pe" }, [0, -330]], ["emburrado", { pose: "pe", expr: "triste", bravo: 0.55 }, [0, -330]], ["raiva", { pose: "raiva", a: 0.2 }, [0, -326]], ["desconfiado", { pose: "olhaPorta" }, [26, -330]], ["medo", { pose: "medo" }, [-38, -328]]] as [string, object, Pt][]).map(([t, p, fo], i) => (
        <Rosto key={t} id={`cmr${i}`} x={40 + i * 196} y={648} t={t} s={1.4} foco={fo}><Caim id={`cmx${i}`} {...p} /></Rosto>
      ))}
      <Sec x={40} y={900} t="MOVIMENTO · porta abrindo (aberta 0 → 1)" />
      {[0, 0.33, 0.66, 1].map((k, i) => <Fig key={i} x={110 + i * 150} y={1046} s={0.2}><PortaGrande aberta={k} tranca={i === 0 ? 1 : 0.4} /></Fig>)}
      <Chao x0={40} x1={600} y={1046} />
      {[0, 0.33, 0.66, 1].map((k, i) => <Rot key={`a${i}`} x={110 + i * 150} y={1074} t={`${k}`} tam={22} />)}
      {[0, 0.5].map((r, i) => <Fig key={`c${i}`} x={720 + i * 170} y={1040} s={0.42}><CriaturaPorta fase={r * 0.62} olhos={i ? 0.3 : 1} /></Fig>)}
      <Rot x={805} y={1074} t="respira (fase) · olhos 1 / 0.3" tam={22} />

      <Sec x={1060} y={160} t="PALETA" />
      <Paleta x={1060} y={210} cores={[["túnica de pele", CAIM17.tunica!], ["pele", CAIM17.pele!], ["cabelo", CAIM17.cabelo!], ["criatura", "#2f2735"], ["olhos", "#f3df72"], ["garras", "#efe5d2"], ["porta", "#8a5a34"], ["ferro", "#5d5a5e"], ["batente", "#b9ad98"]]} />
      <Regras x={1060} y={378} w={560} h={196} linhas={["Caim do ep. 11 com túnica de pele e cabelo espetado", "criatura: fofa-assustadora, redonda, olhos de fenda", "nada de sangue, dente grande ou garra comprida", "ela RESPIRA sempre (fase) — nunca fica parada"]} />
      <Escala x={1640} y={560} alt="≈ 390 px"><Caim id="cmesc" /></Escala>

      <Sec x={1060} y={622} t="POSES PRONTAS · O PECADO À PORTA" />
      <Fig x={1290} y={1010} s={0.6}>
        <PortaGrande tranca={0} treme={0.6} a={0.13} />
        <g transform="translate(250 0)"><CriaturaPorta fase={0.2} bote={0.2} /></g>
      </Fig>
      <Rot x={1330} y={1050} t="agachada junto da porta, respirando" />
      <Fig x={1660} y={1010} s={0.6}><Caim id="cmp" pose="medo" /></Fig>
      <Fig x={1800} y={1010} s={0.34} esp><CriaturaPorta fase={0.5} bote={1} /></Fig>
      <Rot x={1730} y={1050} t="Caim x criatura (bote 1)" />
    </Folha>
  );
};

// ------------------------------------------------------------------ 7. OVELHA (você) + amiga + Paulo/Timóteo
const FolhaOvelha: React.FC = () => (
  <Folha titulo="VOCÊ (OVELHA)" sub="madrugada no sofá, celular na mão · levanta · conta pra alguém · e a carta “FOGE”" fala="“Levanta do sofá.” · “Conta pra alguém.” (2 Tm 2:22)">
    <Sec x={40} y={160} t="MOVIMENTO · levantando do sofá (levanta 0 → 1)" />
    {[0, 0.35, 0.7, 1].map((k, i) => <Fig key={i} x={150 + i * 250} y={520} s={0.4}><OvelhaSofa levanta={k} a={1 + i} w={500} /></Fig>)}
    {["0 · afundada no celular", "0.35 · se ergue", "0.7 · larga o celular", "1 · de pé"].map((t, i) => <Rot key={i} x={170 + i * 250} y={560} t={t} tam={24} />)}
    {[0, 1, 2].map((i) => <Seta key={i} x0={270 + i * 250} y0={300} x1={330 + i * 250} y1={300} />)}

    <Sec x={40} y={622} t="CELULAR DA MADRUGADA" />
    <Fig x={170} y={830} s={1.1}><CelularTela a={0.4} /></Fig>
    <Rot x={170} y={1000} t="CelularTela (feed rola com a)" tam={24} />
    <Rosto id="ovl" x={300} y={660} w={260} h={300} t="LuzTela no rosto" s={1.2} foco={[12, -250]}><OvelhaSofa levanta={0} a={2} /></Rosto>
    <Fig x={800} y={1010} s={0.7}><OvelhaAmiga expr="doce" /></Fig>
    <Rot x={800} y={1050} t="OVELHA AMIGA (gorro + cachecol)" tam={26} />

    <Sec x={1060} y={160} t="CONTA PRA ALGUÉM" />
    <Fig x={1180} y={540} s={0.85}><Ovelha id="ovf" expr="nervosa" maoE={[-40, -150]} maoD={[60, -190]} olho={[8, 0]} /></Fig>
    <Fig x={1420} y={540} s={0.85} esp><OvelhaAmiga expr="surpresa" olho={[6, 0]} /></Fig>
    <g transform="translate(1290 260)" filter="url(#tinta)"><BalaoCochicho texto="psiu… posso te contar?" w={400} cauda={[-90, 110]} /></g>
    <Chao x0={1080} x1={1560} y={540} />
    <Rot x={1300} y={580} t="BalaoCochicho (borda tracejada)" tam={24} />
    <Regras x={1600} y={200} w={290} h={360} titulo="REGRAS" tam={24} linhas={["Ovelha = você", "(a do canal)", "amiga: túnica +", "gorro e cachecol", "sofá azul apagado", "= madrugada", "luz da tela: azul", "suave, no rosto"]} />

    <Sec x={1060} y={622} t="PAULO ESCREVE · TIMÓTEO LÊ" />
    <Fig x={1170} y={1010} s={0.62}><PauloEscreve id="pa1" escreve={0.7} a={0.3} /></Fig>
    <Rot x={1230} y={1050} t="PauloEscreve (escreve 0..1)" />
    <Fig x={1600} y={1010} s={0.62}><TimoteoLe id="ti1" k={1} expr="surpresa" olho={[0, 4]} /></Fig>
    <Rot x={1600} y={1050} t="TimoteoLe (k revela FOGE)" />
    <Fig x={1820} y={880} s={0.6}><CartaFoge k={1} /></Fig>
  </Folha>
);

// ------------------------------------------------------------------ 8. OBJETOS E SINAIS
const FolhaObjetos: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Folha titulo="OBJETOS E SINAIS" sub="verbos, exército, banho ao longe (modesto), cama, jarro, rolos" fala="tudo com origem no chão (ou no centro, quando é objeto de mão)">
      <Sec x={40} y={160} t="OS 4 VERBOS · SeloVerbo" />
      {VERBOS17.map((v, i) => <g key={v} transform={`translate(${280} ${250 + i * 96}) scale(0.8)`} filter="url(#tinta)"><SeloVerbo n={i + 1} texto={v} /></g>)}
      <Rot x={600} y={250} t="+ carimbo animado:" anc="start" tam={26} />
      <Rot x={600} y={282} t="CarimboGrande (kit ep. 4)" anc="start" tam={26} />
      <g transform="translate(790 420) scale(0.5) translate(-960 -540)"><CarimboGrande texto="CORRE" a={f / 30 + 5} de={0} /></g>

      <Sec x={40} y={622} t="EXÉRCITO AO LONGE" />
      <Fig x={900} y={820} s={0.8}><Exercito fase={0.3} n={12} /></Fig>
      <Rot x={480} y={860} t="Exercito (fase = passos; mova o x por fora)" tam={26} />
      <Sec x={40} y={920} t="DE MÃO" />
      <Fig x={110} y={1050} s={0.6}><Jarro17 /></Fig>
      <Fig x={250} y={1010} s={0.6}><RoloContas /></Fig>
      <Fig x={420} y={1000} s={0.45}><RoloEscrito brilho={0} /></Fig>
      <Fig x={600} y={1010} s={0.4}><CartaFoge k={1} /></Fig>
      <Fig x={770} y={990} s={0.5}><TesouraMechas abre={0.6} /></Fig>
      <Fig x={920} y={1010} s={0.9}><PedraPao k={0.5} /></Fig>

      <Sec x={1060} y={160} t="BANHO AO LONGE · BanhoDistante" />
      <Fig x={1300} y={590} s={0.62}><BanhoDistante a={1.4} /></Fig>
      <Regras x={1520} y={200} w={370} h={330} titulo="MODÉSTIA" tam={25} linhas={["NUNCA mostrar corpo", "toldo + biombo de pano", "no máximo: cabeça com", "véu (silhueta) e jarro", "vapor sobe (a)", "use “ao longe” (s≈0.4)", "cabeca/jarro/vapor 0..1"]} />

      <Sec x={1060} y={622} t="CAMA E PARAPEITO" />
      <Fig x={1290} y={1010} s={0.5}><CamaPalacio id="cm0" /></Fig>
      <Rot x={1290} y={1050} t="CamaPalacio (+ CobertaReal)" tam={26} />
      <Fig x={1700} y={1000} s={0.6}><Parapeito w={420} id="pp9" /></Fig>
      <Rot x={1700} y={1050} t="Parapeito (vaso)" tam={26} />
    </Folha>
  );
};

// ------------------------------------------------------------------ 9. MOVIMENTOS (animada, 60 quadros = 2 s em loop)
const FolhaMov: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 30;
  const cel = (i: number) => ({ x: 40 + (i % 3) * 620, y: 140 + Math.floor(i / 3) * 470 });
  const fr = (n: number) => (a % n) / n;
  const tensao = 0.5 + 0.5 * Math.sin(a * Math.PI * 2);
  const jx = 300;
  const mao: Pt = [126 - jx - 20 * tensao, -236];
  return (
    <Folha titulo="MOVIMENTOS" sub="loop de 2 s (60 quadros) — os movimentos principais rodando" fala="corrida · manto puxado · criatura respirando · porta tremendo · bocejo · pedra → pão">
      {[0, 1, 2, 3, 4, 5].map((i) => { const c = cel(i); return <Caixa key={i} x={c.x} y={c.y} w={600} h={440} fill="#f1e7d0" />; })}
      {/* 1 corrida */}
      <Fig x={340} y={540} s={0.82}><Jose id="mv1" pose="corre" fase={fr(0.6)} /></Fig>
      <Chao x0={60} x1={620} y={540} />
      <Rot x={340} y={566} t="Jose pose=corre · fase = (a % 0.6)/0.6" tam={24} />
      {/* 2 manto puxado */}
      <Fig x={770} y={540} s={0.62}>
        <MulherPotifar id="mv2" pose="agarra" maoD={[126 - 20 * tensao, -236]} inclina={11 + tensao * 4} />
        <g transform={`translate(${jx} 0)`}><Jose id="mv2j" pose="foge" fase={fr(0.6)} atras={<MantoPuxado ate={gira(mao, 11)} tensao={tensao} />} /></g>
      </Fig>
      <Rot x={960} y={566} t="MantoPuxado tensao 0..1" tam={24} />
      {/* 3 criatura respirando */}
      <Fig x={1540} y={520} s={0.75}><CriaturaPorta fase={a} olhos={(f % 50) < 4 ? 0 : 1} /></Fig>
      <Rot x={1540} y={566} t="CriaturaPorta fase = a (respira)" tam={24} />
      {/* 4 porta tremendo */}
      <Fig x={340} y={1000} s={0.5}><PortaGrande tranca={1} treme={a % 1 < 0.5 ? 1 : 0} a={a} fresta={1} /></Fig>
      <Rot x={340} y={1036} t="PortaGrande treme 1 (batidas)" tam={24} />
      {/* 5 bocejo */}
      <Fig x={960} y={1000} s={0.62}><DaviNaCama id="mv5" bocejo={0.5 - 0.5 * Math.cos(a * Math.PI)} arfa={0.5 + 0.5 * Math.sin(a * 3)} /></Fig>
      <Rot x={960} y={1036} t="DaviNaCama bocejo 0..1" tam={24} />
      {/* 6 pedra → pão + Tentador */}
      <Fig x={1450} y={1000} s={0.62}><Tentador17 expr="fala" oferece={1} pedraK={0.5 - 0.5 * Math.cos(a * Math.PI)} fase={a * 5} boca={0.3 + 0.3 * Math.abs(Math.sin(a * 12))} /></Fig>
      <Fig x={1730} y={960} s={1}><PedraPao k={0.5 - 0.5 * Math.cos(a * Math.PI)} /></Fig>
      <Rot x={1560} y={1036} t="Tentador oferece · PedraPao k" tam={24} />
    </Folha>
  );
};

export const FOLHAS17: { id: string; C: React.FC; quadros?: number }[] = [
  { id: "Folha17Davi", C: FolhaDavi },
  { id: "Folha17Jose", C: FolhaJose },
  { id: "Folha17Potifar", C: FolhaPotifar },
  { id: "Folha17Sansao", C: FolhaSansao },
  { id: "Folha17Tentador", C: FolhaTentador },
  { id: "Folha17Caim", C: FolhaCaim },
  { id: "Folha17Ovelha", C: FolhaOvelha },
  { id: "Folha17Objetos", C: FolhaObjetos },
  { id: "Folha17Mov", C: FolhaMov, quadros: 60 },
];
