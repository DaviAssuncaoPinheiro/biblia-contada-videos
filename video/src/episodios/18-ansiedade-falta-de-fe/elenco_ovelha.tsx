// Ep. 18 — a OVELHA "VOCÊ" (Ovelha2 padrão do canal) em poses do episódio + o CORAÇÃO no peito e os objetos dela.
// Tudo com pés/base na origem, traço v2 (linha #3b2416, 4). Uso: <g transform="translate(x y) scale(s)" filter="url(#t2)">…</g>
import React from "react";
import { FONTE } from "../../estilo/tintaPapel";
import { Fio, laPath, Pt } from "../../estilo/v2/base";
import { M, Ovelha2Props } from "../../estilo/v2/ovelha2";
import { rng } from "../../estilo/pecas";
import { CascoPorCima, cl, CREME, f1, L, lerp, lerpPt, maoOvelha, mixCor, N, OURO, OURO_C, OvelhaCamadas, rochaPath, st, suave } from "./elenco_util";

/* ================================================================== CORAÇÃO */
/** envelope da batida (0..1): "TUM-tum" (lub forte + dub fraco) a cada 60/bpm s */
export const batida = (a: number, bpm = 120) => {
  const ph = (((a * bpm) / 60) % 1 + 1) % 1, w = bpm > 100 ? 0.075 : 0.1;
  const g = (x: number) => Math.exp(-((x / w) ** 2));
  return cl(g(ph) + g(ph - 1) + 0.6 * g(ph - 0.24));
};
const CORACAO = "M0 30 C-14 20 -40 4 -40 -14 C-40 -30 -27 -38 -16 -38 C-7 -38 -1 -31 0 -24 C1 -31 7 -38 16 -38 C27 -38 40 -30 40 -14 C40 4 14 20 0 30 Z";
/** Coração de desenho (≈ 80×70 em s=1), centro na origem. Bate sozinho com `a` + `bpm` (ou force `k` 0..1). */
export const Coracao: React.FC<{ s?: number; a?: number; bpm?: number; k?: number; cor?: string; brilho?: number }> = ({ s = 1, a = 0, bpm = 0, k, cor = "#e0503f", brilho = 0 }) => {
  const b = k ?? (bpm > 0 ? batida(a, bpm) : 0);
  const sx = 1 + 0.2 * b, sy = 1 + 0.1 * b - 0.04 * b * b;
  return (
    <g transform={`scale(${f1(s * sx)} ${f1(s * sy)})`}>
      {brilho > 0 && <ellipse cx={0} cy={-4} rx={62} ry={56} fill="#ff8a7a" opacity={0.45 * brilho} filter="url(#bri2)" />}
      <path d={CORACAO} fill={cor} {...st()} />
      <path d="M-34 -4 C-30 10 -12 22 0 28 C10 22 26 12 34 0 C20 14 8 18 0 18 C-12 16 -26 8 -34 -4 Z" fill={mixCor(cor, "#7a1f1a", 0.35)} opacity={0.55} />
      <ellipse cx={-21} cy={-20} rx={9} ry={6} transform="rotate(-35 -21 -20)" fill="#fff" opacity={0.85} />
      <circle cx={-9} cy={-28} r={2.8} fill="#fff" opacity={0.85} />
      <path d={CORACAO} fill="none" {...st()} />
    </g>
  );
};

/**
 * Coração + ondas "TUM TUM" desenhadas. Centro na origem. bpm alto (≥ 110) = disparado (ondas vermelhas, TUM grande,
 * tremidinha); bpm baixo (≤ 70) = calmo (ondas rosadas suaves, "tum" pequeno). `texto` liga/desliga as palavras.
 */
