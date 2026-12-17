// Ep. 18 — LUZ DE DEUS (sempre luz dourada, sem rosto): mãos de luz que amparam, sentinela de luz de guarda,
// raio do alto, e o CASTELO DA MENTE (corte da cabeça com a paz de sentinela no portão).
import React from "react";
import { Fio, laPath, Pt } from "../../estilo/v2/base";
import { cl, f1, L, lerp, LUZ, OURO, OURO_C, OURO_E, st, suave } from "./elenco_util";

const BORDA = "#d9a13a";
const Brilho: React.FC<{ x: number; y: number; r?: number; op?: number }> = ({ x, y, r = 12, op = 1 }) => (
  <path transform={`translate(${f1(x)} ${f1(y)}) scale(${f1(r / 12)})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#fffbe6" stroke={OURO_E} strokeWidth={1.4} opacity={op} />
);
const Faiscas: React.FC<{ a: number; n?: number; w: number; h: number; y0?: number; seed?: number; op?: number }> = ({ a, n = 7, w, h, y0 = 0, seed = 1, op = 1 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const ph = (a * 0.35 + i / n + seed * 0.13) % 1;
      const x = Math.sin(i * 12.9898 + seed) * w * 0.5;
      return <Brilho key={i} x={x + Math.sin(a * 2 + i) * 6} y={y0 - ph * h} r={6 + (i % 3) * 3} op={op * Math.sin(ph * Math.PI)} />;
    })}
  </g>
);

/* ------------------------------------------------------------------ MÃOS DE LUZ */
// mão direita (palma pra cima, em concha), origem = ponto de apoio (centro de cima da palma, lado de dentro)
const PALMA = "M-4 -6 C-10 28 22 78 84 88 C140 96 196 74 220 30 C228 14 230 -2 226 -14 C200 -2 150 6 100 6 C60 6 22 0 -4 -6 Z";
const DEDOS: [number, number, number][] = [[196, -40, -18], [222, -28, -2], [236, -6, 16], [238, 20, 34]];
const MaoLuz: React.FC<{ id: string }> = ({ id }) => (
  <g>
    {/* braço que some pra baixo */}
    <path d="M60 70 C76 140 96 220 120 300 L236 290 C214 210 200 130 190 64 Z" fill={`url(#${id}br)`} />
    {DEDOS.map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <rect x={-15} y={-34} width={30} height={64} rx={15} fill={`url(#${id}g)`} stroke={BORDA} strokeWidth={4} />
        <path d="M-6 -24 L-6 0" stroke="#fffbe6" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
      </g>
    ))}
    {/* polegar (lado de dentro, deitado) */}
    <g transform="translate(26 -10) rotate(-64)">
      <rect x={-15} y={-40} width={30} height={60} rx={15} fill={`url(#${id}g)`} stroke={BORDA} strokeWidth={4} />
    </g>
    <path d={PALMA} fill={`url(#${id}g)`} stroke={BORDA} strokeWidth={4} strokeLinejoin="round" />
    <path d="M24 20 C60 42 120 46 180 30" fill="none" stroke="#fffbe6" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    <Fio d="M60 52 C100 64 150 60 190 44" sw={2.6} op={0.35} cor={OURO_E} />
  </g>
);
/**
 * Duas grandes MÃOS DE LUZ dourada, palmas pra cima em concha, amparando POR BAIXO. Origem = ponto de apoio
 * (o que é sustentado fica em cima da origem). Largura ≈ 2·(w/2+240)·s. `k` 0..1 = surge de baixo; `a` = brilho vivo.
 */
