// Ep. 19 — ELENCO do Item 3 (Deus fala por sonho: José, Herodes, Pilatos). Estilo Mascote v2. Só cenasItem3.tsx usa.
//   JOSE2 · HERODES2 · PILATOS2 · ESPOSA2 · SERVO2   presets de Pessoa2
//   Louros (coroa de louros de Pilatos) · Corda (mãos amarradas) · Bebe (menino enrolado) · Burro (de lado, anda)
//   Sentado (Pessoa2 sentada: pernas encurtadas) · Deitado (Pessoa2 deitada / levantando, pivô no quadril)
//   SoldadoSombra (silhueta marchando) · CasaNoite (janela acende/apaga) · Trono (pedra fria ou do rei) · Bilhete19 (abre/amassa)
//   LivroAntigo (abre, vira páginas) · SalaAntiga (parede de adobe/pedra, janela com estrelas, luz de lamparina) · Pretorio · Zzz19
import React from "react";
import { Easing } from "remotion";
import { Pessoa2, PELE, REI2 } from "../../estilo/v2/pessoa2";
import type { Pessoa2Props } from "../../estilo/v2/pessoa2";
import { Fio } from "../../estilo/v2/base";
import { Lamparina2 } from "../../estilo/v2/ovelha2";
import { Estrelas2 } from "../../estilo/v2/cenario2";
import { Glow } from "../../curtos/06-anjo-na-casa/elenco_casa_anjo";
import { L, FONTE } from "./comum";

const f1 = (n: number) => n.toFixed(1);
const c01 = (x: number) => Math.min(1, Math.max(0, x));
type Pt = [number, number];
type Pre = Omit<Pessoa2Props, "id">;

// ================================================================== PRESETS
export const JOSE2: Pre = { tunica: "#b08458", faixa: "#6b4a2e", manto: { tipo: "capa", cor: "#7f9c6c", cor2: "#6a865a" }, cabeloTipo: "curto", cabelo: "#4a2f1e", barba: "cheia", pele: PELE.media };
export const HERODES2: Pre = { ...REI2, tunica: "#4b2c58", faixa: "#c9a03e", manto: { tipo: "capa", cor: "#8a2430", cor2: "#651a24" }, cabelo: "#2a1a14", barba: "cheia", pele: PELE.media };
export const PILATOS2: Pre = { tunica: "#f6f1e6", faixa: null, manto: { tipo: "faixa", cor: "#b8392b", cor2: "#962c22" }, cabeloTipo: "curto", cabelo: "#6b4329", barba: "nenhuma", pele: PELE.clara, larg: 1.04 };
export const ESPOSA2: Pre = { mulher: true, tunica: "#c99ab4", faixa: "#e3b150", cabeca: "veu", cabecaCor: "#f8f2e6", cabecaCor2: "#a77a98", cabelo: "#4a2f1e", pele: PELE.clara };
export const SERVO2: Pre = { tunica: "#cdb48a", faixa: "#8a5631", cabeloTipo: "curto", cabelo: "#3a2418", barba: "nenhuma", pele: PELE.morena };

// ================================================================== ACESSÓRIOS
/** Coroa de louros (por cima da Pessoa2, mesmas coordenadas). `incl` = a mesma inclinação passada à Pessoa2. */
export const Louros: React.FC<{ incl?: number }> = ({ incl = 0 }) => {
  const fs: React.ReactNode[] = [];
  for (let i = 0; i <= 12; i++) {
    const t = Math.PI * (1.06 + (0.88 * i) / 12);
    const x = Math.cos(t) * 60, y = -308 + Math.sin(t) * 46;
    const ang = (t * 180) / Math.PI + 90 + (i % 2 ? 34 : -34);
    fs.push(<ellipse key={i} cx={f1(x)} cy={f1(y)} rx={13} ry={6} transform={`rotate(${f1(ang)} ${f1(x)} ${f1(y)})`} fill={i % 2 ? "#86ad5e" : "#9cc06f"} stroke={L} strokeWidth={2.6} />);
  }
  return (
    <g transform={`rotate(${incl} 0 -246)`}>
      <path d="M-58 -318 C-52 -356 52 -356 58 -318" stroke={L} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M-58 -318 C-52 -356 52 -356 58 -318" stroke="#c9a03e" strokeWidth={3} fill="none" strokeLinecap="round" />
      {fs}
    </g>
  );
};

