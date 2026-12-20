// Ep. 20 — QUADRO 0 compartilhado: a imagem do gancho (quadro 0 = CAPA) e do LOOP (últimos ~0,5 s do final).
// Sala à noite em close: três retratos da família (bisavô, avô, pai) com olhos roxos acesos; de cada um desce uma corrente preta
// que se junta e se fecha no tornozelo da ovelha de camiseta ("você"), que pula de susto. Placa do topo "TUA FAMÍLIA É / AMALDIÇOADA?" (HUD).
// O gancho (0 s) e o final usam EXATAMENTE estas peças, para o loop fechar liso.
// Uso num Plano: { de, cam: CAM_QUADRO0, cena: (a) => <CenaQuadro0 a={a} ... />, hud: (a) => <PlacaQuadro0 a={a} /> }
import React from "react";
import { Easing } from "remotion";
import type { Plano } from "./comum";
import { ir } from "./comum";
import { OvelhaFam, Sala20, Sofa20, Retrato20, Corrente20, Grilhao20, curva } from "./elenco20";
import type { Papel } from "./elenco20";
import { Letreiro9 } from "../../curtos/09-portas/elenco_portas";

const c01 = (x: number) => Math.min(1, Math.max(0, x));
const f1 = (n: number) => n.toFixed(1);
type Pt = [number, number];
export const Q0 = {
  ovelha: { x: 560, y: 1290, s: 1.85 },
  /** tornozelo direito da ovelha (onde fecha o grilhão), em coordenadas da cena */
  tornozelo: [560 + 32 * 1.85, 1290 - 14 * 1.85] as Pt,
  retratos: [
    { papel: "bisavo" as Papel, x: 175, y: 625, w: 200, h: 250, torto: -5, oval: true },
    { papel: "avo" as Papel, x: 425, y: 590, w: 210, h: 260, torto: 3, oval: false },
    { papel: "pai" as Papel, x: 672, y: 640, w: 196, h: 244, torto: -2, oval: false },
  ],
  sofa: { x: 560, y: 1330, w: 760 },
  placa: [530, 330] as Pt,
  cam: { z0: 1.0, z1: 1.05, x: 540, y: 960 },
} as const;
/** v2B (repost): pergunta de identificação, sem rotular a família — "Tua família repete os mesmos erros? Não é maldição." (hookscore 100) */
export const TITULO_PLACA: string[] = ["TUA FAMÍLIA REPETE", "OS MESMOS ERROS?"];
/** hora do quadro 0: fim de tarde quente (v1 era noite roxa e assombrada, afastava no feed) */
export const HORA_Q0 = 0.42;

/** câmera do quadro 0: empurra de 1,00 a 1,05 em volta de (540, 960) ao longo do plano */
export const CAM_QUADRO0: Plano["cam"] = (a, de, ate) => [ir(a, de, ate, Q0.cam.z0, Q0.cam.z1), Q0.cam.x, Q0.cam.y];

/** caminho de cada corrente: sai da base do retrato, faz uma barriga e chega no tornozelo */
export const caminhoCorrente = (i: number): Pt[] => {
  const r = Q0.retratos[i];
  const [tx, ty] = Q0.tornozelo;
  const sx = r.x, sy = r.y + r.h / 2 - 6;
  const meio: Pt = [(sx + tx) / 2 + (i - 1) * -60 + (i === 1 ? -90 : 0), Math.max(sy, ty) - 120 + i * 40];
  return curva([[sx, sy], [sx + (tx - sx) * 0.15, sy + 160], meio, [tx + (i - 1) * 24, ty - 90], [tx, ty]], 10);
};

/**
 * Cena do quadro 0 (DENTRO da câmera).
 * prende 0..1: as correntes descem dos retratos (0 = ainda não saíram; 1 = presas no tornozelo, grilhão fechado).
 * assombra 0..1: retratos roxos com olhos acesos + véu roxo na sala.
 * pulo 0..1: impulso do susto (a ovelha sobe e a boina/chapéu dos retratos treme) — anime 0→1→0 no início.
 * estoura 0..1: o "Não." — as correntes explodem em elos voando e o grilhão some (use só no gancho; no loop fica 0).
 * susto 0..1: 0 = ovelha tranquila (sorrindo, olhando o celular); 1 = assustada (medo, suor, mãos pra cima).
 * O quadro 0 de verdade = prende ≈ 0,92 (fechando), assombra 1, pulo ≈ 0,6, susto 1.
 */
