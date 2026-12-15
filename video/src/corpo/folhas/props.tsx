// Folhas dos OBJETOS e EFEITOS (corpo/ep01): estados lado a lado, quadros-chave dos efeitos e teste de movimento.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, FONTE, Massa, Pt, c01, ir, lerp, mola, tremor, useUid } from "../base";
import { Cabecalho, FundoFolha, Notas, Rotulo, Secao } from "../folha";
import {
  Bolhas, Brilhinho, Carimbo, Chuva, Confete, Contador, Espuma, Estrela, Faiscas, Flash, Fumacinha, Legenda, LinhasVelocidade,
  Ondulacao, OndasSom, Respingo, RotuloMao, Tontura, TituloImpacto, Vapor, Vinheta, caminho,
} from "../fx";
import {
  Alface, Babador, BalaoFala, BarraFerro, Batata, Colher, Frasco, Hamburguer, IconeRefeicao, Parafuso, PlacaObra, PlacarBalanca, Pneu, Relogio, Seta,
} from "../props";
import { Gota } from "../personagens/gota";
import { FALAS, Fala } from "../ep01/roteiro";

const FUNDO = "#5a1426";

/** célula escura (interior do estômago) recortada, com título embaixo */
const Celula: React.FC<{ x: number; y: number; w?: number; h?: number; titulo: string; lago?: number; children?: React.ReactNode; fundo?: string }> = ({ x, y, w = 300, h = 265, titulo, lago, children, fundo = FUNDO }) => {
  const id = useUid("cel");
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><rect width={w} height={h} rx={16} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect width={w} height={h} fill={fundo} />
        <ellipse cx={w * 0.3} cy={h * 0.1} rx={w * 0.5} ry={h * 0.4} fill="#7a2236" opacity={0.5} />
        {lago !== undefined && (
          <g>
            <ellipse cx={w / 2} cy={lago + 10} rx={w * 0.7} ry={40} fill={C.acidoBrilho} opacity={0.45} filter="url(#glowP)" />
            <rect x={0} y={lago} width={w} height={h - lago} fill={C.acidoS} />
            <rect x={0} y={lago} width={w} height={6} fill={C.acidoB} />
          </g>
        )}
        {children}
      </g>
      <rect width={w} height={h} rx={16} fill="none" stroke={C.linha} strokeWidth={4} />
      <text x={14} y={h - 14} fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill="#fff" stroke={C.linha} strokeWidth={5} paintOrder="stroke">{titulo}</text>
    </g>
  );
};

