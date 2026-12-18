// Folha de verificação do ELENCO NOVO do curto 06 (elenco_casa*.tsx). Composição: FolhaCasa (mudo, 1080×1920, 1 quadro por página).
//   0 = Cordeirinho (poses/expressões, ao lado da mãe e do pai)   1 = CordeirinhoDeitado + leãozinho + MaoCasco na testa
//   2 = Anjo (poses, asas 0/.5/1, boceja, caneca)                 3 = Lanterna, Caneca, Banquinho, BarracaAnjo monta 0→1
//   4 = CasinhaNoite: janelas acesas + anjo na porta + barraca     5 = CasinhaNoite: apagadas, só a barraca acesa, lua de touca
//   6 = QuartoFilho escuro, porta em fresta, mãe com a mão na testa 7 = QuartoFilho abajur, mãe cochilando na cadeira
//   8 = close: mão da mãe na testa do filho (zoom do quarto)       9 = CasinhaNoite: chuva + família na janela
// uso (na pasta video/): ENTRY=src/curtos/06-anjo-na-casa/dev/folhaCasa.tsx node tools/stills.mjs FolhaCasa <prefixo> 0,1,2,3,4,5,6,7,8,9 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import { Carneiro, MaoCasco, Ovelhinha, Zzz, NaLuz } from "../../05-celular-na-cama/elenco";
import {
  ANJO_REF, Anjo, BARRACA, Banquinho, BarracaAnjo, CADEIRA, CASA, Caneca, CasinhaNoite, Cordeirinho, MaeNaCama, CordeirinhoDeitado, ExprAnjo, ExprFilho,
  FILHO_REF, Lanterna, Leaozinho, QFILHO, QuartoFilho, refDeitado, AbajurLua, CadeiraBalanco,
} from "../elenco_casa";

const L = "#3b2416";
const A = 1.3; // tempo fixo das folhas
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 28, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={tam} fill={cor} fontFamily="sans-serif" fontWeight={600}>{t}</text>
);
const g = (x: number, y: number, s: number, el: React.ReactNode) => <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#t2)">{el}</g>;

