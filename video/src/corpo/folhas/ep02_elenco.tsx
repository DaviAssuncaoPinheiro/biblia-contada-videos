// Folhas de modelo + testes de movimento do ep. 02 — LOTE B (elenco de "dentro do corpo"):
//   MUQUE (fibra de músculo), ESTRO e PROGE (hormônios DJs), ADIPA (gordura essencial).
// Padrão de folhas/globi.tsx e folhas/grupoB.tsx (kit em ../folha.tsx). Folha* = 1 quadro; Mov* = 240 quadros (8 s em loop).
// Registro: ./registroEp02B.tsx.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, Expr, FONTE, acao, amassa, c01, ir, lerp, mola, respira } from "../base";
import { Brilhinho } from "../fx";
import { Cabecalho, FundoFolha, GuiaAltura, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Globi } from "../personagens/globi";
import { ChamaPiloto, CORES_MUQUE, Muque } from "../personagens/muque";
import { CORES_HORMONIO, Hormonio, MAO_GIRA, anel, maoEmpurra } from "../personagens/hormonios";
import { ADIPA, Adipa, CORES_ADIPA, ESPACO_ABRACO, ESPACO_PONTE, SeloFabrica } from "../personagens/adipa";

const A0 = 1.35; // tempo fixo das folhas (chama/pisca num ponto bonito)
const giro5: [number, string][] = [[-0.7, "3/4 esq. forte"], [-0.35, "3/4 esq."], [0, "frente"], [0.35, "3/4 dir."], [0.7, "3/4 dir. forte"]];

/** cruzinha de ancoragem (documenta um ponto) */
const Ancora: React.FC<{ x: number; y: number; texto?: string; lado?: number; dy?: number }> = ({ x, y, texto, lado = 1, dy = -10 }) => (
  <g>
    <circle cx={x} cy={y} r={7} fill="none" stroke="#1d7fe0" strokeWidth={2.5} />
    <path d={`M${x - 12} ${y} L${x + 12} ${y} M${x} ${y - 12} L${x} ${y + 12}`} stroke="#1d7fe0" strokeWidth={2} />
    {texto && <text x={x + lado * 16} y={y + dy} textAnchor={lado > 0 ? "start" : "end"} fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill="#1d7fe0">{texto}</text>}
  </g>
);

/** rede provisória (só guia: a rede de verdade é do lote D) */
const RedeGuia: React.FC<{ larg?: number; fundo?: number; op?: number }> = ({ larg = 360, fundo = 70, op = 0.55 }) => (
  <g opacity={op}>
    <path d={`M${-larg / 2} ${-fundo - 30} Q0 ${fundo + 30} ${larg / 2} ${-fundo - 30}`} fill="none" stroke="#1d7fe0" strokeWidth={4} strokeDasharray="12 10" />
    <path d={`M${-larg / 2} ${-fundo - 30} L${-larg / 2 - 30} ${-fundo - 120} M${larg / 2} ${-fundo - 30} L${larg / 2 + 30} ${-fundo - 120}`} stroke="#1d7fe0" strokeWidth={3} strokeDasharray="6 8" />
  </g>
);

