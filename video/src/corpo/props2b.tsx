// CORPO EM GUERRA · EP. 02 — OBJETOS NOVOS (parte 2 de 2; parte 1 em props2.tsx). Mesmo contrato: vinil (Massa +
// C.linha), emissivo só em LED/tela/brilho, tudo função dos parâmetros 0…1 e de `a`.
//
// PEÇAS DESTE ARQUIVO (origem · tamanho em escala 1 · parâmetros):
//  Tanque          base no chão (0,0)        · 230 × 345 (× tam)     · nivel ponteiro tampa transborda suga a tam rosto expr rotulo cor
//  PratoDespeja    bico do prato (por onde escorre) · prato 240, jorro até +queda · despeja a queda
//  BalancaPrato    base no chão (0,0)        · 210 × ~205 (× tam)    · afunda tam a + children (prato) · balancaPratoTopo()
//  FitaAltura      chão, centro (0,0)        · larg 150 × alt 560    · sobe marcas pxPorMetro
//  BalancaBanheiro chão, centro (0,0)        · 340 × 95 (3/4)        · texto pisca abre a · pés em (±58, −42)
//  BalaoAgua       centro do balão           · Ø 140 (+ nó até +92)  · enche flutua estoura a + Rosto
//  Planta          meio do rolo de cima      · 560 × 750             · abre pontos a
//  RiscoCaneta     centro da palavra         · largura w             · prog
//  Selo            centro                    · Ø 260                 · icone texto texto2 bate cor cor2 a
//  Halter          meio da pegada            · 300 × 124             · cor
//  Celular         centro                    · 150 × 290             · tela gira deitado brilho · CEL_TELA
//  ControleRemoto  centro                    · 74 × 230              · aperta a
//  Almofada        centro                    · 210 × 175             · amassa cor a
//  NuvemChuva      centro da nuvem           · 170 × 100 (+ chuva até +190) · chove sopra a expr
//  LetreiroLED     centro do painel          · (6·14·nº letras + 70) × 170 · texto aceso a cor rola
//  BalaoRonco      boca da fonte do som      · balão até (300, −260) · a t texto tam
import React from "react";
import { C, Expr, FONTE, Massa, Pt, Risco, Rosto, SW, SWD, c01, entrada, lerp, mola, saida, suave, useUid } from "./base";
import { Nuvem, TextoGrosso, Vapor, bolota, caminho, circ, clarear, estrelaFofa, fita, h01, hE, largTexto, mistura } from "./fx";
import { CP2, Icone, TipoIcone, elip, n1, rad, rret } from "./props2";

/* ================================================================== TANQUE */
/**
 * TANQUE DE COMBUSTÍVEL fofo (galão arredondado de pezinhos de borracha) com o rosto do dono.
 * Origem = base no chão; 230 × 345 em tam = 1 (tam escala tudo: dele ≈ 1,2, dela ≈ 0,85).
 * JANELA de nível vertical (à direita) com líquido ÂMBAR e ondinha (`nivel` 0…1, `a`); MEDIDOR de ponteiro no topo
 * (`ponteiro` 0 = E … 1 = F); BOCAL com tampa (`tampa` 0…1 abre); `transborda` 0…1 gotinha escorre do bocal;
 * `suga` 0…1 bolhas DESCENDO na janela (gastando energia). Rosto em (−42, −178): `rosto` (ReactNode; null = sem rosto)
 * ou Rosto padrão com `expr olhar pisca boca`. `rotulo` plaquinha (ex.: "ELE"). `cor` cor do tanque.
 */
export const TANQUE_ROSTO: Pt = [-42, -178];
export const TANQUE_BOCAL: Pt = [-62, -318];
export const Tanque: React.FC<{
  nivel?: number; ponteiro?: number; tampa?: number; transborda?: number; suga?: number; a?: number; tam?: number;
  rosto?: React.ReactNode | null; expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; rotulo?: string; cor?: string; sombra?: boolean;
}> = ({ nivel = 0.5, ponteiro, tampa = 0, transborda = 0, suga = 0, a = 0, tam = 1, rosto, expr = "neutro", olhar = [0, 0], pisca = 0, boca = 0, rotulo, cor = "#3f9fae", sombra = true }) => {
  const id = useUid("tq");
  const corS = mistura(cor, C.linha, 0.32), corB = clarear(cor, 0.55);
  const nv = c01(nivel), pt = ponteiro ?? nv;
  const JX = 64, JT = -244, JB = -48, JH = JB - JT, JW = 44;
  const yL = JB - nv * JH;
  const onda = (y0: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 10; i++) { const x = JX - JW / 2 - 4 + (i * (JW + 8)) / 10; pts.push(`${n1(x)} ${n1(y0 + Math.sin(i * 1.1 + a * 5) * 3.2 + Math.sin(a * 2.3) * 1.5)}`); }
    return `M${pts.join(" L")} L${JX + JW / 2 + 4} ${JB + 10} L${JX - JW / 2 - 4} ${JB + 10} Z`;
  };
  const tp = c01(tampa), tb = c01(transborda);
  const angP = -62 + 124 * c01(pt) + Math.sin(a * 17) * 1.2;
  return (
    <g transform={`scale(${tam})`}>
      {sombra && <ellipse cx={0} cy={2} rx={120} ry={16} fill="#3a0d1f" opacity={0.22} />}
      {/* pezinhos */}
      {[-1, 1].map((l) => <Massa key={l} d={rret(l * 62, -8, 64, 20, 10)} cor={C.borracha} sombra={C.borrachaS} luz={4} brilho={null} />)}
      {/* bocal + tampa */}
      <Massa d={rret(-62, -290, 42, 34, 6)} cor={C.metal} sombra={C.metalS} luz={5} brilho={[-72, -296, 4, 10, 0]} corBrilho={C.metalB} />
      <path d={`M-86 -300 Q${n1(-104 - 10 * tp)} ${n1(-286 + 6 * tp)} -100 -272`} fill="none" stroke={C.linha} strokeWidth={3} opacity={c01(tp * 3)} />
      <g transform={`rotate(${n1(-125 * saida(tp))} -88 -304)`}>
        <Massa d={rret(-62, -312, 56, 20, 8)} cor={C.amarelo} sombra={C.amareloS} luz={4} brilho={[-74, -318, 10, 3, 0]} corBrilho={C.amareloB} />
        {[-80, -71, -62, -53, -44].map((x) => <line key={x} x1={x} y1={-318} x2={x} y2={-306} stroke={C.amareloS} strokeWidth={2.4} />)}
      </g>
      {tp > 0.3 && <ellipse cx={-62} cy={-306} rx={17} ry={5} fill={C.linha} opacity={c01((tp - 0.3) / 0.3)} />}
      {/* medidor no topo */}
      <Massa d={rret(36, -284, 16, 26, 4)} cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
      <g transform="translate(36 -318)">
        <Massa d="M-40 8 A40 40 0 0 1 40 8 Z" cor={C.metal} sombra={C.metalS} luz={5} brilho={[-16, -22, 10, 4, -20]} corBrilho={C.metalB} />
        <path d="M-32 4 A32 32 0 0 1 32 4 Z" fill="#fffaf0" stroke={C.linha} strokeWidth={3} />
        <path d="M-25 -3 A26 26 0 0 1 -12 -20" fill="none" stroke={C.verm} strokeWidth={6} />
        <path d="M12 -20 A26 26 0 0 1 25 -3" fill="none" stroke="#3fbf6a" strokeWidth={6} />
        <text x={-20} y={2} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill={C.verm}>E</text>
        <text x={20} y={2} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11} fill="#2f9e57">F</text>
        <g transform={`translate(0 4) rotate(${n1(angP)})`}><path d="M-3 0 L0 -27 L3 0 Z" fill={C.linha} stroke={C.linha} strokeWidth={2} strokeLinejoin="round" /></g>
        <circle cx={0} cy={4} r={5} fill={C.linha} />
      </g>
      {/* corpo */}
      <Massa d={rret(0, -146, 230, 264, 52)} cor={cor} sombra={corS} luz={20} brilho={[-70, -238, 30, 16, -25]} corBrilho={corB} opBrilho={0.6}>
        {[-246, -52].map((y) => <g key={y}><rect x={-120} y={y - 7} width={240} height={14} fill={corS} opacity={0.55} /><line x1={-120} y1={y - 8} x2={120} y2={y - 8} stroke={corB} strokeWidth={2.4} opacity={0.6} /></g>)}
        {[-96, -60, -24].map((x) => <circle key={x} cx={x} cy={-52} r={3.4} fill={corB} />)}
      </Massa>
      {/* janela de nível */}
      <Massa d={rret(JX, (JT + JB) / 2, JW + 18, JH + 18, (JW + 18) / 2)} cor={C.metal} sombra={C.metalS} luz={5} brilho={[JX - 10, JT + 20, 4, 24, 0]} corBrilho={C.metalB} sw={SWD * 1.2} />
      <clipPath id={id}><path d={rret(JX, (JT + JB) / 2, JW, JH, JW / 2)} /></clipPath>
      <path d={rret(JX, (JT + JB) / 2, JW, JH, JW / 2)} fill="#2b2230" />
      <g clipPath={`url(#${id})`}>
        {nv > 0.005 && (
          <g>
            <path d={onda(yL)} fill={CP2.ambarS} />
            <path d={onda(yL + 4)} fill={CP2.ambar} />
            <path d={`M${JX - JW / 2} ${n1(yL + 2)} L${JX + JW / 2} ${n1(yL + 2)}`} stroke={CP2.ambarB} strokeWidth={3} opacity={0.9} />
            {Array.from({ length: 5 }, (_, i) => {
              const per = 1.3, q = (((a + i * 0.27) / per) % 1 + 1) % 1, desce = c01(suga) > 0.05;
              const y = desce ? lerp(yL + 10, JB, q) : lerp(JB, yL + 6, q), x = JX + hE(i, 7, -14, 14) + Math.sin(a * 4 + i) * 3;
              return y > yL + 4 && <circle key={i} cx={n1(x)} cy={n1(y)} r={desce ? 4.5 : 2.6} fill="none" stroke={CP2.ambarB} strokeWidth={2} opacity={desce ? c01(suga) : 0.7} />;
            })}
          </g>
        )}
        <rect x={JX - JW / 2 + 6} y={JT + 10} width={7} height={JH - 30} rx={3.5} fill="#fff" opacity={0.45} />
      </g>
      {[0.25, 0.5, 0.75].map((u) => <line key={u} x1={JX - JW / 2 - 9} y1={n1(JB - u * JH)} x2={JX - JW / 2 + 2} y2={n1(JB - u * JH)} stroke={C.linha} strokeWidth={3} strokeLinecap="round" />)}
      {/* rosto */}
      {rosto !== null && (
        <g transform={`translate(${TANQUE_ROSTO[0]} ${TANQUE_ROSTO[1]})`}>
          {rosto ?? <Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={13} dist={2.7} pele={cor} />}
        </g>
      )}
      {rotulo && (
        <g transform="translate(-42 -96)">
          <Massa d={rret(0, 0, Math.max(70, largTexto(rotulo, "lon") * 30 + 26), 36, 10)} cor="#fff4dc" sombra="#e3cfa8" luz={4} brilho={null} sw={SWD} />
          <text x={0} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={30} fill={C.linha}>{rotulo}</text>
        </g>
      )}
      {/* transborda */}
      {tb > 0.01 && (
        <g>
          <ellipse cx={-62} cy={-307} rx={n1(20 * c01(tb * 3))} ry={n1(6 * c01(tb * 3))} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.6} />
          {tb > 0.2 && (() => {
            const L = 150 * saida(c01((tb - 0.2) / 0.8)), x0 = -88;
            const pts: Pt[] = [[x0 + 8, -306], [x0, -292], [x0 - 3, -276 + L * 0.4], [x0 - 2, -276 + L]];
            return (
              <g>
                <path d={fita(pts, (u) => lerp(10, 8, u))} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.8} />
                <circle cx={x0 - 2} cy={n1(-270 + L)} r={8} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.8} />
                <circle cx={x0 - 4} cy={n1(-273 + L)} r={2.4} fill={CP2.ambarB} />
              </g>
            );
          })()}
        </g>
      )}
    </g>
  );
};

