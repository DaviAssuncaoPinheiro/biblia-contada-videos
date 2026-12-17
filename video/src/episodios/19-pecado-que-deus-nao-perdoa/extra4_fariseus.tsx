// Ep. 19 — FARISEUS no estilo Mascote v2 (usados nas partes 4 e 5). Pés na origem, escala da família v2 (Pessoa2 ≈ 372).
// Túnica branca, manto azul-escuro (capa) com franjas, touca/turbante branco com faixa azul, FILACTÉRIO (caixinha preta) na testa,
// barba longa, cara fechada (expr "firme"). Antipáticos, mas fofos.
//
// EXPORTS
//  FARISEU2 (barba escura, touca)  ·  FARISEU2B (barba grisalha, turbante, mais largo)   — presets de Pessoa2 (Omit<Pessoa2Props,"id">)
//  POSE_F = { cruza, aponta, placaAlto, placaPeito, parado, dorme }  → {maoE, maoD, dedoD?}  (coordenadas da Pessoa2 em pé)
//  Fariseu {...Pessoa2Props, filacterio=true, franjas=true, bocaT: "torta"|"grita"|"ronco"|"carranca"|null, a (s, p/ o ronco)}
//          bocaT troca a boca por cima da barba (sorriso torto, grito, ronco de boca aberta, boca pra baixo).
//  Fa {...FariseuProps, x, y, s, ss, rot, esp, a, k, olho}  → Fariseu posicionado (pisca sozinho), igual ao Ps do comum.
//  FariseuDeitado {id, a, pre=FARISEU2, cobertor="#7f8fb8", travesseiro=true, ronco=true, sorriso=true}
//          dormindo de barriga pra cima, visto de cima (rosto pra câmera), cabeça à ESQUERDA. Origem = centro do colchão;
//          ocupa ≈ x −250..270, y −90..90 (s=1). CABECA_DEITADO = ponto da boca (p/ soltar Zzz).
import React from "react";
import { Pt } from "../../estilo/v2/base";
import { M } from "../../estilo/v2/ovelha2";
import { PELE, Pessoa2, Pessoa2Props } from "../../estilo/v2/pessoa2";
import { SS } from "../../estilo/dinamica";
import { Em, pisca } from "../04-como-vai-ser-o-ceu/kit";
import { cl, f1, st } from "../18-ansiedade-falta-de-fe/elenco_util";

const L = M.linha;
type Pre = Omit<Pessoa2Props, "id">;

export const FARISEU2: Pre = {
  tunica: "#f8f3e6", faixa: null, manto: { tipo: "capa", cor: "#30507c", cor2: "#243d63" },
  cabeca: "touca", cabecaCor: "#f8f3e6", cabecaCor2: "#30507c", barba: "longa", barbaCor: "#3a2a20", cabelo: "#3a2a20", pele: PELE.media,
};
export const FARISEU2B: Pre = {
  tunica: "#f4efe2", faixa: null, manto: { tipo: "capa", cor: "#3b3f74", cor2: "#2d305c" },
  cabeca: "turbante", cabecaCor: "#f6f1e4", barba: "longa", barbaCor: "#d8d0c2", cabelo: "#d8d0c2", pele: PELE.clara, larg: 1.14,
};

export const POSE_F = {
  cruza: { maoE: [40, -160] as Pt, maoD: [-40, -152] as Pt },
  aponta: { maoE: [-62, -132] as Pt, maoD: [124, -238] as Pt, dedoD: true },
  placaAlto: { maoE: [-46, -318] as Pt, maoD: [46, -318] as Pt },
  placaPeito: { maoE: [-58, -196] as Pt, maoD: [58, -196] as Pt },
  parado: { maoE: [-66, -128] as Pt, maoD: [66, -128] as Pt },
  dorme: { maoE: [-30, -150] as Pt, maoD: [30, -150] as Pt },
};

const claro = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.3 * ((n >> 16) & 255) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255) > 150;
};