/* ------------------------------------------------------------------ FOLHA PROPS 1: metal e ácido */
export const FolhaProps: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.35;
  const pneus = [0, 0.3, 0.55, 0.8, 1];
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.01 · metal e ácido · tudo animável por props" frase="o pneu do gancho volta no fim como barra de ferro" cor={C.acidoS} folha="folha 1/2 · derrete" />
      <Secao x={44} y={175} texto="pneu · derrete 0 → 1" />
      {pneus.map((d, i) => (
        <g key={i}>
          <Em x={150 + i * 250} y={340} s={0.8}><Pneu derrete={d} gira={i * 14} a={a + i * 0.3} /></Em>
          <Rotulo x={150 + i * 250} y={540} texto={["inteiro (cai girando)", "amolece · ferrugem", "escorre · furos", "lascas · calota cai", "só o aro quebrado"][i]} tam={26} />
        </g>
      ))}
      <Secao x={1330} y={175} texto="frasco + colher" />
      <Em x={1440} y={520} s={1.05}><Frasco a={a} vapor={1} /></Em>
      <Rotulo x={1440} y={555} texto="ácido emissivo, vapor" tam={24} />
      {[0, 0.5, 1].map((d, i) => (
        <g key={i}>
          <Em x={1620 + i * 100} y={300} s={0.95}><Colher derrete={d} a={a + i} /></Em>
          <Rotulo x={1620 + i * 100} y={555} texto={`${Math.round(d * 100)}%`} tam={24} />
        </g>
      ))}
      <Secao x={44} y={620} texto="barra de ferro · derrete na mão" />
      {[0, 0.4, 0.75, 1].map((d, i) => (
        <g key={i}>
          <Em x={185 + i * 300} y={730} s={0.85}><BarraFerro derrete={d} a={a + i * 0.4} /></Em>
          <Rotulo x={185 + i * 300} y={930} texto={["fria", "esquenta", "entorta e pinga", "Dalí"][i]} tam={26} />
        </g>
      ))}
      <Secao x={1330} y={620} texto="parafuso" />
      {[0, 0.5, 1].map((d, i) => (
        <g key={i}>
          <Em x={1400 + i * 150} y={760} s={1.1}><Parafuso derrete={d} a={a + i} /></Em>
          <Rotulo x={1400 + i * 150} y={880} texto={["novo", "enferrujando", "blop"][i]} tam={24} />
        </g>
      ))}
      <Notas x={1320} y={905} w={570} titulo="regras" linhas={["metal enferruja (laranja) antes de furar", "pingos esticam → bulbo → soltam (função de a)"]} />
      <text x={44} y={1010} fontFamily={FONTE.mao} fontSize={30} fill={C.linha}>Pneu{"{derrete gira a}"} · Parafuso{"{derrete a}"} · Frasco{"{a vapor nivel}"} · Colher{"{derrete a}"} · BarraFerro{"{derrete a}"}</text>
      <text x={44} y={1050} fontFamily={FONTE.mao} fontSize={26} fill={C.linhaLonge}>origem: pneu/parafuso/barra = centro · frasco = base · colher = topo do cabo</text>
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA PROPS 2: comida e cena */
export const FolhaProps2: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.2;
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.01 · comida, relógio, placas, placar" frase="cada objeto com sombra em crescente + 1 brilho" cor={C.amareloS} folha="folha 2/2 · cena" />
      <Secao x={44} y={175} texto="hambúrguer · desmonta e dissolve" />
      <Em x={170} y={470} s={0.85}><Hamburguer a={a} /></Em>
      <Rotulo x={170} y={515} texto="inteiro" tam={26} />
      <Em x={560} y={525} s={0.72}><Hamburguer desmonta={0.4} a={a} /></Em>
      <Rotulo x={560} y={548} texto="desmonta 40%" tam={26} />
      <Em x={990} y={525} s={0.72}><Hamburguer desmonta={1} a={a} /></Em>
      <Rotulo x={990} y={548} texto="desmonta 100% (em arco, girando)" tam={26} />
      <Em x={1400} y={525} s={0.72}><Hamburguer desmonta={1} dissolve={0.45} a={a} /></Em>
      <Rotulo x={1400} y={548} texto="dissolve 45% → bolhas" tam={26} />
      <Em x={1700} y={290} rot={-20}><Batata /></Em>
      <Em x={1800} y={300} rot={14}><Batata curva={-8} comp={120} /></Em>
      <Em x={1760} y={420} s={0.75} rot={-10}><Alface a={a} /></Em>
      <Rotulo x={1745} y={515} texto="batata · alface" tam={26} />
      <Secao x={44} y={580} texto="cenário de apoio" />
      <Em x={170} y={780} s={0.95}><Relogio horas={a * 3} rapido={0.8} a={a} /></Em>
      <Rotulo x={170} y={930} texto="relógio (timelapse)" tam={26} />
      <Em x={560} y={985} s={0.78}><PlacaObra a={0} /></Em>
      <Rotulo x={560} y={1020} texto="placa de obra" tam={26} />
      <Em x={920} y={680} s={0.9}><Babador a={a} talheres={1} /></Em>
      <Rotulo x={920} y={930} texto="babador EU + talheres" tam={26} />
      {(["cafe", "almoco", "jantar"] as const).map((tp, i) => (
        <g key={tp}>
          <Em x={1150 + i * 150} y={760} s={0.62}><IconeRefeicao tipo={tp} aceso={[1, 1, 0][i]} a={a} /></Em>
        </g>
      ))}
      <Rotulo x={1300} y={930} texto="ícones (jantar apagado)" tam={26} />
      <Em x={1705} y={985} s={0.55}><PlacarBalanca lado={0.8} a={a} /></Em>
      <Rotulo x={1705} y={1020} texto="placar (lado 0,8)" tam={26} />
      <text x={44} y={1062} fontFamily={FONTE.mao} fontSize={24} fill={C.linhaLonge}>Hamburguer{"{desmonta dissolve a}"} · Relogio{"{horas rapido}"} · IconeRefeicao{"{tipo aceso}"} · PlacarBalanca{"{lado}"} · Babador{"{talheres}"}</text>
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA FX 1 */
const grade = (i: number): [number, number] => [30 + (i % 6) * 312, 140 + Math.floor(i / 6) * 285];
const T = 1; // instante de disparo usado nas células

