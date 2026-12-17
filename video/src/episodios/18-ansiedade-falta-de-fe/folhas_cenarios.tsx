// Folhas de modelo dos CENÁRIOS do ep. 18 (ids "Folha18-<nome>" (o Remotion não aceita "_" em id)). Usam os PNG de public/ep18/fundos (rode antes:
//   cd video && node tools/fundos.mjs Fundos18 ep18 ) + as peças vivas por cima.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2 } from "../../estilo/v2/base";
import { Fogueira2 } from "../../estilo/v2/cenario2";
import { CabecaDeitada } from "../../curtos/05-celular-na-cama/elenco_casal";
import type { Folha } from "./folhas";
import {
  B18, C18, CamaFrente, CENARIOS18, ChamaLamparina, D18, DR18, E18, EstrelasPisca, FrestaLuz, G18, GL18, LuaNuvem, M18, NOMES18, P18, PoeiraFeixe, Q18, QN18, R18,
} from "./cenarios";

type Pt = [number, number];
type Guia = { chao?: number; livre?: [number, number, number, number][]; pontos?: [string, number, number][] };
/** guias de composição: linha do chão (pés), retângulos livres para personagem, pontos de encaixe */
export const GUIAS18: Record<string, Guia> = {
  quartoMadrugada: { chao: Q18.parede, livre: [[1440, 520, 400, 300], [1140, 780, 400, 220]], pontos: [["travesseiro", ...Q18.cama], ["cobertor", Q18.cx, Q18.linhaCobertor], ["relógio", ...Q18.relogio], ["sentinela", ...Q18.sentinela], ["ajoelhar", ...Q18.ajoelhar]] },
  quartoMadrugadaPaz: { chao: Q18.parede, livre: [[1440, 520, 400, 300], [1140, 780, 400, 220]], pontos: [["travesseiro", ...Q18.cama], ["sentinela", ...Q18.sentinela]] },
  palacioNoite: { chao: 918, livre: [[560, 360, 420, 560]], pontos: [["almofada", ...P18.almofada], ["chama", ...P18.chama]] },
  cavernaDeserto: { chao: 900, livre: [[540, 330, 420, 570], [1140, 420, 420, 480]], pontos: [["assento", ...C18.assento], ["fogo", ...C18.fogo]] },
  ceuDeserto: { chao: D18.chao, livre: [[260, 120, 820, 560]], pontos: [["ninho", ...D18.ninho]] },
  banheiro: { chao: B18.sentar[1], livre: [[580, 360, 400, 560]], pontos: [["mãe senta", ...B18.sentar], ["torneira", ...B18.torneira]] },
  estradaTarde: { chao: E18.chao, livre: [[440, 400, 860, 560]], pontos: [["sombra", ...E18.sombra]] },
  getsemani: { chao: G18.chao, livre: [[620, 420, 680, 520], [320, 560, 360, 260]], pontos: [["pedra", ...G18.pedra], ["ajoelhar", ...G18.ajoelhar], ["discípulos", ...G18.discipulos]] },
  celaRomana: { chao: 880, livre: [[520, 340, 1000, 560]], pontos: [["banco", ...R18.banco], ["guarda", ...R18.guarda], ["luz", ...R18.luzChao]] },
  mesaPapel: { livre: [[M18.papel.x + 40, M18.papel.y + 40, M18.papel.w - 80, M18.papel.h - 80]] },
  diaRua: { chao: DR18.calcada, livre: [[560, 360, 800, 520]], pontos: [["centro", ...DR18.centro]] },
  noiteQuarto: { chao: QN18.parede, pontos: [["travesseiro", ...QN18.cama], ["cobertor", QN18.cx, QN18.linhaCobertor], ["relógio", ...QN18.relogio]] },
  ceuGloria: { livre: [[520, 160, 880, 720]], pontos: [["luz", ...GL18.luz]] },
};

