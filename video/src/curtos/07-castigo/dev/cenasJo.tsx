// entrada de TESTE só do módulo cenasJo (não depende dos outros módulos). Composição: Dev07-cenasJo (mudo).
// uso (na pasta video/): ENTRY=src/curtos/07-castigo/dev/cenasJo.tsx node tools/stills.mjs Dev07-cenasJo <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO7 } from "../comum";
import { PLANOS_JO } from "../cenasJo";
const Comp: React.FC = () => <Montagem planos={PLANOS_JO} semAudio />;
registerRoot(() => <Composition id="Dev07-cenasJo" component={Comp} durationInFrames={QUADROS_CURTO7} fps={30} width={1080} height={1920} />);
