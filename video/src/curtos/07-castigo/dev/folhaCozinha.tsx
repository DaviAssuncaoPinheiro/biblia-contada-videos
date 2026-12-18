// Folha de verificação do ELENCO DA COZINHA do curto 07 (elenco_cozinha.tsx). Composição: FolhaCozinha (mudo, 1080×1920, 1 quadro por página).
//   0 = quadro 0 do gancho: madrugada, cabeça nas mãos, nuvem chovendo com CASTIGO   1 = final: luz quente, alívio, contas PAGO, vizinha acesa
//   2 = CarneiroNaMesa: 6 estados (recortes)                                       3 = NuvemCastigo: chuva, carimbo, racha, espreme, raio
//   4 = ContaPapel, ExameEnvelope, CanecaCozinha, RelogioParede, CestaLixo, BolaPapel 5 = ListaErros: rola 0→1, risca, apaga
//   6 = Recibo (sai, X, rasga) e EnvelopeCobranca (X, murcha)                       7 = item 1: escrevendo, lista até o chão, nuvenzinha
//   8 = luz no meio (0,5) + mesa sozinha + janela aberta + aviãozinho na rua          9 = close da janela da vizinha (zoom 2,4)
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/folhaCozinha.tsx node tools/stills.mjs FolhaCozinha <prefixo> 0,1,2,3,4,5,6,7,8,9 0.5
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import { Ovelhinha, AviaoPapel } from "../../05-celular-na-cama/elenco";
import {
  BolaPapel, COZ, CanecaCozinha, CarneiroNaMesa, CestaLixo, ContaPapel, CozinhaMadrugada, EnvelopeCobranca, ExameEnvelope, Lapis, ListaErros,
  MesaCozinha, NuvemCastigo, PocaChuva, Recibo, RelogioParede, carneiroTela,
} from "../elenco_cozinha";

