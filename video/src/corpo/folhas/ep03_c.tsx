// FOLHAS DOS CENÁRIOS DO EP. 03 (lote C): Vila Flora (panorama + mapa), Vila Flora estados, Academia Flora,
// Cozinha da Mãe, Fundos (título / receita) + Ep03MovCenarios (8 s: travelling com paralaxe e troca de estados).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Camera, DefsCorpo, Em, FONTE, Pt, c01, camEntre, ir, piscar } from "../base";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Quadro } from "../cenarios/comum";
import { CruzMapa } from "../cenarios/ep02kit";
import { Globi } from "../personagens/globi";
import { Boneco } from "./ep02_cenarios";
import { ACAD, AcademiaFlora, COZ_MAE, CozinhaMae, FundoReceita, FundoTitulo, RECEITA, VILA, VilaFlora } from "../ep03/cenarios";
import type { CorTitulo, EstadoVila } from "../ep03/cenarios";

const VERM = "#ff2d55", AZUL = "#2f7fff", ROXO = "#9b3dff";

/** quadro que mostra um trecho largo do mundo (x0…x1, y0…y1) */
const QuadroLargo: React.FC<{ x: number; y: number; w: number; mx0: number; mx1: number; my0: number; my1: number; rotulo?: string; children: React.ReactNode }> = ({ x, y, w, mx0, mx1, my0, my1, rotulo, children }) => {
  const s = w / (mx1 - mx0), h = (my1 - my0) * s;
  const id = "ql" + Math.round(x) + "_" + Math.round(y);
  return (
    <g>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={10} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill="#2a0c18" />
        <g transform={`translate(${x} ${y}) scale(${s}) translate(${-mx0} ${-my0})`}>{children}</g>
      </g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={C.linha} strokeWidth={4} />
      {rotulo && (
        <g>
          <rect x={x + 10} y={y + h - 40} width={rotulo.length * 13 + 26} height={30} rx={15} fill="#fff" stroke={C.linha} strokeWidth={3} />
          <text x={x + 23} y={y + h - 18} fontFamily="Mon" fontWeight={800} fontSize={18} fill={C.linha}>{rotulo}</text>
        </g>
      )}
    </g>
  );
};
const Txt: React.FC<{ x: number; y: number; t: string; cor?: string; tam?: number; anc?: "start" | "middle" | "end" }> = ({ x, y, t, cor = VERM, tam = 30, anc = "start" }) => (
  <text x={x} y={y} textAnchor={anc} fontFamily="Mon" fontWeight={800} fontSize={tam} fill={cor} stroke="#fff" strokeWidth={tam * 0.28} paintOrder="stroke" strokeLinejoin="round">{t}</text>
);

