// entrada de TESTE só do módulo cenasTemplo (não depende dos outros módulos compilarem). Composição: DevTemplo (mudo).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/cenasTemplo.tsx node tools/stills.mjs DevTemplo <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO4 } from "../comum";
import { PLANOS_TEMPLO } from "../cenasTemplo";
const Comp: React.FC = () => <Montagem planos={PLANOS_TEMPLO} semAudio />;
registerRoot(() => <Composition id="DevTemplo" component={Comp} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} />);
