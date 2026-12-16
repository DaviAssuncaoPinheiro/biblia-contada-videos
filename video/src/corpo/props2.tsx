// CORPO EM GUERRA · EP. 02 "Metabolismo dele x dela" — OBJETOS NOVOS (parte 1 de 2; parte 2 em props2b.tsx).
// Estilo vinil: Massa (base + sombra em crescente + brilho) + linha única C.linha. Só chama, LED e brilho emitem
// (cópia borrada com glow/glowP). Tudo função pura dos parâmetros (0…1) e de `a` (s); variação por h01/hE.
// Nada aqui reaproveita desenho do ep. 01 (props.tsx).
//
// PEÇAS DESTE ARQUIVO (origem · tamanho em escala 1 · parâmetros):
//  PratoCheio     centro do prato (aba)      · Ø 330 × montanha até 165 ↑   · come vapor a pequeno
//  Garfada        ponto de pega do cabo      · 220 ↑ (dentes p/ cima)       · cheia a
//  BotaoCalca     centro                     · Ø 92                         · gira vira motion dir a fiapo
//  RachaduraTela  (x,y) na tela              · tela cheia                   · abre some tam seed
//  CartaNum       centro da carta            · 260 × 360                    · num vira cadeado explode brilha cinza a
//  CartaMini      centro do círculo do nº    · alt 68, larg ~ 90 + texto    · ativo feito a
//  IconeChama / IconePrato / IconeCalendario / IconeRegua   centro · ~110     · a
//  Fornalhinha    pés no chão (0,0)          · 330 ↑ (com chaminé) × 220    · fogo esforco + Rosto
//  PlacaPergunta  centro da placa            · 400 × 130 (+ cordas 170 ↑)   · texto racha cai a
//  SinalDiferente centro                     · 270 × 250                    · rot incl
//  Rede           meio entre os ganchos      · 460 × 230                    · balanca a parte · redeAncora()
//  MedidorKcal    centro do mostrador        · Ø 210                        · gira valor a
import React from "react";
import { C, FONTE, Massa, Mao, Membro, Pt, Rosto, Expr, SW, SWD, Suor, c01, entrada, lerp, saida, suave, useUid } from "./base";
import { Vapor, bolota, caminho, circ, clarear, estrelaFofa, estrelaPts, fita, hE, largTexto, mistura } from "./fx";

export const n1 = (v: number) => Math.round(v * 10) / 10;
export const rad = (g: number) => (g * Math.PI) / 180;
/** elipse como path */
export const elip = (cx: number, cy: number, rx: number, ry: number) =>
  `M${n1(cx - rx)} ${n1(cy)} A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx + rx)} ${n1(cy)} A${n1(rx)} ${n1(ry)} 0 1 1 ${n1(cx - rx)} ${n1(cy)} Z`;
/** retângulo arredondado como path (centro, largura, altura, raio) */
export const rret = (cx: number, cy: number, w: number, h: number, r: number) => {
  const x = cx - w / 2, y = cy - h / 2, rr = Math.min(r, w / 2, h / 2);
  return `M${n1(x + rr)} ${n1(y)} L${n1(x + w - rr)} ${n1(y)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + w)} ${n1(y + rr)} L${n1(x + w)} ${n1(y + h - rr)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + w - rr)} ${n1(y + h)} L${n1(x + rr)} ${n1(y + h)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x)} ${n1(y + h - rr)} L${n1(x)} ${n1(y + rr)} A${n1(rr)} ${n1(rr)} 0 0 1 ${n1(x + rr)} ${n1(y)} Z`;
};
/** "some" suave entre t0 e t1 (1 → 0) */
const some = (v: number, t0: number, t1: number) => 1 - suave(c01((v - t0) / (t1 - t0)));

/** paleta extra do ep. 02 */
export const CP2 = {
  prato: "#fbf8f2", pratoS: "#c9d2de", pratoB: "#ffffff", pratoFundo: "#eef1f5", pratoAba: "#6fa8e0",
  arroz: "#fffdf5", arrozS: "#e4d9c4",
  feijao: "#7a3b22", feijaoS: "#4d2313", feijaoB: "#b76a47", grao: "#4a2113",
  bife: "#9c5631", bifeS: "#69301a", bifeB: "#d79566", bifeGordura: "#f3d3a8",
  farofa: "#f0c97f", farofaS: "#c8964a", farofaB: "#fff1c8",
  alface: "#8bd85a", alfaceS: "#4f9e36", alfaceB: "#d6f7a6", tomate: "#f04a4a", tomateS: "#b0262e", tomateB: "#ffb0a0",
  ovoClara: "#fffef9", ovoClaraS: "#e9e2d2", gema: "#ffbd1f", gemaS: "#e08600", gemaB: "#fff1a6",
  latao: "#e4ae4b", lataoS: "#a8721f", lataoB: "#fff0b8", lataoE: "#704510",
  jeans: "#4a78b8", jeansS: "#2f5490", jeansB: "#8fb4e6",
  verso: "#e8434f", versoS: "#ad2438", versoB: "#ff8f92", creme: "#fff4dc", cremeS: "#e8cfa3",
  ouro: "#ffc93c", ouroS: "#c98410", ouroB: "#fff0a8",
  cinza: "#a3abb6", cinzaS: "#6c7480", cinzaB: "#e3e8ee",
  esmalte: "#3f8f9a", esmalteS: "#2a636c", esmalteB: "#9fdadf",
  fogo: "#ff7a1f", fogoM: "#ffc22e", fogoB: "#fff6c2",
  madeira: "#d39a5e", madeiraS: "#99622f", madeiraB: "#f4cd98",
  vermelho: "#ff3b3b", vermelhoS: "#b51d2d", vermelhoB: "#ff9a9a", vermelhoE: "#7f1020",
  cobre: "#d9824a", cobreS: "#9a4f22", cobreB: "#ffc49a",
  laranjaC: "#ff8a2a", azulC: "#3f8fe0", rosaC: "#ff5fa2",
  ambar: "#ffb01f", ambarS: "#d97a06", ambarB: "#ffe08a",
} as const;

/* ================================================================== PRATO CHEIO */
/** grãos de arroz espalhados (desenhar dentro de um clip) */
const Graos: React.FC<{ x0: number; x1: number; y0: number; y1: number; n: number; seed: number; cor?: string; borda?: string; r?: number }> = ({ x0, x1, y0, y1, n, seed, cor = "#ffffff", borda = CP2.arrozS, r = 5 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <ellipse key={i} cx={n1(hE(i, seed, x0, x1))} cy={n1(hE(i, seed + 1, y0, y1))} rx={r} ry={r * 0.48} transform={`rotate(${n1(hE(i, seed + 2, -80, 80))} ${n1(hE(i, seed, x0, x1))} ${n1(hE(i, seed + 1, y0, y1))})`}
        fill={cor} stroke={borda} strokeWidth={1.6} />
    ))}
  </g>
);

/** escala vertical/horizontal de um item da montanha com pivô na base */
const Item: React.FC<{ px: number; py: number; v: number; children: React.ReactNode; dy?: number }> = ({ px, py, v, children, dy = 0 }) =>
  v < 0.02 ? null : <g transform={`translate(${n1(px)} ${n1(py + dy)}) scale(${n1(lerp(0.45, 1, v) * 1000) / 1000} ${n1(v * 1000) / 1000}) translate(${-px} ${-py})`}>{children}</g>;

/**
 * PRATO CHEIO (3/4) — montanha fofa de comida brasileira: arroz (atrás, à esquerda), feijão com caldo (atrás, à direita),
 * bife com marca de grelha, farofa, salada (alface + tomate) e OVO FRITO no topo.
 * Origem = centro da aba do prato. Prato Ø 330 × 116 (3/4); montanha até ~165 acima da origem.
 * `come` 0…1: o ovo vai primeiro, depois bife, salada, farofa; arroz e feijão baixam até o prato raspado (migalhas,
 * risco de caldo e marcas de garfo). `vapor` 0…1 fumacinha quente (usa `a`). `pequeno`: prato menor (Ø 244) e porção pequena.
 */