/* ================================================================== VILA FLORA */
const bonecosVila = (a: number) => {
  const F = VILA.faixas;
  return (
    <g>
      <Em x={420} y={F.fundo.y} s={F.fundo.s}><Boneco h={300} t="fundo 0,6" cor="#1f6f78" /></Em>
      <Em x={1500} y={F.meio.y} s={F.meio.s}><Boneco h={300} t="meio 0,85" cor="#ff5a3c" /></Em>
      <Em x={2400} y={F.fundo.y} s={F.fundo.s}><Boneco h={300} t="0,6" cor="#1f6f78" /></Em>
      <Em x={3000} y={F.frente.y} s={F.frente.s}><Boneco h={300} t="frente 1,1" cor={ROXO} /></Em>
      <Em x={VILA.pouso[0]} y={F.frente.y} s={F.frente.s}><Globi expr="feliz" pisca={piscar(a, 3)} /></Em>
    </g>
  );
};
const MarcasVila: React.FC<{ x0?: number; x1?: number }> = ({ x0 = -240, x1 = 4080 }) => {
  const F = VILA.faixas;
  return (
    <g>
      {([["calçada " + VILA.calcada, VILA.calcada, "#1f6f78"], ["fundo y" + F.fundo.y + " ·0,6", F.fundo.y, AZUL], ["meio y" + F.meio.y + " ·0,85", F.meio.y, VERM], ["frente y" + F.frente.y + " ·1,1", F.frente.y, ROXO]] as [string, number, string][]).map(([t, y, c], i) => (
        <g key={i}>
          <path d={`M${x0} ${y} L${x1} ${y}`} stroke={c} strokeWidth={6} strokeDasharray="26 14" />
          <Txt x={x0 + 30 + (i % 2) * 40} y={y - 12} t={t} cor={c} tam={34} />
        </g>
      ))}
      <CruzMapa x={VILA.escotilha[0]} y={VILA.escotilha[1]} t="escotilha (960,104)" dx={140} dy={70} anc="start" />
      <path d={`M${VILA.escotilha[0]} ${VILA.escotilha[1]} L${VILA.pouso[0]} ${VILA.pouso[1]}`} stroke={VERM} strokeWidth={6} strokeDasharray="10 10" />
      <CruzMapa x={VILA.pouso[0]} y={VILA.pouso[1]} t="pouso rapel" dx={30} dy={-20} anc="start" />
      {VILA.casas.map((c, i) => <CruzMapa key={i} x={c.porta[0]} y={c.porta[1]} r={14} cor={AZUL} />)}
      <CruzMapa x={VILA.academia.porta[0]} y={VILA.academia.porta[1]} t="ACADEMIA porta" cor={ROXO} dy={-200} />
      <CruzMapa x={VILA.academia.frente[0]} y={VILA.academia.frente[1]} r={14} cor={ROXO} />
      {VILA.lampadas.map((p, i) => <CruzMapa key={"l" + i} x={p[0]} y={p[1]} r={12} cor="#e8a000" />)}
    </g>
  );
};

export const FolhaVila: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.4;
  return (
    <FundoFolha cor="#fff3f5">
      <Cabecalho nome="VILA FLORA" papel="CENÁRIO NOVO · ep03 cenas 1–4 (o intestino por dentro)" frase="bairro aconchegante de bactérias boas: vilosidades = colinas, casinhas, varal" cor="#e0607e" folha="cenário · lote C" />
      <Secao x={44} y={168} texto="panorama 3840 px p/ travelling (estado vida, px=0) · telas da câmera tracejadas" />
      <QuadroLargo x={40} y={188} w={1840} mx0={-240} mx1={4080} my0={-60} my1={1140} rotulo="VilaFlora a px=0 — mundo x −240…4080">
        <VilaFlora a={a} escotilha={0.6} corda={700} tudo naRua={bonecosVila(a)} />
        <rect x={0} y={0} width={1920} height={1080} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="40 24" />
        <rect x={1920} y={0} width={1920} height={1080} fill="none" stroke="#ffe94f" strokeWidth={10} strokeDasharray="40 24" />
        <Txt x={30} y={1060} t="TELA 1 · cam.x 960" cor="#fff" tam={48} />
        <Txt x={1950} y={1060} t="TELA 2 · cam.x 2880 (px 1920)" cor="#e8a000" tam={48} />
      </QuadroLargo>
      <Secao x={44} y={736} texto="mapa (tela 1)" />
      <Quadro x={40} y={756} w={540} rotulo="mapa · VILA.*">
        <VilaFlora a={a} escotilha={0.6} corda={600} />
        <rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.35} />
        <MarcasVila x0={-240} x1={2160} />
      </Quadro>
      <Secao x={604} y={736} texto="tela 2 (px 1920) · academia" />
      <Quadro x={600} y={756} w={540} cam={{ x: 2880, y: 540 }} rotulo="VilaFlora px=1920">
        <g transform="translate(0 0)"><VilaFlora a={a} px={1920} /></g>
        <rect x={1920} y={-160} width={2400} height={1400} fill="#fff" opacity={0.2} />
        <MarcasVila x0={1700} x1={4080} />
      </Quadro>
      <Notas x={1160} y={732} w={500} titulo="mapa / uso" linhas={[
        "px = cam.x − 960 (paralaxe das camadas)",
        "câmera: x 960…2880 · y livre ±120",
        "calçada 805 · estrada a partir de 846",
        "faixas 860/0,6 · 920/0,85 · 1020/1,1",
        "escotilha (960,104) → pouso (960,920)",
        "corda = y da ponta · escotilha 0…1",
        "academia (3380,805) · slots naRua/naFrente",
      ]} />
      <Paleta x={1680} y={770} cores={[["parede", "#f8adba"], ["vilosidade", "#ea93a7"], ["teto", "#d06d89"], ["casa menta", "#a6ecc8"], ["casa amarela", "#ffe89a"]]} />
    </FundoFolha>
  );
};