export const CenaQuadro0: React.FC<{ a: number; prende?: number; assombra?: number; pulo?: number; estoura?: number; susto?: number; hora?: number; id?: string }> = ({
  a, prende = 1, assombra = 0, pulo = 0, estoura = 0, susto = 1, hora = HORA_Q0, id = "q0",
}) => {
  const O = Q0.ovelha;
  const sus = c01(susto);
  const k = c01(prende);
  const fecha = c01((k - 0.86) / 0.14);
  const tremeR = 3 * Math.sin(a * 41) * c01(assombra) * (1 - estoura);
  return (
    <g>
      <Sala20 a={a} hora={hora} sombrio={0.75 * assombra * (1 - estoura)} chao={1300} janela={[900, 560]} abajur={[930, 1300]} id={`${id}sl`} />
      {/* retratos na parede */}
      {Q0.retratos.map((r, i) => (
        <g key={i} transform={`translate(${f1(r.x + tremeR * (i % 2 ? 1 : -1))} ${f1(r.y - pulo * 6 * (i === 1 ? 1 : 0.5))})`}>
          <Retrato20 a={a} id={`${id}r${i}`} papel={r.papel} w={r.w} h={r.h} torto={r.torto + tremeR * 0.6} oval={r.oval} assombra={assombra * (1 - estoura)} expr={estoura > 0.5 ? "ri" : "feliz"} />
        </g>
      ))}
      <g transform={`translate(${Q0.sofa.x} ${Q0.sofa.y})`}><Sofa20 parte="fundo" w={Q0.sofa.w} /></g>
      {/* correntes (atrás da ovelha, chegam no tornozelo) */}
      {[0, 1, 2].map((i) => (
        <Corrente20 key={i} pts={caminhoCorrente(i)} k={c01(k * 1.08 - i * 0.04)} elo={30} brilho={assombra} estoura={estoura} a={a} seed={i * 7 + 1} />
      ))}
      {/* a ovelha (você) */}
      <g transform={`translate(${O.x} ${f1(O.y - 70 * pulo)}) scale(${O.s}) rotate(${f1(sus > 0.5 ? 3 * Math.sin(a * 30) * pulo : 0)})`}>
        <OvelhaFam
          id={`${id}ov`} papel="voce"
          expr={sus > 0.5 ? "medo" : "feliz"} reacao={sus > 0.5}
          maoE={sus > 0.5 ? [-124, -160 - 24 * pulo] : [-70, -62]} maoD={sus > 0.5 ? [120, -150 - 24 * pulo] : [70, -62]}
          olhar={sus > 0.5 ? [-3, -5] : [0, 2]} incl={sus > 0.5 ? -5 : 0} passo={sus > 0.5 ? 0.35 : 0} orelha={sus > 0.5 ? 0.4 : 0}
        />
      </g>
      {/* grilhão no tornozelo (por cima do pé) */}
      {k > 0.8 && estoura < 0.3 && (
        <g transform={`translate(${f1(Q0.tornozelo[0])} ${f1(Q0.tornozelo[1] - 70 * pulo)})`} opacity={1 - c01(estoura / 0.3)}>
          <Grilhao20 fecha={fecha} s={1.15} brilho={assombra} a={a} />
        </g>
      )}
      <g transform={`translate(${Q0.sofa.x} ${Q0.sofa.y})`}><Sofa20 parte="frente" w={Q0.sofa.w} /></g>
    </g>
  );
};

/** placa do topo (HUD, fora da câmera): "TUA FAMÍLIA É / AMALDIÇOADA?" — já está na tela no quadro 0 (sem pop) */
export const PlacaQuadro0: React.FC<{ a: number; de?: number; ate?: number }> = ({ a, de = -10, ate }) => (
  <Letreiro9 a={a} de={de} ate={ate} linhas={TITULO_PLACA} destaque="OS MESMOS ERROS?" x={Q0.placa[0]} y={Q0.placa[1]} tam={84} id="q0Pl" />
);

/** curva das correntes do quadro 0 em diante (a = tempo absoluto): já começam quase presas e fecham o grilhão em ~0,35 s */
export const prendeQuadro0 = (a: number) => 0.9 + 0.1 * Easing.out(Easing.back(2))(c01((a + 0.02) / 0.35));
/** impulso do pulo do susto do quadro 0 */
export const puloQuadro0 = (a: number) => Math.max(0, Math.sin(c01((a + 0.12) / 0.55) * Math.PI));
