# Regular o repasse QUEUED e a coordenação de atribuições por chat e repositório

Origem https://github.com/jcempro/agents.md/issues/17 · 08/12/2026. Autorização expressa do desenvolvedor para implementar, validar e publicar patch. Destino RCF §25. Triagem sem equivalência com decisões recusadas.

# FT-FILA-SERIAL · 08/12/2026

Pedido do desenvolvedor: “Retome a Issue #1, corrija as releituras desnecessárias do LocalWorker e atualize a instalação. Só encerre a Issue se, em um despacho real no consumidor, o próprio LocalWorker concluir a edição e passar no teste sem releituras desnecessárias; e também, o disposto no anexo, considerando suas possíveis incoerencias e incongruenciass (e corrigindo-as).”

Fonte integral em [anexo.md](anexo.md). Destino: RCF.md. O índice de recusas está ausente. A FT-RECORRENCIA continua com aceite próprio em uso. A correção do runtime da Issue #1 pode ser instalada independentemente da fila.

## Necessidade normativa para jcempro/agents.md

O Supervisor vigente só reconhece RUNNING para repasse e orienta uma unidade por despacho. A integração precisa aceitar atribuições concorrentes e distinguir a aceitação durável QUEUED do início RUNNING. Uma atribuição conserva a identidade da conversa, raiz e turno de origem. A posição pode mudar entre conversas, nunca dentro da conversa nem para um job já ativo.

Especificar nos módulos oficiais quando um Supervisor pode suspender com recibo QUEUED, como registrar monitor, histórico, ação e pendências, como considerar as atribuições existentes, consolidar somente as próprias solicitações ainda pendentes preservando requisitos, e exigir independência técnica justificada para várias unidades no mesmo repositório. Falha ou alteração parcial de um predecessor não autoriza executar automaticamente trabalho dependente. Preservar U6C, vínculo de autorização, Q8S, recuperação sem replay e ordem dos efeitos.

Aceite normativo: exemplos e validações para aceitação sem início, promoção, cancelamento/reformulação e falha parcial, compatibilidade com clientes existentes e release patch publicado conforme o fluxo oficial. Esta integração só instala a fila após verificar o conteúdo do release e adotar os recursos oficiais. O contrato de edição da Issue #1 continua exigindo edição real e teste bem-sucedido do próprio Worker no consumidor.

