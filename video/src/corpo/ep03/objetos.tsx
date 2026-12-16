// EP. 03 — OBJETOS NOVOS (lote B). Estilo vinil: Massa (base + sombra em crescente embaixo/direita + brilho em cima/esquerda) +
// linha única C.linha. Só luzes (sirene, lâmpadas da placa, reflexos do globo) emitem (glow). Tudo função pura das props e de `a` (s).
// Nenhum desenho reaproveitado dos eps. 01/02. A CÁPSULA é vermelho/branca — a mesma cor do CAPITÃO CÁPSULA.
//
// PEÇA              ORIGEM                         TAMANHO (escala 1)        PROPS ANIMÁVEIS
//  Comprimido       centro                          64 × 28                  rot, tipo "capsula"|"redondo", brilho
//  BalaEp03         centro                          60 × 30 (com as pontas)  cor, rot
//  CartelaBlister   centro                          150 × 250                tirados (0…21, pela ordem de leitura), rot
//  CaixaAntibiotico meio da aresta de baixo da face 230 × 130 (+ topo 40 ↑)  tampa 0…1 (abre), cartela 0…1 (sobe), tirados, rot
//  PoteBalas        meio do fundo do pote           200 × 270 (c/ tampa)     tampa 0…1 (levanta e sai pro lado), a (cintila)
//  PoteVitamina     meio do fundo do pote           150 × 240                descasca 0…1 (rótulo VITAMINA C descasca → ANTIBIÓTICO)
//  Receita          centro do papel                 250 × 330                carimbo 0…1 (cai e marca), assina 0…1 (assinatura se desenha)
//  RelogioDose      pés no chão (0,0)               190 × 240                a (ponteiros), vel, toca 0…1 (tremor + martelinho + ondas)
//  CalendarioDose   centro                          330 × 250                checks 0…7 (fração = pop do próximo ✓), a
//  CelularEnvio     centro do celular               220 × 420                toque −1…3 (linha tocada), enviado 0…1 (aviãozinho), mao, a
//  EscudoDefesa     centro do escudo                270 × 330                racha 0…1, quebra 0…1 (6 pedaços voam e caem), a
//  Virus            centro do corpo                 Ø 100 (+ espinhos 150)   expr, olhar, pisca, a (flutua), cachecol
//  SireneAlerta     meio da base no chão            120 × 130 (+ fachos)     a, vel, lig 0…1, raio (comprimento do facho)
//  PlacaAlerta      centro da placa                 360 × 210 (+ correntes)  a (pisca), pisca 0…1, balanca (°), corda
//  GloboDiscoteca   centro da bola                  Ø 160 (+ corrente)       a (gira), vel, reflexos 0…1, corda
//  BolaFenoMuco     ponto de contato no chão        Ø 120                    rot (rolando: rot = x/R em graus), quica 0…1, poeira 0…1, a
//  CarimboTexto     centro da marca de tinta        ~ (texto) × 120          k 0…1 (desce → bate → sobe), texto, cor, icone, semCabo
import React from "react";
import { C, FONTE, Massa, Pt, Risco, Rosto, Expr, SW, SWD, c01, entrada, lerp, saida, suave, useUid } from "../base";
import { h01, hE, largTexto, mistura } from "../fx";

const n1 = (v: number) => Math.round(v * 10) / 10;
const P = (p: Pt) => `${n1(p[0])} ${n1(p[1])}`;
const rret = (cx: number, cy: number, w: number, h: number, r: number) => {
  const x = cx - w / 2, y = cy - h / 2, rr = Math.min(r, w / 2, h / 2);
  return `M${n1(x + rr)} ${n1(y)} L${n1(x + w - rr)} ${n1(y)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + w)} ${n1(y + rr)} L${n1(x + w)} ${n1(y + h - rr)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + w - rr)} ${n1(y + h)} L${n1(x + rr)} ${n1(y + h)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x)} ${n1(y + h - rr)} L${n1(x)} ${n1(y + rr)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + rr)} ${n1(y)} Z`;
};
const elip = (cx: number, cy: number, rx: number, ry: number) =>
  `M${n1(cx - rx)} ${n1(cy)} A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx + rx)} ${n1(cy)} A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx - rx)} ${n1(cy)} Z`;
const poli = (pts: Pt[]) => (pts.length ? "M" + pts.map(P).join(" L") + " Z" : "");

/** paleta dos objetos do ep. 03 */
export const CP3 = {
  capVerm: "#e8384f", capVermS: "#a81d36", capVermB: "#ff9aa4", capBranco: "#fffaf3", capBrancoS: "#d9d3e4",
  caixa: "#fbfbfd", caixaS: "#d3d9e6", caixaB: "#ffffff", caixaLado: "#e4e8f1", tinta: "#23305e",
  tarja: "#e01f3d", tarjaS: "#9e1229",
  foil: "#c8d0db", foilS: "#8f99a8", foilB: "#f4f7fb", bolha: "#eaf6ff",
  vidro: "#d8f1ff", vidroS: "#8cc6e6", tampa: "#e8384f", tampaS: "#a81d36", tampaB: "#ff9aa4", fita: "#fff1b8", fitaS: "#e6cf7a",
  laranja: "#ff9a2e", laranjaS: "#d96a0e", laranjaB: "#ffd08a", tampaPote: "#fffaf3", tampaPoteS: "#d9d3e4",
  papel: "#fffdf6", papelS: "#e7e0cc", azulTinta: "#2f5fd0", verdeCheck: "#2fb86a", verdeCheckS: "#1d7f47",
  relogio: "#5fd0b5", relogioS: "#2f9b83", relogioB: "#c8f5ea", metal: "#ffd23f", metalS: "#c8921a", metalB: "#fff4b8",
  cal: "#ffffff", calTopo: "#ff5a6e", calTopoS: "#c42d48",
  cel: "#7b5cff", celS: "#4f35c4", celB: "#c5b6ff", tela: "#f6f8ff", app: "#25b38a", appS: "#16805f",
  escudo: "#5fd3a0", escudoS: "#2f9a6c", escudoB: "#c9f7e1", aro: "#ffd23f", aroS: "#c8921a",
  virus: "#7d8cf0", virusS: "#4f5cc0", virusB: "#c9d0ff", virusPonta: "#ff8fb1", virusPontaS: "#d65b84",
  sirene: "#ff2b3d", sireneS: "#b0122a", sireneB: "#ffb0b8", base: "#4a4656", baseS: "#2e2b38", baseB: "#7b7690",
  placa: "#ffd23f", placaS: "#d39d12", preto: "#2a1420",
  globo: "#c9d2de", globoS: "#7f8a9a",
  muco: "#9ee3fb", mucoS: "#4fb3dd", mucoB: "#e6faff",
  madeira: "#c98a52", madeiraS: "#8f5a2e", madeiraB: "#efc08d", borracha: "#3a3640",
} as const;
const K = CP3;

/* ================================================================== CÁPSULA / BALA */

/** COMPRIMIDO solto. Origem = centro. "capsula" (vermelho/branca, 64 × 28) ou "redondo" (branco com vinco, Ø 34). */
export const Comprimido: React.FC<{ rot?: number; tipo?: "capsula" | "redondo"; s?: number; sw?: number }> = ({ rot = 0, tipo = "capsula", s = 1, sw = SW * 0.85 }) => {
  if (tipo === "redondo")
    return (
      <g transform={`rotate(${rot}) scale(${s})`}>
        <Massa d={elip(0, 0, 17, 15)} cor={K.capBranco} sombra={K.capBrancoS} luz={4} brilho={[-6, -6, 5, 3]} sw={sw} />
        <Risco d="M-10 0 L10 0" sw={2.4} cor={K.capBrancoS} />
      </g>
    );
  const r = 14, L = 64;
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <Massa d={`M2 ${-r} L${-L / 2 + r} ${-r} A${r} ${r} 0 0 0 ${-L / 2 + r} ${r} L2 ${r} Z`} cor={K.capVerm} sombra={K.capVermS} luz={4} brilho={[-18, -6, 8, 3, 0]} corBrilho={K.capVermB} sw={sw} />
      <Massa d={`M-3 ${-r - 1} L${L / 2 - r} ${-r - 1} A${r + 1} ${r + 1} 0 0 1 ${L / 2 - r} ${r + 1} L-3 ${r + 1} Z`} cor={K.capBranco} sombra={K.capBrancoS} luz={4} brilho={[10, -7, 9, 3, 0]} sw={sw} />
    </g>
  );
};

/** BALA embrulhada (do pote de balas). Origem = centro. ~ 60 × 30 */
export const BalaEp03: React.FC<{ cor?: string; rot?: number; s?: number }> = ({ cor = "#ff7ab8", rot = 0, s = 1 }) => {
  const sm = mistura(cor, C.linha, 0.3);
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {[-1, 1].map((l) => <Massa key={l} d={`M${l * 12} 0 L${l * 30} -12 Q${l * 26} 0 ${l * 30} 12 Z`} cor={cor} sombra={sm} luz={2} brilho={null} sw={SW * 0.7} />)}
      <Massa d={elip(0, 0, 16, 13)} cor={cor} sombra={sm} luz={4} brilho={[-6, -5, 5, 3]} sw={SW * 0.8}>
        <path d="M-10 -10 L6 12 M0 -13 L14 6" stroke="#fff" strokeWidth={3} opacity={0.5} />
      </Massa>
    </g>
  );
};

/* ================================================================== CARTELA */