/* ================================================================== PRATO QUE DESPEJA */
/**
 * PRATO DESPEJANDO — o prato tomba pelo bico e a comida (arroz, feijão, bife) DERRETE em líquido âmbar que escorre num
 * jorro gordinho até `queda` px abaixo. Origem = bico do prato (ponto de onde o líquido sai) → posicione em cima do bocal.
 * Prato Ø 240 (fica à esquerda do bico). `despeja` 0…1: tomba (0→0,3), derrete (0,1→0,45), jorro desce (0,25→0,4),
 * esvazia e o jorro termina pingando (0,8→1). `a` ondula o jorro.
 */
export const PratoDespeja: React.FC<{ despeja?: number; a?: number; queda?: number; seed?: number }> = ({ despeja = 0, a = 0, queda = 240, seed = 3 }) => {
  const d = c01(despeja);
  const ang = 62 * suave(c01(d / 0.3));
  const derrete = suave(c01((d - 0.1) / 0.35));
  const resta = 1 - suave(c01((d - 0.3) / 0.55));
  const cab = queda * saida(c01((d - 0.22) / 0.16));
  const cauda = queda * entrada(c01((d - 0.82) / 0.18));
  const corA = (c: string) => mistura(c, CP2.ambar, derrete);
  const RX = 120, RY = 34;
  const jorro = cab - cauda > 4 && (() => {
    const N = 7, pts: Pt[] = Array.from({ length: N }, (_, i) => { const y = lerp(cauda, cab, i / (N - 1)); return [Math.sin(y * 0.03 - a * 9) * 4 * (i / N) + 2, y]; });
    return (
      <g>
        <path d={fita(pts, (u) => lerp(26, 15, u) * (cauda > 0 ? 0.7 : 1))} fill={CP2.ambar} stroke={C.linha} strokeWidth={SW * 0.8} strokeLinejoin="round" />
        <path d={`M${n1(pts[0][0] - 5)} ${n1(cauda + 6)} L${n1(pts[N - 1][0] - 3)} ${n1(cab - 8)}`} stroke={CP2.ambarB} strokeWidth={4} strokeLinecap="round" opacity={0.8} />
        {cauda <= 0 && <ellipse cx={n1(pts[N - 1][0])} cy={n1(cab)} rx={11} ry={14} fill={CP2.ambar} stroke={C.linha} strokeWidth={SW * 0.8} />}
      </g>
    );
  })();
  const pingos = d > 0.85 && Array.from({ length: 3 }, (_, i) => {
    const q = c01((d - 0.85 - i * 0.04) / 0.12);
    return q > 0 && q < 1 && <ellipse key={i} cx={2} cy={n1(cauda + 20 + q * (queda - cauda))} rx={6} ry={8} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.6} />;
  });
  return (
    <g>
      {jorro}
      {pingos}
      <g transform={`rotate(${n1(ang)})`}>
        {/* prato de perfil 3/4 (centro em −RX) */}
        <path d={`M${-RX * 2 + 30} ${RY * 0.4} Q${-RX} ${RY * 1.6} -30 ${RY * 0.4} Z`} fill={CP2.pratoS} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
        <Massa d={elip(-RX, 0, RX, RY)} cor={CP2.prato} sombra={CP2.pratoS} luz={7} brilho={[-RX * 1.5, -RY * 0.4, 24, 6, -5]} opBrilho={0.9} />
        <ellipse cx={-RX} cy={2} rx={RX * 0.72} ry={RY * 0.6} fill={CP2.pratoFundo} stroke={CP2.pratoS} strokeWidth={3} />
        {resta > 0.02 && (
          <g transform={`translate(${-RX} 6) scale(${n1(lerp(0.6, 1, resta) * 100) / 100} ${n1(resta * 100) / 100}) translate(${RX} -6)`}>
            <Massa d={caminho([[-200, 6], [-190, -40], [-150, -70], [-110, -66], [-84, -40], [-80, 6], [-140, 18]])} cor={corA(CP2.arroz)} sombra={corA(CP2.arrozS)} luz={8} brilho={[-170, -46, 16, 8, -25]} corBrilho={derrete > 0.5 ? CP2.ambarB : "#fff"} />
            <Massa d={caminho([[-92, 6], [-88, -30], [-60, -44], [-36, -30], [-30, 6], [-60, 16]])} cor={corA(CP2.feijao)} sombra={corA(CP2.feijaoS)} luz={6} brilho={null} />
            <Massa d={bolota(-128, -12, 40, 9, 0.1, seed, 0, 18)} cor={corA(CP2.bife)} sombra={corA(CP2.bifeS)} luz={5} brilho={[-140, -22, 12, 4, -8]} corBrilho={corA(CP2.bifeB)} />
            {derrete > 0.2 && [[-180, -20], [-150, -40], [-100, -10], [-60, -20]].map(([x, y], i) => (
              <path key={i} d={`M${x - 8} ${y} q8 ${10 + 14 * derrete} 16 0`} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.4} opacity={derrete} />
            ))}
          </g>
        )}
        {/* poça âmbar escorrendo até o bico */}
        {derrete > 0.05 && resta < 0.98 && <path d={`M${-RX * 1.4} ${4} Q${-RX * 0.7} ${-6} -6 -2 Q-2 6 -10 8 Q${-RX * 0.8} ${14} ${-RX * 1.4} ${4} Z`} fill={CP2.ambar} stroke={C.linha} strokeWidth={2.8} opacity={c01(derrete * 2) * c01((1 - d) * 6)} />}
      </g>
    </g>
  );
};

/* ================================================================== BALANÇA DE PRATO */
/** y (coordenadas da balança, antes do tam) do topo do pratinho, onde apoiar o prato */
export const balancaPratoTopo = (afunda = 0, tam = 1) => (-124 - 66 * (1 - 0.84 * c01(afunda)) - 18) * tam;
/**
 * BALANÇA DE COZINHA DE MOLA — caixa verde-menta com mostrador de ponteiro, MOLA aparente e pratinho em cima.
 * Origem = base no chão; 210 × ~205 em tam = 1 (`tam` 1,25 = grande dele; 0,85 = pequena dela).
 * `afunda` 0…1: o pratinho desce, a mola comprime e o ponteiro gira (até 320°). `children` = o que vai em cima
 * (ex.: <PratoCheio/> escalado) — já posicionado no topo do pratinho. `a` tremidinha do ponteiro.
 */
