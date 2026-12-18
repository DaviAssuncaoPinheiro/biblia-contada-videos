// entrada de TESTE só do módulo cenasTemplo (não depende dos outros módulos). Composição: Dev08-cenasTemplo (mudo).
// uso (na pasta video/): ENTRY=src/curtos/08-oracao-rapida/dev/cenasTemplo.tsx node tools/stills.mjs Dev08-cenasTemplo <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO8 } from "../comum";
import { PLANOS_TEMPLO } from "../cenasTemplo";
const Comp: React.FC = () => <Montagem planos={PLANOS_TEMPLO} semAudio />;
registerRoot(() => <Composition id="Dev08-cenasTemplo" component={Comp} durationInFrames={QUADROS_CURTO8} fps={30} width={1080} height={1920} />);
