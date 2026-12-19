// entrada de TESTE só do módulo cenasGancho. Composição: Dev09-cenasGancho (mudo).
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/cenasGancho.tsx node tools/stills.mjs Dev09-cenasGancho <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO9 } from "../comum";
import { PLANOS_GANCHO } from "../cenasGancho";
const Comp: React.FC = () => <Montagem planos={PLANOS_GANCHO} semAudio />;
registerRoot(() => <Composition id="Dev09-cenasGancho" component={Comp} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} />);
