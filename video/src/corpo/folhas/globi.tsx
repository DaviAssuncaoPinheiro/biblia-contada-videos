import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, DefsCorpo, Em, Expr, FONTE, piscar, respira, tagarela } from "../base";
import { Cabecalho, FundoFolha, GuiaAltura, Notas, Paleta, Rotulo, Secao } from "../folha";
import { Globi } from "../personagens/globi";

const PALETA: [string, string][] = [
  ["disco", C.globi], ["sombra", C.globiS], ["covinha", C.globiMiolo], ["brilho", C.globiB],
  ["lenço", C.amarelo], ["lenço sombra", C.amareloS], ["tênis", C.azul], ["luva", C.branco], ["linha", C.linha],
];

/** Folha 1: giro, proporção, paleta, regras */
export const FolhaGlobi1: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const giro: [number, string][] = [[-0.8, "perfil 3/4 esq."], [-0.4, "3/4 esq."], [0, "frente"], [0.4, "3/4 dir."], [0.8, "perfil 3/4 dir."]];
  return (
    <FundoFolha>
      <Cabecalho nome="GLÓBI" papel="MASCOTE FIXO · glóbulo vermelho explorador · apresenta todo episódio" frase="“Eu passo por todos os órgãos. Bora ver o que tá rolando aqui?”" folha="folha 1/2 · giro e cores" />
      <Secao x={44} y={180} texto="giro (turnaround)" />
      <GuiaAltura x0={40} x1={1300} chao={620} alturas={[[300, "300 · topo dos óculos"], [210, "olhos"], [70, "quadril"]]} />
      {giro.map(([v, t], i) => (
        <g key={i}>
          <Em x={150 + i * 255} y={620}><Globi vira={v} expr="feliz" pisca={piscar(a, i)} maoE={[-118, -110]} maoD={[118, -110]} /></Em>
          <Rotulo x={150 + i * 255} y={668} texto={t} />
        </g>
      ))}
      <Secao x={1360} y={180} texto="paleta" />
      <Paleta x={1360} y={230} cores={PALETA} col={2} />
      <Notas x={1350} y={500} w={530} titulo="regras do mascote" linhas={[
        "disco Ø 210, sempre com a covinha", "óculos na testa (ou nos olhos em ação)", "lenço amarelo SEMPRE voando",
        "olhos de bolinha + 2 brilhos", "luva branca, tênis azul", "linha única #2a1420, sem degradê",
      ]} />
      <Secao x={44} y={730} texto="construção" />
      {/* construção: formas básicas */}
      <g transform="translate(200 1040)">
        <circle cx={0} cy={-178} r={105} fill="none" stroke={C.globiS} strokeWidth={4} strokeDasharray="12 8" />
        <ellipse cx={0} cy={-144} rx={65} ry={52} fill="none" stroke={C.globiS} strokeWidth={3} strokeDasharray="8 6" />
        <path d="M-30 -84 L-30 0 M30 -84 L30 0" stroke={C.globiS} strokeWidth={3} strokeDasharray="8 6" />
        <path d="M-105 -178 L105 -178 M0 -283 L0 0" stroke={C.linhaLonge} strokeWidth={2} />
        <text x={120} y={-170} fontFamily={FONTE.mao} fontSize={26} fill={C.linha}>disco = cabeça + corpo</text>
        <text x={80} y={-120} fontFamily={FONTE.mao} fontSize={26} fill={C.linha}>covinha 62%</text>
        <text x={50} y={-30} fontFamily={FONTE.mao} fontSize={26} fill={C.linha}>pernas curtas (⅓)</text>
      </g>
      <Em x={720} y={1040} s={0.95}><Globi expr="ri" vira={0.25} maoE={[-140, -250]} maoD={[132, -110]} lenco={-10 + 8 * Math.sin(a * 4)} /></Em>
      <Rotulo x={720} y={1070} texto="pose-assinatura (capa)" tam={24} />
      <g transform="translate(1350 860)">
        <text x={0} y={30} fontFamily={FONTE.legenda} fontWeight={800} fontSize={22} fill={C.linha}>POR QUE UMA HEMÁCIA?</text>
        {["única célula que visita TODO órgão", "→ guia de qualquer episódio", "vermelho = destaca na capa/feed", "redondo = lê bem em 100 px"].map((t, i) => (
          <text key={i} x={0} y={62 + i * 36} fontFamily={FONTE.mao} fontSize={27} fill={C.linha}>{t}</text>
        ))}
        <Em x={470} y={150} s={0.42}><Globi expr="feliz" /></Em>
        <text x={440} y={180} fontFamily={FONTE.legenda} fontWeight={800} fontSize={15} fill={C.linhaLonge}>100 px</text>
      </g>
    </FundoFolha>
  );
};