export const MaosLuz: React.FC<{ id?: string; k?: number; a?: number; s?: number; abre?: number }> = ({ id = "mluz", k = 1, a = 0, s = 1, abre = 0 }) => {
  const kk = suave(k), pul = 0.85 + 0.15 * Math.sin(a * 3);
  return (
    <g transform={`translate(0 ${f1((1 - kk) * 220)}) scale(${s})`} opacity={cl(k * 1.6)}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff8da" /><stop offset="0.55" stopColor={OURO_C} /><stop offset="1" stopColor={OURO} />
        </linearGradient>
        <linearGradient id={`${id}br`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={OURO_C} stopOpacity={0.95} /><stop offset="1" stopColor={OURO_C} stopOpacity={0} />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={40} rx={420} ry={190} fill={LUZ} opacity={0.7 * pul} filter="url(#nev2)" />
      <ellipse cx={0} cy={30} rx={300} ry={120} fill={OURO_C} opacity={0.5 * pul} filter="url(#bri2)" />
      {[-1, 1].map((l) => <g key={l} transform={`scale(${l} 1) translate(${6 + abre * 40} 0) rotate(${-abre * 8})`}><MaoLuz id={id} /></g>)}
      <Faiscas a={a} n={8} w={520} h={240} y0={40} />
    </g>
  );
};

/* ------------------------------------------------------------------ SENTINELA DE LUZ */
/**
 * SENTINELA DE LUZ (a paz de Deus de guarda, sem rosto): aura alta, escudo dourado com pomba gravada e lança de luz
 * em pé ao lado. Base na origem; altura ≈ h. `k` 0..1 = acende/surge; `a` = brilho, raios girando e faíscas subindo.
 * `firme` 0..1 = "bate" a lança no chão (pequeno pulo do brilho, use na entrada).
 */
export const SentinelaLuz: React.FC<{ id?: string; a?: number; k?: number; h?: number; firme?: number }> = ({ id = "sent", a = 0, k = 1, h = 430, firme = 0 }) => {
  const kk = suave(k), pul = 0.85 + 0.15 * Math.sin(a * 2.6);
  const sw = 190, sh = 230, sy = -h * 0.46;
  const esc = `M${-sw / 2} ${sy - sh / 2} C${-sw / 4} ${sy - sh / 2 - 16} ${sw / 4} ${sy - sh / 2 - 16} ${sw / 2} ${sy - sh / 2} C${sw / 2 + 4} ${sy + sh * 0.1} ${sw * 0.3} ${sy + sh * 0.38} 0 ${sy + sh / 2} C${-sw * 0.3} ${sy + sh * 0.38} ${-sw / 2 - 4} ${sy + sh * 0.1} ${-sw / 2} ${sy - sh / 2} Z`;
  return (
    <g transform={`scale(${f1(lerp(0.6, 1, kk))} ${f1(kk)})`} opacity={cl(k * 1.5)}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe8" /><stop offset="0.6" stopColor={OURO_C} /><stop offset="1" stopColor={OURO} />
        </linearGradient>
        <radialGradient id={`${id}a`} cx="0.5" cy="0.55" r="0.5">
          <stop offset="0" stopColor="#fff8da" stopOpacity={0.95} /><stop offset="0.6" stopColor={OURO_C} stopOpacity={0.5} /><stop offset="1" stopColor={OURO_C} stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* aura (o "corpo" de luz, sem rosto) */}
      <ellipse cx={0} cy={-h * 0.5} rx={h * 0.42} ry={h * 0.62} fill={`url(#${id}a)`} opacity={pul} />
      <ellipse cx={0} cy={-h * 0.55} rx={110} ry={h * 0.5} fill={LUZ} opacity={0.55 * pul + 0.3 * firme} filter="url(#bri2)" />
      {/* raios girando atrás do escudo */}
      <g transform={`translate(0 ${sy}) rotate(${f1(a * 12)})`} opacity={0.45 * pul}>
        {Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M-10 -${sh * 0.5} L0 -${sh * 0.95 + (i % 2) * 40} L10 -${sh * 0.5} Z`} fill={OURO_C} />)}
      </g>
      {/* lança de luz */}
      <g transform={`translate(${sw / 2 + 34} 0)`}>
        <ellipse cx={0} cy={-h - 10} rx={40} ry={52} fill={LUZ} opacity={0.8 * pul + 0.2 * firme} filter="url(#bri2)" />
        <path d={`M0 0 L0 ${-h + 30}`} stroke={BORDA} strokeWidth={15} strokeLinecap="round" />
        <path d={`M0 0 L0 ${-h + 30}`} stroke="#fff3c4" strokeWidth={8} strokeLinecap="round" />
        <path d={`M0 ${-h - 46} C12 ${-h - 14} 14 ${-h + 14} 0 ${-h + 34} C-14 ${-h + 14} -12 ${-h - 14} 0 ${-h - 46} Z`} fill={`url(#${id}g)`} stroke={BORDA} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-10} y={-h + 28} width={20} height={14} rx={4} fill={OURO} stroke={BORDA} strokeWidth={3} />
      </g>
      {/* escudo */}
      <path d={esc} fill={`url(#${id}g)`} stroke={BORDA} strokeWidth={5} strokeLinejoin="round" />
      <path d={esc} fill="none" stroke="#fffbe6" strokeWidth={4} transform={`translate(0 ${sy}) scale(0.84) translate(0 ${-sy})`} opacity={0.9} />
      {/* pomba gravada */}
      <g transform={`translate(0 ${sy - 6}) scale(0.9)`} fill="none" stroke={OURO_E} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-40 10 C-20 -4 4 -4 22 4 C30 -6 40 -8 46 -2 C40 2 36 8 30 10 C20 30 -10 34 -40 10 Z" fill="#fff6d6" />
        <path d="M-6 0 C-14 -30 -30 -46 -56 -56 C-40 -30 -30 -12 -18 2" fill="#fff6d6" />
        <path d="M8 -2 C10 -34 24 -52 48 -64 C40 -36 32 -16 20 0" fill="#fff6d6" />
      </g>
      <Faiscas a={a} n={9} w={sw * 1.8} h={h * 0.9} y0={-20} seed={3} op={0.9} />
      <ellipse cx={0} cy={2} rx={170} ry={16} fill={OURO_C} opacity={0.55 * pul + 0.3 * firme} filter="url(#bri2)" />
    </g>
  );
};

/* ------------------------------------------------------------------ RAIO DE LUZ */
/** Feixe de luz dourada vindo do alto. Origem = onde a luz pousa (centro de baixo); topo em −h. `k` 0..1 = acende. */
export const RaioLuz: React.FC<{ id?: string; a?: number; k?: number; w?: number; h?: number; topo?: number }> = ({ id = "raio", a = 0, k = 1, w = 300, h = 900, topo = 90 }) => {
  const kk = suave(k), pul = 0.85 + 0.15 * Math.sin(a * 2.4);
  return (
    <g opacity={kk}>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffbe8" stopOpacity={0.95} /><stop offset="0.7" stopColor={OURO_C} stopOpacity={0.55} /><stop offset="1" stopColor={OURO_C} stopOpacity={0.15} />
        </linearGradient>
      </defs>
      <path d={`M${-topo / 2 - 30} ${-h} L${topo / 2 + 30} ${-h} L${w / 2 + 60} 0 L${-w / 2 - 60} 0 Z`} fill={LUZ} opacity={0.35 * pul} filter="url(#bri2)" />
      <path d={`M${-topo / 2} ${-h} L${topo / 2} ${-h} L${w / 2} 0 L${-w / 2} 0 Z`} fill={`url(#${id}g)`} opacity={pul} style={{ mixBlendMode: "screen" }} />
      {[-0.25, 0.1, 0.32].map((u, i) => <path key={i} d={`M${f1(u * topo)} ${-h} L${f1(u * w)} 0`} stroke="#fffbe6" strokeWidth={10 - i * 2} opacity={0.35 + 0.15 * Math.sin(a * 3 + i)} />)}
      <ellipse cx={0} cy={0} rx={w * 0.7} ry={40} fill={LUZ} opacity={0.8 * pul} filter="url(#bri2)" />
      <Faiscas a={a} n={8} w={w * 0.8} h={h * 0.8} y0={-20} seed={5} />
    </g>
  );
};

/* ------------------------------------------------------------------ CASTELO DA MENTE */
/** coordenadas úteis do CasteloMente (origem = base do pescoço): porta do portão e centro da janela de corte */
export const CASTELO = { porta: [-30, -308] as Pt, janela: [-40, -400] as Pt, raio: 196 } as const;
/**
 * Corte da cabeça do PAULO de perfil (virado pra direita) em estilo desenho: dentro, numa "janela" redonda tracejada,
 * um castelinho da mente com portão. `porta` 0..1 abre o portão; `sentinela` põe a SentinelaLuz de guarda no portão;
 * `k` 0..1 = a janela de corte se abre (círculo cresce). Origem = base do pescoço; ≈ 640×640.
 */
export const CasteloMente: React.FC<{ id?: string; a?: number; k?: number; porta?: number; sentinela?: boolean; luz?: number }> = ({ id = "cm", a = 0, k = 1, porta = 0, sentinela = true, luz = 1 }) => {
  const [jx, jy] = CASTELO.janela, R = CASTELO.raio * suave(k);
  const cid = `${id}j`;
  const pele = "#ecbd96";
  const cabeca = "M-150 0 C-150 -60 -170 -110 -230 -170 C-290 -240 -296 -400 -220 -500 C-150 -590 40 -610 140 -520 C200 -466 226 -400 226 -340 C236 -320 262 -296 270 -270 C276 -256 262 -248 246 -248 C250 -226 244 -206 230 -196 L190 -170 C150 -130 110 -100 70 -90 L70 0 Z";
  return (
    <g>
      {/* cabeça de perfil */}
      <path d={cabeca} fill={pele} {...st(5)} />
      <path d="M70 -90 L70 0" stroke="#d99f78" strokeWidth={10} opacity={0.4} />
      {/* orelha */}
      <path d="M-40 -330 C-70 -352 -96 -320 -88 -286 C-82 -258 -56 -246 -36 -262" fill={pele} {...st(5)} />
      <path d="M-56 -314 C-72 -310 -74 -290 -62 -280" fill="none" {...st(3.4)} opacity={0.6} />
      {/* barba grisalha */}
      <path d="M-30 -230 C-10 -180 40 -110 110 -96 C150 -100 190 -140 214 -190 C220 -206 216 -222 206 -230 C190 -214 160 -206 140 -214 C110 -226 60 -230 -30 -230 Z" fill="#cfc8bc" {...st(5)} />
      <Fio d="M40 -170 q20 30 40 46 M120 -170 q10 26 30 34" sw={3} op={0.4} cor={L} />
      <path d="M150 -212 q20 6 40 -4" fill="none" {...st(3.4)} />
      {/* olho fechado sereno + sobrancelha + bochecha */}
      <path d="M150 -330 q14 10 30 0" fill="none" {...st(4.5)} />
      <path d="M144 -362 q20 -10 40 -2" fill="none" stroke="#b9b1a4" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={170} cy={-290} rx={18} ry={10} fill="#eda79c" opacity={0.6} />
      {/* tufo grisalho atrás */}
      <path d={laPath(-150, -330, 40, 60, 8, 77, 0.3)} fill="#d8d2c6" {...st(4)} />
      {/* JANELA DE CORTE */}
      {R > 2 && (
        <g>
          <clipPath id={cid}><circle cx={jx} cy={jy} r={R} /></clipPath>
          <circle cx={jx} cy={jy} r={R + 10} fill="#f2c9a6" stroke={L} strokeWidth={5} />
          <g clipPath={`url(#${cid})`}>
            <rect x={jx - 260} y={jy - 260} width={520} height={520} fill="#efe3f6" />
            <circle cx={jx} cy={jy + 40} r={200} fill="#fff4d6" opacity={0.6 * luz} filter="url(#nev2)" />
            {/* nuvenzinhas de fundo e chão (morros) */}
            <path d={`M${jx - 260} ${jy + 70} C${jx - 160} ${jy + 30} ${jx - 60} ${jy + 60} ${jx} ${jy + 50} C${jx + 80} ${jy + 40} ${jx + 160} ${jy + 30} ${jx + 260} ${jy + 70} L${jx + 260} ${jy + 260} L${jx - 260} ${jy + 260} Z`} fill="#b7d39a" {...st(4)} />
            <path d={`M${jx - 260} ${jy + 130} C${jx - 140} ${jy + 110} ${jx + 120} ${jy + 120} ${jx + 260} ${jy + 140} L${jx + 260} ${jy + 260} L${jx - 260} ${jy + 260} Z`} fill="#9cc07c" {...st(4)} />
            {/* castelo */}
            <g transform={`translate(${jx + 10} ${jy + 92})`}>
              <path d="M-120 0 L-120 -96 L-104 -96 L-104 -82 L-88 -82 L-88 -96 L-72 -96 L-72 0 Z" fill="#e9dcc0" {...st(4)} />
              <path d="M72 0 L72 -96 L88 -96 L88 -82 L104 -82 L104 -96 L120 -96 L120 0 Z" fill="#e9dcc0" {...st(4)} />
              <path d="M-74 0 L-74 -70 L-60 -70 L-60 -58 L-44 -58 L-44 -70 L-28 -70 L-28 -58 L-12 -58 L-12 -70 L12 -70 L12 -58 L28 -58 L28 -70 L44 -70 L44 -58 L60 -58 L60 -70 L74 -70 L74 0 Z" fill="#f3e8d0" {...st(4)} />
              {[-96, 96].map((x) => (
                <g key={x}>
                  <path d={`M${x - 30} -96 L${x} -140 L${x + 30} -96 Z`} fill="#c96a52" {...st(4)} />
                  <path d={`M${x} -140 L${x} -170`} {...st(3)} />
                  <path d={`M${x} -170 L${x + 26} ${-162 + Math.sin(a * 6 + x) * 3} L${x} -154 Z`} fill={OURO} {...st(3)} />
                  <rect x={x - 7} y={-70} width={14} height={20} rx={7} fill="#6b4a3a" {...st(2.6)} />
                </g>
              ))}
              {/* portão */}
              <path d="M-30 0 L-30 -40 C-30 -60 30 -60 30 -40 L30 0 Z" fill="#4a3428" {...st(4)} />
              <g transform={`translate(-30 0) scale(${f1(1 - 0.85 * suave(porta))} 1)`}>
                <path d="M0 0 L0 -40 C0 -52 14 -58 30 -60 L30 0 Z" fill="#a37450" {...st(3)} />
                <path d="M8 -8 L8 -40 M18 -6 L18 -48" stroke={L} strokeWidth={2.4} opacity={0.5} />
              </g>
              <g transform={`translate(30 0) scale(${f1(-(1 - 0.85 * suave(porta)))} 1)`}>
                <path d="M0 0 L0 -40 C0 -52 14 -58 30 -60 L30 0 Z" fill="#a37450" {...st(3)} />
                <path d="M8 -8 L8 -40 M18 -6 L18 -48" stroke={L} strokeWidth={2.4} opacity={0.5} />
              </g>
              <path d="M-16 0 L-12 30 L12 30 L16 0" fill="#d9c8a6" opacity={0.8} />
            </g>
            {sentinela && <g transform={`translate(${CASTELO.porta[0] + 52} ${CASTELO.porta[1] + 16}) scale(0.34)`}><SentinelaLuz id={`${id}s`} a={a} k={luz} /></g>}
          </g>
          <circle cx={jx} cy={jy} r={R} fill="none" stroke={L} strokeWidth={5} strokeDasharray="18 12" />
        </g>
      )}
    </g>
  );
};
void lerp;
