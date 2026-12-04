# PROMPT BLOQUEANTE — OTIMIZAÇÃO AGRESSIVA DAS NORMAS DO PRODUTO · ZERO REGRESSÕES

**Execute diretamente, SEM `localWorker`.** Inspecione o estado real do repositório, o Git, as precedências e a cadeia normativa do **produto em `./src/`** (`AGENTS.md` e componentes). **Objetivo:** reduzir agressivamente tokens, contexto, leituras, processamento, memória, tempo e custo de consumo por agentes, **sem perda semântica, normativa ou operacional**.

## 1. Invariantes absolutos [1A]

**Toda otimização DEVE preservar integralmente** informação, regras, exemplos com função normativa, exceções, condições, contratos, autoridade, precedências, rastreabilidade, **rigor, incisividade, força, intensidade, explicitude, coesão, coerência e integridade**. **Concisão NÃO autoriza simplificação normativa.** É PROIBIDO omitir distinções relevantes, enfraquecer obrigações, introduzir dubiedade, alterar a aplicação das regras ou promover hipóteses a fatos.

Eliminar, condensar ou dispensar explicações/definições **somente após comprovar** que são desnecessárias à interpretação inequívoca por ChatGPT, Codex e modelos relevantes, inclusive open-source. **NÃO presumir conhecimento universal dos modelos:** em caso de dúvida, conservar a definição. Centralizar regras comuns, eliminar redundâncias reais, pleonasmos, ambiguidades, inconsistências, incompatibilidades, referências conflitantes e trechos sujeitos a interpretações divergentes, **sem suprimir informações distintas**.

## 2. Otimização estrutural e de roteamento

Auditar o **custo efetivo do caminho de leitura**, não apenas o tamanho isolado dos arquivos: entrypoints, índices, precedências, rotas, referências, carga inicial, leituras condicionais, reaberturas, caches, históricos, logs, debug e dados operacionais. Avaliar e, **somente quando houver ganho líquido demonstrável**, reorganizar diretórios, arquivos, sintaxes, distribuição e recuperação de conteúdo, reduzindo leituras de disco, bytes/tokens carregados, contexto retido e consumo computacional/pago.

Avaliar **nós intermediários, híbridos e folhas**, subdivisão de rotas, segmentação e maior granularidade de consulta, inclusive para normas, histórico, logs e depuração. **Comparar vantagens e custos** de cada alternativa: mais rotas podem economizar contexto, mas também aumentar navegação, leituras, duplicações e latência. Aplicar **a menor estrutura que minimize o custo total de cenários reais**, preservando descoberta, acessibilidade, precedência, referências válidas e conteúdo íntegro; **NÃO pulverizar por princípio**.

## 3. Evolução incremental, registro e implementação

1. **Baseline:** verificar estado Git e alterações locais; preservar trabalho não commitado. Na primeira avaliação, usar como referência o **último commit existente antes desta solicitação**, registrando seu SHA; não confundir estado não consolidado com baseline aprovado.
2. **Uma mudança mínima por ciclo:** identificar a oportunidade, confrontá-la com [1A], avaliar impacto/ganho e **registrar previamente** alterações normativas e, quando exigirem código/configuração, a causa, escopo, arquivos/contratos envolvidos, justificativa técnica, riscos, dependências, migração e verificação necessária. **NÃO alterar código para legitimar norma divergente.**
3. **Executar de ponta a ponta:** aplicar a alteração normativa e as **modificações necessárias de código/configuração/roteamento** decorrentes dela, conforme o registro, preservando comportamento, compatibilidade, consumidores e referências. Atualizar índices, links, geradores, testes e documentação **somente quando afetados**.
4. **Comparação bloqueante:** confrontar a mudança com o **último estado efetivamente avaliado e aprovado** (inicialmente o baseline original), cobrindo [1A], integridade, resolução das rotas, equivalência das decisões normativas e ausência de regressões. Medir, quando verificável, custo/tokens/leituras do fluxo completo antes/depois; não declarar economia hipotética como comprovada. **Se houver perda, inconsistência ou piora injustificada, corrigir/reverter ANTES de avançar.**
5. **Git por evolução:** após aprovação de **cada alteração mínima**, efetuar **commit limpo e push**, sem misturar mudanças independentes nem sobrescrever trabalho alheio. Não avançar para outro ciclo com validação pendente ou integração divergente.

## 4. Checkpoint transitório e continuidade entre computadores

Manter **arquivo de controle temporário, versionado e sincronizado via Git durante ESTA tarefa**, com: SHA do baseline original; SHA do **último estado efetivamente avaliado/aprovado**; mudança corrente, justificativa, validações, pendências e referências de commits. Atualizá-lo e fazer commit/push após cada ciclo, de modo que **outra máquina consiga recuperar a referência exata de comparação**. Distinguir commits apenas de checkpoint de alterações normativas; **nunca tomar como aprovado um estado não validado**. Reconciliar divergência entre checkpoint, HEAD/remoto e árvore de trabalho antes de prosseguir. **Somente após conclusão integral**, eliminar o arquivo transitório em commit/push final, preservando histórico e rastreabilidade Git.

## 5. Aceite

**Só concluir quando:** todas as mudanças tiverem comparação incremental aprovada; [1A] estiver integralmente preservado; referências/rotas/precedências e código/configuração permanecerem funcionais; inconsistências identificadas estiverem tratadas; as reduções de custo demonstráveis estiverem fundamentadas; **cada ciclo tiver commit/push validado**; e o checkpoint temporário tiver sido removido **após** a conclusão. Não inventar testes, métricas ou compatibilidade de modelos; distinguir resultados medidos de estimativas. **Cumprimento parcial NÃO é conclusão; jamais sacrificar força normativa para economizar tokens.**