export const PratoCheio: React.FC<{ come?: number; vapor?: number; a?: number; pequeno?: boolean; seed?: number }> = ({ come = 0, vapor = 0, a = 0, pequeno = false, seed = 1 }) => {
  const c = c01(come);
  const E = pequeno ? 0.74 : 1;
  const RX = 165 * E, RY = 58 * E;
  const kr = 1 - 0.94 * suave(c01(c / 0.92)); // arroz
  const kf = 1 - 0.94 * suave(c01((c - 0.08) / 0.84)); // feijão
  const vOvo = some(c, 0.04, 0.22), vBife = some(c, 0.2, 0.46), vSal = some(c, 0.38, 0.6), vFar = some(c, 0.5, 0.74);
  const migalha = c01((c - 0.55) / 0.35), raspa = c01((c - 0.84) / 0.16);
  const fx = pequeno ? 0.6 : 1, fy = pequeno ? 0.5 : 1; // porção
  const topo = -136 * kr * fy * E;
  const comida = (
    <g transform={`scale(${fx * E} ${fy * E})`}>
      {/* FEIJÃO (atrás, direita) */}
      <Item px={62} py={8} v={kf}>
        <Massa d={caminho([[-2, 6], [10, -48], [46, -84], [96, -78], [126, -40], [128, 6], [64, 24]])} cor={CP2.feijao} sombra={CP2.feijaoS} luz={10} brilho={[52, -62, 26, 10, -15]} corBrilho={CP2.feijaoB} opBrilho={0.5}>
          {Array.from({ length: 22 }, (_, i) => {
            const x = hE(i, seed + 5, 10, 124), y = hE(i, seed + 6, -76, 14);
            return <g key={i}><ellipse cx={n1(x)} cy={n1(y)} rx={8} ry={5.2} transform={`rotate(${n1(hE(i, seed + 7, -50, 50))} ${n1(x)} ${n1(y)})`} fill={CP2.grao} /><ellipse cx={n1(x - 2)} cy={n1(y - 2)} rx={2.6} ry={1.4} fill={CP2.feijaoB} /></g>;
          })}
        </Massa>
      </Item>
      {/* ARROZ (atrás, esquerda) */}
      <Item px={-45} py={10} v={kr}>
        <Massa d={caminho([[-124, 8], [-118, -46], [-90, -108], [-48, -142], [-4, -136], [24, -92], [34, -34], [24, 10], [-48, 22]])} cor={CP2.arroz} sombra={CP2.arrozS} luz={14} brilho={[-70, -80, 30, 16, -30]} opBrilho={0.9}>
          <Graos x0={-124} x1={32} y0={-140} y1={14} n={80} seed={seed + 11} />
        </Massa>
      </Item>
      {/* BIFE (meio, encostado no arroz) */}
      <Item px={0} py={8} v={vBife}>
        <g transform="translate(-14 10) rotate(-10 18 -22)">
          <Massa d={bolota(18, -24, 58, 10, 0.1, seed + 3, 0, 27)} cor={CP2.bife} sombra={CP2.bifeS} luz={9} brilho={[-10, -42, 24, 7, -8]} corBrilho={CP2.bifeB}>
            <path d={`M-40 -42 Q18 -58 76 -40`} fill="none" stroke={CP2.bifeGordura} strokeWidth={6} opacity={0.75} />
            {[-18, 10, 38, 64].map((x, i) => <path key={i} d={`M${x - 14} -6 L${x + 6} -46`} stroke={CP2.bifeS} strokeWidth={6} strokeLinecap="round" opacity={0.8} />)}
          </Massa>
        </g>
      </Item>
      {/* FAROFA (frente, esquerda) */}
      {!pequeno && (
        <Item px={-86} py={16} v={vFar}>
          <Massa d={bolota(-86, 6, 44, 10, 0.14, seed + 4, 0, 20)} cor={CP2.farofa} sombra={CP2.farofaS} luz={6} brilho={[-96, -4, 14, 5, -10]} corBrilho={CP2.farofaB}>
            {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={n1(hE(i, seed + 8, -128, -44))} cy={n1(hE(i, seed + 9, -12, 24))} r={n1(hE(i, seed + 10, 1.2, 2.8))} fill={i % 3 ? CP2.farofaS : "#a8652a"} />)}
          </Massa>
        </Item>
      )}
      {/* SALADA (frente, direita) */}
      <Item px={96} py={22} v={vSal}>
        <Massa d={caminho(Array.from({ length: 16 }, (_, i) => { const g = (i / 16) * Math.PI * 2, r = i % 2 ? 1 : 0.84; return [96 + Math.cos(g) * 56 * r, 2 + Math.sin(g) * 28 * r] as Pt; }), true, 0.8)} cor={CP2.alface} sombra={CP2.alfaceS} luz={6} brilho={[78, -8, 16, 5, -10]} corBrilho={CP2.alfaceB}>
          <path d="M56 8 Q92 -2 132 6 M80 2 L74 -10 M102 2 L108 -10" stroke={CP2.alfaceS} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </Massa>
        {[[78, -10], [112, -4]].map(([x, y], i) => (
          <g key={i}>
            <Massa d={elip(x, y, 20, 13)} cor={CP2.tomate} sombra={CP2.tomateS} luz={3} brilho={[x - 6, y - 5, 5, 2.4, -15]} corBrilho={CP2.tomateB} sw={SWD} />
            <ellipse cx={x} cy={y} rx={12} ry={7} fill={CP2.tomateB} opacity={0.75} />
            {[-1, 0, 1].map((k) => <ellipse key={k} cx={x + k * 5} cy={y + (k === 0 ? -2 : 1)} rx={1.8} ry={1.1} fill="#fff3c4" />)}
          </g>
        ))}
      </Item>
    </g>
  );
  // ovo frito no topo da montanha (acompanha a altura do arroz)
  const ovo = !pequeno && vOvo > 0.02 && (
    <g transform={`translate(${-34 * E} ${n1(topo + 6)}) scale(${n1(lerp(0.4, 1, vOvo) * E * 100) / 100} ${n1(vOvo * E * 100) / 100})`}>
      <Massa d={bolota(0, 0, 50, 11, 0.16, seed + 5, 0, 21)} cor={CP2.ovoClara} sombra={CP2.ovoClaraS} luz={5} brilho={[-22, -8, 14, 4, -10]} />
      <Massa d={`M-19 2 A19 17 0 0 1 19 2 Q0 8 -19 2 Z`} cor={CP2.gema} sombra={CP2.gemaS} luz={4} brilho={[-6, -8, 6, 3.4, -25]} corBrilho={CP2.gemaB} opBrilho={0.9} sw={SWD * 1.1} />
    </g>
  );
  return (
    <g>
      {/* pé do prato */}
      <path d={`M${-RX * 0.6} ${RY * 0.2} Q${-RX * 0.62} ${RY * 0.72} 0 ${RY * 0.76} Q${RX * 0.62} ${RY * 0.72} ${RX * 0.6} ${RY * 0.2} Z`} fill={CP2.pratoS} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      {/* aba */}
      <Massa d={elip(0, 0, RX, RY)} cor={CP2.prato} sombra={CP2.pratoS} luz={9} brilho={[-RX * 0.55, -RY * 0.42, RX * 0.22, RY * 0.14, -6]} opBrilho={0.9} />
      <ellipse cx={0} cy={0} rx={RX * 0.87} ry={RY * 0.83} fill="none" stroke={CP2.pratoAba} strokeWidth={5 * E} opacity={0.85} />
      {/* fundo (côncavo) */}
      <ellipse cx={0} cy={RY * 0.08} rx={RX * 0.7} ry={RY * 0.62} fill={CP2.pratoFundo} stroke={CP2.pratoS} strokeWidth={3} />
      <path d={`M${-RX * 0.66} ${RY * 0.02} A${RX * 0.7} ${RY * 0.62} 0 0 1 ${RX * 0.66} ${RY * 0.02}`} fill="none" stroke={CP2.pratoS} strokeWidth={5} opacity={0.6} />
      {/* prato raspado: risco de caldo, marcas de garfo, migalhas */}
      {migalha > 0 && (
        <g opacity={migalha}>
          <path d={`M${-RX * 0.42} ${RY * 0.22} Q${-RX * 0.1} ${-RY * 0.05} ${RX * 0.38} ${RY * 0.12}`} stroke={CP2.feijao} strokeWidth={9 * E} fill="none" strokeLinecap="round" opacity={0.55} />
          {[0, 1, 2].map((i) => <path key={i} d={`M${-RX * 0.3 + i * 8} ${RY * 0.35 + i * 5} q${RX * 0.25} ${-RY * 0.25} ${RX * 0.5} ${-RY * 0.05}`} stroke={CP2.pratoS} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={raspa} />)}
          {Array.from({ length: 16 }, (_, i) => {
            const x = hE(i, seed + 20, -RX * 0.6, RX * 0.6), y = hE(i, seed + 21, -RY * 0.35, RY * 0.4);
            const t = i % 4;
            return t === 0 ? <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={5 * E} ry={3.2 * E} fill={CP2.grao} />
              : t === 1 ? <circle key={i} cx={n1(x)} cy={n1(y)} r={2.2 * E} fill={CP2.farofaS} />
                : <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={5 * E} ry={2.4 * E} transform={`rotate(${n1(hE(i, 3, -60, 60))} ${n1(x)} ${n1(y)})`} fill="#fff" stroke={CP2.arrozS} strokeWidth={1.4} />;
          })}
        </g>
      )}
      {comida}
      {ovo}
      <Vapor a={a} x={-10 * E} y={topo - 10} cor="#ffffff" n={7} alt={170 * E} larg={80 * E} tam={0.55 * E} int={c01(vapor) * (1 - c * 0.85)} seed={seed + 30} vel={0.9} />
    </g>
  );
};

/* ================================================================== GARFADA */
/**
 * GARFADA — garfo de inox gordinho (cabo com furinho de coração) com uma garfada de arroz + feijão + farofa nos dentes.
 * Origem = ponto de pega no cabo (onde a mão fecha); dentes para CIMA (−y). Comprimento ≈ 220 (cabo 0→+45, dentes até −175).
 * `cheia` 0…1 quantidade de comida (0 = garfo limpo). Gire com <Em rot>.
 */
export const Garfada: React.FC<{ cheia?: number; a?: number; seed?: number }> = ({ cheia = 1, a = 0, seed = 2 }) => {
  const k = c01(cheia);
  const cabo = `M-9 46 Q-13 0 -6 -78 L-16 -104 L-18 -170 Q-18 -178 -12 -178 Q-7 -178 -7 -170 L-7 -124 L-3 -124 L-3 -176 Q0 -182 3 -176 L3 -124 L7 -124 L7 -170 Q7 -178 12 -178 Q18 -178 18 -170 L16 -104 L6 -78 Q13 0 9 46 Q0 54 -9 46 Z`;
  return (
    <g>
      <Massa d={cabo} cor={C.metal} sombra={C.metalS} luz={5} brilho={[-6, -40, 3, 40, 0]} corBrilho={C.metalB} opBrilho={0.9} sw={SW * 0.9}>
        <path d="M0 26 C-6 18 -10 26 0 34 C10 26 6 18 0 26 Z" fill={C.metalS} />
      </Massa>
      {k > 0.02 && (
        <g transform={`translate(0 -150) scale(${n1(lerp(0.5, 1, k) * 100) / 100} ${n1(k * 100) / 100}) translate(0 ${Math.sin(a * 6) * 1.5})`}>
          <Massa d={bolota(-6, -2, 34, 9, 0.18, seed, 0, 26)} cor={CP2.arroz} sombra={CP2.arrozS} luz={6} brilho={[-18, -14, 8, 4, -20]}>
            <Graos x0={-40} x1={28} y0={-30} y1={22} n={22} seed={seed + 3} r={4.4} />
          </Massa>
          <Massa d={bolota(20, 8, 20, 8, 0.15, seed + 1, 0, 15)} cor={CP2.feijao} sombra={CP2.feijaoS} luz={4} brilho={null}>
            {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={n1(hE(i, seed, 6, 34))} cy={n1(hE(i, seed + 1, -2, 18))} rx={5} ry={3.4} fill={CP2.grao} />)}
          </Massa>
          {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={n1(hE(i, seed + 4, -34, 30))} cy={n1(hE(i, seed + 5, -24, -10))} r={2.2} fill={CP2.farofaS} />)}
        </g>
      )}
    </g>
  );
};

/* ================================================================== BOTÃO DA CALÇA */
/**
 * BOTÃO DE JEANS — latão com aro em relevo, anel de pontinhos e ESTRELINHA genérica no meio (sem marca), fiapo de jeans rasgado.
 * Origem = centro; Ø 92 (r = 46). `gira` graus (gira o relevo; o reflexo fica parado, como metal). `vira` graus em Y
 * (tomba de lado mostrando a espessura). `motion` 0…1 rastro + linhas de velocidade + risquinhos de giro, na direção `dir`
 * (graus, para onde ele VAI). `fiapo` mostra o pedacinho de jeans rasgado atrás.
 */
