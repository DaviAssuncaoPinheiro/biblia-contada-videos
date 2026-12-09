// Corte vertical (1080x1920, ~59 s) do item 5: "Moisés pediu pra ver o rosto de Deus. E ouviu não."
// Gancho novo (4,4 s) + trecho 182,1–234,4 s do episódio + cartela "vídeo completo no perfil".
// O quadro horizontal entra recortado no meio; em cima, a manchete; embaixo, legenda palavra a palavra.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { CarimboGrande, F, FPS, ir, mola } from "./kit";
import { QuadroCeu } from "./index";
import { WORDS } from "./tempos";
import gancho from "../../../episodios/04-como-vai-ser-o-ceu/audio/corte/gancho.mp3.json";

export const G = 4.4, S0 = 182.1, S1 = 234.4, FIM = 2.6;
export const DURACAO_CORTE = Math.ceil((G + (S1 - S0) + FIM) * FPS);
const NAO = 0.15 + 3.396;
const ESC = 0.74, QY = 610; // escala e topo do quadro horizontal
const QH = 1080 * ESC;

type Pal = { text: string; start: number; end: number };
// palavras do gancho, a partir do alinhamento (fala acelerada 1,06x, atrasada 0,15 s)
const palGancho: Pal[] = (() => {
  const al = gancho.alignment as { characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[] };
  const out: Pal[] = []; let w = ""; let s = 0; let e = 0;
  al.characters.concat([" "]).forEach((c, i) => {
    if (/\s/.test(c)) { if (w) out.push({ text: w, start: 0.15 + s / 1.06, end: 0.15 + e / 1.06 }); w = ""; }
    else { if (!w) s = al.character_start_times_seconds[i]; w += c; e = al.character_end_times_seconds[i]; }
  });
  return out;
})();
// palavras do trecho, no tempo do corte
const palTrecho: Pal[] = (WORDS.words as Pal[]).filter((x) => x.start >= S0 && x.end <= S1).map((x) => ({ text: x.text, start: x.start - S0 + G, end: x.end - S0 + G }));

// grupos curtos (até 3 palavras; quebra na pontuação) para a legenda
const grupos = (ps: Pal[]) => {
  const gs: Pal[][] = []; let cur: Pal[] = [];
  ps.forEach((p, i) => {
    cur.push(p);
    const pausa = ps[i + 1] ? ps[i + 1].start - p.end > 0.35 : true;
    if (cur.length >= 3 || /[.,:?!…]$/.test(p.text) || pausa) { gs.push(cur); cur = []; }
  });
  if (cur.length) gs.push(cur);
  return gs;
};
const GRUPOS = [...grupos(palGancho), ...grupos(palTrecho)];

const Legenda: React.FC<{ t: number }> = ({ t }) => {
  const g = GRUPOS.find((x, i) => t >= x[0].start - 0.05 && t < (GRUPOS[i + 1]?.[0].start ?? x[x.length - 1].end + 0.6) - 0.05 && t < x[x.length - 1].end + 0.6);
  if (!g) return null;
  const k = mola(t, g[0].start - 0.05, { damping: 14, stiffness: 260 });
  const txt = (s: string) => s.toUpperCase();
  return (
    <g transform={`translate(540 1560) scale(${0.85 + 0.15 * k})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={96} letterSpacing={1.5} stroke={COR.papelClaro} strokeWidth={22} strokeLinejoin="round" paintOrder="stroke">
        {g.map((p, i) => (
          <tspan key={i} fill={t >= p.start - 0.02 ? (t < p.end + 0.08 ? COR.verm : COR.tinta) : "rgba(43,36,30,0.35)"}>{(i ? " " : "") + txt(p.text)}</tspan>
        ))}
      </text>
    </g>
  );
};

const Manchete: React.FC<{ t: number }> = ({ t }) => {
  const sim = t >= G + (210.2 - S0); // "Eles verão o rosto de Deus"
  const l1 = sim ? "VOCÊ VAI VER" : "MOISÉS PEDIU";
  const l2 = sim ? "O ROSTO DE DEUS" : "PRA VER DEUS";
  const k = mola(t, sim ? G + (210.2 - S0) : 0.1, { damping: 12, stiffness: 200 });
  return (
    <g transform={`translate(540 ${300}) rotate(-2) scale(${0.7 + 0.3 * k})`} opacity={Math.min(1, k * 1.5)}>
      <path d="M-480 -190 L470 -205 L490 150 L-470 170 Z" fill={COR.papelClaro} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" filter="url(#tinta)" />
      <text x={0} y={-50} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={118} fill={COR.tinta} letterSpacing={2}>{l1}</text>
      <text x={0} y={100} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={sim ? 118 : 130} fill={sim ? COR.ouro2 : COR.verm} letterSpacing={2} stroke={COR.tinta} strokeWidth={sim ? 3 : 0}>{l2}</text>
    </g>
  );
};

export const CorteCeu: React.FC<{ semAudio?: boolean }> = ({ semAudio }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const fim = G + (S1 - S0);
  // gancho: Deus respondendo no monte (193,5 s em diante); depois o trecho; na cartela, o último quadro parado
  const a = t < G ? 193.5 + t : Math.min(S0 + (t - G), 234.2); // 234,28 s já é o plano da nuvem (F1)
  const card = ir(t, fim, fim + 0.4, 0, 1);
  return (
    <AbsoluteFill style={{ background: COR.papel, overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><TintaDefs ferver /></svg>
      <div style={{ position: "absolute", left: 540 - 960 * ESC, top: QY, width: 1920, height: 1080, transform: `scale(${ESC})`, transformOrigin: "0 0" }}>
        <QuadroCeu a={a} semHud semPapel />
      </div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* bordas do quadro, à tinta */}
        <g filter="url(#tinta)" stroke={COR.tinta} strokeWidth={8} strokeLinecap="round">
          <path d={`M-20 ${QY} Q540 ${QY - 8} 1100 ${QY + 2}`} fill="none" />
          <path d={`M-20 ${QY + QH} Q540 ${QY + QH + 8} 1100 ${QY + QH - 2}`} fill="none" />
        </g>
        <Manchete t={t} />
        {t < G + 0.6 && t >= NAO && <g opacity={1 - ir(t, G, G + 0.6, 0, 1)}><CarimboGrande texto="NÃO" a={t} de={NAO} x={540} y={QY + QH / 2} /></g>}
        {t < fim + 0.1 && <Legenda t={t} />}
        {card > 0 && (
          <g opacity={card} transform={`translate(540 1600) rotate(-3) scale(${0.6 + 0.4 * mola(t, fim, { damping: 11, stiffness: 220 })})`}>
            <path d="M-440 -120 L450 -130 L460 110 L-450 125 Z" fill={COR.verm} stroke={COR.tinta} strokeWidth={7} strokeLinejoin="round" filter="url(#tinta)" />
            <text x={0} y={-10} textAnchor="middle" fontFamily={FONTE.titulo} fontSize={84} fill={COR.papelClaro} letterSpacing={2}>VÍDEO COMPLETO</text>
            <text x={0} y={80} textAnchor="middle" fontFamily={FONTE.mao} fontSize={70} fill={COR.papelClaro}>no perfil · Bíblia Contada</text>
          </g>
        )}
      </svg>
      <F n="papelTopo" style={{ mixBlendMode: "multiply", width: 1080, height: 1920 }} />
      {!semAudio && <Audio src={staticFile("episodios/04-como-vai-ser-o-ceu/corte.wav")} />}
    </AbsoluteFill>
  );
};
