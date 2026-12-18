// entrada de TESTE só do módulo cenasItem1 (não depende dos outros módulos). Composição: Dev07-cenasItem1 (mudo).
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/cenasItem1.tsx node tools/stills.mjs Dev07-cenasItem1 <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO7 } from "../comum";
import { PLANOS_ITEM1 } from "../cenasItem1";
const Comp: React.FC = () => <Montagem planos={PLANOS_ITEM1} semAudio />;
registerRoot(() => <Composition id="Dev07-cenasItem1" component={Comp} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} />);