export const PulsoCoracao: React.FC<{ a: number; bpm?: number; s?: number; texto?: boolean; cor?: string; ondas?: boolean }> = ({ a, bpm = 130, s = 1, texto = true, cor = "#e0503f", ondas = true }) => {
  const per = 60 / bpm, n = Math.floor(a / per);
  const forte = cl((bpm - 70) / 60);
  const corOnda = mixCor("#f2a7a0", "#c8372d", forte);
  const tr = forte > 0.6 ? Math.sin(a * 70) * 2.2 * batida(a, bpm) : 0;
  return (
    <g transform={`translate(${f1(tr)} 0) scale(${s})`}>
      {ondas && [0, 1, 2].map((i) => {
        const t = a - (n - i) * per;
        if (t < 0) return null;
        const k = cl(t / (per * 2.2));
        if (k >= 1) return null;
        const r = 52 + k * (70 + 40 * forte), op = (1 - k) * (0.55 + 0.45 * forte);
        return (
          <g key={i} fill="none" stroke={corOnda} strokeWidth={6 - 2 * k} strokeLinecap="round" opacity={op}>
            <path d={`M${f1(-r * 0.62)} ${f1(-r * 0.62)} A${f1(r)} ${f1(r)} 0 0 0 ${f1(-r * 0.62)} ${f1(r * 0.62)}`} />
            <path d={`M${f1(r * 0.62)} ${f1(-r * 0.62)} A${f1(r)} ${f1(r)} 0 0 1 ${f1(r * 0.62)} ${f1(r * 0.62)}`} />
          </g>
        );
      })}
      <Coracao a={a} bpm={bpm} cor={cor} brilho={forte * batida(a, bpm)} />
      {texto && [0, 1].map((i) => {
        const nb = n - i, t = a - nb * per;
        if (nb < 0 || t > per * 1.6) return null;
        const k = cl(t / 0.12), sai = cl((t - per * 0.9) / (per * 0.7));
        const lado = nb % 2 ? 1 : -1;
        const tam = lerp(30, 54, forte) * (0.6 + 0.4 * suave(k)) * (1 + 0.15 * Math.exp(-t * 12));
        const x = lado * (78 + 26 * forte + t * 30), y = -50 - t * 46;
        return (
          <text key={nb} x={f1(x)} y={f1(y)} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={f1(tam)} fill={mixCor("#e98b80", "#c8372d", forte)}
            stroke={CREME} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round" opacity={k * (1 - sai)} transform={`rotate(${lado * 8} ${f1(x)} ${f1(y)})`}>
            {forte > 0.35 ? "TUM" : "tum"}
          </text>
        );
      })}
    </g>
  );
};

/* ================================================================== DEITADA NA CAMA */
export type OvelhaDeitadaProps = {
  id: string; expr?: Ovelha2Props["expr"]; olhar?: Pt; piscar?: boolean; dorme?: boolean;
  /** "teto" = olhando pra cima (olhos arregalados de insônia); "camera" = virou o rosto pra câmera */
  rosto?: "teto" | "camera"; vira?: number; incl?: number; orelha?: number; lagrima?: number; reacao?: boolean;
  /** tempo (s): respiração do cobertor e batida do coração */
  a?: number; arfa?: number;
  /** batidas por minuto do coração no peito (null = sem coração) */
  bpm?: number | null; tum?: boolean;
  travesseiro?: boolean; cobertor?: string | false; maos?: boolean;
  /** largura/altura do cobertor visível */
  w?: number; h?: number;
  camada?: "tudo" | "fundo" | "frente";
};
/** coordenadas úteis da OvelhaDeitada (origem = meio da borda do cobertor, embaixo do queixo) */
export const DEITADA = { cabeca: [0, -62] as Pt, olhos: [0, -59] as Pt, peito: [0, 92] as Pt, travesseiro: [0, -70] as Pt } as const;

/**
 * Ovelha deitada de barriga pra cima, vista do pé da cama: travesseiro atrás, cabeça (Ovelha2 de touca) apoiada,
 * cobertor até o pescoço com os casquinhos segurando a borda, coração no peito (por cima do cobertor).
 * Origem = meio da borda de cima do cobertor. Cabeça ≈ (0,−62); cobertor desce até `h`.
 * `camada`: "fundo" (travesseiro + cabeça) / "frente" (cobertor, mãos, coração) para encaixar numa cama do cenário.
 */