// ------------------------------------------------------------------ 0 · Cordeirinho
const Filho: React.FC = () => {
  const M = FILHO_REF.maos;
  const ex: ExprFilho[] = ["feliz", "ri", "surpresa", "medo", "sono", "boceja", "sonho", "dorme", "reza", "fala"];
  return (
    <g>
      <Txt x={540} y={90} t="FILHO — Cordeirinho (62% da mãe)" tam={46} />
      {/* família lado a lado (escala 1.3) */}
      {g(220, 640, 1.3, <Carneiro id="p" expr="feliz" />)}
      {g(560, 640, 1.3, <Ovelhinha id="m" expr="doce" maoD={[70, -64]} />)}
      {g(800, 640, 1.3, <Cordeirinho id="f0" expr="feliz" maoD={FILHO_REF.maos.acena[1]} />)}
      {g(970, 640, 1.3, <Cordeirinho id="f0b" expr="ri" maoD={M.abraco[1]} maoE={M.abraco[0]} objD={<Leaozinho corpo s={0.9} />} />)}
      <Txt x={540} y={700} t="pai · mãe · filho acena · abraça o leãozinho" />
      {/* poses */}
      {g(150, 1060, 1.6, <Cordeirinho id="f1" pose="ajoelhado" expr="reza" maoE={[M.reza[0][0], M.reza[0][1] + FILHO_REF.ajoelhadoDesce]} maoD={[M.reza[1][0], M.reza[1][1] + FILHO_REF.ajoelhadoDesce]} vira={0.2} />)}
      {g(400, 1060, 1.6, <Cordeirinho id="f2" pose="sentado" expr="medo" reacao maoE={[-40 * 0.72, -120 * 0.72]} maoD={[40 * 0.72, -120 * 0.72]} />)}
      <rect x={290} y={1010} width={220} height={60} rx={20} fill="#9cc0de" stroke={L} strokeWidth={4} />
      {g(650, 1060, 1.6, <Cordeirinho id="f3" expr="sono" maoE={M.olhos[0]} orelha={0.5} />)}
      {g(900, 1060, 1.6, <Cordeirinho id="f4" expr="surpresa" maoE={M.bracosAbertos[0]} maoD={M.bracosAbertos[1]} />)}
      <Txt x={150} y={1110} t="ajoelhado · reza" /><Txt x={400} y={1110} t="sentado · medo" />
      <Txt x={650} y={1110} t="sono (esfrega)" /><Txt x={900} y={1110} t="surpresa" />
      {/* expressões (cabeças grandes) */}
      {ex.map((e, i) => {
        const col = i % 5, lin = Math.floor(i / 5);
        const x = 120 + col * 210, y = 1480 + lin * 300;
        return (
          <g key={e}>
            {g(x, y, 1.55, <Cordeirinho id={`fx${i}`} expr={e} pose="sentado" />)}
            <Txt x={x} y={y + 30} t={e} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ 1 · deitado
const Deitado: React.FC = () => {
  const r = refDeitado(1);
  const s = 2.6;
  return (
    <g>
      <Txt x={540} y={90} t="CordeirinhoDeitado + leãozinho" tam={46} />
      <defs>
        <clipPath id="clipP1"><rect x={40} y={130} width={1000} height={420} rx={24} /></clipPath>
        <clipPath id="clipP2"><rect x={40} y={950} width={1000} height={900} rx={24} /></clipPath>
      </defs>
      <rect x={40} y={130} width={1000} height={420} rx={24} fill="#c9d3ea" />
      <g clipPath="url(#clipP1)">
        {g(200, 330, 1.3, <CordeirinhoDeitado id="d1" expr="dorme" comprimento={240} />)}
        {g(680, 330, 1.3, <CordeirinhoDeitado id="d2" expr="sonho" comprimento={240} />)}
      </g>
      <rect x={40} y={130} width={1000} height={420} rx={24} fill="none" stroke={L} strokeWidth={4} />
      <Txt x={300} y={530} t="dorme (boquinha aberta)" /><Txt x={760} y={530} t="sonho (sorri dormindo)" />
      {g(330, 700, 1.4, <CordeirinhoDeitado id="d3" expr="dorme" lado={-1} leao={false} comprimento={200} />)}
      {g(700, 680, 1.2, <Leaozinho corpo s={1.4} />)}
      {g(920, 700, 1.2, <Leaozinho s={1.4} expr="dorme" />)}
      <Txt x={280} y={880} t="lado −1, sem leão" /><Txt x={810} y={880} t="Leaozinho (corpo / cabeça)" />
      {/* close com a mão da mãe na testa */}
      <Txt x={540} y={930} t="CLOSE: MaoCasco (mãe) na testa — escala 2.6" tam={38} />
      <rect x={40} y={950} width={1000} height={900} rx={24} fill="#d8c7b0" />
      <g clipPath="url(#clipP2)">
      <g transform={`translate(440 1420) scale(${s})`} filter="url(#t2)">
        <CordeirinhoDeitado id="d4" expr="sonho" comprimento={330} />
      </g>
      {/* testa marcada */}
      <circle cx={440 + r.testa[0] * s} cy={1420 + r.testa[1] * s} r={6} fill="#e0453a" />
      <g transform={`translate(${440 + r.testa[0] * s} ${1420 + r.testa[1] * s}) rotate(-160) translate(0 62)`} filter="url(#t2)">
        <MaoCasco quem="ela" rot={0} braco={520} aberta={0.15} />
      </g>
      </g>
      <rect x={40} y={950} width={1000} height={900} rx={24} fill="none" stroke={L} strokeWidth={4} />
      <Txt x={540} y={1820} t="ponto = refDeitado().testa · MaoCasco rot −160 com a ponta do casco na testa" tam={24} />
    </g>
  );
};

// ------------------------------------------------------------------ 2 · Anjo
const AnjoF: React.FC = () => {
  const M = ANJO_REF.maos;
  const ex: ExprAnjo[] = ["atento", "arregalado", "sorri", "feliz", "pisca", "sono", "boceja", "fala", "doce", "firme"];
  const sd = ANJO_REF.sentadoDesce;
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill="#33406f" />
      <Txt x={540} y={90} t="ANJO de vigia" tam={46} cor="#fdf3cf" />
      {g(200, 560, 1.15, <Anjo id="a1" pose="sentado" expr="atento" a={A} maoD={[M.lanterna[1][0], M.lanterna[1][1] + sd]} objD={<Lanterna a={A} />} />)}
      {g(560, 560, 1.15, <Anjo id="a2" expr="sorri" a={A} maoD={M.acena[1]} />)}
      {g(880, 560, 1.15, <Anjo id="a3" expr="firme" a={A} maoE={M.guarda[0]} maoD={M.guarda[1]} />)}
      <Txt x={200} y={610} t="sentado · lanterna · atento" cor="#fdf3cf" /><Txt x={560} y={610} t="acena · sorri" cor="#fdf3cf" /><Txt x={880} y={610} t="de guarda" cor="#fdf3cf" />
      {g(180, 1080, 0.95, <Anjo id="a4" expr="feliz" a={A} asasAbertas={0} />)}
      {g(540, 1080, 0.95, <Anjo id="a5" expr="feliz" a={A} asasAbertas={0.5} maoE={M.bracosAbertos[0]} maoD={M.bracosAbertos[1]} />)}
      {g(870, 1080, 0.95, <Anjo id="a6" expr="sorri" a={A} asasAbertas={1} maoE={M.bracosAbertos[0]} maoD={M.bracosAbertos[1]} brilho={1} />)}
      <Txt x={180} y={1130} t="asas 0" cor="#fdf3cf" /><Txt x={540} y={1130} t="asas 0.5" cor="#fdf3cf" /><Txt x={870} y={1130} t="asas 1 + brilho" cor="#fdf3cf" />
      {g(200, 1500, 1, <Anjo id="a7" pose="sentado" expr="boceja" a={A} maoE={[M.boceja[0][0], M.boceja[0][1] + sd]} />)}
      {g(540, 1500, 1, <Anjo id="a8" pose="sentado" expr="atento" a={A} maoE={[M.gole[0][0], M.gole[0][1] + sd]} objE={<Caneca a={A} espelha rot={-30} />} reacao />)}
      {g(870, 1500, 1, <Anjo id="a9" expr="arregalado" a={A} maoE={M.caneca[0]} objE={<Caneca a={A} espelha />} maoD={M.lanternaAlto[1]} objD={<Lanterna a={A} />} />)}
      <Txt x={200} y={1550} t="boceja" cor="#fdf3cf" /><Txt x={540} y={1550} t="gole + acordei!" cor="#fdf3cf" /><Txt x={870} y={1550} t="arregalado (DEUS NÃO)" cor="#fdf3cf" />
      {/* cabeças de expressão */}
      {ex.map((e, i) => {
        const x = 70 + i * 104;
        return (
          <g key={e}>
            <g transform={`translate(${x} ${1830}) scale(0.62)`} filter="url(#t2)"><Anjo id={`ax${i}`} expr={e} a={A} sombra={false} /></g>
            <Txt x={x} y={1890} t={e} tam={20} cor="#fdf3cf" />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ 3 · props + barraca
const Props: React.FC = () => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill="#2f3c6e" />
    <Txt x={540} y={80} t="Lanterna · Caneca · Banquinho · BarracaAnjo" tam={40} cor="#fdf3cf" />
    {[0, 0.5, 1].map((l, i) => <g key={i}>{g(130 + i * 170, 160, 1.4, <Lanterna luz={l} a={A + i} id={`l${i}`} />)}<Txt x={130 + i * 170} y={360} t={`luz ${l}`} cor="#fdf3cf" /></g>)}
    {g(660, 300, 1.6, <Caneca a={A} />)}
    {g(900, 330, 1.4, <Banquinho />)}
    <Txt x={700} y={360} t="Caneca" cor="#fdf3cf" /><Txt x={900} y={390} t="Banquinho" cor="#fdf3cf" />
    {([[0, 1, undefined, "monta 0 (grama vazia)"], [0.25, 1, undefined, "monta 0.25"], [0.5, 1, undefined, "monta 0.5"], [0.75, 1, undefined, "monta 0.75"],
      [1, 0, undefined, "monta 1 · luz 0"], [1, 1, 1, "monta 1 · luz 1 · lanterna"]] as [number, number, number | undefined, string][]).map(([m, l, lt, t], i) => {
      const x = 250 + (i % 2) * 560, y = 760 + Math.floor(i / 2) * 400;
      return <g key={i}>
        <line x1={x - 210} x2={x + 250} y1={y + 2} y2={y + 2} stroke="#4a5a92" strokeWidth={3} />
        {g(x, y, 0.66, <BarracaAnjo monta={m} luz={l} lanterna={lt} a={A} id={`b${i}`} />)}
        <Txt x={x + 20} y={y + 56} t={t} cor="#fdf3cf" /></g>;
    })}
  </g>
);

// ------------------------------------------------------------------ 4/5/9 · casinha
const anjoPorta = (a: number, expr: ExprAnjo = "atento", aceno = false) => (
  <g transform={`translate(${CASA.anjoPorta[0]} ${CASA.anjoPorta[1]}) scale(${CASA.escalaAnjo})`} filter="url(#t2)">
    <Anjo id="ap" pose="sentado" expr={expr} a={a}
      maoD={aceno ? ANJO_REF.maos.acena[1] : [ANJO_REF.maos.lanterna[1][0], ANJO_REF.maos.lanterna[1][1] + ANJO_REF.sentadoDesce]}
      objD={aceno ? undefined : <Lanterna a={a} brilho={220} id="lp" />} />
  </g>
);
const barraca = (a: number, luz = 1) => (
  <g transform={`translate(${CASA.quintal[0]} ${CASA.quintal[1]}) scale(${CASA.escalaBarraca})`} filter="url(#t2)">
    <BarracaAnjo monta={1} luz={luz} lanterna={luz} a={a} id="bq" />
  </g>
);
const Casa1: React.FC = () => (
  <g>
    <CasinhaNoite a={A} janelas={[1, 1, 1]} fumaca={1} noQuintal={<>{barraca(A)}{anjoPorta(A)}</>} />
    <Txt x={540} y={1800} t="CasinhaNoite · janelas [1,1,1] · anjo na porta · barraca" tam={30} cor="#fdf3cf" />
  </g>
);
const Casa2: React.FC = () => (
  <g>
    <CasinhaNoite a={A} janelas={[0, 0, 0]} luaK={0.5} luaRosto="dorme" luaTouca
      noQuintal={<>{barraca(A)}{anjoPorta(A, "sorri", true)}</>} />
    <Txt x={540} y={1800} t="janelas [0,0,0] · lua dorme de touca · anjo acena" tam={30} cor="#fdf3cf" />
  </g>
);
const Casa3: React.FC = () => {
  const j = CASA.janelas[2] as { x: number; y: number; w: number; h: number };
  const fam = (
    <g>
      {g(j.x + 46, j.y + j.h + 56, 0.55, <Ovelhinha id="jm" expr="reza" maoE={[-10, -150]} maoD={[10, -150]} />)}
      {g(j.x + 102, j.y + j.h + 18, 0.55, <Cordeirinho id="jf" expr="reza" maoE={FILHO_REF.maos.reza[0]} maoD={FILHO_REF.maos.reza[1]} />)}
    </g>
  );
  return (
    <g>
      <CasinhaNoite a={A} janelas={[0.3, 0, 1]} chuva={1} raio={0.6} porta={0.4} naJanela={[undefined, undefined, fam]} noQuintal={<>{barraca(A)}</>} />
      <Txt x={540} y={1800} t="chuva 1 · raio · porta .4 · mãe+filho orando na janela" tam={30} cor="#fdf3cf" />
    </g>
  );
};

// ------------------------------------------------------------------ 6/7/8 · quarto

const Quarto1: React.FC = () => (
  <g>
    <QuartoFilho a={A} luz="escuro" porta={0.14} atrasDaCama={<MaeNaCama id="qm1" camada="corpo" luz="escuro" />} sobreFilho={<MaeNaCama id="qm1" camada="bracos" luz="escuro" />} />
    <circle cx={QFILHO.testa[0]} cy={QFILHO.testa[1]} r={5} fill="#e0453a" />
    <Txt x={540} y={1800} t="QuartoFilho · escuro · porta .14 (fresta) · mãe com a mão na testa" tam={28} cor="#fdf3cf" />
  </g>
);
const Quarto2: React.FC = () => (
  <g>
    <QuartoFilho a={A} luz="abajur" porta={0} balanca={0.4} filho={{ expr: "sonho" }}
      naCadeira={<g transform={`translate(${CADEIRA.sentado[0]} ${CADEIRA.sentado[1]}) scale(1.35)`}><NaLuz id="cm" luz="abajur" forca={0.5}><Ovelhinha id="qm2" pose="sentado" expr="dorme" incl={16} vira={0.3} maoE={[-30, -60]} maoD={[30, -56]} /></NaLuz></g>}
      naFrente={<g transform={`translate(${QFILHO.cadeira[0] + 150} ${QFILHO.cadeira[1] - 470})`}><Zzz a={A} s={1} /></g>} />
    <Txt x={540} y={1800} t="abajur aceso · porta 0 · mãe cochila na cadeira (balanca .4)" tam={28} cor="#fdf3cf" />
  </g>
);
const Close: React.FC = () => {
  // zoom 2.4 em volta da cabeça do filho
  const z = 2.4, [cx, cy] = QFILHO.cabecaFilho;
  const Mx = QFILHO.maeAoLado;
  return (
    <g>
      <g transform={`translate(540 980) scale(${z}) translate(${-cx} ${-cy})`}>
        <QuartoFilho a={A} luz="abajur" porta={0.14} filho={{ expr: "sonho" }}
          atrasDaCama={<MaeNaCama id="mc8" camada="corpo" luz="abajur" expr="doce" />} sobreFilho={<MaeNaCama id="mc8" camada="bracos" luz="abajur" />} />

      </g>
      <Txt x={540} y={1800} t={`close zoom ${z} · MaeNaCama (corpo + bracos) · casco em QFILHO.testa · mãe em ${Mx.pes.join(",")}`} tam={26} cor="#fdf3cf" />
    </g>
  );
};

const PAGINAS = [Filho, Deitado, AnjoF, Props, Casa1, Casa2, Quarto1, Quarto2, Close, Casa3];

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  const P = PAGINAS[Math.min(PAGINAS.length - 1, f)];
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs ferver={false} /><Defs2 />
        <rect width={1080} height={1920} fill="#efe3c8" />
        <P />
        {/* zona segura (só nas cenas) */}
        {f >= 4 && <g opacity={0.5}><path d="M0 260 L1080 260 M0 1660 L1080 1660" stroke="#e0453a" strokeWidth={3} strokeDasharray="14 10" /><rect x={0} y={1480} width={1080} height={80} fill="#e0453a" opacity={0.12} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaCasa" component={Folha} durationInFrames={PAGINAS.length} fps={30} width={1080} height={1920} />);

// (mantém imports usados só em variações)
void BARRACA; void AbajurLua; void CadeiraBalanco;