/* ================================================================== ESTADOS */
const ESTADOS: { e: EstadoVila; t: string; px: number; extra: Record<string, number | boolean> }[] = [
  { e: "vida", t: "VIDA — lotado e feliz", px: 0, extra: {} },
  { e: "vazio", t: "VAZIO — poeira, vento, feno, bandeirinhas", px: 300, extra: { bandeiras: 1, feno: 1260 } },
  { e: "festa", t: "FESTA — balada, faixas, globo", px: 600, extra: { globo: 1 } },
  { e: "alerta", t: "ALERTA — sirene, placas, cano treme, onda", px: 0, extra: { treme: 1, onda: 0.42 } },
];
export const FolhaVilaEstados: React.FC = () => {
  const a = useCurrentFrame() / 30 + 2.3;
  return (
    <FundoFolha cor="#fff3f5">
      <Cabecalho nome="VILA FLORA · ESTADOS" papel="estado · transição de / para / k" frase="cada estado muda cores, luzes, varal, portas e efeitos" cor="#b0406a" folha="cenário · lote C" />
      {ESTADOS.map((E, i) => {
        const x = 40 + (i % 2) * 790, y = 156 + Math.floor(i / 2) * 466;
        return (
          <g key={i}>
            <Secao x={x + 4} y={y} texto={E.t} />
            <Quadro x={x} y={y + 16} w={760} cam={{ x: 960 + E.px, y: 540 }} rotulo={`estado="${E.e}" px=${E.px}`}>
              <VilaFlora a={a} estado={E.e} px={E.px} {...E.extra} naRua={<Em x={960 + E.px} y={VILA.faixas.meio.y} s={0.85}><Globi expr={E.e === "vida" ? "feliz" : E.e === "festa" ? "surpresa" : E.e === "alerta" ? "panico" : "triste"} pisca={piscar(a, i)} /></Em>} />
            </Quadro>
          </g>
        );
      })}
      <Secao x={1644} y={156} texto="transição" />
      {([["vida", "vazio"], ["vazio", "festa"], ["festa", "alerta"]] as [EstadoVila, EstadoVila][]).map(([de, para], i) => (
        <g key={i}>
          <Quadro x={1640} y={188 + i * 166} w={250} rotulo={`${de}→${para}`}>
            <VilaFlora a={a} de={de} para={para} k={0.5} />
          </Quadro>
        </g>
      ))}
      <Notas x={1620} y={690} w={286} titulo="props" linhas={[
        "bandeiras 0…1|true",
        "feno = x da bola",
        "globo 0…1 · globoX",
        "treme 0…1",
        "onda 0…1 (passa)",
        "escotilha · corda",
        "academia 0…1",
      ]} />
    </FundoFolha>
  );
};