/** Corda nos pulsos (centro onde as duas mãos se encontram). */
export const Corda: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-9, 7].map((dx) => (
      <g key={dx}>
        <ellipse cx={dx} cy={0} rx={8} ry={19} fill="none" stroke={L} strokeWidth={10} />
        <ellipse cx={dx} cy={0} rx={8} ry={19} fill="none" stroke="#c9a26a" strokeWidth={5} />
      </g>
    ))}
    <path d="M2 16 q10 18 -2 36" stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
    <path d="M2 16 q10 18 -2 36" stroke="#c9a26a" strokeWidth={4.4} fill="none" strokeLinecap="round" />
  </g>
);

/** Menino enrolado no pano (centro). `acordado` abre os olhinhos. */
export const Bebe: React.FC<{ acordado?: boolean; mexe?: number }> = ({ acordado, mexe = 0 }) => (
  <g>
    <path d="M-50 -4 C-52 -30 -20 -30 20 -26 C52 -22 60 -6 56 8 C52 26 18 30 -16 28 C-44 26 -50 16 -50 -4 Z" fill="#f6efe0" stroke={L} strokeWidth={4} strokeLinejoin="round" />
    <Fio d="M-6 -24 C2 -6 2 12 -4 28 M22 -22 C30 -4 30 12 24 26" sw={2.4} op={0.4} cor={L} />
    <g transform={`translate(-34 -10) rotate(${f1(mexe * 10)})`}>
      <circle r={22} fill={PELE.clara} stroke={L} strokeWidth={4} />
      <path d="M-20 -6 C-20 -24 10 -28 20 -10 C10 -18 -6 -18 -20 -6 Z" fill="#6b4329" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
      {acordado
        ? <g><circle cx={-8} cy={2} r={3.4} fill={L} /><circle cx={7} cy={2} r={3.4} fill={L} /></g>
        : <path d="M-12 2 q4 4 8 0 M4 2 q4 4 8 0" stroke={L} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
      <ellipse cx={-12} cy={9} rx={4} ry={2.6} fill="#f2b7a6" opacity={0.7} /><ellipse cx={11} cy={9} rx={4} ry={2.6} fill="#f2b7a6" opacity={0.7} />
    </g>
  </g>
);

/** "Zzz" subindo (origem = boca de quem dorme). */
export const Zzz19: React.FC<{ a: number; cor?: string; op?: number }> = ({ a, cor = "#fff1c4", op = 1 }) => (
  <g fontFamily={FONTE.titulo} fill={cor} stroke={L} strokeWidth={3} paintOrder="stroke" opacity={op}>
    {[0, 1, 2].map((i) => {
      const t = (a * 0.55 + i / 3) % 1;
      return <text key={i} x={f1(40 * t + i * 6)} y={f1(-150 * t)} fontSize={f1(34 + 26 * t)} opacity={f1(Math.sin(t * Math.PI))}>z</text>;
    })}
  </g>
);

// ================================================================== GENTE SENTADA / DEITADA
const CORTE = -138, ENC = 0.58;
/** quanto a Pessoa2 sentada fica mais baixa (px, escala 1) */
export const DESCE_SENTADO = -CORTE * (1 - ENC);
/** Pessoa2 sentada (de frente): tronco inteiro, pernas encurtadas. Pés na origem. Mãos devem ficar acima de y −140. */
export const Sentado: React.FC<{ id: string; p: Pre }> = ({ id, p }) => (
  <g>
    <clipPath id={`${id}cl`}><rect x={-300} y={CORTE} width={600} height={-CORTE + 40} /></clipPath>
    <clipPath id={`${id}cu`}><rect x={-300} y={-700} width={600} height={700 + CORTE} /></clipPath>
    <g transform={`scale(1 ${ENC})`}><g clipPath={`url(#${id}cl)`}><Pessoa2 {...p} id={`${id}b`} /></g></g>
    <g transform={`translate(0 ${f1(DESCE_SENTADO)})`}><g clipPath={`url(#${id}cu)`}><Pessoa2 {...p} id={id} /></g></g>
  </g>
);

/**
 * Pessoa2 deitada → em pé, com pivô no quadril. `rot` −90 = deitada (cabeça à esquerda), 0 = em pé. (x, y) = quadril na tela.
 * `extra` = desenhado por cima, nas coordenadas da Pessoa2 (ex.: Louros, Corda).
 */
export const Deitado: React.FC<{ x: number; y: number; s?: number; rot: number; children: React.ReactNode }> = ({ x, y, s = 1, rot, children }) => (
  <g transform={`translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${f1(rot)}) translate(0 120)`}>{children}</g>
);

// ================================================================== BURRINHO
/**
 * Burrinho de lado, virado pra direita. Pés na origem (centro do corpo). `anda` 0..1 liga o passo. `children` = quem monta
 * (desenhado por cima do corpo; a manta vem por cima das pernas de quem monta). Focinho em ≈ (205, −245).
 */
export const Burro: React.FC<{ a: number; anda?: number; children?: React.ReactNode }> = ({ a, anda = 1, children }) => {
  const ph = a * Math.PI * 2 * 1.5;
  const bob = -5 * Math.abs(Math.sin(ph)) * anda;
  const cor = "#9d8f84", corS = "#85776d", claro = "#d9cfc0";
  const perna = (x: number, fase: number, longe: boolean) => {
    const ang = 20 * Math.sin(ph + fase) * anda;
    return (
      <g key={`${x}${fase}`} transform={`translate(${x} -118) rotate(${f1(ang)})`}>
        <path d="M0 0 L0 108" stroke={L} strokeWidth={30} strokeLinecap="round" />
        <path d="M0 0 L0 108" stroke={longe ? corS : cor} strokeWidth={21} strokeLinecap="round" />
        <rect x={-14} y={102} width={28} height={16} rx={5} fill="#4a3426" stroke={L} strokeWidth={3.4} />
      </g>
    );
  };
  return (
    <g>
      <ellipse cx={10} cy={4} rx={150} ry={14} fill={L} opacity={0.15} />
      <g transform={`translate(0 ${f1(bob)})`}>
        {perna(-82, Math.PI, true)}{perna(78, 0, true)}
        {/* rabo */}
        <path d={`M-118 -168 C-150 -150 -150 ${f1(-110 + 6 * Math.sin(ph))} -142 -92`} stroke={L} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M-150 -100 C-160 -84 -146 -70 -134 -82 C-134 -92 -140 -100 -150 -100 Z" fill="#4a3426" stroke={L} strokeWidth={3} />
        {/* pescoço + cabeça */}
        <path d="M70 -196 C96 -240 116 -262 140 -282 L176 -250 C150 -232 128 -200 112 -160 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M84 -214 C102 -244 120 -264 138 -280" stroke="#4a3426" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="8 6" />
        <g transform={`rotate(${f1(3 * Math.sin(ph * 0.5) * anda)} 140 -270)`}>
          <ellipse cx={122} cy={-318} rx={12} ry={38} transform="rotate(-24 122 -318)" fill={cor} stroke={L} strokeWidth={4.4} />
          <ellipse cx={122} cy={-318} rx={5} ry={24} transform="rotate(-24 122 -318)" fill="#e4b5a6" />
          <ellipse cx={146} cy={-318} rx={12} ry={38} transform="rotate(6 146 -318)" fill={cor} stroke={L} strokeWidth={4.4} />
          <ellipse cx={146} cy={-318} rx={5} ry={24} transform="rotate(6 146 -318)" fill="#e4b5a6" />
          <path d="M128 -290 C150 -302 186 -286 204 -262 C222 -238 214 -216 194 -214 C172 -212 150 -228 128 -246 C116 -256 114 -282 128 -290 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
          <path d="M178 -258 C196 -262 214 -250 214 -232 C214 -218 202 -212 190 -214 C178 -216 170 -230 172 -244 Z" fill={claro} stroke={L} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={204} cy={-238} rx={3.4} ry={5} fill={L} />
          <circle cx={154} cy={-266} r={6} fill={L} /><circle cx={152} cy={-268} r={2} fill="#fff" />
          <path d="M146 -280 q8 -5 16 -1" stroke={L} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
        {/* corpo */}
        <path d="M-126 -170 C-130 -214 -84 -222 -20 -220 C40 -220 96 -224 116 -190 C130 -164 116 -112 80 -106 C30 -98 -40 -98 -90 -106 C-120 -112 -124 -140 -126 -170 Z" fill={cor} stroke={L} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-80 -112 C-40 -104 30 -104 70 -112 C60 -126 -60 -128 -80 -112 Z" fill={claro} opacity={0.8} />
        {perna(-60, 0, false)}{perna(98, Math.PI, false)}
        {children}
        {/* manta */}
        <path d="M-62 -222 C-20 -230 30 -230 60 -222 L66 -120 C30 -112 -30 -112 -68 -120 Z" fill="#b8432e" stroke={L} strokeWidth={4.4} strokeLinejoin="round" />
        <path d="M-66 -136 C-30 -128 30 -128 64 -136" stroke="#edbd4f" strokeWidth={6} fill="none" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-62 + i * 16} -118 l0 12`} stroke={L} strokeWidth={3} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

// ================================================================== SOLDADO (sombra)
/** Silhueta de soldado marchando pra direita (só sombra, sem rosto). Pés na origem, altura ≈ 470 com a lança. */
export const SoldadoSombra: React.FC<{ a: number; fase?: number; cor?: string; op?: number }> = ({ a, fase = 0, cor = "#1a1424", op = 1 }) => {
  const ph = a * Math.PI * 2 * 1.6 + fase;
  const sw = Math.sin(ph) * 18, bob = -6 * Math.abs(Math.sin(ph));
  return (
    <g fill={cor} opacity={op} transform={`translate(0 ${f1(bob)})`}>
      <path d={`M-20 -150 L${f1(-18 + sw)} 0 L${f1(-2 + sw)} 0 L0 -150 Z`} />
      <path d={`M0 -150 L${f1(2 - sw)} 0 L${f1(18 - sw)} 0 L20 -150 Z`} />
      <path d="M-40 -262 L36 -262 L50 -140 L-52 -140 Z" />
      <path d="M-56 -150 L54 -150 L58 -118 L-60 -118 Z" />
      <circle cx={0} cy={-296} r={32} />
      <path d="M-36 -296 C-38 -346 38 -350 40 -298 Z" />
      <path d="M-34 -334 C-50 -380 10 -392 44 -350 C20 -364 -6 -362 -34 -334 Z" />
      <ellipse cx={46} cy={-200} rx={22} ry={58} />
      <rect x={64} y={-478} width={9} height={470} rx={4} />
      <path d="M68 -520 L80 -476 L56 -476 Z" />
    </g>
  );
};

// ================================================================== CASA (noite) com janela que apaga
export const CasaNoite: React.FC<{ x: number; y: number; w?: number; h?: number; luz?: number; cor?: string; id: string; porta?: boolean }> = ({ x, y, w = 150, h = 130, luz = 1, cor = "#8a7462", id, porta = true }) => {
  const jw = w * 0.22, jh = h * 0.26, jx = w * 0.62, jy = -h * 0.72;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 L0 ${-h} L${w} ${-h} L${w} 0 Z`} fill={cor} stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M-8 ${-h} L${w + 8} ${-h}`} stroke={L} strokeWidth={8} strokeLinecap="round" />
      <path d={`M-8 ${-h} L${w + 8} ${-h}`} stroke="#a58c74" strokeWidth={3} strokeLinecap="round" />
      {porta && <path d={`M${w * 0.16} 0 v${-h * 0.42} q${w * 0.1} ${-h * 0.14} ${w * 0.2} 0 v${h * 0.42} z`} fill="#3a2a24" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />}
      {luz > 0.01 && <Glow id={`${id}g`} cx={jx + jw / 2} cy={jy + jh / 2} rx={w * 0.7} ry={h * 0.6} cor="#ffcf6a" op={0.55 * luz} miolo={0.25} />}
      <rect x={jx} y={jy} width={jw} height={jh} rx={4} fill="#2a2236" stroke={L} strokeWidth={3.4} />
      <rect x={jx} y={jy} width={jw} height={jh} rx={4} fill="#ffd47a" opacity={luz} />
      <path d={`M${jx + jw / 2} ${jy} V${jy + jh}`} stroke={L} strokeWidth={2.6} opacity={0.7} />
    </g>
  );
};

// ================================================================== TRONO
/**
 * Trono (de frente). Pés no chão em (0,0); braços em y ≈ −150 (a mão da Sentado apoia em y ≈ −208 nas coordenadas da Pessoa2) (Sentado com escala 1 encaixa com os pés na origem).
 * `parte`: "fundo" (encosto + assento) antes da pessoa, "frente" (braços + degrau) depois. `rei` = madeira roxa e ouro (Herodes); senão pedra fria.
 */
export const Trono: React.FC<{ parte: "fundo" | "frente"; rei?: boolean; w?: number }> = ({ parte, rei, w = 300 }) => {
  const c = rei ? { a: "#5a2a44", b: "#4a2238", c: "#c9a03e", d: "#3e1c30" } : { a: "#a9b1c0", b: "#8f98aa", c: "#c4cad6", d: "#7b8497" };
  const hw = w / 2;
  if (parte === "fundo") return (
    <g>
      <path d={`M${-hw} -110 L${-hw} -470 C${-hw + 40} -540 ${hw - 40} -540 ${hw} -470 L${hw} -110 Z`} fill={c.a} stroke={L} strokeWidth={5} strokeLinejoin="round" />
      {!rei && <g stroke={L} strokeWidth={2.6} opacity={0.35} fill="none">
        <path d={`M${-hw} -250 H${hw} M${-hw} -370 H${hw} M${-hw * 0.3} -130 V-250 M${hw * 0.4} -250 V-370 M${-hw * 0.2} -370 V-480`} />
      </g>}
      {rei && <path d={`M${-hw + 24} -120 L${-hw + 24} -455 C${-hw + 60} -510 ${hw - 60} -510 ${hw - 24} -455 L${hw - 24} -120`} stroke={c.c} strokeWidth={8} fill="none" />}
      {rei && <circle cx={0} cy={-478} r={16} fill={c.c} stroke={L} strokeWidth={4} />}
      <rect x={-hw - 10} y={-130} width={w + 20} height={36} rx={8} fill={c.c} stroke={L} strokeWidth={5} />
    </g>
  );
  return (
    <g>
      {[-1, 1].map((l) => (
        <g key={l}>
          <rect x={l > 0 ? hw - 44 : -hw - 10} y={-150} width={54} height={150} rx={10} fill={c.b} stroke={L} strokeWidth={5} />
          <rect x={l > 0 ? hw - 52 : -hw - 18} y={-166} width={70} height={28} rx={10} fill={c.c} stroke={L} strokeWidth={5} />
        </g>
      ))}
      <rect x={-hw - 60} y={-16} width={w + 120} height={34} rx={6} fill={c.d} stroke={L} strokeWidth={5} />
    </g>
  );
};

// ================================================================== BILHETE (papel claro)
const rectPt = (u: number, w: number, h: number): Pt => {
  const per = 2 * (w + h), d = (u % 1) * per;
  if (d < w) return [-w / 2 + d, -h / 2];
  if (d < w + h) return [w / 2, -h / 2 + (d - w)];
  if (d < 2 * w + h) return [w / 2 - (d - w - h), h / 2];
  return [-w / 2, h / 2 - (d - 2 * w - h)];
};
/**
 * Bilhete de papel claro (centro). `escrito` 0..1 revela as linhas; `amassa` 0..1 vira bolinha amassada.
 * `desenho` = rabisco de nuvenzinha no canto (o sonho).
 */
export const Bilhete19: React.FC<{ escrito?: number; amassa?: number; w?: number; h?: number; desenho?: boolean }> = ({ escrito = 1, amassa = 0, w = 170, h = 124, desenho = true }) => {
  const k = Easing.inOut(Easing.cubic)(c01(amassa));
  const n = 24;
  const pts = Array.from({ length: n }, (_, i) => {
    const r = rectPt(i / n + 0.02, w, h);
    const t = (i / n) * Math.PI * 2;
    const rr = 36 * (1 + 0.2 * Math.sin(i * 2.7) + 0.14 * Math.cos(i * 5.3));
    const b: Pt = [Math.cos(t - 2.3) * rr, Math.sin(t - 2.3) * rr];
    return [r[0] + (b[0] - r[0]) * k, r[1] + (b[1] - r[1]) * k] as Pt;
  });
  const d = `M${pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(" L")} Z`;
  const lin = 1 - c01(k * 2.5);
  return (
    <g>
      <path d={d} fill="#fbf4e2" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      {lin > 0.01 && (
        <g opacity={lin}>
          {[0, 1, 2, 3].map((i) => {
            const y = -h / 2 + 28 + i * 22, x0 = -w / 2 + 18, x1 = w / 2 - 18 - (i === 3 ? 50 : 0) - (desenho && i < 2 ? 50 : 0);
            const len = x1 - x0, mostra = c01(escrito * 4 - i);
            const dd = `M${x0} ${y} q${len / 8} -6 ${len / 4} 0 t${len / 4} 0 t${len / 4} 0 t${len / 4} 0`;
            return <path key={i} d={dd} stroke="#5a3a2a" strokeWidth={3.4} fill="none" strokeLinecap="round" strokeDasharray={f1(len * 1.3)} strokeDashoffset={f1(len * 1.3 * (1 - mostra))} />;
          })}
          {desenho && escrito > 0.3 && (
            <g transform={`translate(${w / 2 - 40} ${-h / 2 + 36})`} opacity={c01((escrito - 0.3) * 4)}>
              <path d="M-22 8 C-30 8 -30 -4 -22 -6 C-22 -18 -8 -20 -4 -12 C0 -22 16 -20 16 -8 C26 -8 26 8 16 8 Z" fill="none" stroke="#5a3a2a" strokeWidth={3} strokeLinejoin="round" />
              <path d="M-4 -2 l4 6 l4 -6" stroke="#b8392b" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          )}
        </g>
      )}
      {k > 0.25 && (
        <g opacity={c01((k - 0.25) * 3)} stroke={L} strokeWidth={2.4} fill="none" strokeLinecap="round">
          <path d="M-20 -14 L6 -2 L-4 16 M10 -22 L4 -2 L22 8 M-26 6 L-10 2" opacity={0.55} />
        </g>
      )}
    </g>
  );
};

// ================================================================== LIVRO ANTIGO
const LinhasPagina: React.FC<{ x0: number; w: number; h: number; n?: number }> = ({ x0, w, h, n = 9 }) => (
  <g stroke="#8a6c4d" strokeWidth={3.4} strokeLinecap="round" opacity={0.5}>
    {Array.from({ length: n }, (_, i) => <path key={i} d={`M${f1(x0 + 30)} ${f1(-h / 2 + 50 + i * ((h - 100) / (n - 1)))} H${f1(x0 + w - 30 - (i % 3 === 2 ? 60 : 0))}`} />)}
  </g>
);
/**
 * Livro antigo de pé no atril, de frente. Lombada em (0,0); páginas w × h cada.
 * `abre` 0..1 = capa abre (fechado: só a capa à direita). `vira` = páginas viradas (fração = página em movimento).
 * `esq`/`dir` = conteúdo das páginas depois das viradas (coordenadas: página esquerda x ∈ [−w,0], direita x ∈ [0,w], y ∈ [−h/2, h/2]).
 */
export const LivroAntigo: React.FC<{ abre?: number; vira?: number; w?: number; h?: number; esq?: React.ReactNode; dir?: React.ReactNode; id: string }> = ({ abre = 1, vira = 0, w = 300, h = 400, esq, dir, id }) => {
  const papel = "#f3e2b8", capa = "#7a3d32";
  const ab = Easing.inOut(Easing.cubic)(c01(abre));
  const nv = Math.floor(vira), fr = vira - nv;
  const pag = (x0: number) => <rect x={x0} y={-h / 2} width={w} height={h} rx={6} fill={papel} stroke={L} strokeWidth={4.4} />;
  const sx = Math.cos(Math.PI * ab);
  const cosF = Math.cos(Math.PI * fr);
  const final = vira >= 0.001 && fr < 0.001;
  return (
    <g>
      {/* capa de trás (aparece quando abre) */}
      {ab > 0.02 && <rect x={-w * ab - 12} y={-h / 2 - 12} width={w * ab + w + 24} height={h + 24} rx={12} fill={capa} stroke={L} strokeWidth={5} />}
      {ab <= 0.02 && <rect x={-12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={12} fill={capa} stroke={L} strokeWidth={5} />}
      {/* páginas */}
      {pag(0)}
      {ab > 0.5 && pag(-w)}
      <clipPath id={`${id}pd`}><rect x={0} y={-h / 2} width={w} height={h} rx={6} /></clipPath>
      <clipPath id={`${id}pe`}><rect x={-w} y={-h / 2} width={w} height={h} rx={6} /></clipPath>
      <g clipPath={`url(#${id}pd)`}>{final || (vira < 0.001 && dir) ? dir ?? <LinhasPagina x0={0} w={w} h={h} /> : <LinhasPagina x0={0} w={w} h={h} />}</g>
      {ab > 0.5 && <g clipPath={`url(#${id}pe)`}>{final && esq ? esq : <LinhasPagina x0={-w} w={w} h={h} />}</g>}
      {/* página virando */}
      {fr > 0.001 && (
        <g transform={`scale(${f1(cosF)} 1)`}>
          <rect x={0} y={-h / 2 - 4 * Math.sin(Math.PI * fr)} width={w} height={h} rx={6} fill={cosF > 0 ? papel : "#ead3a0"} stroke={L} strokeWidth={4.4 / Math.max(0.25, Math.abs(cosF))} />
          <g transform={cosF < 0 ? `translate(${w} 0) scale(-1 1)` : undefined}><LinhasPagina x0={0} w={w} h={h} n={7} /></g>
        </g>
      )}
      {/* sombra da lombada */}
      {ab > 0.5 && <rect x={-10} y={-h / 2} width={20} height={h} fill={L} opacity={0.18} />}
      {/* capa da frente girando */}
      {ab < 0.98 && (
        <g transform={`scale(${f1(sx)} 1)`}>
          <rect x={-12 * Math.sign(sx || 1)} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={12} fill={sx > 0 ? capa : "#6a3329"} stroke={L} strokeWidth={5 / Math.max(0.3, Math.abs(sx))} />
          {sx > 0 && <g>
            <rect x={36} y={-h / 2 + 36} width={w - 48} height={h - 72} rx={8} fill="none" stroke="#d9a441" strokeWidth={5} />
            <path d={`M${w / 2 + 6} -64 V64 M${w / 2 - 34} -24 H${w / 2 + 46}`} stroke="#d9a441" strokeWidth={14} strokeLinecap="round" />
          </g>}
        </g>
      )}
    </g>
  );
};