export const BalancaPrato: React.FC<{ afunda?: number; tam?: number; a?: number; cor?: string; children?: React.ReactNode }> = ({ afunda = 0, tam = 1, a = 0, cor = "#7fd6c2", children }) => {
  const f = c01(afunda);
  const Hs = 66 * (1 - 0.84 * f), y0 = -124, yT = y0 - Hs;
  const corS = mistura(cor, C.linha, 0.3), corB = clarear(cor, 0.55);
  const voltas = 6, mola = Array.from({ length: voltas * 2 + 1 }, (_, i) => [i % 2 ? 22 : -22, y0 - (i * Hs) / (voltas * 2)] as Pt);
  const molaD = "M" + mola.map((p) => `${n1(p[0])} ${n1(p[1])}`).join(" L");
  const ang = f * 320 + Math.sin(a * 21) * 1.5 * f;
  return (
    <g transform={`scale(${tam})`}>
      <ellipse cx={0} cy={2} rx={112} ry={14} fill="#3a0d1f" opacity={0.2} />
      {/* mola */}
      <path d={molaD} fill="none" stroke={C.linha} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
      <path d={molaD} fill="none" stroke={C.metal} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      <path d={molaD} fill="none" stroke={C.metalB} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" opacity={0.7} transform="translate(-1.5 -1.5)" />
      {/* base */}
      {[-1, 1].map((l) => <Massa key={l} d={rret(l * 72, -6, 34, 14, 6)} cor={C.borracha} sombra={C.borrachaS} luz={3} brilho={null} sw={SWD} />)}
      <Massa d={rret(0, -64, 210, 124, 32)} cor={cor} sombra={corS} luz={14} brilho={[-60, -104, 30, 8, -10]} corBrilho={corB} opBrilho={0.7} />
      <Massa d={rret(0, y0 + 2, 70, 14, 6)} cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
      {/* mostrador */}
      <g transform="translate(0 -60)">
        <circle r={46} fill={C.metal} stroke={C.linha} strokeWidth={SW} />
        <circle r={37} fill="#fffaf0" stroke={C.linha} strokeWidth={3} />
        {Array.from({ length: 16 }, (_, i) => { const g = rad(i * 22.5 - 90); return <line key={i} x1={n1(Math.cos(g) * 33)} y1={n1(Math.sin(g) * 33)} x2={n1(Math.cos(g) * (i % 4 ? 28 : 24))} y2={n1(Math.sin(g) * (i % 4 ? 28 : 24))} stroke={C.linha} strokeWidth={i % 4 ? 2 : 3.4} strokeLinecap="round" />; })}
        <path d={`M${n1(Math.cos(rad(200)) * 30)} ${n1(Math.sin(rad(200)) * 30)} A30 30 0 0 1 ${n1(Math.cos(rad(250)) * 30)} ${n1(Math.sin(rad(250)) * 30)}`} fill="none" stroke={C.verm} strokeWidth={5} opacity={0.8} />
        <g transform={`rotate(${n1(ang)})`}><path d="M-4 6 L0 -31 L4 6 Z" fill={C.verm} stroke={C.linha} strokeWidth={2.4} strokeLinejoin="round" /></g>
        <circle r={6} fill={C.linha} />
        <path d="M-26 -16 A30 30 0 0 1 -10 -29" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
      {/* haste + pratinho */}
      <Massa d={rret(0, yT - 6, 20, 16, 4)} cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
      <g transform={`translate(0 ${n1(yT - 14)})`}>
        <path d="M-100 -4 Q-96 14 -70 16 L70 16 Q96 14 100 -4 Z" fill={corS} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
        <Massa d={elip(0, -4, 100, 16)} cor={C.metal} sombra={C.metalS} luz={5} brilho={[-50, -10, 26, 4, -3]} corBrilho={C.metalB} opBrilho={0.8} />
        <ellipse cx={0} cy={-2} rx={78} ry={10} fill={C.metalS} opacity={0.35} />
      </g>
      {children && <g transform={`translate(0 ${n1(yT - 18)})`}>{children}</g>}
    </g>
  );
};

/* ================================================================== FITA DE ALTURA */
/**
 * FITA DE ALTURA "de delegacia" fofa — painel de parede com faixas creme/rosa, risquinhos a cada 0,1 m e números
 * a cada 0,5 m (fonte grossa), estrelinha no topo. Origem = chão, no centro do painel. Largura `larg` (150), altura `alt` (560).
 * `sobe` 0…1: o painel cresce do chão para cima (com a estrelinha no topo). `pxPorMetro` (225: 400 px ≈ 1,78 m).
 * `marcas`: [{ h (px do chão), texto, cor, vis 0…1 }] — bandeirinhas que entram pela direita marcando a altura.
 */
export const FitaAltura: React.FC<{ sobe?: number; alt?: number; larg?: number; pxPorMetro?: number; marcas?: { h: number; texto?: string; cor?: string; vis?: number }[] }> = ({ sobe = 1, alt = 560, larg = 150, pxPorMetro = 225, marcas = [] }) => {
  const id = useUid("fa");
  const hv = alt * saida(c01(sobe));
  if (hv < 2) return null;
  const passo = pxPorMetro / 10, nT = Math.floor(alt / passo);
  return (
    <g>
      <clipPath id={id}><rect x={-larg / 2 - 4} y={-hv - 4} width={larg + 8} height={hv + 8} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-larg / 2} y={-alt} width={larg} height={alt} fill="#fff4dc" />
        {Array.from({ length: Math.ceil(nT / 5) }, (_, i) => i % 2 === 1 && <rect key={i} x={-larg / 2} y={n1(-(i + 1) * passo * 5)} width={larg} height={n1(passo * 5)} fill="#ffd9de" />)}
        {Array.from({ length: nT + 1 }, (_, i) => {
          const y = -i * passo, g = i % 5 === 0;
          return (
            <g key={i}>
              <line x1={larg / 2} y1={n1(y)} x2={n1(larg / 2 - (g ? 48 : i % 5 === 0 ? 30 : 22))} y2={n1(y)} stroke={C.linha} strokeWidth={g ? 4.5 : 2.6} strokeLinecap="round" />
              <line x1={-larg / 2} y1={n1(y)} x2={n1(-larg / 2 + (g ? 20 : 10))} y2={n1(y)} stroke={C.linha} strokeWidth={g ? 4.5 : 2.6} strokeLinecap="round" />
              {g && i > 0 && <text x={-6} y={n1(y + 12)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={34} fill={C.linha}>{(i / 10).toFixed(1).replace(".", ",")}</text>}
            </g>
          );
        })}
        <rect x={-larg / 2} y={-alt} width={larg} height={alt} fill="none" stroke={C.linha} strokeWidth={SW} />
      </g>
      {/* topo com estrelinha */}
      <g transform={`translate(0 ${n1(-hv)})`}>
        <Massa d={rret(0, -4, larg + 14, 22, 11)} cor={C.globi} sombra={C.globiS} luz={4} brilho={[-larg * 0.25, -10, larg * 0.2, 3, 0]} corBrilho={C.globiB} sw={SWD} />
        <g transform="translate(0 -26)"><path d={estrelaFofa(24)} fill={C.amarelo} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" /></g>
      </g>
      {marcas.map((m, i) => {
        const v = c01(m.vis ?? 1);
        if (v <= 0 || m.h > hv) return null;
        const cor = m.cor ?? C.azul, x = larg / 2 + 8 + 120 * (1 - saida(v));
        const tw = m.texto ? largTexto(m.texto, "lon") * 32 + 30 : 40;
        return (
          <g key={i} transform={`translate(${n1(x)} ${n1(-m.h)})`} opacity={v}>
            <Massa d={`M0 0 L18 -20 L${18 + tw} -20 L${18 + tw} 20 L18 20 Z`} cor={cor} sombra={mistura(cor, C.linha, 0.3)} luz={4} brilho={null} sw={SWD} />
            {m.texto && <text x={18 + tw / 2} y={11} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={32} fill="#fff" stroke={C.linha} strokeWidth={5} paintOrder="stroke">{m.texto}</text>}
            <line x1={-larg - 8} y1={0} x2={0} y2={0} stroke={cor} strokeWidth={4} strokeDasharray="8 7" opacity={0.9} />
          </g>
        );
      })}
    </g>
  );
};

/* ================================================================== BALANÇA DE BANHEIRO */
/**
 * BALANÇA DIGITAL DE BANHEIRO (3/4) — placa branca perolada, almofadinhas de pé e VISOR LCD com texto configurável.
 * Origem = chão, centro; 340 × 95. Quem sobe: pés em (±58, −42).
 * `pisca` 0…1 o visor pisca VERMELHO (emissivo, usa `a`); `abre` 0…1 o visor abre como portinhola (dobradiça em cima)
 * revelando um buraco azul (de onde saem os balões d'água).
 */
