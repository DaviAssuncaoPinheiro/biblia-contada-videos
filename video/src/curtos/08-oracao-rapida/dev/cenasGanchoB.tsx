// entrada de TESTE só da VARIANTE B do gancho (0 → FIM_GANCHO_B) + o resto do gancho A. Composição: Dev08-cenasGanchoB (mudo).
// uso (na pasta video/): ENTRY=src/curtos/08-oracao-rapida/dev/cenasGanchoB.tsx node tools/stills.mjs Dev08-cenasGanchoB <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO8 } from "../comum";
import { PLANOS_GANCHO, PLANOS_GANCHO_B, FIM_GANCHO_B } from "../cenasGancho";
const PLANOS = [...PLANOS_GANCHO_B, ...PLANOS_GANCHO.filter((p) => p.de >= FIM_GANCHO_B)];
const Comp: React.FC = () => <Montagem planos={PLANOS} semAudio />;
registerRoot(() => <Composition id="Dev08-cenasGanchoB" component={Comp} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} />);
