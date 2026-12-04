# PROMPT BLOQUEANTE — OTIMIZAÇÃO AGRESSIVA DO AGENTS.md DO PRODUTO

Atue diretamente no repositório, **sem utilizar, invocar, consultar ou delegar tarefas ao Localworker**. Execute a otimização; não se limite a propor recomendações.

**Escopo:** cadeia normativa e operacional que governa o produto em `./src/`, incluindo `AGENTS.md`, componentes normativos, índices, roteadores, referências, mecanismos de descoberta/carregamento e os arquivos do repositório legitimamente afetados. Inspecione também as normas superiores aplicáveis. Preserve alterações preexistentes e limite modificações ao escopo necessário.

**Objetivo:** reduzir agressivamente o custo **efetivo** de compreensão e execução das normas — tokens, contexto lido e retido, leituras/I/O, memória, processamento, latência e custos de agentes, sobretudo pagos — por compactação semântica, reestruturação física e otimização de roteamento/carregamento, **sem regressão normativa, funcional ou operacional**.

## 1. INVARIANTE ABSOLUTO — [1A]

Nenhuma economia autoriza perda, enfraquecimento ou alteração indevida de informações, regras, requisitos, decisões, exemplos delimitadores, detalhes, nuances, exceções, restrições, proibições, condições, dependências, contratos, autoridade, precedências, responsabilidades, rastreabilidade ou comportamentos; tampouco de rigor, força, intensidade, incisividade, explicitude, precisão, coesão, coerência e integridade. Preservar normas comuns e especializações locais. NÃO converter hipótese em fato, obrigação em sugestão ou alterar normas para legitimar implementação divergente. **Menos tokens NÃO significam menos exigências.**

Eliminar, fundir, resumir ou simplificar somente redundâncias reais e definições/qualificações dispensáveis, após verificar que a mudança não altera significado, interpretação, exigibilidade ou execução. Dispensar definição especializada apenas quando sua compreensão for inequivocamente segura para ChatGPT, Codex e modelos relevantes, inclusive open source; familiaridade presumida ou popularidade do termo NÃO bastam. Não alegar compatibilidade entre modelos sem fundamento verificável. **Na dúvida, preservar.** Não remover exemplos que delimitam interpretação, precedências ou particularidades locais. Centralizar regras comuns sem apagar especializações.

## 2. INSPEÇÃO, AUDITORIA E COMPACTAÇÃO

Inspecione integralmente a cadeia aplicável ao produto: árvore e nomes de diretórios/arquivos; formatos e sintaxes; distribuição e autoridade dos conteúdos e recursos; entrypoints, índices, referências e consumidores; rotas, descoberta, caches, carregamento inicial/condicional e releituras; normas, históricos, logs, diagnósticos, debugs e demais dados de rastreio.

Identifique e corrija incoerências, incongruências, incompatibilidades, contradições, lacunas, defeitos, ambiguidades, prescrições insuficientes, regras duplicadas/dispersas, pleonasmos, referências quebradas/conflitantes/supérfluas e construções que elevem custos ou induzam interpretação divergente. Corrija as causas, sem inventar fatos ou arquitetura nem alterar decisões legítimas.

A compactação textual é apenas uma frente: não a utilize como substituta da otimização estrutural e operacional.

## 3. REESTRUTURAÇÃO FÍSICA, DISTRIBUIÇÃO E ROTEAMENTO

Investigue e aplique as reestruturações tecnicamente vantajosas, incluindo:

- Reorganizar, aninhar, mover, dividir, agrupar ou consolidar arquivos e diretórios por autoridade, finalidade, contexto, escopo, frequência de acesso e tipo de dado; separar núcleo normativo mínimo, normas especializadas e materiais operacionais/históricos, preservando retenção, integridade, localização, recuperação e consulta.
- Centralizar conteúdo compartilhado e carregar sob demanda somente normas, contextos e evidências pertinentes; reduzir leituras integrais/repetidas, reaberturas, duplicações, memória e tokens retidos, sem ocultar obrigações.
- Reavaliar e, quando houver ganho líquido, granularizar rotas, criando ou reorganizando nós intermediários, híbridos e folhas para evitar leitura integral de arquivos grandes em tarefas específicas, sem perder regras transversais, precedência ou determinação inequívoca da rota correta.
- Segregar normas, histórico, logs, debugging e diagnósticos para impedir carregamento automático quando dispensável, preservando descoberta, auditoria e acesso quando necessários.
- Reconciliar cada movimentação com caminhos, índices, links, resolutores, consumidores, scripts, ferramentas, configurações, testes e documentos afetados. NÃO deixar referências órfãs, dependências quebradas ou caminhos ambíguos.

**Decida pelo custo total, não pelo número de arquivos.** Compare alternativas em fluxos representativos, considerando tokens/bytes lidos e retidos, chamadas e leituras, navegação, I/O, latência, processamento, memória, duplicação e manutenção. Mais nós podem economizar contexto ou custar mais do que economizam. NÃO pulverize indiscriminadamente, crie nós inúteis ou faça mudanças cosméticas. Aplique a distribuição de melhor eficiência global verificável; rejeite alternativas contraproducentes com justificativa, sem deixar de investigar as demais oportunidades. Distinga sempre medições de estimativas.

## 4. RASTREABILIDADE E IMPLEMENTAÇÃO DAS MUDANÇAS

Antes de cada alteração que envolva código ou configuração, registre, de forma sucinta e suficiente para auditoria: problema/contexto; norma ou decisão fundamentadora; arquivos e consumidores afetados; comportamento atual e pretendido; justificativa e ganho esperado; dependências; riscos; migração/compatibilidade; validação e critérios de aceite. Registre também decisões de reorganização/roteamento e alternativas relevantes rejeitadas.