export const BALANCA_PES: [Pt, Pt] = [[-58, -42], [58, -42]];
export const BalancaBanheiro: React.FC<{ texto?: string; pisca?: number; abre?: number; a?: number }> = ({ texto = "+1,5 kg", pisca = 0, abre = 0, a = 0 }) => {
  const topo = caminho([[-150, -22], [-166, -30], [-142, -90], [-126, -96], [126, -96], [142, -90], [166, -30], [150, -22]], true, 0.55);
  const pis = c01(pisca), on = pis > 0 ? (Math.sin(a * 13) > -0.2 ? 1 : 0.15) * pis : 0;
  const lcd = mistura("#b8d6a4", "#ff4b4b", on), tLCD = mistura("#24331f", "#fff2f2", on);
  const visor = "M-62 -86 L62 -86 L70 -60 L-70 -60 Z";
  const ab = c01(abre), esc = 1 - 2 * suave(ab);
  const fs = Math.min(26, 120 / Math.max(1, largTexto(texto, "mon")));
  return (
    <g>
      <ellipse cx={0} cy={4} rx={176} ry={16} fill="#3a0d1f" opacity={0.2} />
      <path d="M-166 -30 L-160 -4 Q-158 2 -148 2 L148 2 Q158 2 160 -4 L166 -30 Q160 -20 150 -20 L-150 -20 Q-160 -20 -166 -30 Z" fill="#c9d3e0" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      <Massa d={topo} cor="#f4f7fb" sombra="#cfd8e4" luz={10} brilho={[-90, -80, 50, 7, -4]} opBrilho={0.9} />
      {[-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 58} -40)`}>
          <ellipse rx={46} ry={15} fill="#d3dbe6" stroke={C.linha} strokeWidth={SWD} />
          {[-24, -12, 0, 12, 24].map((x) => <line key={x} x1={x} y1={-8} x2={x * 1.1} y2={8} stroke="#aab6c6" strokeWidth={3} strokeLinecap="round" />)}
        </g>
      ))}
      {/* buraco + portinhola */}
      {ab > 0.02 && (
        <g>
          <path d={visor} fill="#123a5a" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
          <ellipse cx={0} cy={-72} rx={52} ry={10} fill="#7fd0ff" opacity={0.6 * ab} filter="url(#glowP)" />
        </g>
      )}
      <g transform={`translate(0 -86) scale(1 ${n1(esc * 1000) / 1000}) translate(0 86)`}>
        {esc > 0 ? (
          <g>
            {on > 0.5 && <path d={visor} fill="#ff4b4b" opacity={0.7} filter="url(#glowP)" />}
            <path d={visor} fill={lcd} stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
            <path d="M-56 -82 L-12 -82 L-16 -76 L-58 -76 Z" fill="#fff" opacity={0.35} />
            <text x={0} y={-64} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={fs} fill={tLCD} transform="translate(0 -73) scale(1 0.92) translate(0 73)">{texto}</text>
          </g>
        ) : (
          <path d={visor} fill="#aab6c6" stroke={C.linha} strokeWidth={SWD} strokeLinejoin="round" />
        )}
      </g>
    </g>
  );
};

/* ================================================================== BALÃO D'ÁGUA */
/**
 * BALÃO D'ÁGUA com carinha — borracha azul translúcida, água balançando dentro (com bolhinhas), nó amarrado com pontinhas.
 * Origem = centro do balão; Ø 140 em enche = 1 (nó em y ≈ +86). `enche` 0…1 cresce (com chacoalhada de mola enquanto
 * enche); `flutua` 0…1 sobe-e-desce e balança (`a`); `estoura` 0…1 POF: pedaços de borracha + respingos + texto.
 * Rosto: `expr olhar pisca boca` (ri/feliz/maroto ficam ótimos).
 */
export const BalaoAgua: React.FC<{ enche?: number; flutua?: number; estoura?: number; a?: number; expr?: Expr; olhar?: Pt; pisca?: number; boca?: number; seed?: number; cor?: string }> = ({
  enche = 1, flutua = 0, estoura = 0, a = 0, expr = "feliz", olhar = [0, 0], pisca = 0, boca = 0, seed = 1, cor = "#6cc6ff",
}) => {
  const id = useUid("ba");
  const en = c01(enche), es = c01(estoura), fl = c01(flutua);
  const corS = mistura(cor, "#1d4f8f", 0.45), corB = "#e8f8ff", agua = mistura(cor, "#1d6fc4", 0.35);
  const jig = 1 + 0.07 * Math.sin(a * 17 + seed) * en * (1 - en) * 4;
  const R = 70 * (0.08 + 0.92 * en);
  const by = fl * (Math.sin(a * 1.9 + seed) * 12), br = fl * Math.sin(a * 1.4 + seed * 2) * 7;
  const pre = es > 0 ? 1 + 0.2 * c01(es / 0.08) : 1;
  const forma = caminho(Array.from({ length: 14 }, (_, i) => {
    const g = (i / 14) * Math.PI * 2 - Math.PI / 2, sn = Math.sin(g);
    const k = 1 + 0.03 * Math.sin(a * 6 + i * 1.7) * fl;
    return [Math.cos(g) * R * k * (1 - 0.22 * Math.pow(Math.max(0, sn), 4)), sn * R * k * (sn > 0 ? 1.12 : 0.97)] as Pt;
  }));
  const nivelY = R * 0.18 + Math.sin(a * 3 + seed) * R * 0.05;
  const balao = es < 0.08 && (
    <g transform={`translate(0 ${n1(by)}) rotate(${n1(br)}) scale(${n1(pre * jig * 1000) / 1000} ${n1((pre / jig) * 1000) / 1000})`}>
      {/* nó */}
      <g transform={`translate(0 ${n1(R * 1.1)})`}>
        <path d="M-2 4 L-11 18 L0 13 L11 18 L2 4 Z" fill={corS} stroke={C.linha} strokeWidth={2.6} strokeLinejoin="round" />
        <ellipse cx={0} cy={2} rx={7} ry={6} fill={cor} stroke={C.linha} strokeWidth={2.8} />
      </g>
      <clipPath id={id}><path d={forma} /></clipPath>
      <path d={forma} fill={cor} fillOpacity={0.72} />
      <g clipPath={`url(#${id})`}>
        <path d={`M${-R * 1.3} ${n1(nivelY)} Q${-R * 0.4} ${n1(nivelY - R * 0.12 * Math.sin(a * 3))} 0 ${n1(nivelY)} T${R * 1.3} ${n1(nivelY)} L${R * 1.3} ${R * 1.4} L${-R * 1.3} ${R * 1.4} Z`} fill={agua} opacity={0.55} />
        <path d={`M${-R * 1.3} ${n1(nivelY)} Q${-R * 0.4} ${n1(nivelY - R * 0.12 * Math.sin(a * 3))} 0 ${n1(nivelY)} T${R * 1.3} ${n1(nivelY)}`} fill="none" stroke={corB} strokeWidth={3} opacity={0.8} />
        {[0, 1, 2].map((i) => { const q = (((a * 0.6 + i * 0.33) % 1) + 1) % 1; return <circle key={i} cx={n1(hE(i, seed, -R * 0.5, R * 0.5))} cy={n1(lerp(R * 0.95, nivelY + 6, q))} r={n1(R * 0.05)} fill="none" stroke={corB} strokeWidth={2} opacity={0.8} />; })}
        <path d={forma} fill={corS} opacity={0.45} transform={`translate(${n1(R * 0.85)} ${n1(R * 0.85)})`} />
        <path d={forma} fill={cor} opacity={0} />
      </g>
      <ellipse cx={n1(-R * 0.42)} cy={n1(-R * 0.45)} rx={n1(R * 0.22)} ry={n1(R * 0.13)} transform={`rotate(-35 ${n1(-R * 0.42)} ${n1(-R * 0.45)})`} fill="#fff" opacity={0.85} />
      <circle cx={n1(-R * 0.18)} cy={n1(-R * 0.66)} r={n1(R * 0.05)} fill="#fff" opacity={0.85} />
      <path d={forma} fill="none" stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
      {en > 0.35 && <g transform={`translate(0 ${n1(-R * 0.12)}) scale(${n1(R / 70 * 100) / 100})`}><Rosto expr={expr} olhar={olhar} pisca={pisca} boca={boca} tam={9} dist={2.8} pele={mistura(cor, "#ffffff", 0.2)} /></g>}
    </g>
  );
  const pof = es > 0.06 && (() => {
    const q = c01((es - 0.06) / 0.94);
    return (
      <g>
        {q < 0.3 && <circle r={R * (1 + q * 3)} fill="none" stroke={corB} strokeWidth={8 * (1 - q / 0.3)} />}
        {Array.from({ length: 6 }, (_, i) => {
          const g = rad(i * 60 + 20), d = R * (0.9 + 1.6 * saida(q)), rot = 360 * q * hE(i, seed, -1, 1);
          const pts: Pt[] = [[-16, -8], [10, -12], [18, 4], [-4, 12]].map(([x, y]) => [x * hE(i, seed + 1, 0.8, 1.3), y]);
          return <g key={i} transform={`translate(${n1(Math.cos(g) * d)} ${n1(Math.sin(g) * d + 260 * q * q)}) rotate(${n1(rot)})`} opacity={1 - c01((q - 0.6) / 0.4)}><path d={caminho(pts)} fill={cor} stroke={C.linha} strokeWidth={2.8} /></g>;
        })}
        {Array.from({ length: 14 }, (_, i) => {
          const g = rad(hE(i, seed + 2, 0, 360)), v = hE(i, seed + 3, 140, 320), t = q * 0.9;
          const x = Math.cos(g) * v * t, y = Math.sin(g) * v * t + 420 * t * t, r = hE(i, seed + 4, 5, 11) * (1 - q * 0.6);
          return <g key={"g" + i} opacity={1 - c01((q - 0.65) / 0.35)}><circle cx={n1(x)} cy={n1(y)} r={n1(r)} fill={cor} stroke={C.linha} strokeWidth={2.4} /><circle cx={n1(x - r * 0.3)} cy={n1(y - r * 0.3)} r={n1(r * 0.28)} fill="#fff" /></g>;
        })}
        {q < 0.75 && <g transform={`translate(0 ${n1(-R - 20 - 30 * q)}) scale(${n1(mola(es, 0.06, 18, 7) * 100) / 100}) rotate(-8)`} opacity={1 - c01((q - 0.5) / 0.25)}><TextoGrosso tam={56} cor={corB}>POF!</TextoGrosso></g>}
      </g>
    );
  })();
  return <g>{balao}{pof}</g>;
};

/* ================================================================== PLANTA (blueprint) */
/**
 * PLANTA AZUL (blueprint) que se DESENROLA de cima pra baixo: grade, contorno de boneco de manual técnico (corpo
 * feminino estilizado, simples), pontinhos AMARELOS de "gordura essencial", cotas e carimbo de projeto no canto.
 * Origem = centro do rolo de cima; papel 520 × 720 (com os rolos ≈ 560 × 750). `abre` 0…1 desenrola;
 * `pontos` 0…1 os pontinhos pipocam em sequência; `a` pulsa os anéis dos pontos.
 */
export const Planta: React.FC<{ abre?: number; pontos?: number; a?: number; titulo?: string; legenda?: string }> = ({ abre = 1, pontos = 1, a = 0, titulo = "PROJETO ORIGINAL", legenda = "GORDURA ESSENCIAL" }) => {
  const id = useUid("pl");
  const W = 520, H = 720, Y0 = 14;
  const hv = H * suave(c01(abre));
  const az = "#2f6fc8", azS = "#1f4f99", azB = "#5c95e0", br = "#eef6ff";
  const X = -40; // eixo do boneco
  const capsula = (x0: number, y0: number, x1: number, y1: number, w: number) => {
    const ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
    return <rect x={0} y={-w / 2} width={L} height={w} rx={w / 2} transform={`translate(${x0} ${y0}) rotate(${n1((ang * 180) / Math.PI)})`} fill={br} fillOpacity={0.08} stroke={br} strokeWidth={3.4} />;
  };
  const dots: Pt[] = [[X - 52, 398], [X + 52, 398], [X - 30, 478], [X + 30, 478], [X, 336], [X - 78, 258], [X + 78, 258]];
  return (
    <g>
      <clipPath id={id}><rect x={-W / 2} y={Y0} width={W} height={hv} /></clipPath>
      {hv > 1 && (
        <g clipPath={`url(#${id})`}>
          <rect x={-W / 2} y={Y0} width={W} height={H} fill={az} />
          {Array.from({ length: 21 }, (_, i) => <line key={"v" + i} x1={-W / 2 + i * 26} y1={Y0} x2={-W / 2 + i * 26} y2={Y0 + H} stroke={br} strokeWidth={i % 5 ? 1 : 1.8} opacity={i % 5 ? 0.16 : 0.3} />)}
          {Array.from({ length: 28 }, (_, i) => <line key={"h" + i} x1={-W / 2} y1={Y0 + i * 26} x2={W / 2} y2={Y0 + i * 26} stroke={br} strokeWidth={i % 5 ? 1 : 1.8} opacity={i % 5 ? 0.16 : 0.3} />)}
          <rect x={-W / 2 + 16} y={Y0 + 16} width={W - 32} height={H - 32} fill="none" stroke={br} strokeWidth={2.6} opacity={0.85} />
          {/* boneco de manual técnico */}
          <line x1={X} y1={60} x2={X} y2={640} stroke={br} strokeWidth={1.6} strokeDasharray="10 6 2 6" opacity={0.6} />
          <ellipse cx={X} cy={112} rx={34} ry={40} fill={br} fillOpacity={0.08} stroke={br} strokeWidth={3.4} />
          <path d={`M${X - 12} 150 L${X - 12} 168 M${X + 12} 150 L${X + 12} 168`} stroke={br} strokeWidth={3.4} />
          <path d={`M${X - 66} 184 Q${X} 160 ${X + 66} 184 L${X + 56} 270 Q${X + 44} 312 ${X + 56} 350 Q${X + 72} 392 ${X + 62} 420 L${X - 62} 420 Q${X - 72} 392 ${X - 56} 350 Q${X - 44} 312 ${X - 56} 270 Z`} fill={br} fillOpacity={0.08} stroke={br} strokeWidth={3.4} strokeLinejoin="round" />
          {capsula(X - 70, 192, X - 92, 300, 30)}{capsula(X - 92, 304, X - 100, 404, 26)}
          {capsula(X + 70, 192, X + 92, 300, 30)}{capsula(X + 92, 304, X + 100, 404, 26)}
          {capsula(X - 30, 420, X - 34, 530, 44)}{capsula(X - 34, 534, X - 36, 640, 36)}
          {capsula(X + 30, 420, X + 34, 530, 44)}{capsula(X + 34, 534, X + 36, 640, 36)}
          {[[X - 70, 192], [X + 70, 192], [X - 92, 302], [X + 92, 302], [X - 34, 532], [X + 34, 532]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill={az} stroke={br} strokeWidth={2.4} />)}
          {/* cotas */}
          <g stroke={br} strokeWidth={2.4} fill="none">
            <path d={`M-200 72 L-200 652 M-212 72 L-188 72 M-212 652 L-188 652 M-200 72 L-207 88 M-200 72 L-193 88 M-200 652 L-207 636 M-200 652 L-193 636`} />
            <path d={`M${X - 66} 676 L${X + 66} 676 M${X - 66} 664 L${X - 66} 688 M${X + 66} 664 L${X + 66} 688`} />
          </g>
          <text x={-212} y={362} transform="rotate(-90 -212 362)" textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={br}>1,62 m</text>
          <text x={X} y={704} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={br}>0,40</text>
          {/* legenda dos pontos */}
          <g transform="translate(92 140)">
            <rect x={0} y={-26} width={148} height={64} rx={6} fill="none" stroke={br} strokeWidth={2} />
            <circle cx={18} cy={-6} r={8} fill={C.amarelo} stroke={C.linha} strokeWidth={2} />
            <text x={32} y={0} fontFamily={FONTE.legenda} fontWeight={800} fontSize={12.5} fill={br}>{legenda.split(" ")[0]}</text>
            <text x={18} y={24} fontFamily={FONTE.legenda} fontWeight={800} fontSize={12.5} fill={br}>{legenda.split(" ").slice(1).join(" ")}</text>
          </g>
          <path d={`M92 150 Q60 180 ${X + 86} 250`} stroke={C.amarelo} strokeWidth={2.4} fill="none" strokeDasharray="6 5" opacity={c01(pontos)} />
          {/* pontos amarelos */}
          {dots.map(([x, y], i) => {
            const v = c01((c01(pontos) * 1.6 - i * 0.09) / 0.35);
            if (v <= 0) return null;
            const pul = 1 + 0.25 * Math.sin(a * 4 + i);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${n1(mola(v * 0.5, 0, 14, 6) * 100) / 100})`}>
                <circle r={18 * pul} fill="none" stroke={C.amarelo} strokeWidth={2.4} opacity={0.5} />
                <circle r={10} fill={C.amarelo} stroke={C.linha} strokeWidth={2.4} />
                <circle cx={-3} cy={-3} r={3} fill="#fff" opacity={0.8} />
              </g>
            );
          })}
          {/* carimbo do projeto */}
          <g transform={`translate(${W / 2 - 176} ${H - 76})`}>
            <rect x={0} y={0} width={160} height={58} fill={azS} stroke={br} strokeWidth={2.4} />
            <line x1={0} y1={30} x2={160} y2={30} stroke={br} strokeWidth={1.6} />
            <text x={80} y={23} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={19} fill={br} letterSpacing={1}>{titulo}</text>
            <text x={80} y={49} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={11.5} fill={br}>MODELO: ELA · ESC. 1:10</text>
          </g>
        </g>
      )}
      {/* sombra do rolo no papel */}
      {hv > 4 && <rect x={-W / 2} y={Y0} width={W} height={10} fill={C.linha} opacity={0.25} />}
      {hv > 1 && <rect x={-W / 2} y={Y0} width={W} height={hv} fill="none" stroke={C.linha} strokeWidth={SW} />}
      {/* rolo de baixo */}
      <g transform={`translate(0 ${n1(Y0 + hv)})`}>
        <Massa d={rret(0, 0, W + 22, 30, 15)} cor={azB} sombra={azS} luz={6} brilho={[-W * 0.3, -6, W * 0.2, 3, 0]} corBrilho="#cfe2ff" opBrilho={0.6} />
        {Array.from({ length: 6 }, (_, i) => { const x = -W / 2 + (((i * 90 + hv * 1.5) % W) + W) % W; return <line key={i} x1={n1(x)} y1={-10} x2={n1(x + 6)} y2={10} stroke={azS} strokeWidth={3} opacity={0.6} />; })}
      </g>
      {/* rolo de cima (fixo) */}
      <Massa d={rret(0, 0, W + 44, 36, 18)} cor={az} sombra={azS} luz={7} brilho={[-W * 0.3, -8, W * 0.22, 4, 0]} corBrilho={azB} opBrilho={0.7} />
      {[-1, 1].map((l) => <g key={l}><Massa d={circ(l * (W / 2 + 26), 0, 15)} cor={CP2.madeira} sombra={CP2.madeiraS} luz={3} brilho={null} sw={SWD} /></g>)}
    </g>
  );
};

/* ================================================================== RISCO DE CANETA */
/**
 * RISCO DE CANETA VERMELHA feito à mão sobre uma palavra (ex.: "DEFEITO", "GORDURA"): vai e volta, com borrãozinho
 * de tinta no começo. Origem = centro da palavra; largura `w`. `prog` 0…1 desenha (ida 0→0,6, volta 0,55→1).
 */
export const RiscoCaneta: React.FC<{ prog?: number; w?: number; cor?: string; sw?: number; seed?: number }> = ({ prog = 1, w = 300, cor = "#e8232f", sw = 11, seed = 1 }) => {
  const p = c01(prog), p1 = saida(c01(p / 0.6)), p2 = saida(c01((p - 0.55) / 0.45));
  const j = (i: number) => hE(i, seed, -5, 5);
  const ida = `M${-w / 2 - 10} ${8 + j(1)} Q${-w / 6} ${-6 + j(2)} ${w / 6} ${2 + j(3)} T${w / 2 + 12} ${-10 + j(4)}`;
  const volta = `M${w / 2 + 6} ${-2 + j(5)} Q${w / 5} ${14 + j(6)} ${-w / 6} ${6 + j(7)} T${-w / 2 + 6} ${14 + j(8)}`;
  const L = w * 1.15;
  if (p <= 0) return null;
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.95}>
      <circle cx={-w / 2 - 10} cy={8} r={sw * 0.62} fill={cor} />
      <path d={ida} stroke={cor} strokeWidth={sw} strokeDasharray={L} strokeDashoffset={n1(L * (1 - p1))} />
      {p2 > 0 && <path d={volta} stroke={cor} strokeWidth={sw * 0.85} strokeDasharray={L} strokeDashoffset={n1(L * (1 - p2))} />}
    </g>
  );
};

/* ================================================================== SELO */
/**
 * SELO / BADGE circular de vinil — borda serrilhada (recortada em ondinhas), anel tracejado, ÍCONE no meio, TEXTO em
 * arco em cima (e `texto2` opcional em arco embaixo), estrelinhas dos lados. Origem = centro; Ø 260.
 * `icone`: "chama" | "prato" | "calendario" | "regua" ou um ReactNode (centrado). `cor` borda, `cor2` miolo.
 * `bate` 0…1 estampa: cai da câmera (2,4 → 1) e amassa no contato com borrifo; `a` anima o ícone.
 */
export const Selo: React.FC<{ icone?: TipoIcone | React.ReactNode; texto?: string; texto2?: string; bate?: number; cor?: string; cor2?: string; corTexto?: string; a?: number; rot?: number; r?: number }> = ({
  icone = "chama", texto = "MAIS MÚSCULO", texto2, bate = 1, cor = CP2.laranjaC, cor2 = "#fff4dc", corTexto = C.linha, a = 0, rot = -8, r = 130,
}) => {
  const idA = useUid("sa"), idB = useUid("sb");
  const b = c01(bate);
  if (b <= 0) return null;
  const cai = c01(b / 0.4), q = c01((b - 0.4) / 0.6);
  const esc = b < 0.4 ? lerp(2.4, 1, entrada(cai)) : 1;
  const sy = b < 0.4 ? 1 : 1 - 0.24 * Math.exp(-4 * q) * Math.cos(q * 15) * (1 - q);
  const op = b < 0.4 ? 0.3 + 0.7 * cai : 1;
  const rr = lerp(rot - 22, rot, saida(cai));
  const borda = caminho(Array.from({ length: 56 }, (_, i) => { const g = (i / 56) * Math.PI * 2; const k = i % 2 ? r - 9 : r; return [Math.cos(g) * k, Math.sin(g) * k] as Pt; }), true, 0.7);
  const rt = r - 50, rb = r - 32;
  const arcoCima = `M${n1(Math.cos(rad(200)) * rt)} ${n1(Math.sin(rad(200)) * rt)} A${rt} ${rt} 0 0 1 ${n1(Math.cos(rad(340)) * rt)} ${n1(Math.sin(rad(340)) * rt)}`;
  const arcoBaixo = `M${n1(Math.cos(rad(155)) * rb)} ${n1(Math.sin(rad(155)) * rb)} A${rb} ${rb} 0 0 0 ${n1(Math.cos(rad(25)) * rb)} ${n1(Math.sin(rad(25)) * rb)}`;
  const fs = Math.min(34, ((rt * 2.3) / Math.max(1, largTexto(texto, "lon"))) * 0.95);
  const corS = mistura(cor, C.linha, 0.3);
  return (
    <g transform={`rotate(${n1(rr)}) scale(${n1(esc * (2 - sy) * 1000) / 1000} ${n1(esc * sy * 1000) / 1000})`} opacity={op}>
      <Massa d={borda} cor={cor} sombra={corS} luz={12} brilho={[-r * 0.45, -r * 0.55, r * 0.3, r * 0.12, -40]} corBrilho={clarear(cor, 0.6)} opBrilho={0.55} />
      <circle r={r - 20} fill={cor2} stroke={C.linha} strokeWidth={SWD} />
      <circle r={r - 28} fill="none" stroke={cor} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" opacity={0.9} />
      <path id={idA} d={arcoCima} fill="none" />
      <text fontFamily={FONTE.titulo} fontSize={fs} fill={corTexto} letterSpacing={1.5}><textPath href={`#${idA}`} startOffset="50%" textAnchor="middle">{texto}</textPath></text>
      {texto2 && (
        <g>
          <path id={idB} d={arcoBaixo} fill="none" />
          <text fontFamily={FONTE.legenda} fontWeight={800} fontSize={17} fill={corTexto} letterSpacing={2}><textPath href={`#${idB}`} startOffset="50%" textAnchor="middle">{texto2}</textPath></text>
        </g>
      )}
      {[-1, 1].map((l) => <path key={l} d={estrelaFofa(11)} transform={`translate(${l * (r - 46)} ${texto2 ? -2 : 30})`} fill={cor} stroke={C.linha} strokeWidth={2.6} />)}
      <g transform={`translate(0 ${texto2 ? 14 : 22}) scale(0.72)`}>
        {typeof icone === "string" ? <Icone tipo={icone as TipoIcone} a={a} tam={1} /> : icone}
      </g>
      {b > 0.4 && q < 0.35 && Array.from({ length: 10 }, (_, i) => {
        const g = (i / 10) * Math.PI * 2 + 0.3, d = r * 1.08 + 50 * saida(q / 0.35);
        return <circle key={i} cx={n1(Math.cos(g) * d)} cy={n1(Math.sin(g) * d)} r={n1(hE(i, 5, 3, 8) * (1 - q / 0.35))} fill={cor} />;
      })}
    </g>
  );
};

/* ================================================================== HALTER */
/** HALTER fofo — pegada de metal com ranhuras, anilhas gordinhas (maior + menor) de cada lado com "5", tampas.
 *  Origem = meio da pegada; 300 × 124. `cor` das anilhas. */
export const Halter: React.FC<{ cor?: string; peso?: string }> = ({ cor = CP2.rosaC, peso = "5" }) => {
  const corS = mistura(cor, C.linha, 0.3), corB = clarear(cor, 0.55);
  return (
    <g>
      <Massa d={rret(0, 0, 150, 22, 11)} cor={C.metal} sombra={C.metalS} luz={4} brilho={[-30, -6, 40, 3, 0]} corBrilho={C.metalB} opBrilho={0.9}>
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-50 + i * 9} y1={-11} x2={-56 + i * 9} y2={11} stroke={C.metalS} strokeWidth={2} />)}
      </Massa>
      {[-1, 1].map((l) => (
        <g key={l}>
          <Massa d={rret(l * 80, 0, 14, 44, 5)} cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
          <Massa d={rret(l * 104, 0, 34, 124, 15)} cor={cor} sombra={corS} luz={8} brilho={[l * 104 - 6, -40, 5, 22, 0]} corBrilho={corB} opBrilho={0.7} />
          <text x={l * 104} y={8} transform={`rotate(-90 ${l * 104} 0)`} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={24} fill="#fff" stroke={C.linha} strokeWidth={4} paintOrder="stroke">{peso}kg</text>
          <Massa d={rret(l * 134, 0, 26, 92, 12)} cor={cor} sombra={corS} luz={6} brilho={[l * 134 - 4, -28, 4, 16, 0]} corBrilho={corB} opBrilho={0.7} />
          <Massa d={rret(l * 152, 0, 12, 34, 5)} cor={C.metal} sombra={C.metalS} luz={3} brilho={null} sw={SWD} />
        </g>
      ))}
    </g>
  );
};

/* ================================================================== CELULAR */
/** tamanho da tela do Celular (coordenadas da `tela`: (0,0) = centro da tela) */
export const CEL_TELA = { w: 132, h: 262 } as const;
/**
 * CELULAR — smartphone com capinha (cor), tela com conteúdo `tela` (ReactNode em coordenadas da tela, 132 × 262,
 * centro na origem; recortado), entalhe, botões laterais, reflexo no vidro. Origem = centro; 150 × 290.
 * `gira` graus no plano da mesa; `deitado` 0…1 achata (deitado na mesa, visto de 3/4); `brilho` 0…1 luz da tela (emissivo).
 */
export const Celular: React.FC<{ tela?: React.ReactNode; gira?: number; deitado?: number; brilho?: number; cor?: string }> = ({ tela, gira = 0, deitado = 0, brilho = 0.6, cor = "#ff7a6b" }) => {
  const id = useUid("ce");
  const corS = mistura(cor, C.linha, 0.3);
  const sy = 1 - 0.55 * c01(deitado);
  return (
    <g transform={`scale(1 ${n1(sy * 1000) / 1000})`}>
      <g transform={`rotate(${n1(gira)})`}>
        {brilho > 0 && <rect x={-CEL_TELA.w / 2 - 14} y={-CEL_TELA.h / 2 - 14} width={CEL_TELA.w + 28} height={CEL_TELA.h + 28} rx={30} fill="#bfe6ff" opacity={0.45 * brilho} filter="url(#glowP)" />}
        <Massa d={rret(0, 0, 150, 290, 28)} cor={cor} sombra={corS} luz={8} brilho={[-50, -120, 10, 22, -10]} corBrilho={clarear(cor, 0.6)} opBrilho={0.7} />
        <Massa d={rret(77, -56, 8, 44, 3)} cor={corS} sombra={corS} luz={0} brilho={null} sw={SWD * 0.8} />
        <clipPath id={id}><path d={rret(0, 0, CEL_TELA.w, CEL_TELA.h, 18)} /></clipPath>
        <path d={rret(0, 0, CEL_TELA.w, CEL_TELA.h, 18)} fill="#16121c" />
        <g clipPath={`url(#${id})`}>
          {tela}
          <path d={`M${-CEL_TELA.w / 2} ${-40} L${CEL_TELA.w / 2} ${-140} L${CEL_TELA.w / 2} ${-100} L${-CEL_TELA.w / 2} 0 Z`} fill="#fff" opacity={0.12} />
        </g>
        <rect x={-20} y={-CEL_TELA.h / 2 + 7} width={40} height={11} rx={5.5} fill="#0b0910" />
        <path d={rret(0, 0, CEL_TELA.w, CEL_TELA.h, 18)} fill="none" stroke={C.linha} strokeWidth={SWD} />
      </g>
    </g>
  );
};

/* ================================================================== CONTROLE REMOTO */
/** CONTROLE REMOTO — corpo de borracha cinza-escuro, botão vermelho de ligar, direcional redondo, teclinhas coloridas,
 *  LED infravermelho na ponta (emissivo quando aperta). Origem = centro; 74 × 230. `aperta` 0…1 afunda o botão vermelho. */
export const ControleRemoto: React.FC<{ aperta?: number; a?: number }> = ({ aperta = 0 }) => {
  const ap = c01(aperta);
  return (
    <g>
      {ap > 0.3 && <circle cx={0} cy={-116} r={14} fill={C.verm} opacity={ap * 0.8} filter="url(#glowP)" />}
      <Massa d={rret(0, 0, 74, 230, 32)} cor="#4a4554" sombra={C.borrachaS} luz={8} brilho={[-18, -80, 7, 34, 0]} corBrilho="#8a8496" opBrilho={0.6} />
      <circle cx={0} cy={-112} r={4.5} fill={ap > 0.3 ? "#ffb3b3" : "#7a1f2a"} stroke={C.linha} strokeWidth={1.6} />
      <g transform={`translate(0 ${-82 + ap * 2}) scale(${n1((1 - 0.12 * ap) * 100) / 100})`}>
        <Massa d={circ(0, 0, 13)} cor={mistura(C.verm, C.linha, ap * 0.25)} sombra="#a81d2e" luz={3} brilho={[-4, -5, 4, 2, -30]} corBrilho="#ffb0b0" sw={SWD} />
        <path d="M0 -6 L0 -1 M-4 -3 A5.5 5.5 0 1 0 4 -3" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" />
      </g>
      <g transform="translate(0 -36)">
        <circle r={24} fill="#5e5869" stroke={C.linha} strokeWidth={SWD} />
        <circle r={9} fill="#7a7486" stroke={C.linha} strokeWidth={2.4} />
        {[0, 90, 180, 270].map((g) => <path key={g} d="M-4 -14 L0 -19 L4 -14 Z" transform={`rotate(${g})`} fill="#fff" />)}
      </g>
      {Array.from({ length: 9 }, (_, i) => {
        const x = -20 + (i % 3) * 20, y = 8 + Math.floor(i / 3) * 20;
        return <rect key={i} x={x - 7} y={y - 6} width={14} height={12} rx={4} fill={["#ffc93c", "#6cc6ff", "#8bd85a"][i % 3]} stroke={C.linha} strokeWidth={2} />;
      })}
      <rect x={-22} y={70} width={14} height={30} rx={6} fill="#7a7486" stroke={C.linha} strokeWidth={2} />
      <rect x={8} y={70} width={14} height={30} rx={6} fill="#7a7486" stroke={C.linha} strokeWidth={2} />
      <text x={-15} y={89} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={12} fill="#fff">+</text>
      <text x={15} y={89} textAnchor="middle" fontFamily={FONTE.legenda} fontWeight={800} fontSize={12} fill="#fff">–</text>
    </g>
  );
};

/* ================================================================== ALMOFADA */
/** ALMOFADA fofa de pontas (botão capitonê no meio com vincos, costura de vivo). Origem = centro; 210 × 175.
 *  `amassa` 0…1 abraçada: achata, alarga e a cintura afunda; `a` respiração leve do enchimento. */
export const Almofada: React.FC<{ amassa?: number; cor?: string; a?: number }> = ({ amassa = 0, cor = "#f2b134", a = 0 }) => {
  const m = c01(amassa), corS = mistura(cor, C.linha, 0.28), corB = clarear(cor, 0.55);
  const w = 100 * (1 + 0.18 * m), h = 82 * (1 - 0.3 * m), b = 26 * (1 + 0.04 * Math.sin(a * 2)), pin = 58 * m;
  const d = `M${-w} ${-h} Q0 ${-h - b} ${w} ${-h} Q${w + b - pin} 0 ${w} ${h} Q0 ${h + b} ${-w} ${h} Q${-w - b + pin} 0 ${-w} ${-h} Z`;
  const di = `M${-w * 0.88} ${-h * 0.86} Q0 ${-h * 0.98 - b} ${w * 0.88} ${-h * 0.86} Q${(w + b - pin) * 0.9} 0 ${w * 0.88} ${h * 0.86} Q0 ${h * 0.98 + b} ${-w * 0.88} ${h * 0.86} Q${(-w - b + pin) * 0.9} 0 ${-w * 0.88} ${-h * 0.86} Z`;
  return (
    <g>
      <Massa d={d} cor={cor} sombra={corS} luz={14} brilho={[-w * 0.45, -h * 0.5, w * 0.3, h * 0.16, -15]} corBrilho={corB} opBrilho={0.6}>
        <path d={di} fill="none" stroke={corS} strokeWidth={3} strokeDasharray="7 6" opacity={0.75} />
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => <path key={i} d={`M${sx * 8} ${sy * 6} Q${sx * w * 0.3} ${sy * h * 0.15} ${sx * w * 0.5} ${sy * h * 0.55}`} stroke={corS} strokeWidth={3.4} fill="none" strokeLinecap="round" opacity={0.7} />)}
      </Massa>
      <circle r={9} fill={corS} stroke={C.linha} strokeWidth={2.6} />
      <circle cx={-2.5} cy={-2.5} r={3} fill={corB} />
    </g>
  );
};