/* ================================================================== MUQUE */
export const FolhaMuque: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, Partial<React.ComponentProps<typeof Muque>>][] = [
    ["feliz", "de boa", {}], ["ri", "rindo", {}], ["fala", "fala", { boca: 0.6 }], ["determinado", "focado", { chama: 1.3 }], ["maroto", "folgado", { oculos: true }],
    ["surpresa", "uau!", { maoE: [-70, -250], maoD: [70, -250] }], ["sono", "bocejo", { boca: 0.9, chama: 1 }], ["bravo", "bravo", { chama: 1.5 }], ["panico", "pânico", { chama: 0.3 }], ["triste", "apagado", { chama: 0 }],
  ];
  return (
    <FundoFolha cor="#fff2f0">
      <Cabecalho nome="MUQUE" cor={CORES_MUQUE[0][0]} papel="FIBRA DE MÚSCULO · o motor do corpo · gasta energia até parado" frase="“Tô deitado, mas o motor tá ligado.”" folha="ep. 02 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1220} chao={505} alturas={[[306 * 0.8, "bico 306"], [200 * 0.8, "olhos 200"], [157 * 0.8, "ombros 157"]]} />
      <Em x={140} y={505} s={0.8}><Globi expr="feliz" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={140} y={538} texto="Glóbi (escala)" tam={24} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={360 + i * 205} y={505} s={0.8}><Muque vira={v} a={a + i * 0.4} seed={0} /></Em>
          <Rotulo x={360 + i * 205} y={538} texto={t} tam={24} />
        </g>
      ))}
      <Secao x={44} y={588} texto="expressões (a chama acompanha o humor)" />
      {exprs.map(([e, t, extra], i) => {
        const x = 84 + i * 116, y = 800;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.47}><Muque expr={e} a={a + i * 0.7} sombra={false} pisca={0} {...extra} /></Em>
            <Rotulo x={x} y={y + 28} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={866} texto="poses do vídeo" />
      {/* rede */}
      <g transform="translate(190 1016)">
        <Em x={0} y={0} s={0.55}><RedeGuia /></Em>
        <Em x={0} y={0} s={0.55}><Muque rede oculos dorme a={a} /></Em>
        <Ancora x={0} y={0} texto="origem = fundo da rede" dy={30} />
      </g>
      <Rotulo x={190} y={1072} texto="rede (óculos + Zzz) · cena 3" tam={22} />
      <Em x={430} y={1040} s={0.48}><Muque forca={1} chama={1.5} a={a} oculos /></Em>
      <Rotulo x={430} y={1066} texto="fortão (forca 1, chama 1,5)" tam={22} />
      <Em x={630} y={1040} s={0.48}><Muque corre a={a + 0.15} /></Em>
      <Rotulo x={630} y={1066} texto="correndo (corre)" tam={22} />
      <Em x={790} y={1040} s={0.48}><Muque joinha expr="piscadinha" a={a} /></Em>
      <Rotulo x={790} y={1066} texto="joinha" tam={22} />
      {/* grupo */}
      {Array.from({ length: 8 }, (_, i) => (
        <Em key={i} x={930 + (i % 4) * 82 + (i >= 4 ? 40 : 0)} y={i >= 4 ? 1046 : 990} s={0.3}><Muque seed={i + 1} a={a + i * 0.37} vira={((i % 3) - 1) * 0.4} expr={(["feliz", "ri", "maroto", "determinado"] as Expr[])[i % 4]} /></Em>
      ))}
      <Rotulo x={1100} y={1072} texto="grupo de 8 (seed 1–8)" tam={22} />
      {/* coluna direita */}
      <Secao x={1270} y={174} texto="paleta" />
      <Paleta x={1270} y={222} col={2} cores={[["fibra", CORES_MUQUE[0][0]], ["sombra", CORES_MUQUE[0][1]], ["brilho", CORES_MUQUE[0][2]], ["estria", CORES_MUQUE[0][3]], ["chama", "#ff7a1f"], ["miolo da chama", "#ffc533"], ["gás (base)", "#5fb6ff"], ["faixa/munhequeira", "#fbf7f2"], ["bico (metal)", C.metal], ["linha", C.linha]]} />
      <Notas x={1262} y={548} w={630} titulo="regras do muque" linhas={[
        "corpo = FUSO (afina em cima e embaixo)", "estrias claras no comprimento, rosto livre", "CHAMA-PILOTO sempre no bico = motor ligado",
        "a chama fica VERTICAL (corpo inclina, ela não)", "faixa de suor + munhequeiras brancas", "grupo: seed muda tom e tamanho (±6%)",
      ]} />
      <Secao x={1270} y={890} texto="chama (prop chama)" />
      {[0, 0.12, 0.5, 1, 1.6].map((k, i) => (
        <g key={i}>
          <g transform={`translate(${1320 + i * 128} 1010)`}><ChamaPiloto k={k} a={a + i} tam={0.9} /></g>
          <rect x={1300 + i * 128} y={1012} width={40} height={10} rx={4} fill={C.metalS} stroke={C.linha} strokeWidth={3} />
          <Rotulo x={1320 + i * 128} y={1056} texto={["0 apagada", "0,12 pega", "0,5", "1 acesa", "1,6 forte"][i]} tam={22} />
        </g>
      ))}
    </FundoFolha>
  );
};

