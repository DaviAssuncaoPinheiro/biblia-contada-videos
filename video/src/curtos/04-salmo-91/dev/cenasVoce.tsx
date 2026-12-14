// entrada de TESTE só do módulo cenasVoce (não depende dos outros módulos compilarem). Composição: DevVoce (mudo).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/cenasVoce.tsx node tools/stills.mjs DevVoce <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO4 } from "../comum";
import { PLANOS_VOCE } from "../cenasVoce";
const Comp: React.FC = () => <Montagem planos={PLANOS_VOCE} semAudio />;
registerRoot(() => <Composition id="DevVoce" component={Comp} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} />);