/* ================================================================== NUVENZINHA DE CHUVA */
/**
 * NUVENZINHA DE CHUVA cômica (cinza, com carinha) chovendo pingos que caem em ciclo. Origem = centro da nuvem
 * (170 × 100); a chuva cai até y ≈ +190 (ponha a nuvem ~190 acima do topo da cabeça). `chove` 0…1 intensidade;
 * `sopra` 0…1 é soprada pra direita (estica, gira, para de chover, cara de susto); `expr` do rosto (triste).
 */
export const NuvemChuva: React.FC<{ a?: number; chove?: number; sopra?: number; expr?: Expr; seed?: number }> = ({ a = 0, chove = 1, sopra = 0, expr = "triste", seed = 2 }) => {
  const s = c01(sopra), ch = c01(chove) * (1 - c01(s * 4));
  const bob = Math.sin(a * 2.1) * 5;
  const pingo = "M0 -10 C4 -3 7 1 7 5 A7 7 0 0 1 -7 5 C-7 1 -4 -3 0 -10 Z";
  return (
    <g>
      {ch > 0 && Array.from({ length: 8 }, (_, i) => {
        const per = 0.62, q = (((a + h01(i, seed) * per) / per) % 1 + 1) % 1, cyc = Math.floor((a + h01(i, seed) * per) / per);
        const x = hE(i * 7 + cyc, seed, -62, 62), y = lerp(30, 190, q * q * 0.4 + q * 0.6);
        return <path key={i} d={pingo} transform={`translate(${n1(x)} ${n1(y)}) scale(${n1((0.8 + 0.3 * h01(i, seed + 1)) * 100) / 100} ${n1((1 + q * 0.4) * 100) / 100})`} fill="#7fc8ff" stroke={C.linha} strokeWidth={2.4} opacity={ch * (1 - c01((q - 0.85) / 0.15))} />;
      })}
      {s > 0 && s < 1 && Array.from({ length: 4 }, (_, i) => <line key={i} x1={n1(-120 - i * 10 + 700 * s * s)} y1={-30 + i * 20} x2={n1(-200 - i * 20 + 700 * s * s)} y2={-30 + i * 20} stroke={C.linha} strokeWidth={5} strokeLinecap="round" opacity={0.6 * (1 - s)} />)}
      <g transform={`translate(${n1(700 * s * s + 40 * s)} ${n1(bob - 90 * s)}) rotate(${n1(28 * s)}) scale(${n1((1 + 0.3 * s) * 100) / 100} ${n1((1 - 0.15 * s) * 100) / 100})`}>
        <Nuvem bolas={[[-48, 12, 32], [48, 12, 34], [-18, -16, 36], [22, -18, 32], [0, 14, 40]]} cor="#a8b3c4" sombra="#76839a" nBrilho={2} />
        <g transform="translate(0 10)"><Rosto expr={s > 0 ? "surpresa" : expr} tam={6} dist={3.2} pele="#a8b3c4" corBochecha={null} pisca={0} /></g>
      </g>
    </g>
  );
};