/** CARTELA (blíster) com 21 cápsulas (3 × 7). Origem = centro; 150 × 250. `tirados` remove na ordem de leitura (buraco rasgado). */
export const CartelaBlister: React.FC<{ tirados?: number; rot?: number; s?: number }> = ({ tirados = 0, rot = 0, s = 1 }) => {
  const W = 150, H = 250;
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <Massa d={rret(0, 0, W, H, 14)} cor={K.foil} sombra={K.foilS} luz={8} brilho={[-40, -90, 14, 50, 12]} corBrilho={K.foilB}>
        {/* riscos de picote */}
        {[1, 2, 3, 4, 5, 6].map((j) => <path key={j} d={`M${-W / 2} ${-H / 2 + 12 + j * 32.6} L${W / 2} ${-H / 2 + 12 + j * 32.6}`} stroke={K.foilS} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.7} />)}
        {[-1, 1].map((l) => <path key={l} d={`M${l * 23} ${-H / 2} L${l * 23} ${H / 2}`} stroke={K.foilS} strokeWidth={1.6} strokeDasharray="5 4" opacity={0.7} />)}
        <path d={`M${-W / 2 + 10} ${H / 2 - 8} L${W / 2 - 10} ${-H / 2 + 8}`} stroke="#fff" strokeWidth={6} opacity={0.25} />
      </Massa>
      {Array.from({ length: 21 }, (_, i) => {
        const c = i % 3, l = Math.floor(i / 3);
        const x = (c - 1) * 46, y = -H / 2 + 28 + l * 32.6;
        const fora = i < Math.floor(tirados);
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {fora ? (
              <g>
                <path d="M-18 -9 L-12 -12 L-6 -8 L0 -12 L7 -9 L13 -12 L18 -8 L17 0 L19 8 L12 11 L5 8 L-2 12 L-9 9 L-15 12 L-19 6 L-17 -1 Z" fill="#6f7888" stroke={C.linha} strokeWidth={2.2} strokeLinejoin="round" />
                <path d="M-14 -6 L-6 -2 L2 -7 L10 -3" fill="none" stroke={K.foilB} strokeWidth={2} />
              </g>
            ) : (
              <g>
                <Comprimido s={0.5} sw={SW * 0.7} rot={0} />
                <path d={rret(0, 0, 40, 22, 11)} fill={K.bolha} opacity={0.28} stroke={C.linha} strokeWidth={2} />
                <path d="M-12 -6 Q-4 -9 6 -7" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== CAIXA DE ANTIBIÓTICO */

/** CAIXA DE ANTIBIÓTICO em 3/4. Origem = meio da aresta de baixo da face da frente. Face 230 × 130, topo/lado com profundidade (40, −30).
 *  `tampa` 0…1 abre a aba de cima (gira pra trás); `cartela` 0…1 sobe a cartela de dentro (precisa da tampa aberta). */
export const CaixaAntibiotico: React.FC<{ tampa?: number; cartela?: number; tirados?: number; rot?: number; s?: number; nome?: string }> = ({
  tampa = 0, cartela = 0, tirados = 0, rot = 0, s = 1, nome = "ANTIBIÓTICO",
}) => {
  const W = 230, H = 130, dx = 40, dy = -30;
  const x0 = -W / 2, x1 = W / 2, yT = -H;
  const tp = c01(tampa);
  const th = tp * 118 * (Math.PI / 180);
  // aba: dobradiça na aresta de trás do topo
  const back0: Pt = [x0 + dx, yT + dy], back1: Pt = [x1 + dx, yT + dy];
  const v: Pt = [-dx * Math.cos(th), -dy * Math.cos(th) - 44 * Math.sin(th)];
  const aba: Pt[] = [back0, back1, [back1[0] + v[0], back1[1] + v[1]], [back0[0] + v[0], back0[1] + v[1]]];
  const abaFrente = Math.cos(th) > 0; // ainda mostra a face de fora
  const id = useUid("cx");
  const fs = Math.min(40, (W - 40) / largTexto(nome, "lon"));
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {/* lado direito */}
      <Massa d={poli([[x1, 0], [x1, yT], [x1 + dx, yT + dy], [x1 + dx, dy]])} cor={K.caixaLado} sombra={K.caixaS} luz={4} brilho={null} sw={SW * 0.9}>
        <path d={poli([[x1, -6], [x1, -28], [x1 + dx, -28 + dy], [x1 + dx, -6 + dy]])} fill={K.tarjaS} />
      </Massa>
      {/* topo (aberto = buraco escuro) */}
      <Massa d={poli([[x0, yT], [x1, yT], [x1 + dx, yT + dy], [x0 + dx, yT + dy]])} cor={tp > 0.02 ? "#5b3a52" : K.caixa} sombra={tp > 0.02 ? "#3a2236" : K.caixaS} luz={3} brilho={null} sw={SW * 0.9}>
        {tp <= 0.02 && <path d={`M${x0 + 30} ${yT - 12} L${x1 - 10} ${yT - 12}`} stroke={K.caixaS} strokeWidth={3} />}
      </Massa>
      {/* aba aberta além de 90°: fica atrás da cartela */}
      {tp > 0.02 && !abaFrente && <Massa d={poli(aba)} cor="#efe9dd" sombra="#d8cfbd" luz={3} brilho={null} sw={SW * 0.9} />}
      {/* cartela saindo de dentro */}
      {cartela > 0.01 && (
        <g>
          <clipPath id={id}><path d={`M${x0 - 60} ${yT + dy * 0.5} L${x1 + 60} ${yT + dy * 0.5} L${x1 + 60} ${yT - 600} L${x0 - 60} ${yT - 600} Z`} /></clipPath>
          <g clipPath={`url(#${id})`}>
            <g transform={`translate(${dx * 0.5} ${yT + dy * 0.5 + 110 - c01(cartela) * 190}) rotate(-4)`}><CartelaBlister tirados={tirados} s={0.82} /></g>
          </g>
        </g>
      )}
      {/* frente */}
      <Massa d={rret(0, -H / 2, W, H, 4)} cor={K.caixa} sombra={K.caixaS} luz={10} brilho={[-70, -106, 30, 8, -4]} corBrilho={K.caixaB}>
        {/* faixa diagonal azul de laboratório */}
        <path d={`M${x0} ${-H + 34} L${x0 + 70} ${-H} L${x0 + 96} ${-H} L${x0} ${-H + 50} Z`} fill="#5b8ff0" />
        <text x={-6} y={-H + 52} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={K.tinta} letterSpacing={1}>{nome}</text>
        <text x={-20} y={-H + 76} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill={K.tinta} opacity={0.75}>500 mg · 21 cápsulas</text>
        <g transform={`translate(${x1 - 30} ${-H + 72}) rotate(-30)`}><Comprimido s={0.42} sw={SW * 0.55} /></g>
        {/* TARJA VERMELHA */}
        <rect x={x0} y={-30} width={W} height={30} fill={K.tarja} />
        <text x={0} y={-10} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={14} fill="#fff" letterSpacing={0.3}>VENDA SOB PRESCRIÇÃO</text>
      </Massa>
      {/* aba da tampa */}
      {tp > 0.02 && abaFrente && <Massa d={poli(aba)} cor={K.caixa} sombra={K.caixaS} luz={3} brilho={null} sw={SW * 0.9} />}
    </g>
  );
};

/* ================================================================== POTE DE BALAS */

const CORES_BALA = ["#ff7ab8", "#ffd23f", "#6ce08a", "#5fb8ff", "#ff9a3c", "#b98cff"];
/** POTE DE BALAS de vidro com tampa vermelha e fita-crepe "BALAS" — mas no meio das balas tem CÁPSULAS. Origem = meio do fundo.
 *  ~ 200 × 270. `tampa` 0…1: a tampa sobe, gira e vai pro lado (0,5 = no ar). Boca do pote em y ≈ −222 (POTE_BOCA). */
export const POTE_BOCA: Pt = [0, -222];
export const PoteBalas: React.FC<{ tampa?: number; a?: number; s?: number; rotulo?: string; capsulas?: number }> = ({ tampa = 0, a = 0, s = 1, rotulo = "BALAS", capsulas = 6 }) => {
  const id = useUid("pb");
  const dPote = "M-62 -224 C-62 -232 62 -232 62 -224 L62 -210 C92 -200 100 -170 100 -130 L100 -30 C100 -8 84 0 60 0 L-60 0 C-84 0 -100 -8 -100 -30 L-100 -130 C-100 -170 -92 -200 -62 -210 Z";
  // conteúdo: pilha até ~ y −150
  const itens: { x: number; y: number; r: number; tipo: number; c: string }[] = [];
  let k = 0;
  for (let lin = 0; lin < 6; lin++) {
    const n = lin % 2 ? 5 : 6;
    for (let i = 0; i < n; i++) {
      const x = -80 + (i + (lin % 2 ? 0.5 : 0)) * 32 + hE(k, 3, -5, 5);
      const y = -18 - lin * 24 + hE(k, 4, -4, 4);
      if (lin === 5 && Math.abs(x) > 50) { k++; continue; }
      itens.push({ x, y, r: hE(k, 5, -50, 50), tipo: h01(k, 6) < capsulas / 30 ? 1 : 0, c: CORES_BALA[Math.floor(h01(k, 7) * 6)] });
      if (itens[itens.length - 1].tipo) itens.push(itens.splice(itens.length - 1, 1)[0]);
      k++;
    }
  }
  itens.sort((p, q) => p.tipo - q.tipo);
  const tp = c01(tampa);
  // 0→0,5 desenrosca e sobe girando; 0,5→1 arco até deitar na mesa à direita (centro x ≈ 150)
  const u = tp < 0.5 ? 0 : suave((tp - 0.5) * 2);
  const tx = 150 * u, ty = tp < 0.5 ? -80 * saida(tp * 2) : lerp(-80, 220, u) - 90 * Math.sin(u * Math.PI);
  const tr = tp < 0.5 ? 25 * saida(tp * 2) + Math.sin(tp * 40) * 3 : lerp(25, 0, u);
  return (
    <g transform={`scale(${s})`}>
      <clipPath id={id}><path d={dPote} /></clipPath>
      {/* fundo do vidro */}
      <path d={dPote} fill={K.vidro} opacity={0.55} />
      <g clipPath={`url(#${id})`}>
        {itens.map((it, i) => (
          <g key={i} transform={`translate(${n1(it.x)} ${n1(it.y)})`}>
            {it.tipo ? <Comprimido rot={it.r} s={0.8} sw={SW * 0.75} /> : <BalaEp03 cor={it.c} rot={it.r} s={0.62} />}
          </g>
        ))}
        {/* vidro por cima: reflexo e cintilar */}
        <path d={dPote} fill={K.vidro} opacity={0.18} />
        <path d="M-80 -170 C-86 -130 -86 -70 -80 -30" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
        <path d="M-66 -186 L-60 -192" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.75} />
        <path d="M82 -150 C86 -110 86 -70 80 -40" fill="none" stroke={K.vidroS} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
        {[0, 1].map((i) => { const p = (a * 0.6 + i * 0.5) % 1; return <path key={i} transform={`translate(${-40 + i * 90} ${-80 - i * 40}) scale(${n1(Math.sin(p * Math.PI))})`} d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5 Z" fill="#fff" />; })}
      </g>
      <path d={dPote} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      {/* aro da boca */}
      <path d="M-64 -212 Q0 -204 64 -212" fill="none" stroke={K.vidroS} strokeWidth={3} />
      {/* fita-crepe */}
      <g transform="translate(-6 -96) rotate(-6)">
        <Massa d="M-62 -20 L60 -22 L64 -2 L58 18 L-60 20 L-64 0 Z" cor={K.fita} sombra={K.fitaS} luz={3} brilho={null} sw={SW * 0.75} />
        <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.mao} fontSize={34} fill={K.tampaS}>{rotulo}</text>
        <Risco d="M-30 16 Q0 20 32 14" sw={2.4} cor={K.tampaS} />
      </g>
      {/* tampa de rosca */}
      <g transform={`translate(${n1(tx)} ${n1(ty)}) rotate(${n1(tr)} 0 -232)`}>
        <Massa d="M-72 -228 C-72 -244 72 -244 72 -228 L70 -214 C40 -208 -40 -208 -70 -214 Z" cor={K.tampa} sombra={K.tampaS} luz={5} brilho={[-36, -236, 18, 3, 0]} corBrilho={K.tampaB}>
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-60 + i * 10} -226 L${-60 + i * 10} -212`} stroke={K.tampaS} strokeWidth={2.4} />)}
        </Massa>
        <Massa d="M-66 -242 C-66 -256 66 -256 66 -242 C66 -234 -66 -234 -66 -242 Z" cor={K.tampa} sombra={K.tampaS} luz={3} brilho={[-24, -248, 16, 3, 0]} corBrilho={K.tampaB} sw={SW * 0.9} />
      </g>
    </g>
  );
};

/* ================================================================== POTE "VITAMINA C" */

/** recorta um polígono pelo semiplano (X·n ≥ c) */
const recortaSemi = (pts: Pt[], n: Pt, c: number): Pt[] => {
  const out: Pt[] = [];
  const dent = (p: Pt) => p[0] * n[0] + p[1] * n[1] - c;
  for (let i = 0; i < pts.length; i++) {
    const A = pts[i], B = pts[(i + 1) % pts.length];
    const da = dent(A), db = dent(B);
    if (da >= 0) out.push(A);
    if (da * db < 0) { const t = da / (da - db); out.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); }
  }
  return out;
};

/** POTE "VITAMINA C" laranja com tampa branca. O rótulo DESCASCA do canto de cima/direita (`descasca` 0…1) e revela "ANTIBIÓTICO"
 *  impresso por baixo (com tarja vermelha). A partir de 0,85 o rótulo solta e cai. Origem = meio do fundo; ~ 150 × 240. */
export const PoteVitamina: React.FC<{ descasca?: number; a?: number; s?: number; rot?: number }> = ({ descasca = 0, a = 0, s = 1, rot = 0 }) => {
  const dp = c01(descasca);
  const dCorpo = "M-66 -176 L66 -176 C74 -176 76 -168 76 -160 L76 -14 C76 -4 70 0 60 0 L-60 0 C-70 0 -76 -4 -76 -14 L-76 -160 C-76 -168 -74 -176 -66 -176 Z";
  const x0 = -62, x1 = 62, y0 = -150, y1 = -30; // rótulo
  const quad: Pt[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  const dir: Pt = [-0.984, 0.177]; // descasca da borda direita pra esquerda (dobra quase vertical, inclinada)
  const TR: Pt = [x1, y0];
  const dist = (p: Pt) => (p[0] - TR[0]) * dir[0] + (p[1] - TR[1]) * dir[1];
  const tMax = dist([x0, y1]) + 10;
  const t = Math.min(dp / 0.85, 1) * tMax;
  // parte que fica (dist ≥ t) e a aba (dist < t) refletida na linha de dobra
  const c = TR[0] * dir[0] + TR[1] * dir[1] + t;
  const fica = recortaSemi(quad, dir, c);
  const solta = recortaSemi(quad, [-dir[0], -dir[1]], -c);
  // a aba enrola pra trás (reflexão comprimida = curvinha perto da dobra)
  const reflete = (p: Pt): Pt => { const u = Math.max(0, t - dist(p)); const k = u + Math.min(u, 30); return [p[0] + k * dir[0], p[1] + k * dir[1]]; };
  const aba = solta.map(reflete);
  const cai = dp > 0.85 ? (dp - 0.85) / 0.15 : 0;
  const idF = useUid("pv"), idA = useUid("pa");
  void a;
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {/* tampa branca de pressão */}
      <Massa d="M-70 -224 C-70 -236 70 -236 70 -224 L70 -182 C70 -176 -70 -176 -70 -182 Z" cor={K.tampaPote} sombra={K.tampaPoteS} luz={5} brilho={[-40, -220, 16, 4, 0]} sw={SW}>
        {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-63 + i * 9} -222 L${-63 + i * 9} -186`} stroke={K.tampaPoteS} strokeWidth={2.4} />)}
      </Massa>
      <Massa d={dCorpo} cor={K.laranja} sombra={K.laranjaS} luz={12} brilho={[-48, -120, 9, 40, 4]} corBrilho={K.laranjaB}>
        <path d="M-76 -170 L76 -170" stroke={K.laranjaS} strokeWidth={4} opacity={0.6} />
      </Massa>
      {/* POR BAIXO: impresso "ANTIBIÓTICO" */}
      <g>
        <path d={rret(0, (y0 + y1) / 2, x1 - x0, y1 - y0, 6)} fill={K.capBranco} stroke={C.linha} strokeWidth={SWD} />
        <text x={0} y={-104} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22.5} fill={K.tinta} letterSpacing={0.5}>ANTIBIÓTICO</text>
        <g transform="translate(0 -78) rotate(-18)"><Comprimido s={0.62} sw={SW * 0.6} /></g>
        <rect x={x0} y={y1 - 24} width={x1 - x0} height={24} fill={K.tarja} />
        <text x={0} y={y1 - 8} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={9.5} fill="#fff">VENDA SOB PRESCRIÇÃO</text>
        <path d={rret(0, (y0 + y1) / 2, x1 - x0, y1 - y0, 6)} fill="none" stroke={C.linha} strokeWidth={SWD} />
      </g>
      {/* rótulo de cima: VITAMINA C (só a parte que ainda está colada) */}
      {fica.length > 2 && (
        <g>
          <clipPath id={idF}><path d={poli(fica)} /></clipPath>
          <g clipPath={`url(#${idF})`}>
            <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#fff7e6" />
            <rect x={x0} y={y0} width={x1 - x0} height={30} fill={K.laranja} />
            <text x={0} y={y0 + 23} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={22} fill="#fff" stroke={K.laranjaS} strokeWidth={3} paintOrder="stroke">VITAMINA</text>
            <text x={-18} y={y0 + 82} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={58} fill={K.laranja} stroke={C.linha} strokeWidth={3.5} paintOrder="stroke">C</text>
            {/* rodela de laranja */}
            <g transform={`translate(28 ${y0 + 62})`}>
              <circle r={20} fill="#ffb347" stroke={C.linha} strokeWidth={3} />
              <circle r={15} fill="#ffe0a0" />
              {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M0 0 L${n1(Math.cos(i * 0.785) * 14)} ${n1(Math.sin(i * 0.785) * 14)}`} stroke="#ffb347" strokeWidth={2.4} />)}
            </g>
            <text x={0} y={y1 - 8} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={K.laranjaS}>1000 mg · 30 cáps.</text>
          </g>
          <path d={poli(fica)} fill="none" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
        </g>
      )}
      {/* aba descascada (verso do rótulo: papel com cola) */}
      {aba.length > 2 && (
        <g transform={`translate(${n1(-cai * 30)} ${n1(cai * cai * 260)}) rotate(${n1(-cai * 40)} ${n1(aba[0][0])} ${n1(aba[0][1])})`} opacity={1 - cai}>
          <clipPath id={idA}><path d={poli(aba)} /></clipPath>
          <path d={poli(aba)} fill="#f1ece2" />
          {/* volume do rolinho: sombra na borda de fora, brilho no meio (faixas paralelas à dobra) */}
          {(() => {
            const nx = -dir[1], ny = dir[0];
            const faixa = (off: number, cor: string, w: number, op: number) => {
              const o: Pt = [TR[0] + dir[0] * (t + off), TR[1] + dir[1] * (t + off)];
              return <path d={`M${P([o[0] - nx * 300, o[1] - ny * 300])} L${P([o[0] + nx * 300, o[1] + ny * 300])}`} stroke={cor} strokeWidth={w} opacity={op} />;
            };
            return <g clipPath={`url(#${idA})`}>{faixa(28, "#c9bc98", 12, 0.8)}{faixa(12, "#ffffff", 6, 0.9)}{faixa(2, "#d9cfb6", 5, 0.7)}</g>;
          })()}
          <path d={poli(aba)} fill="none" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/* ================================================================== RECEITA */

/** RECEITA MÉDICA. Origem = centro do papel (250 × 330). `assina` 0…1 desenha a assinatura; `carimbo` 0…1: 0–0,4 o carimbo cai
 *  (grande e transparente), 0,4 bate (anel de impacto), depois a tinta azul "MÉDICO · CRM" com ✓ fica. */
export const Receita: React.FC<{ carimbo?: number; assina?: number; rot?: number; s?: number }> = ({ carimbo = 0, assina = 1, rot = 0, s = 1 }) => {
  const W = 250, H = 330;
  const k = c01(carimbo);
  const cai = k < 0.4 ? entrada(k / 0.4) : 1;
  const esc = k < 0.4 ? lerp(2.2, 1, cai) : 1 + 0.08 * Math.exp(-(k - 0.4) * 18) * Math.cos((k - 0.4) * 50);
  const assPath = "M-6 112 C4 92 14 92 10 108 C6 124 22 96 30 100 C38 104 30 118 40 112 C50 106 52 96 62 102 C70 108 66 116 80 108 L96 100";
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <Massa d={`M${-W / 2} ${-H / 2} L${W / 2 - 26} ${-H / 2} L${W / 2} ${-H / 2 + 26} L${W / 2} ${H / 2} L${-W / 2} ${H / 2} Z`} cor={K.papel} sombra={K.papelS} luz={8} brilho={null}>
        {/* cabeçalho */}
        <rect x={-W / 2} y={-H / 2} width={W} height={48} fill="#e9f6ff" />
        <g transform={`translate(${-W / 2 + 28} ${-H / 2 + 24})`}>
          <rect x={-14} y={-5} width={28} height={10} rx={2} fill={K.verdeCheck} />
          <rect x={-5} y={-14} width={10} height={28} rx={2} fill={K.verdeCheck} />
        </g>
        <text x={-W / 2 + 52} y={-H / 2 + 32} fontFamily={FONTE.titulo} fontSize={24} fill={K.tinta} letterSpacing={1.5}>RECEITUÁRIO</text>
        <path d={`M${-W / 2} ${-H / 2 + 48} L${W / 2} ${-H / 2 + 48}`} stroke="#9cc9ec" strokeWidth={2} />
        {/* linhas pautadas */}
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-W / 2 + 16} ${-H / 2 + 86 + i * 30} L${W / 2 - 16} ${-H / 2 + 86 + i * 30}`} stroke="#cfe3f2" strokeWidth={1.6} />)}
        <text x={-W / 2 + 16} y={-H / 2 + 80} fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={K.tinta} opacity={0.6}>PACIENTE:</text>
        <Risco d={`M-40 ${-H / 2 + 76} q10 -8 20 0 t20 0 t20 -2 t24 2`} sw={2.6} cor={K.azulTinta} />
        <text x={-W / 2 + 16} y={-H / 2 + 112} fontFamily={FONTE.titulo} fontSize={22} fill={K.tinta}>Uso oral:</text>
        <text x={-W / 2 + 16} y={-H / 2 + 142} fontFamily={FONTE.mao} fontSize={22} fill={K.azulTinta}>Antibiótico 500 mg</text>
        <text x={-W / 2 + 16} y={-H / 2 + 172} fontFamily={FONTE.mao} fontSize={22} fill={K.azulTinta}>1 cáps. de 8 em 8 h</text>
        <text x={-W / 2 + 16} y={-H / 2 + 202} fontFamily={FONTE.mao} fontSize={22} fill={K.azulTinta}>por 7 dias — até o fim!</text>
        <Risco d={`M${-W / 2 + 112} ${-H / 2 + 206} q40 6 92 -2`} sw={2.4} cor={K.azulTinta} />
        <path d={`M-40 ${H / 2 - 42} L${W / 2 - 16} ${H / 2 - 42}`} stroke={K.tinta} strokeWidth={1.6} opacity={0.5} />
      </Massa>
      {/* orelha dobrada do canto */}
      <Massa d={`M${W / 2 - 26} ${-H / 2} L${W / 2 - 26} ${-H / 2 + 22} Q${W / 2 - 24} ${-H / 2 + 26} ${W / 2} ${-H / 2 + 26} Z`} cor="#efe6cf" sombra="#d8ccad" luz={2} brilho={null} sw={SW * 0.8} />
      {/* assinatura */}
      <path d={assPath} transform="translate(-24 12)" fill="none" stroke={K.azulTinta} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${c01(assina)} 1`} />
      {/* carimbo */}
      {k > 0.01 && (
        <g transform={`translate(-58 104) rotate(-14) scale(${n1(esc * 100) / 100})`} opacity={k < 0.4 ? 0.25 + 0.5 * cai : 0.92}>
          <rect x={-58} y={-30} width={116} height={60} rx={10} fill="none" stroke={K.azulTinta} strokeWidth={4.5} />
          <rect x={-51} y={-23} width={102} height={46} rx={6} fill="none" stroke={K.azulTinta} strokeWidth={1.8} />
          <text x={8} y={-4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={17} fill={K.azulTinta}>MÉDICO(A)</text>
          <text x={8} y={16} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={12} fill={K.azulTinta}>CRM 000000</text>
          <path d="M-46 -2 L-38 8 L-24 -12" fill="none" stroke={K.verdeCheck} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          {/* furinhos de tinta falhada */}
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={n1(hE(i, 41, -56, 56))} cy={n1(hE(i, 42, -28, 28))} r={n1(hE(i, 43, 0.8, 2.6))} fill={K.papel} />)}
        </g>
      )}
      {k > 0.4 && k < 0.7 && (
        <g transform="translate(-58 104)" opacity={1 - (k - 0.4) / 0.3}>
          <ellipse rx={70 + (k - 0.4) * 300} ry={40 + (k - 0.4) * 170} fill="none" stroke={K.azulTinta} strokeWidth={4} />
        </g>
      )}
    </g>
  );
};

