// entrada de TESTE só do módulo cenasItens12. Composição: Dev09-cenasItens12 (mudo).
// uso (na pasta video/): ENTRY=src/curtos/09-portas/dev/cenasItens12.tsx node tools/stills.mjs Dev09-cenasItens12 <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO9 } from "../comum";
import { PLANOS_ITENS12 } from "../cenasItens12";
const Comp: React.FC = () => <Montagem planos={PLANOS_ITENS12} semAudio />;
registerRoot(() => <Composition id="Dev09-cenasItens12" component={Comp} durationInFrames={QUADROS_CURTO9} fps={30} width={1080} height={1920} />);