// ================================================================== SALAS
/**
 * Sala antiga à noite (casa de Belém / quarto romano): parede de adobe com pedras, janela com céu e estrelas, chão de terra,
 * brilho de lamparina em `luz` [x, y]. `parede`/`chao` = cores. Coordenadas da cena (1080 × 1920).
 */
export const SalaAntiga: React.FC<{ a: number; id: string; chao?: number; janela?: Pt | null; luz?: Pt; parede?: string; corChao?: string; porta?: number; portaX?: number }> = ({
  a, id, chao = 1220, janela = [760, 640], luz = [520, 900], parede = "#5e4332", corChao = "#3f2c21", porta = -1, portaX = 720,
}) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill={parede} />
    <g fill="none" stroke={L} strokeWidth={3} opacity={0.22}>
      {Array.from({ length: 9 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}${c}`} x={-60 + c * 260 + (r % 2) * 130} y={180 + r * 120} width={240} height={110} rx={18} />
      )))}
    </g>
    {janela && (
      <g transform={`translate(${janela[0]} ${janela[1]})`}>
        <clipPath id={`${id}jn`}><path d="M-90 120 V-60 C-90 -130 90 -130 90 -60 V120 Z" /></clipPath>
        <g clipPath={`url(#${id}jn)`}>
          <rect x={-100} y={-140} width={200} height={270} fill="#1f2650" />
          <g transform="translate(-480 -140) scale(0.5)"><Estrelas2 n={60} seed={5} y1={540} /></g>
          <path d="M-100 90 C-40 70 20 84 100 66 L100 130 L-100 130 Z" fill="#141a3a" />
        </g>
        <path d="M-90 120 V-60 C-90 -130 90 -130 90 -60 V120 Z" fill="none" stroke={L} strokeWidth={8} />
        <path d="M-104 124 H104" stroke={L} strokeWidth={10} strokeLinecap="round" />
        <path d="M-104 124 H104" stroke="#9a7a5c" strokeWidth={5} strokeLinecap="round" />
      </g>
    )}
    {porta >= 0 && (
      <g transform={`translate(${portaX} ${chao})`}>
        <path d="M-80 0 V-300 C-80 -360 80 -360 80 -300 V0 Z" fill="#1c2147" stroke={L} strokeWidth={6} />
        <clipPath id={`${id}pt`}><path d="M-80 0 V-300 C-80 -360 80 -360 80 -300 V0 Z" /></clipPath>
        <g clipPath={`url(#${id}pt)`}>
          <g transform="translate(-300 -360) scale(0.6)"><Estrelas2 n={40} seed={9} y1={500} /></g>
          <path d="M-80 -40 C-30 -60 20 -50 80 -66 L80 0 L-80 0 Z" fill="#141a3a" />
          {/* folha da porta abrindo (gira pra fora) */}
          <g transform={`translate(80 0) scale(${f1(1 - 0.85 * c01(porta))} 1) translate(-80 0)`}>
            <path d="M-80 0 V-300 C-80 -360 80 -360 80 -300 V0 Z" fill="#8a5631" stroke={L} strokeWidth={5} />
            <path d="M-40 -20 V-300 M0 -20 V-340 M40 -20 V-300" stroke={L} strokeWidth={3} opacity={0.4} />
          </g>
        </g>
      </g>
    )}
    <rect x={-300} y={chao} width={1680} height={1200} fill={corChao} />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-100 + i * 230} ${chao + 50 + (i % 3) * 40} q30 -8 60 0`} stroke={L} strokeWidth={3} fill="none" opacity={0.3} />)}
    {/* luz quente da lamparina (respira) */}
    <Glow id={`${id}lz`} cx={luz[0]} cy={luz[1]} rx={620 + 14 * Math.sin(a * 7)} ry={560} cor="#f0b85a" op={0.42} miolo={0.2} />
  </g>
);

/** Pretório de Pilatos: pedra fria azul-acinzentada, duas colunas, piso de lajes. */
export const Pretorio: React.FC<{ chao?: number; id: string }> = ({ chao = 1250, id }) => (
  <g>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#7d8698" />
    <g fill="none" stroke={L} strokeWidth={3} opacity={0.2}>
      {Array.from({ length: 10 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}${c}`} x={-80 + c * 280 + (r % 2) * 140} y={150 + r * 110} width={270} height={104} rx={6} />
      )))}
    </g>
    {/* janela alta com luz fria entrando */}
    <path d={`M560 360 L700 360 L960 ${chao} L420 ${chao} Z`} fill="#dfe8f5" opacity={0.12} />
    <rect x={560} y={250} width={140} height={110} rx={10} fill="#c9d6ea" stroke={L} strokeWidth={5} />
    {[110, 940].map((x) => (
      <g key={x}>
        <rect x={x - 62} y={300} width={124} height={chao - 300} fill="#b3bbca" stroke={L} strokeWidth={5} />
        {[-36, -12, 12, 36].map((dx) => <path key={dx} d={`M${x + dx} 330 V${chao - 30}`} stroke={L} strokeWidth={2.6} opacity={0.3} />)}
        <rect x={x - 84} y={268} width={168} height={40} rx={6} fill="#c4cad6" stroke={L} strokeWidth={5} />
        <rect x={x - 84} y={chao - 34} width={168} height={34} rx={6} fill="#c4cad6" stroke={L} strokeWidth={5} />
      </g>
    ))}
    <rect x={-300} y={chao} width={1680} height={1200} fill="#5d6577" />
    <path d={`M-300 ${chao} H1380`} stroke={L} strokeWidth={5} />
    <g stroke={L} strokeWidth={3} opacity={0.3}>
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-200 + i * 190} ${chao} L${-420 + i * 260} ${chao + 700}`} />)}
      <path d={`M-300 ${chao + 90} H1380 M-300 ${chao + 220} H1380`} />
    </g>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}vn)`} />
    <defs><radialGradient id={`${id}vn`} cx="0.5" cy="0.45" r="0.75"><stop offset="0.55" stopColor="#1b2140" stopOpacity={0} /><stop offset="1" stopColor="#1b2140" stopOpacity={0.45} /></radialGradient></defs>
  </g>
);