export const OvelhaDeitada: React.FC<OvelhaDeitadaProps> = ({
  id, expr, olhar, piscar, dorme, rosto = "teto", vira, incl, orelha = -0.45, lagrima, reacao, a = 0, arfa = 1, bpm = 130, tum = true,
  travesseiro = true, cobertor = "#7f95bd", maos = true, w = 520, h = 300, camada = "tudo",
}) => {
  const resp = Math.sin(a * (dorme ? 1.6 : 2.6)) * 5 * arfa;
  const ex = expr ?? (dorme ? "reza" : rosto === "teto" ? "surpresa" : "medo");
  const olh: Pt = olhar ?? (rosto === "teto" ? [0, -5] : [0, 1]);
  const cut = `${id}dc`;
  const fundo = (
    <g>
      {travesseiro && (
        <g transform="translate(0 -70)">
          <path d="M-160 -62 Q0 -88 160 -62 Q176 0 160 66 Q0 84 -160 66 Q-176 0 -160 -62 Z" fill="#f3eefa" {...st()} />
          <path d="M-142 46 Q0 62 142 46" stroke="#c9b8d8" strokeWidth={3} fill="none" strokeDasharray="8 8" />
          <Fio d="M-110 -40 q16 12 4 30 M118 -34 q-12 10 -4 24" sw={2.4} op={0.3} cor={L} />
        </g>
      )}
      <clipPath id={cut}><rect x={-300} y={-400} width={600} height={412} /></clipPath>
      <g clipPath={`url(#${cut})`}>
        <g transform={`translate(0 ${130 - resp * 0.25})`}>
          <OvelhaCamadas p={{ id, expr: ex, olhar: olh, piscar: dorme ? false : piscar, vira: vira ?? 0, incl: incl ?? (rosto === "camera" ? -6 : 0), orelha, lagrima, reacao, maoE: [-60, -40], maoD: [60, -40] }} />
        </g>
      </g>
    </g>
  );
  const top = (x: number) => -4 - resp * Math.exp(-((x / (w * 0.32)) ** 2));
  const xs = Array.from({ length: 13 }, (_, i) => -w / 2 + (w * i) / 12);
  const borda = xs.map((x, i) => `${i ? "L" : "M"}${f1(x)} ${f1(top(x))}`).join(" ");
  const cobId = `${id}cb`;
  const cor = cobertor || "#7f95bd";
  const frente = (
    <g>
      {cobertor !== false && (
        <g>
          <path d={`${borda} L${w / 2 + 10} ${h} L${-w / 2 - 10} ${h} Z`} fill={cor} {...st()} />
          <clipPath id={cobId}><path d={`${borda} L${w / 2 + 10} ${h} L${-w / 2 - 10} ${h} Z`} /></clipPath>
          <g clipPath={`url(#${cobId})`}>
            {/* estampa de estrelinhas + dobra de lençol */}
            {Array.from({ length: 24 }, (_, i) => {
              const r = rng(i + 3);
              const x = -w / 2 + r() * w, y = 50 + r() * (h - 40);
              return <path key={i} d={`M${f1(x)} ${f1(y - 7)} l2 5 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 l5 -1 Z`} fill="#fff6e4" opacity={0.55} />;
            })}
            <path d={`${borda} L${w / 2} 34 L${-w / 2} 34 Z`} fill="#f6f0e2" />
            <path d={`M${-w / 2} 34 L${w / 2} 34`} {...st(3)} />
            <path d={`M${-w / 2 + 14} 17 L${w / 2 - 14} 17`} stroke="#c9b8a0" strokeWidth={2.6} strokeDasharray="8 7" />
            <Fio d={`M${-w * 0.3} 70 q-24 80 -6 ${h - 80} M${w * 0.28} 64 q20 90 4 ${h - 70} M-30 120 q30 -16 64 0`} sw={2.6} op={0.3} cor={L} />
            <path d={`M${-w / 2} ${h - 60} L${w / 2} ${h - 60} L${w / 2} ${h} L${-w / 2} ${h} Z`} fill="#3a2a5a" opacity={0.08} />
          </g>
          <path d={`${borda} L${w / 2 + 10} ${h} M${-w / 2 - 10} ${h} L${-w / 2} ${f1(top(-w / 2))}`} fill="none" {...st()} />
        </g>
      )}
      {maos && [-1, 1].map((l) => (
        <g key={l} transform={`translate(${l * 66} ${f1(top(l * 66) + 8)}) rotate(${l * -10})`}>
          <path d={laPath(0, 14, 17, 11, 7, 2 + l)} fill={M.la} {...st()} />
          <ellipse cx={0} cy={-2} rx={13} ry={11.5} fill={M.casco} {...st()} />
          <path d="M-6 -6 q5 -5 11 -3" stroke="#b98557" strokeWidth={2.4} fill="none" strokeLinecap="round" />
          <Fio d="M0 -12 L0 4" sw={2.6} op={0.7} cor={L} />
        </g>
      ))}
      {bpm !== null && bpm !== undefined && bpm > 0 && (
        <g transform={`translate(0 ${f1(DEITADA.peito[1] - resp * 0.6)})`}>
          {tum ? <PulsoCoracao a={a} bpm={bpm} s={0.85} /> : <Coracao a={a} bpm={bpm} s={0.85} />}
        </g>
      )}
    </g>
  );
  return <g>{camada !== "frente" && fundo}{camada !== "fundo" && frente}</g>;
};

