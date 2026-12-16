// Folhas de modelo + testes de movimento do EP. 03 — lote B (humanos novos + objetos).
// FolhaMae / FolhaFilho: giro com `vira` (+ Glóbi de régua), 10 expressões, paleta, regras, poses do storyboard, miniatura.
// FolhaMaeFilho: os dois lado a lado (escala relativa) + duplas de atuação da cena 5.
// FolhaObjetosEp03a / FolhaObjetosEp03b: todos os objetos com os estados 0 / 0,5 / 1.
// MovMae (8 s), MovFilho (8 s), MovObjetosEp03 (8 s).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, FONTE, Pt, acao, amassa, c01, ir, lerp, mola, piscar, respira, tagarela, tremor } from "../base";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Globi } from "../personagens/globi";
import { COR_FILHO, COR_MAE, ExprFilho, ExprMae, Filho, Mae, cicloAndar, espirroCurva } from "../ep03/humanos";
import {
  BalaEp03, BolaFenoMuco, CaixaAntibiotico, CalendarioDose, CarimboTexto, CartelaBlister, CelularEnvio, Comprimido, CP3, EscudoDefesa,
  GloboDiscoteca, PlacaAlerta, PoteBalas, PoteVitamina, Receita, RelogioDose, SireneAlerta, Virus,
} from "../ep03/objetos";

/* ================================================================== MODELO DE FOLHA */

type CfgFolha<E> = {
  nome: string; papel: string; frase: string; cor: string;
  giro: { vistas: [number, string][]; render: (vira: number, i: number) => React.ReactNode; escala: number; alturas: [number, string][] };
  exprs: { lista: [E, string][]; render: (e: E, i: number) => React.ReactNode; recorte: [number, number, number, number]; escala: number };
  paleta: [string, string][]; notas: string[];
  poses: { lista: [React.ReactNode, string, number?][]; escala: number; xs: number[] };
  mini: { render: React.ReactNode; escala: number; alt: number };
};

const CHAO = 590;
const Busto: React.FC<{ x: number; yb: number; recorte: [number, number, number, number]; escala: number; children: React.ReactNode; id: string }> = ({ x, yb, recorte, escala, children, id }) => {
  const [rx, ry, rw, rh] = recorte;
  return (
    <g>
      <rect x={x - 94} y={yb - rh * escala - 8} width={188} height={rh * escala + 12} rx={18} fill="#fff" stroke={C.linha} strokeWidth={3} opacity={0.92} />
      <g transform={`translate(${x} ${yb}) scale(${escala}) translate(0 ${-(ry + rh)})`}>
        <clipPath id={id}><rect x={rx} y={ry} width={rw} height={rh} rx={20 / escala} /></clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
      </g>
    </g>
  );
};