/* ================================================================== RELÓGIO 8 EM 8 H */

/** DESPERTADOR "8 EM 8 H". Pés no chão (0,0), ~ 190 × 240. Mostrador com 3 marcas de dose (12, 4, 8 h) com cápsulas.
 *  Ponteiros giram com `a` (`vel` voltas/s do ponteiro grande). `toca` 0…1: treme, martelinho bate nos sinos, ondas. */
export const RelogioDose: React.FC<{ a?: number; vel?: number; toca?: number; s?: number }> = ({ a = 0, vel = 0.5, toca = 0, s = 1 }) => {
  const R = 82, cy = -120;
  const tc = c01(toca);
  const sh = tc * Math.sin(a * 70) * 4;
  const angM = a * vel * 360, angH = angM / 12 + 120;
  return (
    <g transform={`scale(${s})`}>
      <g transform={`translate(${n1(sh)} 0) rotate(${n1(tc * Math.sin(a * 55) * 3)} 0 0)`}>
        {/* pés */}
        {[-1, 1].map((l) => <path key={l} d={`M${l * 46} ${cy + 66} L${l * 62} -4`} stroke={C.linha} strokeWidth={13} strokeLinecap="round" />)}
        {[-1, 1].map((l) => <path key={"m" + l} d={`M${l * 46} ${cy + 66} L${l * 62} -4`} stroke={K.metalS} strokeWidth={6} strokeLinecap="round" />)}
        {/* sinos + martelinho */}
        {[-1, 1].map((l) => (
          <g key={"s" + l} transform={`translate(${l * 52} ${cy - 76}) rotate(${l * 30})`}>
            <Massa d="M-30 8 C-30 -20 30 -20 30 8 Z" cor={K.metal} sombra={K.metalS} luz={4} brilho={[-12, -6, 8, 3, -20]} corBrilho={K.metalB} sw={SW * 0.9} />
            <circle cx={0} cy={-14} r={5} fill={K.metalS} stroke={C.linha} strokeWidth={2.6} />
          </g>
        ))}
        <g transform={`translate(0 ${cy - 92}) rotate(${n1(tc * Math.sin(a * 60) * 26)} 0 22)`}>
          <path d="M0 22 L0 -4" stroke={C.linha} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={-6} r={7} fill={K.metal} stroke={C.linha} strokeWidth={3} />
        </g>
        {/* corpo */}
        <Massa d={elip(0, cy, R + 14, R + 14)} cor={K.relogio} sombra={K.relogioS} luz={12} brilho={[-50, cy - 50, 18, 10, -40]} corBrilho={K.relogioB} />
        {/* mostrador */}
        <circle cx={0} cy={cy} r={R} fill={K.capBranco} stroke={C.linha} strokeWidth={SWD} />
        {/* fatias de 8 h (alternando) */}
        {[0, 1, 2].map((i) => {
          const g0 = -90 + i * 120, g1 = g0 + 120, rr = R - 6;
          const p0: Pt = [Math.cos((g0 * Math.PI) / 180) * rr, cy + Math.sin((g0 * Math.PI) / 180) * rr], p1: Pt = [Math.cos((g1 * Math.PI) / 180) * rr, cy + Math.sin((g1 * Math.PI) / 180) * rr];
          return <path key={i} d={`M0 ${cy} L${P(p0)} A${rr} ${rr} 0 0 1 ${P(p1)} Z`} fill={["#ffe1e6", "#e1f5ff", "#fff1c4"][i]} />;
        })}
        {Array.from({ length: 12 }, (_, i) => { const g = (i * 30 * Math.PI) / 180; const r0 = i % 3 ? R - 10 : R - 16; return <path key={i} d={`M${n1(Math.sin(g) * r0)} ${n1(cy - Math.cos(g) * r0)} L${n1(Math.sin(g) * (R - 4))} ${n1(cy - Math.cos(g) * (R - 4))}`} stroke={C.linha} strokeWidth={i % 3 ? 2.4 : 4} strokeLinecap="round" />; })}
        {[0, 120, 240].map((g, i) => (
          <g key={i} transform={`translate(${n1(Math.sin((g * Math.PI) / 180) * (R - 30))} ${n1(cy - Math.cos((g * Math.PI) / 180) * (R - 30))})`}><Comprimido s={0.42} sw={SW * 0.55} rot={g} /></g>
        ))}

        {/* ponteiros */}
        <g transform={`rotate(${n1(angH)} 0 ${cy})`}><path d={`M0 ${cy + 8} L0 ${cy - 40}`} stroke={C.linha} strokeWidth={8} strokeLinecap="round" /></g>
        <g transform={`rotate(${n1(angM)} 0 ${cy})`}><path d={`M0 ${cy + 10} L0 ${cy - 62}`} stroke={K.tarja} strokeWidth={4.5} strokeLinecap="round" /></g>
        <circle cx={0} cy={cy} r={6} fill={K.metal} stroke={C.linha} strokeWidth={2.6} />
        {/* vidro */}
        <path d={`M${-R + 18} ${cy - 24} A${R - 12} ${R - 12} 0 0 1 ${-24} ${cy - R + 16}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
        {/* plaquinha 8 EM 8 H */}
        <g transform={`translate(0 ${cy + R + 6}) rotate(-3)`}>
          <Massa d={rret(0, 0, 126, 36, 10)} cor={K.tarja} sombra={K.tarjaS} luz={3} brilho={null} sw={SW * 0.85} />
          <text x={0} y={10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={27} fill="#fff" letterSpacing={1}>8 EM 8 H</text>
        </g>
      </g>
      {/* ondas do toque */}
      {tc > 0.05 && [-1, 1].map((l) => [0, 1].map((i) => {
        const p = (a * 2.2 + i * 0.5) % 1;
        const r = 22 + p * 34, x = l * (96 + p * 40);
        return <path key={l + "" + i} d={`M${x} ${cy - 110 - r * 0.6} Q${x + l * r * 0.7} ${cy - 110} ${x} ${cy - 110 + r * 0.6}`} fill="none" stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={tc * (1 - p)} />;
      }))}
    </g>
  );
};

/* ================================================================== CALENDÁRIO 7 DIAS */

/** CALENDÁRIO DO TRATAMENTO (7 dias + "FIM"). Origem = centro, ~ 330 × 250. `checks` 0…7: dias marcados com ✓ verde
 *  (a parte fracionária faz o próximo ✓ se desenhar com pop). Com 7, o "FIM" vira troféu brilhando. */
export const CalendarioDose: React.FC<{ checks?: number; a?: number; s?: number }> = ({ checks = 0, a = 0, s = 1 }) => {
  const W = 330, H = 250;
  const cel = (i: number): Pt => [-W / 2 + 24 + (i % 4) * 72 + 33, -H / 2 + 78 + Math.floor(i / 4) * 78 + 33];
  const fim = checks >= 7;
  return (
    <g transform={`scale(${s})`}>
      <Massa d={rret(0, 0, W, H, 16)} cor={K.cal} sombra="#dcd6e8" luz={9} brilho={null}>
        <rect x={-W / 2} y={-H / 2} width={W} height={56} fill={K.calTopo} />
        <path d={`M${-W / 2} ${-H / 2 + 56} L${W / 2} ${-H / 2 + 56}`} stroke={K.calTopoS} strokeWidth={4} />
        <text x={0} y={-H / 2 + 42} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill="#fff" stroke={K.calTopoS} strokeWidth={4} paintOrder="stroke" letterSpacing={1}>TRATAMENTO · 7 DIAS</text>
      </Massa>
      {/* argolas */}
      {[-90, -30, 30, 90].map((x) => (
        <g key={x}>
          <circle cx={x} cy={-H / 2 + 12} r={7} fill={C.linha} />
          <path d={`M${x} ${-H / 2 + 12} C${x - 8} ${-H / 2 - 4} ${x + 8} ${-H / 2 - 18} ${x + 2} ${-H / 2 - 12}`} fill="none" stroke={C.linha} strokeWidth={8} strokeLinecap="round" />
          <path d={`M${x} ${-H / 2 + 12} C${x - 8} ${-H / 2 - 4} ${x + 8} ${-H / 2 - 18} ${x + 2} ${-H / 2 - 12}`} fill="none" stroke="#c9d2de" strokeWidth={3.5} strokeLinecap="round" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const [x, y] = cel(i);
        const ultimo = i === 7;
        const marcado = c01(checks - i);
        const pop = marcado > 0 && marcado < 1 ? 1 + 0.35 * Math.sin(marcado * Math.PI) : 1;
        return (
          <g key={i} transform={`translate(${n1(x)} ${n1(y)})`}>
            <rect x={-30} y={-30} width={60} height={60} rx={10} fill={ultimo ? (fim ? "#fff1b8" : "#f3f0f8") : "#f6f9ff"} stroke={C.linha} strokeWidth={3} />
            {!ultimo && <text x={-22} y={-14} fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill={C.linhaLonge}>{`DIA ${i + 1}`}</text>}
            {!ultimo && <g transform="translate(14 -15) rotate(-20)"><Comprimido s={0.26} sw={SW * 0.45} /></g>}
            {!ultimo && marcado > 0 && (
              <g transform={`scale(${n1(pop * 100) / 100})`}>
                <path d="M-16 6 L-5 17 L19 -10" fill="none" stroke={C.linha} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${marcado} 1`} />
                <path d="M-16 6 L-5 17 L19 -10" fill="none" stroke={K.verdeCheck} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${marcado} 1`} />
              </g>
            )}
            {ultimo && (
              <g transform={`scale(${fim ? 1 + 0.06 * Math.sin(a * 6) : 0.9})`} opacity={fim ? 1 : 0.45}>
                {fim && Array.from({ length: 8 }, (_, j) => <path key={j} transform={`rotate(${j * 45 + a * 40})`} d="M0 -32 L4 -44 L-4 -44 Z" fill={K.metal} />)}
                <Massa d="M-14 -18 L14 -18 L12 0 C8 8 -8 8 -12 0 Z" cor={fim ? K.metal : "#cfc8dc"} sombra={fim ? K.metalS : "#a9a1b8"} luz={3} brilho={[-6, -12, 3, 4, 0]} sw={SW * 0.7} />
                <path d="M-6 8 L6 8 L8 16 L-8 16 Z" fill={fim ? K.metalS : "#a9a1b8"} stroke={C.linha} strokeWidth={2.4} />
                <text x={0} y={30} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={14} fill={C.linha}>FIM</text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== CELULAR DE ENVIO */

export const CONTATOS_EP03 = ["MÃE", "AMOR", "TIO DO ZAP", "GRUPO FAMÍLIA"] as const;
/** CELULAR com a tela "ENVIAR PARA…" (lista de contatos). Origem = centro; 220 × 420. `toque` = índice da linha tocada (−1 = nenhuma;
 *  fração = ripple), `enviado` 0…1: botão ENVIAR afunda (0–0,2), aviãozinho sai da tela em arco pra cima/direita deixando rastro,
 *  ✓✓ azul na linha. `mao`: mão segurando por trás + POLEGAR que vai até a linha tocada. Tela é emissiva (brilho leve). */
export const CelularEnvio: React.FC<{ toque?: number; enviado?: number; mao?: boolean; pele?: string; peleS?: string; a?: number; s?: number; rot?: number }> = ({
  toque = -1, enviado = 0, mao = false, pele = C.pele, peleS = C.peleS, a = 0, s = 1, rot = 0,
}) => {
  const id = useUid("ce");
  const W = 220, H = 420, TW = 192, TH = 366;
  const ti = Math.floor(toque), tf = toque - ti;
  const en = c01(enviado);
  const linhaY = (i: number) => -TH / 2 + 136 + i * 50;
  const alvo: Pt = ti >= 0 ? (en > 0.05 ? [0, TH / 2 - 30] : [10, linhaY(ti)]) : [40, 120];
  const aviao = en > 0.15 ? (en - 0.15) / 0.85 : 0;
  const [ax, ay] = [lerp(0, 330, aviao), TH / 2 - 30 - 520 * Math.sin(aviao * Math.PI * 0.5) + 60 * aviao * aviao];
  const avatares = ["#ff5c7a", "#ff9a3c", "#5fb8ff", "#7b5cff"];
  void a;
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {/* dedos atrás segurando (lado esquerdo) */}
      {mao && [0, 1, 2].map((i) => <ellipse key={i} cx={-W / 2 - 2} cy={-20 + i * 40} rx={16} ry={14} fill={pele} stroke={C.linha} strokeWidth={SW * 0.85} />)}
      <Massa d={rret(0, 0, W, H, 34)} cor={K.cel} sombra={K.celS} luz={10} brilho={[-70, -140, 8, 40, 0]} corBrilho={K.celB} />
      {/* tela */}
      <rect x={-TW / 2 - 4} y={-TH / 2 - 4} width={TW + 8} height={TH + 8} rx={24} fill="#cfe9ff" opacity={0.5} filter="url(#glowP)" />
      <clipPath id={id}><rect x={-TW / 2} y={-TH / 2} width={TW} height={TH} rx={22} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-TW / 2} y={-TH / 2} width={TW} height={TH} fill={K.tela} />
        {/* barra do app */}
        <rect x={-TW / 2} y={-TH / 2} width={TW} height={56} fill={K.app} />
        <text x={-TW / 2 + 16} y={-TH / 2 + 38} fontFamily={FONTE.titulo} fontSize={21} fill="#fff">Enviar para…</text>
        <path transform={`translate(${TW / 2 - 26} ${-TH / 2 + 30}) scale(0.7)`} d="M-14 0 L14 -12 L6 14 L2 4 Z" fill="#fff" stroke={K.appS} strokeWidth={2} strokeLinejoin="round" />
        {/* miniatura do vídeo */}
        <rect x={-TW / 2 + 12} y={-TH / 2 + 66} width={TW - 24} height={40} rx={8} fill="#2a1420" />
        <g transform={`translate(${-TW / 2 + 34} ${-TH / 2 + 86})`}><Comprimido s={0.4} sw={SW * 0.5} rot={-20} /></g>
        <text x={-TW / 2 + 56} y={-TH / 2 + 84} fontFamily={FONTE.titulo} fontSize={12.5} fill="#fff">ANTIBIÓTICO</text>
        <text x={-TW / 2 + 56} y={-TH / 2 + 99} fontFamily={FONTE.titulo} fontSize={12.5} fill={K.capVermB}>NÃO É BALA!</text>
        {/* contatos */}
        {CONTATOS_EP03.map((nome, i) => {
          const y = linhaY(i);
          const tocado = i === ti;
          return (
            <g key={i}>
              {tocado && <rect x={-TW / 2} y={y - 24} width={TW} height={48} fill="#d9f5ea" />}
              {tocado && tf > 0 && <circle cx={10} cy={y} r={10 + tf * 60} fill={K.app} opacity={0.25 * (1 - tf)} />}
              <circle cx={-TW / 2 + 28} cy={y} r={17} fill={avatares[i]} stroke={C.linha} strokeWidth={2.6} />
              {i === 0 && <path transform={`translate(${-TW / 2 + 28} ${y + 1}) scale(0.8)`} d="M0 8 C-14 -2 -12 -14 -4 -14 C-1 -14 0 -11 0 -10 C0 -11 1 -14 4 -14 C12 -14 14 -2 0 8 Z" fill="#fff" />}
              {i === 1 && <path transform={`translate(${-TW / 2 + 22} ${y + 3}) scale(0.5)`} d="M0 8 C-14 -2 -12 -14 -4 -14 C-1 -14 0 -11 0 -10 C0 -11 1 -14 4 -14 C12 -14 14 -2 0 8 Z M22 0 C8 -10 10 -22 18 -22 C21 -22 22 -19 22 -18 C22 -19 23 -22 26 -22 C34 -22 36 -10 22 0 Z" fill="#fff" />}
              {i === 2 && <g transform={`translate(${-TW / 2 + 28} ${y})`}><path d="M-12 -2 L12 -2 L8 -8 L-8 -8 Z M-16 -2 L16 -2" fill="#fff" stroke="#fff" strokeWidth={3} strokeLinejoin="round" /><circle cy={6} r={5} fill="#fff" /></g>}
              {i === 3 && [-8, 0, 8].map((x) => <circle key={x} cx={-TW / 2 + 28 + x} cy={y + 2} r={3.6} fill="#fff" />)}
              <text x={-TW / 2 + 54} y={y + 6} fontFamily={FONTE.legenda} fontWeight={800} fontSize={Math.min(16, 104 / (largTexto(nome) || 1))} fill={C.linha}>{nome}</text>
              {i === 0 && <path transform={`translate(${-TW / 2 + 106} ${y + 1}) scale(0.55)`} d="M0 8 C-14 -2 -12 -14 -4 -14 C-1 -14 0 -11 0 -10 C0 -11 1 -14 4 -14 C12 -14 14 -2 0 8 Z" fill="#ff3b5c" stroke={C.linha} strokeWidth={3} />}
              {/* bolinha de seleção / ✓✓ enviado */}
              {tocado && en > 0.3 ? (
                <g transform={`translate(${TW / 2 - 28} ${y})`}><path d="M-12 0 L-6 6 L4 -6 M-3 0 L3 6 L13 -6" fill="none" stroke="#2f8bff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></g>
              ) : (
                <circle cx={TW / 2 - 24} cy={y} r={9} fill={tocado ? K.app : "#fff"} stroke={tocado ? K.appS : "#b8c0cc"} strokeWidth={2.6} />
              )}
              <path d={`M${-TW / 2 + 54} ${y + 24} L${TW / 2} ${y + 24}`} stroke="#e3e8f0" strokeWidth={1.5} />
            </g>
          );
        })}
        {/* botão ENVIAR */}
        <g transform={`translate(0 ${TH / 2 - 30}) scale(${en > 0 && en < 0.2 ? 0.92 : 1})`}>
          <rect x={-70} y={-20} width={140} height={40} rx={20} fill={ti >= 0 ? K.app : "#b8c0cc"} stroke={C.linha} strokeWidth={2.8} />
          <text x={-10} y={7} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={20} fill="#fff">ENVIAR</text>
          <path transform="translate(40 0) scale(0.6)" d="M-14 0 L14 -12 L6 14 L2 4 Z" fill="#fff" />
        </g>
      </g>
      <rect x={-TW / 2} y={-TH / 2} width={TW} height={TH} rx={22} fill="none" stroke={C.linha} strokeWidth={3} />
      <rect x={-22} y={-H / 2 + 8} width={44} height={8} rx={4} fill={K.celS} />
      {/* aviãozinho voando (sai da tela) */}
      {aviao > 0 && aviao < 1 && (
        <g>
          <path d={`M0 ${TH / 2 - 30} Q${n1(ax * 0.2)} ${n1(ay + 120)} ${n1(ax)} ${n1(ay)}`} fill="none" stroke={C.linha} strokeWidth={4} strokeDasharray="10 10" opacity={0.5 * (1 - aviao)} />
          <g transform={`translate(${n1(ax)} ${n1(ay)}) rotate(${n1(-40 + aviao * 20)}) scale(${n1(1.4 + aviao * 0.8)})`}>
            <path d="M-26 0 L26 -20 L12 24 L4 6 Z" fill="#fff" stroke={C.linha} strokeWidth={3.4} strokeLinejoin="round" />
            <path d="M4 6 L26 -20 L-2 10 Z" fill="#dfe8f5" stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        </g>
      )}
      {/* polegar */}
      {mao && (() => {
        const base: Pt = [W / 2 + 14, Math.min(H / 2 - 40, alvo[1] + 120)];
        const ponta: Pt = [alvo[0] + 14, alvo[1] + 14];
        const ang = (Math.atan2(ponta[1] - base[1], ponta[0] - base[0]) * 180) / Math.PI;
        const len = Math.hypot(ponta[0] - base[0], ponta[1] - base[1]);
        return (
          <g>
            <ellipse cx={W / 2 + 4} cy={Math.min(H / 2 - 10, base[1] + 40)} rx={30} ry={52} fill={pele} stroke={C.linha} strokeWidth={SW * 0.9} />
            <g transform={`translate(${P(base)}) rotate(${n1(ang)})`}>
              <Massa d={`M0 -17 L${n1(len - 15)} -15 A15 15 0 0 1 ${n1(len - 15)} 15 L0 17 Z`} cor={pele} sombra={peleS} luz={4} brilho={[len * 0.6, -8, 12, 3, 0]} sw={SW * 0.9} />
              <path d={`M${n1(len - 22)} -9 A9 9 0 0 1 ${n1(len - 22)} 9`} fill="none" stroke={peleS} strokeWidth={2.6} />
            </g>
          </g>
        );
      })()}
    </g>
  );
};

/* ================================================================== ESCUDO DEFESA */

const dEscudo = "M0 -165 C40 -150 90 -148 130 -158 C140 -90 138 -10 110 50 C80 110 30 145 0 165 C-30 145 -80 110 -110 50 C-138 -10 -140 -90 -130 -158 C-90 -148 -40 -150 0 -165 Z";
const RACHAS: Pt[][] = [
  [[20, -60], [44, -96], [58, -110], [80, -150]], [[20, -60], [-6, -96], [-30, -110], [-46, -156]], [[20, -60], [70, -50], [104, -30], [132, -20]],
  [[20, -60], [10, -20], [24, 20], [6, 70], [14, 120]], [[20, -60], [-34, -40], [-70, -10], [-120, 0]], [[24, 20], [64, 40], [96, 66]], [[6, 70], [-36, 84], [-66, 100]],
];
const EscudoArte: React.FC<{ racha: number }> = ({ racha }) => (
  <g>
    <Massa d={dEscudo} cor={K.aro} sombra={K.aroS} luz={10} brilho={[-80, -120, 20, 8, -10]} corBrilho="#fff4b8" />
    <g transform="scale(0.86) translate(0 4)">
      <Massa d={dEscudo} cor={K.escudo} sombra={K.escudoS} luz={14} brilho={[-60, -100, 22, 36, 20]} corBrilho={K.escudoB} sw={SW * 0.9}>
        {/* emblema: florinha-bactéria com escudinho (as boas) */}
        <g transform="translate(0 -54)">
          <circle r={34} fill={K.escudoB} opacity={0.7} />
          <path d="M-22 -6 C-22 -22 22 -22 22 -6 L22 4 C22 22 -22 22 -22 4 Z" fill="#fff6d6" stroke={C.linha} strokeWidth={3} />
          <circle cx={-8} cy={-2} r={3.4} fill={C.linha} /><circle cx={8} cy={-2} r={3.4} fill={C.linha} />
          <path d="M-6 6 Q0 11 6 6" fill="none" stroke={C.linha} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      </Massa>
    </g>
    {/* faixa DEFESA */}
    <g transform="translate(0 30)">
      <Massa d="M-150 -26 L150 -26 L140 0 L150 26 L-150 26 L-140 0 Z" cor={K.tarja} sombra={K.tarjaS} luz={5} brilho={null} sw={SW * 0.9} />
      <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#fff" stroke={K.tarjaS} strokeWidth={4} paintOrder="stroke" letterSpacing={3}>DEFESA</text>
    </g>
    {/* rachaduras */}
    {racha > 0.01 && RACHAS.map((r, i) => {
      const k = c01(racha * 1.6 - i * 0.12);
      if (k <= 0) return null;
      const d = "M" + r.map(P).join(" L");
      return (
        <g key={i}>
          <path d={d} fill="none" stroke={C.linha} strokeWidth={6.5} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} />
          <path d={d} fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${k} 1`} opacity={0.6} transform="translate(-3 -2)" />
        </g>
      );
    })}
  </g>
);