/* ================================================================== ACADEMIA */
const montaAcad = (a: number, marcas = false) => (
  <AcademiaFlora a={a} pulso={0.3 + 0.3 * Math.sin(a * 3)}
    noEspelho={<Em x={ACAD.bombadao.x - 40} y={720} s={0.7}><Boneco h={330} t="" cor="#ff5a3c" /></Em>}
    naCena={
      <g>
        <Em x={ACAD.bombadao.x} y={ACAD.bombadao.y} s={ACAD.bombadao.s}><Boneco h={330} t="BOMBADÃO" cor="#ff5a3c" /></Em>
        <Em x={ACAD.lado.x} y={ACAD.lado.y} s={0.9}><Globi expr="surpresa" pisca={piscar(a, 4)} /></Em>
        {marcas && <MarcasAcad />}
      </g>
    } />
);
const MarcasAcad: React.FC = () => (
  <g>
    <path d={`M-240 ${ACAD.chao} L2160 ${ACAD.chao}`} stroke={AZUL} strokeWidth={5} strokeDasharray="22 14" />
    <Txt x={20} y={ACAD.chao - 12} t={`parede/piso y=${ACAD.chao}`} cor={AZUL} />
    <CruzMapa x={ACAD.bombadao.x} y={ACAD.bombadao.y} t="Bombadão (tablado)" dy={50} />
    <CruzMapa x={ACAD.banco.pes[0]} y={ACAD.banco.pes[1]} t="pés no banco" dy={60} />
    <path d={`M1420 ${ACAD.banco.assento} L1710 ${ACAD.banco.assento}`} stroke={VERM} strokeWidth={5} strokeDasharray="12 8" />
    <Txt x={1720} y={ACAD.banco.assento + 10} t={`assento ${ACAD.banco.assento}`} tam={26} />
    <Txt x={ACAD.barra.x0} y={ACAD.barra.y - 90} t={`barra y=${ACAD.barra.y}`} cor={ROXO} tam={28} />
    <rect x={ACAD.espelho.x0} y={ACAD.espelho.y0} width={ACAD.espelho.x1 - ACAD.espelho.x0} height={ACAD.espelho.y1 - ACAD.espelho.y0} fill="none" stroke={ROXO} strokeWidth={6} strokeDasharray="20 12" />
    <Txt x={ACAD.espelho.x0 + 16} y={ACAD.espelho.y0 + 40} t="noEspelho (recortado)" cor={ROXO} tam={28} />
    <CruzMapa x={ACAD.lado.x} y={ACAD.lado.y} t="lado" dy={50} cor={AZUL} />
  </g>
);
/** layout padrão das folhas de cenário (montado + mapa + camadas + notas + paleta) */
const FolhaCen3: React.FC<{
  nome: string; papel: string; frase: string; cor: string; corFolha?: string; fundo?: string;
  montado: React.ReactNode; rotMontado: string; mapa: React.ReactNode; camadas: [string, React.ReactNode][]; notas: string[]; paleta: [string, string][];
}> = ({ nome, papel, frase, cor, corFolha, fundo = "#2a0c18", montado, rotMontado, mapa, camadas, notas, paleta }) => (
  <FundoFolha cor={corFolha}>
    <Cabecalho nome={nome} papel={papel} frase={frase} cor={cor} folha="cenário · lote C" />
    <Secao x={44} y={170} texto="montado + bonecos de referência" />
    <Quadro x={40} y={190} w={900} fundo={fundo} rotulo={rotMontado}>{montado}</Quadro>
    <Secao x={984} y={170} texto="mapa de coordenadas" />
    <Quadro x={980} y={190} w={900} fundo={fundo} rotulo="mapa (mundo 1920x1080)">{mapa}</Quadro>
    <Secao x={44} y={746} texto="variações / camadas" />
    {camadas.map(([t, el], i) => (
      <g key={i}>
        <Quadro x={40 + i * 300} y={766} w={285} fundo={fundo}>{el}</Quadro>
        <Rotulo x={40 + i * 300 + 142} y={766 + 160 + 28} texto={t} tam={24} />
      </g>
    ))}
    <Notas x={40 + camadas.length * 300 + 10} y={740} w={1880 - (40 + camadas.length * 300 + 10) - 300} titulo="mapa / uso" linhas={notas} />
    <Paleta x={1600} y={770} cores={paleta} />
  </FundoFolha>
);
export const FolhaAcademia: React.FC = () => {
  const a = useCurrentFrame() / 30 + 0.8;
  return (
    <FolhaCen3 nome="ACADEMIA FLORA" papel="CENÁRIO NOVO · ep03 cena 5 (“treina o inimigo”)" frase="a academia do Bombadão dentro do intestino: neon, espelho, supino de comprimido" cor="#7a2c5a" corFolha="#fbf0f6"
      montado={montaAcad(a)} rotMontado="AcademiaFlora → noEspelho → naCena → halteres → naFrente"
      mapa={<g>{montaAcad(a)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} /><MarcasAcad /></g>}
      camadas={[
        ["neon 0 (apagado)", <AcademiaFlora key="n" a={a} neon={0} />],
        ["pulso 1 (rep!)", <AcademiaFlora key="p" a={a} pulso={1} />],
      ]}
      notas={[
        `Bombadão (${ACAD.bombadao.x},${ACAD.bombadao.y}) escala ${String(ACAD.bombadao.s).replace(".", ",")} · chão ${ACAD.chao}`,
        `banco: assento y=${ACAD.banco.assento}, pés (${ACAD.banco.pes.join(",")})`,
        `barra no suporte y=${ACAD.barra.y} (${ACAD.barra.x0}–${ACAD.barra.x1})`,
        "props: neon 0…1 (pisca), pulso 0…1 (luz da rep)",
        "slots: noEspelho, naCena, naFrente",
      ]}
      paleta={[["parede", "#7a2c5a"], ["piso", "#352f3e"], ["neon rosa", "#ff4fd8"], ["neon amar.", "#ffe94f"], ["tablado", "#e0a96a"]]} />
  );
};