function FolhaModelo<E>({ cfg }: { cfg: CfgFolha<E> }) {
  const { giro, exprs, poses } = cfg;
  const a = useCurrentFrame() / 30;
  const nV = giro.vistas.length + 1;
  const larg = 920;
  return (
    <FundoFolha>
      <Cabecalho nome={cfg.nome} papel={cfg.papel} frase={cfg.frase} cor={cfg.cor} folha="ep. 03 · folha de modelo" />
      <Secao x={44} y={170} texto="giro (turnaround) + régua" />
      <g>
        <path d={`M40 ${CHAO} L1010 ${CHAO}`} stroke={C.linha} strokeWidth={3} />
        {giro.alturas.map(([h, t], i) => (
          <g key={i}>
            <path d={`M40 ${CHAO - h * giro.escala} L${40 + larg - 30} ${CHAO - h * giro.escala}`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="10 10" opacity={0.55} />
            <text x={1010} y={CHAO - h * giro.escala - 6} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linhaLonge}>{t}</text>
          </g>
        ))}
      </g>
      {giro.vistas.map(([v, t], i) => {
        const x = 40 + ((larg - 40) / nV) * (i + 0.5);
        return (
          <g key={i}>
            <Em x={x} y={CHAO} s={giro.escala}>{giro.render(v, i)}</Em>
            <Rotulo x={x} y={CHAO + 38} texto={t} tam={27} />
          </g>
        );
      })}
      <Em x={40 + ((larg - 40) / nV) * (nV - 0.5)} y={CHAO} s={giro.escala}><Globi expr="surpresa" vira={-0.3} olhar={[-0.8, -0.4]} pisca={piscar(a, 9)} maoE={[-118, -150]} maoD={[118, -110]} /></Em>
      <Rotulo x={40 + ((larg - 40) / nV) * (nV - 0.5)} y={CHAO + 38} texto="Glóbi (escala)" tam={27} />
      <Secao x={1070} y={170} texto="paleta" />
      <Paleta x={1070} y={218} cores={cfg.paleta} col={3} />
      <Notas x={1060} y={388} w={600} titulo="regras do personagem" linhas={cfg.notas} />
      <Em x={1778} y={560} s={cfg.mini.escala}>{cfg.mini.render}</Em>
      <text x={1778} y={592} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.linhaLonge}>100 px · ainda lê</text>
      <path d={`M1700 ${560 - 100} L1856 ${560 - 100} M1700 560 L1856 560`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />
      <Secao x={44} y={672} texto="expressões" />
      {exprs.lista.map(([e], i) => (
        <Busto key={i} id={`bu3${cfg.nome.length}_${i}`} x={40 + 196 * (i % 5) + 98} yb={866 + Math.floor(i / 5) * 182} recorte={exprs.recorte} escala={exprs.escala}>{exprs.render(e, i)}</Busto>
      ))}
      {exprs.lista.map(([, t], i) => <Rotulo key={i} x={40 + 196 * (i % 5) + 98} y={866 + Math.floor(i / 5) * 182 + 30} texto={t} tam={26} />)}
      <Secao x={1060} y={690} texto="poses de ação (storyboard)" />
      {poses.lista.map(([el, t, esc], i) => (
        <g key={i}>
          <Em x={poses.xs[i]} y={1012} s={esc ?? poses.escala}>{el}</Em>
          <Rotulo x={poses.xs[i]} y={1058} texto={t} tam={25} />
        </g>
      ))}
    </FundoFolha>
  );
}

/* ================================================================== MÃE */