const L = "#3b2416";
const A = 1.3; // tempo fixo das folhas
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 28, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={tam} fill={cor} fontFamily="sans-serif" fontWeight={600}>{t}</text>
);
const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y}) scale(${s})`}>{el}</g>;
const ITENS = ["gritei com ele", "não orei", "faltei no culto", "fui orgulhoso", "não liguei", "menti", "desisti", "reclamei"];
const M = COZ.naMesa;

const contasNaMesa = (pago: number, a = A) => (
  <g>
    {at(M.conta[0], M.conta[1] - 30, <ContaPapel carimbo={pago > 0 ? "PAGO" : "VENCIDA"} k={pago > 0 ? pago : 1} a={a} rot={-8} id="fc1" />, 0.62)}
    {at(M.exame[0], M.exame[1] - 20, <ExameEnvelope rot={6} />, 0.6)}
    {at(M.caneca[0], M.caneca[1], <CanecaCozinha a={a} quente={pago > 0 ? 1 : 0} />, 0.8)}
  </g>
);

// ------------------------------------------------------------------ 0 · gancho quadro 0
const Gancho: React.FC = () => {
  const [nx, ny] = COZ.nuvem;
  return (
    <g>
      <CozinhaMadrugada a={A} luz={0} parte="fundo" />
      <CarneiroNaMesa a={A} luz={0} cabecaNasMaos={1} expr="triste" naMesa={contasNaMesa(0)}
        sobreMesa={at(560, 1182, <PocaChuva k={1} a={A} />)} />
      <CozinhaMadrugada a={A} luz={0} parte="luz" />
      {at(nx, ny, <NuvemCastigo a={A} queda={COZ.quedaNuvem} carimbo={1} />)}
      <Txt x={540} y={1800} t="0 · madrugada · cabeçaNasMãos 1 · nuvem carimbo 1 · conta VENCIDA" cor="#fdf3cf" />
    </g>
  );
};

// ------------------------------------------------------------------ 1 · final iluminado
const Final: React.FC = () => (
  <g>
    <CozinhaMadrugada a={A} luz={1} vizinhaLuz={1} parte="fundo"
      vizinha={<g>{at(COZ.vizinha.pes[0], COZ.vizinha.pes[1], <Ovelhinha id="vz" pose="sentado" expr="doce" />, COZ.vizinha.escala)}{at(COZ.vizinha.centro[0], COZ.vizinha.y + 12, <NuvemCastigo a={A} s={0.16} queda={260} rosto="nenhum" espreme={0.35} />)}</g>} />
    <CarneiroNaMesa a={A} luz={1} alivio={1} olhaCima={0.4} expr="doce" naMesa={contasNaMesa(1)} />
    <CozinhaMadrugada a={A} luz={1} parte="luz" />
    {at(840, 560, <AviaoPapel rastro a={A} />, 0.7)}
    <Txt x={540} y={1800} t="1 · luz 1 · alívio · contas PAGO · vizinha acesa (Ovelhinha .42)" />
  </g>
);

// ------------------------------------------------------------------ 2 · estados do Carneiro (recortes)
const Estados: React.FC = () => {
  const est: [string, Partial<React.ComponentProps<typeof CarneiroNaMesa>>][] = [
    ["repouso · triste", { expr: "triste" }],
    ["cabeçaNasMãos 1", { cabecaNasMaos: 1, expr: "triste" }],
    ["escreve 1 (lápis)", { escreve: 1, expr: "triste", naMesa: at(M.papel[0], M.papel[1], <g transform="scale(1 0.45)"><rect x={-110} y={-70} width={220} height={140} fill="#fbf6ea" stroke={L} strokeWidth={4} /></g>) }],
    ["alívio 1 · doce", { alivio: 1, expr: "doce" }],
    ["olhaCima 1 · surpresa", { olhaCima: 1, expr: "surpresa" }],
    ["luz .5 · fala · boca .6", { luz: 0.5, expr: "fala", boca: 0.6, escreve: 0.4 }],
  ];
  const vb = "190 640 700 620";
  return (
    <g>
      <rect width={1080} height={1920} fill="#efe3c8" />
      <Txt x={540} y={70} t="CarneiroNaMesa — estados (luz 0 salvo indicação)" tam={40} />
      {est.map(([nome, p], i) => {
        const c = i % 2, l = Math.floor(i / 2);
        const x = 30 + c * 520, y = 110 + l * 600;
        return (
          <g key={i}>
            <svg x={x} y={y} width={500} height={443} viewBox={vb}>
              <CozinhaMadrugada a={A} luz={p.luz ?? 0} parte="fundo" id={`e${i}`} />
              <CarneiroNaMesa a={A} id={`cn${i}`} {...p} />
              <CozinhaMadrugada a={A} luz={p.luz ?? 0} parte="luz" id={`e${i}`} />
            </svg>
            <rect x={x} y={y} width={500} height={443} fill="none" stroke={L} strokeWidth={4} />
            <Txt x={x + 250} y={y + 486} t={nome} tam={32} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ 3 · nuvem
const Nuvens: React.FC = () => {
  const casos: [string, React.ComponentProps<typeof NuvemCastigo>][] = [
    ["chovendo (bravo)", {}], ["carimbo .35", { carimbo: 0.35 }], ["carimbo .6 (impacto)", { carimbo: 0.6 }],
    ["carimbo 1 + raio", { carimbo: 1, raio: 1 }], ["racha .3", { carimbo: 1, racha: 0.3 }], ["racha .8", { carimbo: 1, racha: 0.8 }],
    ["espreme .35", { carimbo: 1, racha: 0.5, espreme: 0.35 }], ["espreme .75", { espreme: 0.75, carimbo: 1, racha: 1 }], ["triste · chuva .4", { rosto: "triste", chuva: 0.4 }],
  ];
  return (
    <g>
      <rect width={1080} height={1920} fill="#c9d3ea" />
      <Txt x={540} y={70} t="NuvemCastigo (s .8, queda 200)" tam={40} />
      {casos.map(([nome, p], i) => {
        const c = i % 3, l = Math.floor(i / 3);
        const x = 190 + c * 350, y = 330 + l * 560;
        return (
          <g key={i}>
            {at(x, y, <NuvemCastigo a={A + i * 0.13} queda={200} id={`nv${i}`} {...p} />, 0.8)}
            <Txt x={x} y={y + 290} t={nome} />
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ 4 · objetos
const Objetos: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <Txt x={540} y={70} t="ContaPapel · Exame · Caneca · Relógio · Cesta · Bola · Lápis · Poça" tam={34} />
    {at(150, 300, <ContaPapel id="o1" />, 0.8)}<Txt x={150} y={470} t="conta" />
    {at(400, 300, <ContaPapel id="o2" carimbo="VENCIDA" k={0.45} />, 0.8)}<Txt x={400} y={470} t="VENCIDA k .45" />
    {at(650, 300, <ContaPapel id="o3" carimbo="VENCIDA" k={1} />, 0.8)}<Txt x={650} y={470} t="VENCIDA k 1" />
    {at(910, 300, <ContaPapel id="o4" carimbo="PAGO" k={0.6} a={A} />, 0.8)}<Txt x={910} y={470} t="PAGO k .6" />
    {at(150, 680, <ContaPapel id="o5" carimbo="PAGO" k={1} a={A} />, 0.8)}<Txt x={150} y={850} t="PAGO k 1" />
    {at(400, 680, <ContaPapel id="o6" carimbo="VENCIDA" amassa={0.4} />, 0.8)}<Txt x={400} y={850} t="amassa .4" />
    {at(650, 680, <ContaPapel id="o7" amassa={1} />, 0.8)}<Txt x={650} y={850} t="amassa 1" />
    {at(900, 690, <BolaPapel r={44} rot={20} />, 1.2)}<Txt x={900} y={850} t="BolaPapel" />
    {at(230, 1040, <ExameEnvelope />, 1)}<Txt x={230} y={1190} t="ExameEnvelope" />
    {at(560, 1120, <CanecaCozinha a={A} quente={1} />, 1.3)}<Txt x={560} y={1190} t="Caneca quente 1" />
    {at(780, 1120, <CanecaCozinha a={A} quente={0} rot={-6} />, 1)}<Txt x={790} y={1190} t="fria" />
    {at(960, 1080, <Lapis rot={20} s={1.6} />)}<Txt x={960} y={1190} t="Lapis" />
    {at(170, 1360, <RelogioParede hora={3} min={0} />)}<Txt x={170} y={1500} t="3:00" />
    {at(400, 1360, <RelogioParede hora={3} min={22.5} />)}<Txt x={400} y={1500} t="3:22,5" />
    {at(680, 1560, <CestaLixo dentro={<g>{at(-30, -176, <BolaPapel r={34} seed={2} />)}{at(36, -168, <BolaPapel r={28} seed={5} rot={40} />)}</g>} />, 1.2)}<Txt x={680} y={1640} t="CestaLixo + bolas" />
    {at(930, 1460, <PocaChuva k={1} a={A} />, 1)}<Txt x={930} y={1530} t="PocaChuva" />
  </g>
);

// ------------------------------------------------------------------ 5 · lista
const Listas: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <Txt x={540} y={70} t="ListaErros (s .62) — rola 0 · .35 · .7 · 1 · risca · apaga .5" tam={34} />
    {[0, 0.35, 0.7, 1].map((r, i) => (
      <g key={i}>
        <rect x={20 + i * 260} y={210} width={240} height={14} fill="#c99363" stroke={L} strokeWidth={3} />
        {at(140 + i * 260, 224, <ListaErros rola={r} itens={ITENS} a={A} id={`l${i}`} />, 0.62)}
        <Txt x={140 + i * 260} y={190} t={`rola ${r}`} />
      </g>
    ))}
    {[["risca 1", { risca: 1 }], ["apaga .5", { apaga: 0.5 }], ["apaga .85", { apaga: 0.85 }]].map(([nome, p], i) => (
      <g key={i}>
        <rect x={60 + i * 340} y={1100} width={300} height={14} fill="#c99363" stroke={L} strokeWidth={3} />
        {at(210 + i * 340, 1114, <ListaErros rola={1} itens={ITENS} a={A} id={`lr${i}`} {...(p as object)} />, 0.62)}
        <Txt x={210 + i * 340} y={1080} t={nome as string} />
      </g>
    ))}
  </g>
);

// ------------------------------------------------------------------ 6 · recibo e envelope
const Recibos: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#efe3c8" />
    <Txt x={540} y={70} t="Recibo (s .8) — sai .25 · .7 · 1 · rasga .4 · rasga .8" tam={34} />
    {[[0.25, 0], [0.7, 0], [1, 0], [1, 0.4], [1, 0.8]].map(([sa, ra], i) => (
      <g key={i}>
        {at(110 + i * 215, 760, <Recibo sai={sa} rasga={ra} a={A} id={`r${i}`} />, 0.8)}
        <Txt x={110 + i * 215} y={810} t={`sai ${sa}${ra ? ` · rasga ${ra}` : ""}`} tam={24} />
      </g>
    ))}
    <Txt x={540} y={900} t="EnvelopeCobranca (s .8) — normal · x 1 · murcha .7" tam={34} />
    {at(300, 1130, <EnvelopeCobranca a={A} de="DEUS" id="ev1" />, 0.85)}
    {at(780, 1130, <EnvelopeCobranca a={A} x={1} id="ev2" />, 0.75)}
    {at(540, 1560, <EnvelopeCobranca a={A} x={1} murcha={0.7} id="ev3" />, 0.85)}
  </g>
);

// ------------------------------------------------------------------ 7 · item 1 (escreve + lista + nuvenzinha)
const Item1: React.FC = () => {
  const cab = carneiroTela([0, -262]);
  return (
    <g>
      <CozinhaMadrugada a={A} luz={0.15} parte="fundo" hora={3} min={4} />
      <CarneiroNaMesa a={A} luz={0.15} escreve={1} expr="triste"
        naMesa={<g>{at(M.conta[0], M.conta[1] - 30, <ContaPapel carimbo="VENCIDA" k={1} rot={-8} id="ic" />, 0.62)}{at(M.exame[0], M.exame[1] - 20, <ExameEnvelope rot={6} />, 0.6)}</g>}
        sobreMesa={at(M.lista[0], M.lista[1], <ListaErros rola={0.85} itens={ITENS} a={A} />, 0.9)} />
      <CozinhaMadrugada a={A} luz={0.15} parte="luz" />
      {at(cab[0], cab[1] - 70, <NuvemCastigo a={A} s={0.45} queda={150} rosto="triste" />)}
      <Txt x={540} y={1800} t="7 · escreve 1 · ListaErros rola .85 na borda da mesa · nuvem s .45" cor="#fdf3cf" />
    </g>
  );
};

// ------------------------------------------------------------------ 8 · luz .5, mesa sozinha, janela aberta, avião na rua
const Meio: React.FC = () => (
  <g>
    <CozinhaMadrugada a={A} luz={0.5} janelaAberta={1} vizinhaLuz={0.5} parte="fundo" naRua={at(930, 600, <AviaoPapel a={A} />, 0.3)} />
    <MesaCozinha luz={0.5} naMesa={contasNaMesa(0)} sobreMesa={at(M.recibo[0], M.recibo[1], <Recibo sai={0.8} a={A} />, 0.75)} />
    <CozinhaMadrugada a={A} luz={0.5} parte="luz" />
    <Txt x={540} y={1800} t="8 · luz .5 · janelaAberta 1 · vizinhaLuz .5 · MesaCozinha + Recibo" cor="#fdf3cf" />
  </g>
);

// ------------------------------------------------------------------ 9 · close na janela da vizinha
const Close: React.FC = () => {
  const z = 2.4, [cx, cy] = COZ.vizinha.centro;
  return (
    <g>
      <g transform={`translate(540 900) scale(${z}) translate(${-cx} ${-cy})`}>
        <CozinhaMadrugada a={A} luz={0} vizinhaLuz={1} parte="fundo"
          vizinha={<g>{at(COZ.vizinha.pes[0], COZ.vizinha.pes[1], <Ovelhinha id="vz9" pose="sentado" expr="triste" />, COZ.vizinha.escala)}{at(cx, COZ.vizinha.y + 14, <NuvemCastigo a={A} s={0.16} queda={260} rosto="nenhum" id="nvz" />)}</g>} />
      </g>
      <Txt x={540} y={1800} t="9 · close zoom 2,4 na janela da vizinha (Ovelhinha + nuvenzinha s .16)" cor="#fdf3cf" />
    </g>
  );
};

const PAGINAS = [Gancho, Final, Estados, Nuvens, Objetos, Listas, Recibos, Item1, Meio, Close];

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  const P = PAGINAS[Math.min(PAGINAS.length - 1, f)];
  const cena = [0, 1, 7, 8].includes(f);
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs ferver={false} /><Defs2 />
        <rect width={1080} height={1920} fill="#efe3c8" />
        <P />
        {cena && <g opacity={0.5}><path d="M0 260 L1080 260 M0 1660 L1080 1660" stroke="#e0453a" strokeWidth={3} strokeDasharray="14 10" /><rect x={0} y={1480} width={1080} height={80} fill="#e0453a" opacity={0.12} /></g>}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaCozinha" component={Folha} durationInFrames={PAGINAS.length} fps={30} width={1080} height={1920} />);