/* ================================================================== COZINHA DA MÃE */
const montaCoz = (a: number, marcas = false) => {
  const K = COZ_MAE;
  return (
    <CozinhaMae a={a} hora={8} marcaDias={5}
      naPorta={<Em x={K.porta.pes[0]} y={K.porta.pes[1]} s={K.porta.s}><Boneco h={400} t="MÃE 400" cor="#ff5a3c" /></Em>}
      naCena={<Em x={K.filho.x} y={K.filho.y} s={K.filho.s}><Boneco h={400} t="FILHO" cor="#1f6f78" /></Em>}
      naFrente={<g>
        <Em x={K.frente.x} y={K.frente.y} s={0.95}><Globi expr="maroto" pisca={piscar(a, 6)} /></Em>
        {marcas && <MarcasCoz />}
      </g>} />
  );
};
const MarcasCoz: React.FC = () => {
  const K = COZ_MAE, M = K.mesa;
  return (
    <g>
      <path d={`M-240 ${K.chao} L2160 ${K.chao}`} stroke={AZUL} strokeWidth={5} strokeDasharray="22 14" />
      <Txt x={420} y={K.chao + 44} t={`rodapé y=${K.chao}`} cor={AZUL} tam={28} />
      <rect x={K.porta.x0} y={K.porta.topo} width={K.porta.x1 - K.porta.x0} height={K.chao - K.porta.topo} fill="none" stroke={ROXO} strokeWidth={6} strokeDasharray="18 10" />
      <CruzMapa x={K.porta.pes[0]} y={K.porta.pes[1]} t="porta (pés)" dy={60} cor={ROXO} />
      <path d={`M${M.x0} ${M.tampoFrente} L${M.x1} ${M.tampoFrente}`} stroke={VERM} strokeWidth={5} strokeDasharray="22 14" />
      <Txt x={M.x0} y={M.tampoFrente - 70} t={`tampo ${M.tampoFundo}–${M.tampoFrente}`} tam={28} />
      <CruzMapa x={K.pote[0]} y={K.pote[1]} t="pote" dx={60} dy={10} anc="start" />
      <CruzMapa x={K.filho.x} y={K.filho.y} t="filho (atrás)" dy={46} />
      <CruzMapa x={K.frente.x} y={K.frente.y} t="frente" dx={40} dy={10} anc="start" cor={AZUL} />
      <CruzMapa x={K.relogio[0]} y={K.relogio[1]} r={14} cor="#e8a000" />
      <CruzMapa x={K.calendario.x + 84} y={K.calendario.y + 160} r={14} cor="#e8a000" />
    </g>
  );
};
export const FolhaCozinhaMae: React.FC = () => {
  const a = useCurrentFrame() / 30 + 0.5;
  const K = COZ_MAE;
  return (
    <FolhaCen3 nome="COZINHA DA MÃE" papel="CENÁRIO NOVO · ep03 cena 5 (“antibiótico não é bala”)" frase="casa de mãe: azulejo português, filtro de barro, geladeira com ímã, pote de balas" cor="#2f5fa8" corFolha="#f3f8ff" fundo="#ffd3bf"
      montado={montaCoz(a)} rotMontado="fundo → naPorta → batente → naCena → mesa → naMesa → naFrente"
      mapa={<g>{montaCoz(a)}<rect x={-240} y={-160} width={2400} height={1400} fill="#fff" opacity={0.3} /><MarcasCoz /></g>}
      camadas={[
        ["armário fechado · 10h", <CozinhaMae key="f" a={a} armario={0} hora={10.1} />],
        ["sem pote (pote=false)", <CozinhaMae key="s" a={a} pote={false} />],
      ]}
      notas={[
        `porta: vão x ${K.porta.x0}–${K.porta.x1}, topo ${K.porta.topo}; mãe pés (${K.porta.pes.join(",")}) esc. 1`,
        `filho atrás da mesa (${K.filho.x},${K.filho.y}) esc. 1,1 · frente (${K.frente.x},${K.frente.y})`,
        `pote (${K.pote.join(",")}) · tampo ${K.mesa.tampoFundo}/${K.mesa.tampoFrente} · barra ${K.mesa.barra}`,
        "props: pote, armario 0…1, hora (relógio), marcaDias",
        "PoteBalas também solto (pilulas, rotulo)",
      ]}
      paleta={[["parede", "#ffd3bf"], ["azulejo", "#4f86c9"], ["xadrez", "#e8463c"], ["geladeira", "#bfe9df"], ["cimento", "#c4473b"]]} />
  );
};