/** ESCUDO "DEFESA" (o exército da barriga). Origem = centro; ~ 270 × 330. `racha` 0…1 rachaduras se espalham do ponto de impacto
 *  (20, −60). `quebra` 0…1: o escudo se parte em 6 pedaços que voam pra fora, giram e caem (somem no fim). */
export const ESCUDO_IMPACTO: Pt = [20, -60];
export const EscudoDefesa: React.FC<{ racha?: number; quebra?: number; s?: number; a?: number }> = ({ racha = 0, quebra = 0, s = 1, a = 0 }) => {
  const q = c01(quebra);
  const tremeX = racha > 0 && racha < 1 && q === 0 ? Math.sin(a * 80) * 2 * (1 - racha) : 0;
  if (q <= 0) return <g transform={`translate(${n1(tremeX)} 0) scale(${s})`}><EscudoArte racha={racha} /></g>;
  const N = 6, [px, py] = ESCUDO_IMPACTO;
  return (
    <g transform={`scale(${s})`}>
      {Array.from({ length: N }, (_, i) => {
        const g0 = (i / N) * Math.PI * 2 + 0.3, g1 = ((i + 1) / N) * Math.PI * 2 + 0.3, gm = (g0 + g1) / 2;
        const cunha: Pt[] = [[px, py], [px + Math.cos(g0) * 600, py + Math.sin(g0) * 600], [px + Math.cos(gm) * 600, py + Math.sin(gm) * 600], [px + Math.cos(g1) * 600, py + Math.sin(g1) * 600]];
        const vx = Math.cos(gm) * (120 + hE(i, 9, 0, 80)), vy = Math.sin(gm) * 90 - 160;
        const tx = vx * q, ty = vy * q + 700 * q * q;
        const r = hE(i, 10, -1, 1) * 160 * q;
        return <PedacoEscudo key={i} cunha={cunha} tx={tx} ty={ty} r={r} op={1 - c01((q - 0.7) / 0.3)} />;
      })}
    </g>
  );
};
const PedacoEscudo: React.FC<{ cunha: Pt[]; tx: number; ty: number; r: number; op: number }> = ({ cunha, tx, ty, r, op }) => {
  const id = useUid("pe");
  const cx = (cunha[0][0] + cunha[2][0] * 0.1) / 1.1, cy = (cunha[0][1] + cunha[2][1] * 0.1) / 1.1;
  return (
    <g transform={`translate(${n1(tx)} ${n1(ty)}) rotate(${n1(r)} ${n1(cx)} ${n1(cy)})`} opacity={op}>
      <clipPath id={id}><path d={poli(cunha)} /></clipPath>
      <g clipPath={`url(#${id})`}><EscudoArte racha={1} /></g>
      <path d={poli(cunha)} fill="none" stroke={C.linha} strokeWidth={0} />
    </g>
  );
};