/** Cama de solteiro simples vista do pé (só para folha/plano sem cenário). Origem = meio da borda do cobertor (encaixa na OvelhaDeitada). */
export const CamaSimples: React.FC<{ w?: number; parte?: "fundo" | "frente" }> = ({ w = 560, parte = "fundo" }) =>
  parte === "fundo" ? (
    <g>
      <path d={`M${-w / 2 - 20} 60 L${-w / 2 - 20} -200 C${-w / 2 - 20} -260 ${w / 2 + 20} -260 ${w / 2 + 20} -200 L${w / 2 + 20} 60 Z`} fill="#a37450" {...st()} />
      <path d={`M${-w / 2 + 10} 40 L${-w / 2 + 10} -180 C${-w / 2 + 10} -226 ${w / 2 - 10} -226 ${w / 2 - 10} -180 L${w / 2 - 10} 40 Z`} fill="#b98557" {...st(3)} />
      <path d={`M${-w / 2 - 6} -40 L${w / 2 + 6} -40 L${w / 2 + 6} 40 L${-w / 2 - 6} 40 Z`} fill="#f6f0e2" {...st()} />
    </g>
  ) : (
    <g>
      <rect x={-w / 2 - 24} y={290} width={w + 48} height={44} rx={8} fill="#a37450" {...st()} />
      <path d={`M${-w / 2 - 18} 334 L${-w / 2 - 14} 380 L${-w / 2 + 14} 380 L${-w / 2 + 16} 334 Z M${w / 2 + 18} 334 L${w / 2 + 14} 380 L${w / 2 - 14} 380 L${w / 2 - 16} 334 Z`} fill="#8a5631" {...st()} />
    </g>
  );