/* ================================================================== LETREIRO DE LED */
const F57: Record<string, string> = {
  A: "01110 10001 10001 11111 10001 10001 10001", B: "11110 10001 10001 11110 10001 10001 11110", C: "01110 10001 10000 10000 10000 10001 01110",
  D: "11100 10010 10001 10001 10001 10010 11100", E: "11111 10000 10000 11110 10000 10000 11111", F: "11111 10000 10000 11110 10000 10000 10000",
  G: "01110 10001 10000 10111 10001 10001 01111", H: "10001 10001 10001 11111 10001 10001 10001", I: "01110 00100 00100 00100 00100 00100 01110",
  J: "00111 00010 00010 00010 00010 10010 01100", K: "10001 10010 10100 11000 10100 10010 10001", L: "10000 10000 10000 10000 10000 10000 11111",
  M: "10001 11011 10101 10101 10001 10001 10001", N: "10001 10001 11001 10101 10011 10001 10001", O: "01110 10001 10001 10001 10001 10001 01110",
  P: "11110 10001 10001 11110 10000 10000 10000", Q: "01110 10001 10001 10001 10101 10010 01101", R: "11110 10001 10001 11110 10100 10010 10001",
  S: "01111 10000 10000 01110 00001 00001 11110", T: "11111 00100 00100 00100 00100 00100 00100", U: "10001 10001 10001 10001 10001 10001 01110",
  V: "10001 10001 10001 10001 10001 01010 00100", W: "10001 10001 10001 10101 10101 10101 01010", X: "10001 10001 01010 00100 01010 10001 10001",
  Y: "10001 10001 01010 00100 00100 00100 00100", Z: "11111 00001 00010 00100 01000 10000 11111",
  "0": "01110 10001 10011 10101 11001 10001 01110", "1": "00100 01100 00100 00100 00100 00100 01110", "2": "01110 10001 00001 00010 00100 01000 11111",
  "3": "11111 00010 00100 00010 00001 10001 01110", "4": "00010 00110 01010 10010 11111 00010 00010", "5": "11111 10000 11110 00001 00001 10001 01110",
  "6": "00110 01000 10000 11110 10001 10001 01110", "7": "11111 00001 00010 00100 01000 01000 01000", "8": "01110 10001 10001 01110 10001 10001 01110",
  "9": "01110 10001 10001 01111 00001 00010 01100", "!": "00100 00100 00100 00100 00100 00000 00100", "?": "01110 10001 00001 00010 00100 00000 00100",
  ".": "00000 00000 00000 00000 00000 01100 01100", ",": "00000 00000 00000 00000 01100 00100 01000", "-": "00000 00000 00000 11111 00000 00000 00000",
  "+": "00000 00100 00100 11111 00100 00100 00000", ":": "00000 01100 01100 00000 01100 01100 00000", "/": "00000 00001 00010 00100 01000 10000 00000",
  "%": "11000 11001 00010 00100 01000 10011 00011", "*": "01010 11111 11111 11111 01110 00100 00000", " ": "00000 00000 00000 00000 00000 00000 00000",
};
const ACENTO: Record<string, [string, string]> = {
  Á: ["A", "00010"], É: ["E", "00010"], Í: ["I", "00010"], Ó: ["O", "00010"], Ú: ["U", "00010"], À: ["A", "01000"],
  Â: ["A", "01010"], Ê: ["E", "01010"], Ô: ["O", "01010"], Ã: ["A", "01101"], Õ: ["O", "01101"], Ç: ["C", "ced"],
};
/**
 * LETREIRO DE LED — painel escuro com moldura de lâmpadas que correm (chase), texto em matriz de pontos 5×7 (acentos e Ç).
 * Origem = centro; ponto a cada 14 px (`passo`); largura ≈ nº letras × 84 + 70. `aceso` 0…1 brilho; `pisca` liga o
 * pisca-pisca (com `a`); `rola` px/s faz o texto correr (0 = parado, centrado). `cor` do LED (ex.: "#ff5fa2").
 */
