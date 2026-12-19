// entrada de TESTE só do módulo cenasItem3. Composição: Dev09-cenasItem3 (mudo).
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/cenasItem3.tsx node tools/stills.mjs Dev09-cenasItem3 <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO9 } from "../comum";
import { PLANOS_ITEM3 } from "../cenasItem3";
const Comp: React.FC = () => <Montagem planos={PLANOS_ITEM3} semAudio />;
registerRoot(() => <Composition id="Dev09-cenasItem3" component={Comp} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} />);