/* ================================================================== AJOELHADA */
/** Ovelha de joelhos (ao lado da cama, orando). Pés na origem; altura ≈ 280. maoE/maoD em coordenadas da Ovelha2. */
export const OvelhaAjoelhada: React.FC<Ovelha2Props & { frente?: N }> = ({ maoE = [-12, -112], maoD = [12, -112], expr = "reza", frente, ...p }) => (
  <OvelhaCamadas
    p={{ ...p, expr, maoE, maoD }} dy={22} corte={2} sombra
    tras={[-1, 1].map((l) => (
      <g key={l} transform={`translate(${l * 66} -8) rotate(${l * 20})`}>
        <ellipse rx={23} ry={16} fill={M.casco} {...st()} />
        <ellipse cx={0} cy={1} rx={13} ry={8.5} fill="#c99a6a" />
        <path d="M0 -6 L0 9" stroke={L} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
    frente={frente}
  />
);

/* ================================================================== MÁSCARA */
/** Máscara sorridente (≈ 136×128 em s=1, centro na origem; cobre o rosto da Ovelha2). `cabo` = varetinha pra segurar. */
export const Mascara: React.FC<{ s?: number; rot?: number; sorriso?: number; rachada?: number; cabo?: boolean; amassa?: [number, number] }> = ({ s = 1, rot = 0, sorriso = 1, rachada = 0, cabo = false, amassa = [1, 1] }) => (
  <g transform={`rotate(${rot}) scale(${s * amassa[0]} ${s * amassa[1]})`}>
    {cabo && (
      <g>
        <path d="M30 52 L58 170" stroke={L} strokeWidth={13} strokeLinecap="round" />
        <path d="M30 52 L58 170" stroke="#c98a4b" strokeWidth={6} strokeLinecap="round" />
      </g>
    )}
    {/* fitinhas dos lados */}
    {[-1, 1].map((l) => <path key={l} d={`M${l * 64} -10 q${l * 22} 6 ${l * 30} 30 q${l * -8} 8 ${l * -14} 0`} fill="#e98b7c" {...st(3)} />)}
    <path d="M0 -64 C44 -64 70 -38 70 -4 C70 36 40 64 0 64 C-40 64 -70 36 -70 -4 C-70 -38 -44 -64 0 -64 Z" fill={CREME} {...st()} />
    <path d="M-60 18 C-44 50 -20 60 0 60 C30 60 54 44 64 14 C50 38 24 50 0 50 C-26 50 -48 38 -60 18 Z" fill="#e8dcc6" opacity={0.7} />
    {/* olhos vazados felizes (arco) */}
    {[-1, 1].map((l) => <path key={l} d={`M${l * 25 - 15} -12 Q${l * 25} ${-30 - 4 * sorriso} ${l * 25 + 15} -12 Q${l * 25} -20 ${l * 25 - 15} -12 Z`} fill={L} {...st(3)} />)}
    <g opacity={0.75}><ellipse cx={-42} cy={10} rx={12} ry={7} fill="#f2a7a0" /><ellipse cx={42} cy={10} rx={12} ry={7} fill="#f2a7a0" /></g>
    {/* sorrisão */}
    <path d={`M-32 14 Q0 ${14 + 34 * sorriso} 32 14 Q0 ${20 + 14 * sorriso} -32 14 Z`} fill="#7a3327" {...st(3)} />
    <path d={`M-14 ${f1(24 + 10 * sorriso)} Q0 ${f1(18 + 8 * sorriso)} 14 ${f1(24 + 10 * sorriso)} Q0 ${f1(28 + 14 * sorriso)} -14 ${f1(24 + 10 * sorriso)} Z`} fill="#ee9a8e" />
    <ellipse cx={-30} cy={-44} rx={13} ry={7} transform="rotate(-25 -30 -44)" fill="#fff" opacity={0.8} />
    {rachada > 0 && <path d={`M8 -64 L-2 -40 L12 -26 L-4 -6`} fill="none" {...st(3)} strokeDasharray={`${f1(90 * rachada)} 200`} />}
  </g>
);

/**
 * Ovelha segurando a máscara na varetinha. `mascara` 1 = na frente do rosto, 0 = abaixada ao lado do corpo.
 * O rosto de verdade (expr) aparece quando a máscara desce. Pés na origem.
 */
export const OvelhaMascara: React.FC<Ovelha2Props & { mascara?: number; rachada?: number }> = ({ mascara = 1, rachada = 0, expr = "triste", ...p }) => {
  const k = cl(mascara);
  const mao = lerpPt([76, -66], [34, -116], k);
  const centro: Pt = [mao[0] - 34 * k + 0 * (1 - k), mao[1] - 72 + 0 * k];
  const rot = lerp(16, -2, k);
  return (
    <OvelhaCamadas
      p={{ ...p, expr, maoD: mao, orelha: p.orelha ?? (expr === "triste" ? 0.5 : 0) }}
      frente={(
        <g>
          <g transform={`translate(${f1(centro[0])} ${f1(centro[1])})`}><Mascara rot={rot} cabo s={lerp(0.78, 1, k)} rachada={rachada} /></g>
          <CascoPorCima l={1} mao={mao} />
        </g>
      )}
    />
  );
};

/* ================================================================== MOCHILA DE PEDRAS */
const PEDRAS_C = ["#b9b1a6", "#a8a097", "#c7bfb3", "#aea69b", "#bdb5a9"];
/** Mochila enorme de lona cheia de pedras. Centro na origem (≈ w×h). */
export const MochilaPedras: React.FC<{ w?: number; h?: number; pedras?: number }> = ({ w = 200, h = 230, pedras = 5 }) => {
  const r = rng(7);
  return (
    <g>
      {/* pedras saindo pela boca */}
      {Array.from({ length: pedras }, (_, i) => {
        const x = lerp(-w * 0.32, w * 0.32, pedras > 1 ? i / (pedras - 1) : 0.5), y = -h / 2 + 6 - (i % 2) * 18 - r() * 8;
        const rr = 28 + r() * 12;
        return (
          <g key={i}>
            <path d={rochaPath(x, y, rr, rr * 0.78, 30 + i, 7, 0.14)} fill={PEDRAS_C[i % 5]} {...st()} />
            <path d={`M${f1(x - rr * 0.5)} ${f1(y - rr * 0.3)} Q${f1(x - rr * 0.2)} ${f1(y - rr * 0.62)} ${f1(x + rr * 0.24)} ${f1(y - rr * 0.56)}`} fill="none" stroke="#e4ded5" strokeWidth={5} strokeLinecap="round" opacity={0.9} />
          </g>
        );
      })}
      <path d={`M${-w / 2 + 12} ${-h / 2 + 20} C${-w / 2 - 14} ${-h / 6} ${-w / 2 - 10} ${h / 3} ${-w / 2 + 16} ${h / 2} C${-w / 4} ${h / 2 + 12} ${w / 4} ${h / 2 + 12} ${w / 2 - 16} ${h / 2} C${w / 2 + 10} ${h / 3} ${w / 2 + 14} ${-h / 6} ${w / 2 - 12} ${-h / 2 + 20} C${w / 4} ${-h / 2 + 34} ${-w / 4} ${-h / 2 + 34} ${-w / 2 + 12} ${-h / 2 + 20} Z`} fill="#a8744a" {...st()} />
      <path d={`M${-w / 2 + 6} ${h / 4} C${-w / 4} ${h / 4 + 26} ${w / 4} ${h / 4 + 26} ${w / 2 - 6} ${h / 4}`} fill="none" {...st(3)} opacity={0.5} />
      {/* bolso com remendo */}
      <path d={`M${-w * 0.26} ${-h * 0.02} L${w * 0.26} ${-h * 0.04} L${w * 0.24} ${h * 0.3} C${w * 0.1} ${h * 0.36} ${-w * 0.1} ${h * 0.36} ${-w * 0.24} ${h * 0.3} Z`} fill="#93603a" {...st()} />
      <path d={`M${-w * 0.26} ${-h * 0.02} L${w * 0.26} ${-h * 0.04} L${w * 0.25} ${h * 0.1} C${w * 0.1} ${h * 0.14} ${-w * 0.1} ${h * 0.14} ${-w * 0.25} ${h * 0.1} Z`} fill="#b98557" {...st()} />
      <rect x={-8} y={h * 0.07} width={16} height={14} rx={3} fill={OURO} {...st(2.6)} />
      <path d={`M${w * 0.18} ${-h * 0.36} l26 6 l-4 24 l-26 -6 Z`} fill="#d9bd8a" {...st(2.6)} />
      <Fio d={`M${w * 0.2} ${-h * 0.33} l20 5 M${w * 0.19} ${-h * 0.3} l18 4`} sw={2} op={0.6} cor={L} />
      <Fio d={`M${-w * 0.38} ${-h * 0.2} q-6 40 2 90 M${w * 0.36} ${-h * 0.16} q8 36 0 80`} sw={2.6} op={0.35} cor={L} />
      {/* cordão da boca */}
      <path d={`M${-w / 2 + 14} ${-h / 2 + 22} C${-w / 4} ${-h / 2 + 36} ${w / 4} ${-h / 2 + 36} ${w / 2 - 14} ${-h / 2 + 22}`} stroke={L} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M${-w / 2 + 14} ${-h / 2 + 22} C${-w / 4} ${-h / 2 + 36} ${w / 4} ${-h / 2 + 36} ${w / 2 - 14} ${-h / 2 + 22}`} stroke="#d9bd8a" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Pedra-peso grande: rochedo irregular de base achatada (base na origem; ≈ w×h). `rachas` desenha as rachaduras. */
export const PedraPeso: React.FC<{ w?: number; h?: number; cor?: string; rachas?: boolean; rotulo?: string; seed?: number }> = ({ w = 300, h = 210, cor = "#a39a90", rachas = true, rotulo, seed = 4 }) => (
  <g>
    <path d={rochaPath(0, -h / 2, w / 2, h / 2, seed, 8, 0.12, true)} fill={cor} {...st(4.5)} />
    <path d={rochaPath(-w * 0.12, -h * 0.66, w * 0.26, h * 0.2, seed + 3, 6, 0.1)} fill={mixCor(cor, "#ffffff", 0.28)} opacity={0.75} />
    <path d={`M${-w * 0.44} ${-h * 0.18} C${-w * 0.2} ${-h * 0.04} ${w * 0.2} ${-h * 0.04} ${w * 0.44} ${-h * 0.2} L${w * 0.47} -6 C${w * 0.2} 2 ${-w * 0.2} 2 ${-w * 0.47} -6 Z`} fill="#3b2a3a" opacity={0.13} />
    {rachas && <path d={`M${w * 0.1} ${-h * 0.96} l-12 ${h * 0.18} l16 ${h * 0.1} l-10 ${h * 0.14} M${-w * 0.32} ${-h * 0.32} l26 -8 l10 14 M${w * 0.32} ${-h * 0.46} q-18 10 -28 0`} fill="none" {...st(3)} opacity={0.55} />}
    <Fio d={`M${-w * 0.2} ${-h * 0.2} q14 -6 28 0 M${w * 0.16} ${-h * 0.7} q10 4 14 14`} sw={2.4} op={0.35} cor={L} />
    {rotulo && <text x={0} y={-h * 0.38} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={Math.min(56, (w * 1.3) / rotulo.length)} fill={CREME} stroke={L} strokeWidth={6} paintOrder="stroke">{rotulo}</text>}
  </g>
);

/** gotas de suor voando da cabeça (coordenadas da Ovelha2) */
const SuorOv: React.FC<{ a: number; k: number }> = ({ a, k }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const l = i % 2 ? 1 : -1, ph = (a * 1.3 + i * 0.37) % 1;
      const x = l * (70 + ph * 40), y = -240 + ph * ph * 90 - ph * 30;
      return <path key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${l * (40 + ph * 30)}) scale(${f1(k * (1 - ph * 0.5))})`} d="M0 -12 q9 13 0 19 q-9 -6 0 -19 z" fill="#bfe3f2" {...st(2.6)} opacity={cl((1 - ph) * 3)} />;
    })}
  </g>
);

