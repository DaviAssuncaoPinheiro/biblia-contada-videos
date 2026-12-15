// Folhas de modelo + testes de movimento do GRUPO A: DR. MIOLO, TUM-TUM, VOCÊ e BUCHO.
// Cada folha (1 quadro) segue o padrão da FolhaGlobi: giro com `vira`, expressões (bustos), paleta, notas, poses de ação
// tiradas do storyboard e uma miniatura de 100 px. Os Mov* (8 s) mostram os ciclos que o ep. 01 usa.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  C, DefsCorpo, Em, Expr, FONTE, Massa, Pt, SW, acao, amassa, arco, c01, ir, lerp, mola, piscar, respira,
  tagarela, tremor, useUid,
} from "../base";
import { Cabecalho, FundoFolha, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Miolo } from "../personagens/miolo";
import { TumTum } from "../personagens/tumtum";
import { Voce } from "../personagens/voce";
import { Bucho } from "../personagens/bucho";
import { Gota } from "../personagens/gota";

/* ================================================================== OBJETOS DE CENA (só deste grupo) */

/** polegar pra cima (joinha) — põe em objD/objE; a mão fechada cobre a base */
const Polegar: React.FC<{ cor: string; sombra: string; r?: number }> = ({ cor, sombra, r = 20 }) => (
  <Massa d={`M${-r * 0.36} ${-r * 0.3} L${-r * 0.36} ${-r * 2.05} A${r * 0.36} ${r * 0.36} 0 0 1 ${r * 0.36} ${-r * 2.05} L${r * 0.36} ${-r * 0.3} Z`} cor={cor} sombra={sombra} luz={3} brilho={null} sw={SW * 0.85} />
);

