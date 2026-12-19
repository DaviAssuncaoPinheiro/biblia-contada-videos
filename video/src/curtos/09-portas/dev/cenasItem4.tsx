// entrada de TESTE só do módulo cenasItem4. Composição: Dev09-cenasItem4 (mudo).
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/cenasItem4.tsx node tools/stills.mjs Dev09-cenasItem4 <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO9 } from "../comum";
import { PLANOS_ITEM4 } from "../cenasItem4";
const Comp: React.FC = () => <Montagem planos={PLANOS_ITEM4} semAudio />;
registerRoot(() => <Composition id="Dev09-cenasItem4" component={Comp} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} />);