/* ================================================================== VÍRUS DA GRIPE */

/** VÍRUS DA GRIPE (fofo): bola azul-lavanda com 12 espinhos de pirulito rosa e CACHECOL listrado (é de gripe!).
 *  Origem = centro do corpo; Ø 100 (com espinhos ~150). Flutua sozinho com `a`. `expr` do Rosto da base. */
export const Virus: React.FC<{ expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; a?: number; cachecol?: boolean; s?: number; seed?: number }> = ({
  expr = "maroto", olhar = [0, 0], pisca = 0, boca = 0, a = 0, cachecol = true, s = 1, seed = 1,
}) => {
  const R = 50;
  const fl = Math.sin(a * 2.2 + seed) * 6;
  const ond = (i: number) => Math.sin(a * 3 + i * 1.7 + seed) * 4;
  return (
    <g transform={`translate(0 ${n1(fl)}) scale(${s})`}>
      {Array.from({ length: 12 }, (_, i) => {
        const g = (i / 12) * Math.PI * 2 + 0.13 + ond(i) * 0.01;
        const p0: Pt = [Math.cos(g) * (R - 4), Math.sin(g) * (R - 4)], p1: Pt = [Math.cos(g) * (R + 22), Math.sin(g) * (R + 22)];
        return (
          <g key={i}>
            <path d={`M${P(p0)} L${P(p1)}`} stroke={C.linha} strokeWidth={11} strokeLinecap="round" />
            <path d={`M${P(p0)} L${P(p1)}`} stroke={K.virusS} strokeWidth={5} strokeLinecap="round" />
            <g transform={`translate(${P(p1)})`}><Massa d={elip(0, 0, 9, 9)} cor={K.virusPonta} sombra={K.virusPontaS} luz={2.5} brilho={[-3, -3, 2.5, 2]} sw={SW * 0.75} /></g>
          </g>
        );
      })}
      <Massa d={elip(0, 0, R, R)} cor={K.virus} sombra={K.virusS} luz={12} brilho={[-18, -22, 14, 9, -30]} corBrilho={K.virusB}>
        {[[-26, 22, 6], [24, -30, 5], [30, 20, 4]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={K.virusS} opacity={0.45} />)}
      </Massa>
      <g transform="translate(0 -6)"><Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={8.5} dist={2.6} pele={K.virus} /></g>
      {cachecol && (
        <g transform="translate(0 30)">
          <Massa d="M-44 -6 C-20 6 20 6 44 -6 L46 8 C20 22 -20 22 -46 8 Z" cor="#ff5a6e" sombra="#c42d48" luz={3} brilho={null} sw={SW * 0.8}>
            {[-30, -10, 10, 30].map((x) => <rect key={x} x={x - 4} y={-10} width={8} height={30} fill="#fff" opacity={0.85} />)}
          </Massa>
          <g transform={`translate(26 10) rotate(${n1(10 + Math.sin(a * 3 + seed) * 8)})`}>
            <Massa d="M-8 0 L8 0 L10 34 L-6 36 Z" cor="#ff5a6e" sombra="#c42d48" luz={3} brilho={null} sw={SW * 0.8}>
              <rect x={-12} y={10} width={24} height={8} fill="#fff" opacity={0.85} />
            </Massa>
            {[-4, 1, 6].map((x) => <path key={x} d={`M${x} 36 L${x + 1} 44`} stroke={C.linha} strokeWidth={3} strokeLinecap="round" />)}
          </g>
        </g>
      )}
    </g>
  );
};

