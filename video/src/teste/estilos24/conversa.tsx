// C) CONVERSA: a história chega como mensagem no celular de quem assiste, e a Bíblia "entra no grupo" e responde.
import React from "react";
import { useCurrentFrame } from "remotion";
import { acao, tremor } from "../../estilo/dinamica";
import { mola, pisca } from "../../episodios/04-como-vai-ser-o-ceu/kit";
import { Base, c01, falando, IRMAO, k01, L, lerp, MAE, O, P, Prato, PRIMO, TT } from "./comum";

const VERDE = "#2f7f83", R = "#c8432c";
const Avatar: React.FC<{ x: number; y: number; r: number; cor: string; id: string; k?: number; children: React.ReactNode }> = ({ x, y, r, cor, id, k = 1, children }) => (
  k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><clipPath id={id}><circle r={r} /></clipPath><circle r={r} fill={cor} /><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={L} strokeWidth={7} /></g>
);
type M = { y: number; w: number; h: number; nome: string; corN: string; txt: React.ReactNode[]; tam?: number; hora?: string; fundo?: string; k: number; brilho?: boolean };
const Msg: React.FC<M> = ({ y, w, h, nome, corN, txt, tam = 78, hora = "", fundo = "#fffdf6", k, brilho }) => (
  k <= 0 ? null : (
    <g transform={`translate(222 ${y + h / 2}) scale(${k}) translate(-222 ${-(y + h / 2)})`}>
      {brilho && <rect x={246} y={y - 16} width={w + 32} height={h + 32} rx={56} fill="#ffd34f" opacity={0.55} filter="url(#bri2)" />}
      <rect x={262} y={y} width={w} height={h} rx={42} fill="#7d5a3c" opacity={0.18} transform="translate(6 12)" />
      <path d={`M262 ${y + 26} L222 ${y + 16} Q250 ${y + 44} 262 ${y + 76} Z`} fill={fundo} stroke={L} strokeWidth={7} strokeLinejoin="round" />
      <rect x={262} y={y} width={w} height={h} rx={42} fill={fundo} stroke={L} strokeWidth={7} /><rect x={257} y={y + 36} width={14} height={30} fill={fundo} />
      <text x={304} y={y + 62} fontFamily="Lon" fontSize={44} fill={corN}>{nome}</text>
      {txt.map((t, i) => <text key={i} x={304} y={y + 62 + tam * 0.98 * (i + 1)} fontFamily="Lon" fontSize={tam} fill={L}>{t}</text>)}
      <text x={262 + w - 34} y={y + 54} fontFamily="Pat" fontSize={34} fill="#9b8166" textAnchor="end">{hora}</text>
    </g>
  )
);
const Livro: React.FC = () => (
  <g transform="scale(1.5)" stroke={L} strokeWidth={3.4} strokeLinejoin="round"><path d="M-34 -26 Q-16 -36 0 -26 Q16 -36 34 -26 V24 Q16 14 0 24 Q-16 14 -34 24 Z" fill="#fffdf6" /><path d="M0 -26 V24" /><path d="M14 -20 V8 M6 -11 H22" stroke={R} strokeWidth={5} strokeLinecap="round" /></g>
);
const Celular: React.FC<{ a: number }> = ({ a }) => (
  <g transform="translate(-14 -88) rotate(-7)"><rect x={-44} y={-58} width={86} height={122} rx={14} fill="#2b1d17" stroke={L} strokeWidth={4} /><rect x={-36} y={-47} width={70} height={98} rx={5} fill="#fff4d6" />{[0, 1, 2].map((i) => <rect key={i} x={-28 + (i === 1 ? 14 : 0)} y={-38 + i * 26} width={42} height={16} rx={8} fill={i === 1 ? "#cfe9c4" : "#e5cfa4"} opacity={0.5 + 0.5 * Math.abs(Math.sin(a * 2 + i))} />)}</g>
);
const Cab: React.FC<{ t: React.ReactNode; k?: number }> = ({ t, k = 1 }) => (
  <g transform={`translate(0 ${-230 * (1 - k)})`}><rect y={-60} width={1920} height={278} fill={VERDE} /><path d="M0 218 H1920" stroke={L} strokeWidth={8} /><text x={960} y={158} fontFamily="Lon" fontSize={132} fill="#fffaf0" textAnchor="middle">{t}</text></g>
);
export const Conversa: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const pop = (t: number) => mola(a, t, { damping: 13, stiffness: 230 });
  const [tx, ty] = tremor(a, [TT.E, TT.C, TT.V], 18, 0.35);
  // conversa 1 rola pra cima no "Esquece" e a conversa 2 (o contato da 1ª pessoa) entra de lado
  const rola = mola(a, TT.E - 0.12, { damping: 18, stiffness: 150 }), troca = mola(a, TT.P1 - 0.1, { damping: 19, stiffness: 150 });
  const kE = acao(a, TT.E, 0, 1, { prep: 0.01, dur: 0.1, sobra: 0.14 });
  const puls = (t: number) => 1 + 0.045 * Math.max(0, Math.sin(k01(a, t, t + 0.45) * Math.PI));
  const corta = acao(a, TT.V + 1.35, 0, 1, { prep: 0.1, dur: 0.12, sobra: 0.06 });
  const digita = a > TT.M + 0.95 && a < TT.E, rasc = "tá bom, vou m".slice(0, Math.floor(k01(a, TT.M + 0.95, TT.E - 0.15) * 14));
  const expr = a < TT.I ? "medo" : a < TT.M ? "surpresa" : a < TT.E ? "triste" : a < TT.N ? "surpresa" : a < TT.C ? "feliz" : a < TT.P1 ? "medo" : a < TT.V ? "firme" : a < TT.V + 1.35 ? "surpresa" : "ri";
  return (
    <Base fundo="#f6e6c4">
      <defs>
        <pattern id="dood" width={260} height={260} patternUnits="userSpaceOnUse" patternTransform={`translate(0 ${-rola * 300}) rotate(-8)`}>
          <g fill="none" stroke="#d9bd8c" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={0.75}><path d="M50 30 V96 M30 52 H70" /><path d="M160 60 q-22 -32 -40 -6 q-8 20 40 48 q48 -28 40 -48 q-18 -26 -40 6 Z" /><path d="M40 170 h70 v46 h-70 Z M75 170 v46" /><path d="M170 190 q30 -34 60 0 q-30 34 -60 0 Z l-18 -16 v32 Z" /></g>
        </pattern>
        <linearGradient id="gC" x1="0" y1="0" x2="1" y2="0"><stop offset="0.3" stopColor="#f6e6c4" stopOpacity={0} /><stop offset="0.8" stopColor="#ffd98a" stopOpacity={0.95} /></linearGradient>
      </defs>
      <g transform={`translate(${tx} ${ty})`}>
        <rect x={-60} y={-60} width={2040} height={1200} fill="url(#dood)" /><rect x={-60} y={-60} width={2040} height={1200} fill="url(#gC)" />
        {/* ---------- conversa 1 */}
        <g transform={`translate(${-2300 * troca} ${-rola * 760})`}>
          <Avatar x={128} y={350} r={82} cor="#a9d3d6" id="av1"><P x={0} y={346} s={1.18} id="irC" {...IRMAO} expr="triste" piscar={pisca(a, 1)} /></Avatar>
          <Msg y={272} w={690} h={176} k={puls(TT.I)} nome="Irmão" corN={VERDE} txt={["me empresta 200?"]} hora="09:12" />
          <Msg y={478} w={810} h={176} k={puls(TT.I + 0.55)} nome="Irmão" corN={VERDE} txt={["é a última vez, eu juro"]} hora="09:12" />
          <Avatar x={128} y={778} r={82} cor="#f3c3a4" id="av2"><P x={0} y={346} s={1.18} id="maeC" {...MAE} expr="fala" boca={falando(a, TT.M, TT.M + 1.2)} piscar={pisca(a, 2)} /></Avatar>
          <Msg y={700} w={860} h={262} k={puls(TT.M)} nome="Mãe" corN={R} txt={["ajuda teu irmão.", "crente tem que ajudar!"]} hora="09:13" />
          {/* a Bíblia entra */}
          <Avatar x={128} y={1106} r={82} cor="#ffe39a" id="av3" k={pop(TT.E - 0.05)}><Livro /></Avatar>
          <Msg y={1028} w={950} h={236} k={kE} nome="Bíblia" corN="#b37a12" tam={150} txt={[<tspan key="e" fill={R}>ESQUECE.</tspan>]} fundo="#fff3c4" brilho hora="agora" />
          <g opacity={1}>
            {a > TT.N - 0.1 && <Msg y={1296} w={950} h={500} k={pop(TT.N - 0.05)} nome="Bíblia" corN="#b37a12" tam={84} txt={[<tspan key="q"><tspan fill={R}>4 pessoas</tspan> que você tem</tspan>, "que parar de socorrer"]} fundo="#fff3c4" />}
            {[0, 1, 2, 3].map((i) => {
              const k = pop(TT.N + 0.35 + i * 0.12), u = i === 3 ? acao(a, TT.C, 0, 1, { prep: 0.15, dur: 0.1, sobra: 0.14 }) : 0;
              return <g key={i} transform={`translate(${386 + i * 214} ${1664 - u * 18}) scale(${k * (1 + u * 0.2)})`}><circle r={86} fill={["#9ecb7d", "#ec8a63", "#8fcfce", "#ffd34f"][i]} stroke={L} strokeWidth={7} /><circle cy={-18} r={30} fill={L} /><path d="M-52 56 Q-46 14 0 14 Q46 14 52 56 A86 86 0 0 1 -52 56 Z" fill={L} /><text y={30} fontFamily="Lon" fontSize={86} fill="#fffdf6" textAnchor="middle">?</text>
                {i === 3 && u > 0 && <g transform={`translate(-14 104) rotate(5) scale(${Math.max(0, u) * 0.9})`}><rect x={-170} y={-46} width={340} height={88} rx={44} fill={R} stroke={L} strokeWidth={7} /><text y={24} fontFamily="Lon" fontSize={62} fill="#fffdf6" textAnchor="middle">na tua casa</text></g>}</g>;
            })}
          </g>
        </g>
        {/* ---------- conversa 2: o primo */}
        {troca > 0 && (
          <g transform={`translate(${1500 * (1 - troca)} ${-190 * mola(a, TT.V - 0.1, { damping: 18, stiffness: 160 })})`}>
            <Avatar x={128} y={350} r={82} cor="#cfe3a8" id="av4"><P x={0} y={346} s={1.18} id="prC" {...PRIMO} expr={corta > 0.5 ? "espanto" : "sorri"} /></Avatar>
            <Msg y={272} w={800} h={176} k={pop(TT.P1 + 0.1)} nome="Primo" corN="#5d8a35" txt={["manda um pix pro almoço?"]} tam={74} hora="13:40" />
            <Msg y={478} w={890} h={262} k={pop(TT.P1 + 0.7)} nome="Primo" corN="#5d8a35" txt={["procurar emprego? hoje não.", "acordei agora kkk"]} tam={74} hora="13:41" />
            <Avatar x={128} y={858} r={82} cor="#ffe39a" id="av5" k={pop(TT.V - 0.05)}><Livro /></Avatar>
            <Msg y={780} w={880} h={330} k={pop(TT.V)} nome="Bíblia · 2 Tessalonicenses 3:10" corN="#b37a12" tam={80} txt={["“se alguém não", "quiser trabalhar,", <tspan key="n" fill={R}>também não coma.”</tspan>]} fundo="#fff3c4" brilho hora="agora" />
          </g>
        )}
        {/* ---------- você, lendo */}
        <g transform={`translate(${tx * 0.5} 0)`}>
          <O x={1560 + (a > TT.E && a < TT.E + 0.4 ? Math.sin(a * 70) * 4 : 0)} y={lerp(1150, 1130, Math.abs(Math.sin(a * 1.6)))} s={2.75} id="ovC" expr={expr} orelha={a > TT.M && a < TT.E ? 0.5 : 0}
            maoD={[40, -92]} maoE={[-60, -96]} olhar={a < TT.E || (a > TT.P1 && a < TT.V) ? [-3.2, 3] : a < TT.E + 0.7 ? [0, 0] : [-3.4, 0]} vira={-0.45} incl={-5 + 2.4 * Math.sin(a * 2.1)} reacao={expr === "surpresa" || expr === "medo"} piscar={pisca(a, 1.4)}
            objPeito={corta > 0.3 && a > TT.V + 1.35 ? undefined : <Celular a={a} />} objFrente={a > TT.V + 1.35 ? <g transform={`translate(-10 ${lerp(-150, -70, c01(corta))})`}><Prato a={a} seco /></g> : undefined} />
          {(a < TT.I || digita) && (
            <g transform={`translate(${digita ? 1230 : 1236} ${digita ? 420 : 366})`}>
              {digita ? <g><rect x={-250} y={-66} width={470} height={126} rx={56} fill="#cfe9c4" stroke={L} strokeWidth={7} /><text x={-206} y={24} fontFamily="Lon" fontSize={70} fill={L}>{rasc}{Math.floor(a * 4) % 2 ? "|" : ""}</text></g>
                : <g><rect x={-126} y={-62} width={252} height={118} rx={56} fill="#cfe9c4" stroke={L} strokeWidth={7} />{[-58, 0, 58].map((x, i) => <circle key={i} cx={x} cy={-3 - 13 * Math.max(0, Math.sin(a * 8 - i * 0.9))} r={16} fill={L} />)}</g>}
            </g>
          )}
        </g>
        {/* cabeçalho por cima */}
        {a < TT.P1 && <Cab k={1 - k01(a, TT.P1 - 0.25, TT.P1 - 0.05)} t={<>VOCÊ TEM QUE AJUDAR <tspan fill="#ffd34f">TODO MUNDO?</tspan></>} />}
        {a >= TT.P1 - 0.1 && <Cab k={mola(a, TT.P1 - 0.05, { damping: 17, stiffness: 190 })} t={<><tspan fill="#ffd34f">1ª</tspan> NÃO QUER TRABALHAR</>} />}
      </g>
    </Base>
  );
};