/** Folha 2: expressões, bocas (fala), poses de ação */
export const FolhaGlobi2: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const exprs: [Expr, string][] = [["feliz", "feliz"], ["ri", "rindo"], ["surpresa", "uau!"], ["medo", "medo"], ["panico", "pânico"], ["bravo", "bravo"], ["triste", "triste"], ["maroto", "maroto"], ["piscadinha", "piscadinha"], ["tonto", "tonto"], ["determinado", "decidido"], ["nojo", "eca"]];
  return (
    <FundoFolha>
      <Cabecalho nome="GLÓBI" papel="MASCOTE FIXO · expressões e poses" frase="olho de bolinha + sobrancelha + boca: o resto do corpo acompanha" folha="folha 2/2 · atuação" />
      <Secao x={44} y={180} texto="expressões" />
      {exprs.map(([e, t], i) => {
        const x = 120 + (i % 6) * 210, y = 440 + Math.floor(i / 6) * 300;
        return (
          <g key={e}>
            <Em x={x} y={y} s={0.72}><Globi expr={e} sombra={false} maoE={e === "panico" || e === "medo" ? [-70, -230] : [-118, -110]} maoD={e === "panico" || e === "medo" ? [70, -230] : e === "piscadinha" ? [120, -230] : [118, -110]} dedoD={e === "piscadinha"} /></Em>
            <Rotulo x={x} y={y + 36} texto={t} />
          </g>
        );
      })}
      <Secao x={1330} y={180} texto="bocas da fala" />
      {[0, 0.3, 0.6, 1].map((b, i) => (
        <g key={i}>
          <Em x={1400 + (i % 2) * 250} y={430 + Math.floor(i / 2) * 290} s={0.62}><Globi expr="fala" boca={b} sombra={false} /></Em>
          <Rotulo x={1400 + (i % 2) * 250} y={455 + Math.floor(i / 2) * 290} texto={`abre ${Math.round(b * 100)}%`} tam={24} />
        </g>
      ))}
      <Secao x={44} y={1000} texto="vive no vídeo" />
      <text x={330} y={1000} fontFamily={FONTE.mao} fontSize={30} fill={C.linha}>pisca a cada 2–4 s · respira (±2%) · lenço sempre balança · pula pra entrar (amassa no pouso)</text>
      {/* pose em loop pequeno */}
      <Em x={1790} y={1000} s={0.42}><Globi expr="fala" boca={tagarela(a, 0, 99)} s={[1, respira(a)]} pisca={piscar(a, 3)} lenco={10 * Math.sin(a * 5)} /></Em>
    </FundoFolha>
  );
};

/** Teste de movimento (loop de 8 s): parado respirando → anda → fala apontando → pulo com amassa → piscadinha */
export const MovGlobi: React.FC = () => {
  const f = useCurrentFrame(), a = f / 30;
  const fase = Math.floor(a / 2) % 4, t = a % 2;
  let el: React.ReactNode, x = 960, y = 820;
  const lenco = 12 * Math.sin(a * 5) + (fase === 1 ? -14 : 0);
  if (fase === 0) el = <Globi expr="feliz" pisca={piscar(a, 2)} s={[1 / respira(a, 0, 0.02, 3), respira(a, 0, 0.02, 3)]} lenco={lenco} olhar={[Math.sin(a * 1.3) * 0.8, 0]} />;
  else if (fase === 1) {
    const ciclo = Math.sin(t * Math.PI * 3);
    x = 660 + t * 300; y = 820 - Math.abs(Math.cos(t * Math.PI * 3)) * 16;
    el = <Globi expr="determinado" vira={0.45} passo={ciclo} maoE={[-118 + ciclo * 30, -110]} maoD={[118 - ciclo * 30, -110]} lenco={lenco} incl={4} />;
  } else if (fase === 2) el = <Globi expr="fala" boca={tagarela(a, 4.1, 5.8)} vira={-0.2} maoD={[150, -260]} dedoD maoE={[-118, -110]} lenco={lenco} pisca={piscar(a, 5)} />;
  else {
    const h = t < 0.3 ? 0 : t < 1.0 ? 4 * 220 * ((t - 0.3) / 0.7) * (1 - (t - 0.3) / 0.7) : 0;
    const sq = t < 0.3 ? 1 - 0.18 * Math.sin((t / 0.3) * Math.PI) : t > 1.0 && t < 1.35 ? 1 - 0.22 * Math.exp(-6 * (t - 1)) * Math.cos((t - 1) * 18) : 1 + Math.min(0.12, h / 1000);
    y = 820 - h;
    el = <Globi expr={t > 1.3 ? "piscadinha" : "ri"} s={[2 - sq, sq]} maoE={h > 20 ? [-140, -250] : [-118, -110]} maoD={h > 20 ? [140, -250] : t > 1.3 ? [140, -210] : [118, -110]} dedoD={t > 1.3} lenco={lenco + (h > 20 ? 30 : 0)} sombra={h < 10} />;
  }
  const rot = ["parado (respira + pisca)", "andando", "falando e apontando", "pulo: prepara → sobe → amassa → piscadinha"][fase];
  return (
    <AbsoluteFill style={{ background: "#fff1f3" }}>
      <svg width={1920} height={1080}>
        <DefsCorpo />
        <ellipse cx={960} cy={826} rx={700} ry={40} fill="#f6c9d1" />
        <Em x={x} y={y}>{el && <g transform="scale(1.6)">{el}</g>}</Em>
        <text x={60} y={90} fontFamily={FONTE.titulo} fontSize={64} fill={C.globi} stroke={C.linha} strokeWidth={8} paintOrder="stroke">GLÓBI · teste de movimento</text>
        <text x={60} y={150} fontFamily={FONTE.mao} fontSize={40} fill={C.linha}>{rot}</text>
      </svg>
    </AbsoluteFill>
  );
};