/* ================================================================== SIRENE */

/** GIROFLEX vermelho. Origem = meio da base, no chão; ~ 120 × 130. `lig` 0…1; o refletor gira com `a` (`vel` voltas/s) e solta
 *  2 FACHOS de luz (emissivos) varrendo a cena, comprimento `raio`. */
export const SireneAlerta: React.FC<{ a?: number; vel?: number; lig?: number; raio?: number; s?: number }> = ({ a = 0, vel = 1.2, lig = 1, raio = 700, s = 1 }) => {
  const id = useUid("si");
  const L = c01(lig);
  const g = a * vel * Math.PI * 2;
  const cx = 0, cy = -82;
  const facho = (ang: number) => {
    const vis = Math.cos(ang); // pra frente quando > 0
    const sx = Math.sin(ang);
    const w = 0.22 * raio;
    return (
      <g opacity={L * c01(0.25 + vis) * 0.85}>
        <path d={`M${cx} ${cy} L${n1(cx + sx * raio)} ${n1(cy - w)} L${n1(cx + sx * raio)} ${n1(cy + w)} Z`} fill="#ff6b78" filter="url(#glow)" />
        <path d={`M${cx} ${cy} L${n1(cx + sx * raio)} ${n1(cy - w * 0.5)} L${n1(cx + sx * raio)} ${n1(cy + w * 0.5)} Z`} fill="#ffb0b8" opacity={0.5} />
      </g>
    );
  };
  return (
    <g transform={`scale(${s})`}>
      {L > 0.01 && <g>{facho(g)}{facho(g + Math.PI)}</g>}
      {L > 0.01 && <circle cx={cx} cy={cy} r={90} fill="#ff2b3d" opacity={0.35 * L * (0.6 + 0.4 * Math.abs(Math.cos(g)))} filter="url(#glowG)" />}
      {/* base */}
      <Massa d="M-60 0 L60 0 L56 -30 C56 -36 -56 -36 -56 -30 Z" cor={K.base} sombra={K.baseS} luz={5} brilho={[-30, -24, 14, 3, 0]} corBrilho={K.baseB} />
      <Massa d="M-48 -30 L48 -30 L46 -44 C46 -48 -46 -48 -46 -44 Z" cor={K.baseS} sombra={C.linha} luz={3} brilho={null} sw={SW * 0.9} />
      {/* cúpula */}
      <clipPath id={id}><path d="M-44 -44 L-44 -96 C-44 -136 44 -136 44 -96 L44 -44 Z" /></clipPath>
      <path d="M-44 -44 L-44 -96 C-44 -136 44 -136 44 -96 L44 -44 Z" fill={L > 0.01 ? K.sirene : K.sireneS} />
      <g clipPath={`url(#${id})`}>
        {/* refletor girando */}
        <rect x={n1(Math.sin(g) * 44 - 14)} y={-140} width={28} height={100} fill="#ffe3e6" opacity={L * c01(Math.cos(g) + 0.3)} />
        <rect x={n1(Math.sin(g + Math.PI) * 44 - 14)} y={-140} width={28} height={100} fill="#ffe3e6" opacity={L * c01(Math.cos(g + Math.PI) + 0.3)} />
        <circle cx={0} cy={-80} r={12} fill={L > 0.01 ? "#fff6c8" : "#e0b0b6"} />
        {[-28, -14, 0, 14, 28].map((x) => <path key={x} d={`M${x} -136 L${x} -44`} stroke={K.sireneS} strokeWidth={2} opacity={0.45} />)}
        <ellipse cx={-22} cy={-108} rx={8} ry={16} fill="#fff" opacity={0.65} transform="rotate(20 -22 -108)" />
      </g>
      <path d="M-44 -44 L-44 -96 C-44 -136 44 -136 44 -96 L44 -44 Z" fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-44 -54 L44 -54" stroke={K.sireneS} strokeWidth={3} />
    </g>
  );
};