/** filactério: caixinha preta presa na testa por uma tira (coordenadas da Pessoa2) */
const Filacterio: React.FC<{ turbante?: boolean }> = ({ turbante }) => {
  const y = turbante ? -322 : -320;
  return (
    <g>
      <path d={`M-56 ${y + 8} C-34 ${y - 2} 34 ${y - 2} 56 ${y + 8}`} stroke="#2b2326" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M-13 ${y + 2} L13 ${y + 2} L12 ${y - 22} L-12 ${y - 22} Z`} fill="#2b2326" {...st(3.4)} />
      <path d={`M-12 ${y - 22} L-6 ${y - 28} L17 ${y - 28} L12 ${y - 22} Z M12 ${y - 22} L17 ${y - 28} L17 ${y - 4} L13 ${y + 2} Z`} fill="#463a3e" {...st(2.6)} />
      <path d={`M-7 ${y - 16} l8 0`} stroke="#f6efe0" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** boca alternativa por cima da barba (y da boca barbada = −264) */
const BocaF: React.FC<{ tipo: "torta" | "grita" | "ronco" | "carranca"; barba: string; a: number }> = ({ tipo, barba, a }) => {
  const y = -264, cor = claro(barba) ? L : "#f6dcbc";
  return (
    <g>
      <ellipse cx={0} cy={y} rx={17} ry={tipo === "grita" ? 14 : 10} fill={barba} />
      {tipo === "torta" && <path d={`M-11 ${y + 1} q9 6 17 0 q5 -4 8 -11`} stroke={cor} strokeWidth={3.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      {tipo === "carranca" && <path d={`M-9 ${y + 4} q9 -8 18 0`} stroke={cor} strokeWidth={3.4} fill="none" strokeLinecap="round" />}
      {tipo === "grita" && <path d={`M-12 ${y - 6} q12 -5 24 0 q-1 20 -12 20 q-11 0 -12 -20 z`} fill={M.boca} stroke={L} strokeWidth={3} strokeLinejoin="round" />}
      {tipo === "ronco" && <ellipse cx={0} cy={y + 1} rx={7} ry={f1(5 + 3.5 * (0.5 + 0.5 * Math.sin(a * 2.6)))} fill={M.boca} stroke={L} strokeWidth={3} />}
    </g>
  );
};

export type FariseuProps = Pessoa2Props & { filacterio?: boolean; franjas?: boolean; bocaT?: "torta" | "grita" | "ronco" | "carranca" | null; a?: number };

export const Fariseu: React.FC<FariseuProps> = ({ filacterio = true, franjas = true, bocaT = null, a = 0, ...p }) => {
  const vira = p.vira ?? 0, incl = p.incl ?? 0, larg = p.larg ?? 1;
  const barba = p.barbaCor ?? p.cabelo ?? "#3a2a20";
  return (
    <g>
      {/* franjas (tsitsit) azuis pendendo da barra do manto, atrás das pernas */}
      {franjas && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 84 * larg} -30)`}>
          {[0, 1, 2].map((i) => <path key={i} d={`M${i * 6 - 6} 0 q${l * 2} 10 ${l * 1 + i * 2 - 2} ${20 + i * 2}`} stroke="#30507c" strokeWidth={3} fill="none" strokeLinecap="round" />)}
        </g>
      ))}
      <Pessoa2 {...p} expr={p.expr ?? "firme"} />
      <g transform={`rotate(${incl} 0 -246)`}>
        {filacterio && <g transform={`translate(${f1(vira * 3)} 0)`}><Filacterio turbante={p.cabeca === "turbante"} /></g>}
        {bocaT && <g transform={`translate(${f1(vira * 14)} 0)`}><BocaF tipo={bocaT} barba={barba} a={a} /></g>}
      </g>
    </g>
  );
};

type Pos = { x: number; y: number; s?: number; ss?: Pt; rot?: number; esp?: boolean; a: number; k?: number; olho?: Pt };
/** Fariseu posicionado (pisca sozinho; `olho` em px como o Ps do comum) */
export const Fa: React.FC<FariseuProps & Pos> = ({ x, y, s = 1, ss = [1, 1], rot = 0, esp, a, k = 3, olho = [0, 0], vira, ...p }) => (
  <Em x={x} y={y} s={s} rot={rot} espelho={esp}><SS s={ss}>
    <Fariseu piscar={pisca(a, k)} vira={vira ?? cl(olho[0] / 26, -1, 1) * 0.7} a={a} {...p} />
  </SS></Em>
);

/** ponto da boca do FariseuDeitado (origem do Zzz), coordenadas locais */
export const CABECA_DEITADO: Pt = [-170, 0];

/** Fariseu dormindo de barriga pra cima (visto de cima), cabeça à esquerda, roncando de boca aberta com sorriso satisfeito. */
export const FariseuDeitado: React.FC<{ id: string; a: number; pre?: Pre; cobertor?: string; travesseiro?: boolean; ronco?: boolean; sorriso?: boolean }> = ({
  id, a, pre = FARISEU2, cobertor = "#7f8fb8", travesseiro = true, ronco = true, sorriso = true,
}) => {
  const resp = Math.sin(a * 2.6);
  return (
    <g>
      {/* colchão */}
      <path d="M-300 -70 C-300 -96 300 -96 300 -70 L304 74 C304 96 -304 96 -304 74 Z" fill="#e9dcc0" {...st()} />
      {travesseiro && <path d="M-330 -60 C-344 -60 -346 54 -330 56 C-300 62 -238 62 -214 56 C-200 50 -200 -56 -214 -62 C-238 -68 -300 -66 -330 -60 Z" fill="#fbf6ea" {...st()} />}
      {/* o fariseu: Pessoa2 girada (cabeça à esquerda) */}
      <g transform="translate(-206 0) rotate(-90) translate(0 300)">
        <Fariseu id={id} {...pre} {...POSE_F.dorme} expr="olhos-fechados" bocaT={ronco ? "ronco" : null} a={a} franjas={false} />
        {sorriso && (
          <g opacity={0.95}>
            <path d="M-34 -281 q-6 -6 -12 -2 M34 -281 q6 -6 12 -2" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
      {/* cobertor por cima do corpo, sobe e desce com a respiração */}
      <path d={`M-112 ${f1(-84 - 4 * resp)} C-60 ${f1(-96 - 6 * resp)} 160 ${f1(-92 - 4 * resp)} 280 -80 L286 70 C150 ${f1(86 + 3 * resp)} -60 ${f1(88 + 3 * resp)} -112 ${f1(80 + 4 * resp)} C-128 30 -128 -30 -112 ${f1(-84 - 4 * resp)} Z`}
        fill={cobertor} {...st()} />
      <path d={`M-112 ${f1(-84 - 4 * resp)} C-128 -30 -128 30 -112 ${f1(80 + 4 * resp)} L-86 ${f1(82 + 4 * resp)} C-100 30 -100 -30 -86 ${f1(-86 - 4 * resp)} Z`} fill="#f8f3e6" {...st(3)} />
      <path d="M-40 -60 C20 -40 80 -50 150 -66 M-30 40 C40 56 120 50 200 34" stroke={L} strokeWidth={2.6} fill="none" opacity={0.35} strokeLinecap="round" />
    </g>
  );
};