export const FolhaFx: React.FC = () => {
  const cel: { t: string; lago?: number; el: React.ReactNode }[] = [
    ...[0.04, 0.14, 0.32, 0.7].map((s) => ({ t: `respingo · ${s.toFixed(2).replace(".", ",")} s`, lago: 185, el: <Respingo a={T + s} t={T} x={150} y={190} tam={0.55} /> })),
    ...[0, 1, 2].map((q) => ({ t: `estrela de impacto · q${q}`, el: <Estrela a={T + q / 30 + 0.001} t={T} x={150} y={122} r={92} /> })),
    ...[0.08, 0.3, 0.9].map((s) => ({ t: `espuma PSSH · ${s.toFixed(2).replace(".", ",")} s`, el: <Espuma a={T + s} t={T} x={150} y={175} tam={0.75} /> })),
    { t: "bolhas · sobem e estouram", el: <Bolhas a={1.7} x={150} y={250} larg={220} alt={210} n={12} /> },
    { t: "bolhas · superfície", lago: 175, el: <Bolhas a={1.7} x={150} y={178} larg={260} n={9} modo="superficie" tam={1.2} /> },
    { t: "vapor ácido (emissivo)", el: <Vapor a={2.3} x={150} y={250} alt={230} larg={90} brilha n={12} tam={0.9} /> },
    { t: "vapor / fumaça branca", el: <Vapor a={2.3} x={150} y={250} alt={230} larg={120} n={12} tam={1} cor="#f4eef2" voltas={0.8} vento={0.3} /> },
    ...[0.06, 0.22].map((s) => ({ t: `faíscas · ${s.toFixed(2).replace(".", ",")} s`, el: <Faiscas a={T + s} t={T} x={150} y={110} n={18} tam={0.55} abre={160} /> })),
    { t: "ondulação · lago", lago: 150, el: <Ondulacao a={T + 0.3} t={T} x={150} y={160} tam={0.6} cor={C.acidoB} achata={0.25} brilha /> },
    {
      t: "ondulação · escudo de muco", el: (
        <g>
          <ellipse cx={150} cy={130} rx={110} ry={100} fill={C.muco} opacity={0.55} stroke={C.linha} strokeWidth={4} />
          <Ondulacao a={T + 0.28} t={T} x={150} y={130} tam={0.45} achata={0.9} cor="#fff" />
        </g>
      ),
    },
  ];
  return (
    <FundoFolha>
      <Cabecalho nome="EFEITOS" papel="FX 1/2 · líquidos, impacto, vapor" frase="tudo função de a e t · determinístico · emissivo só no ácido/faísca" cor={C.acidoS} folha="quadros-chave" />
      {cel.map((c, i) => { const [x, y] = grade(i); return <Celula key={i} x={x} y={y} titulo={c.t} lago={c.lago}>{c.el}</Celula>; })}
      <text x={44} y={1010} fontFamily={FONTE.mao} fontSize={28} fill={C.linha}>Respingo{"{x y t tam cor}"} · Estrela{"{t r quadros}"} · Espuma{"{t texto}"} · Bolhas{"{modo sobe|superficie}"} · Vapor{"{cor brilha int}"} · Faiscas · Ondulacao{"{achata}"}</text>
      <text x={44} y={1050} fontFamily={FONTE.mao} fontSize={26} fill={C.linhaLonge}>respingo: cavidade → coroa com gotinhas nas pontas → jato central → gotas em arco esticadas → amassam ao cair + anéis de choque</text>
    </FundoFolha>
  );
};

