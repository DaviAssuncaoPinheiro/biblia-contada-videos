// Folha de verificação do CASAL do curto 05 (Carneiro + Ovelhinha). Composição: FolhaCasal (mudo, 3 quadros).
//   quadro 0 = poses (em pé, sentado, ajoelhado, costas) · quadro 1 = expressões · quadro 2 = CabecaDeitada + MaoCasco
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/folhaCasal.tsx node tools/stills.mjs FolhaCasal <prefixo> 0,1,2 1
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { COR, TintaDefs } from "../../../estilo/tintaPapel";
import { Defs2 } from "../../../estilo/v2/base";
import { CabecaDeitada, Carneiro, DoCasal, ExprCasal, MaoCasco, MaosDadas, Ovelhinha, QuemCasal } from "../elenco_casal";

const L = "#3b2416";
const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; cor?: string }> = ({ x, y, t, tam = 30, cor = L }) => (
  <text x={x} y={y} textAnchor="middle" fontSize={tam} fill={cor} fontFamily="sans-serif" fontWeight={600}>{t}</text>
);

/** celular de teste (o de verdade é do outro lote) */
const Fone: React.FC<{ rot?: number }> = ({ rot = 0 }) => (
  <g transform={`rotate(${rot}) translate(0 -18)`}>
    <rect x={-14} y={-24} width={28} height={46} rx={6} fill="#2c2f3a" stroke={L} strokeWidth={3.4} />
    <rect x={-10} y={-19} width={20} height={34} rx={3} fill="#7fd3ff" />
  </g>
);

