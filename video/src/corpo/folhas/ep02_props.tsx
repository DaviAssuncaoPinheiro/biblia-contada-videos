// FOLHAS DOS OBJETOS NOVOS do EP. 02 (lote D): estados 0 / 0,5 / 1 lado a lado + teste de movimento (MovProps, 8 s).
// Ids registrados em registroEp02D.tsx: FolhaObjetos1…4 e MovObjetos (FolhaProps2 já existe no ep. 01).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, FONTE, c01, entrada, ir, lerp, mola, tremor, useUid } from "../base";
import { Cabecalho, FundoFolha, Notas, Rotulo, Secao } from "../folha";
import { Estrela, Faiscas, Brilhinho } from "../fx";
import { Globi } from "../personagens/globi";
import {
  BotaoCalca, CartaMini, CartaNum, Fornalhinha, Garfada, IconeCalendario, IconeChama, IconePrato, IconeRegua, MedidorKcal,
  PlacaPergunta, PratoCheio, RachaduraTela, Rede, SinalDiferente, redeAncora, CP2,
} from "../props2";
import {
  Almofada, BalancaBanheiro, BalancaPrato, BalaoAgua, BalaoRonco, Celular, CEL_TELA, ControleRemoto, FitaAltura, Halter, LetreiroLED,
  NuvemChuva, Planta, PratoDespeja, RiscoCaneta, Selo, Tanque, TANQUE_BOCAL,
} from "../props2b";

const tempo = () => useCurrentFrame() / 30 + 1.2;

/** Glóbi de referência de escala (pés em x,y) */
const RefGlobi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g>
    <Em x={x} y={y} s={s}><Globi expr="feliz" maoE={[-120, -60]} maoD={[120, -60]} /></Em>
    <Rotulo x={x} y={y + 34} texto={`Glóbi (escala ${s})`} tam={22} />
  </g>
);

/** miniatura do vídeo na tela do celular */
const TelaVideo: React.FC = () => (
  <g>
    <rect x={-CEL_TELA.w / 2} y={-CEL_TELA.h / 2} width={CEL_TELA.w} height={CEL_TELA.h} fill="#2a1420" />
    <rect x={-CEL_TELA.w / 2} y={-40} width={CEL_TELA.w} height={80} fill="#ffe6c2" />
    <circle cx={0} cy={0} r={18} fill="#fff" stroke={C.linha} strokeWidth={3} />
    <path d="M-5 -9 L10 0 L-5 9 Z" fill={C.globi} />
    {["POR QUE", "ELE NÃO", "ENGORDA?"].map((t, i) => <text key={i} x={0} y={-96 + i * 20} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={19} fill={i === 1 ? C.verm : "#fff"}>{t}</text>)}
    <rect x={-50} y={70} width={100} height={6} rx={3} fill="#5a3a4a" /><rect x={-50} y={70} width={44} height={6} rx={3} fill={C.verm} />
  </g>
);

