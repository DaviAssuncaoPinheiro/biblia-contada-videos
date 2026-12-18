// entrada de TESTE só do módulo cenasGancho (não depende dos outros módulos). Composição: Dev06-cenasGancho (mudo).
// uso (na pasta video/): ENTRY=src/curtos/06-anjo-na-casa/dev/cenasGancho.tsx node tools/stills.mjs Dev06-cenasGancho <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO6 } from "../comum";
import { PLANOS_GANCHO } from "../cenasGancho";
const Comp: React.FC = () => <Montagem planos={PLANOS_GANCHO} semAudio />;
registerRoot(() => <Composition id="Dev06-cenasGancho" component={Comp} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} />);
