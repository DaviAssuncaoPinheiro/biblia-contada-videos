// Kit de FOLHA DE MODELO (model sheet) — 1920x1080. Fundo de prancheta rosada com grade, cabeçalho com nome/papel,
// células rotuladas, paleta e guia de altura. Usado por todas as folhas do elenco (src/corpo/folhas/*.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DefsCorpo, FONTE } from "./base";

export const FundoFolha: React.FC<{ cor?: string; children: React.ReactNode }> = ({ cor = "#fff1f3", children }) => (
  <AbsoluteFill style={{ background: cor }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <DefsCorpo />
      <defs>
        <pattern id="grade" width={40} height={40} patternUnits="userSpaceOnUse">
          <path d="M40 0 L0 0 0 40" fill="none" stroke="#f3c6cf" strokeWidth={1.2} />
        </pattern>
      </defs>
      <rect width={1920} height={1080} fill="url(#grade)" />
      {children}
    </svg>
  </AbsoluteFill>
);

/** cabeçalho: nome grande, papel e uma frase de personalidade */
export const Cabecalho: React.FC<{ nome: string; papel: string; frase?: string; cor?: string; folha?: string }> = ({ nome, papel, frase, cor = C.globi, folha }) => (
  <g>
    <rect x={0} y={0} width={1920} height={118} fill={cor} />
    <rect x={0} y={118} width={1920} height={8} fill={C.linha} />
    <text x={44} y={86} fontFamily={FONTE.titulo} fontSize={78} fill="#fff" stroke={C.linha} strokeWidth={10} paintOrder="stroke" letterSpacing={2}>{nome}</text>
    <text x={60 + nome.length * 44} y={58} fontFamily={FONTE.legenda} fontWeight={800} fontSize={26} fill="#fff">{papel}</text>
    {frase && <text x={60 + nome.length * 44} y={94} fontFamily={FONTE.mao} fontSize={32} fill="#fff" opacity={0.95}>{frase}</text>}
    {folha && <text x={1880} y={72} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={24} fill="#fff" opacity={0.9}>{folha}</text>}
  </g>
);

/** rótulo embaixo de um item */
export const Rotulo: React.FC<{ x: number; y: number; texto: string; tam?: number }> = ({ x, y, texto, tam = 30 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONTE.mao} fontSize={tam} fill={C.linha}>{texto}</text>
);

/** título de seção com sublinhado */
export const Secao: React.FC<{ x: number; y: number; texto: string }> = ({ x, y, texto }) => (
  <g>
    <text x={x} y={y} fontFamily={FONTE.legenda} fontWeight={800} fontSize={24} fill={C.linha} letterSpacing={3}>{texto.toUpperCase()}</text>
    <path d={`M${x} ${y + 10} L${x + texto.length * 19} ${y + 10}`} stroke={C.linha} strokeWidth={3} strokeLinecap="round" />
  </g>
);

/** paleta: amostras redondas com nome e hex */
export const Paleta: React.FC<{ x: number; y: number; cores: [string, string][]; col?: number }> = ({ x, y, cores, col = 1 }) => (
  <g>
    {cores.map(([nome, hex], i) => {
      const cx = x + Math.floor(i / Math.ceil(cores.length / col)) * 230, cy = y + (i % Math.ceil(cores.length / col)) * 62;
      return (
        <g key={i}>
          <circle cx={cx + 22} cy={cy} r={22} fill={hex} stroke={C.linha} strokeWidth={4} />
          <text x={cx + 56} y={cy - 2} fontFamily={FONTE.legenda} fontWeight={800} fontSize={20} fill={C.linha}>{nome}</text>
          <text x={cx + 56} y={cy + 20} fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.linhaLonge}>{hex}</text>
        </g>
      );
    })}
  </g>
);

/** guia de altura: linhas horizontais tracejadas atrás do giro */
export const GuiaAltura: React.FC<{ x0: number; x1: number; chao: number; alturas: [number, string][] }> = ({ x0, x1, chao, alturas }) => (
  <g>
    <path d={`M${x0} ${chao} L${x1} ${chao}`} stroke={C.linha} strokeWidth={3} />
    {alturas.map(([h, t], i) => (
      <g key={i}>
        <path d={`M${x0} ${chao - h} L${x1} ${chao - h}`} stroke={C.linhaLonge} strokeWidth={2} strokeDasharray="10 10" opacity={0.6} />
        <text x={x1 - 4} y={chao - h - 8} textAnchor="end" fontFamily={FONTE.legenda} fontWeight={800} fontSize={16} fill={C.linhaLonge}>{t}</text>
      </g>
    ))}
  </g>
);

/** caixa de notas (bullets) */
export const Notas: React.FC<{ x: number; y: number; w: number; linhas: string[]; titulo?: string }> = ({ x, y, w, linhas, titulo = "regras" }) => (
  <g>
    <rect x={x} y={y} width={w} height={60 + linhas.length * 38} rx={18} fill="#fff" stroke={C.linha} strokeWidth={4} />
    <text x={x + 24} y={y + 40} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linha} letterSpacing={2}>{titulo.toUpperCase()}</text>
    {linhas.map((l, i) => <text key={i} x={x + 24} y={y + 80 + i * 38} fontFamily={FONTE.mao} fontSize={28} fill={C.linha}>• {l}</text>)}
  </g>
);