const Cobertor: React.FC<{ x: number; y: number; w: number; h?: number; cor?: string }> = ({ x, y, w, h = 120, cor = "#c9b8e8" }) => (
  <g>
    <path d={`M${x - w / 2} ${y} C${x - w / 4} ${y - 8} ${x + w / 4} ${y + 6} ${x + w / 2} ${y - 2} L${x + w / 2} ${y + h} L${x - w / 2} ${y + h} Z`} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M${x - w / 2} ${y + 14} C${x - w / 4} ${y + 6} ${x + w / 4} ${y + 20} ${x + w / 2} ${y + 12}`} fill="none" stroke={L} strokeWidth={3} opacity={0.5} />
  </g>
);

const Travesseiro: React.FC<{ x: number; y: number; w?: number; h?: number }> = ({ x, y, w = 230, h = 120 }) => (
  <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={40} fill="#f4f1fb" stroke={L} strokeWidth={4} />
);

const Poses: React.FC = () => (
  <g>
    <Txt x={540} y={120} t="CASAL — poses" tam={52} />
    {/* em pé */}
    <g transform="translate(290 620) scale(1.4)" filter="url(#t2)"><Carneiro id="a1" expr="feliz" maoD={[96, -156]} /></g>
    <g transform="translate(790 620) scale(1.4)" filter="url(#t2)"><Ovelhinha id="a2" expr="fala" boca={0.8} vira={-0.3} maoE={[-84, -120]} /></g>
    <Txt x={290} y={680} t="Carneiro · pé · acena" />
    <Txt x={790} y={680} t="Ovelhinha · pé · fala" />
    {/* sentados na cama com celular, luzTela 1 (cobertor de teste) */}
    <g transform="translate(290 1080) scale(1.3)" filter="url(#t2)">
      <Carneiro id="b1" pose="sentado" expr="ri" luzTela={1} maoD={[30, -110]} maoE={[-30, -100]} objD={<Fone rot={-10} />} camada="corpo" />
    </g>
    <Cobertor x={290} y={1080 - 60} w={330} h={110} />
    <g transform="translate(290 1080) scale(1.3)" filter="url(#t2)">
      <Carneiro id="b1b" pose="sentado" expr="ri" luzTela={1} maoD={[30, -110]} maoE={[-30, -100]} objD={<Fone rot={-10} />} camada="bracos" />
    </g>
    <g transform="translate(790 1080) scale(1.3)" filter="url(#t2)">
      <Ovelhinha id="b2" pose="sentado" expr="sono" luzTela={0.7} maoE={[-20, -96]} objE={<Fone rot={8} />} camada="corpo" />
    </g>
    <Cobertor x={790} y={1080 - 60} w={330} h={110} cor="#f3c9bd" />
    <g transform="translate(790 1080) scale(1.3)" filter="url(#t2)">
      <Ovelhinha id="b2b" pose="sentado" expr="sono" luzTela={0.7} maoE={[-20, -96]} objE={<Fone rot={8} />} camada="bracos" />
    </g>
    <Txt x={290} y={1166} t="sentado · luzTela 1" />
    <Txt x={790} y={1166} t="sentado · sono · luz .7" />
    {/* ajoelhados orando e de costas */}
    <g transform="translate(160 1500) scale(1.05)" filter="url(#t2)"><Carneiro id="c1" pose="ajoelhado" expr="reza" vira={0.35} incl={4} /></g>
    <g transform="translate(410 1500) scale(1.05)" filter="url(#t2)"><Ovelhinha id="c2" pose="ajoelhado" expr="reza" vira={-0.35} incl={-4} /></g>
    <g transform="translate(675 1500) scale(1.05)" filter="url(#t2)"><Carneiro id="c3" pose="costas" luzTela={1} /></g>
    <g transform="translate(925 1500) scale(1.05)" filter="url(#t2)"><Ovelhinha id="c4" pose="costas" /></g>
    <Txt x={285} y={1545} t="ajoelhados · reza" />
    <Txt x={800} y={1545} t="costas (ele c/ luz)" />
    {/* extra: segurando celular em pé, medo, desconfia */}
    <g transform="translate(180 1860) scale(0.95)" filter="url(#t2)"><Carneiro id="d1" expr="desconfia" vira={0.3} maoD={[40, -96]} objD={<Fone />} luzTela={0.6} /></g>
    <g transform="translate(420 1860) scale(0.95)" filter="url(#t2)"><Ovelhinha id="d2" expr="medo" reacao maoE={[-44, -150]} maoD={[44, -150]} /></g>
    <g transform="translate(660 1860) scale(0.95)" filter="url(#t2)"><Carneiro id="d3" expr="triste" incl={-5} /></g>
    <g transform="translate(900 1860) scale(0.95)" filter="url(#t2)"><Ovelhinha id="d4" expr="ri" maoE={[-90, -150]} maoD={[90, -150]} /></g>
  </g>
);

const EXPRS: ExprCasal[] = ["feliz", "ri", "doce", "fala", "triste", "surpresa", "medo", "firme", "reza", "sono", "dorme", "desconfia"];
const Expressoes: React.FC = () => (
  <g>
    <Txt x={540} y={100} t="CASAL — expressões (sentado)" tam={48} />
    {EXPRS.map((e, i) => {
      const col = i % 2, lin = Math.floor(i / 2);
      const x = 270 + col * 540, y = 430 + lin * 288;
      return (
        <g key={e}>
          {(["ele", "ela"] as QuemCasal[]).map((q, j) => (
            <g key={q} transform={`translate(${x + (j ? 112 : -112)} ${y}) scale(0.9)`} filter="url(#t2)">
              <DoCasal quem={q} id={`e${i}${q}`} pose="sentado" expr={e} />
            </g>
          ))}
          <Txt x={x} y={y - 236} t={e} tam={32} />
        </g>
      );
    })}
  </g>
);

const Deitadas: React.FC = () => {
  const cel = (x: number, y: number, q: QuemCasal, props: Partial<React.ComponentProps<typeof CabecaDeitada>>, nome: string, i: number, cor: string) => (
    <g key={i}>
      <Travesseiro x={x} y={y - 70} />
      <g transform={`translate(${x} ${y})`} filter="url(#t2)"><CabecaDeitada quem={q} id={`h${i}`} {...props} camada="cabeca" /></g>
      <Cobertor x={x} y={y} w={250} h={70} cor={cor} />
      <g transform={`translate(${x} ${y})`} filter="url(#t2)"><CabecaDeitada quem={q} id={`hb${i}`} {...props} camada="braco" /></g>
      <Txt x={x} y={y + 64} t={nome} tam={24} />
    </g>
  );
  const AZ = "#b9c6ea", CO = "#f3c9bd";
  return (
    <g>
      <Txt x={540} y={90} t="CabecaDeitada · vista lado" tam={44} />
      {cel(140, 340, "ele", { vista: "lado", virado: "cima", expr: "dorme" }, "ele · cima · dorme", 0, AZ)}
      {cel(400, 340, "ele", { vista: "lado", virado: "frente", lado: 1, expr: "fala", boca: 0.6 }, "ele · frente → · fala", 1, AZ)}
      {cel(670, 340, "ela", { vista: "lado", virado: "frente", lado: -1, expr: "ri" }, "ela · frente ← · ri", 2, CO)}
      {cel(940, 340, "ela", { vista: "lado", virado: "costas", lado: 1 }, "ela · costas", 3, CO)}
      {cel(140, 620, "ela", { vista: "lado", virado: "frente", lado: 1, expr: "sono", luzTela: 1, bracoFora: [92, -66], segura: <Fone rot={-20} /> }, "ela · sono · luz + fone", 4, CO)}
      {cel(400, 620, "ele", { vista: "lado", virado: "costas", lado: -1, luzTela: 1 }, "ele · costas · luz", 5, AZ)}
      {cel(670, 620, "ele", { vista: "lado", virado: "frente", lado: -1, expr: "desconfia" }, "ele · desconfia", 6, AZ)}
      {cel(940, 620, "ela", { vista: "lado", virado: "cima", expr: "feliz", bracoFora: [-84, -26] }, "ela · cima · braço", 7, CO)}
      <Txt x={540} y={760} t="vista cima" tam={44} />
      {cel(140, 1000, "ele", { vista: "cima", virado: "cima", expr: "dorme" }, "ele · cima · dorme", 8, AZ)}
      {cel(400, 1000, "ela", { vista: "cima", virado: "cima", expr: "doce" }, "ela · cima · doce", 9, CO)}
      {cel(670, 1000, "ele", { vista: "cima", virado: "frente", lado: -1, expr: "sono", luzTela: 1, bracoFora: [-112, -52], segura: <Fone rot={20} /> }, "ele · ← · luz + fone", 10, AZ)}
      {cel(940, 1000, "ela", { vista: "cima", virado: "frente", lado: 1, expr: "sono", luzTela: 1, bracoFora: [112, -52], segura: <Fone rot={-20} /> }, "ela · → · luz + fone", 11, CO)}
      {cel(140, 1270, "ele", { vista: "cima", virado: "costas", lado: 1 }, "ele · costas", 12, AZ)}
      {cel(400, 1270, "ela", { vista: "cima", virado: "costas", lado: -1 }, "ela · costas", 13, CO)}
      {cel(670, 1270, "ele", { vista: "cima", virado: "frente", lado: 1, expr: "dorme" }, "ele · → · dorme", 14, AZ)}
      {cel(940, 1270, "ela", { vista: "cima", virado: "frente", lado: -1, expr: "dorme" }, "ela · ← · dorme", 15, CO)}
      <Txt x={540} y={1400} t="MaoCasco (close) · mãos dadas" tam={44} />
      <rect x={60} y={1430} width={960} height={440} rx={20} fill="#e9e2f4" stroke={L} strokeWidth={4} />
      <g filter="url(#t2)">
        <g transform="translate(130 1640) scale(0.75)"><MaoCasco quem="ele" rot={0} braco={240} /></g>
        <g transform="translate(270 1640) scale(0.75)"><MaoCasco quem="ela" rot={0} aberta={1} braco={240} /></g>
        <g transform="translate(690 1690) scale(0.8)"><MaosDadas junta={1} /></g>
      </g>
      <Txt x={200} y={1860} t="ele · ela aberta" tam={24} />
      <Txt x={690} y={1860} t="MaosDadas junta=1" tam={24} />
    </g>
  );
};

const Folha: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: COR.papel }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <TintaDefs ferver={false} /><Defs2 />
        <rect width={1080} height={1920} fill="#efe3c8" />
        {f === 0 ? <Poses /> : f === 1 ? <Expressoes /> : <Deitadas />}
      </svg>
    </AbsoluteFill>
  );
};

registerRoot(() => <Composition id="FolhaCasal" component={Folha} durationInFrames={3} fps={30} width={1080} height={1920} />);
