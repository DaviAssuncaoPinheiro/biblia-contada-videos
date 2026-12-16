// Story estático "COMENTA EU QUERO" (1080x1920), versão do post do feed para stories:
// sem a linha "manda pra alguém / salva", com espaço livre embaixo para o sticker de link.
//   ENTRY=src/index.ts node tools/stills.mjs StoryEuQuero /caminho/story_ 0 1
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { COR, FONTE, TintaDefs } from "../../estilo/tintaPapel";
import { Defs2, T2 } from "../../estilo/v2/base";
import { Ovelha2 } from "../../estilo/v2/ovelha2";

const W = 1080, H = 1920;
const MON = `@font-face{font-family:Mon;src:url('${staticFile("fonts/montserrat-latin-800-normal.woff2")}') format('woff2');font-weight:800}
@font-face{font-family:Mon;src:url('${staticFile("fonts/montserrat-latin-ext-800-normal.woff2")}') format('woff2');font-weight:800;unicode-range:U+0100-024F}`;

/** celular com print real do app */
const Celular: React.FC<{ id: string; src: string; x: number; y: number; w: number; rot: number; corte?: number }> = ({ id, src, x, y, w, rot, corte = 0 }) => {
  const h = w * 2.02, b = w * 0.045, r = w * 0.16;
  const iw = w - 2 * b, ih = h - 2 * b, imgH = (iw * 2532) / 1170;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w} height={h} rx={r} fill="#6b4a2a" opacity={0.25} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="#1d1612" />
      <clipPath id={`tela_${id}`}><rect x={-w / 2 + b} y={-h / 2 + b} width={iw} height={ih} rx={r - b} /></clipPath>
      <g clipPath={`url(#tela_${id})`}>
        <rect x={-w / 2 + b} y={-h / 2 + b} width={iw} height={ih} fill="#fff" />
        <image href={staticFile(src)} x={-w / 2 + b} y={-h / 2 + b - corte * iw} width={iw} height={imgH} preserveAspectRatio="xMidYMin slice" />
        {/* barra de baixo do app fica sempre visível */}
        <image href={staticFile(src)} x={-w / 2 + b} y={h / 2 - b - imgH} width={iw} height={imgH} clipPath={`url(#base_${id})`} />
      </g>
      <clipPath id={`base_${id}`}><rect x={-w / 2 + b} y={h / 2 - b - iw * 0.2} width={iw} height={iw * 0.2} /></clipPath>
      <rect x={-w / 2 + b * 0.5} y={-h / 2 + b * 0.5} width={w - b} height={h - b} rx={r - b * 0.5} fill="none" stroke="#3a2d25" strokeWidth={3} />
    </g>
  );
};

/** etiqueta de papel com contorno de tinta */
const Etiq: React.FC<{ x: number; y: number; t: string; rot: number; tam?: number }> = ({ x, y, t, rot, tam = 35 }) => {
  const w = t.length * tam * 0.47 + 56, h = tam * 1.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} filter="url(#tintaFixa)">
      <path d={`M${-w / 2 - 3} ${-h / 2 + 3} L${w / 2 + 2} ${-h / 2 - 2} L${w / 2 + 4} ${h / 2 + 2} L${-w / 2 - 2} ${h / 2 + 3} Z`} fill={COR.papelClaro} stroke={T2} strokeWidth={4.5} strokeLinejoin="round" />
      <text x={0} y={tam * 0.34} fontFamily={FONTE.corrido} fontSize={tam} fill={T2} textAnchor="middle">{t}</text>
    </g>
  );
};

export const StoryEuQuero: React.FC = () => (
  <AbsoluteFill style={{ background: COR.papel }}>
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <TintaDefs ferver={false} /><Defs2 />
      <defs>
        <style>{MON}</style>
        <radialGradient id="halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={COR.papel} />

      {/* topo */}
      <text x={540} y={300} fontFamily="Mon" fontWeight={800} fontSize={44} fill={T2} textAnchor="middle">Quer a Bíblia inteira explicada assim?</text>
      <text x={540} y={455} fontFamily={FONTE.titulo} fontSize={150} fill={T2} textAnchor="middle" letterSpacing={3} filter="url(#tintaFixa)">COMENTA</text>
      <g transform="translate(620 575) rotate(-2)" filter="url(#tintaFixa)">
        <path d="M-290 -84 L296 -94 L302 82 L-296 90 Z" fill="#a8432f" stroke={T2} strokeWidth={6} strokeLinejoin="round" />
        <text x={0} y={52} fontFamily={FONTE.titulo} fontSize={142} fill={COR.papelClaro} textAnchor="middle" letterSpacing={3}>EU QUERO</text>
      </g>
      <g transform="translate(160 730) scale(0.9)" filter="url(#t2)"><Ovelha2 id="sq" expr="feliz" maoD={[96, -156]} /></g>
      <text x={620} y={735} fontFamily="Mon" fontWeight={800} fontSize={44} fill={T2} textAnchor="middle">que eu te mando o link</text>

      {/* celulares */}
      <ellipse cx={540} cy={1095} rx={500} ry={300} fill="url(#halo)" />
      <Celular id="e" src="ep17/app/exodo_mar.png" x={262} y={1110} w={262} rot={-8} />
      <Celular id="d" src="ep17/app/sentir.png" x={818} y={1110} w={262} rot={8} corte={0.02} />
      <Celular id="c" src="ep17/app/conversa_jose.png" x={540} y={1090} w={300} rot={0} />
      <Etiq x={262} y={1445} t="Histórias explicadas" rot={-3} />
      <Etiq x={818} y={1445} t="Pro seu momento" rot={3} />
      <Etiq x={540} y={1495} t="Diálogos ilustrados" rot={-1} />

      {/* espaço do sticker de link */}
      <text x={540} y={1585} fontFamily={FONTE.mao} fontSize={50} fill={T2} textAnchor="middle">ou toca no link aqui embaixo</text>
      <path d="M540 1606 C548 1630 534 1646 540 1666 M522 1646 L540 1670 L560 1648" stroke={T2} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#tintaFixa)" />

      {/* papel por cima */}
      <g pointerEvents="none">
        <rect width={W} height={H} filter="url(#papel)" style={{ mixBlendMode: "multiply" }} />
        <rect width={W} height={H} filter="url(#fibra)" />
        <rect width={W} height={H} fill="url(#borda)" style={{ mixBlendMode: "multiply" }} />
      </g>
    </svg>
  </AbsoluteFill>
);