Com base nesses registros, aplique as alterações de código/configuração efetivamente exigidas pela evolução normativa, inclusive referências, invocações, ferramentas, scripts e testes. Modifique somente o que tiver nexo técnico demonstrável. É PROIBIDO alterar código para legitimar divergência em relação à norma, mascarar incompatibilidades ou ampliar o escopo sem necessidade.

## 5. CICLO ATÔMICO, COMPARAÇÃO E GIT

Execute um ciclo por alteração mínima, coesa, isolável e verificável. Mudanças tecnicamente inseparáveis que componham uma única migração podem integrar o mesmo ciclo; NÃO agrupe mudanças independentes.

1. **Baseline e estado inicial:** inspecione branch, upstream/remotos, histórico e árvore de trabalho. Registre como baseline original o SHA do último commit existente antes do trabalho. Identifique separadamente alterações staged, unstaged e untracked preexistentes; preserve-as, não as considere aprovadas e não as inclua nos commits da tarefa. Identifique também commits locais preexistentes ainda não publicados; NÃO os publique incidentalmente. Se o fluxo legítimo do repositório não permitir isolar as alterações desta tarefa sem incluí-los, interrompa o push afetado e evidencie o impedimento. Se não for possível distinguir ou preservar trabalho alheio com segurança, interrompa o ciclo afetado e evidencie o impedimento.
2. **Planejamento:** selecione uma alteração mínima; registre previamente o exigido na seção 4; avalie [1A], impactos, migração, compatibilidade e custo de leitura ponta a ponta.
3. **Execução e validação:** aplique a mudança e somente suas adaptações decorrentes. Compare-a com o último estado efetivamente avaliado e aprovado — inicialmente o baseline — e também com o baseline original. Verifique preservação de [1A], semântica, autoridade, roteamento, referências, arquivos, consumidores, contratos, compatibilidade e testes pertinentes. Meça ganhos quando possível. Regressão, perda, corrupção, ambiguidade ou piora injustificada REPROVAM o candidato; corrija ou reverta antes de avançar.
4. **Commit e push:** somente após aprovação, crie commit limpo, atômico e restrito à mudança, sem incluir trabalho alheio ou mudanças independentes; execute `git push` para o remoto/branch legítimo. Um ciclo não está concluído se o push falhar. Reconcilie divergências externas sem sobrescrever trabalho válido e revalide o resultado. São PROIBIDOS operações destrutivas, `force-push` e regravação de histórico compartilhado.

Repita o ciclo para CADA alteração mínima aprovada.

## 6. CHECKPOINT TEMPORÁRIO, VERSIONADO E RECUPERÁVEL

Durante exclusivamente esta solicitação, mantenha arquivo temporário de controle, versionado e sincronizado via Git, contendo no mínimo:

- SHA do baseline original;
- SHA do último commit de conteúdo efetivamente avaliado e aprovado;
- identificação do candidato/ciclo em avaliação (SHA de commit ou, se ainda não commitado, identificador reproduzível da árvore/diff);
- alterações, justificativas, evidências de comparação e testes;
- impactos em código/configuração, pendências e commits relacionados.

Registre checkpoints por ciclo e distinga inequivocamente **commits de controle** de **commits de conteúdo aprovado**. Atualize o ponteiro de aprovação somente após validação, nunca apenas por status ou existência de commit. O checkpoint deve permitir, em outra máquina e sem memória da sessão, recuperar baseline e último estado aprovado e repetir as comparações. Antes de cada retomada, confira consistência com `HEAD`, remoto, histórico e árvore local.

Crie, versione, faça commit e push de um checkpoint inicial antes da primeira alteração. Após cada ciclo, atualize o checkpoint com o resultado e as evidências; faça commit e push próprios, separados do commit de conteúdo, para que o estado aprovado fique recuperável em qualquer máquina. Os commits de checkpoint devem ser mínimos e rastreáveis; não podem contaminar commits funcionais nem servir como novo baseline normativo. Não remova nem desversione o controle durante a execução. **Somente após conclusão e validação integrais**, remova-o por commit/push final, preservando no histórico Git as evidências necessárias. Não o transforme em norma permanente.

## 7. ACEITE BLOQUEANTE — CONCLUSÃO INTEGRAL

Declare **CONCLUÍDO** somente após comprovar cumulativamente:

1. Redução efetiva e fundamentada do custo total de tokens, leituras, contexto, processamento, latência e consumo pago, distinguindo medições de estimativas.
2. Preservação integral de [1A], contratos e comportamentos.
3. Auditoria e correção dos defeitos encontrados.
4. Investigação E execução de todas as oportunidades viáveis de reorganização física, segregação de conteúdos, segmentação de rotas e carregamento seletivo, rejeitando com justificativa apenas as contraproducentes.
5. Implementação rastreável das alterações necessárias de código/configuração e verificação dos consumidores afetados.
6. Aprovação de cada ciclo por comparação com o último estado validado e possibilidade de confronto com o baseline original.
7. Commit/push efetivo de cada mudança aprovada e sincronização dos checkpoints.
8. Remoção do arquivo temporário somente ao final, mediante commit/push, com preservação das evidências no histórico.

É PROIBIDO economizar tokens à custa da norma, substituir reestruturação por compactação textual, ocultar pendências, inventar compatibilidade/ganhos/testes, aprovar regressões, declarar sucesso parcial ou deixar alterações não verificadas. Impedimentos reais DEVEM ser evidenciados, nunca apresentados como êxito.

**PRIORIDADE ABSOLUTA:** reduzir o custo de compreender, localizar, carregar e executar as normas — jamais aquilo que elas exigem, proíbem ou garantem. Menos contexto e menos tokens, com a mesma ou maior precisão, força normativa, rastreabilidade e segurança operacional.