/** painel com alavanca. Origem = pé do painel. `ang` (graus, 0 = em pé): +20 = solta (pra longe), −80 = puxada (pra perto). Pega em `pegaAlavanca`. */
const PIVO: Pt = [0, -150], BRACO = 120;
const pegaAlavanca = (ang: number): Pt => [PIVO[0] + Math.sin((ang * Math.PI) / 180) * BRACO, PIVO[1] - Math.cos((ang * Math.PI) / 180) * BRACO];
const Alavanca: React.FC<{ ang: number; luz?: number }> = ({ ang, luz = 0 }) => {
  const [hx, hy] = pegaAlavanca(ang);
  return (
    <g>
      <Massa d="M-70 -150 L70 -150 L76 0 L-76 0 Z" cor={C.metal} sombra={C.metalS} luz={10} brilho={[-40, -130, 14, 6, 0]} corBrilho={C.metalB}>
        <path d="M-50 -40 L50 -40" stroke={C.metalS} strokeWidth={4} />
      </Massa>
      {[-1, 1].map((l) => <circle key={l} cx={l * 54} cy={-134} r={5} fill={C.metalS} stroke={C.linha} strokeWidth={2.4} />)}
      {/* lampadinhas: verde acende quando puxa */}
      <circle cx={-30} cy={-90} r={13} fill={luz > 0.5 ? "#7cff5a" : "#2f6b12"} stroke={C.linha} strokeWidth={4} />
      {luz > 0.5 && <circle cx={-30} cy={-90} r={20} fill="#a6f23a" opacity={0.6} filter="url(#glowP)" />}
      <circle cx={30} cy={-90} r={13} fill={luz > 0.5 ? "#7a1f1f" : "#ff3b3b"} stroke={C.linha} strokeWidth={4} />
      <text x={0} y={-52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill={C.linha}>ÁCIDO</text>
      {/* trilho + braço */}
      <path d="M-30 -150 A40 40 0 0 1 30 -150" fill={C.metalS} stroke={C.linha} strokeWidth={4} />
      <path d={`M${PIVO[0]} ${PIVO[1]} L${hx} ${hy}`} stroke={C.linha} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${PIVO[0]} ${PIVO[1]} L${hx} ${hy}`} stroke={C.metalB} strokeWidth={8} strokeLinecap="round" />
      <circle cx={PIVO[0]} cy={PIVO[1]} r={10} fill={C.metalS} stroke={C.linha} strokeWidth={4} />
      <Massa d={`M${hx - 22} ${hy} A22 22 0 1 1 ${hx + 22} ${hy} A22 22 0 1 1 ${hx - 22} ${hy} Z`} cor={C.verm} sombra="#b01e2a" luz={6} brilho={[hx - 8, hy - 9, 7, 4]} sw={SW} />
    </g>
  );
};

/** frasco (erlenmeyer) com ácido borbulhando e vapor; origem no fundo do frasco */
const Frasco: React.FC<{ a: number; vapor?: number; sopro?: number }> = ({ a, vapor = 1, sopro = 0 }) => {
  const id = useUid("fr");
  const corpo = "M-10 -74 L-10 -50 L-34 -8 C-38 0 -34 6 -26 6 L26 6 C34 6 38 0 34 -8 L10 -50 L10 -74 Z";
  return (
    <g>
      <clipPath id={id}><path d={corpo} /></clipPath>
      <path d="M-28 -2 L28 -2 L14 -34 L-14 -34 Z" fill={C.acidoBrilho} opacity={0.7} filter="url(#glowP)" />
      <path d={corpo} fill="#e8f7ff" opacity={0.55} />
      <g clipPath={`url(#${id})`}>
        <path d={`M-40 ${-30 + Math.sin(a * 5) * 2} Q-10 ${-36 + Math.sin(a * 5) * 3} 0 -30 T40 ${-30 - Math.sin(a * 5) * 2} L40 10 L-40 10 Z`} fill={C.acido} />
        {[0, 1, 2, 3].map((i) => { const p = (a * 0.9 + i * 0.27) % 1; return <circle key={i} cx={-14 + i * 9} cy={-4 - p * 26} r={2.5 + (i % 2) * 1.5} fill="none" stroke={C.acidoB} strokeWidth={2} opacity={Math.sin(p * Math.PI)} />; })}
      </g>
      <path d={corpo} fill="none" stroke={C.linha} strokeWidth={SW * 0.9} strokeLinejoin="round" />
      <path d="M-14 -76 L14 -76" stroke={C.linha} strokeWidth={9} strokeLinecap="round" />
      <path d="M-4 -46 L-22 -14" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      {vapor > 0 && [0, 1, 2].map((i) => {
        const p = (a * 0.7 + i / 3) % 1, x = Math.sin(p * 6 + i) * 8 + p * 40 * sopro, y = -84 - p * 70;
        return <circle key={i} cx={x} cy={y} r={6 + p * 10} fill="#d9ffb0" opacity={vapor * 0.75 * (1 - p)} stroke={C.linha} strokeWidth={2} strokeOpacity={0.35 * (1 - p)} />;
      })}
    </g>
  );
};

/** barra de ferro "FERRO"; origem no centro. `derrete` 0…1 escorre a ponta direita */
const BarraFerro: React.FC<{ derrete?: number }> = ({ derrete = 0 }) => (
  <g>
    {derrete > 0 && [0, 1].map((i) => <path key={i} d={`M${44 + i * 10} 14 q4 ${12 + derrete * 26 * (1 - i * 0.4)} 0 ${16 + derrete * 30 * (1 - i * 0.4)}`} stroke="#ff8a2a" strokeWidth={9 - i * 2} strokeLinecap="round" fill="none" />)}
    <Massa d="M-86 -16 L72 -16 C80 -16 84 -10 84 -2 C84 8 78 16 70 16 L-86 16 C-92 16 -92 -16 -86 -16 Z" cor="#8e98a6" sombra="#5d6674" luz={6} brilho={[-50, -10, 30, 3, 0]} corBrilho="#e4ebf3" opBrilho={0.8}>
      {derrete > 0 && <ellipse cx={80} cy={0} rx={30 * derrete + 6} ry={22} fill="#ff8a2a" opacity={0.9} />}
    </Massa>
    <text x={-6} y={9} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={26} fill="#3a3d46" letterSpacing={2}>FERRO</text>
  </g>
);

/** telão-mapa de guerra (para o Miolo apontar). Origem no canto sup. esquerdo, 520 × 330. `alvo` 0…1 acende as setas */
const MapaGuerra: React.FC<{ a: number; alvo?: number }> = ({ a, alvo = 0 }) => (
  <g>
    <rect x={-14} y={-14} width={548} height={358} rx={22} fill="#5b5f6b" stroke={C.linha} strokeWidth={6} />
    <rect x={0} y={0} width={520} height={330} rx={12} fill="#1d3b4a" stroke={C.linha} strokeWidth={4} />
    <g opacity={0.25}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 65} 0 L${i * 65} 330 M0 ${i * 41} L520 ${i * 41}`} stroke="#7fd8f5" strokeWidth={1.5} />)}</g>
    {/* estômago em J */}
    <path d="M150 60 C210 50 260 80 270 130 C280 170 270 190 262 200 C276 202 300 192 312 176 C330 158 360 170 352 196 C340 236 296 262 248 268 C200 290 130 290 90 262 C40 232 30 160 60 110 C80 76 112 62 150 60 Z" fill="none" stroke="#7fd8f5" strokeWidth={5} strokeDasharray="14 8" />
    {/* comida chegando (X) e ácido */}
    <g transform="translate(150 20)"><path d="M-14 -10 L14 18 M14 -10 L-14 18" stroke={C.verm} strokeWidth={7} strokeLinecap="round" /></g>
    {[[120, 200], [170, 226], [220, 210]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y - 16} C${x + 6} ${y - 6} ${x + 10} ${y} ${x + 10} ${y + 4} A10 10 0 0 1 ${x - 10} ${y + 4} C${x - 10} ${y} ${x - 6} ${y - 6} ${x} ${y - 16} Z`} fill={C.acido} stroke={C.linha} strokeWidth={3} />
    ))}
    {/* setas de ataque */}
    {[[150, 44, 150, 120], [400, 90, 300, 150], [430, 280, 300, 230]].map(([x0, y0, x1, y1], i) => {
      const on = c01(alvo * 3 - i), pul = 0.5 + 0.5 * Math.sin(a * 8 + i);
      const ang = Math.atan2(y1 - y0, x1 - x0);
      return (
        <g key={i} opacity={0.35 + 0.65 * on}>
          <path d={`M${x0} ${y0} L${x1} ${y1}`} stroke={on > 0.5 ? C.amarelo : "#7fd8f5"} strokeWidth={8 + pul * 2 * on} strokeLinecap="round" strokeDasharray={on > 0.5 ? "none" : "12 10"} />
          <path d={`M${x1} ${y1} l${Math.cos(ang + 2.6) * 26} ${Math.sin(ang + 2.6) * 26} M${x1} ${y1} l${Math.cos(ang - 2.6) * 26} ${Math.sin(ang - 2.6) * 26}`} stroke={on > 0.5 ? C.amarelo : "#7fd8f5"} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    })}
    <text x={20} y={316} fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill="#7fd8f5" letterSpacing={3}>MAPA DE GUERRA · ESTÔMAGO</text>
    <circle cx={494} cy={26} r={9} fill={Math.sin(a * 6) > 0 ? C.verm : "#7a1f1f"} />
  </g>
);

/** guerra em miniatura (conteúdo da janela de raio-X): parede de carne, lago de ácido e 2 Gotas pulando */
const MiniGuerra: React.FC<{ a: number }> = ({ a }) => (
  <g>
    <rect x={-60} y={-60} width={120} height={120} fill={C.carne} />
    {[-30, -12, 6].map((y, i) => <path key={i} d={`M-60 ${y} Q-20 ${y - 10} 0 ${y} T60 ${y}`} fill="none" stroke={C.carneS} strokeWidth={4} opacity={0.6} />)}
    <path d={`M-60 ${14 + Math.sin(a * 3) * 2} Q-30 ${8 + Math.sin(a * 3 + 1) * 3} 0 ${14} T60 ${14 + Math.sin(a * 3 + 2) * 2} L60 60 L-60 60 Z`} fill={C.acido} />
    <path d={`M-60 ${14 + Math.sin(a * 3) * 2} Q-30 ${8 + Math.sin(a * 3 + 1) * 3} 0 ${14} T60 ${14 + Math.sin(a * 3 + 2) * 2}`} fill="none" stroke={C.acidoB} strokeWidth={3} />
    {[0, 1].map((i) => {
      const t = (a * 0.8 + i * 0.5) % 1, h = Math.sin(t * Math.PI) * 26;
      return <Em key={i} x={-16 + i * 30} y={16 - h} s={0.2}><Gota a={a} seed={i + 1} sombra={false} expr="maroto" /></Em>;
    })}
    <Em x={0} y={-20} s={0.16}><Bucho expr="feliz" sombra={false} /></Em>
  </g>
);

