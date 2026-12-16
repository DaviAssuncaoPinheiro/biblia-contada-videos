// entrada de TESTE só do módulo cenasGancho (não depende dos outros módulos). Composição: DevCenasGancho (mudo).
// uso (na pasta video/): ENTRY=src/curtos/05-celular-na-cama/dev/cenasGancho.tsx node tools/stills.mjs DevCenasGancho <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO5 } from "../comum";
import { PLANOS_GANCHO } from "../cenasGancho";
const Comp: React.FC = () => <Montagem planos={PLANOS_GANCHO} semAudio />;
registerRoot(() => <Composition id="DevCenasGancho" component={Comp} durationInFrames={QUADROS_CURTO5} fps={30} width={1080} height={1920} />);