/**
 * Ovelha arrastando a MOCHILA de pedras: curvada pra frente (vira pro lado `lado`), cascos nas alças, suando.
 * `peso` 0..1 = quanto verga; `andar` liga o passinho com `a`; `mochila` false = aliviada (sem a mochila).
 */
export const OvelhaMochila: React.FC<Ovelha2Props & { a?: number; peso?: number; suor?: number; andar?: boolean; mochila?: boolean; lado?: 1 | -1 }> = ({
  a = 0, peso = 1, suor = 1, andar = true, mochila = true, lado = 1, expr = "medo", ...p
}) => {
  const ciclo = andar ? Math.sin(a * Math.PI * 1.8) : 0;
  const bob = andar ? -Math.abs(ciclo) * 7 : 0;
  const lean = lado * (4 + 8 * peso);
  const sx = 1 + 0.05 * peso, sy = 1 - 0.07 * peso;
  const alca = (l: number) => `M${l * 26} -122 C${l * 44} -128 ${l * 62} -112 ${l * 66} -70`;
  return (
    <g transform={`translate(0 ${f1(bob)}) rotate(${f1(lean)}) scale(${f1(sx)} ${f1(sy)})`}>
      <OvelhaCamadas
        p={{ ...p, expr, vira: p.vira ?? lado * 0.35, incl: p.incl ?? lado * 6, orelha: p.orelha ?? 0.4 * peso, passo: ciclo * 0.8, maoE: p.maoE ?? [-36, -104], maoD: p.maoD ?? [36, -104] }}
        sombra={false}
        tras={mochila && <g transform={`translate(${-lado * 50} -168) rotate(${-lado * 6})`}><MochilaPedras /></g>}
        meio={mochila && <g>{[-1, 1].map((l) => <g key={l} fill="none"><path d={alca(l)} stroke={L} strokeWidth={19} strokeLinecap="round" /><path d={alca(l)} stroke="#93603a" strokeWidth={11} strokeLinecap="round" /></g>)}</g>}
        frente={suor > 0 && <SuorOv a={a} k={suor} />}
      />
    </g>
  );
};