/* ================================================================== FUNDOS */
const TITULOS: { tipo: "raios" | "aneis" | "listras"; preset: CorTitulo; t: string }[] = [
  { tipo: "raios", preset: "perigo", t: "MATA TODO MUNDO" }, { tipo: "aneis", preset: "festa", t: "QUEM FAZ FESTA?" },
  { tipo: "listras", preset: "fungo", t: "FUNGO" }, { tipo: "raios", preset: "forte", t: "RESISTENTE" },
  { tipo: "aneis", preset: "alerta", t: "NÃO É BALA!" }, { tipo: "listras", preset: "bom", t: "MANDA PRA ELA" },
];
export const FolhaFundos: React.FC = () => {
  const a = useCurrentFrame() / 30 + 0.6;
  return (
    <FundoFolha cor="#fff6ee">
      <Cabecalho nome="FUNDOS" papel="FundoTitulo (raios | aneis | listras · presets) + FundoReceita" frase="cartões de impacto e a ressalva “com receita salva vidas”" cor="#e8463c" folha="cenário · lote C" />
      {TITULOS.map((T, i) => {
        const x = 40 + (i % 3) * 420, y = 168 + Math.floor(i / 3) * 290;
        return (
          <g key={i}>
            <Quadro x={x} y={y} w={400} rotulo={`${T.tipo} · ${T.preset}`}>
              <FundoTitulo a={a} tipo={T.tipo} preset={T.preset} />
              <text x={960} y={600} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={210} fill="#fff" stroke={C.linha} strokeWidth={26} paintOrder="stroke">{T.t}</text>
            </Quadro>
          </g>
        );
      })}
      <Notas x={40} y={770} w={1240} titulo="uso" linhas={[
        "<FundoTitulo a tipo preset|cor cor2 vel n pulso centro=[x,y] pontos/> — 1920x1080, desenhado c/ sobra",
        "presets: perigo fungo festa forte bom mae receita alerta (CORES_TITULO)",
        "<FundoReceita a escreve=0…1 carimbo=0…1 linhas=[…] naCena/> — RECEITA.carimbo, RECEITA.esquerda/direita",
        "FundoReceita: escreve revela as 3 linhas; assinatura entra em escreve=1; carimbo bate com mola",
      ]} />
      <Secao x={1304} y={168} texto="FundoReceita escreve 0,5" />
      <Quadro x={1300} y={188} w={580} rotulo="escreve 0,5 · carimbo 0">
        <FundoReceita a={a} escreve={0.5} />
      </Quadro>
      <Secao x={1304} y={548} texto="escreve 1 · carimbo 1" />
      <Quadro x={1300} y={568} w={580} rotulo="escreve 1 · carimbo 1">
        <FundoReceita a={a} escreve={1} carimbo={1} naCena={<Em x={RECEITA.direita.x} y={RECEITA.direita.y} s={0.9}><Globi expr="feliz" pisca={piscar(a, 2)} /></Em>} />
      </Quadro>
    </FundoFolha>
  );
};