export const LetreiroLED: React.FC<{ texto?: string; aceso?: number; a?: number; cor?: string; pisca?: boolean; rola?: number; passo?: number; larg?: number }> = ({
  texto = "TODO MÊS", aceso = 1, a = 0, cor = "#ff5fa2", pisca = false, rola = 0, passo = 14, larg,
}) => {
  const id = useUid("led");
  const up = texto.toUpperCase();
  const cols = up.length * 6 - 1;
  const W = larg ?? cols * passo + 70, H = 10 * passo + 30;
  const ac = c01(aceso) * (pisca ? (Math.sin(a * 9) > -0.3 ? 1 : 0.15) : 1);
  const desloc = rola ? (((a * rola) % (W + cols * passo)) + W + cols * passo) % (W + cols * passo) : 0;
  const x0 = rola ? W / 2 - desloc : -((cols - 1) * passo) / 2;
  const lit: Pt[] = [];
  [...up].forEach((ch, k) => {
    const ac2 = ACENTO[ch];
    const base = ac2 ? ac2[0] : ch;
    const g = (F57[base] ?? F57[" "]).split(" ");
    g.forEach((row, r) => [...row].forEach((b, c) => { if (b === "1") lit.push([x0 + (k * 6 + c) * passo, (r - 3 + 1) * passo]); }));
    if (ac2) {
      if (ac2[1] === "ced") lit.push([x0 + (k * 6 + 2) * passo, (7 - 3 + 1) * passo]);
      else [...ac2[1]].forEach((b, c) => { if (b === "1") lit.push([x0 + (k * 6 + c) * passo, (-1 - 3 + 1) * passo]); });
    }
  });
  const nx = Math.floor((W - 30) / passo), ny = 9;
  const bulbos = Math.floor((2 * (W + H)) / 28);
  return (
    <g>
      <Massa d={rret(0, 0, W + 34, H + 34, 22)} cor="#5a2d6e" sombra="#3a1d4f" luz={8} brilho={[-W * 0.3, -H / 2 - 4, W * 0.2, 4, 0]} corBrilho="#9a6fb0" />
      {Array.from({ length: bulbos }, (_, i) => {
        const per = 2 * (W + H + 10), u = (i / bulbos) * per;
        const hw = W / 2 + 6, hh = H / 2 + 6;
        let x: number, y: number;
        if (u < 2 * hw) { x = -hw + u; y = -hh; } else if (u < 2 * hw + 2 * hh) { x = hw; y = -hh + (u - 2 * hw); } else if (u < 4 * hw + 2 * hh) { x = hw - (u - 2 * hw - 2 * hh); y = hh; } else { x = -hw; y = hh - (u - 4 * hw - 2 * hh); }
        const on = (i + Math.floor(a * 8)) % 3 === 0 ? ac : 0.15 * ac;
        return <g key={i}>{on > 0.5 && <circle cx={n1(x)} cy={n1(y)} r={9} fill={C.amarelo} opacity={0.6} filter="url(#glowP)" />}<circle cx={n1(x)} cy={n1(y)} r={5} fill={mistura("#6b5a3a", C.amareloB, on)} stroke={C.linha} strokeWidth={1.6} /></g>;
      })}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={10} fill="#1b1220" stroke={C.linha} strokeWidth={SWD} />
      <clipPath id={id}><rect x={-W / 2 + 4} y={-H / 2 + 4} width={W - 8} height={H - 8} rx={8} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {Array.from({ length: ny }, (_, r) => Array.from({ length: nx }, (_, c) => (
          <circle key={r + "-" + c} cx={n1(-((nx - 1) * passo) / 2 + c * passo)} cy={n1((r - 4) * passo)} r={passo * 0.3} fill="#33243d" />
        )))}
        {ac > 0 && <g filter="url(#glowP)" opacity={0.85 * ac}>{lit.map(([x, y], i) => <circle key={i} cx={n1(x)} cy={n1(y)} r={passo * 0.55} fill={cor} />)}</g>}
        {lit.map(([x, y], i) => <circle key={"l" + i} cx={n1(x)} cy={n1(y)} r={passo * 0.36} fill={mistura("#4a3150", clarear(cor, 0.45), ac)} />)}
        {ac > 0.3 && lit.map(([x, y], i) => <circle key={"b" + i} cx={n1(x - passo * 0.1)} cy={n1(y - passo * 0.1)} r={passo * 0.12} fill="#fff" opacity={0.8 * ac} />)}
      </g>
    </g>
  );
};