/**
 * Ovelha com uma PEDRA grande nas costas (segura por cima dos ombros). `treme` 0..1 (com `a`) = tremendo de peso;
 * `peso` 0..1 = verga. Quando as MaosLuz amparam, ponha treme 0 e expr "doce".
 */
export const OvelhaPedra: React.FC<Ovelha2Props & { a?: number; treme?: number; peso?: number; suor?: number; pedra?: N }> = ({ a = 0, treme = 1, peso = 1, suor = 0.6, expr = "medo", pedra, ...p }) => {
  const tx = Math.sin(a * 55) * 3.2 * treme, sy = 1 - 0.08 * peso, sx = 1 + 0.05 * peso;
  return (
    <g transform={`translate(${f1(tx)} 0) scale(${f1(sx)} ${f1(sy)})`}>
      <OvelhaCamadas
        p={{ ...p, expr, orelha: p.orelha ?? 0.5 * peso, maoE: p.maoE ?? [-92, -220], maoD: p.maoD ?? [92, -220], incl: p.incl ?? Math.sin(a * 40) * 2 * treme }}
        sombra={false}
        tras={<g transform="translate(0 -196)">{pedra ?? <PedraPeso w={290} h={190} />}</g>}
        frente={suor > 0 && <SuorOv a={a} k={suor} />}
      />
    </g>
  );
};

/* ================================================================== BOLA DE RABISCOS */
const rabisco = (seed: number, r: number) => {
  // novelo: pontos espalhados por DENTRO do disco (não só na borda), ligados por curvas → emaranhado
  const g = rng(seed);
  const n = 12, pts: Pt[] = [];
  let ang = g() * 6.28;
  for (let i = 0; i < n; i++) {
    ang += 2.0 + g() * 1.6;
    const rr = r * (0.5 + 0.5 * Math.sqrt(g()));
    pts.push([Math.cos(ang) * rr, Math.sin(ang) * rr * 0.92]);
  }
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i < n - 1; i++) d += ` Q${f1(pts[i][0])} ${f1(pts[i][1])} ${f1((pts[i][0] + pts[i + 1][0]) / 2)} ${f1((pts[i][1] + pts[i + 1][1]) / 2)}`;
  return d;
};
/**
 * Bola de rabiscos (os pensamentos que não desligam). Centro na origem. `junta` 0 = rabiscos soltos girando em volta
 * (raio ≈ 3r), 1 = bola apertada de raio r. `luz` 0..1 = vira luz dourada. `a` = giro.
 */