/* ================================================================== PLACA ALERTA */

/** ícone de privada (vaso sanitário de lado, fofo). Origem = centro; ~ 60 × 70 */
const IconePrivada: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <Massa d="M6 -36 L30 -36 C34 -36 34 -32 34 -28 L34 -4 L6 -4 Z" cor="#fff" sombra="#d6dbe8" luz={3} brilho={null} sw={SW * 0.8} />
    <Massa d="M-30 -6 L34 -6 C34 14 18 22 4 22 L0 34 L-14 34 L-16 20 C-26 16 -30 6 -30 -6 Z" cor="#fff" sombra="#d6dbe8" luz={4} brilho={[-14, 2, 8, 3]} sw={SW * 0.8} />
    <path d="M-32 -10 L36 -10" stroke={C.linha} strokeWidth={7} strokeLinecap="round" />
    <path d="M-32 -10 L36 -10" stroke="#7fd0ff" strokeWidth={3} strokeLinecap="round" />
    <rect x={10} y={-32} width={10} height={4} rx={2} fill="#b8c0cc" />
  </g>
);

/** PLACA "ALERTA: DIARREIA" amarela com borda zebrada, ícone de privada e 2 lâmpadas que piscam alternadas (emissivas).
 *  Origem = centro da placa (360 × 210). Pendurada por 2 correntes de comprimento `corda` (0 = sem). `balanca` (°) gira no topo. */
