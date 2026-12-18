// entrada de TESTE só do módulo cenasEliseu (não depende dos outros módulos). Composição: Dev06-cenasEliseu (mudo).
// uso (na pasta video/): ENTRY=src/curtos/06-anjo-na-casa/dev/cenasEliseu.tsx node tools/stills.mjs Dev06-cenasEliseu <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO6 } from "../comum";
import { PLANOS_ELISEU } from "../cenasEliseu";
const Comp: React.FC = () => <Montagem planos={PLANOS_ELISEU} semAudio />;
registerRoot(() => <Composition id="Dev06-cenasEliseu" component={Comp} durationInFrames={QUADROS_CURTO6} fps={30} width={1080} height={1920} />);