/** Mov: chama acendendo (0 → 1,4 com Brilhinho), rede respirando, corrida. Loop de 8 s. */
export const MovMuque: React.FC = () => {
  const a = useCurrentFrame() / 30;
  // painel 1: chama
  const tAcende = 1.2;
  const chama = a < tAcende ? 0 : a < 3.6 ? Math.min(1, mola(a, tAcende, 12, 6) * 1.0) : a < 6.6 ? lerp(1, 1.4, c01((a - 3.6) / 0.5)) : lerp(1.4, 0, c01((a - 6.6) / 0.8));
  const forca = a < 3.6 ? 0 : a < 6.6 ? acao(a, 3.8, 0, 1) : lerp(1, 0, c01((a - 6.6) / 0.4));
  const exprChama: Expr = a < tAcende ? "sono" : a < tAcende + 0.5 ? "surpresa" : forca > 0.5 ? "determinado" : "feliz";
  const sq1 = amassa(a, [tAcende], 0.12);
  // painel 2: rede (balança, respira)
  const bal = Math.sin(a * Math.PI * 2 / 4) * 3;
  // painel 3: corrida no lugar (chão rola)
  return (
    <AbsoluteFill style={{ background: "#fff2f0" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <text x={60} y={86} fontFamily={FONTE.titulo} fontSize={60} fill={CORES_MUQUE[0][0]} stroke={C.linha} strokeWidth={8} paintOrder="stroke">MUQUE · teste de movimento</text>
        {[0, 1, 2].map((i) => <rect key={i} x={30 + i * 630} y={130} width={600} height={900} rx={26} fill="#fff" stroke={C.linha} strokeWidth={4} opacity={0.9} />)}
        {/* 1 · chama */}
        <ellipse cx={330} cy={846} rx={250} ry={26} fill="#f6d0cc" />
        <Em x={330} y={840} s={1.3}><Muque chama={chama} a={a} expr={exprChama} forca={forca} s={sq1} boca={a > tAcende && a < tAcende + 0.5 ? 0.5 : 0} /></Em>
        <Brilhinho a={a} t={tAcende + 0.05} x={330} y={840 - 306 * 1.3 - 60} tam={0.8} />
        <text x={60} y={190} fontFamily={FONTE.mao} fontSize={38} fill={C.linha}>chama 0 → 1 (Brilhinho) → 1,4 forte</text>
        <text x={60} y={980} fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill={C.linhaLonge}>chama = {chama.toFixed(2)}</text>
        {/* 2 · rede */}
        <g transform={`translate(960 600) rotate(${bal.toFixed(2)} 0 -300)`}>
          <Em x={0} y={0} s={1.2}><RedeGuia op={0.5} /></Em>
          <Em x={0} y={0} s={1.2}><Muque rede oculos dorme a={a} s={[1, respira(a, 0, 0.03, 2.4)]} /></Em>
          <Ancora x={0} y={0} texto="origem" />
        </g>
        <text x={690} y={190} fontFamily={FONTE.mao} fontSize={38} fill={C.linha}>rede: respira + Zzz (chama segue acesa)</text>
        <text x={690} y={980} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linhaLonge}>rede tracejada = guia (a rede é do lote D)</text>
        {/* 3 · corrida */}
        <ellipse cx={1590} cy={846} rx={250} ry={26} fill="#f6d0cc" />
        {Array.from({ length: 6 }, (_, i) => {
          const x = 1380 + ((((i * 80 - a * 380) % 440) + 440) % 440);
          return <path key={i} d={`M${x} 870 l40 0`} stroke={C.linhaLonge} strokeWidth={5} strokeLinecap="round" opacity={0.5} />;
        })}
        <Em x={1590} y={840} s={1.3}><Muque corre a={a} suor /></Em>
        <text x={1320} y={190} fontFamily={FONTE.mao} fontSize={38} fill={C.linha}>corrida (corre, 2,4 passadas/s)</text>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== ESTRO e PROGE */
export const FolhaHormonios: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const KE = CORES_HORMONIO.estro, KP = CORES_HORMONIO.proge;
  const exprs: ["estro" | "proge", Expr, string, Partial<React.ComponentProps<typeof Hormonio>>][] = [
    ["estro", "maroto", "marota", {}], ["proge", "maroto", "marota", {}], ["estro", "ri", "rindo", {}], ["proge", "piscadinha", "piscadinha", {}],
    ["estro", "fala", "fala", { boca: 0.6 }], ["proge", "surpresa", "opa!", {}], ["estro", "determinado", "aumenta!", {}], ["proge", "feliz", "feliz", {}],
    ["estro", "bravo", "brava", {}], ["proge", "medo", "ops…", {}], ["estro", "nojo", "eca", {}], ["proge", "sono", "sono", {}],
  ];
  return (
    <FundoFolha cor="#fdf1fa">
      <Cabecalho nome="ESTRO & PROGE" cor={KE.cor} papel="HORMÔNIOS · gêmeas travessas · DJs da rádio do ciclo" frase="“Todo mês a gente troca a playlist.”" folha="ep. 02 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1250} chao={480} alturas={[[240, "bolinhas 240"], [190, "topo 190"], [122, "olhos 122"]]} />
      {[-0.6, 0, 0.6].map((v, i) => (
        <g key={`e${i}`}>
          <Em x={110 + i * 165} y={480}><Hormonio tipo="estro" vira={v} a={a + i * 0.3} pisca={0} /></Em>
          <Rotulo x={110 + i * 165} y={514} texto={["3/4 esq.", "ESTRO", "3/4 dir."][i]} tam={i === 1 ? 28 : 22} />
        </g>
      ))}
      <Em x={640} y={480}><Globi expr="surpresa" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={640} y={514} texto="Glóbi (escala)" tam={22} />
      {[-0.6, 0, 0.6].map((v, i) => (
        <g key={`p${i}`}>
          <Em x={850 + i * 165} y={480}><Hormonio tipo="proge" vira={v} a={a + i * 0.3 + 1} pisca={0} /></Em>
          <Rotulo x={850 + i * 165} y={514} texto={["3/4 esq.", "PROGE", "3/4 dir."][i]} tam={i === 1 ? 28 : 22} />
        </g>
      ))}
      <Secao x={44} y={566} texto="expressões" />
      {exprs.map(([t, e, r, extra], i) => {
        const x = 70 + i * 100, y = 770;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.62}><Hormonio tipo={t} expr={e} a={a + i} sombra={false} pisca={0} fones={i % 3 === 2 ? "pescoco" : "cabeca"} {...extra} /></Em>
            <Rotulo x={x} y={y + 28} texto={r} tam={20} />
          </g>
        );
      })}
      <Secao x={44} y={846} texto="poses do vídeo (cena 5)" />
      <Em x={110} y={1040} s={0.7}><Hormonio tipo="estro" fones="pescoco" estala={0.75} a={a} /></Em>
      <Rotulo x={110} y={1068} texto="estalo (estala 0,75)" tam={20} />
      <Em x={300} y={1040} s={0.7}><Hormonio tipo="proge" fones="pescoco" ponta a={a + 0.2} /></Em>
      <Rotulo x={300} y={1068} texto="ponta dos pés" tam={20} />
      {/* empurra fader (com guia do fader) */}
      <g transform="translate(500 1040) scale(0.7)">
        <path d={`M${maoEmpurra(-0.1)[0]} ${maoEmpurra(-0.1)[1]} L${maoEmpurra(1.08)[0]} ${maoEmpurra(1.08)[1] - 6}`} stroke={C.linha} strokeWidth={10} strokeLinecap="round" opacity={0.35} />
        <Hormonio tipo="estro" empurra={1} a={a} />
        <Ancora x={maoEmpurra(0)[0]} y={maoEmpurra(0)[1]} texto="k 0" />
        <Ancora x={maoEmpurra(1)[0]} y={maoEmpurra(1)[1]} texto="k 1" />
      </g>
      <Rotulo x={510} y={1068} texto="empurra fader (maoEmpurra)" tam={20} />
      <g transform="translate(730 1040) scale(0.7)">
        <circle cx={MAO_GIRA[0]} cy={MAO_GIRA[1] + 14} r={20} fill={C.borracha} stroke={C.linha} strokeWidth={4} opacity={0.5} />
        <Hormonio tipo="proge" gira={0.8} a={a} />
        <Ancora x={MAO_GIRA[0]} y={MAO_GIRA[1]} texto="MAO_GIRA" />
      </g>
      <Rotulo x={740} y={1068} texto="gira o knob (gira)" tam={20} />
      <Em x={930} y={1040} s={0.7}><Hormonio tipo="estro" danca a={a} /></Em>
      <Em x={1080} y={1040} s={0.7}><Hormonio tipo="proge" danca a={a + 0.5} /></Em>
      <Rotulo x={1005} y={1068} texto="dança (danca)" tam={20} />
      <Em x={1210} y={1040} s={0.7}><Hormonio tipo="proge" fones={false} expr="maroto" a={a} /></Em>
      <Rotulo x={1210} y={1068} texto="sem fone" tam={20} />
      {/* coluna direita: paleta + construção da molécula */}
      <Secao x={1330} y={174} texto="paleta" />
      <Paleta x={1330} y={222} col={2} cores={[["estro", KE.cor], ["estro sombra", KE.sombra], ["fone estro", KE.fone], ["proge", KP.cor], ["proge sombra", KP.sombra], ["fone proge", KP.fone], ["anel interno", KE.anel], ["arco do fone", C.borracha]]} />
      <Secao x={1330} y={500} texto="molécula (construção)" />
      <g transform="translate(1440 720)">
        {[[0, -76, 62, 6, 0, "C · cabeça"], [0, 0, 36, 6, 0, "B · barriga"], [-36, 22, 22, 6, 30, "A"], [36, 22, 22, 5, -54, "D (5 lados)"]].map(([x, y, r, n, rot, t], i) => (
          <g key={i}>
            <path d={anel(x as number, y as number, r as number, n as number, rot as number, 0.3)} fill="none" stroke={KE.sombra} strokeWidth={4} strokeDasharray="10 6" />
            <text x={(x as number) + (i === 2 ? -30 : i === 3 ? 30 : 70)} y={(y as number) + (i > 1 ? 10 : 6)} textAnchor={i === 2 ? "end" : "start"} fontFamily={FONTE.mao} fontSize={24} fill={C.linha}>{t as string}</text>
          </g>
        ))}
        <path d="M-26 -126 L-56 -160 M26 -126 L56 -160" stroke={KE.sombra} strokeWidth={4} />
        <circle cx={-56} cy={-166} r={10} fill="none" stroke={KE.sombra} strokeWidth={4} /><circle cx={56} cy={-166} r={10} fill="none" stroke={KE.sombra} strokeWidth={4} />
        <text x={84} y={-168} fontFamily={FONTE.mao} fontSize={24} fill={C.linha}>OH → antenas (Estro)</text>
        <text x={84} y={-136} fontFamily={FONTE.mao} fontSize={24} fill={C.linha}>=O → coque (Proge)</text>
      </g>
      <Notas x={1322} y={800} w={570} titulo="regras das gêmeas" linhas={[
        "4 anéis fundidos (esteroide fofo)", "espelhadas: pentágono D troca de lado", "fone de DJ: cabeça ou pescoço", "≈ 220 de altura (menores que o Glóbi)", "expressão-base: MAROTA",
      ]} />
    </FundoFolha>
  );
};