/** peças vivas que completam cada fundo (para a folha mostrar como fica no vídeo) */
const vivo = (n: string, a: number): React.ReactNode => {
  switch (n) {
    case "palacioNoite": return <ChamaLamparina a={a} />;
    case "cavernaDeserto": return <g filter="url(#t2)"><Fogueira2 x={C18.fogo[0]} y={C18.fogo[1]} s={1.1} /></g>;
    case "celaRomana": return <PoeiraFeixe a={a + 3} />;
    case "banheiro": return <FrestaLuz a={a} k={0.6} />;
    case "ceuDeserto": return <EstrelasPisca a={a} seed={3} />;
    case "getsemani": return <LuaNuvem a={a} k={0.12} />;
    default: return null;
  }
};

const Rotulo: React.FC<{ t: string; x: number; y: number; tam?: number }> = ({ t, x, y, tam = 26 }) => (
  <div style={{ position: "absolute", left: x, top: y, padding: "2px 10px", background: "rgba(42,27,21,0.82)", color: "#fdf3cf", fontFamily: FONTE.mao, fontSize: tam, borderRadius: 6, whiteSpace: "nowrap" }}>{t}</div>
);
const Fundo: React.FC<{ n: string }> = ({ n }) => <Img src={staticFile(`ep18/fundos/${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }} />;
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>
);
const GuiaSvg: React.FC<{ g: Guia; esp?: number }> = ({ g, esp = 1 }) => (
  <g>
    {/* zonas reservadas: letreiro/rastreador (x<790, y<300) e faixa de apoio (y 950–1030) */}
    <rect x={0} y={0} width={790} height={300} fill="#c2513a" opacity={0.16} />
    <rect x={460} y={950} width={1000} height={80} fill="#c2513a" opacity={0.16} />
    {g.chao !== undefined && <path d={`M0 ${g.chao} L1920 ${g.chao}`} stroke="#ff4a2a" strokeWidth={5 * esp} strokeDasharray={`${24 * esp} ${14 * esp}`} />}
    {g.livre?.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="#7fe07a" opacity={0.14} stroke="#3fae3a" strokeWidth={5 * esp} strokeDasharray={`${20 * esp} ${12 * esp}`} />)}
    {g.pontos?.map(([t, x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={12 * esp} fill="#ffe14a" stroke="#2a1b15" strokeWidth={4 * esp} />
        <text x={x + 18 * esp} y={y - 12 * esp} fontFamily={FONTE.mao} fontSize={30 * esp} fill="#fffaf0" stroke="#2a1b15" strokeWidth={6 * esp} paintOrder="stroke">{t}</text>
      </g>
    ))}
  </g>
);

const CW = 480, CH = 270, ESC = (CW - 12) / 1920;
const Grade: React.FC<{ guias?: boolean; titulo: string }> = ({ guias, titulo }) => (
  <AbsoluteFill style={{ background: "#2a1b15" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
    {NOMES18.map((n, i) => {
      const x = (i % 4) * CW + 6, y = Math.floor(i / 4) * CH + 6;
      return (
        <div key={n} style={{ position: "absolute", left: x, top: y, width: CW - 12, height: (CW - 12) * 9 / 16, overflow: "hidden", borderRadius: 6 }}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${ESC})`, transformOrigin: "0 0" }}>
            <Fundo n={n} />
            <Svg>{vivo(n, 0.4)}{guias && GUIAS18[n] && <GuiaSvg g={GUIAS18[n]} esp={2.2} />}</Svg>
          </div>
          <Rotulo t={`${i + 1} · ${n}`} x={6} y={(CW - 12) * 9 / 16 - 40} tam={24} />
        </div>
      );
    })}
    <div style={{ position: "absolute", left: CW + 30, top: 3 * CH + 40, width: 3 * CW - 60, color: "#fdf3cf", fontFamily: FONTE.mao, fontSize: 40, lineHeight: 1.25 }}>
      {titulo}
      {guias && <div style={{ fontSize: 28, opacity: 0.9 }}>vermelho tracejado = chão (pés) · verde = espaço livre p/ personagem · amarelo = encaixes · rosado = zonas reservadas (letreiro / faixa)</div>}
      {!guias && <div style={{ fontSize: 28, opacity: 0.9 }}>{"<F n=\"nome\" />  ·  peças vivas: CamaFrente, ChamaLamparina, LuaNuvem, EstrelasPisca, PoeiraFeixe, FrestaLuz (+ Fogueira2)"}</div>}
    </div>
  </AbsoluteFill>
);
const FolhaCenarios: React.FC = () => <Grade titulo="Ep. 18 — cenários (Estilo Mascote v2)" />;
const FolhaGuias: React.FC = () => <Grade guias titulo="Ep. 18 — cenários: guias de composição" />;