/* ================================================================== BALÃO-RONCO */
/**
 * BALÃO-RONCO — a fome em forma de som: ondas tremidas saem da fonte e um balão em forma de BARRIGA (umbigo, dobrinha,
 * borda que vibra) pula com "GRRRONC" escrito à mão, letras tremendo uma a uma. Origem = a fonte do som (boca da caixa);
 * o balão sobe para cima/direita até ≈ (180, −170). `t` instante de disparo (s); dura ≈ 1,8 s. `lado` −1 espelha.
 */
export const BalaoRonco: React.FC<{ a: number; t?: number; texto?: string; tam?: number; lado?: number; cor?: string }> = ({ a, t = 0, texto = "GRRRONC!", tam = 1, lado = 1, cor = "#ffe0c8" }) => {
  const s = a - t;
  if (s < 0 || s > 1.9) return null;
  const pop = mola(a, t + 0.08, 13, 6), sai = 1 - entrada(c01((s - 1.5) / 0.4));
  const R = 118, tr: Pt = [Math.sin(a * 61) * 5 * (1 - c01(s / 1.4)), Math.cos(a * 47) * 4 * (1 - c01(s / 1.4))];
  const borda = caminho(Array.from({ length: 30 }, (_, i) => {
    const g = (i / 30) * Math.PI * 2, k = 1 + (i % 2 ? 0.05 : -0.02) + 0.03 * Math.sin(a * 40 + i * 2.1);
    return [Math.cos(g) * R * 1.3 * k, Math.sin(g) * R * (Math.sin(g) > 0 ? 1.02 : 0.86) * k] as Pt;
  }), true, 0.9);
  const fs = 62;
  const chars = [...texto];
  const tw = largTexto(texto, "cav") * fs;
  return (
    <g transform={`scale(${lado * tam} ${tam})`}>
      {/* ondas */}
      {[0, 0.18, 0.36, 0.54].map((d0, i) => {
        const q = c01((s - d0) / 0.7);
        if (q <= 0 || q >= 1) return null;
        const r = 40 + 200 * saida(q);
        const pts = Array.from({ length: 13 }, (_, j) => { const g = rad(-80 + (j / 12) * 70), rr = r + Math.sin(j * 2 + a * 30) * 6; return `${n1(Math.cos(g) * rr)} ${n1(Math.sin(g) * rr)}`; });
        return <g key={i} opacity={1 - q} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={"M" + pts.join(" L")} stroke={C.linha} strokeWidth={10} /><path d={"M" + pts.join(" L")} stroke={cor} strokeWidth={5} /></g>;
      })}
      <g transform={`translate(${n1(190 + tr[0])} ${n1(-170 + tr[1])}) scale(${n1(pop * sai * 1000) / 1000}) rotate(${n1(-6 * lado)})`}>
        {/* rabicho */}
        <path d={`M-80 60 Q-140 120 -170 150 Q-110 110 -40 76 Z`} fill={cor} stroke={C.linha} strokeWidth={SW} strokeLinejoin="round" />
        <Massa d={borda} cor={cor} sombra={mistura(cor, "#c96b4a", 0.5)} luz={14} brilho={[-R * 0.7, -R * 0.45, R * 0.3, R * 0.12, -12]} opBrilho={0.7} />
        <path d={`M${-R * 0.95} ${R * 0.36} Q${-R * 0.5} ${R * 0.52} ${-R * 0.16} ${R * 0.48}`} stroke={mistura(cor, "#c96b4a", 0.6)} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M${R * 0.16} ${R * 0.48} Q${R * 0.5} ${R * 0.52} ${R * 0.95} ${R * 0.36}`} stroke={mistura(cor, "#c96b4a", 0.6)} strokeWidth={5} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${R * 0.66})`}>
          <ellipse cx={0} cy={0} rx={11} ry={8} fill={mistura(cor, "#c96b4a", 0.55)} />
          <path d="M-8 -2 Q0 -9 8 -2 Q2 4 -3 2" stroke={C.linha} strokeWidth={3.4} fill="none" strokeLinecap="round" />
        </g>
        {chars.map((ch, i) => {
          const x = -tw / 2 + (largTexto(texto.slice(0, i), "cav") + largTexto(ch, "cav") / 2) * fs;
          const j = Math.sin(a * 37 + i * 1.9) * 5, r = Math.sin(a * 23 + i) * 7;
          return <text key={i} x={n1(x)} y={n1(-2 + j)} transform={`rotate(${n1(r)} ${n1(x)} ${n1(j)})`} textAnchor="middle" fontFamily={FONTE.mao} fontSize={fs} fill="#c2361f" stroke={C.linha} strokeWidth={3} paintOrder="stroke">{ch}</text>;
        })}
      </g>
    </g>
  );
};

export { Vapor, bolota, circ, Risco };