/** megafone simples (só para demonstrar as ondas) */
const Megafone: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Massa d="M-40 -14 L10 -34 Q16 -36 16 -30 L16 30 Q16 36 10 34 L-40 14 Z" cor={C.amarelo} sombra={C.amareloS} luz={5} brilho={[-10, -16, 10, 3, -20]} corBrilho={C.amareloB} />
    <Massa d="M-56 -12 L-40 -12 L-40 12 L-56 12 Z" cor={C.verm} sombra="#b52020" luz={3} brilho={null} />
  </g>
);

/* ------------------------------------------------------------------ FOLHA FX 2 */
export const FolhaFx2: React.FC = () => {
  const cel: { t: string; lago?: number; fundo?: string; el: React.ReactNode }[] = [
    ...[0.06, 0.35, 1.1].map((s) => ({ t: `fumacinha POF · ${s.toFixed(2).replace(".", ",")} s`, el: <Fumacinha a={T + s} t={T} x={150} y={170} tam={0.8} /> })),
    { t: "tontura (gota neutra)", el: <g><Em x={150} y={245} s={0.75}><Gota cor="neutra" expr="tonto" a={1} sombra={false} /></Em><Tontura a={1.2} x={150} y={110} r={62} tam={0.8} /></g> },
    ...[0.1, 0.32].map((s) => ({ t: `brilhinho tchan · ${s.toFixed(2).replace(".", ",")} s`, el: <Brilhinho a={T + s} t={T} x={150} y={125} tam={0.8} raio={100} /> })),
    { t: "confete", el: <Confete a={T + 1.2} t={T} x0={0} x1={300} y0={-30} n={40} tam={0.8} chao={300} /> },
    { t: "linhas de velocidade · radial", el: <LinhasVelocidade a={1} x={150} y={125} r={55} n={34} cor="#fff" op={0.9} esp={0.6} /> },
    { t: "linhas de velocidade · paralelas", el: <LinhasVelocidade a={1} tipo="paralelas" x={150} y={125} larg={300} alt={240} n={18} cor="#fff" op={0.8} esp={0.7} /> },
    ...[0.25, 0.55].map((s) => ({ t: `ondas de som · ${s.toFixed(2).replace(".", ",")} s`, el: <g><OndasSom a={T + s} t={T} ate={T + 2} x={80} y={125} tam={0.6} alcance={260} /><Megafone x={70} y={125} s={0.9} /></g> })),
    { t: "chuva de ácido", lago: 220, el: <Chuva a={1.3} x0={-20} x1={300} y0={-40} chao={226} n={22} tam={0.7} /> },
    ...[0.5, 1].map((v) => ({ t: `vinheta · ${v.toFixed(1).replace(".", ",")}`, fundo: "#c94a5c", el: <g transform={`scale(${300 / 1920} ${265 / 1080})`}><Vinheta int={v} /></g> })),
    ...[0, 1].map((q) => ({ t: `flash · quadro ${q}`, lago: 180, el: <g><Em x={150} y={180} s={0.6}><Gota a={1} expr="surpresa" sombra={false} /></Em><g transform={`scale(${300 / 1920} ${265 / 1080})`}><Flash a={T + q / 30 + 0.001} t={T} quadros={3} /></g></g> })),
    { t: "respingo de muco (cor)", lago: 185, el: <Respingo a={T + 0.18} t={T} x={150} y={190} tam={0.5} cor={C.muco} brilha={false} /> },
    { t: "faíscas laranja (ferrugem)", el: <Faiscas a={T + 0.12} t={T} x={150} y={90} n={20} tam={0.5} abre={60} ang={70} cor="#ffcf8a" /> },
  ];
  return (
    <FundoFolha>
      <Cabecalho nome="EFEITOS" papel="FX 2/2 · reações, energia, tela" frase="cômico, nunca nojento · impacto = quadro de estrela, não fade" cor={C.microbioS} folha="quadros-chave" />
      {cel.map((c, i) => { const [x, y] = grade(i); return <Celula key={i} x={x} y={y} titulo={c.t} lago={c.lago} fundo={c.fundo}>{c.el}</Celula>; })}
      <text x={44} y={1010} fontFamily={FONTE.mao} fontSize={28} fill={C.linha}>Fumacinha{"{t texto}"} · Tontura · Brilhinho · Confete · LinhasVelocidade{"{tipo radial|paralelas}"} · OndasSom{"{t ate ang}"} · Chuva · Vinheta{"{int}"} · Flash{"{quadros}"}</text>
      <text x={44} y={1050} fontFamily={FONTE.mao} fontSize={26} fill={C.linhaLonge}>linhas radiais fervem a 15 fps · ondas nascem a cada 0,16 s · confete vira (scale cos) e balança</text>
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA TIPOGRAFIA */
const EXEMPLO: Fala[] = [{ de: 0, ate: 2.3, texto: "Isso é um pneu caindo dentro do teu estômago.", destaque: ["pneu", "estômago."] }];
export const FolhaTipo: React.FC = () => (
  <FundoFolha>
    <Cabecalho nome="TEXTO NA TELA" papel="títulos, carimbos, rótulos, contador, legenda" frase="Londrina = impacto · Montserrat 800 = legenda · Caveat = à mão" cor={C.globi} folha="tipografia" />
    {[0.03, 0.1, 0.7].map((s, i) => (
      <Celula key={"ti" + i} x={30 + i * 625} y={140} w={610} h={220} titulo={`TituloImpacto · ${s.toFixed(2).replace(".", ",")} s`}>
        <TituloImpacto a={T + s} t={T} texto={"ÁCIDO QUE\nDERRETE METAL"} destaque="METAL" x={305} y={100} tam={64} />
      </Celula>
    ))}
    {[-0.05, 0.03, 0.7].map((s, i) => (
      <Celula key={"ca" + i} x={30 + i * 625} y={372} w={610} h={220} titulo={`Carimbo · ${s.toFixed(2).replace(".", ",")} s`} fundo="#7a2236">
        <Carimbo a={T + s} t={T} texto={"NÍVEL:\nDERRETE METAL"} x={305} y={105} tam={0.7} icone={<Parafuso derrete={0.7} a={1} />} />
      </Celula>
    ))}
    <Celula x={30} y={604} w={455} h={220} titulo="Contador · odômetro correndo">
      <Contador a={T + 0.35} x={250} y={130} tam={120} de={7} ate={1.5} t0={T} t1={T + 0.8} casas={1} prefixo="pH" corFim={C.verm} />
    </Celula>
    <Celula x={499} y={604} w={455} h={220} titulo="Contador · chegou (pop)">
      <Contador a={T + 0.9} x={250} y={130} tam={120} de={7} ate={1.5} t0={T} t1={T + 0.8} casas={1} prefixo="pH" corFim={C.verm} />
    </Celula>
    <Celula x={968} y={604} w={455} h={220} titulo="Contador · rótulos rolando">
      <Contador a={T + 0.6 + 0.12} x={228} y={130} tam={96} valores={["DIA 1", "DIA 2", "DIA 3"]} tempos={[0, T + 0.6, T + 1.2]} cor={C.branco} corFim={C.amarelo} />
    </Celula>
    <Celula x={1437} y={604} w={453} h={220} titulo="RotuloMao + seta desenhando">
      <ellipse cx={330} cy={150} rx={70} ry={40} fill={C.muco} stroke={C.linha} strokeWidth={4} />
      <RotuloMao a={T + 0.55} t={T} texto="MUCO" x={120} y={80} alvo={[300, 140]} tam={54} />
    </Celula>
    <Celula x={30} y={836} w={910} h={170} titulo="Legenda · palavra falada amarela, destaque verde-ácido">
      <Legenda a={0.5} falas={EXEMPLO} x={455} y={70} tam={60} />
    </Celula>
    <Celula x={954} y={836} w={500} h={170} titulo="BalaoFala (pop do rabicho)" fundo="#ffd9df">
      <Em x={270} y={72}><BalaoFala texto={"eu tenho estômago\nde ferro"} tam={28} rabo={[-170, 50]} icone="musculo" a={2} t={1.7} /></Em>
    </Celula>
    <Celula x={1468} y={836} w={422} h={170} titulo="Seta à mão (prog 0,6 / 1)" fundo="#ffd9df">
      <Seta de={[40, 120]} ate={[190, 40]} prog={0.6} />
      <Seta de={[230, 130]} ate={[390, 50]} prog={1} cor={C.acido} />
    </Celula>
    <text x={44} y={1050} fontFamily={FONTE.mao} fontSize={26} fill={C.linhaLonge}>TituloImpacto{"{texto destaque cor x y tam t rot sai}"} · Carimbo{"{texto t icone}"} · RotuloMao{"{texto alvo t}"} · Contador{"{de ate t0 t1 | valores tempos}"} · Legenda{"{a falas}"}</text>
  </FundoFolha>
);

/* ------------------------------------------------------------------ MOV FX (10 s) */
const FALAS_MOV: Fala[] = [
  { ...FALAS[0], de: 0.3, ate: 2.9 },
  { ...FALAS[10], de: 7.2, ate: 9.5 },
];

/** fundo simples de estômago só para o teste (paredes de carne + lago de ácido) */
const FundoTeste: React.FC<{ a: number; lagoY: number }> = ({ a, lagoY }) => {
  const onda = (k: number, amp: number) => Array.from({ length: 25 }, (_, i) => [i * 80, lagoY + Math.sin(i * 0.9 + a * 2.2 + k) * amp] as Pt);
  return (
    <g>
      <rect width={1920} height={1080} fill="#4a0f20" />
      <ellipse cx={960} cy={420} rx={900} ry={420} fill="#6e1d33" />
      {[[-80, 300, 300, 520], [2000, 280, 320, 540]].map(([x, y, rx, ry], i) => (
        <g key={i}>
          <Massa d={`M${x - rx} ${y} A${rx} ${ry} 0 1 1 ${x + rx} ${y} A${rx} ${ry} 0 1 1 ${x - rx} ${y} Z`} cor={C.carne} sombra={C.carneS} luz={30} brilho={[x + (i ? -rx * 0.5 : rx * 0.35), y - ry * 0.5, 40, 120, 10]} corBrilho={C.carneB} opBrilho={0.35}>
            {[0, 1, 2, 3].map((j) => <path key={j} d={`M${x + (i ? -1 : 1) * (rx * 0.3 + j * 50)} ${y - ry * 0.8} q${(i ? -1 : 1) * 60} ${ry * 0.8} 0 ${ry * 1.6}`} stroke={C.carneS} strokeWidth={10} fill="none" opacity={0.6} />)}
          </Massa>
        </g>
      ))}
      <ellipse cx={960} cy={lagoY + 40} rx={1100} ry={160} fill={C.acidoBrilho} filter="url(#glowG)" opacity={0.55} />
      <path d={caminho([...onda(0, 8), [1960, 1100], [-40, 1100]], true)} fill={C.acidoS} />
      <path d={caminho([...onda(0, 8), [1960, lagoY + 60], [-40, lagoY + 60]], true)} fill={C.acido} />
      <path d={caminho(onda(0, 8), false)} fill="none" stroke={C.acidoB} strokeWidth={8} />
      <path d={caminho(onda(0, 8), false)} fill="none" stroke={C.linha} strokeWidth={4} opacity={0.5} transform="translate(0 -5)" />
    </g>
  );
};

export const MovFx: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const LAGO = 800;
  const HIT = 0.9, GOTA_HIT = 4.45, POF = 5.45;
  const tr = tremor(a, [HIT, GOTA_HIT, 8.1], 22, 0.45);
  // pneu: cai em arco girando, mergulha, boia e derrete
  let px: number, py: number, gira: number;
  if (a < HIT) { const p = a / HIT; px = lerp(380, 760, p); py = lerp(-180, LAGO - 20, p * p); gira = a * 520; }
  else { const s = a - HIT; px = 760 + s * 6; py = LAGO - 10 + 40 * Math.exp(-4 * s) * Math.cos(s * 9) + Math.sin(s * 2.3) * 5; gira = HIT * 520 + 140 * (1 - Math.exp(-2 * s)); }
  const derrete = ir(a, 1.3, 3.9, 0, 1);
  const pneuEsc = a < HIT ? 1 : 1 - 0.06 * Math.exp(-6 * (a - HIT)) * Math.cos((a - HIT) * 20);
  // gota que se joga no escudo
  const gT0 = 3.95, gx = a < GOTA_HIT ? lerp(980, 1310, c01((a - gT0) / (GOTA_HIT - gT0))) : 1310;
  const gy = a < GOTA_HIT ? lerp(LAGO, 600, c01((a - gT0) / (GOTA_HIT - gT0))) - 200 * Math.sin(Math.PI * c01((a - gT0) / (GOTA_HIT - gT0))) : 600;
  const escudo = mola(a, 3.7, 10, 6);
  // gota neutra que sai tonta
  const nT = 4.7, nP = c01((a - nT) / 0.55);
  const nx = lerp(1300, 1130, nP), ny = a < nT + 0.55 ? lerp(620, LAGO - 60, nP * nP) - 120 * Math.sin(Math.PI * nP) : LAGO - 60;
  const pouso = nT + 0.55;
  const nSq = a > pouso ? 1 - 0.25 * Math.exp(-6 * (a - pouso)) * Math.cos((a - pouso) * 18) : 1;
  return (
    <AbsoluteFill style={{ background: "#2a0610" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <DefsCorpo />
        <g transform={`translate(${tr[0].toFixed(1)} ${tr[1].toFixed(1)})`}>
          <FundoTeste a={a} lagoY={LAGO} />
          <Chuva a={a} t={1.8} ate={3.6} x0={200} x1={1300} chao={LAGO + 10} n={34} />
          <Bolhas a={a} x={760} y={LAGO + 4} larg={900} n={10} modo="superficie" t={1} tam={1.2} />
          <Bolhas a={a} x={300} y={LAGO - 10} larg={260} alt={320} n={8} t={0} />
          {/* escudo de muco */}
          {a > 3.7 && (
            <g transform={`translate(1420 ${LAGO}) scale(${escudo.toFixed(3)})`}>
              <path d="M-260 0 A260 300 0 0 1 260 0 Z" fill={C.mucoB} opacity={0.35} filter="url(#glowP)" />
              <Massa d="M-250 0 A250 290 0 0 1 250 0 Z" cor={C.muco} sombra={C.mucoS} luz={26} brilho={[-110, -200, 40, 18, -40]} corBrilho={C.mucoB} op={0.82}>
                {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-180 + (i * 47) % 360} cy={-30 - ((i * 73) % 220)} r={6 + (i % 3) * 4} fill="none" stroke={C.mucoB} strokeWidth={3} />)}
              </Massa>
              <Ondulacao a={a} t={GOTA_HIT} x={-110} y={-200} tam={0.6} achata={0.9} cor="#ffffff" />
            </g>
          )}
          {/* pneu */}
          <LinhasVelocidade a={a} tipo="paralelas" x={560} y={300} ang={70} larg={900} alt={300} n={14} cor="#ffd6de" op={0.6} de={0} ate={HIT - 0.05} vel={2600} />
          <Estrela a={a} t={HIT} x={760} y={LAGO - 30} r={300} />
          <Em x={px} y={py} s={pneuEsc * 0.95}><Pneu derrete={derrete} gira={gira} a={a} /></Em>
          {/* frente do lago (pneu afundado) */}
          {/* frente do lago por cima do pneu (parte submersa) */}
          {a > HIT && <path d={caminho([...Array.from({ length: 25 }, (_, i) => [i * 80, LAGO + 14 + Math.sin(i * 0.9 + a * 2.2) * 8] as Pt), [1960, 1100], [-40, 1100]], true)} fill={C.acido} opacity={0.62} />}
          <Respingo a={a} t={HIT} x={760} y={LAGO + 10} tam={1.25} />
          <Vapor a={a} x={760} y={LAGO - 40} t={1.1} ate={4.2} brilha n={14} alt={420} larg={140} tam={1.3} int={ir(a, 1.1, 1.6, 0, 1) * (1 - c01((a - 4.3) / 0.8))} />
          <Faiscas a={a} t={3.35} x={790} y={LAGO - 60} n={22} cor="#ffcf8a" abre={170} />
          <RotuloMao a={a} t={2.1} sai={3.6} texto="isso era um pneu" x={330} y={520} alvo={[660, 700]} tam={58} />
          {/* gota indo pro escudo */}
          {a > gT0 && a < GOTA_HIT && <Em x={gx} y={gy} rot={(a - gT0) * 300}><Gota a={a} expr="maroto" boca={0.6} sombra={false} /></Em>}
          <Espuma a={a} t={GOTA_HIT} x={1310} y={610} tam={1.1} />
          {a > nT && <Em x={nx} y={ny}><g transform={`scale(${(2 - nSq).toFixed(3)} ${nSq.toFixed(3)})`}><Gota a={a} cor="neutra" expr="tonto" sombra={a > pouso} /></g></Em>}
          {a > pouso + 0.1 && <Tontura a={a} x={nx} y={ny - 175} r={60} op={1 - c01((a - 7.4) / 0.4)} />}
          {/* micróbio genérico que vira fumacinha */}
          {a > 4.6 && a < POF && (
            <g transform={`translate(560 ${560 + Math.sin(a * 6) * 8}) rotate(${Math.sin(a * 4) * 8})`}>
              {Array.from({ length: 10 }, (_, i) => <path key={i} d="M-9 -38 L0 -62 L9 -38 Z" transform={`rotate(${i * 36})`} fill={C.microbioS} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />)}
              <Massa d="M-42 0 A42 40 0 1 1 42 0 A42 40 0 1 1 -42 0 Z" cor={C.microbio} sombra={C.microbioS} luz={8} brilho={[-16, -18, 10, 6, -30]} corBrilho={C.microbioB} />
              <rect x={-30} y={-14} width={60} height={14} rx={6} fill={C.linha} />
              <path d="M-10 16 Q0 22 10 16" stroke={C.linha} strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
          )}
          <Estrela a={a} t={POF} x={560} y={560} r={110} quadros={2} />
          <Fumacinha a={a} t={POF} x={560} y={560} />
          {/* grito no megafone */}
          {a > 5.9 && a < 7.4 && <Megafone x={220} y={300} s={1.6} />}
          <OndasSom a={a} t={6.0} ate={7.1} x={250} y={300} tam={1.1} alcance={420} />
          <LinhasVelocidade a={a} de={6.0} ate={7.2} x={260} y={300} r={170} cor="#ffe3e8" op={0.22} esp={0.7} />
          {/* pH despencando */}
          <Contador a={a} t={7.2} x={960} y={440} tam={190} de={7} ate={1.5} t0={7.45} t1={8.1} casas={1} prefixo="pH" corFim={C.verm} />
          <Carimbo a={a} t={3.95} sai={5.8} texto={"NÍVEL:\nDERRETE METAL"} x={1450} y={250} tam={0.9} icone={<Parafuso derrete={ir(a, 4, 5.5, 0.2, 0.9)} a={a} />} />
          <Brilhinho a={a} t={8.6} x={820} y={360} tam={1.2} raio={160} n={7} />
          <Brilhinho a={a} t={8.85} x={1180} y={470} tam={0.9} raio={120} />
          <Confete a={a} t={8.55} n={70} />
        </g>
        <TituloImpacto a={a} t={0.35} sai={3.0} texto="ÁCIDO QUE DERRETE METAL" destaque="METAL" y={150} tam={104} />
        <Flash a={a} t={HIT} quadros={2} op={0.55} />
        <Flash a={a} t={8.1} quadros={3} cor={C.verm} op={0.35} />
        <Vinheta int={0.5 + 0.45 * c01((a - 7.2) / 0.6) * (1 - c01((a - 8.5) / 0.4))} />
        <Legenda a={a} falas={FALAS_MOV} />
        <text x={40} y={60} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill="#fff" opacity={0.6}>MovFx · {a.toFixed(2)} s</text>
      </svg>
    </AbsoluteFill>
  );
};

