// Folhas de apresentação dos CENÁRIOS (estômago, sala de controle, cozinha) + teste de movimento do estômago.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { C, Cam, DefsCorpo, Em, FONTE, camEntre, ir, piscar, respira } from "../base";
import { Bucho } from "../personagens/bucho";
import { Gota } from "../personagens/gota";
import { EST, Estomago, alavancaPonta, ondaEm } from "../cenarios/estomago";
import { SALA, SalaFrente, SalaFundo, TintaAlerta } from "../cenarios/salaControle";
import { COZ, CozinhaFundo, Mesa } from "../cenarios/cozinha";
import { Miolo } from "../personagens/miolo";
import { TumTum } from "../personagens/tumtum";
import { Voce } from "../personagens/voce";

const Tela: React.FC<{ fundo?: string; children: React.ReactNode }> = ({ fundo = "#2a0c18", children }) => (
  <AbsoluteFill style={{ background: fundo }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080"><DefsCorpo />{children}</svg>
  </AbsoluteFill>
);

/** quadro único do estômago montado, sem câmera (para conferir detalhe e tempo de render) */
export const CenEstomago: React.FC = () => {
  const a = useCurrentFrame() / 30 + 2;
  return (
    <Tela>
      <Estomago a={a} agitacao={0.4} alavanca={0} ph={7}
        noLago={<Em x={900} y={ondaEm(900, a) + 20}><Gota a={a} seed={2} pisca={piscar(a, 4)} /></Em>}
        naPlataforma={<Em x={EST.plataforma.bucho} y={EST.plataforma.y}><Bucho a={a} expr="feliz" pisca={piscar(a, 1)} s={[1, respira(a)]} /></Em>} />
    </Tela>
  );
};

/** MovEstomago (8 s): lago, bolhas, vapor, gotas escorrendo, esôfago abrindo, splash, alavanca puxada, pH despencando,
 *  torneiras jorrando, câmera com paralaxe. */
export const MovEstomago: React.FC = () => {
  const a = useCurrentFrame() / 30;
  const cam: Cam = a < 3.2 ? camEntre(a, 0, 3.2, { z: 1.12, x: 760, y: 470 }, { z: 1.05, x: 1050, y: 520 }) : camEntre(a, 3.2, 8, { z: 1.05, x: 1050, y: 520 }, { z: 1.2, x: 1250, y: 470 });
  const abre = a < 0.6 ? 0 : a < 1.2 ? ir(a, 0.6, 1.2, 0, 1) : ir(a, 2.2, 3, 1, 0);
  // alavanca: antecipação (empurra pra trás) → puxa → assenta
  const alavanca = a < 3.4 ? ir(a, 3.0, 3.4, 0, -0.12) : a < 3.7 ? ir(a, 3.4, 3.7, -0.12, 1.08) : ir(a, 3.7, 4.0, 1.08, 1);
  const jorro = ir(a, 3.8, 4.4, 0, 1);
  const ph = a < 4.2 ? 7 : ir(a, 4.2, 5.8, 7, 1.5, (x) => 1 - Math.pow(1 - x, 2)) + (a > 4.2 && a < 6 ? 0.25 * Math.sin(a * 30) * (6 - a) / 1.8 : 0);
  const agitacao = 0.3 + ir(a, 4, 5.5, 0, 0.6);
  const splash = [{ x: 560, t: 1.55, forca: 1 }];
  // algo caindo do esôfago (bolota de comida placeholder)
  const cai = a > 1.0 && a < 1.6 ? (a - 1.0) / 0.6 : -1;
  const kn = alavancaPonta(Math.max(0, Math.min(1, alavanca)));
  const bx = EST.plataforma.bucho;
  return (
    <Tela>
      <Estomago a={a} cam={cam} agitacao={agitacao} splash={splash} abre={abre} alavanca={alavanca} ph={ph} jorro={jorro}
        noLago={
          <g>
            {cai >= 0 && <circle cx={470 + 90 * cai} cy={300 + 520 * cai * cai} r={34} fill="#c98a4a" stroke={C.linha} strokeWidth={5} />}
            <Em x={980} y={ondaEm(980, a, EST.lago, agitacao, splash) + 26}><Gota a={a} seed={3} pisca={piscar(a, 7)} expr={a > 4 ? "ri" : "maroto"} /></Em>
            <Em x={760} y={ondaEm(760, a, EST.lago, agitacao, splash) + 40} s={0.8}><Gota a={a} seed={5} pisca={piscar(a, 9)} expr="feliz" /></Em>
          </g>
        }
        naPlataforma={
          <Em x={bx} y={EST.plataforma.y}>
            <Bucho a={a} expr={a > 3.3 && a < 4.2 ? "determinado" : a > 5 ? "maroto" : "feliz"} pisca={piscar(a, 1)} s={[1, respira(a)]}
              maoD={a > 2.6 && a < 4.6 ? [kn[0] - bx, kn[1] - EST.plataforma.y] : [140, -170]} fechaD={a > 2.6 && a < 4.6 ? 1 : 0.5} />
          </Em>
        } />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#vinheta)" />
      <text x={50} y={80} fontFamily={FONTE.titulo} fontSize={52} fill={C.acido} stroke={C.linha} strokeWidth={8} paintOrder="stroke">ESTÔMAGO · teste de movimento</text>
    </Tela>
  );
};

/** quadro único da sala de controle (alerta laranja ligado) */
export const CenSala: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1.3;
  return (
    <Tela fundo="#4b2a55">
      <SalaFundo a={a} alerta={1} corAlerta="laranja" />
      <Em x={SALA.pulpito.x} y={SALA.pulpito.y}><Miolo a={a} expr="bravo" megafone grito={0.8} pisca={piscar(a, 2)} /></Em>
      <Em x={SALA.tumtum.x} y={SALA.tumtum.y}><TumTum a={a} bate={a} expr="medo" treme={0.6} suor={0.6} pisca={piscar(a, 5)} /></Em>
      <SalaFrente a={a} />
      <TintaAlerta a={a} alerta={1} cor="laranja" />
    </Tela>
  );
};

/** quadro único da cozinha com o Você sentado */
export const CenCozinha: React.FC = () => {
  const a = useCurrentFrame() / 30 + 1;
  return (
    <Tela fundo="#ffe6c2">
      <CozinhaFundo a={a} />
      <Em x={COZ.voce.x} y={COZ.voce.y} s={COZ.voce.s}><Voce a={a} sentado hamburguer={1} expr="feliz" mastiga={0.6} pisca={piscar(a, 3)} /></Em>
      <Mesa a={a} />
    </Tela>
  );
};