export const FolhaMae: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha<ExprMae> = {
    nome: "MÃE", papel: "A MÃE · ama o filho, mas avisou (e vai avisar de novo)", cor: COR_MAE.lencoS,
    frase: "“Antibiótico não é bala, menino!”",
    giro: {
      vistas: [[-0.75, "3/4 esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Mae vira={v} expr="neutro" pisca={piscar(a, i + 2)} a={a + i * 0.3} />,
      escala: 0.72, alturas: [[378, "378 · nó do lenço"], [356, "356 · lenço"], [254, "olhos"], [176, "ombro"], [124, "cintura"], [62, "barra"]],
    },
    exprs: {
      lista: [["neutro", "neutra (padrão)"], ["desconfiada", "“eu avisei…”"], ["fulminante", "fulminante"], ["grita", "NÃO É BALA!"], ["sermao", "sermão"], ["surpresa", "o quê?!"], ["triste", "preocupada"], ["orgulho", "orgulho"], ["carinho", "carinho"], ["ri", "rindo"]],
      render: (e, i) => <Mae expr={e} sombra={false} a={0.3 + i * 0.17} boca={e === "sermao" ? 0.5 : 0} olhar={e === "desconfiada" ? [0.7, 0] : [0, 0]} vira={e === "desconfiada" ? -0.15 : 0} />,
      recorte: [-130, -378, 260, 230], escala: 0.66,
    },
    paleta: [["pele", C.pele], ["cabelo", COR_MAE.cabelo], ["lenço", COR_MAE.lenco], ["vestido", COR_MAE.vestido], ["vest. sombra", COR_MAE.vestidoS], ["avental", COR_MAE.avental], ["babado", COR_MAE.babado], ["chinelo", COR_MAE.chinelo], ["linha", C.linha]],
    notas: ["lenço vermelho de bolinha + nó de orelhinha", "3 bobes na testa: rosa, azul, amarelo (nessa ordem)", "sobrancelha GROSSA (eu avisei = uma sobe)", "avental florido + colher de pau no bolso", "chinelo na mão ⇒ pé direito descalço"],
    poses: {
      lista: [
        [<Mae expr="desconfiada" cruza={1} vira={-0.3} olhar={[-0.8, 0]} incl={-4} a={0.4} />, "porta, braço cruzado"],
        [<Mae expr="grita" chinelo={1} a={0.55} vira={0.2} incl={4} />, "aponta c/ chinelo"],
        [<Mae expr="orgulho" joinha={1} a={0.8} vira={0.15} />, "joinha"],
        [<Mae expr="carinho" a={1.1} maoE={[-30, -150]} maoD={[34, -150]} fechaE={0.3} fechaD={0.3} vira={-0.1} />, "carinho"],
      ], escala: 0.62, xs: [1135, 1370, 1600, 1810],
    },
    mini: { render: <Mae expr="desconfiada" cruza={1} />, escala: 100 / 372, alt: 372 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== FILHO */

export const FolhaFilho: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha<ExprFilho> = {
    nome: "FILHO", papel: "O FILHO · gripado, toma antibiótico do pote de balas", cor: COR_FILHO.listra,
    frase: "“É só uma gripezinha, mãe…”",
    giro: {
      vistas: [[-0.75, "3/4 esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Filho vira={v} expr="feliz" gripe={0.6} pisca={piscar(a, i + 4)} a={a + i * 0.4} />,
      escala: 0.66, alturas: [[430, "430 · fios"], [404, "404 · cabelo"], [288, "olhos"], [198, "ombro"], [102, "barra"]],
    },
    exprs: {
      lista: [["feliz", "feliz (padrão)"], ["doente", "gripado"], ["maroto", "pegando escondido"], ["culpado", "culpado"], ["congelado", "congelado!"], ["aaa", "aaa…"], ["tchim", "TCHIM!"], ["surpresa", "hã?"], ["tonto", "pós-espirro"], ["ri", "rindo"]],
      render: (e, i) => (
        <Filho expr={e} sombra={false} a={0.3 + i * 0.13} gripe={e === "doente" || e === "aaa" || e === "tchim" || e === "tonto" ? 1 : 0.3} termometro={e === "doente"}
          espirro={e === "aaa" ? 0.6 : e === "tchim" ? 0.75 : 0} />
      ),
      recorte: [-140, -440, 280, 250], escala: 0.6,
    },
    paleta: [["pele", C.pele], ["cabelo", COR_FILHO.cabelo], ["nariz gripe", COR_FILHO.nariz], ["listra", COR_FILHO.listra], ["camiseta", COR_FILHO.camisa], ["moletom", COR_FILHO.calca], ["pantufa dino", COR_FILHO.dino], ["espinho", COR_FILHO.espinho], ["linha", C.linha]],
    notas: ["cabeça de OVO, cabelo preto em tufos + 2 fios", "camiseta listrada azul/creme (6 listras)", "gripe = nariz vermelho + coriza + olheira", "espirro: aaa… (0,9 s) → TCHIM → volta", "pantufa de dino SEMPRE (o olhinho mexe)"],
    poses: {
      lista: [
        [<g><Em x={170} y={0}><rect x={-80} y={-150} width={160} height={150} rx={10} fill="#c98a52" stroke={C.linha} strokeWidth={5} /><Em x={-10} y={-150} s={0.62}><PoteBalas tampa={1} a={0.5} /></Em></Em>
          <Filho expr="maroto" gripe={0.6} vira={0.35} olhar={[0.8, 0.6]} maoD={[156, -290]} fechaD={0.85} a={0.5} objD={<g transform="translate(6 -18)"><Comprimido rot={-30} s={0.7} /></g>} objFrente /></g>, "pega do pote"],
        [<Filho expr="surpresa" gripe={0.6} vira={-0.1} maoD={[62, -158]} maoE={[-62, -158]} a={0.7} objD={<g transform="translate(-62 34)"><CaixaAntibiotico s={0.5} /></g>} objFrente />, "segura a caixa"],
        [<Filho expr="feliz" gripe={0.4} olhar={[0.3, 0.9]} maoD={[34, -150]} fechaD={0.6} a={0.9} objD={<g transform="translate(-6 -24) rotate(-8)"><CelularEnvio s={0.32} mao toque={0.3} /></g>} objFrente />, "no celular"],
        [<Filho expr="doente" gripe={1} assoa={1} a={1.2} vira={0.1} />, "assoando"],
      ], escala: 0.56, xs: [1140, 1370, 1600, 1810],
    },
    mini: { render: <Filho expr="feliz" gripe={0.8} />, escala: 100 / 405, alt: 405 },
  };
  return <FolhaModelo cfg={cfg} />;
};



/* ================================================================== OBJETOS */

const tempoO = () => useCurrentFrame() / 30 + 0.8;
/** célula com fundo branco arredondado */
const Cel: React.FC<{ x: number; y: number; w: number; h: number; escuro?: boolean; children?: React.ReactNode }> = ({ x, y, w, h, escuro, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={18} fill={escuro ? "#2a1a2e" : "#fff"} stroke={C.linha} strokeWidth={3} opacity={escuro ? 1 : 0.92} />
    {children}
  </g>
);

export const FolhaObjetosEp03a: React.FC = () => {
  const a = tempoO();
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.03 · remédio, pote e receita" frase="o pote de balas tem cápsula no meio · a vitamina é antibiótico" cor={CP3.tarja} folha="folha 1/2" />
      {/* linha 1 */}
      <Secao x={44} y={170} texto="cápsula · bala · cartela" />
      <Em x={92} y={260}><Comprimido rot={-20} s={1.3} /></Em>
      <Em x={92} y={340}><Comprimido tipo="redondo" s={1.3} /></Em>
      <Em x={92} y={420}><BalaEp03 cor="#ff7ab8" s={1.2} rot={10} /></Em>
      <Em x={92} y={490}><BalaEp03 cor="#6ce08a" s={1.2} rot={-8} /></Em>
      {[0, 8, 17].map((t, i) => <g key={i}><Em x={240 + i * 150} y={370}><CartelaBlister tirados={t} s={0.92} rot={[-4, 2, 6][i]} /></Em><Rotulo x={240 + i * 150} y={520} texto={`tirados ${t}`} tam={24} /></g>)}
      <Secao x={720} y={170} texto="caixa · tampa · cartela sobe" />
      {[[0, 0], [0.5, 0], [1, 1]].map(([tp, ct], i) => (
        <g key={i}><Em x={820 + i * 300} y={470}><CaixaAntibiotico tampa={tp} cartela={ct} tirados={i === 2 ? 4 : 0} /></Em><Rotulo x={840 + i * 300} y={520} texto={["fechada", "abrindo", "aberta · cartela 1"][i]} tam={24} /></g>
      ))}
      <Secao x={1650} y={170} texto="relógio · toca" />
      <Em x={1760} y={480}><RelogioDose a={a} toca={Math.sin(a * 2) > 0 ? 1 : 0} /></Em>
      <Rotulo x={1760} y={520} texto="8 em 8 h · ponteiros c/ a" tam={24} />
      {/* linha 2 */}
      <Secao x={44} y={590} texto="pote de balas · tampa 0 / 0,5 / 1" />
      {[0, 0.5, 1].map((t, i) => <g key={i}><Em x={130 + i * 230} y={1000} s={0.95}><PoteBalas tampa={t} a={a + i} /></Em><Rotulo x={130 + i * 230} y={1046} texto={`tampa ${t}`} tam={24} /></g>)}
      <Secao x={760} y={590} texto="vitamina C · descasca 0 / 0,35 / 0,7 / 1" />
      {[0, 0.35, 0.7, 0.95].map((t, i) => <g key={i}><Em x={830 + i * 175} y={1000} s={0.95}><PoteVitamina descasca={t} a={a} /></Em><Rotulo x={830 + i * 175} y={1046} texto={`${t === 0.95 ? "solta" : t}`} tam={24} /></g>)}
      <Secao x={1500} y={590} texto="receita · calendário" />
      <Em x={1580} y={820} s={0.62}><Receita carimbo={1} assina={1} rot={-4} /></Em>
      <Rotulo x={1580} y={1046} texto="carimbo 1" tam={24} />
      <Em x={1780} y={735} s={0.5}><CalendarioDose checks={3.5} a={a} /></Em>
      <Rotulo x={1780} y={820} texto="checks 3,5" tam={22} />
      <Em x={1780} y={935} s={0.5}><CalendarioDose checks={7} a={a} /></Em>
      <Rotulo x={1780} y={1020} texto="checks 7 · FIM" tam={22} />
    </FundoFolha>
  );
};

export const FolhaObjetosEp03b: React.FC = () => {
  const a = tempoO();
  return (
    <FundoFolha>
      <Cabecalho nome="OBJETOS" papel="EP.03 · envio, defesa, festa e alerta" frase="o escudo racha · o globo gira · a placa pisca · o carimbo bate" cor={CP3.cel} folha="folha 2/2" />
      <Secao x={44} y={170} texto="celular de envio" />
      {[[-1, 0, false], [0.3, 0, true], [0, 0.5, true]].map(([t, e, m], i) => (
        <g key={i}><Em x={125 + i * 245} y={365} s={0.8}><CelularEnvio toque={t as number} enviado={e as number} mao={m as boolean} a={a} /></Em><Rotulo x={130 + i * 250} y={560} texto={["lista", "polegar toca MÃE", "aviãozinho sai"][i]} tam={24} /></g>
      ))}
      <Secao x={760} y={170} texto="escudo defesa" />
      {[[0, 0], [0.6, 0], [1, 0.35]].map(([r, q], i) => (
        <g key={i}><Em x={850 + i * 260} y={360} s={0.82}><EscudoDefesa racha={r} quebra={q} a={a} /></Em><Rotulo x={850 + i * 260} y={560} texto={["inteiro", "racha 0,6", "quebra 0,35"][i]} tam={24} /></g>
      ))}
      <Secao x={1560} y={170} texto="vírus da gripe" />
      {(["maroto", "ri", "medo"] as const).map((e, i) => <Em key={i} x={1640 + (i % 2) * 170} y={290 + Math.floor(i / 2) * 170} s={0.85}><Virus expr={e} a={a + i} seed={i} pisca={piscar(a, i + 2)} /></Em>)}
      <Rotulo x={1810} y={500} texto="(flutua sozinho)" tam={22} />
      {/* linha 2 */}
      <Cel x={30} y={590} w={560} h={470} escuro>
        <Em x={170} y={1000}><SireneAlerta a={a} raio={420} /></Em>
        <Em x={430} y={700} s={0.72}><GloboDiscoteca a={a} corda={60} raioReflexo={180} /></Em>
        <text x={60} y={630} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill="#fff" letterSpacing={3}>SIRENE · GLOBO DE DISCOTECA</text>
        <text x={170} y={1046} textAnchor="middle" fontFamily={FONTE.mao} fontSize={24} fill="#fff">giroflex (a)</text>
        <text x={430} y={1046} textAnchor="middle" fontFamily={FONTE.mao} fontSize={24} fill="#fff">gira + reflexos</text>
      </Cel>
      <Secao x={630} y={610} texto="placa · pisca" />
      <Em x={800} y={790} s={0.8}><PlacaAlerta a={a} corda={80} balanca={Math.sin(a * 2) * 4} /></Em>
      <Secao x={630} y={920} texto="bola de feno de muco" />
      {[0, 1, 2].map((i) => <Em key={i} x={690 + i * 130} y={1050} s={0.8}><BolaFenoMuco rot={i * 70 + a * 120} quica={i === 1 ? 0.8 : 0} poeira={i === 2 ? 1 : 0} a={a} /></Em>)}
      <Secao x={1040} y={610} texto="carimbo · k 0,25 / 0,47 / 1" />
      <Em x={1200} y={820} s={0.62}><CarimboTexto k={0.25} texto="NÃO É BALA!" /></Em>
      <Em x={1580} y={820} s={0.62}><CarimboTexto k={0.47} texto="RESISTENTE" cor="#ff8a1e" icone="alerta" rot={6} /></Em>
      <Em x={1300} y={990} s={0.62}><CarimboTexto k={1} texto="COM RECEITA" cor={CP3.verdeCheck} icone="check" rot={-4} /></Em>
      <Em x={1700} y={990} s={0.55}><CarimboTexto k={1} texto="SEM RECEITA" cor={CP3.tarja} icone="x" rot={5} /></Em>
    </FundoFolha>
  );
};

/* ================================================================== TESTES DE MOVIMENTO */

const PalcoMov: React.FC<{ titulo: string; cor: string; fase: string; tempo: number; children: React.ReactNode; tr?: Pt; fundo?: string }> = ({ titulo, cor, fase, tempo, children, tr = [0, 0], fundo = "#fff1f3" }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg width={1920} height={1080}>
      <DefsCorpo />
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <ellipse cx={960} cy={936} rx={860} ry={46} fill="#f6c9d1" />
        {children}
      </g>
      <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">{titulo}</text>
      <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{fase}</text>
      <text x={1860} y={90} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill={C.linhaLonge}>{tempo.toFixed(2)} s</text>
    </svg>
  </AbsoluteFill>
);

/** MOV MÃE (8 s, loop). 0–2,6 na porta de braço cruzado (pé batendo, sobrancelha sobe em 1,4) → 2,6–5,2 descruza, ergue o chinelo
 *  (antecipação) e GRITA "NÃO É BALA!" (3,4: hit, tremor, carimbo) → 5,2–8 se acalma: joinha (orgulho) e carinho (corações). */
export const MovMae: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const T_GRITO = 3.4;
  const cruza = a < 2.6 ? 1 : 1 - ir(a, 2.6, 2.85, 0, 1);
  const ch = a < 2.6 ? undefined : a < 5.4 ? acao(a, T_GRITO - 0.12, 0, 1, { prep: 0.45, dur: 0.12, recuo: 0.35, sobra: 0.12, assenta: 0.4 }) * (1 - ir(a, 4.9, 5.4, 0, 1)) : undefined;
  const jn = a < 5.6 ? 0 : a < 6.8 ? mola(a, 5.6) : 1 - ir(a, 6.8, 7.1, 0, 1);
  const expr: ExprMae = a < 1.4 ? "fulminante" : a < 2.6 ? "desconfiada" : a < T_GRITO - 0.05 ? "bravo" : a < 4.6 ? "grita" : a < 5.5 ? "sermao" : a < 6.9 ? "orgulho" : "carinho";
  const tr = tremor(a, [T_GRITO], 16, 0.45);
  const sq = amassa(a, [T_GRITO], 0.08, 0.35);
  const pe = a < 2.6 ? Math.max(0, Math.sin(a * 9)) * 0.18 : 0;
  const fase = a < 1.4 ? "na porta: braço cruzado, olhar fulminante (pé batendo)" : a < 2.6 ? "“eu avisei…” (sobrancelha sobe)" : a < T_GRITO ? "descruza e ergue o chinelo (antecipação)" : a < 4.9 ? "NÃO É BALA! (hit + tremor + veia)" : a < 5.6 ? "sermão (boca tagarela)" : a < 6.9 ? "joinha · orgulho" : "carinho (corações)";
  return (
    <PalcoMov titulo="MÃE · teste de movimento" cor={COR_MAE.lenco} fase={fase} tempo={a} tr={tr}>
      <Em x={820} y={936} s={1.75}>
        <g transform={`scale(${sq[0]} ${sq[1] * respira(a, 1, 0.012)})`}>
          <Mae expr={expr} cruza={cruza} chinelo={ch} joinha={jn} a={a} pisca={expr === "carinho" ? 0 : piscar(a, 3)} passo={pe}
            olhar={a < 2.6 ? [Math.sin(a * 1.3) * 0.6 + 0.3, 0] : [0.4, 0]} vira={a < 2.6 ? -0.25 : 0.15} incl={a < 2.6 ? -3 : ch ? 4 * ch : 0}
            boca={expr === "sermao" ? tagarela(a, 4.9, 5.5) : 0} />
        </g>
      </Em>
      {a > T_GRITO - 0.12 && a < 4.9 && <Em x={1480} y={330} s={0.9}><CarimboTexto k={c01((a - (T_GRITO - 0.5)) / 1.1)} texto="NÃO É BALA!" /></Em>}
    </PalcoMov>
  );
};

/** MOV FILHO (8 s, loop). 0–2,2 anda gripado (ciclo, coriza) → 2,2–3,6 enfia a mão no pote e pega a cápsula (maroto) →
 *  3,6–4,4 CONGELA (flagrado) → 4,4–5,7 aaa… TCHIM! (5,3) → 5,7–6,6 assoa o nariz → 6,6–8 celular: toca MÃE e envia. */
export const MovFilho: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const T_TCHIM = 5.3;
  const X0 = 360, X1 = 820;
  const anda = a < 2.2;
  const cic = cicloAndar(a, 1.9);
  const x = anda ? lerp(X0, X1, a / 2.2) : X1;
  const passo = anda ? cic.passo : 0;
  const dy = anda ? cic.dy : 0;
  const ep = espirroCurva(a, T_TCHIM, 0.85, 0.5);
  const pega = a < 2.2 ? 0 : a < 3.6 ? ir(a, 2.2, 2.7, 0, 1) - ir(a, 3.1, 3.5, 0, 1) * 0.6 : 0.4 * (1 - ir(a, 4.2, 4.5, 0, 1));
  const temCap = a > 2.75 && a < 4.5;
  const assoa = a < 5.7 ? 0 : a < 6.6 ? ir(a, 5.7, 5.95, 0, 1) * (1 - ir(a, 6.35, 6.6, 0, 1)) : 0;
  const cel = a > 6.6;
  const toque = cel ? (a < 7.0 ? -1 : c01((a - 7.0) / 0.4)) : -1;
  const env = cel ? c01((a - 7.35) / 0.6) : 0;
  const expr: ExprFilho = a < 2.2 ? "doente" : a < 3.6 ? "maroto" : a < 4.4 ? "congelado" : a < 6.6 ? "doente" : "feliz";
  const sq = amassa(a, [T_TCHIM], 0.1, 0.35);
  const tr = tremor(a, [T_TCHIM], 10, 0.3);
  const maoD: Pt = cel ? [34, -150] : [lerp(92, 156, pega), lerp(-84, -284, pega)];
  const fase = a < 2.2 ? "anda gripado (passo + sobe-desce + coriza)" : a < 3.6 ? "pega a cápsula do pote de balas" : a < 4.4 ? "CONGELA! (flagrado)" : a < T_TCHIM ? "aaa… (antecipação do espirro)" : a < 5.7 ? "TCHIM!" : a < 6.6 ? "assoa o nariz" : "manda o vídeo pra MÃE";
  return (
    <PalcoMov titulo="FILHO · teste de movimento" cor={COR_FILHO.listra} fase={fase} tempo={a} tr={tr}>
      {/* bancada da cozinha (só pro teste) com o pote em cima: tampo em y = −150 (unid. do Filho) */}
      <Em x={X1 + 250} y={936} s={1.55}>
        <path d="M-90 -140 L-86 0 M90 -140 L86 0" stroke={C.linha} strokeWidth={18} strokeLinecap="round" />
        <path d="M-90 -140 L-86 0 M90 -140 L86 0" stroke="#8f5a2e" strokeWidth={8} strokeLinecap="round" />
        <rect x={-120} y={-160} width={240} height={22} rx={8} fill="#c98a52" stroke={C.linha} strokeWidth={5} />
        <Em x={-20} y={-160} s={0.62}><PoteBalas tampa={1} a={a} /></Em>
      </Em>
      <Em x={x} y={936 + dy} s={1.55}>
        <g transform={`scale(${sq[0]} ${sq[1] * respira(a, 2, 0.012)})`}>
          <Filho expr={expr} gripe={1} espirro={ep} assoa={assoa} a={a} passo={passo} pisca={expr === "congelado" ? 0 : piscar(a, 5)}
            vira={anda ? 0.35 : cel ? 0 : 0.3} olhar={cel ? [0.3, 0.9] : expr === "congelado" ? [-0.9, 0] : [0.8, 0.3]}
            maoE={anda ? [-92 + cic.braco * 22, -84] : undefined} maoD={anda ? [92 - cic.braco * 22, -84] : maoD} fechaD={0.85}
            objD={cel ? <g transform="translate(-6 -24) rotate(-8)"><CelularEnvio s={0.32} mao toque={toque} enviado={env} a={a} /></g> : temCap ? <g transform="translate(6 -18)"><Comprimido rot={-30} s={0.7} /></g> : undefined}
            objFrente={cel || temCap} />
        </g>
      </Em>
      {ep > 0.7 && ep < 0.9 && <text x={x + 140} y={380} fontFamily={FONTE.titulo} fontSize={110} fill="#fff" stroke={C.linha} strokeWidth={12} paintOrder="stroke" transform={`rotate(-8 ${x + 140} 380)`}>TCHIM!</text>}
      {ep > 0.1 && ep < 0.7 && <text x={x + 120} y={420} fontFamily={FONTE.titulo} fontSize={50 + ep * 60} fill="#fff" stroke={C.linha} strokeWidth={9} paintOrder="stroke">{"a".repeat(1 + Math.floor(ep * 6))}…</text>}
    </PalcoMov>
  );
};

/** MOV OBJETOS (8 s, loop): 8 células com os ciclos que o vídeo usa. */
export const MovObjetosEp03: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const t = a % 4; // ciclo de 4 s em várias células
  const cel = (i: number, titulo: string, el: React.ReactNode, escuro?: boolean) => {
    const x = (i % 4) * 480, y = Math.floor(i / 4) * 540;
    return (
      <g key={i}>
        <rect x={x + 8} y={y + 8} width={464} height={524} rx={20} fill={escuro ? "#2a1a2e" : "#fff"} stroke={C.linha} strokeWidth={3} />
        <text x={x + 28} y={y + 48} fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={escuro ? "#fff" : C.linha} letterSpacing={2}>{titulo}</text>
        <g transform={`translate(${x + 240} ${y + 300})`}>{el}</g>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{ background: "#fff1f3" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        {cel(0, "CAIXA · ABRE · CARTELA", <Em x={0} y={150} s={1.1}><CaixaAntibiotico tampa={ir(t, 0.3, 1.1, 0, 1)} cartela={ir(t, 1.2, 2.2, 0, 1) - ir(t, 3.4, 3.9, 0, 1)} tirados={Math.floor(ir(t, 2.3, 3.2, 0, 5))} /></Em>)}
        {cel(1, "VITAMINA C · DESCASCA", <Em x={0} y={140} s={1.1}><PoteVitamina descasca={ir(t, 0.4, 3.4, 0, 1, (k) => k)} a={a} /></Em>)}
        {cel(2, "ESCUDO · RACHA · QUEBRA", <Em x={0} y={0} s={0.95}><EscudoDefesa racha={ir(t, 0.4, 1.6, 0, 1)} quebra={ir(t, 2.0, 3.4, 0, 1, (k) => k)} a={a} /></Em>)}
        {cel(3, "CELULAR · TOCA · ENVIA", <Em x={-20} y={0} s={0.95}><CelularEnvio mao toque={t < 1 ? -1 : t < 1.5 ? (t - 1) / 0.5 : 0} enviado={ir(t, 1.7, 3.2, 0, 1, (k) => k)} a={a} /></Em>)}
        {cel(4, "CARIMBO · BATE", <Em x={0} y={40} s={0.62}><CarimboTexto k={ir(t, 0.2, 1.6, 0, 1, (k) => k)} texto={a < 4 ? "RESISTENTE" : "COM RECEITA"} cor={a < 4 ? "#ff8a1e" : CP3.verdeCheck} icone={a < 4 ? "alerta" : "check"} /></Em>)}
        {cel(5, "RELÓGIO · CALENDÁRIO", <g><Em x={-110} y={150} s={0.8}><RelogioDose a={a} vel={0.6} toca={Math.floor(t) % 2} /></Em><Em x={110} y={30} s={0.55}><CalendarioDose checks={ir(t, 0.3, 3.6, 0, 7, (k) => k)} a={a} /></Em></g>)}
        {cel(6, "FESTA · ALERTA", <g><Em x={-120} y={-40} s={0.6}><GloboDiscoteca a={a} corda={60} raioReflexo={140} /></Em><Em x={-130} y={200} s={0.8}><SireneAlerta a={a} raio={260} /></Em><Em x={110} y={60} s={0.5}><PlacaAlerta a={a} corda={120} balanca={Math.sin(a * 2.4) * 6} /></Em></g>, true)}
        {cel(7, "POTE · VÍRUS · FENO", <g><Em x={-110} y={120} s={0.62}><PoteBalas tampa={ir(t, 0.3, 1.6, 0, 1) - ir(t, 3.2, 3.9, 0, 1)} a={a} /></Em><Em x={120} y={-80} s={0.9}><Virus a={a} expr="maroto" pisca={piscar(a, 3)} /></Em><Em x={((a * 120) % 560) - 280} y={200} s={0.6}><BolaFenoMuco rot={a * 240} quica={Math.max(0, Math.sin(a * 6))} poeira={1} a={a} /></Em></g>)}
        <text x={1890} y={1066} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.linhaLonge}>{a.toFixed(2)} s</text>
      </svg>
    </AbsoluteFill>
  );
};