/** quarto com a CamaFrente ao vivo e uma cabeça deitada de teste (quadro 0: madrugada · quadro 1: paz) */
const FolhaQuarto: React.FC = () => {
  const f = useCurrentFrame(), k = f >= 1 ? 1 : 0;
  const n = k ? "quartoMadrugadaPaz" : "quartoMadrugada";
  const [cx] = Q18.cama;
  return (
    <AbsoluteFill>
      <Fundo n={n} />
      <Svg>
        <TintaDefs ferver={false} /><Defs2 />
        <g transform={`translate(${cx} ${Q18.linhaCobertor}) scale(1.25)`} filter="url(#t2)"><CabecaDeitada quem="ela" id="tst" virado="cima" expr={k ? "dorme" : "surpresa"} /></g>
        <CamaFrente k={k} />
        <GuiaSvg g={{ chao: Q18.parede, pontos: [["relógio", ...Q18.relogio], ["sentinela", ...Q18.sentinela], ["ajoelhar", ...Q18.ajoelhar]] }} />
      </Svg>
      <Rotulo t={`${n} + CamaFrente k=${k} (cabeça de teste: CabecaDeitada do curto 05, escala 1,25)`} x={20} y={1020} tam={30} />
    </AbsoluteFill>
  );
};

/** peças vivas animadas (90 quadros) sobre recortes dos fundos */
const FolhaVivos: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cel = (n: string, i: number, foco: Pt, z: number, filho: React.ReactNode) => {
    const x = (i % 2) * 960, y = Math.floor(i / 2) * 540;
    return (
      <div key={n} style={{ position: "absolute", left: x, top: y, width: 960, height: 540, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 480 - foco[0] * z, top: 270 - foco[1] * z, width: 1920, height: 1080, transform: `scale(${z})`, transformOrigin: "0 0" }}>
          <Fundo n={n} />
          <Svg>{filho}</Svg>
        </div>
        <Rotulo t={n} x={10} y={490} tam={28} />
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: "#2a1b15" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver={false} /><Defs2 /></svg>
      {cel("palacioNoite", 0, [1180, 700], 1.1, <ChamaLamparina a={a} />)}
      {cel("getsemani", 1, [1300, 330], 0.9, <LuaNuvem a={a} k={a / 3} />)}
      {cel("celaRomana", 2, [860, 620], 0.8, <PoeiraFeixe a={a} />)}
      {cel("banheiro", 3, [900, 640], 0.85, <FrestaLuz a={a} k={0.5 + 0.5 * Math.sin(a * 2)} dourada={a / 3} />)}
    </AbsoluteFill>
  );
};

export const FOLHAS_CENARIOS: Folha[] = [
  { id: "Folha18-Cenarios", C: FolhaCenarios },
  { id: "Folha18-CenariosGuias", C: FolhaGuias },
  { id: "Folha18-Quarto", C: FolhaQuarto, quadros: 2 },
  { id: "Folha18-CenariosVivos", C: FolhaVivos, quadros: 90 },
];
// para quem quiser o cenário ao vivo pelo nome
export { CENARIOS18 };