export const BolaRabiscos: React.FC<{ r?: number; junta?: number; a?: number; luz?: number; n?: number; seed?: number }> = ({ r = 46, junta = 1, a = 0, luz = 0, n = 6, seed = 1 }) => {
  const j = suave(junta);
  const cor = mixCor("#4d4048", "#e8a93a", luz);
  return (
    <g>
      {luz > 0 && <circle r={r * 1.8} fill={OURO_C} opacity={0.7 * luz} filter="url(#bri2)" />}
      {j > 0.4 && <circle r={r * 1.02} fill={mixCor("#f1e7d4", "#fff3c4", luz)} stroke={cor} strokeWidth={3.4} opacity={cl((j - 0.4) * 2.5)} />}
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + a * (0.8 + i * 0.07);
        const R = lerp(r * 2.6 + (i % 2) * 30, 0, j);
        const x = Math.cos(ang) * R, y = Math.sin(ang) * R * 0.7;
        const s = lerp(1.5, 1, j);
        return (
          <g key={i} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 60 + i * 50) % 360)}) scale(${f1(s)})`}>
            <path d={rabisco(seed * 13 + i, r * lerp(0.7, 1.08, j))} fill="none" stroke={cor} strokeWidth={lerp(3.8, 3, j)} strokeLinecap="round" strokeLinejoin="round" opacity={lerp(1, 0.85, j)} />
          </g>
        );
      })}
      {luz > 0.5 && [0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90 + a * 30}) translate(${r * 1.4} 0)`} d="M0 -10 L3 -3 L10 0 L3 3 L0 10 L-3 3 L-10 0 L-3 -3 Z" fill="#fffbe6" opacity={(luz - 0.5) * 2} />)}
    </g>
  );
};

/** posição da bola na mão da OvelhaLanca (coordenadas da ovelha, pés na origem) */
export const maoBola = (k: number): Pt => {
  const kp = poseLanca(k);
  if (k < 0.3) return [0, -128];
  const m = maoOvelha(1, kp.maoD);
  return [m[0], m[1] - 30];
};
const poseLanca = (k: number) => {
  // 0 junta (as duas mãos no peito) → 0.5 arma (mão direita atrás/alto) → 1 lança (braço esticado pro alto)
  const P = [
    { maoE: [-36, -116] as Pt, maoD: [36, -116] as Pt, rot: 0, vira: 0 },
    { maoE: [-96, -160] as Pt, maoD: [92, -206] as Pt, rot: -7, vira: -0.15 },
    { maoE: [-70, -70] as Pt, maoD: [24, -240] as Pt, rot: 5, vira: 0.1 },
  ];
  const i = k < 0.5 ? 0 : 1, t = suave(k < 0.5 ? k / 0.5 : (k - 0.5) / 0.5);
  return { maoE: lerpPt(P[i].maoE, P[i + 1].maoE, t), maoD: lerpPt(P[i].maoD, P[i + 1].maoD, t), rot: lerp(P[i].rot, P[i + 1].rot, t), vira: lerp(P[i].vira, P[i + 1].vira, t) };
};
/**
 * Ovelha que JUNTA os rabiscos numa bola e LANÇA pro alto. `k` 0 = segura a bola no peito, 0.5 = arma, 1 = lançou.
 * `bola` desenha a bola na mão (desligue depois de soltar e anime BolaRabiscos a partir de maoBola(k)).
 */
export const OvelhaLanca: React.FC<Ovelha2Props & { k?: number; a?: number; bola?: boolean; luz?: number }> = ({ k = 0, a = 0, bola = true, luz = 0, expr, ...p }) => {
  const ps = poseLanca(k);
  const ex = expr ?? (k < 0.3 ? "firme" : k < 0.8 ? "firme" : "feliz");
  const b = maoBola(k);
  return (
    <g transform={`rotate(${f1(ps.rot)})`}>
      <OvelhaCamadas
        p={{ ...p, expr: ex, maoE: ps.maoE, maoD: ps.maoD, vira: p.vira ?? ps.vira, olhar: p.olhar ?? (k > 0.3 ? [3, -5] : [0, 2]) }}
        frente={bola && k < 0.95 && <g transform={`translate(${f1(b[0])} ${f1(b[1])})`}><BolaRabiscos r={38} a={a} luz={luz} /></g>}
      />
      {bola && k < 0.95 && k >= 0.3 && <CascoPorCima l={1} mao={ps.maoD} />}
      {bola && k < 0.3 && [-1, 1].map((l) => <CascoPorCima key={l} l={l} mao={l < 0 ? ps.maoE : ps.maoD} />)}
    </g>
  );
};
