// EP. 01 — ÁCIDO PRA METAL · montagem: cenas em sequência + transições + legenda-guia + acabamento (vinheta, grão).
// Cada cena desenha o quadro inteiro e recebe o tempo GLOBAL `a`. Transição acontece em volta do início da cena seguinte.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { c01, DefsCorpo, FPS, saida, suave } from "../base";
import { CENAS, DURACAO } from "./roteiro";
import { Cena1 } from "./cenas/cena1";
import { Cena2 } from "./cenas/cena2";
import { Cena3 } from "./cenas/cena3";
import { Cena4 } from "./cenas/cena4";
import { Cena5 } from "./cenas/cena5";
import { Cena6 } from "./cenas/cena6";
import { Cena7 } from "./cenas/cena7";
import { Cena8 } from "./cenas/cena8";
import { LegendaEp } from "./legenda";

export const QUADROS_EP01 = DURACAO * FPS;

type Trans = "corte" | "chicote" | "zoom" | "iris" | "flash";
type Item = { C: React.FC<{ a: number }>; de: number; entra: Trans; dur: number; centro?: [number, number] };
/** sequência: `entra` = como a cena ENTRA (transição a partir da anterior) */
const SEQ: Item[] = [
  { C: Cena1, de: CENAS.c1[0], entra: "corte", dur: 0 },
  { C: Cena2, de: CENAS.c2[0], entra: "chicote", dur: 0.36 },
  { C: Cena3, de: CENAS.c3[0], entra: "zoom", dur: 0.5 },
  { C: Cena4, de: CENAS.c4[0], entra: "chicote", dur: 0.36 },
  { C: Cena5, de: CENAS.c5[0], entra: "flash", dur: 0.2 },
  { C: Cena6, de: CENAS.c6[0], entra: "iris", dur: 0.55, centro: [960, 600] },
  { C: Cena7, de: CENAS.c7[0], entra: "chicote", dur: 0.36 },
  { C: Cena8, de: CENAS.c8[0], entra: "zoom", dur: 0.5 },
];

/** linhas de movimento do chicote (whip pan) */
const LinhasChicote: React.FC<{ k: number; dir: number }> = ({ k, dir }) => {
  const op = Math.sin(Math.PI * k);
  return (
    <g opacity={op * 0.85}>
      {Array.from({ length: 26 }, (_, i) => {
        const y = (i * 1080) / 26 + ((i * 37) % 30), L = 300 + ((i * 131) % 600), x = ((i * 389 + k * 3000 * dir) % 2400) - 240;
        return <rect key={i} x={x} y={y} width={L} height={6 + (i % 3) * 5} rx={6} fill="#fffaf3" opacity={0.5 + (i % 2) * 0.3} />;
      })}
    </g>
  );
};

export const Episodio01: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / FPS;
  let i = 0;
  while (i + 1 < SEQ.length && SEQ[i + 1].de - SEQ[i + 1].dur / 2 <= a) i++;
  const cur = SEQ[i], prox = SEQ[i + 1];
  // dentro da transição de entrada da cena atual?
  const tIn = cur.de - cur.dur / 2, k = cur.dur > 0 ? c01((a - tIn) / cur.dur) : 1;
  const ant = i > 0 && k < 1 ? SEQ[i - 1] : null;
  void prox;
  let conteudo: React.ReactNode;
  const A = cur.C;
  if (!ant) conteudo = <A a={a} />;
  else {
    const P = ant.C;
    switch (cur.entra) {
      case "chicote": {
        const e = suave(k);
        conteudo = (
          <g>
            <g transform={`translate(${-1920 * e} 0)`} filter="url(#borraoX)"><P a={a} /></g>
            <g transform={`translate(${1920 * (1 - e)} 0)`} filter={k < 0.85 ? "url(#borraoX)" : undefined}><A a={a} /></g>
            <LinhasChicote k={k} dir={-1} />
          </g>
        );
        break;
      }
      case "zoom": {
        conteudo = k < 0.5 ? (
          <g transform={`translate(960 540) scale(${1 + 5 * Math.pow(k * 2, 2.2)}) translate(-960 -540)`}><P a={a} /></g>
        ) : (
          <g transform={`translate(960 540) scale(${0.55 + 0.45 * saida((k - 0.5) * 2)}) translate(-960 -540)`}><A a={a} /></g>
        );
        conteudo = (
          <g>
            {conteudo}
            <rect width={1920} height={1080} fill="#fffaf3" opacity={Math.max(0, 1 - Math.abs(k - 0.5) * 5)} />
          </g>
        );
        break;
      }
      case "iris": {
        const [cx, cy] = cur.centro ?? [960, 540];
        const r = 1300 * Math.pow(saida(k), 1.2);
        conteudo = (
          <g>
            <P a={a} />
            <clipPath id="irisClip"><circle cx={cx} cy={cy} r={r} /></clipPath>
            <g clipPath="url(#irisClip)"><A a={a} /></g>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke="#2a1420" strokeWidth={18} />
          </g>
        );
        break;
      }
      case "flash":
        conteudo = (
          <g>
            {k < 0.5 ? <P a={a} /> : <A a={a} />}
            <rect width={1920} height={1080} fill="#fffaf3" opacity={1 - Math.abs(k - 0.5) * 2} />
          </g>
        );
        break;
      default:
        conteudo = <A a={a} />;
    }
  }
  return (
    <AbsoluteFill style={{ background: "#1a0610" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <DefsCorpo />
        <defs>
          <filter id="borraoX" x="-5%" y="0" width="110%" height="100%"><feGaussianBlur stdDeviation="38 0" /></filter>
        </defs>
        {conteudo}
        <rect width={1920} height={1080} fill="url(#vinheta)" pointerEvents="none" />
        <LegendaEp a={a} />
      </svg>
    </AbsoluteFill>
  );
};