/* ================================================================== MOV (8 s) */
export const MovCenariosEp03: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  let cena: React.ReactNode, rot = "";
  if (a < 5.6) {
    // travelling pela vila: vida → vazio → festa → alerta
    const px = ir(a, 0, 5.6, 0, 1920);
    const est: [EstadoVila, EstadoVila, number] = a < 1.6 ? ["vida", "vida", 0] : a < 2.0 ? ["vida", "vazio", (a - 1.6) / 0.4] : a < 3.0 ? ["vazio", "vazio", 0] : a < 3.4 ? ["vazio", "festa", (a - 3.0) / 0.4] : a < 4.3 ? ["festa", "festa", 0] : a < 4.6 ? ["festa", "alerta", (a - 4.3) / 0.3] : ["alerta", "alerta", 0];
    rot = `VILA FLORA · px ${Math.round(px)} · ${est[0]}${est[0] !== est[1] ? "→" + est[1] : ""}`;
    cena = (
      <Camera cam={{ x: 960 + px, y: 540, z: 1.02 }}>
        <VilaFlora a={a} px={px} de={est[0]} para={est[1]} k={est[2]} escotilha={ir(a, 0.1, 0.7, 0, 1)} corda={ir(a, 0.4, 1.4, 104, 860)}
          bandeiras={ir(a, 2.0, 3.0, 0, 1)} globo={ir(a, 3.3, 4.1, 0, 1)} treme={c01((a - 4.6) * 3)} onda={ir(a, 4.7, 5.6, 0, 1)} />
      </Camera>
    );
  } else if (a < 6.8) {
    rot = "ACADEMIA FLORA · neon + pulso";
    cena = <Camera cam={camEntre(a, 5.6, 6.8, { z: 1.0, x: 900, y: 560 }, { z: 1.12, x: 860, y: 600 })}><AcademiaFlora a={a} pulso={Math.max(0, Math.sin(a * 6))} /></Camera>;
  } else {
    rot = "COZINHA DA MÃE";
    cena = <Camera cam={camEntre(a, 6.8, 8, { z: 1.0, x: 960, y: 540 }, { z: 1.08, x: 1100, y: 560 })}><CozinhaMae a={a} hora={8 + a} /></Camera>;
  }
  return (
    <AbsoluteFill style={{ background: "#2a0c18" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <DefsCorpo />
        {cena}
        <text x={40} y={70} fontFamily={FONTE.titulo} fontSize={46} fill="#fff" stroke={C.linha} strokeWidth={8} paintOrder="stroke">CENÁRIOS EP. 03 · {rot}</text>
      </svg>
    </AbsoluteFill>
  );
};

void [FundoTitulo, Rotulo];
export type { Pt };