export const PlacaAlerta: React.FC<{ a?: number; pisca?: number; balanca?: number; corda?: number; s?: number; texto?: string; titulo?: string }> = ({
  a = 0, pisca = 1, balanca = 0, corda = 160, s = 1, texto = "DIARREIA", titulo = "ALERTA:",
}) => {
  const id = useUid("pa");
  const W = 360, H = 210;
  const on = (i: number) => (Math.floor(a * 3 + i) % 2 === 0 ? 1 : 0.15) * c01(pisca) + (1 - c01(pisca)) * 0.15;
  const fs = Math.min(70, (W - 150) / largTexto(texto, "lon"));
  return (
    <g transform={`scale(${s}) rotate(${n1(balanca)} 0 ${-H / 2 - corda})`}>
      {corda > 0 && [-1, 1].map((l) => (
        <g key={l}>
          {Array.from({ length: Math.ceil(corda / 22) }, (_, i) => <ellipse key={i} cx={l * 120} cy={-H / 2 - 10 - i * 22} rx={5} ry={10} fill="none" stroke={C.linha} strokeWidth={4.5} />)}
          {Array.from({ length: Math.ceil(corda / 22) }, (_, i) => <ellipse key={"m" + i} cx={l * 120} cy={-H / 2 - 10 - i * 22} rx={5} ry={10} fill="none" stroke="#b9c3cf" strokeWidth={1.8} />)}
        </g>
      ))}
      {/* lâmpadas */}
      {[-1, 1].map((l, i) => (
        <g key={"l" + l} transform={`translate(${l * (W / 2 - 34)} ${-H / 2 - 4})`}>
          <circle r={34} fill="#ff8a1e" opacity={0.6 * on(i)} filter="url(#glowP)" />
          <Massa d="M-18 4 C-18 -26 18 -26 18 4 Z" cor={on(i) > 0.5 ? "#ffb12e" : "#c98a3e"} sombra="#d97a0e" luz={3} brilho={[-6, -10, 4, 5, 0]} corBrilho="#fff6c8" sw={SW * 0.85} />
          <rect x={-22} y={2} width={44} height={10} rx={3} fill={K.base} stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
      <Massa d={rret(0, 0, W, H, 18)} cor={K.preto} sombra={K.preto} luz={0} brilho={null} />
      <clipPath id={id}><path d={rret(0, 0, W, H, 18)} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-W / 2 - 60 + i * 30} ${H / 2} L${-W / 2 - 60 + i * 30 + 15} ${H / 2} L${-W / 2 - 60 + i * 30 + 15 + H} ${-H / 2} L${-W / 2 - 60 + i * 30 + H} ${-H / 2} Z`} fill={K.placa} />)}
      </g>
      <Massa d={rret(0, 0, W - 34, H - 34, 10)} cor={K.placa} sombra={K.placaS} luz={8} brilho={[-110, -60, 40, 6, 0]} corBrilho="#fff4b8" sw={SW * 0.9}>
        <text x={50} y={-34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={K.tarja} letterSpacing={2}>{titulo}</text>
        <text x={50} y={34} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={K.preto} letterSpacing={1}>{texto}</text>
      </Massa>
      <g transform="translate(-112 4)">
        <circle r={46} fill="#fff" stroke={C.linha} strokeWidth={SWD} />
        <IconePrivada s={0.95} />
      </g>
      <path d={rret(0, 0, W, H, 18)} fill="none" stroke={C.linha} strokeWidth={SW} />
    </g>
  );
};

/* ================================================================== GLOBO DE DISCOTECA */

/** GLOBO DE DISCOTECA espelhado. Origem = centro da bola (Ø 160); corrente sobe `corda`. Gira com `a` (`vel` voltas/s): as pastilhas
 *  correm de lado e cintilam. `reflexos` 0…1 espalha manchas de luz coloridas em volta (emissivas) que giram junto. */
export const GloboDiscoteca: React.FC<{ a?: number; vel?: number; reflexos?: number; corda?: number; s?: number; raioReflexo?: number }> = ({
  a = 0, vel = 0.25, reflexos = 1, corda = 200, s = 1, raioReflexo = 700,
}) => {
  const R = 80;
  const fase = a * vel * Math.PI * 2;
  const NL = 9, NM = 18;
  const coresRef = ["#ff5ab4", "#5fd3ff", "#ffd23f", "#9b7bff", "#6ce08a"];
  const tiles: React.ReactNode[] = [];
  for (let j = 0; j < NL; j++) {
    const la0 = -Math.PI / 2 + (j / NL) * Math.PI, la1 = -Math.PI / 2 + ((j + 1) / NL) * Math.PI;
    for (let i = 0; i < NM; i++) {
      const lo0 = (i / NM) * Math.PI * 2 + fase, lo1 = ((i + 1) / NM) * Math.PI * 2 + fase;
      const z = Math.cos((lo0 + lo1) / 2);
      if (z <= 0.02) continue;
      const pt = (la: number, lo: number): Pt => [Math.sin(lo) * Math.cos(la) * R, Math.sin(la) * R];
      const q = [pt(la0, lo0), pt(la0, lo1), pt(la1, lo1), pt(la1, lo0)];
      const luz = 0.45 + 0.5 * z * (0.6 - 0.4 * Math.sin((la0 + la1) / 2)) - 0.25 * Math.sin((lo0 + lo1) / 2);
      const pis = h01(i * 31 + j, Math.floor(a * 8 + i)) > 0.93;
      const cor = pis ? "#ffffff" : h01(i * 7 + j * 13, 2) > 0.8 ? mistura(coresRef[(i + j) % 5], "#ffffff", 0.45) : mistura("#6f7b8c", "#eef3fa", c01(luz));
      tiles.push(<path key={i + "-" + j} d={poli(q)} fill={cor} stroke="#4c5566" strokeWidth={1.4} />);
    }
  }
  const ref = c01(reflexos);
  return (
    <g transform={`scale(${s})`}>
      {ref > 0.01 && Array.from({ length: 22 }, (_, i) => {
        const ang = h01(i, 1) * Math.PI * 2 + fase * 0.8;
        const d = R + 60 + h01(i, 2) * raioReflexo;
        const x = Math.cos(ang) * d, y = Math.sin(ang) * d * 0.55 + 80;
        return <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={n1(10 + h01(i, 3) * 14)} ry={n1(6 + h01(i, 3) * 8)} fill={coresRef[i % 5]} opacity={0.55 * ref * (0.5 + 0.5 * Math.sin(a * 5 + i))} filter="url(#glowP)" />;
      })}
      {corda > 0 && <g><path d={`M0 ${-R - 14} L0 ${-R - corda}`} stroke={C.linha} strokeWidth={7} /><path d={`M0 ${-R - 14} L0 ${-R - corda}`} stroke="#b9c3cf" strokeWidth={3} strokeDasharray="6 4" /></g>}
      <circle r={R + 30} fill="#c9e8ff" opacity={0.25 * ref} filter="url(#glowP)" />
      <circle r={R} fill={K.globoS} />
      {tiles}
      <ellipse cx={-26} cy={-30} rx={20} ry={12} fill="#fff" opacity={0.45} transform="rotate(-30 -26 -30)" />
      <circle r={R} fill="none" stroke={C.linha} strokeWidth={SW} />
      {/* sombra de volume */}
      <path d={`M${R * 0.2} ${R * 0.98} A${R} ${R} 0 0 0 ${R * 0.98} ${R * 0.2} A${R * 1.1} ${R * 1.1} 0 0 1 ${R * 0.2} ${R * 0.98} Z`} fill="#1f2433" opacity={0.25} />
      {/* tampinha */}
      <Massa d="M-14 -78 L14 -78 L12 -94 L-12 -94 Z" cor="#b9c3cf" sombra="#7b8796" luz={3} brilho={null} sw={SW * 0.85} />
      {/* cintilas */}
      {[0, 1, 2].map((i) => {
        const p = (a * 1.3 + i * 0.37) % 1;
        const x = Math.cos(i * 2.1 + 0.4) * R * 0.6, y = Math.sin(i * 2.1 + 0.4) * R * 0.55;
        return <path key={i} transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(Math.sin(p * Math.PI) * 1.4)})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#fff" />;
      })}
    </g>
  );
};

/* ================================================================== BOLA DE FENO DE MUCO */

/** BOLA DE FENO feita de MUCO (fios translúcidos azul-claros embolados com bolhas). Origem = ponto de contato no chão; Ø 120.
 *  `rot` (°) = giro de rolagem (calcule rot = deslocamento/60 rad → graus); `quica` 0…1 amassa no chão; `poeira` 0…1 rastro atrás (à esquerda). */
export const BolaFenoMuco: React.FC<{ rot?: number; quica?: number; poeira?: number; a?: number; s?: number }> = ({ rot = 0, quica = 0, poeira = 0, a = 0, s = 1 }) => {
  const R = 60;
  const q = c01(quica);
  const fios: string[] = Array.from({ length: 9 }, (_, i) => {
    const pts: Pt[] = Array.from({ length: 5 }, (_, j) => {
      const g = h01(i * 5 + j, 21) * Math.PI * 2, rr = R * (0.35 + 0.6 * h01(i * 5 + j, 22));
      return [Math.cos(g) * rr, Math.sin(g) * rr];
    });
    return `M${P(pts[0])} C${P(pts[1])} ${P(pts[2])} ${P(pts[3])} S${P(pts[4])} ${P(pts[0])}`;
  });
  return (
    <g transform={`scale(${s})`}>
      {poeira > 0.01 && [0, 1, 2, 3].map((i) => {
        const p = (a * 1.6 + i * 0.25) % 1;
        return <circle key={i} cx={n1(-R * 0.6 - p * 90)} cy={n1(-10 - p * 20)} r={n1((10 + p * 16) * poeira)} fill="#e7d6dc" opacity={(1 - p) * 0.7} stroke={C.linha} strokeWidth={2} />;
      })}
      <g transform={`translate(0 ${-R * (1 - 0.18 * q)}) scale(${1 + 0.14 * q} ${1 - 0.18 * q})`}>
        <g transform={`rotate(${n1(rot)})`}>
          <circle r={R} fill={K.muco} opacity={0.22} />
          {fios.map((d, i) => <path key={"l" + i} d={d} fill="none" stroke={C.linha} strokeWidth={8} strokeLinecap="round" />)}
          {fios.map((d, i) => <path key={"m" + i} d={d} fill="none" stroke={i % 3 ? K.muco : K.mucoS} strokeWidth={4} strokeLinecap="round" />)}
          {fios.slice(0, 4).map((d, i) => <path key={"b" + i} d={d} fill="none" stroke={K.mucoB} strokeWidth={1.6} strokeLinecap="round" opacity={0.9} transform="translate(-1.5 -1.5)" />)}
          {[[20, -18, 9], [-26, 14, 7], [6, 30, 6], [-12, -32, 5]].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill={K.mucoB} opacity={0.85} stroke={C.linha} strokeWidth={2.4} />
              <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#fff" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

/* ================================================================== CARIMBO COM TEXTO */

export type IconeCarimbo = "check" | "x" | "alerta" | null;
/** CARIMBO DE BORRACHA com texto livre: o carimbo de madeira DESCE (0–0,42), BATE (0,42–0,52, amassa + tremor + respingos) e SOBE
 *  saindo pra cima/direita (0,52–1) deixando a marca de tinta (falhada). Origem = centro da marca. `semCabo` = só a marca (k ≥ 0,45).
 *  `cor` = tinta; `icone` "check" | "x" | "alerta" à esquerda do texto. Use \n para 2 linhas. */
export const CarimboTexto: React.FC<{ k?: number; texto?: string; cor?: string; icone?: IconeCarimbo; rot?: number; tam?: number; semCabo?: boolean; seed?: number }> = ({
  k = 1, texto = "NÃO É BALA!", cor = K.tarja, icone = null, rot = -8, tam = 1, semCabo = false, seed = 5,
}) => {
  const id = useUid("ct");
  const linhas = texto.split("\n");
  const fs = 66;
  const wt = Math.max(...linhas.map((l) => largTexto(l, "lon"))) * fs;
  const ic = icone ? 76 : 0;
  const W = wt + ic + 64, H = linhas.length * fs * 1.02 + 44;
  const kk = c01(k);
  const marca = kk >= 0.44 || semCabo;
  const bateu = kk >= 0.42 && kk < 0.52;
  const esc = kk < 0.44 ? 1 : 1 + 0.07 * Math.exp(-(kk - 0.44) * 30) * Math.cos((kk - 0.44) * 70);
  // cabo
  const desce = kk < 0.42 ? 1 - saida(kk / 0.42) : 0;
  const sobe = kk > 0.52 ? entrada((kk - 0.52) / 0.48) : 0;
  const yCabo = -desce * 520 - sobe * 520, xCabo = sobe * 260;
  const sq = bateu ? 1 - 0.12 * Math.sin(((kk - 0.42) / 0.1) * Math.PI) : 1;
  const iconeEl = (c: string) =>
    icone === "check" ? <path d="M-24 0 L-8 16 L24 -18" fill="none" stroke={c} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
    : icone === "x" ? <path d="M-18 -18 L18 18 M18 -18 L-18 18" fill="none" stroke={c} strokeWidth={13} strokeLinecap="round" />
    : icone === "alerta" ? <g><path d="M0 -26 L26 20 L-26 20 Z" fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" /><path d="M0 -8 L0 6 M0 13 L0 14" stroke={c} strokeWidth={7} strokeLinecap="round" /></g>
    : null;
  return (
    <g transform={`rotate(${rot}) scale(${tam})`}>
      {marca && (
        <g transform={`scale(${n1(esc * 1000) / 1000})`}>
          <mask id={id} maskUnits="userSpaceOnUse" x={-W} y={-H} width={W * 2} height={H * 2}>
            <rect x={-W} y={-H} width={W * 2} height={H * 2} fill="#fff" />
            {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={n1(hE(i, seed, -W / 2, W / 2))} cy={n1(hE(i, seed + 1, -H / 2, H / 2))} r={n1(hE(i, seed + 2, 0.8, 4.2))} fill="#000" />)}
            {Array.from({ length: 5 }, (_, i) => <path key={"r" + i} d={`M${n1(hE(i, seed + 3, -W / 2, W / 2))} ${-H / 2} q${n1(hE(i, seed + 4, -20, 20))} ${H / 2} ${n1(hE(i, seed + 5, -30, 30))} ${H}`} stroke="#000" strokeWidth={2.4} fill="none" opacity={0.7} />)}
          </mask>
          <g mask={`url(#${id})`}>
            <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={14} fill={cor} fillOpacity={0.08} stroke={cor} strokeWidth={9} />
            <rect x={-W / 2 + 13} y={-H / 2 + 13} width={W - 26} height={H - 26} rx={8} fill="none" stroke={cor} strokeWidth={3.5} />
            {linhas.map((l, i) => (
              <text key={i} x={ic / 2} y={(i - (linhas.length - 1) / 2) * fs * 1.02 + fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={cor} letterSpacing={2}>{l}</text>
            ))}
            {icone && <g transform={`translate(${n1(-W / 2 + 30 + ic / 2)} 0)`}>{iconeEl(cor)}</g>}
          </g>
          {/* respingos do impacto */}
          {kk > 0.42 && kk < 0.7 && Array.from({ length: 10 }, (_, i) => {
            const g = (i / 10) * Math.PI * 2 + 0.3, p = (kk - 0.42) / 0.28;
            return <circle key={i} cx={n1(Math.cos(g) * (W * 0.55 + 40 * saida(p)))} cy={n1(Math.sin(g) * (H * 0.6 + 30 * saida(p)))} r={n1(hE(i, seed + 6, 3, 8) * (1 - p))} fill={cor} />;
          })}
        </g>
      )}
      {/* o carimbo de madeira */}
      {!semCabo && kk < 0.98 && (
        <g transform={`translate(${n1(xCabo)} ${n1(yCabo)}) rotate(${n1(sobe * 25)})`} opacity={1 - c01((kk - 0.85) / 0.13)}>
          {/* sombra no papel enquanto desce */}
          {kk < 0.44 && <rect x={-W / 2 + 10} y={-H / 2 + 10} width={W - 20} height={H - 20} rx={14} fill={C.linha} opacity={0.15 * (1 - desce)} transform={`translate(0 ${n1(-yCabo)})`} />}
          <g transform={`scale(1 ${n1(sq * 100) / 100})`}>
            {/* borracha */}
            <Massa d={rret(0, -10, W, 22, 8)} cor={mistura(cor, C.linha, 0.25)} sombra={mistura(cor, C.linha, 0.5)} luz={3} brilho={null} sw={SW} />
            {/* base de madeira */}
            <Massa d={rret(0, -48, W + 10, 54, 12)} cor={K.madeira} sombra={K.madeiraS} luz={9} brilho={[-W * 0.3, -62, W * 0.12, 5, 0]} corBrilho={K.madeiraB}>
              {[0, 1, 2].map((i) => <path key={i} d={`M${-W / 2} ${-56 + i * 12} Q0 ${-50 + i * 12} ${W / 2} ${-58 + i * 12}`} fill="none" stroke={K.madeiraS} strokeWidth={2} opacity={0.6} />)}
            </Massa>
            {/* pescoço + pegador */}
            <Massa d="M-26 -74 L26 -74 L20 -120 L-20 -120 Z" cor={K.madeira} sombra={K.madeiraS} luz={5} brilho={null} sw={SW * 0.95} />
            <Massa d={elip(0, -150, 46, 38)} cor={cor} sombra={mistura(cor, C.linha, 0.35)} luz={9} brilho={[-16, -166, 12, 7, -25]} corBrilho="#ffffff" />
          </g>
        </g>
      )}
    </g>
  );
};

void suave;