/* ================================================================== MODELO DE FOLHA */

type CfgFolha = {
  nome: string; papel: string; frase: string; cor: string; folha?: string;
  giro: { vistas: [number, string][]; render: (vira: number, i: number) => React.ReactNode; escala: number; alturas: [number, string][] };
  exprs: { lista: [Expr, string][]; render: (e: Expr, i: number) => React.ReactNode; recorte: [number, number, number, number]; escala: number };
  paleta: [string, string][]; notas: string[];
  poses: { lista: [React.ReactNode, string][]; escala: number; chao?: number; xs?: number[] };
  mini: { render: React.ReactNode; escala: number };
};

const CHAO_GIRO = 560;
/** guia de altura com os rótulos numa coluna própria à direita (não passam por cima dos bonecos) */
const GuiaAlturaA: React.FC<{ x0: number; x1: number; xr: number; chao: number; alturas: [number, string][] }> = ({ x0, x1, xr, chao, alturas }) => (
  <g>
    <path d={`M${x0} ${chao} L${xr} ${chao}`} stroke={C.linha} strokeWidth={3} />
    {alturas.map(([h, t], i) => (
      <g key={i}>
        <path d={`M${x0} ${chao - h} L${x1} ${chao - h}`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="10 10" opacity={0.6} />
        <path d={`M${x1 + 6} ${chao - h} L${xr} ${chao - h}`} stroke={C.linhaLonge} strokeWidth={2} opacity={0.8} />
        <text x={xr} y={chao - h - 7} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linhaLonge}>{t}</text>
      </g>
    ))}
  </g>
);
const Busto: React.FC<{ x: number; yb: number; recorte: [number, number, number, number]; escala: number; children: React.ReactNode }> = ({ x, yb, recorte, escala, children }) => {
  const id = useUid("bu");
  const [rx, ry, rw, rh] = recorte;
  return (
    <g>
      <rect x={x - 94} y={yb - rh * escala - 8} width={188} height={rh * escala + 12} rx={18} fill="#fff" stroke={C.linha} strokeWidth={3} opacity={0.9} />
      <g transform={`translate(${x} ${yb}) scale(${escala}) translate(0 ${-(ry + rh)})`}>
        <clipPath id={id}><rect x={rx} y={ry} width={rw} height={rh} rx={20 / escala} /></clipPath>
        <g clipPath={`url(#${id})`}>{children}</g>
      </g>
    </g>
  );
};

const FolhaModelo: React.FC<{ cfg: CfgFolha }> = ({ cfg }) => {
  const { giro, exprs, poses } = cfg;
  const nV = giro.vistas.length, nP = poses.lista.length;
  return (
    <FundoFolha>
      <Cabecalho nome={cfg.nome} papel={cfg.papel} frase={cfg.frase} cor={cfg.cor} folha={cfg.folha ?? "folha de modelo"} />
      {/* GIRO */}
      <Secao x={44} y={172} texto="giro (turnaround)" />
      <GuiaAlturaA x0={40} x1={905} xr={1030} chao={CHAO_GIRO} alturas={giro.alturas.map(([h, t]) => [h * giro.escala, t] as [number, string])} />
      {giro.vistas.map(([v, t], i) => {
        const x = 40 + (865 / nV) * (i + 0.5);
        return (
          <g key={i}>
            <Em x={x} y={CHAO_GIRO} s={giro.escala}>{giro.render(v, i)}</Em>
            <Rotulo x={x} y={CHAO_GIRO + 40} texto={t} tam={28} />
          </g>
        );
      })}
      {/* PALETA + NOTAS + MINIATURA */}
      <Secao x={1070} y={172} texto="paleta" />
      <Paleta x={1070} y={222} cores={cfg.paleta} col={3} />
      <Notas x={1060} y={384} w={580} titulo="regras do personagem" linhas={cfg.notas} />
      <Em x={1770} y={590} s={cfg.mini.escala}>{cfg.mini.render}</Em>
      <text x={1770} y={622} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.linhaLonge}>100 px · ainda lê</text>
      <path d="M1690 490 L1850 490 M1690 590 L1850 590" stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="6 6" opacity={0.6} />
      {/* EXPRESSÕES */}
      <Secao x={44} y={668} texto="expressões" />
      {exprs.lista.map(([e], i) => (
        <Busto key={i} x={40 + 196 * (i % 5) + 98} yb={862 + Math.floor(i / 5) * 182} recorte={exprs.recorte} escala={exprs.escala}>{exprs.render(e, i)}</Busto>
      ))}
      {exprs.lista.map(([, t], i) => <Rotulo key={i} x={40 + 196 * (i % 5) + 98} y={862 + Math.floor(i / 5) * 182 + 30} texto={t} tam={27} />)}
      {/* POSES */}
      <Secao x={1060} y={668} texto="poses de ação (storyboard)" />
      {poses.lista.map(([el, t], i) => {
        const x = poses.xs?.[i] ?? 1060 + (830 / nP) * (i + 0.5);
        return (
          <g key={i}>
            <Em x={x} y={poses.chao ?? 1015} s={poses.escala}>{el}</Em>
            <Rotulo x={x} y={1060} texto={t} tam={26} />
          </g>
        );
      })}
    </FundoFolha>
  );
};

/* ================================================================== DR. MIOLO */