export const BotaoCalca: React.FC<{ gira?: number; vira?: number; motion?: number; dir?: number; a?: number; fiapo?: boolean; r?: number }> = ({ gira = 0, vira = 0, motion = 0, dir = 0, a = 0, fiapo = true, r = 46 }) => {
  const cs = Math.cos(rad(vira)), sx = Math.max(0.08, Math.abs(cs)), ex = 13 * Math.sin(rad(vira)) * (r / 46);
  const m = c01(motion);
  const dx = Math.cos(rad(dir)), dy = Math.sin(rad(dir));
  const frente = (
    <g transform={`scale(${n1(sx * 1000) / 1000} 1)`}>
      <Massa d={circ(0, 0, r)} cor={CP2.latao} sombra={CP2.lataoS} luz={r * 0.17} brilho={null}>
        <circle cx={0} cy={0} r={r * 0.8} fill="none" stroke={CP2.lataoS} strokeWidth={r * 0.1} />
        <circle cx={-1} cy={-1.5} r={r * 0.86} fill="none" stroke={CP2.lataoB} strokeWidth={r * 0.05} opacity={0.75} />
        <g transform={`rotate(${n1(gira)})`}>
          {Array.from({ length: 10 }, (_, i) => {
            const g = (i / 10) * Math.PI * 2;
            return <g key={i}><circle cx={n1(Math.cos(g) * r * 0.66 + 0.8)} cy={n1(Math.sin(g) * r * 0.66 + 1)} r={r * 0.055} fill={CP2.lataoS} /><circle cx={n1(Math.cos(g) * r * 0.66)} cy={n1(Math.sin(g) * r * 0.66)} r={r * 0.045} fill={CP2.lataoB} /></g>;
          })}
          <circle cx={0} cy={0} r={r * 0.52} fill={CP2.latao} stroke={CP2.lataoS} strokeWidth={r * 0.06} />
          <path d={estrelaFofa(r * 0.36)} transform={`translate(${r * 0.04} ${r * 0.05})`} fill={CP2.lataoE} opacity={0.55} />
          <path d={estrelaFofa(r * 0.36)} fill={CP2.latao} stroke={CP2.lataoS} strokeWidth={r * 0.05} strokeLinejoin="round" />
          <path d={estrelaFofa(r * 0.14)} transform={`translate(${-r * 0.06} ${-r * 0.08})`} fill={CP2.lataoB} opacity={0.8} />
        </g>
        {/* reflexo fixo (luz de cima/esquerda) */}
        <path d={`M${-r * 0.72} ${-r * 0.12} A${r * 0.74} ${r * 0.74} 0 0 1 ${-r * 0.1} ${-r * 0.72}`} fill="none" stroke="#fff" strokeWidth={r * 0.1} strokeLinecap="round" opacity={0.8} />
      </Massa>
    </g>
  );
  return (
    <g>
      {/* rastro */}
      {m > 0 && (
        <g>
          {[3, 2, 1].map((i) => <circle key={i} cx={n1(-dx * r * 0.85 * i * m)} cy={n1(-dy * r * 0.85 * i * m)} r={r * (1 - i * 0.12)} fill={CP2.latao} opacity={(0.42 / i) * m} />)}
          {Array.from({ length: 5 }, (_, i) => {
            const off = (i - 2) * r * 0.42, L = hE(i, 3, 90, 170) * m, st = r * 1.25 + hE(i, 4, 0, 30);
            const px = -dy * off, py = dx * off;
            return <line key={i} x1={n1(px - dx * st)} y1={n1(py - dy * st)} x2={n1(px - dx * (st + L))} y2={n1(py - dy * (st + L))} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={0.75 * m} />;
          })}
          {[0, 1].map((i) => {
            const g0 = rad(-gira * 0.5 + i * 180 + 30), R = r * 1.45;
            const d = `M${n1(Math.cos(g0) * R)} ${n1(Math.sin(g0) * R)} A${R} ${R} 0 0 1 ${n1(Math.cos(g0 + 1.1) * R)} ${n1(Math.sin(g0 + 1.1) * R)}`;
            return <g key={i} opacity={m} fill="none" strokeLinecap="round"><path d={d} stroke={C.linha} strokeWidth={9} /><path d={d} stroke="#fff" strokeWidth={4} /></g>;
          })}
        </g>
      )}
      {/* fiapo de jeans rasgado */}
      {fiapo && sx > 0.3 && (
        <g transform={`scale(${n1(sx * 1000) / 1000} 1) rotate(${n1(gira * 0.6 + 20)})`}>
          <path d={`M${r * 0.3} ${r * 0.55} L${r * 0.75} ${r * 1.02} L${r * 0.62} ${r * 0.78} L${r * 0.98} ${r * 0.92} L${r * 0.86} ${r * 0.62} L${r * 1.12} ${r * 0.6} L${r * 0.7} ${r * 0.28} Z`} fill={CP2.jeans} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${r * (0.8 + i * 0.12)} ${r * (0.86 - i * 0.1)} q${r * 0.2} ${r * (0.15 + Math.sin(a * 9 + i) * 0.08)} ${r * 0.34} ${r * 0.05}`} stroke={CP2.jeansB} strokeWidth={2.6} fill="none" strokeLinecap="round" />)}
        </g>
      )}
      {/* espessura (quando tomba) */}
      {Math.abs(ex) > 0.5 && (
        <g>
          <ellipse cx={n1(ex)} cy={0} rx={n1(r * sx)} ry={r} fill={CP2.lataoS} stroke={C.linha} strokeWidth={SW} />
          <rect x={n1(Math.min(0, ex))} y={-r} width={n1(Math.abs(ex))} height={r * 2} fill={CP2.lataoS} />
          <path d={`M0 ${-r} L${n1(ex)} ${-r} M0 ${r} L${n1(ex)} ${r}`} stroke={C.linha} strokeWidth={SW} />
          {[0.35, 0.65].map((u) => <line key={u} x1={n1(ex * u)} y1={-r * 0.96} x2={n1(ex * u)} y2={r * 0.96} stroke={CP2.lataoE} strokeWidth={2} opacity={0.5} />)}
        </g>
      )}
      {frente}
    </g>
  );
};

/* ================================================================== RACHADURA DE TELA */
/**
 * RACHADURA DE "VIDRO" na tela (cômica): furo estrelado no ponto de impacto, 7 trincas radiais quebradas (com galhos)
 * e dois anéis de trinca; traço branco com contorno escuro, lasquinhas brilhando. Coordenadas da TELA (1920x1080).
 * `abre` 0…1 as trincas correm do centro pra fora; `some` 0…1 apaga. `tam` escala, `seed` muda o desenho.
 */
export const RachaduraTela: React.FC<{ x?: number; y?: number; abre?: number; some?: number; tam?: number; seed?: number; n?: number }> = ({ x = 960, y = 540, abre = 1, some: sm = 0, tam = 1, seed = 3, n = 7 }) => {
  const ab = saida(c01(abre)), op = 1 - c01(sm);
  if (ab <= 0 || op <= 0) return null;
  const radiais = Array.from({ length: n }, (_, i) => {
    const g = (i / n) * Math.PI * 2 + hE(i, seed, -0.3, 0.3);
    const L = hE(i, seed + 1, 420, 880) * tam;
    const ux = Math.cos(g), uy = Math.sin(g), M = 7;
    const pts: Pt[] = Array.from({ length: M + 1 }, (_, j) => {
      const d = (L * j) / M, j2 = j === 0 ? 0 : hE(i * 11 + j, seed + 2, -1, 1) * 26 * tam;
      return [ux * d - uy * j2, uy * d + ux * j2];
    });
    return { pts, L, g };
  });
  const corta = (pts: Pt[], L: number, f: number) => {
    const alvo = L * f, M = pts.length - 1, out: Pt[] = [pts[0]];
    for (let j = 1; j <= M; j++) {
      const dj = (L * j) / M;
      if (dj <= alvo) out.push(pts[j]);
      else { const t = (alvo - (L * (j - 1)) / M) / (L / M); out.push([lerp(pts[j - 1][0], pts[j][0], t), lerp(pts[j - 1][1], pts[j][1], t)]); break; }
    }
    return out;
  };
  const linha = (pts: Pt[]) => "M" + pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join(" L");
  const tracos: string[] = [];
  radiais.forEach((r, i) => {
    tracos.push(linha(corta(r.pts, r.L, ab)));
    const f2 = c01((ab - 0.25) / 0.6);
    if (f2 > 0) {
      const b0 = r.pts[2], gb = r.g + (i % 2 ? 0.55 : -0.55), Lb = r.L * 0.32 * f2;
      tracos.push(`M${n1(b0[0])} ${n1(b0[1])} L${n1(b0[0] + Math.cos(gb) * Lb * 0.5 + 8)} ${n1(b0[1] + Math.sin(gb) * Lb * 0.5)} L${n1(b0[0] + Math.cos(gb) * Lb)} ${n1(b0[1] + Math.sin(gb) * Lb)}`);
    }
  });
  [[0.12, 0.3], [0.26, 0.55]].forEach(([fr, t0], k) => {
    const f = c01((ab - t0) / 0.3);
    if (f <= 0) return;
    radiais.forEach((r, i) => {
      if ((i + k) % 3 === 2) return;
      const j = Math.round(fr * 7) || 1, p = r.pts[j], q = radiais[(i + 1) % n].pts[j];
      tracos.push(`M${n1(p[0])} ${n1(p[1])} L${n1(lerp(p[0], (p[0] + q[0]) / 2 + 10, f))} ${n1(lerp(p[1], (p[1] + q[1]) / 2 - 8, f))} L${n1(lerp(p[0], q[0], f))} ${n1(lerp(p[1], q[1], f))}`);
    });
  });
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} opacity={op}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {tracos.map((d, i) => <path key={"c" + i} d={d} stroke={C.linha} strokeWidth={11 * tam} opacity={0.85} />)}
        {tracos.map((d, i) => <path key={"b" + i} d={d} stroke="#ffffff" strokeWidth={4.5 * tam} />)}
      </g>
      <polygon points={estrelaPts(8, 40 * tam, 16 * tam, 10, 0.35, seed)} fill="#e9f6ff" fillOpacity={0.85} stroke={C.linha} strokeWidth={6 * tam} strokeLinejoin="round" />
      <polygon points={estrelaPts(8, 22 * tam, 9 * tam, 30, 0.3, seed + 1)} fill="#ffffff" />
      {Array.from({ length: 6 }, (_, i) => {
        const r = radiais[i % n], p = r.pts[2 + (i % 3)], s = 12 * tam * c01((ab - 0.4) / 0.3);
        return s > 0.5 && <path key={i} d={`M${n1(p[0] + 10)} ${n1(p[1] - 14)} l${s} ${s * 0.4} l${-s * 0.7} ${s}`} fill="#ffffff" opacity={0.9} />;
      })}
    </g>
  );
};

/* ================================================================== ÍCONES (selos, cartas, HUD) */
/** CHAMA — fogo fofo de 3 camadas que tremula (emissivo). Centro ≈ meio da chama; alt ≈ 120. */
export const IconeChama: React.FC<{ a?: number; tam?: number; brilha?: boolean; cor?: string }> = ({ a = 0, tam = 1, brilha = true, cor = CP2.fogo }) => {
  const fl = 1 + 0.06 * Math.sin(a * 13) + 0.03 * Math.sin(a * 29), sk = 4 * Math.sin(a * 7.3);
  const ch = (k: number) => `M0 ${-62 * k} C${16 * k} ${-38 * k} ${42 * k} ${-24 * k} ${40 * k} ${8 * k} C${38 * k} ${36 * k} ${20 * k} ${50 * k} 0 ${50 * k} C${-20 * k} ${50 * k} ${-40 * k} ${36 * k} ${-40 * k} ${6 * k} C${-40 * k} ${-14 * k} ${-24 * k} ${-18 * k} ${-14 * k} ${-38 * k} C${-8 * k} ${-24 * k} ${-2 * k} ${-28 * k} 0 ${-62 * k} Z`;
  return (
    <g transform={`scale(${tam}) translate(0 50) skewX(${n1(sk)}) scale(${n1((2 - fl) * 100) / 100} ${n1(fl * 100) / 100}) translate(0 -50)`}>
      {brilha && <ellipse cx={0} cy={6} rx={48} ry={58} fill={CP2.fogoM} opacity={0.55} filter="url(#glowP)" />}
      <path d={ch(1)} fill={cor} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <path d={ch(0.66)} transform="translate(0 14)" fill={CP2.fogoM} />
      <path d={ch(0.34)} transform="translate(0 30)" fill={CP2.fogoB} />
    </g>
  );
};

/** PRATO visto de cima com garfo e faca (ícone de "porção"). Ø ≈ 110 + talheres (largura ≈ 160). */
export const IconePrato: React.FC<{ tam?: number }> = ({ tam = 1 }) => (
  <g transform={`scale(${tam})`}>
    <Massa d={circ(0, 0, 52)} cor={CP2.prato} sombra={CP2.pratoS} luz={6} brilho={[-24, -26, 12, 6, -30]} />
    <circle r={38} fill={CP2.pratoFundo} stroke={CP2.pratoAba} strokeWidth={4} />
    <Massa d={bolota(-10, -6, 22, 8, 0.15, 3)} cor={CP2.arroz} sombra={CP2.arrozS} luz={4} brilho={null} sw={SWD} />
    <Massa d={bolota(14, 4, 15, 8, 0.15, 5)} cor={CP2.feijao} sombra={CP2.feijaoS} luz={3} brilho={null} sw={SWD} />
    <Massa d={bolota(-6, 18, 14, 7, 0.15, 7, 0, 9)} cor={CP2.bife} sombra={CP2.bifeS} luz={3} brilho={null} sw={SWD} />
    <g transform="translate(-72 0)">
      <Massa d="M-4 50 L-5 -8 Q-12 -14 -12 -30 L-12 -52 L-8 -52 L-8 -32 L-2 -32 L-2 -52 L2 -52 L2 -32 L8 -32 L8 -52 L12 -52 L12 -30 Q12 -14 5 -8 L4 50 Q0 54 -4 50 Z" cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
    </g>
    <g transform="translate(72 0)">
      <Massa d="M-4 50 L-4 -6 Q-8 -30 0 -54 Q10 -40 6 -6 L4 50 Q0 54 -4 50 Z" cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
    </g>
  </g>
);

/** DISCO-CALENDÁRIO — disco de vinil com 28 marquinhas (5 vermelhas = "semana antes") e agulha. Ø ≈ 120. `gira` graus. */
export const IconeCalendario: React.FC<{ tam?: number; gira?: number; agulha?: boolean }> = ({ tam = 1, gira = 0, agulha = true }) => (
  <g transform={`scale(${tam})`}>
    <circle r={60} fill={CP2.creme} stroke={C.linha} strokeWidth={SW} />
    <g transform={`rotate(${n1(gira)})`}>
      {Array.from({ length: 28 }, (_, i) => {
        const g = (i / 28) * Math.PI * 2 - Math.PI / 2, ver = i >= 21 && i <= 25;
        return <line key={i} x1={n1(Math.cos(g) * 52)} y1={n1(Math.sin(g) * 52)} x2={n1(Math.cos(g) * (ver ? 60 : 57))} y2={n1(Math.sin(g) * (ver ? 60 : 57))} stroke={ver ? C.verm : C.linha} strokeWidth={ver ? 5 : 3} strokeLinecap="round" />;
      })}
      <Massa d={circ(0, 0, 47)} cor="#2f2836" sombra="#1c1722" luz={5} brilho={[-18, -22, 14, 5, -40]} corBrilho="#9a8fb0" opBrilho={0.5}>
        {[40, 33, 26].map((r) => <circle key={r} r={r} fill="none" stroke="#4a4256" strokeWidth={2} />)}
      </Massa>
      <circle r={17} fill={CP2.rosaC} stroke={C.linha} strokeWidth={SWD} />
      <path d="M-9 -4 A10 10 0 0 1 4 -10" stroke="#fff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
      <circle r={3.5} fill={C.linha} />
    </g>
    {agulha && (
      <g>
        <path d="M50 -50 L22 -6" stroke={C.linha} strokeWidth={11} strokeLinecap="round" />
        <path d="M50 -50 L22 -6" stroke={C.metal} strokeWidth={5} strokeLinecap="round" />
        <circle cx={50} cy={-50} r={10} fill={C.metal} stroke={C.linha} strokeWidth={SWD} />
        <rect x={14} y={-12} width={14} height={10} rx={3} transform="rotate(-57 21 -7)" fill={C.verm} stroke={C.linha} strokeWidth={2.5} />
      </g>
    )}
  </g>
);

/** RÉGUA de altura amarela inclinada com risquinhos e números. ≈ 150 × 60. */
export const IconeRegua: React.FC<{ tam?: number }> = ({ tam = 1 }) => (
  <g transform={`scale(${tam}) rotate(-35)`}>
    <Massa d={rret(0, 0, 160, 40, 8)} cor={C.amarelo} sombra={C.amareloS} luz={6} brilho={[-40, -10, 30, 4, 0]} corBrilho={C.amareloB} />
    {Array.from({ length: 15 }, (_, i) => <line key={i} x1={-70 + i * 10} y1={-20} x2={-70 + i * 10} y2={i % 5 === 0 ? -2 : -10} stroke={C.linha} strokeWidth={2.6} strokeLinecap="round" />)}
    {[0, 1, 2].map((i) => <text key={i} x={-70 + i * 50} y={14} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={13} fill={C.linha}>{i * 5}</text>)}
  </g>
);

export type TipoIcone = "chama" | "prato" | "calendario" | "regua";
export const Icone: React.FC<{ tipo: TipoIcone; a?: number; tam?: number }> = ({ tipo, a = 0, tam = 1 }) =>
  tipo === "chama" ? <IconeChama a={a} tam={tam} /> : tipo === "prato" ? <IconePrato tam={tam * 0.85} /> : tipo === "calendario" ? <IconeCalendario tam={tam * 0.9} gira={a * 20} /> : <IconeRegua tam={tam} />;

/* ================================================================== CARTA COM NÚMERO */
const CARTAS: Record<number, { titulo: string; icone: TipoIcone; cor: string; corS: string }> = {
  1: { titulo: "MÚSCULO", icone: "chama", cor: CP2.laranjaC, corS: "#c4561a" },
  2: { titulo: "TAMANHO", icone: "regua", cor: CP2.azulC, corS: "#2463a8" },
  3: { titulo: "HORMÔNIOS", icone: "calendario", cor: CP2.rosaC, corS: "#c23477" },
};

/** cadeado pesado (centro do corpo na origem; corpo 124 × 100, arco até −112) */
const Cadeado: React.FC<{ cinza?: number; tag?: number }> = ({ cinza = 0, tag = 0 }) => {
  const g = c01(cinza);
  const cor = mistura(CP2.ouro, CP2.cinza, g), corS = mistura(CP2.ouroS, CP2.cinzaS, g), corB = mistura(CP2.ouroB, CP2.cinzaB, g);
  const arco = "M-36 -40 L-36 -76 A36 36 0 0 1 36 -76 L36 -40";
  return (
    <g>
      <path d={arco} fill="none" stroke={C.linha} strokeWidth={32} strokeLinecap="round" />
      <path d={arco} fill="none" stroke={mistura(C.metal, C.metalS, g * 0.5)} strokeWidth={21} strokeLinecap="round" />
      <path d="M-42 -50 L-42 -76 A42 42 0 0 1 -10 -116" fill="none" stroke={C.metalB} strokeWidth={5} strokeLinecap="round" opacity={0.8} transform="translate(9 4)" />
      <Massa d={rret(0, 8, 124, 100, 22)} cor={cor} sombra={corS} luz={12} brilho={[-34, -24, 22, 10, -20]} corBrilho={corB} opBrilho={0.8}>
        <rect x={-64} y={-14} width={128} height={9} fill={corS} opacity={0.6} />
        <rect x={-64} y={30} width={128} height={9} fill={corS} opacity={0.6} />
      </Massa>
      {[[-46, -28], [46, -28], [-46, 44], [46, 44]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={6} fill={corS} stroke={C.linha} strokeWidth={2.4} /><circle cx={x - 1.5} cy={y - 1.5} r={2} fill={corB} /></g>)}
      <circle cx={0} cy={4} r={13} fill={C.linha} />
      <path d="M-6 8 L-9 30 L9 30 L6 8 Z" fill={C.linha} />
      {tag > 0.01 && (
        <g transform={`translate(52 -66) rotate(${n1(18 - 10 * (1 - tag))}) scale(${n1(tag * 100) / 100})`}>
          <path d="M0 0 Q14 8 22 26" stroke={C.linha} strokeWidth={3} fill="none" />
          <g transform="translate(24 26) rotate(-14)">
            <Massa d={`M-4 0 L66 0 L80 16 L66 32 L-4 32 Z`} cor="#fff4dc" sombra="#e3cfa8" luz={4} brilho={null} sw={SWD} />
            <circle cx={70} cy={16} r={3.4} fill={C.linha} />
            <text x={31} y={23} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linha}>FIXO</text>
          </g>
        </g>
      )}
    </g>
  );
};

/** elo de corrente na posição (x,y) com ângulo `ang`; `deFrente` alterna elo aberto / de perfil */
const Elo: React.FC<{ x: number; y: number; ang: number; deFrente: boolean; cor: string; corS: string; corB: string; s?: number }> = ({ x, y, ang, deFrente, cor, corS, corB, s = 1 }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(ang)}) scale(${n1(s * 100) / 100})`}>
    {deFrente ? (
      <g>
        <ellipse rx={18} ry={11} fill="none" stroke={C.linha} strokeWidth={12} />
        <ellipse rx={18} ry={11} fill="none" stroke={cor} strokeWidth={6} />
        <path d="M-12 -7 Q0 -12 12 -7" stroke={corB} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <rect x={-21} y={-6} width={42} height={12} rx={6} fill={corS} stroke={C.linha} strokeWidth={4} />
        <line x1={-14} y1={-2} x2={14} y2={-2} stroke={corB} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/**
 * CARTA COM NÚMERO — carta de jogo grande. VERSO (vira=0): vermelho com losangos, medalhão e número ENORME, "?" nos cantos.
 * FRENTE (vira=1): creme, ícone (chama / régua / disco-calendário) e TÍTULO na fita (MÚSCULO / TAMANHO / HORMÔNIOS).
 * Origem = centro; 260 × 360. `vira` 0…1 flip 3D (escala X pelo cosseno, sobe e cresce no meio, sombreia de lado).
 * `cadeado` 0…1: corrente em X se enrola do centro (0→0,45) e o CADEADO pesado cai e amassa (0,45→1).
 * `explode` 0…1: flash, o cadeado se parte em 2 metades + arco que voam girando; elos caem. `brilha` 0…1 glow amarelo com raios.
 * `cinza` 0…1 cadeado vira cinza com plaquinha "FIXO" (fixo de fábrica). `titulo`/`icone` sobrescrevem o padrão do número.
 */
export const CartaNum: React.FC<{
  num?: number; titulo?: string; icone?: TipoIcone; vira?: number; cadeado?: number; explode?: number; brilha?: number; cinza?: number;
  a?: number; interroga?: boolean; corFita?: string;
}> = ({ num = 1, titulo, icone, vira = 0, cadeado = 0, explode = 0, brilha = 0, cinza = 0, a = 0, interroga = true, corFita }) => {
  const idL = useUid("cl"), idR = useUid("cr");
  const info = CARTAS[num] ?? CARTAS[1];
  const tit = titulo ?? info.titulo, ic = icone ?? info.icone, cf = corFita ?? info.cor;
  const W = 260, H = 360;
  const forma = rret(0, 0, W, H, 24);
  const v = c01(vira), th = v * Math.PI, sxF = Math.max(0.02, Math.abs(Math.cos(th))), esc = 1 + 0.12 * Math.sin(th), lift = -26 * Math.sin(th);
  const frente = v > 0.5;
  const fsT = Math.min(50, (W - 56) / largTexto(tit, "lon"));
  const verso = (
    <g>
      <Massa d={forma} cor={CP2.verso} sombra={CP2.versoS} luz={14} brilho={[-70, -130, 40, 14, -20]} corBrilho={CP2.versoB} opBrilho={0.45}>
        {Array.from({ length: 9 }, (_, i) => Array.from({ length: 7 }, (_, j) => (
          <rect key={i + "-" + j} x={-W / 2 + 10 + j * 40 + (i % 2) * 20} y={-H / 2 + 10 + i * 42} width={14} height={14} transform={`rotate(45 ${-W / 2 + 17 + j * 40 + (i % 2) * 20} ${-H / 2 + 17 + i * 42})`} fill={CP2.versoB} opacity={0.32} />
        )))}
        <rect x={-W / 2 + 14} y={-H / 2 + 14} width={W - 28} height={H - 28} rx={14} fill="none" stroke="#fff" strokeWidth={5} />
        <rect x={-W / 2 + 26} y={-H / 2 + 26} width={W - 52} height={H - 52} rx={8} fill="none" stroke="#fff" strokeWidth={2.4} strokeDasharray="2 9" strokeLinecap="round" />
      </Massa>
      <circle r={88} fill={CP2.creme} stroke={C.linha} strokeWidth={SW} />
      <circle r={76} fill="none" stroke={CP2.verso} strokeWidth={4} />
      <path d="M-64 -30 A70 70 0 0 1 -20 -70" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.9} />
      <text x={0} y={56} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={164} fill={CP2.verso} stroke={C.linha} strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">{num}</text>
      {[[-W / 2 + 40, -H / 2 + 62, 0], [W / 2 - 40, H / 2 - 62, 180]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          {interroga
            ? <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={46} fill="#fff" stroke={C.linha} strokeWidth={7} paintOrder="stroke">?</text>
            : <path d={estrelaFofa(16)} transform="translate(0 -16)" fill="#fff" stroke={C.linha} strokeWidth={3} />}
        </g>
      ))}
    </g>
  );
  const face = (
    <g>
      <Massa d={forma} cor={CP2.creme} sombra={CP2.cremeS} luz={14} brilho={[-70, -130, 40, 14, -20]} opBrilho={0.7}>
        <rect x={-W / 2 + 12} y={-H / 2 + 12} width={W - 24} height={H - 24} rx={14} fill="none" stroke={cf} strokeWidth={5} />
        <circle cx={0} cy={-44} r={86} fill={clarear(cf, 0.78)} />
      </Massa>
      <g transform="translate(0 -44)"><Icone tipo={ic} a={a} tam={1.25} /></g>
      {[[-W / 2 + 34, -H / 2 + 54, 0], [W / 2 - 34, H / 2 - 54, 180]].map(([x, y, r], i) => (
        <text key={i} x={x} y={y} transform={`rotate(${r} ${x} ${y - 14})`} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={40} fill={cf} stroke={C.linha} strokeWidth={6} paintOrder="stroke">{num}</text>
      ))}
      <g transform="translate(0 108)">
        <path d={`M${-W / 2 - 12} -20 L${-W / 2 + 14} -20 L${-W / 2 + 14} 30 L${-W / 2 - 12} 30 L${-W / 2} 5 Z`} fill={mistura(cf, C.linha, 0.35)} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
        <path d={`M${W / 2 + 12} -20 L${W / 2 - 14} -20 L${W / 2 - 14} 30 L${W / 2 + 12} 30 L${W / 2} 5 Z`} fill={mistura(cf, C.linha, 0.35)} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
        <Massa d={rret(0, 0, W - 16, 58, 10)} cor={cf} sombra={mistura(cf, C.linha, 0.25)} luz={6} brilho={[-60, -14, 50, 5, 0]} opBrilho={0.4} />
        <text x={0} y={fsT * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fsT} fill="#fff" stroke={C.linha} strokeWidth={fsT * 0.16} paintOrder="stroke" letterSpacing={1}>{tit}</text>
      </g>
    </g>
  );
  // corrente em X
  const cad = c01(cadeado), ex = c01(explode);
  const enrola = c01(cad / 0.45);
  const corC = mistura(C.metal, CP2.cinzaS, c01(cinza) * 0.4);
  const diagonais: [Pt, Pt][] = [[[-W / 2 - 22, -H / 2 + 40], [W / 2 + 22, H / 2 - 40]], [[W / 2 + 22, -H / 2 + 40], [-W / 2 - 22, H / 2 - 40]]];
  const NE = 13;
  const p = c01((cad - 0.45) / 0.3), pous = c01((cad - 0.75) / 0.25);
  const cyCad = cad < 0.45 ? -999 : p < 1 ? lerp(-480, 30, entrada(p)) : 30;
  const sq = p >= 1 ? 1 - 0.3 * Math.exp(-3.5 * pous) * Math.cos(pous * 12) * (1 - pous) : 1;
  const treme = p >= 1 && pous < 1 ? Math.sin(pous * 40) * 4 * (1 - pous) : 0;
  const opEx = 1 - c01((ex - 0.6) / 0.4);
  return (
    <g>
      {brilha > 0 && (
        <g opacity={c01(brilha)}>
          <g transform={`rotate(${n1(a * 25)})`}>
            {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 0 L${n1(Math.cos(rad(i * 30 - 6)) * 330)} ${n1(Math.sin(rad(i * 30 - 6)) * 330)} L${n1(Math.cos(rad(i * 30 + 6)) * 330)} ${n1(Math.sin(rad(i * 30 + 6)) * 330)} Z`} fill="#fff3a0" opacity={0.45} />)}
          </g>
          <rect x={-W / 2 - 30} y={-H / 2 - 30} width={W + 60} height={H + 60} rx={50} fill={C.amarelo} opacity={0.85 + 0.15 * Math.sin(a * 5)} filter="url(#glow)" />
        </g>
      )}
      <g transform={`translate(0 ${n1(lift)}) scale(${n1(sxF * esc * 1000) / 1000} ${n1(esc * 1000) / 1000})`}>
        {frente ? face : verso}
        {Math.sin(th) > 0.05 && <path d={forma} fill={C.linha} opacity={n1(0.3 * Math.sin(th) * 100) / 100} />}
      </g>
      {/* corrente */}
      {enrola > 0 && opEx > 0 && diagonais.map(([p0, p1], k) => (
        <g key={k}>
          {Array.from({ length: NE }, (_, i) => {
            const u = (i + 0.5) / NE, vis = c01((enrola - Math.abs(u - 0.5) * 1.6) / 0.25);
            if (vis <= 0) return null;
            const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
            let x = lerp(p0[0], p1[0], u), y = lerp(p0[1], p1[1], u) + treme;
            let rr = ang;
            if (ex > 0) { const q = ex; x += (u - 0.5) * 220 * q * (k ? -1 : 1) * 0.6; y += 520 * q * q * hE(i + k * 20, 5, 0.6, 1.2) - 60 * q; rr += 260 * q * hE(i, 6, -1, 1); }
            return <Elo key={i} x={x} y={y} ang={rr} deFrente={(i + k) % 2 === 0} cor={corC} corS={C.metalS} corB={C.metalB} s={mola(vis)} />;
          })}
        </g>
      ))}
      {/* cadeado */}
      {cad >= 0.45 && ex < 1 && (
        ex <= 0 ? (
          <g transform={`translate(${n1(treme)} ${n1(cyCad)}) scale(${n1((2 - sq) * 100) / 100} ${n1(sq * 100) / 100})`}><Cadeado cinza={cinza} tag={c01((cinza - 0.4) / 0.4)} /></g>
        ) : (
          <g transform={`translate(0 ${cyCad})`} opacity={opEx}>
            <clipPath id={idL}><rect x={-200} y={-200} width={200} height={400} /></clipPath>
            <clipPath id={idR}><rect x={0} y={-200} width={200} height={400} /></clipPath>
            <g transform={`translate(${n1(-260 * ex)} ${n1(-150 * ex + 560 * ex * ex)}) rotate(${n1(-200 * ex)})`}><g clipPath={`url(#${idL})`}><Cadeado cinza={cinza} /></g></g>
            <g transform={`translate(${n1(250 * ex)} ${n1(-180 * ex + 600 * ex * ex)}) rotate(${n1(230 * ex)})`}><g clipPath={`url(#${idR})`}><Cadeado cinza={cinza} /></g></g>
            {Array.from({ length: 7 }, (_, i) => {
              const g = rad(i * 51 + 10), d = 300 * saida(ex) * hE(i, 9, 0.6, 1.2);
              return <path key={i} d={estrelaFofa(9)} transform={`translate(${n1(Math.cos(g) * d)} ${n1(Math.sin(g) * d + 300 * ex * ex)}) rotate(${n1(ex * 400)})`} fill={mistura(CP2.ouro, CP2.cinza, c01(cinza))} stroke={C.linha} strokeWidth={2.6} />;
            })}
            {ex < 0.3 && <g opacity={1 - ex / 0.3}><polygon points={estrelaPts(12, 170, 70, 0, 0.25, 4)} fill="#fff" stroke={C.linha} strokeWidth={6} strokeLinejoin="round" /><circle r={50} fill={C.amarelo} /></g>}
          </g>
        )
      )}
    </g>
  );
};

/** mola 0→1 com passa-do-ponto, a partir de um parâmetro 0…1 */
const mola = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : 1 + Math.sin(v * Math.PI) * 0.25 * (1 - v));

/**
 * CARTA MINI (pílula do HUD) — círculo com o número + pílula com a palavra. Origem = centro do círculo; alt 68.
 * `ativo` 0…1 (cresce, fica amarela com brilho e balança com `a`), `feito` 0…1 (círculo verde + selinho de check).
 */
export const CartaMini: React.FC<{ num: number; palavra?: string; ativo?: number; feito?: number; a?: number; cor?: string }> = ({ num, palavra, ativo = 0, feito = 0, a = 0, cor }) => {
  const info = CARTAS[num] ?? CARTAS[1];
  const txt = palavra ?? info.titulo, cf = cor ?? info.cor;
  const at = c01(ativo), fe = c01(feito);
  const fs = 30, tw = largTexto(txt, "lon") * fs, PW = tw + 72;
  const esc = 1 + 0.16 * at + 0.03 * at * Math.sin(a * 6);
  const corCirc = mistura(mistura(CP2.verso, cf, 0.0), "#3fbf6a", fe);
  return (
    <g transform={`scale(${n1(esc * 1000) / 1000})`}>
      {at > 0 && <rect x={-40} y={-38} width={PW + 50} height={76} rx={38} fill={C.amarelo} opacity={0.7 * at} filter="url(#glowP)" />}
      <Massa d={rret(PW / 2 + 4, 0, PW, 52, 26)} cor={mistura("#fff4dc", C.amarelo, at)} sombra={mistura("#e6cfa6", C.amareloS, at)} luz={6} brilho={[PW / 2 - 20, -14, PW * 0.3, 4, 0]} opBrilho={0.6} sw={SW * 0.9} />
      <text x={44 + tw / 2} y={fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={C.linha} opacity={0.55 + 0.45 * Math.max(at, fe)}>{txt}</text>
      <Massa d={circ(0, 0, 34)} cor={corCirc} sombra={mistura(corCirc, C.linha, 0.3)} luz={6} brilho={[-12, -14, 9, 5, -30]} />
      <text x={0} y={16} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={44} fill="#fff" stroke={C.linha} strokeWidth={6} paintOrder="stroke">{num}</text>
      {fe > 0.01 && (
        <g transform={`translate(26 -26) scale(${n1(mola(fe) * 100) / 100})`}>
          <circle r={15} fill="#fff" stroke={C.linha} strokeWidth={SWD} />
          <path d="M-7 0 L-2 6 L8 -6" stroke="#2f9e57" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/* ================================================================== FORNALHINHA */
/**
 * FORNALHINHA "METABOLISMO" — fogareiro de ferro esmaltado (azul-petróleo) barrigudo, pezinhos curtos de garra, chaminé,
 * plaquinha de latão com o rótulo, portinhola de grade com FOGO VIVO dentro (emissivo) e bracinhos de luva.
 * Pés na origem; altura ≈ 330 com chaminé (corpo 220 × 240). Rosto em (0, −165) com `expr olhar pisca boca`.
 * `fogo` 0…1 intensidade (0 = brasinha); `esforco` 0…1 treme, sua, bochecha vermelha, bracinhos fazem força, bufa vapor.
 */
export const Fornalhinha: React.FC<{
  fogo?: number; esforco?: number; a?: number; expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; rotulo?: string; bracos?: boolean; sombra?: boolean;
}> = ({ fogo = 1, esforco = 0, a = 0, expr = "determinado", olhar = [0, 0], pisca = 0, boca = 0, rotulo = "METABOLISMO", bracos = true, sombra = true }) => {
  const f = c01(fogo), e = c01(esforco);
  const tx = Math.sin(a * 52) * 2.6 * e, sy = 1 + (0.012 + 0.03 * e) * Math.sin(a * (2.4 + e * 7));
  const corpo = caminho([[-62, -214], [-98, -176], [-110, -120], [-96, -58], [-64, -30], [64, -30], [96, -58], [110, -120], [98, -176], [62, -214]], true);
  const fsR = 17, wR = Math.max(150, largTexto(rotulo, "mon") * fsR + 30);
  const chama = (k: number, x: number, fase: number) => {
    const h = (6 + 48 * f) * k * (1 + 0.15 * Math.sin(a * 11 + fase)), w = (6 + 10 * Math.min(1, f * 2)) * k;
    return `M${x - w} 0 C${x - w} ${-h * 0.4} ${x - w * 0.3} ${-h * 0.6} ${x + Math.sin(a * 7 + fase) * 4} ${-h} C${x + w * 0.4} ${-h * 0.6} ${x + w} ${-h * 0.4} ${x + w} 0 Z`;
  };
  const braco = (lado: number) => {
    const ombro: Pt = [lado * 100, -128];
    const mao: Pt = e > 0.05 ? [lado * (138 - 10 * e), -150 - 34 * e + Math.sin(a * 30) * 3 * e] : [lado * 128, -86];
    return (
      <g key={lado}>
        <Membro de={ombro} ate={mao} larg={14} cor={CP2.esmalteS} k={0.25} lado={lado * (e > 0.05 ? -1 : 1)} />
        <Mao x={mao[0]} y={mao[1]} ang={e > 0.05 ? -90 : 90} r={15} cor={C.branco} sombra="#e3d7cc" lado={lado} fecha={e > 0.05 ? 1 : 0.4} />
      </g>
    );
  };
  return (
    <g>
      {sombra && <ellipse cx={0} cy={2} rx={110} ry={16} fill="#3a0d1f" opacity={0.22} />}
      <g transform={`translate(${n1(tx)} 0) scale(${n1((2 - sy) * 1000) / 1000} ${n1(sy * 1000) / 1000})`}>
        {/* chaminé */}
        <Massa d={rret(42, -272, 30, 80, 6)} cor="#4b4f61" sombra="#2f3242" luz={5} brilho={[34, -290, 4, 20, 0]} corBrilho="#8b90a6" />
        <Massa d={rret(42, -312, 44, 14, 5)} cor="#4b4f61" sombra="#2f3242" luz={3} brilho={null} />
        <Vapor a={a} x={42} y={-322} cor="#c9c3d6" n={6} alt={120} larg={40} tam={0.45 + 0.2 * f} int={0.35 + 0.5 * f} seed={7} vel={1 + f} />
        {/* pés de garra */}
        {[-1, 1].map((l) => <Massa key={l} d={`M${l * 50} -36 Q${l * 46} -6 ${l * 70} -2 Q${l * 90} 0 ${l * 86} -14 Q${l * 80} -30 ${l * 72} -38 Z`} cor="#4b4f61" sombra="#2f3242" luz={4} brilho={null} />)}
        <Massa d="M-14 -32 Q-12 -6 0 -6 Q12 -6 14 -32 Z" cor="#3a3d4d" sombra="#2f3242" luz={3} brilho={null} sw={SWD} />
        {bracos && [-1, 1].map(braco)}
        {/* corpo */}
        <Massa d={corpo} cor={CP2.esmalte} sombra={CP2.esmalteS} luz={20} brilho={[-58, -170, 26, 40, 20]} corBrilho={CP2.esmalteB} opBrilho={0.6}>
          <ellipse cx={0} cy={-70} rx={90} ry={50} fill={CP2.fogo} opacity={0.18 + 0.22 * f} />
          {[-176, -60].map((y) => <path key={y} d={`M-110 ${y} Q0 ${y + 14} 110 ${y}`} stroke={CP2.esmalteS} strokeWidth={6} fill="none" />)}
        </Massa>
        {/* gola e tampa */}
        <Massa d={rret(0, -220, 140, 22, 9)} cor="#4b4f61" sombra="#2f3242" luz={5} brilho={[-40, -226, 30, 3, 0]} corBrilho="#8b90a6" />
        <Massa d="M-56 -230 A56 30 0 0 1 56 -230 Z" cor={CP2.esmalte} sombra={CP2.esmalteS} luz={6} brilho={[-20, -250, 14, 5, -10]} corBrilho={CP2.esmalteB} />
        <Massa d={circ(0, -262, 9)} cor={CP2.latao} sombra={CP2.lataoS} luz={3} brilho={null} sw={SWD} />
        {/* rosto */}
        <g transform="translate(0 -170)">
          <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={12} dist={2.9} pele={CP2.esmalte} corBochecha={mistura(C.rosaBochecha, C.verm, e * 0.6)} />
        </g>
        {/* plaquinha */}
        <g transform="translate(0 -122)">
          <Massa d={rret(0, 0, wR, 28, 8)} cor={CP2.latao} sombra={CP2.lataoS} luz={4} brilho={[-wR * 0.3, -6, wR * 0.15, 3, 0]} corBrilho={CP2.lataoB} sw={SWD} />
          {[-1, 1].map((l) => <circle key={l} cx={l * (wR / 2 - 9)} cy={0} r={3} fill={CP2.lataoE} />)}
          <text x={0} y={6} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={fsR} fill={C.linha} letterSpacing={1}>{rotulo}</text>
        </g>
        {/* portinhola com fogo */}
        <g transform="translate(0 -72)">
          <path d="M-46 26 L-46 -6 A46 34 0 0 1 46 -6 L46 26 Z" fill="#1d1420" />
          <g>
            <ellipse cx={0} cy={12} rx={44} ry={24} fill={CP2.fogo} opacity={0.15 + 0.75 * f} filter="url(#glowP)" />
            <g transform="translate(0 26)">
              {[[-22, 0.8, 0], [0, 1.15, 1.7], [22, 0.85, 3.1]].map(([x, k, fs], i) => <path key={i} d={chama(k, x, fs)} fill={CP2.fogo} />)}
              {[[-20, 0.5, 0.5], [2, 0.75, 2.2], [20, 0.5, 3.8]].map(([x, k, fs], i) => <path key={i} d={chama(k, x, fs)} fill={CP2.fogoM} />)}
              <path d={chama(0.35, 0, 4)} fill={CP2.fogoB} />
              <ellipse cx={0} cy={-2} rx={40} ry={7} fill={mistura("#5a2a20", "#ff4d1a", 0.35 + 0.65 * f)} />
              {[-24, -8, 10, 26].map((x, i) => <circle key={i} cx={x} cy={-4} r={4.5} fill={mistura("#ff4d1a", CP2.fogoM, 0.5 + 0.5 * Math.sin(a * 5 + i))} />)}
            </g>
          </g>
          {[-27, -9, 9, 27].map((x) => <line key={x} x1={x} y1={-30} x2={x} y2={26} stroke="#4b4f61" strokeWidth={6} />)}
          <path d="M-46 26 L-46 -6 A46 34 0 0 1 46 -6 L46 26 Z" fill="none" stroke="#4b4f61" strokeWidth={9} strokeLinejoin="round" />
          <path d="M-46 26 L-46 -6 A46 34 0 0 1 46 -6 L46 26 Z" fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
          <circle cx={36} cy={8} r={5} fill={CP2.latao} stroke={C.linha} strokeWidth={2.4} />
        </g>
        {/* faíscas que escapam */}
        {f > 0.3 && Array.from({ length: 4 }, (_, i) => {
          const per = 0.9, q = (((a + i * 0.23) / per) % 1 + 1) % 1, x = hE(i + Math.floor((a + i * 0.23) / per) * 7, 3, -30, 30);
          return <circle key={i} cx={n1(x + Math.sin(q * 6 + i) * 8)} cy={n1(-90 - q * 90)} r={n1(3.5 * (1 - q))} fill={CP2.fogoM} opacity={f * (1 - q)} />;
        })}
      </g>
      {/* suor e bufadas */}
      {e > 0.05 && (
        <g opacity={c01(e * 2)}>
          {[[-92, -200, -20], [98, -190, 25], [-104, -150, -35]].map(([x, y, r], i) => {
            const q = (((a * 1.3 + i * 0.37) % 1) + 1) % 1;
            return <Suor key={i} x={x + Math.sign(x) * q * 14} y={y + q * 34} s={0.9 * (1 - q * 0.4)} rot={r} />;
          })}
          <Vapor a={a} x={-120} y={-110} cor="#ffffff" n={4} alt={70} larg={30} tam={0.4} int={e * 0.8} seed={12} vento={-1} vel={2} />
          <Vapor a={a} x={120} y={-110} cor="#ffffff" n={4} alt={70} larg={30} tam={0.4} int={e * 0.8} seed={13} vento={1} vel={2} />
        </g>
      )}
    </g>
  );
};

/* ================================================================== PLACA "PREGUIÇOSO?" */
/**
 * PLACA PENDURADA — tábua de madeira pintada pendurada por duas cordinhas (pregos de latão), texto configurável.
 * Origem = centro da tábua; tábua ≈ (largura do texto + 90) × 130; cordas sobem `corda` (170) até os ganchos.
 * `racha` 0…1 a rachadura desce em zigue-zague e as metades se afastam; `cai` 0…1 as cordas arrebentam e as duas
 * metades despencam girando (cada uma pra um lado). `a` balanço leve.
 */
export const PlacaPergunta: React.FC<{ texto?: string; racha?: number; cai?: number; a?: number; corda?: number; balanca?: number }> = ({ texto = "PREGUIÇOSO?", racha = 0, cai = 0, a = 0, corda = 170, balanca = 1 }) => {
  const idE = useUid("pe"), idD = useUid("pd");
  const fs = 72, W = Math.max(300, largTexto(texto, "lon") * fs + 90), H = 130;
  const rc = c01(racha), cc = c01(cai);
  const rot = Math.sin(a * 1.7) * 2.2 * balanca * (1 - cc);
  const crack: Pt[] = Array.from({ length: 8 }, (_, j) => [(-12 + (j % 2 ? 16 : -10) + hE(j, 4, -6, 6)) * (j === 0 || j === 7 ? 0.5 : 1), -H / 2 - 4 + (j * (H + 8)) / 7]);
  const crackD = "M" + crack.map((p) => `${n1(p[0])} ${n1(p[1])}`).join(" L");
  const Lc = crack.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - crack[i - 1][0], p[1] - crack[i - 1][1]) : 0), 0);
  const sep = c01((rc - 0.6) / 0.4) * 6;
  const tabua = (
    <g>
      <Massa d={rret(0, 0, W, H, 18)} cor={CP2.madeira} sombra={CP2.madeiraS} luz={12} brilho={[-W * 0.3, -H * 0.3, W * 0.18, 8, -3]} corBrilho={CP2.madeiraB} opBrilho={0.6}>
        {[-30, 8, 40].map((y, i) => <path key={i} d={`M${-W / 2} ${y} Q${-W * 0.2} ${y - 6} 0 ${y + 2} T${W / 2} ${y - 3}`} stroke={CP2.madeiraS} strokeWidth={3} fill="none" opacity={0.5} />)}
        <ellipse cx={W * 0.32} cy={-24} rx={12} ry={6} fill="none" stroke={CP2.madeiraS} strokeWidth={3} opacity={0.6} />
      </Massa>
      <text x={4} y={fs * 0.36 + 4} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={C.linha} opacity={0.25}>{texto}</text>
      <text x={0} y={fs * 0.36} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={fs} fill={C.branco} stroke={C.linha} strokeWidth={9} paintOrder="stroke" letterSpacing={2}>{texto}</text>
      {[-1, 1].map((l) => <g key={l}><circle cx={l * W * 0.34} cy={-H / 2 + 16} r={7} fill={CP2.latao} stroke={C.linha} strokeWidth={2.6} /><circle cx={l * W * 0.34 - 2} cy={-H / 2 + 14} r={2.4} fill={CP2.lataoB} /></g>)}
    </g>
  );
  const metade = (lado: number) => {
    const poly = lado < 0 ? [[-W, -H], ...crack, [-W, H]] : [[W, -H], ...crack, [W, H]];
    const q = c01((cc - (lado > 0 ? 0.06 : 0)) / 0.94);
    const dx = lado * (sep + 60 * q), dy = 760 * q * q, r = lado * (lado > 0 ? 38 : 26) * q;
    return (
      <g key={lado} transform={`translate(${n1(dx)} ${n1(dy)}) rotate(${n1(r)} ${lado * W * 0.25} 0)`}>
        <clipPath id={lado < 0 ? idE : idD}><polygon points={poly.map((p) => p.join(",")).join(" ")} /></clipPath>
        <g clipPath={`url(#${lado < 0 ? idE : idD})`}>{tabua}</g>
        {rc > 0.6 && <path d={crackD} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />}
      </g>
    );
  };
  const cordaE: Pt = [-W * 0.34, -H / 2 + 16], cordaD: Pt = [W * 0.34, -H / 2 + 16];
  const recolhe = saida(c01(cc / 0.35));
  const cordaD_ = (p: Pt, lado: number) => {
    const topo: Pt = [lado * W * 0.24, -H / 2 - corda];
    if (cc <= 0) return `M${n1(topo[0])} ${n1(topo[1])} L${n1(p[0])} ${n1(p[1])}`;
    const fim: Pt = [lerp(p[0], topo[0] + lado * 18, recolhe), lerp(p[1], topo[1] + 40, recolhe) + Math.sin(a * 9 + lado) * 10 * (1 - recolhe)];
    return `M${n1(topo[0])} ${n1(topo[1])} Q${n1((topo[0] + fim[0]) / 2 + lado * 30 * recolhe)} ${n1((topo[1] + fim[1]) / 2)} ${n1(fim[0])} ${n1(fim[1])}`;
  };
  return (
    <g transform={`rotate(${n1(rot)} 0 ${-H / 2 - corda})`}>
      {[[cordaE, -1], [cordaD, 1]].map(([p, l]) => (
        <g key={l as number} fill="none" strokeLinecap="round">
          <path d={cordaD_(p as Pt, l as number)} stroke={C.linha} strokeWidth={9} />
          <path d={cordaD_(p as Pt, l as number)} stroke="#e8d2a6" strokeWidth={4} strokeDasharray="6 5" />
          <circle cx={(l as number) * W * 0.24} cy={-H / 2 - corda} r={8} fill={C.metal} stroke={C.linha} strokeWidth={3} />
        </g>
      ))}
      {rc <= 0.6 && cc <= 0 ? (
        <g>
          {tabua}
          {rc > 0 && <path d={crackD} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" strokeDasharray={Lc} strokeDashoffset={n1(Lc * (1 - rc / 0.6))} />}
        </g>
      ) : (
        <g>{metade(-1)}{metade(1)}</g>
      )}
      {rc > 0.05 && rc < 0.9 && cc <= 0 && Array.from({ length: 5 }, (_, i) => {
        const q = c01((rc - 0.05 - i * 0.04) / 0.4);
        return q > 0 && q < 1 && <circle key={i} cx={n1(hE(i, 2, -20, 20) + (i % 2 ? 1 : -1) * 40 * q)} cy={n1(-H / 2 + hE(i, 3, 0, H) + 90 * q * q)} r={4 * (1 - q)} fill={CP2.madeiraS} />;
      })}
    </g>
  );
};

/* ================================================================== SINAL ≠ */
/**
 * SINAL "≠" GIGANTE de vinil vermelho com espessura 3D (extrusão escura atrás). Origem = centro; ≈ 270 × 250.
 * `rot` graus em Y (gira mostrando a lateral), `incl` graus no plano, `tam` escala.
 */
export const SinalDiferente: React.FC<{ rot?: number; incl?: number; tam?: number }> = ({ rot = 0, incl = 0, tam = 1 }) => {
  const sx = Math.max(0.06, Math.abs(Math.cos(rad(rot)))), ex = 18 * Math.sin(rad(rot)) + 7, ey = 13;
  // retângulo arredondado amostrado → girado → achatado em X (traço com espessura constante)
  const peca = (cx: number, cy: number, w: number, h: number, r: number, gira: number) => {
    const pts: Pt[] = [];
    const cant: [number, number, number][] = [[w / 2 - r, -h / 2 + r, -90], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 90], [-w / 2 + r, -h / 2 + r, 180]];
    for (const [qx, qy, g0] of cant) for (let k = 0; k <= 6; k++) { const g = rad(g0 + k * 15); pts.push([qx + Math.cos(g) * r, qy + Math.sin(g) * r]); }
    const c = Math.cos(rad(gira)), s = Math.sin(rad(gira));
    return "M" + pts.map(([x, y]) => `${n1((cx + x * c - y * s) * sx)} ${n1(cy + x * s + y * c)}`).join(" L") + " Z";
  };
  const pecas = [peca(0, -48, 250, 52, 26, 0), peca(0, 48, 250, 52, 26, 0), peca(0, 0, 58, 270, 29, 24)];
  const brilhos: [number, number, number, number, number][] = [[-70 * sx, -60, 46 * sx, 6, 0], [-70 * sx, 36, 46 * sx, 6, 0], [-30 * sx, -86, 6, 30, 24]];
  return (
    <g transform={`rotate(${incl}) scale(${tam})`}>
      {/* extrusão (lateral escura) */}
      {[1, 0.84, 0.67, 0.5, 0.33, 0.17].map((k, i) => (
        <g key={i} transform={`translate(${n1(ex * k)} ${n1(ey * k)})`} fill={CP2.vermelhoE} stroke={i === 0 ? C.linha : "none"} strokeWidth={SW} strokeLinejoin="round">
          {pecas.map((d, j) => <path key={j} d={d} />)}
        </g>
      ))}
      {pecas.map((d, j) => <Massa key={j} d={d} cor={CP2.vermelho} sombra={CP2.vermelhoS} luz={10} brilho={brilhos[j]} corBrilho={CP2.vermelhoB} opBrilho={0.8} />)}
    </g>
  );
};

/* ================================================================== REDE (hammock) */
/** posição do quadril de quem deita na rede (coordenadas da Rede), acompanhando o balanço */
export const redeAncora = (balanca = 1, a = 0): Pt => {
  const th = balanca * Math.sin(a * 1.6);
  return [n1(th * 22), n1(96 + Math.abs(th) * 4)];
};

/**
 * REDE listrada (amarelo/vermelho/verde/azul) entre dois GANCHOS de parede, com franjinhas.
 * Origem = ponto médio entre os ganchos (ganchos em x = ±w/2, y = 0). Largura `w` (460), cai até ≈ +200.
 * Corpo deitado: quadril em `redeAncora(balanca, a)` ≈ (0, 96). Para pôr o corpo DENTRO: desenhe `parte="fundo"`,
 * depois o personagem, depois `parte="frente"` (a borda da frente e a barriga da rede cobrem o corpo).
 * `balanca` 0…1 amplitude do balanço (com `a`).
 */
export const Rede: React.FC<{ balanca?: number; a?: number; w?: number; parte?: "tudo" | "fundo" | "frente" }> = ({ balanca = 1, a = 0, w = 460, parte = "tudo" }) => {
  const th = balanca * Math.sin(a * 1.6), dx = th * 22, dy = Math.abs(th) * 4, rr = th * 3;
  const hx = w / 2, ex = hx - 78;
  const EL: Pt = [-ex, 22], ER: Pt = [ex, 22];
  const q = (cy: number) => `M${EL[0]} ${EL[1]} Q0 ${cy} ${ER[0]} ${ER[1]}`;
  const ponto = (cy: number, u: number): Pt => { const t = u; return [(1 - t) * (1 - t) * EL[0] + t * t * ER[0], (1 - t) * (1 - t) * EL[1] + 2 * t * (1 - t) * cy + t * t * ER[1]]; };
  const faixa = (c0: number, c1: number) => `M${EL[0]} ${EL[1]} Q0 ${c0} ${ER[0]} ${ER[1]} Q0 ${c1} ${EL[0]} ${EL[1]} Z`;
  const cores = ["#ffc93c", "#ff5a4f", "#46b86a", "#3f8fe0", "#ffc93c", "#ff5a4f", "#46b86a"];
  const TRAS = 70, FRENTE = 220, BAIXO = 330;
  const listras = (c0: number, c1: number, esc: number) => cores.map((cor, i) => {
    const a0 = lerp(c0, c1, i / cores.length), a1 = lerp(c0, c1, (i + 1) / cores.length);
    return <path key={i} d={faixa(a0, a1)} fill={esc ? mistura(cor, C.linha, esc) : cor} />;
  });
  const transf = `translate(${n1(dx)} ${n1(dy)}) rotate(${n1(rr)})`;
  // pontas nas cordas (depois do balanço)
  const rodar = (p: Pt): Pt => { const c = Math.cos(rad(rr)), s = Math.sin(rad(rr)); return [p[0] * c - p[1] * s + dx, p[0] * s + p[1] * c + dy]; };
  const pL = rodar(EL), pR = rodar(ER);
  const fundo = (
    <g>
      {/* ganchos */}
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * hx} 0)`}>
          <Massa d={rret(l * 14, -20, 26, 56, 8)} cor={C.metal} sombra={C.metalS} luz={4} brilho={null} sw={SWD} />
          <circle cx={l * 14} cy={-36} r={3} fill={C.metalS} /><circle cx={l * 14} cy={-4} r={3} fill={C.metalS} />
          <path d={`M${l * 14} -10 Q${-l * 16} -10 ${-l * 12} 8 Q${-l * 6} 18 0 8`} fill="none" stroke={C.linha} strokeWidth={13} strokeLinecap="round" />
          <path d={`M${l * 14} -10 Q${-l * 16} -10 ${-l * 12} 8 Q${-l * 6} 18 0 8`} fill="none" stroke={C.metal} strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {/* cordas em leque */}
      {[[-1, pL], [1, pR]].map(([l, p]) => (
        <g key={l as number} fill="none" strokeLinecap="round">
          {[-14, -7, 0, 7, 14].map((o) => <path key={o} d={`M${(l as number) * hx} 6 L${n1((p as Pt)[0])} ${n1((p as Pt)[1] + o)}`} stroke={C.linha} strokeWidth={6} />)}
          {[-14, -7, 0, 7, 14].map((o) => <path key={"c" + o} d={`M${(l as number) * hx} 6 L${n1((p as Pt)[0])} ${n1((p as Pt)[1] + o)}`} stroke="#f1dfb8" strokeWidth={2.6} />)}
        </g>
      ))}
      <g transform={transf}>
        {/* parte de dentro (tecido visto por dentro, mais escuro) */}
        {listras(TRAS, FRENTE, 0.22)}
        <path d={faixa(TRAS, FRENTE)} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
        <path d={q(TRAS)} fill="none" stroke={C.linha} strokeWidth={SW} />
        <path d={`M${-ex + 40} ${48} Q0 ${TRAS + 10} ${ex - 40} 48`} fill="none" stroke="#fff" strokeWidth={4} opacity={0.35} strokeLinecap="round" />
      </g>
    </g>
  );
  const frente = (
    <g transform={transf}>
      {listras(FRENTE, BAIXO, 0)}
      <path d={faixa(FRENTE, BAIXO)} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <path d={q(FRENTE)} fill="none" stroke={C.linha} strokeWidth={20} strokeLinecap="round" />
      <path d={q(FRENTE)} fill="none" stroke="#fff4dc" strokeWidth={11} strokeLinecap="round" />
      <path d={q(FRENTE)} fill="none" stroke="#e6c99a" strokeWidth={3} strokeDasharray="4 7" strokeLinecap="round" />
      <path d={`M${-ex * 0.6} 150 Q0 ${FRENTE + 40} ${ex * 0.6} 150`} fill="none" stroke="#fff" strokeWidth={5} opacity={0.4} strokeLinecap="round" />
      {/* franjas na barriga */}
      {Array.from({ length: 13 }, (_, i) => {
        const u = 0.12 + (i / 12) * 0.76, p = ponto(BAIXO, u), L = 26 + 6 * Math.sin(i * 1.3), sw = Math.sin(a * 2.4 + i * 0.5) * 4 * (0.4 + balanca);
        return (
          <g key={i} strokeLinecap="round">
            <path d={`M${n1(p[0])} ${n1(p[1] - 2)} q${n1(sw * 0.5)} ${n1(L * 0.5)} ${n1(sw)} ${n1(L)}`} stroke={C.linha} strokeWidth={7} fill="none" />
            <path d={`M${n1(p[0])} ${n1(p[1] - 2)} q${n1(sw * 0.5)} ${n1(L * 0.5)} ${n1(sw)} ${n1(L)}`} stroke={cores[i % 4]} strokeWidth={3} fill="none" />
            <circle cx={n1(p[0] + sw)} cy={n1(p[1] + L + 3)} r={4.5} fill={cores[(i + 1) % 4]} stroke={C.linha} strokeWidth={2.4} />
          </g>
        );
      })}
      {/* amarrações nas pontas */}
      {[EL, ER].map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={12} ry={18} fill="#f1dfb8" stroke={C.linha} strokeWidth={SWD} />)}
    </g>
  );
  return <g>{parte !== "frente" && fundo}{parte !== "fundo" && frente}</g>;
};

/* ================================================================== MEDIDOR DE KCAL */
/** dígito de odômetro rolando: valor contínuo v (o dígito das unidades rola sempre; os outros só na virada) */
const Odometro: React.FC<{ v: number; casas: number; w: number; h: number; x: number; y: number; cor?: string; fundo?: string }> = ({ v, casas, w, h, x, y, cor = C.linha, fundo = "#fffaf0" }) => {
  const id = useUid("od");
  const dw = w / casas;
  return (
    <g transform={`translate(${x} ${y})`}>
      <clipPath id={id}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} /></clipPath>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill={fundo} />
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: casas }, (_, i) => {
          const pos = casas - 1 - i, p10 = Math.pow(10, pos);
          const base = Math.floor(v / p10) % 10;
          const fr = pos === 0 ? v - Math.floor(v) : c01(((v / Math.pow(10, pos - 1)) % 10) - 9);
          const cx = -w / 2 + dw * (i + 0.5);
          return (
            <g key={i}>
              {i % 2 === 1 && <rect x={cx - dw / 2} y={-h / 2} width={dw} height={h} fill="#000" opacity={0.05} />}
              {[0, 1].map((k) => (
                <text key={k} x={cx} y={n1(h * 0.33 + (k - fr) * h)} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={h * 0.82} fill={cor}>{(base + k) % 10}</text>
              ))}
            </g>
          );
        })}
        <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.3} fill="#000" opacity={0.12} />
        <rect x={-w / 2} y={h * 0.25} width={w} height={h * 0.25} fill="#000" opacity={0.1} />
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={5} fill="none" stroke={C.linha} strokeWidth={SWD} />
    </g>
  );
};

/**
 * MEDIDOR DE KCAL — manômetro de cobre: mostrador creme com escala (zona vermelha no fim), ponteiro, ícone de chama
 * (emissivo) e ROLINHO numérico (odômetro de 4 dígitos) + "kcal"; valvulinha no topo que solta vapor quando `gira` > 0,8.
 * Origem = centro do mostrador; Ø ≈ 210 (+ cano embaixo até +140). `gira` 0…1 posição do ponteiro (tremidinha com `a`);
 * `valor` número do rolinho (contínuo: o último dígito rola).
 */
export const MedidorKcal: React.FC<{ gira?: number; valor?: number; a?: number; cano?: boolean }> = ({ gira = 0, valor = 0, a = 0, cano = true }) => {
  const g = c01(gira), ang = -135 + 270 * g + Math.sin(a * 23) * 1.6 * (0.3 + g);
  return (
    <g>
      {cano && (
        <g>
          <Massa d={rret(0, 118, 26, 52, 5)} cor={CP2.cobre} sombra={CP2.cobreS} luz={4} brilho={[-5, 110, 3, 16, 0]} corBrilho={CP2.cobreB} sw={SWD} />
          <Massa d={rret(0, 146, 46, 16, 5)} cor={CP2.cobre} sombra={CP2.cobreS} luz={3} brilho={null} sw={SWD} />
        </g>
      )}
      {/* valvulinha */}
      <Massa d={rret(0, -108, 22, 22, 4)} cor={CP2.cobre} sombra={CP2.cobreS} luz={3} brilho={null} sw={SWD} />
      <Massa d={rret(0, -124, 40, 12, 5)} cor={CP2.cobre} sombra={CP2.cobreS} luz={3} brilho={null} sw={SWD} />
      <Vapor a={a} x={0} y={-130} cor="#ffffff" n={5} alt={90} larg={30} tam={0.45} int={c01((g - 0.8) / 0.15)} seed={4} vel={2} />
      <Massa d={circ(0, 0, 104)} cor={CP2.cobre} sombra={CP2.cobreS} luz={12} brilho={[-46, -56, 30, 12, -40]} corBrilho={CP2.cobreB} opBrilho={0.7} />
      {Array.from({ length: 8 }, (_, i) => { const gg = rad(i * 45 + 22.5); return <circle key={i} cx={n1(Math.cos(gg) * 94)} cy={n1(Math.sin(gg) * 94)} r={3.6} fill={CP2.cobreS} />; })}
      <circle r={84} fill="#fffaf0" stroke={C.linha} strokeWidth={SW} />
      {/* zona vermelha */}
      <path d={`M${n1(Math.cos(rad(-135 + 270 * 0.78 - 90)) * 72)} ${n1(Math.sin(rad(-135 + 270 * 0.78 - 90)) * 72)} A72 72 0 0 1 ${n1(Math.cos(rad(135 - 90)) * 72)} ${n1(Math.sin(rad(135 - 90)) * 72)}`} fill="none" stroke={C.verm} strokeWidth={10} opacity={0.85} />
      {Array.from({ length: 28 }, (_, i) => {
        const gg = rad(-135 + (270 * i) / 27 - 90), mai = i % 3 === 0;
        return <line key={i} x1={n1(Math.cos(gg) * 78)} y1={n1(Math.sin(gg) * 78)} x2={n1(Math.cos(gg) * (mai ? 62 : 69))} y2={n1(Math.sin(gg) * (mai ? 62 : 69))} stroke={C.linha} strokeWidth={mai ? 4 : 2.4} strokeLinecap="round" />;
      })}
      <g transform="translate(0 -30)"><IconeChama a={a} tam={0.3} /></g>
      <Odometro v={valor} casas={4} w={92} h={30} x={0} y={34} />
      <text x={0} y={68} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linhaLonge}>kcal</text>
      {/* ponteiro */}
      <g transform={`rotate(${n1(ang)})`}>
        <path d="M-6 10 L0 -70 L6 10 Z" fill={C.verm} stroke={C.linha} strokeWidth={3} strokeLinejoin="round" />
      </g>
      <circle r={11} fill={CP2.cobre} stroke={C.linha} strokeWidth={SWD} />
      <circle cx={-3} cy={-3} r={3.4} fill={CP2.cobreB} />
      {/* vidro */}
      <path d="M-62 -40 A74 74 0 0 1 -20 -72" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

export { clarear, mistura, fita };