/** Mov: ponta dos pés, estalo, empurrar fader (+ girar knob), dança. Loop de 8 s. */
export const MovHormonios: React.FC = () => {
  const a = useCurrentFrame() / 30;
  // ponta: atravessa o painel
  const xP = 330 + ((a / 8) * 560);
  // estalo: a cada 1,6 s
  const e = (a % 1.6) / 1.6;
  // fader: empurra em 1,4 s (ação com antecipação e passa do ponto), segura, volta em 6 s
  const kF = a < 6 ? acao(a, 1.4, 0, 1, { prep: 0.35, recuo: 0.12, sobra: 0.1 }) + (a > 1.55 && a < 2.4 ? Math.sin(a * 60) * 0.025 * (2.4 - a) : 0) : ir(a, 6, 6.8, 1, 0);
  const kG = 0.5 + 0.5 * Math.sin(a * 1.6);
  const fader = (k: number) => maoEmpurra(k);
  const painel = (x: number, y: number, t: string) => (
    <g>
      <rect x={x} y={y} width={920} height={450} rx={26} fill="#fff" stroke={C.linha} strokeWidth={4} opacity={0.9} />
      <text x={x + 26} y={y + 52} fontFamily={FONTE.mao} fontSize={36} fill={C.linha}>{t}</text>
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#fdf1fa" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <text x={60} y={76} fontFamily={FONTE.titulo} fontSize={56} fill={CORES_HORMONIO.estro.cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">ESTRO & PROGE · teste de movimento</text>
        {painel(30, 110, "ponta dos pés (ponta)")}
        {painel(970, 110, "estalo de dedos (estala 0→1)")}
        {painel(30, 590, "empurra o fader FOME · gira o knob ÁGUA")}
        {painel(970, 590, "dança (danca)")}
        {/* ponta */}
        <Em x={xP} y={530} s={1.1}><Hormonio tipo="proge" fones="pescoco" ponta a={a} /></Em>
        <Em x={xP - 180} y={530} s={1.1}><Hormonio tipo="estro" fones="pescoco" ponta a={a + 0.4} /></Em>
        {/* estalo */}
        <Em x={1290} y={530} s={1.1}><Hormonio tipo="estro" fones="pescoco" estala={e} a={a} /></Em>
        <Em x={1600} y={530} s={1.1}><Hormonio tipo="proge" fones="pescoco" estala={((a + 0.8) % 1.6) / 1.6} a={a} /></Em>
        {/* fader + knob (guias: a mesa de som de verdade é de outro lote) */}
        <g transform="translate(280 1012) scale(1.1)">
          <Hormonio tipo="estro" empurra={kF} a={a} objD={<rect x={-16} y={-7} width={32} height={14} rx={4} fill={C.verm} stroke={C.linha} strokeWidth={3} />} />
          <path d={`M${fader(0)[0]} ${fader(0)[1] + 12} L${fader(1)[0]} ${fader(1)[1] - 12}`} stroke="#1d7fe0" strokeWidth={4} strokeLinecap="round" strokeDasharray="6 7" />
          <text x={fader(0)[0] + 24} y={fader(0)[1] + 8} fontFamily={FONTE.mao} fontSize={26} fill="#1d7fe0">FOME (guia do fader)</text>
        </g>
        <g transform="translate(700 1012) scale(1.1)">
          <circle cx={MAO_GIRA[0]} cy={MAO_GIRA[1] + 14} r={20} fill={C.borracha} stroke={C.linha} strokeWidth={4} />
          <path d={`M${MAO_GIRA[0]} ${MAO_GIRA[1] + 14} l${Math.cos(((-90 + lerp(-70, 70, kG)) * Math.PI) / 180) * 18} ${Math.sin(((-90 + lerp(-70, 70, kG)) * Math.PI) / 180) * 18}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
          <Hormonio tipo="proge" gira={kG} a={a} />
          <text x={100} y={-70} fontFamily={FONTE.mao} fontSize={26} fill="#1d7fe0">ÁGUA</text>
        </g>
        {/* dança */}
        <Em x={1290} y={1012} s={1.1}><Hormonio tipo="estro" danca a={a} /></Em>
        <Em x={1600} y={1012} s={1.1}><Hormonio tipo="proge" danca a={a + 0.5} /></Em>
      </svg>
    </AbsoluteFill>
  );
};

/* ================================================================== ADIPA */
export const FolhaAdipa: React.FC = () => {
  const a = A0 + useCurrentFrame() / 30;
  const exprs: [Expr, string, Partial<React.ComponentProps<typeof Adipa>>][] = [
    ["feliz", "fofa", {}], ["ri", "rindo", {}], ["fala", "fala", { boca: 0.6 }], ["determinado", "de guarda", { oculos: true }], ["maroto", "de olho", { oculos: true }],
    ["surpresa", "opa!", {}], ["bravo", "aqui não!", {}], ["triste", "triste", {}], ["medo", "medo", {}], ["piscadinha", "piscadinha", {}],
  ];
  const K = CORES_ADIPA[0];
  return (
    <FundoFolha cor="#fffaf0">
      <Cabecalho nome="ADIPA" cor={K[1]} papel="GORDURA ESSENCIAL · segurança fofa · está ali de propósito" frase="“Daqui ninguém me tira. Sou de fábrica.”" folha="ep. 02 · folha de modelo" />
      <Secao x={44} y={174} texto="giro + escala" />
      <GuiaAltura x0={40} x1={1240} chao={490} alturas={[[232 * 0.9, "topo 232"], [156 * 0.9, "olhos 156"], [90 * 0.9, "selo 90"]]} />
      <Em x={140} y={490} s={0.9}><Globi expr="feliz" pisca={0} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
      <Rotulo x={140} y={526} texto="Glóbi (escala)" tam={24} />
      {giro5.map(([v, t], i) => (
        <g key={i}>
          <Em x={370 + i * 200} y={490} s={0.9}><Adipa vira={v} a={a + i * 0.3} pisca={0} oculos={i === 4} /></Em>
          <Rotulo x={370 + i * 200} y={526} texto={i === 4 ? "+ óculos" : t} tam={24} />
        </g>
      ))}
      <Secao x={44} y={576} texto="expressões" />
      {exprs.map(([e, t, extra], i) => {
        const x = 84 + i * 116, y = 776;
        return (
          <g key={i}>
            <Em x={x} y={y} s={0.56}><Adipa expr={e} a={a + i * 0.6} sombra={false} pisca={0} {...extra} /></Em>
            <Rotulo x={x} y={y + 28} texto={t} tam={22} />
          </g>
        );
      })}
      <Secao x={44} y={846} texto="poses do vídeo (cena 5)" />
      <Em x={110} y={1040} s={0.62}><Adipa continencia={1} oculos a={a} /></Em>
      <Rotulo x={110} y={1066} texto="continência" tam={22} />
      <Em x={290} y={1040} s={0.62}><Adipa abraco={0.5} a={a} /></Em>
      <Rotulo x={290} y={1066} texto="abraço 0,5 (abre)" tam={22} />
      <Em x={460} y={1040} s={0.62}><Adipa aperta={0.8} a={a} expr="ri" /></Em>
      <Rotulo x={460} y={1066} texto="aperta (squash)" tam={22} />
      {/* corrente de abraço */}
      <g transform="translate(560 1040) scale(0.5)">
        {[0, 1, 2].map((i) => <Em key={i} x={i * ESPACO_ABRACO + 110} y={0}><Adipa abraco={1} seed={i + 1} oculos={i === 1} a={a + i} /></Em>)}
      </g>
      <Rotulo x={730} y={1066} texto={`corrente de abraço (passo ${ESPACO_ABRACO})`} tam={22} />
      {/* ponte */}
      <g transform="translate(910 1040) scale(0.5)">
        {[0, 1, 2].map((i) => <Em key={i} x={i * ESPACO_PONTE + 110} y={0}><Adipa ponte seed={i + 4} a={a + i} /></Em>)}
        <Ancora x={110 + ADIPA.maoPonteD[0]} y={ADIPA.maoPonteD[1]} />
      </g>
      <Rotulo x={1080} y={1066} texto={`de mãos dadas (passo ${ESPACO_PONTE})`} tam={22} />
      {/* coluna direita */}
      <Secao x={1290} y={174} texto="paleta" />
      <Paleta x={1290} y={222} col={2} cores={[["manteiga", K[0]], ["sombra", K[1]], ["brilho gelatina", K[2]], ["gota de óleo", K[3]], ["selo", "#ffb627"], ["fita do selo", "#e8424f"], ["óculos/ponto", "#1e2230"], ["sapato", "#2f2a36"]]} />
      <Notas x={1282} y={486} w={610} titulo="regras da adipa" linhas={[
        "pera gordinha GELATINOSA (treme de leve)", "gota de óleo grande na barriga + 2 menores", "bochechas grandes, sempre fofa",
        "segurança: óculos redondinho + ponto de rádio", "selo DE FÁBRICA no peito (sempre visível)", "fila: seed varia tom/tamanho (±4%)",
      ]} />
      <Secao x={1290} y={846} texto="selo (close)" />
      <g transform="translate(1440 935)"><SeloFabrica tam={2.1} /></g>
      <Em x={1700} y={1046} s={0.62}><Adipa oculos expr="determinado" a={a} vira={-0.3} /></Em>
    </FundoFolha>
  );
};

/** Mov: fila entrando (andando), continência com Brilhinho no selo, corrente de abraço em cascata. Loop de 8 s. */
export const MovAdipa: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const N = 6, chao = 640, E = 1.3, x0 = 960 / E - ((N - 1) * ESPACO_ABRACO) / 2;
  const tChega = 2.7;
  const chefe = 2;
  const tCont = 3.3;
  const fade = 1 - c01((a - 7.55) / 0.4);
  return (
    <AbsoluteFill style={{ background: "#fffaf0" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <text x={60} y={86} fontFamily={FONTE.titulo} fontSize={60} fill={CORES_ADIPA[0][1]} stroke={C.linha} strokeWidth={8} paintOrder="stroke">ADIPA · teste de movimento</text>
        <text x={60} y={146} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{a < tChega ? "fila chegando (passo)" : a < 4.6 ? "continência + Brilhinho no selo" : "corrente de abraço (cascata)"}</text>
        <ellipse cx={960} cy={chao * E + 6} rx={880} ry={44} fill="#f7e6c4" />
        <g opacity={fade} transform={`scale(${E})`}>
          {Array.from({ length: N }, (_, i) => {
            const xf = x0 + i * ESPACO_ABRACO;
            // chegada: todas andam juntas da esquerda, cada uma para no seu lugar
            const dist = 1500;
            const k = c01(a / tChega);
            const x = xf - dist * (1 - Math.min(1, k * (1 + i * 0.1)));
            const andando = k * (1 + i * 0.1) < 1;
            const passo = andando ? Math.sin(a * Math.PI * 2 * 1.6 + i) : 0;
            const yb = andando ? -Math.abs(Math.cos(a * Math.PI * 2 * 1.6 + i)) * 10 : 0;
            const parou = tChega / (1 + i * 0.1);
            const sq = amassa(a, [parou], 0.14);
            const cont = i === chefe ? (a < 4.6 ? acao(a, tCont, 0, 1) : ir(a, 4.6, 4.9, 1, 0)) : 0;
            const tAbr = 5.0 + Math.abs(i - (N - 1) / 2) * 0.18;
            const abr = a < tAbr ? 0 : ir(a, tAbr, tAbr + 0.4, 0, 0.5) + ir(a, tAbr + 0.45, tAbr + 0.8, 0, 0.5);
            const balanca = a > 6.2 ? Math.sin((a - 6.2) * 4) * 3 : 0;
            return (
              <Em key={i} x={x} y={chao + yb}>
                <Adipa seed={i === chefe ? 0 : i + 1} a={a} passo={passo} s={sq} continencia={cont} abraco={abr} oculos={i % 2 === 0} incl={andando ? 4 : balanca}
                  expr={cont > 0.5 ? "determinado" : abr > 0.8 ? "ri" : "feliz"} />
              </Em>
            );
          })}
          <Brilhinho a={a} t={tCont + 0.15} x={x0 + chefe * ESPACO_ABRACO + ADIPA.selo[0]} y={chao + ADIPA.selo[1]} tam={0.8} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