/* ------------------------------------------------------------------ FOLHA 1: mesa, gancho e palco */
export const FolhaProps1: React.FC = () => {
  const a = tempo();
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.02 · mesa, gancho e palco · tudo novo" frase="o botão que estoura no gancho volta no fim" cor={CP2.azulC} folha="folha 1/4" />
      <Secao x={44} y={170} texto="prato cheio · come 0 → 0,5 → 1" />
      {[0, 0.5, 1].map((c, i) => (
        <g key={i}>
          <Em x={170 + i * 300} y={440}><PratoCheio come={c} vapor={1} a={a + i} /></Em>
          <Rotulo x={170 + i * 300} y={530} texto={["montanha + vapor", "comendo (ovo e bife já foram)", "raspado · migalhas"][i]} tam={24} />
        </g>
      ))}
      <Em x={1010} y={440}><PratoCheio pequeno vapor={0.6} a={a} /></Em>
      <Rotulo x={1010} y={530} texto="pequeno (dela)" tam={24} />
      <Em x={1165} y={470} rot={12}><Garfada a={a} /></Em>
      <Rotulo x={1165} y={530} texto="garfada" tam={24} />
      <RefGlobi x={1340} y={500} s={0.95} />
      <Secao x={1480} y={170} texto="botão da calça" />
      {[[0, 0, 0], [40, 55, 0], [200, 0, 1]].map(([g, v, m], i) => (
        <g key={i}>
          <Em x={1530 + i * 130} y={290} s={1.05}><BotaoCalca gira={g} vira={v} motion={m} dir={-30} a={a} /></Em>
          <Rotulo x={1530 + i * 130} y={380} texto={["frente", "vira 55°", "motion 1"][i]} tam={22} />
        </g>
      ))}
      <Notas x={1470} y={410} w={420} titulo="botão" linhas={["latão, estrela genérica (sem marca)", "reflexo fixo, relevo gira", "fiapo de jeans rasgado"]} />

      <Secao x={44} y={610} texto="fornalhinha · fogo / esforço" />
      {[[0.05, 0, "sono"], [0.6, 0, "neutro"], [1, 1, "determinado"]].map(([f, e, ex], i) => (
        <g key={i}>
          <Em x={150 + i * 240} y={1000} s={0.82}><Fornalhinha fogo={f as number} esforco={e as number} expr={ex as any} a={a + i * 0.4} rotulo={i === 2 ? "METABOLISMO DELA" : "METABOLISMO"} /></Em>
          <Rotulo x={150 + i * 240} y={1040} texto={["brasinha", "fogo médio", "fogo 1 + esforço 1"][i]} tam={24} />
        </g>
      ))}
      <Secao x={760} y={610} texto="placa · racha / cai" />
      {[[0, 0], [0.5, 0], [1, 0.35]].map(([r, c], i) => (
        <g key={i}>
          <Em x={870 + i * 230} y={790} s={0.48}><PlacaPergunta racha={r} cai={c} a={a} /></Em>
          <Rotulo x={870 + i * 230} y={1000} texto={["inteira (balança)", "racha 0,5", "rachou e cai"][i]} tam={24} />
        </g>
      ))}
      <Secao x={1520} y={610} texto="sinal ≠ (gira em Y)" />
      {[0, 55].map((r, i) => (
        <g key={i}>
          <Em x={1600 + i * 190} y={740} s={0.55}><SinalDiferente rot={r} /></Em>
          <Rotulo x={1600 + i * 190} y={850} texto={`rot ${r}°`} tam={22} />
        </g>
      ))}
      <g>
        <rect x={1500} y={870} width={384} height={190} rx={12} fill="#2b1a30" stroke={C.linha} strokeWidth={4} />
        <clipPath id="clipRach"><rect x={1500} y={870} width={384} height={190} rx={12} /></clipPath>
        <g clipPath="url(#clipRach)"><g transform="translate(1500 870) scale(0.2)">
          <RachaduraTela x={960} y={500} abre={1} tam={1} />
        </g></g>
        <text x={1692} y={1050} textAnchor="middle" fontFamily={FONTE.mao} fontSize={22} fill="#fff">rachadura de tela (miniatura 20%)</text>
      </g>
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA 2: cartas, selos, casa de máquinas */
export const FolhaProps2: React.FC = () => {
  const a = tempo();
  const cartas: { p: any; r: string }[] = [
    { p: { num: 1 }, r: "verso 1" },
    { p: { num: 2, vira: 0.35 }, r: "vira 0,35" },
    { p: { num: 1, vira: 1 }, r: "frente 1" },
    { p: { num: 2, vira: 1 }, r: "frente 2" },
    { p: { num: 3, vira: 1 }, r: "frente 3" },
    { p: { num: 3, cadeado: 0.4 }, r: "corrente 0,4" },
    { p: { num: 3, cadeado: 1 }, r: "cadeado 1" },
    { p: { num: 3, cadeado: 1, explode: 0.3 }, r: "explode 0,3" },
    { p: { num: 1, vira: 1, brilha: 1 }, r: "brilha" },
    { p: { num: 2, vira: 1, cadeado: 1, cinza: 1 }, r: "cinza (fixo)" },
  ];
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.02 · cartas, selos e casa de máquinas" frase="a carta 3 abre o laço e o cadeado explode em 41 s" cor={CP2.rosaC} folha="folha 2/4" />
      <Secao x={44} y={170} texto="carta com número · vira / cadeado / explode / brilha / cinza" />
      {cartas.map((c, i) => (
        <g key={i}>
          <Em x={120 + i * 172} y={360} s={0.6}><CartaNum {...c.p} a={a} /></Em>
          <Rotulo x={120 + i * 172} y={510} texto={c.r} tam={24} />
        </g>
      ))}
      <Secao x={44} y={580} texto="carta mini (hud)" />
      {[[0, 0], [1, 0], [0, 1]].map(([at, fe], i) => (
        <g key={i}>
          <Em x={90} y={660 + i * 100}><CartaMini num={i + 1} ativo={at} feito={fe} a={a} /></Em>
          <text x={330} y={670 + i * 100} fontFamily={FONTE.mao} fontSize={22} fill={C.linhaLonge}>{["inativa", "ativa", "feita"][i]}</text>
        </g>
      ))}
      <Secao x={430} y={580} texto="selo · bate 0,25 / 0,6 / 1 + variações" />
      {[0.38, 0.6, 1].map((b, i) => (
        <g key={i}>
          <Em x={540 + i * 200} y={720} s={0.66}><Selo bate={b} a={a} texto="MAIS MÚSCULO" icone="chama" cor={CP2.laranjaC} /></Em>
        </g>
      ))}
      <Em x={1120} y={710} s={0.68}><Selo texto="PRATO ≠ PORÇÃO" icone="prato" cor={CP2.azulC} rot={6} /></Em>
      <Em x={1320} y={710} s={0.68}><Selo texto="HORMÔNIOS DO MÊS" texto2="TODO MÊS" icone="calendario" cor={CP2.rosaC} a={a} /></Em>
      <Rotulo x={720} y={830} texto="estampando: cai → amassa → assenta" tam={24} />
      <Secao x={430} y={880} texto="ícones" />
      {[<IconeChama a={a} />, <IconePrato />, <IconeCalendario gira={a * 30} />, <IconeRegua />].map((ic, i) => (
        <g key={i}>
          <Em x={540 + i * 200} y={970} s={0.8}>{ic}</Em>
        </g>
      ))}
      <Secao x={1460} y={580} texto="rede · medidor de kcal" />
      <Em x={1660} y={640} s={0.8}>
        <Rede a={a} balanca={1} />
        <circle cx={redeAncora(1, a)[0]} cy={redeAncora(1, a)[1]} r={9} fill={C.verm} stroke={C.linha} strokeWidth={3} />
      </Em>
      <text x={1800} y={760} fontFamily={FONTE.mao} fontSize={22} fill={C.verm}>● quadril</text>
      {[[0.1, 128], [0.55, 1287.4], [0.95, 2843.6]].map(([g, v], i) => (
        <g key={i}>
          <Em x={1520 + i * 150} y={940} s={0.58}><MedidorKcal gira={g} valor={v} a={a} /></Em>
        </g>
      ))}
      <Rotulo x={1670} y={1050} texto="gira 0,1 / 0,55 / 0,95 · rolinho rola o último dígito" tam={22} />
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA 3: tanques e balanças */
export const FolhaProps3: React.FC = () => {
  const a = tempo();
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.02 · tamanho: tanques e balanças" frase="mesmo prato: o dele enche 1/3, o dela quase transborda" cor={CP2.ambarS} folha="folha 3/4" />
      <Secao x={44} y={170} texto="tanque · nível 0 / 0,5 / 1 + transborda" />
      {[[0.05, 0, 0, "sono"], [0.33, 0, 0, "neutro"], [0.97, 1, 1, "surpresa"]].map(([nv, tb, tp, ex], i) => (
        <g key={i}>
          <Em x={150 + i * 250} y={540} s={0.78}><Tanque nivel={nv as number} transborda={tb as number} tampa={tp as number} expr={ex as any} a={a} rotulo={["ELE", "ELE", "ELA"][i]} cor={i === 2 ? "#ff8f7a" : undefined} /></Em>
          <Rotulo x={150 + i * 250} y={580} texto={["vazio", "1/3", "quase cheio + transborda"][i]} tam={24} />
        </g>
      ))}
      <Em x={860} y={540} s={0.78}><Tanque nivel={0.6} suga={1} tam={0.75} expr="maroto" a={a} /></Em>
      <Rotulo x={860} y={580} texto="tam 0,75 · suga" tam={24} />
      <Secao x={1040} y={170} texto="prato despeja" />
      {[0.15, 0.45, 0.9].map((d, i) => (
        <g key={i}>
          <Em x={1170 + i * 220} y={300} s={0.72}><PratoDespeja despeja={d} a={a} queda={220} /></Em>
          <Rotulo x={1120 + i * 220} y={500} texto={`despeja ${d}`} tam={24} />
        </g>
      ))}
      <RefGlobi x={1810} y={540} s={0.9} />

      <Secao x={44} y={640} texto="balança de prato · afunda 0 / 0,5 / 1" />
      {[0, 0.5, 1].map((f, i) => (
        <g key={i}>
          <Em x={140 + i * 220} y={1010} s={0.9}><BalancaPrato afunda={f} a={a} tam={i === 2 ? 0.8 : 1}><g transform="scale(0.5)"><PratoCheio /></g></BalancaPrato></Em>
          <Rotulo x={140 + i * 220} y={1045} texto={["vazia", "0,5", "1 (pequena)"][i]} tam={24} />
        </g>
      ))}
      <Secao x={720} y={640} texto="fita de altura" />
      {[0.5, 1].map((s, i) => (
        <g key={i}>
          <Em x={790 + i * 180} y={1020}><FitaAltura sobe={s} alt={330} larg={110} marcas={s === 1 ? [{ h: 300, texto: "ELE", cor: C.azul }, { h: 268, texto: "ELA", cor: CP2.rosaC }] : []} /></Em>
        </g>
      ))}
      <Secao x={1120} y={640} texto="balança de banheiro · balão d'água" />
      {[[0, 0], [1, 0], [0, 1]].map(([p, ab], i) => (
        <g key={i}>
          <Em x={1220 + i * 250} y={800} s={0.68}><BalancaBanheiro pisca={p} abre={ab} a={0.1} /></Em>
          <Rotulo x={1220 + i * 250} y={830} texto={["normal", "pisca vermelho", "abre portinhola"][i]} tam={22} />
        </g>
      ))}
      {[[0.35, 0, 0], [1, 1, 0], [1, 0, 0.35]].map(([en, fl, es], i) => (
        <g key={i}>
          <Em x={1220 + i * 250} y={940} s={0.8}><BalaoAgua enche={en} flutua={fl} estoura={es} a={a} expr={i === 1 ? "ri" : "feliz"} /></Em>
          <Rotulo x={1220 + i * 250} y={1052} texto={["enchendo", "cheio · flutua", "estoura 0,35"][i]} tam={22} />
        </g>
      ))}
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ FOLHA 4: hormônios, sala, resumo */
export const FolhaProps4: React.FC = () => {
  const a = tempo();
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.02 · hormônios, sala e envio" frase="não é defeito. é projeto." cor="#5a2d6e" folha="folha 4/4" />
      <Secao x={44} y={170} texto="planta azul · abre 0,35 / 0,7 / 1" />
      {[0.35, 0.7, 1].map((ab, i) => (
        <g key={i}><Em x={160 + i * 270} y={215} s={0.42}><Planta abre={ab} pontos={i === 2 ? 1 : 0} a={a} /></Em></g>
      ))}
      <Secao x={880} y={170} texto="risco de caneta" />
      {[0.3, 0.6, 1].map((p, i) => (
        <g key={i}>
          <text x={1010} y={270 + i * 95} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={70} fill="#fff" stroke={C.linha} strokeWidth={9} paintOrder="stroke">DEFEITO</text>
          <g transform={`translate(1010 ${246 + i * 95})`}><RiscoCaneta prog={p} w={260} /></g>
        </g>
      ))}
      <Secao x={1220} y={170} texto="letreiro de led" />
      {[[0, false], [1, true], [1, false]].map(([ac, pi], i) => (
        <g key={i}><Em x={1530} y={260 + i * 125} s={0.42}><LetreiroLED aceso={ac as number} pisca={pi as boolean} a={a} /></Em></g>
      ))}

      <Secao x={44} y={620} texto="balão-ronco" />
      {[0.25, 0.6, 1.3].map((s, i) => (
        <g key={i}><Em x={60 + i * 200} y={940} s={0.5}><BalaoRonco a={s} t={0} /></Em></g>
      ))}
      <Secao x={660} y={620} texto="halter · celular · controle" />
      <Em x={800} y={720} s={0.8}><Halter /></Em>
      <Em x={760} y={920} s={0.7}><Celular tela={<TelaVideo />} /></Em>
      <Em x={920} y={950} s={0.7}><Celular tela={<TelaVideo />} gira={-25} deitado={0.7} /></Em>
      <Em x={1060} y={900} s={0.7}><ControleRemoto aperta={0} /></Em>
      <Em x={1140} y={900} s={0.7}><ControleRemoto aperta={1} /></Em>
      <Secao x={1240} y={620} texto="almofada · nuvenzinha" />
      {[0, 0.5, 1].map((m, i) => <g key={i}><Em x={1310 + i * 170} y={740} s={0.65}><Almofada amassa={m} a={a} /></Em></g>)}
      {[0, 0.35].map((s, i) => <g key={i}><Em x={1340 + i * 300} y={870} s={0.75}><NuvemChuva sopra={s} a={a} /></Em></g>)}
      <Rotulo x={1480} y={1050} texto="chove · soprada" tam={22} />
    </FundoFolha>
  );
};

/* ------------------------------------------------------------------ MOV: 8 s */
const Painel: React.FC<{ x: number; y: number; w?: number; h?: number; titulo: string; fundo?: string; children: React.ReactNode }> = ({ x, y, w = 470, h = 520, titulo, fundo = "#ffe9ee", children }) => {
  const id = useUid("pn");
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><rect width={w} height={h} rx={16} /></clipPath>
      <g clipPath={`url(#${id})`}><rect width={w} height={h} fill={fundo} />{children}</g>
      <rect width={w} height={h} rx={16} fill="none" stroke={C.linha} strokeWidth={4} />
      <text x={14} y={h - 14} fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill="#fff" stroke={C.linha} strokeWidth={5} paintOrder="stroke">{titulo}</text>
    </g>
  );
};

export const MovProps: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  // CARTA: corrente/cadeado 0,3→1,6 · treme · explode 2,6 · vira 3,4 · brilha 4,0
  const cad = ir(a, 0.3, 1.7, 0, 1, (x) => x), tremeC = a > 2.0 && a < 2.6 ? Math.sin(a * 70) * 5 : 0;
  const expl = ir(a, 2.6, 3.4, 0, 1, (x) => x), vira = ir(a, 3.5, 4.0, 0, 1), brilha = ir(a, 4.0, 4.4, 0, 1);
  // BOTÃO em arco até a "câmera"
  const ciclo = a % 4, pB = c01((ciclo - 0.4) / 1.1);
  const bx = lerp(90, 240, pB), by = lerp(420, 220, pB) - 160 * Math.sin(Math.PI * pB * 0.8), bs = lerp(0.6, 5, entrada(pB));
  const hit = 0.4 + 1.1;
  // TANQUE enchendo
  const desp = ir(a, 0.8, 5.0, 0, 1, (x) => x), nivel = ir(a, 1.6, 5.2, 0.08, 0.97), transb = ir(a, 5.2, 6.6, 0, 1, (x) => x);
  // BALANÇA
  const caiP = c01((a - 1.2) / 0.35), pratoY = lerp(-420, 0, entrada(caiP)), afunda = a < 1.55 ? 0 : 0.9 * mola(a, 1.55, 10, 5);
  // BALÃO
  const enche = a < 1 ? 0 : mola(a, 1, 8, 4.5), estoura = ir(a, 5.4, 6.6, 0, 1, (x) => x);
  // PLANTA
  const abre = ir(a, 0.5, 2.4, 0, 1), pontos = ir(a, 2.6, 3.8, 0, 1, (x) => x), risco = ir(a, 4.2, 4.9, 0, 1, (x) => x);
  const [tx, ty] = tremor(a, [2.6, 1.55], 10, 0.35);
  return (
    <AbsoluteFill style={{ background: "#2a1420" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <DefsCorpo />
        <Painel x={10} y={10} titulo="carta 3: cadeado → explode → vira → brilha" fundo="#3a1d4f">
          <g transform={`translate(${235 + tx + tremeC} ${260 + ty})`}>
            <CartaNum num={3} cadeado={cad} explode={expl} vira={vira} brilha={brilha} a={a} />
          </g>
          <Faiscas a={a} t={2.6} x={235} y={290} n={20} abre={300} />
          <Estrela a={a} t={2.6} x={235} y={290} r={160} quadros={3} />
          <Brilhinho a={a} t={4.1} x={330} y={140} />
        </Painel>
        <Painel x={490} y={10} titulo="botão estoura e vem pra câmera" fundo="#ffd9e3">
          {ciclo > 0.4 && ciclo < hit && <Em x={bx} y={by} s={bs}><BotaoCalca gira={ciclo * 1100} motion={1} dir={-20} a={a} /></Em>}
          {ciclo >= hit && ciclo < hit + 1.2 && <g transform="translate(0 0) scale(0.245)"><rect width={1920} height={2120} fill={CP2.latao} opacity={0.0} /><RachaduraTela x={960} y={1060} abre={c01((ciclo - hit) / 0.12)} some={c01((ciclo - hit - 0.7) / 0.5)} tam={1.2} /></g>}
          {ciclo >= hit && ciclo < hit + 0.15 && <Estrela a={ciclo} t={hit} x={235} y={260} r={180} />}
        </Painel>
        <Painel x={970} y={10} titulo="prato despeja · tanque enche e transborda" fundo="#fff1dc">
          <Em x={250} y={490} s={0.82}><Tanque nivel={nivel} ponteiro={nivel} tampa={ir(a, 0.4, 0.8, 0, 1)} transborda={transb} a={a} expr={nivel > 0.85 ? "surpresa" : "feliz"} cor="#ff8f7a" rotulo="ELA" /></Em>
          <Em x={250 + TANQUE_BOCAL[0] * 0.82 + 2} y={490 + TANQUE_BOCAL[1] * 0.82 - 95} s={0.62}><PratoDespeja despeja={desp} a={a} queda={95 / 0.62} /></Em>
        </Painel>
        <Painel x={1450} y={10} titulo="balança de prato afunda" fundo="#e3f7f1">
          <Em x={235} y={470} s={1.1}>
            <BalancaPrato afunda={afunda} tam={0.9} a={a}>
              <g transform={`translate(0 ${pratoY}) scale(0.55)`}><PratoCheio vapor={1} a={a} /></g>
            </BalancaPrato>
          </Em>
        </Painel>
        <Painel x={10} y={550} titulo="balão d'água enche, flutua e estoura" fundo="#dff2ff">
          <Em x={235} y={280}><BalaoAgua enche={enche} flutua={a > 2 ? 1 : 0} estoura={estoura} a={a} expr={a > 4.8 ? "medo" : "ri"} /></Em>
        </Painel>
        <Painel x={490} y={550} titulo="planta desenrola · pontos · risco" fundo="#1d3550">
          <Em x={235} y={20} s={0.6}><Planta abre={abre} pontos={pontos} a={a} /></Em>
          {a > 4.0 && (
            <g transform="translate(235 420)">
              <text x={0} y={24} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={64} fill="#fff" stroke={C.linha} strokeWidth={9} paintOrder="stroke">DEFEITO</text>
              <RiscoCaneta prog={risco} w={240} />
            </g>
          )}
        </Painel>
        <Painel x={970} y={550} titulo="selos batendo" fundo="#fff4dc">
          {[[1.0, "MAIS MÚSCULO", "chama", CP2.laranjaC, 120, 170], [2.2, "PRATO ≠ PORÇÃO", "prato", CP2.azulC, 350, 170], [3.4, "HORMÔNIOS DO MÊS", "calendario", CP2.rosaC, 235, 360]].map(([t, tx2, ic, cor, x, y], i) => (
            <Em key={i} x={x as number} y={y as number} s={0.62}><Selo bate={ir(a, (t as number) - 0.25, (t as number) + 0.45, 0, 1, (x) => x)} texto={tx2 as string} icone={ic as any} cor={cor as string} a={a} /></Em>
          ))}
        </Painel>
        <Painel x={1450} y={550} titulo="fornalhinha esforço · ronco · led" fundo="#ffe9ee">
          <Em x={150} y={470} s={0.75}><Fornalhinha fogo={0.6 + 0.4 * Math.abs(Math.sin(a))} esforco={a > 2 ? 1 : 0} expr={a > 2 ? "determinado" : "neutro"} a={a} /></Em>
          <Em x={330} y={120} s={0.36}><LetreiroLED a={a} pisca={a > 4} /></Em>
          <Em x={250} y={400} s={0.55}><BalaoRonco a={a} t={(a % 2.6) < 2 ? a - (a % 2.6) + 0.2 : 99} /></Em>
        </Painel>
        <text x={1900} y={1072} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={18} fill="#fff" opacity={0.6}>MovObjetos · {a.toFixed(2)} s</text>
      </svg>
    </AbsoluteFill>
  );
};