export const FolhaMiolo: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "DR. MIOLO", papel: "O CÉREBRO · comandante da sala de controle", cor: C.mioloS,
    frase: "“ATENÇÃO, TODAS AS UNIDADES! ALMOÇO À VISTA!”",
    giro: {
      vistas: [[-0.75, "3/4 esq."], [-0.35, "leve esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Miolo vira={v} expr="determinado" pisca={piscar(a, i + 2)} maoE={[-80, -62]} maoD={[80, -62]} />,
      escala: 0.66, alturas: [[320, "320 · topo"], [208, "olhos"], [122, "gravata"], [36, "jaleco"]],
    },
    exprs: {
      lista: [["determinado", "comando"], ["fala", "dando ordem"], ["bravo", "bravo"], ["surpresa", "uau!"], ["panico", "ALERTA!"], ["feliz", "orgulho"], ["ri", "rindo"], ["triste", "triste"], ["maroto", "esperto"], ["tonto", "pane"]],
      render: (e) => (
        <Miolo expr={e} sombra={false} boca={e === "fala" ? 0.6 : 0} alerta={e === "panico" ? 0.8 : 0}
          maoE={e === "panico" ? [-118, -250] : e === "maroto" ? [-50, -150] : [-80, -62]} maoD={e === "panico" ? [118, -250] : e === "fala" ? [110, -190] : [80, -62]}
          dedoD={e === "fala"} dedoE={e === "maroto"} />
      ),
      recorte: [-150, -336, 300, 232], escala: 0.58,
    },
    paleta: [["cérebro", C.miolo], ["sombra/giros", C.mioloS], ["brilho", C.mioloB], ["jaleco", "#fbfcff"], ["gravata", "#e5323f"], ["aro dourado", "#d6a948"], ["megafone", C.amarelo], ["calça", "#5b4a72"], ["linha", C.linha]],
    notas: ["giros = 'minhocas' em relevo (sombra + brilho)", "sulco central SEMPRE marcado", "olhos ATRÁS da lente; sobrancelha por cima do aro", "megafone na mão direita, ondas amarelas", "alerta = cérebro fica vermelho"],
    poses: {
      lista: [
        [<g><Em x={110} y={-400} s={0.4}><MapaGuerra a={a} alvo={1} /></Em><Miolo vira={0.45} expr="determinado" olhar={[0.8, -0.3]} maoD={[170, -236]} dedoD maoE={[-80, -66]} /></g>, "aponta no mapa"],
        [<Miolo vira={0.35} expr="bravo" boca={0.85} megafone grito={1} a={0.25} megaAng={-10} maoD={[68, -150]} maoE={[-74, -54]} fechaE={1} incl={4} />, "grita no megafone"],
        [<Miolo expr="panico" alerta={1} boca={0.9} maoE={[-118, -262]} maoD={[118, -262]} />, "ALERTA VERMELHO"],
      ], escala: 0.64, xs: [1150, 1480, 1790],
    },
    mini: { render: <Miolo expr="determinado" />, escala: 100 / 320 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== TUM-TUM */

export const FolhaTumTum: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "TUM-TUM", papel: "O CORAÇÃO · medroso, bate forte com qualquer susto", cor: C.coracaoS,
    frase: "“Tá tudo bem? Tá tudo bem?! NÃO TÁ TUDO BEM!”",
    giro: {
      vistas: [[-0.7, "3/4 esq."], [-0.35, "leve esq."], [0, "frente"], [0.35, "leve dir."], [0.7, "3/4 dir."]],
      render: (v, i) => <TumTum vira={v} expr="medo" pisca={piscar(a, i + 4)} maoE={[-100, -92]} maoD={[100, -92]} />,
      escala: 0.7, alturas: [[278, "278 · aorta"], [232, "lóbulos"], [150, "olhos"], [52, "ponta"]],
    },
    exprs: {
      lista: [["medo", "medo (padrão)"], ["panico", "PÂNICO"], ["surpresa", "susto!"], ["triste", "chorão"], ["tonto", "desmaio"], ["feliz", "aliviado"], ["ri", "rindo"], ["determinado", "coragem!"], ["sono", "batendo devagar"], ["piscadinha", "piscadinha"]],
      render: (e) => (
        <TumTum expr={e} sombra={false} suor={e === "panico" || e === "medo" ? 1 : 0} a={0.4}
          maoE={e === "panico" ? [-60, -168] : e === "determinado" ? [-84, -170] : [-104, -104]} maoD={e === "panico" ? [60, -168] : e === "determinado" ? [84, -170] : e === "piscadinha" ? [110, -190] : [104, -104]}
          fechaE={e === "determinado" ? 1 : 0.5} fechaD={e === "determinado" ? 1 : 0.5} dedoD={e === "piscadinha"} />
      ),
      recorte: [-150, -296, 300, 246], escala: 0.55,
    },
    paleta: [["coração", C.coracao], ["sombra", C.coracaoS], ["brilho", C.coracaoB], ["veia cava", C.veia], ["veia sombra", C.veiaS], ["tênis", "#fffaf3"], ["sola", C.veia], ["suor", "#bfeaff"], ["linha", C.linha]],
    notas: ["topete = aorta (arco) + 2 galhos + veia azul", "bate SEMPRE: tum-tum duplo (batida(a, bpm))", "medo = 70 bpm · pânico = 180+ bpm", "pânico: treme + sua em arco + se abraça", "vasinhos coronários só nas laterais"],
    poses: {
      lista: [
        [<TumTum expr="panico" bate={0.02} bpm={180} suor={1} a={0.5} treme={0} abraca />, "se abraça em pânico"],
        [<g transform="translate(0 -40)"><TumTum expr="surpresa" s={[0.9, 1.12]} maoE={[-118, -230]} maoD={[118, -230]} passo={0.8} sombra={false} /><path d="M-30 50 L30 50" stroke={C.linha} strokeWidth={0} /></g>, "pulo de susto"],
        [<TumTum expr="determinado" bate={0.03} bpm={90} maoE={[-100, -96]} maoD={[112, -262]} fechaE={1} fechaD={1} />, "coragem!"],
      ], escala: 0.8,
    },
    mini: { render: <TumTum expr="medo" />, escala: 100 / 280 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== VOCÊ */

export const FolhaVoce: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "VOCÊ", papel: "O HUMANO · dono do corpo, come tranquilo sem saber da guerra", cor: C.laranja,
    frase: "“Hmm… que hambúrguer bom.”  (lá dentro: GUERRA)",
    giro: {
      vistas: [[-0.8, "3/4 esq."], [-0.4, "leve esq."], [0, "frente"], [0.4, "leve dir."], [0.8, "3/4 dir."]],
      render: (v, i) => <Voce vira={v} expr="feliz" pisca={piscar(a, i + 1)} />,
      escala: 0.7, alturas: [[392, "392 · topete"], [272, "olhos"], [206, "gola"], [92, "barra"]],
    },
    exprs: {
      lista: [["feliz", "feliz (padrão)"], ["ri", "rindo"], ["fala", "falando"], ["surpresa", "hã?!"], ["maroto", "estômago de ferro"], ["piscadinha", "piscadinha"], ["nojo", "eca"], ["sono", "soneca pós-almoço"], ["medo", "dor de barriga"], ["feliz", "mastigando"]],
      render: (e, i) => (
        <Voce expr={e} sombra={false} boca={e === "fala" ? 0.6 : 0} mastiga={i === 9 ? 1 : 0} a={0.15} pisca={i === 9 ? 1 : 0}
          maoE={e === "medo" ? [-30, -150] : [-80, -108]} maoD={e === "piscadinha" ? [104, -250] : e === "medo" ? [30, -140] : [80, -108]} dedoD={e === "piscadinha"} />
      ),
      recorte: [-120, -412, 240, 222], escala: 0.6,
    },
    paleta: [["pele", C.pele], ["pele sombra", C.peleS], ["cabelo", "#7a4a2a"], ["moletom", C.laranja], ["mol. sombra", "#d9621a"], ["forro capuz", C.azul], ["jeans", "#4a78c2"], ["tênis", "#fffaf3"], ["linha", C.linha]],
    notas: ["cabeça = quase metade da altura", "franja em 3 mechas + topete", "moletom laranja, forro azul, cordão branco", "janela de raio-X: círculo na barriga, aro metal", "mastigando: bochecha estufa e alterna o lado"],
    poses: {
      lista: [
        [<Voce sentado mesa hamburguer={1} mastiga={1} a={0.2} expr="feliz" pisca={1} maoE={[-74, -98]} maoD={[74, -130]} />, "comendo na mesa"],
        [<Voce expr="feliz" vira={0.15} janela={<MiniGuerra a={a} />} maoE={[-118, -214]} fechaE={0.15} maoD={[86, -104]} olhar={[-0.2, 0.8]} />, "janela de raio-X"],
        [<Voce expr="maroto" vira={-0.2} maoD={[96, -262]} dobraD={0.55} fechaD={1} maoE={[-60, -110]} fechaE={1} />, "“estômago de ferro”"],
      ], escala: 0.66,
    },
    mini: { render: <Voce expr="feliz" />, escala: 100 / 392 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== BUCHO */

export const FolhaBucho: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cfg: CfgFolha = {
    nome: "BUCHO", papel: "O ESTÔMAGO · mestre de obras do ácido, meio exibido", cor: C.buchoDobra,
    frase: "“Ácido que derrete metal? Aqui é a obra, parceiro.”",
    giro: {
      vistas: [[-0.7, "3/4 esq."], [-0.3, "leve esq."], [0, "frente"], [0.35, "leve dir."], [0.7, "3/4 dir."]],
      render: (v, i) => <Bucho vira={v} expr="feliz" pisca={piscar(a, i + 3)} maoE={[-150, -100]} maoD={[118, -130]} />,
      escala: 0.54, alturas: [[326, "326 · capacete"], [178, "olhos"], [56, "base do bojo"]],
    },
    exprs: {
      lista: [["feliz", "feliz (padrão)"], ["ri", "rindo"], ["maroto", "exibido"], ["determinado", "à obra!"], ["surpresa", "opa!"], ["medo", "a parede?!"], ["bravo", "bravo"], ["triste", "triste"], ["nojo", "eca"], ["piscadinha", "piscadinha"]],
      render: (e) => (
        <Bucho expr={e} sombra={false} lanterna={e === "determinado" ? 1 : 0}
          maoE={e === "medo" ? [-90, -228] : [-170, -128]} maoD={e === "medo" ? [60, -236] : e === "piscadinha" ? [150, -250] : [140, -170]} dedoD={e === "piscadinha"} />
      ),
      recorte: [-170, -340, 350, 260], escala: 0.52,
    },
    paleta: [["bucho", C.bucho], ["sombra", C.buchoS], ["brilho", C.buchoB], ["pregas", C.buchoDobra], ["capacete", C.amarelo], ["capac. sombra", C.amareloS], ["bota", "#8a5a34"], ["lanterna", "#fff3a0"], ["linha", C.linha]],
    notas: ["corpo em 'J': bojo à esq., piloro à dir.", "pregas = ondinhas na barriga (roncam)", "capacete SEMPRE; lanterna acende na ação", "gesto forte: antecipa MUITO, puxa rápido", "exibido: peito pra frente, joinha"],
    poses: {
      lista: [
        [<g><Em x={235} y={0}><Alavanca ang={-80} luz={1} /></Em><Bucho expr="bravo" incl={-10} vira={0.3} maoD={[235 + pegaAlavanca(-80)[0], pegaAlavanca(-80)[1]]} fechaD={1} maoE={[-170, -200]} /></g>, "puxa a alavanca"],
        [<Bucho expr="surpresa" vira={0.3} maoD={[96, -130]} fechaD={0.9} objD={<g transform="translate(-6 22)"><Frasco a={a} sopro={1} /></g>} maoE={[-166, -110]} fechaE={1} />, "assopra o frasco"],
        [<Bucho expr="medo" maoE={[-96, -104]} maoD={[90, -104]} fechaE={1} fechaD={1} objE={<g transform="translate(93 0)"><BarraFerro derrete={0.8} /></g>} />, "barra de FERRO"],
        [<Bucho expr="piscadinha" vira={0.2} maoD={[150, -176]} fechaD={1} objD={<Polegar cor={C.bucho} sombra={C.buchoS} />} maoE={[-150, -120]} />, "joinha"],
      ], escala: 0.5, xs: [1130, 1420, 1620, 1800],
    },
    mini: { render: <Bucho expr="feliz" />, escala: 100 / 326 },
  };
  return <FolhaModelo cfg={cfg} />;
};

/* ================================================================== TESTES DE MOVIMENTO */

const PalcoMov: React.FC<{ titulo: string; cor: string; fase: string; tempo: number; children: React.ReactNode; fundo?: string; chao?: string }> = ({ titulo, cor, fase, tempo, children, fundo = "#fff1f3", chao = "#f6c9d1" }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg width={1920} height={1080}>
      <DefsCorpo />
      <ellipse cx={960} cy={906} rx={760} ry={44} fill={chao} />
      {children}
      <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={cor} stroke={C.linha} strokeWidth={8} paintOrder="stroke">{titulo}</text>
      <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{fase}</text>
      <text x={1860} y={90} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill={C.linhaLonge}>{tempo.toFixed(2)} s</text>
    </svg>
  </AbsoluteFill>
);

/** MOV MIOLO (8 s): 0–4 s levanta o megafone, antecipa (puxa o ar) e GRITA; 4–8 s vira pro mapa, aponta e bate nele falando */
export const MovMiolo: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const S = 1.55;
  let el: React.ReactNode, fase: string, x = 1110, tr: Pt = [0, 0];
  const pis = piscar(a, 7);
  if (a < 4) {
    const sobe = ir(a, 0.4, 0.9, 0, 1, (k) => 1 - Math.pow(1 - k, 3));
    const maoD: Pt = [lerp(84, 68, sobe), lerp(-60, -150, sobe)];
    const megaAng = lerp(80, -10, sobe);
    const inspira = ir(a, 0.95, 1.35, 0, 1) * (a < 1.4 ? 1 : 0);
    const grita = a >= 1.4 && a < 3.4;
    const g = grita ? Math.min(1, (a - 1.4) / 0.08) * (a > 3.1 ? 1 - (a - 3.1) / 0.3 : 1) : 0;
    const incl = a < 1.4 ? -9 * inspira : acao(a, 1.4, -9, 7, { prep: 0.01, dur: 0.08, sobra: 0.5, assenta: 0.5 }) * (a > 3.4 ? Math.max(0, 1 - (a - 3.4) / 0.4) : 1);
    const sq = a < 1.4 ? ([1 - 0.06 * inspira, 1 + 0.07 * inspira] as Pt) : amassa(a, [1.4], 0.12, 0.4);
    tr = tremor(a, grita ? [1.4, 1.9, 2.4, 2.9] : [], 5, 0.5);
    el = <Miolo megafone megaAng={megaAng} maoD={maoD} grito={g} a={a} alerta={g * (0.6 + 0.4 * Math.sin(a * 14))}
      expr={grita ? "bravo" : inspira > 0.1 ? "surpresa" : "determinado"} boca={grita ? 0.65 + 0.35 * Math.abs(Math.sin(a * 9)) : 0}
      vira={0.35} incl={incl} s={[sq[0], sq[1]]} pisca={grita ? 0 : pis} maoE={grita ? [-70, -54] : [-80, -62]} fechaE={grita ? 1 : 0.5} />;
    fase = a < 0.9 ? "levanta o megafone" : a < 1.4 ? "antecipação: puxa o ar (inclina pra trás)" : a < 3.4 ? "GRITA: ondas + tremor + cérebro em alerta" : "assenta";
  } else {
    const t = a - 4;
    const aponta = acao(t, 0.5, 0, 1, { prep: 0.25, dur: 0.12, recuo: 0.2, sobra: 0.15 });
    const bate = Math.max(0, -Math.sin(Math.max(0, t - 1.6) * Math.PI * 2.2)) * (t > 1.6 && t < 2.5 ? 1 : 0);
    const maoE: Pt = [lerp(-80, -186, aponta) + bate * 10, lerp(-62, -232, aponta) + bate * 14];
    const vira = ir(t, 0, 0.4, 0.35, -0.45);
    el = <Miolo vira={vira} expr={t < 2.7 ? "determinado" : "fala"} boca={tagarela(t, 2.7, 3.7)} pisca={pis}
      olhar={t < 2.6 ? [-0.9, -0.3] : [0.2, 0]} maoE={maoE} dedoE={aponta > 0.3} maoD={[78, -74]} s={[1 / respira(a, 0, 0.02, 3), respira(a, 0, 0.02, 3)]} />;
    fase = t < 0.8 ? "vira e aponta (antecipa o braço)" : t < 2.6 ? "bate no mapa: “ALI!”" : "fala pra tropa";
  }
  const alvo = a < 4 ? 0 : ir(a - 4, 1.6, 2.6, 0, 1);
  return (
    <PalcoMov titulo="DR. MIOLO · teste de movimento" cor={C.miolo} fase={fase} tempo={a}>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        <Em x={300} y={330} s={1}><MapaGuerra a={a} alvo={alvo} /></Em>
        <Em x={x} y={900} s={S}>{el}</Em>
      </g>
    </PalcoMov>
  );
};

/** bpm do Tum-Tum ao longo do MovTumTum */
const bpmTum = (t: number) => (t < 2 ? 72 : t < 4.5 ? lerp(72, 190, (t - 2) / 2.5) : 190);
/** fase acumulada (batidas) — integra o bpm pra batida não pular quando acelera */
const faseTum = (t: number) => { let s = 0; const dt = 1 / 120; for (let u = 0; u < t; u += dt) s += (bpmTum(u) / 60) * dt; return s; };

/** MOV TUM-TUM (8 s): bate normal → acelera em pânico suando → pulo de susto → se abraça tremendo */
export const MovTumTum: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const bpm = bpmTum(a), fase = faseTum(a);
  const bate = (fase % 1) * (60 / bpm) + 0.0001;
  const suor = ir(a, 2.6, 4, 0, 1);
  const treme = ir(a, 3.4, 4.4, 0, 1) * (a > 4.75 && a < 5.9 ? 0 : 1);
  let y = 900, sq: Pt = [1, 1], expr: Expr = "feliz", maoE: Pt = [-104, -104], maoD: Pt = [104, -104], passo = 0;
  let rot = "";
  if (a < 2) { expr = "feliz"; rot = "batendo normal · 72 bpm (tum-tum duplo)"; }
  else if (a < 4.75) { expr = a < 3.2 ? "medo" : "panico"; rot = `acelera em pânico · ${Math.round(bpm)} bpm · sua`; maoE = [-70, -160]; maoD = [70, -160]; }
  else if (a < 5.9) {
    rot = "SUSTO: agacha → pula → amassa no pouso";
    expr = a < 5.0 ? "medo" : "surpresa";
    if (a < 5.0) { const k = ir(a, 4.75, 5.0, 0, 1); sq = [1 + 0.16 * k, 1 - 0.18 * k]; maoE = [-90, -80]; maoD = [90, -80]; }
    else if (a < 5.55) { const [, yy] = arco(a, 5.0, 5.55, [0, 0], [0, 0], 120); y = 900 + yy * 1.5; sq = [0.88, 1.14]; maoE = [-120, -236]; maoD = [120, -236]; passo = 0.7; }
    else { sq = amassa(a, [5.55], 0.22, 0.35); expr = "panico"; maoE = [-110, -200]; maoD = [110, -200]; }
  } else { expr = "panico"; rot = "se abraça tremendo (190 bpm)"; }
  const abraca = a >= 5.9;
  const exclama = a >= 5.0 && a < 5.9;
  return (
    <PalcoMov titulo="TUM-TUM · teste de movimento" cor={C.coracao} fase={rot} tempo={a}>
      {/* monitor cardíaco */}
      <g transform="translate(1340 230)">
        <rect x={0} y={0} width={480} height={170} rx={18} fill="#13262f" stroke={C.linha} strokeWidth={6} />
        <path d={Array.from({ length: 120 }, (_, i) => { const tt = a - (119 - i) / 60; const ph = faseTum(Math.max(0, tt)) % 1; const v = ph < 0.06 ? -60 * Math.sin((ph / 0.06) * Math.PI) : ph > 0.12 && ph < 0.17 ? -30 * Math.sin(((ph - 0.12) / 0.05) * Math.PI) : 0; return `${i ? "L" : "M"}${20 + i * 3.7} ${100 + v}`; }).join(" ")}
          fill="none" stroke={a > 3 ? C.verm : "#7cff5a"} strokeWidth={5} strokeLinejoin="round" />
        <text x={460} y={44} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={34} fill={a > 3 ? C.verm : "#7cff5a"}>{Math.round(bpm)} bpm</text>
      </g>
      <Em x={900} y={y} s={1.75}>
        <TumTum expr={expr} bate={bate} bpm={bpm} suor={suor} treme={treme} a={a} s={sq} abraca={abraca} maoE={maoE} maoD={maoD} passo={passo} pisca={a < 3 ? piscar(a, 2) : 0} boca={expr === "panico" ? 0.4 + 0.3 * Math.abs(Math.sin(a * 13)) : 0} sombra={y > 890} />
      </Em>
      {y < 890 && <ellipse cx={900} cy={906} rx={150 * (1 - (900 - y) / 900)} ry={22} fill="#3a0d1f" opacity={0.18} />}
      {exclama && <g transform={`translate(1190 ${y - 330}) rotate(12) scale(${mola(a, 5.0)})`}><text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={170} fill={C.amarelo} stroke={C.linha} strokeWidth={10} paintOrder="stroke">!</text></g>}
    </PalcoMov>
  );
};

/** MOV VOCÊ (8 s): sentado à mesa, sorri, morde o hambúrguer (antecipa), mastiga feliz, sorri, morde de novo. Janela de raio-X ligada. */
export const MovVoce: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const mordidas = [2.0, 5.6];
  const descanso: Pt = [84, -122], naBoca: Pt = [46, -176];
  // braço: sobe com antecipação até a boca, morde, desce
  const leva = (t0: number) => {
    if (a < t0 - 0.6 || a > t0 + 0.9) return 0;
    if (a < t0) return acao(a, t0 - 0.18, 0, 1, { prep: 0.3, dur: 0.18, recuo: 0.12, sobra: 0.05, assenta: 0.2 });
    return 1 - ir(a, t0 + 0.25, t0 + 0.9, 0, 1);
  };
  const k = Math.max(...mordidas.map(leva));
  const maoD: Pt = [lerp(descanso[0], naBoca[0], k), lerp(descanso[1], naBoca[1], k)];
  const nMord = mordidas.filter((m) => a >= m).length;
  const mastigando = mordidas.some((m) => a > m + 0.1 && a < m + 2.3);
  const masti = mastigando ? Math.min(1, ...mordidas.map((m) => (a > m ? Math.min((a - m - 0.1) / 0.2, (m + 2.3 - a) / 0.3) : 9))) : 0;
  const abre = Math.max(...mordidas.map((m) => (a > m - 0.35 && a < m ? 0.9 : 0)));
  const sorriso = (a > 4.3 && a < 5.0) || a > 7.9;
  const hit = mordidas.filter((m) => a >= m && a < m + 0.4);
  const sq = amassa(a, mordidas, 0.05, 0.3);
  return (
    <PalcoMov titulo="VOCÊ · teste de movimento" cor={C.laranja} fase={
      a < 1.4 ? "sentado, sorri pro lanche (pisca, respira)" : a < 2.0 ? "antecipa e leva à boca" : a < 4.3 ? "NHAC! mastiga feliz (bochecha alterna)" : a < 5.0 ? "sorri pra câmera" : a < 5.6 ? "segunda mordida" : "mastiga · janela de raio-X mostra a guerra"
    } tempo={a}>
      <Em x={960} y={930} s={2.1}>
        <g transform={`scale(${sq[0]} ${sq[1] * respira(a, 1, 0.012)})`}>
          <Voce sentado mesa hamburguer={nMord} mastiga={masti} a={a}
            expr={sorriso ? "ri" : abre > 0 ? "surpresa" : masti > 0.1 ? "feliz" : "feliz"} pisca={masti > 0.3 ? 1 : piscar(a, 4)}
            boca={abre} olhar={k > 0.3 ? [0.6, 0.3] : [0, 0]} maoD={maoD} maoE={[-84, -118]} fechaE={0.6} vira={0.08}
            janela={<MiniGuerra a={a} />} />
        </g>
      </Em>
      {hit.length > 0 && [0, 1, 2, 3].map((i) => {
        const t = a - hit[0], [x, y] = arco(t, 0, 0.4, [1030, 510], [1030 + 40 + i * 26, 600 + i * 10], 50);
        return <circle key={i} cx={x} cy={y} r={5} fill="#f5ad52" stroke={C.linha} strokeWidth={2} opacity={1 - t / 0.4} />;
      })}
    </PalcoMov>
  );
};

/** MOV BUCHO (8 s): 0–4,2 s puxa a alavanca com antecipação forte (hit-stop + tremor + lanterna) e dá joinha; 4,2–8 s anda */
export const MovBucho: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const S = 1.3, BX = 760, PX = BX + 235 * S, SOLTA = 20, PUXADA = -80;
  let el: React.ReactNode, rot = "", bx = BX, by = 900, tr: Pt = [0, 0], angA = SOLTA, luz = 0, estrela = 0;
  if (a < 4.2) {
    const T = 1.9; // disparo
    const hs = a >= T && a < T + 4 / 30; // hit-stop (4 quadros) no fim do puxão
    angA = a < 1.15 ? SOLTA : a < T ? lerp(SOLTA, SOLTA + 18, ir(a, 1.15, T, 0, 1, (k) => 1 - Math.pow(1 - k, 2))) : acao(a, T, SOLTA + 18, PUXADA, { prep: 0.001, dur: 0.1, sobra: 0.08, assenta: 0.4 });
    if (hs) angA = PUXADA - 8;
    const pega = pegaAlavanca(angA);
    const alcanca = ir(a, 0.7, 1.15, 0, 1);
    const maoD: Pt = [lerp(140, (PX - BX) / S + pega[0], alcanca), lerp(-170, pega[1], alcanca)];
    const ante = ir(a, 1.15, T, 0, 1);
    const pos = a >= T;
    const incl = pos ? acao(a, T, 10, -13, { prep: 0.001, dur: 0.1, sobra: 0.3 }) * (a > 3 ? 1 - ir(a, 3, 3.4, 0, 1) : 1) : 10 * ante;
    const s: [number, number] = pos ? amassa(a, [T + 0.1], 0.2, 0.4) : [1 - 0.08 * ante, 1 + 0.1 * ante];
    tr = tremor(a, [T + 0.1], 18, 0.45);
    luz = pos ? 1 : 0;
    estrela = a >= T + 0.05 && a < T + 0.2 ? 1 : 0;
    const joinha = a > 3.0;
    el = <Bucho expr={a < 1.15 ? "maroto" : !pos ? "determinado" : a < T + 0.5 ? "bravo" : joinha ? "ri" : "feliz"} pisca={piscar(a, 3)} olhar={a < 1.2 ? [0.8, 0] : [0.3, 0]}
      vira={0.3} incl={incl} s={s} maoD={joinha ? [lerp(maoD[0], 150, ir(a, 3, 3.3, 0, 1)), lerp(maoD[1], -150, ir(a, 3, 3.3, 0, 1))] : maoD} fechaD={1}
      maoE={joinha ? [-120, -250] : [-170, -128 + (ante * 20)]} fechaE={joinha ? 1 : 0.5} objE={joinha ? <Polegar cor={C.bucho} sombra={C.buchoS} /> : undefined}
      lanterna={pos ? Math.min(1, (a - T) * 6) : 0} a={a} ronco={pos && a < 2.8 ? 1 : 0} />;
    rot = a < 1.15 ? "olha a alavanca e agarra" : a < T ? "ANTECIPAÇÃO forte: estica, se inclina pra frente, empurra a alavanca pra longe" : a < T + 0.6 ? "PUXA! hit-stop 4 quadros + tremor + lanterna acende" : "assenta e dá joinha";
  } else {
    const t = a - 4.2;
    const ciclo = Math.sin(t * Math.PI * 2.4);
    bx = 520 + t * 230; by = 900 - Math.abs(Math.cos(t * Math.PI * 2.4)) * 14;
    el = <Bucho expr="feliz" vira={0.45} passo={ciclo} maoE={[-170 + ciclo * 34, -122]} maoD={[140 - ciclo * 30, -160]} incl={4 + ciclo * 2} pisca={piscar(a, 5)} lanterna={1} a={a} s={[1, 1 + 0.02 * Math.abs(ciclo)]} />;
    rot = "andando (ginga + braços em oposição + lanterna ligada)";
  }
  return (
    <PalcoMov titulo="BUCHO · teste de movimento" cor={C.bucho} fase={rot} tempo={a}>
      <g transform={`translate(${tr[0]} ${tr[1]})`}>
        {a < 4.2 && <Em x={PX} y={900} s={S}><Alavanca ang={angA} luz={luz} /></Em>}
        <Em x={bx} y={by} s={S}>{el}</Em>
        {estrela > 0 && <g transform={`translate(${PX + pegaAlavanca(PUXADA)[0] * S} ${900 + pegaAlavanca(PUXADA)[1] * S - 40})`}>
          <path d="M0 -90 L20 -24 L88 -30 L32 10 L56 76 L0 36 L-56 76 L-32 10 L-88 -30 L-20 -24 Z" fill={C.amarelo} stroke={C.linha} strokeWidth={6} strokeLinejoin="round" />
        </g>}
        {a >= 1.95 && a < 3 && <text x={PX + 120} y={420} fontFamily={FONTE.titulo} fontSize={110} fill={C.acido} stroke={C.linha} strokeWidth={9} paintOrder="stroke" transform={`rotate(-8 ${PX + 120} 420)`} opacity={1 - ir(a, 2.6, 3, 0, 1)}>HCl!</text>}
      </g>
    </PalcoMov>
  );
};