/** lamparina acesa pequena com brilho (base na origem) */
export const Lamp19: React.FC<{ a: number; s?: number; id: string }> = ({ a, s = 1.6, id }) => {
  const fl = 1 + 0.08 * Math.sin(a * 17) + 0.05 * Math.sin(a * 29);
  return (
    <g>
      <Glow id={`${id}g`} cx={0} cy={-40 * s} rx={90 * s} ry={80 * s} cor="#ffd98a" op={0.6} miolo={0.3} />
      <g transform={`scale(${s})`}>
        <Lamparina2 />
        <g transform={`translate(0 -18) scale(${f1(1.1 * fl)} ${f1(1.25 * fl)}) translate(0 18)`}>
          <path d="M0 -46 C12 -32 13 -22 0 -18 C-13 -22 -10 -32 0 -46 Z" fill="#f7a83a" stroke={L} strokeWidth={2.6} strokeLinejoin="round" />
          <path d="M0 -36 C5 -29 6 -24 0 -22 C-6 -24 -5 -29 0 -36 Z" fill="#fff0b0" />
        </g>
      </g>
    </g>
  );
};

/** Tocha de parede (palácio de Herodes). Base na origem. `forca` aumenta a chama. */
export const Tocha19: React.FC<{ a: number; forca?: number; id: string }> = ({ a, forca = 1, id }) => {
  const fl = forca * (1 + 0.1 * Math.sin(a * 13) + 0.06 * Math.sin(a * 23));
  return (
    <g>
      <Glow id={`${id}g`} cx={0} cy={-120} rx={420 * forca} ry={380 * forca} cor="#ff9a4a" op={0.45} miolo={0.2} />
      <path d="M-14 0 L-20 -90 L20 -90 L14 0 Z" fill="#6b4329" stroke={L} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-26} y={-104} width={52} height={20} rx={5} fill="#4a3426" stroke={L} strokeWidth={4} />
      <g transform={`translate(0 -100) scale(${f1(fl)} ${f1(fl * 1.1)})`}>
        <path d={`M0 -90 C${f1(30 + 8 * Math.sin(a * 9))} -50 34 -14 0 0 C-34 -14 ${f1(-24 + 6 * Math.sin(a * 11))} -50 0 -90 Z`} fill="#f7a83a" stroke={L} strokeWidth={3.4} strokeLinejoin="round" />
        <path d="M0 -54 C14 -34 14 -12 0 -4 C-14 -12 -12 -34 0 -54 Z" fill="#fff0b0" />
      </g>
    </g>
  );
};
