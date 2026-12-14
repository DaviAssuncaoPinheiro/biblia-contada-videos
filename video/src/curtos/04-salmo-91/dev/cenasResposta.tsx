// entrada de TESTE só do módulo cenasResposta (não depende dos outros módulos compilarem). Composição: DevResposta (mudo).
// uso (na pasta video/): ENTRY=src/curtos/04-salmo-91/dev/cenasResposta.tsx node tools/stills.mjs DevResposta <prefixo> <quadros> 0.5
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Montagem } from "../montagem";
import { QUADROS_CURTO4 } from "../comum";
import { PLANOS_RESPOSTA } from "../cenasResposta";
const Comp: React.FC = () => <Montagem planos={PLANOS_RESPOSTA} semAudio />;
registerRoot(() => <Composition id="DevResposta" component={Comp} durationInFrames={QUADROS_CURTO4} fps={30} width={1080} height={1920} />);
