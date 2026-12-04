# PROMPT BLOQUEANTE — ABSORÇÃO E INTEGRAÇÃO DO AUTO-LOCAL AO AGENTS.MD | ZERO REGRESSÕES

Atue diretamente no repositório atual, **SEM utilizar, invocar, consultar ou delegar tarefas ao Localworker**. Execute a absorção das normas, funcionalidades e recursos pertinentes de `C:\auto-local` para o projeto construtor de `AGENTS.md`.

**Não se limite a copiar, documentar ou recomendar.** Transfira, adapte, implemente, integre e otimize os recursos pertinentes, respeitando a arquitetura, as normas, a modularização e os mecanismos de otimização do destino.

## 1. CONTEXTO E MODELO OPERACIONAL

O `AGENTS.md` é consumido por agentes que podem operar em três papéis mutuamente exclusivos por execução:

1. **SOBERANO:** agente que opera autonomamente, sem assumir papel na integração Supervisor ⇔ Localworker.
2. **SUPERVISOR:** agente que coordena, delega, acompanha e valida tarefas executadas pelo Localworker.
3. **LOCALWORKER:** agente que recebe e executa tarefas delegadas pelo Supervisor, conforme suas atribuições e limitações.

Supervisor e Localworker normalmente são agentes/instâncias distintos, frequentemente baseados em IAs ou mecanismos diferentes. NÃO presumir que sejam a mesma IA, nem permitir que um agente assuma simultaneamente ambos os papéis.

O `auto-local` implementa a integração Supervisor ⇔ Localworker e disponibiliza normas operacionais específicas para cada papel, armazenadas fora do repositório, em locais do sistema identificados por seus mecanismos de instalação e configuração. Essas normas orientam genericamente os agentes que assumem tais papéis.

**A existência, instalação ou disponibilidade do `auto-local` NÃO significa que a integração esteja ativa em toda execução.** A aplicação das normas específicas depende do papel efetivamente assumido e do contexto operacional identificado.

Atualmente, os projetos construtor de `AGENTS.md` e `auto-local` são utilizados conjuntamente, mas possuem sobreposições normativas e funcionais que provocam duplicações, leituras desnecessárias, consumo de tokens e contexto, processamento, latência e custos adicionais.

O destino deve absorver e centralizar o que for compartilhável, preservando especializações legítimas e eliminando a necessidade de implementar isoladamente, em ambos os projetos, as mesmas normas e funcionalidades.

## 2. AUTOPERCEPÇÃO E IDENTIFICAÇÃO DO PAPEL — OBRIGATÓRIO

O agente em execução DEVE ser capaz de **identificar e saber em qual dos três papéis opera: SOBERANO, SUPERVISOR ou LOCALWORKER**, antes de aplicar normas, roteamentos e responsabilidades específicas.

Normatizar essa capacidade como mecanismo de identificação/autopercepção operacional (*role detection*), contemplando:

- Identificação do papel efetivamente atribuído à execução.
- Reconhecimento da integração Supervisor ⇔ Localworker quando estiver ativa.
- Distinção entre integração instalada/disponível e integração efetivamente acionada.
- Identificação de atribuições, metadados de despacho, configurações, contexto de inicialização e demais sinais confiáveis disponíveis.
- Seleção exclusiva do conjunto de normas correspondente ao papel identificado.
- Prevenção de ativação simultânea de especializações incompatíveis.

A implementação dessa taxonomia PODE utilizar **skills, cenários ou combinação de ambos**, conforme a arquitetura e os mecanismos de carregamento do destino. A escolha DEVE ser feita durante a implementação, com base na solução que ofereça melhor determinação do papel, economia de contexto, clareza normativa e facilidade de manutenção. NÃO impor antecipadamente uma modalidade.

A identificação DEVE ser leve, determinística sempre que tecnicamente possível e executada antes do carregamento das especializações. NÃO exigir que o agente leia integralmente as normas dos três papéis para descobrir qual lhe corresponde.

Estabelecer sinais de identificação confiáveis e inequívocos:
- `SUPERVISOR`: execução efetivamente designada ou inicializada nesse papel.
- `LOCALWORKER`: execução efetivamente designada ou despachada nesse papel.
- `SOBERANO`: execução autônoma, sem atribuição ativa de Supervisor ou Localworker.

NÃO identificar o papel exclusivamente pela existência de ferramentas, disponibilidade de integração, conteúdo da tarefa ou capacidade técnica. Se houver sinais conflitantes ou insuficientes, NÃO presumir um papel integrado: preservar as normas comuns, identificar a incerteza e utilizar mecanismo seguro de resolução.

A arquitetura DEVE garantir que o próprio agente reconheça seu papel e saiba quais responsabilidades, normas, restrições, recursos e rotas lhe são aplicáveis.

## 3. ORIGEM, DESTINO E CLASSIFICAÇÃO DOS RECURSOS

**Origem:** `C:\auto-local`, incluindo repositório, documentação, regras de negócio, normas externas, configurações, scripts, skills, automações e recursos efetivamente utilizados pela integração.

**Destino:** cadeia normativa e operacional do produto atual, especialmente `./src/`, incluindo `AGENTS.md`, componentes normativos, índices, roteadores, referências, skills, cenários, scripts, bibliotecas e mecanismos de descoberta/carregamento legitimamente afetados.

Inspecione integralmente os recursos da origem, inclusive arquivos externos ao repositório, identificando sua localização real por documentação, configurações e mecanismos de instalação. NÃO invente caminhos ou presuma inexistência por ausência no repositório.

Classifique-os:

1. **Normas operacionais:** modus operandi, responsabilidades, restrições, precedências, procedimentos e roteamento de agentes SOBERANOS, SUPERVISORES e LOCALWORKERS. DEVEM ser absorvidos e adaptados ao destino, preservando suas especializações e aplicação condicional.
2. **Recursos de uso da IA:** scripts, skills, ferramentas, automações, configurações e bibliotecas utilizados ou invocados pelos agentes durante suas atividades. DEVEM ser avaliados e absorvidos quando pertinentes.
3. **Recursos de instalação:** scripts, skills e configurações destinados exclusivamente à instalação de ambientes, programas, dependências ou preparação do sistema. NÃO constituem objeto de absorção, salvo componentes reutilizáveis que também tenham finalidade operacional direta para os agentes.
4. **Implementação interna da integração:** componentes exclusivos de inicialização, instalação e funcionamento do `auto-local`. NÃO transplantar indiscriminadamente; absorver somente o que for necessário às funcionalidades normativas ou operacionais pretendidas.

O foco é transferir para o destino **o modus operandi dos agentes e as ferramentas que eles utilizam**, não reproduzir o sistema de instalação ou duplicar a implementação da integração.

Manter inventário rastreável de todos os recursos relevantes, classificando-os como absorvidos, reutilizados, excluídos com justificativa ou pendentes por impedimento. Nenhum recurso pertinente pode ser silenciosamente ignorado.

## 4. ABSORÇÃO NORMATIVA E TAXONOMIA DOS PAPÉIS

Integrar as normas à cadeia normativa do destino, observando:

- Normas comuns aos três papéis DEVEM possuir definição canônica única.
- Particularidades do SOBERANO, SUPERVISOR e LOCALWORKER DEVEM permanecer especializadas.
- Cada agente DEVE carregar somente as especializações correspondentes ao papel identificado.
- O agente SOBERANO NÃO DEVE depender da integração nem carregar desnecessariamente normas exclusivas dos papéis integrados.
- Supervisor e Localworker DEVEM receber suas respectivas atribuições, limitações e procedimentos, sem sobreposição indevida.
- Normas de coordenação, delegação, execução, acompanhamento, comunicação, validação e escalonamento DEVEM preservar as responsabilidades de cada papel.

Aplicar microconceitos reutilizáveis, referências canônicas e especializações mínimas, eliminando definições duplicadas entre `auto-local` e `AGENTS.md`.

**Centralizar normas não significa unificar responsabilidades:** conceitos compartilhados são centralizados; comportamentos específicos permanecem especializados.

Não basta criar três arquivos ou três conjuntos de instruções. A taxonomia DEVE estar integrada à descoberta, identificação do papel, roteamento e carregamento efetivo das normas.

## 5. ABSORÇÃO FUNCIONAL — SKILLS, SCRIPTS E AUTOMAÇÕES

Absorver também as funcionalidades efetivamente disponibilizadas aos agentes, não apenas suas normas.

- Inventariar e avaliar scripts, skills, ferramentas, automações, bibliotecas e configurações de uso da IA.
- Transferir e adaptar suas implementações ao destino, preservando capacidades, contratos, comportamentos e compatibilidade.
- Reaproveitar microfunções, microlibraries e componentes compartilháveis existentes ou criar abstrações quando houver benefício técnico recorrente.
- Centralizar implementações comuns, evitando duplicação entre scripts, skills, ferramentas e automações.
- Adaptar dependências, invocações, permissões, caminhos, configurações, documentação e mecanismos de descoberta.
- Preservar funcionalidades específicas que não possam ser generalizadas, sem criar abstrações artificiais.
- Garantir que os recursos estejam efetivamente disponíveis e utilizáveis pelo agente correspondente, não apenas documentados.

Os recursos DEVEM ser organizados conforme sua finalidade, papel autorizado, dependências e condições de carregamento.

**Absorver significa preservar e disponibilizar a funcionalidade no destino, não reproduzir literalmente a implementação original.**

## 6. INTEGRAÇÃO ENTRE AUTO-LOCAL E AGENTS.MD

A absorção DEVE eliminar a duplicação de responsabilidades normativas entre os projetos.

Avaliar como o `auto-local` instala, disponibiliza e injeta suas normas externas, distinguindo o conteúdo normativo genérico dos mecanismos técnicos necessários à integração.

Quando as normas já estiverem centralizadas e disponíveis no destino:

- Evitar que o `auto-local` continue injetando ou mantendo cópias integrais e redundantes das mesmas regras.
- Preservar, quando necessárias, as instruções mínimas de bootstrap, identificação de papel, ativação e integração técnica.
- Garantir que os agentes recebam as normas canônicas do destino, sem perder capacidade operacional quando a integração estiver ativa.
- Preservar a possibilidade de funcionamento autônomo quando a integração não estiver instalada ou ativa.

Não remover mecanismos da origem antes de assegurar que suas responsabilidades foram efetivamente absorvidas e que não haverá regressão. Qualquer ajuste necessário nos mecanismos de instalação ou disponibilização deve ser fundamentado, rastreável e compatível com o funcionamento existente.

## 7. OTIMIZAÇÃO NORMATIVA E ESTRUTURAL

Aplicar integralmente os princípios de otimização do destino:

- Preservar informações, requisitos, exemplos delimitadores, restrições, exceções, precedências, dependências, contratos, responsabilidades e força normativa.
- Eliminar redundâncias reais mediante microconceitos canônicos, referências inequívocas e especializações mínimas.
- Adaptar conteúdo à estrutura, terminologia, sintaxe e hierarquia documental do destino; NÃO copiar literalmente nem apenas transpor diretórios.
- Reorganizar arquivos, diretórios, índices, rotas e carregamento condicional quando houver ganho efetivo.
- Segregar normas comuns, especializadas, skills, scripts, bibliotecas, históricos, logs e diagnósticos conforme finalidade e frequência de utilização.
- Carregar sob demanda somente normas e recursos pertinentes à tarefa e ao papel.
- Evitar dependências artificiais, definições duplicadas e fragmentação contraproducente.

Decidir pela eficiência global, considerando tokens, contexto lido e retido, I/O, processamento, memória, latência, manutenção e custos de agentes. Avaliar alternativas e distinguir medições de estimativas.

## 8. INTEGRIDADE E NÃO REGRESSÃO

**Nenhuma absorção ou otimização pode reduzir a força, o rigor, a precisão, a explicitude ou a exigibilidade das normas, nem alterar funcionalidades, contratos ou comportamentos válidos.**

- Preservar integralmente o conteúdo útil da origem e do destino, eliminando somente redundâncias comprovadas.
- Respeitar autoridade e precedência documental.
- NÃO converter obrigações em sugestões, hipóteses em fatos ou especializações em regras universais.
- NÃO introduzir dependências, tecnologias ou arquiteturas sem necessidade demonstrável.
- Corrigir inconsistências, ambiguidades, referências quebradas e defeitos sem ampliar arbitrariamente o escopo.
- Garantir que projetos consumidores sem `auto-local` continuem funcionando normalmente.
- Garantir que a identificação dos papéis não dependa de inferências frágeis ou carregamento desnecessário de todas as normas.
- Preservar a compatibilidade com os mecanismos e consumidores existentes, versionando alterações incompatíveis quando inevitáveis.

## 9. RASTREABILIDADE E IMPLEMENTAÇÃO

Antes de cada alteração de código ou configuração, registrar sucintamente:

- Origem, finalidade e contexto do recurso.
- Problema ou necessidade atendida.
- Arquivos e consumidores afetados.
- Comportamento original e pretendido.
- Fundamentação normativa e justificativa técnica.
- Dependências, compatibilidade, riscos e migração.
- Critérios de validação e aceite.

Aplicar as alterações efetivamente necessárias, incluindo scripts, skills, bibliotecas, invocações, referências, roteamento, identificação de papéis, testes e documentação.

NÃO modificar código sem nexo técnico demonstrável. NÃO mascarar incompatibilidades nem ampliar o escopo por conveniência.

## 10. CICLO ATÔMICO, COMPARAÇÃO E GIT

Executar cada evolução como alteração mínima, coesa e verificável, admitindo agrupar mudanças tecnicamente inseparáveis.

1. **Baseline:** inspecionar branch, remotos, histórico e árvore de trabalho. Registrar o SHA do último commit anterior à tarefa. Identificar separadamente alterações staged, unstaged, untracked e commits locais preexistentes não publicados. Preservar trabalho alheio e NÃO publicá-lo incidentalmente.
2. **Planejamento:** registrar previamente a alteração, dependências, impactos, compatibilidade e critérios de aceite.
3. **Execução:** implementar a absorção e suas adaptações estritamente necessárias.
4. **Validação:** comparar com o último estado aprovado e com o baseline original. Verificar integridade normativa, equivalência funcional, identificação dos papéis, roteamento, carregamento, compatibilidade, referências, consumidores, scripts, skills e testes pertinentes. Medir ganhos quando possível, distinguindo resultados medidos de estimativas.
5. **Commit/push:** somente após aprovação, criar commit limpo, atômico e restrito à alteração; executar `git push` para o remoto/branch legítimo. Push malsucedido NÃO conclui o ciclo. Resolver divergências sem sobrescrever trabalho válido.

É PROIBIDO descartar alterações preexistentes, incluir trabalho alheio, realizar operações destrutivas ou reescrever histórico compartilhado. Se não for possível isolar uma alteração com segurança, interromper o ciclo afetado e evidenciar o impedimento.

### 10.1. Checkpoint temporário

Durante exclusivamente esta solicitação, manter arquivo temporário de controle, versionado e sincronizado via Git, contendo:

- SHA do baseline original.
- SHA do último commit de conteúdo efetivamente aprovado.
- Identificação do candidato em avaliação.
- Alterações, justificativas, evidências, testes, impactos e pendências.
- Relação entre commits funcionais e commits de controle.

Criar e sincronizar o checkpoint inicial antes da primeira alteração. Atualizá-lo após cada ciclo aprovado, mediante commit/push próprio, distinguindo commits de controle dos commits de conteúdo.

O registro DEVE permitir, em outra máquina e sem memória da sessão, recuperar baseline e último estado aprovado e repetir as comparações.

NÃO remover ou desversionar o checkpoint durante a execução. Somente após conclusão integral, removê-lo mediante commit/push final, preservando no histórico Git as evidências necessárias.

## 11. ACEITE BLOQUEANTE

Declarar **CONCLUÍDO** somente após comprovar cumulativamente:

1. Inventário da origem integralmente analisado e classificado.
2. Identificação/autopercepção dos três papéis implementada, com determinação inequívoca do papel ativo.
3. Taxonomia SOBERANO/SUPERVISOR/LOCALWORKER implementada como skills, cenários ou solução híbrida tecnicamente justificada.
4. Normas compartilhadas centralizadas e especializações corretamente segregadas.
5. Normas pertinentes dos três papéis absorvidas, sem perda de responsabilidades, contratos ou comportamentos.
6. Funcionalidades, scripts, skills, ferramentas e automações pertinentes absorvidos e operacionalmente disponíveis.
7. Recursos exclusivamente instaladores corretamente excluídos, sem perda de componentes operacionais compartilháveis.
8. Redundâncias entre origem e destino eliminadas mediante reutilização efetiva de microconceitos e componentes.
9. Integração e carregamento condicional compatíveis com os estados ativo, inativo e autônomo.
10. Reestruturação normativa, física e de roteamento executada quando tecnicamente vantajosa.
11. Implementações, dependências, referências e consumidores afetados adaptados e validados.
12. Ausência de regressões, comprovada por comparação incremental com o último estado aprovado e com o baseline original.
13. Commits e pushes efetivos de cada alteração aprovada.
14. Checkpoint temporário removido somente após validação integral, com evidências preservadas no histórico.

**É PROIBIDO** considerar a absorção concluída mediante cópia textual, migração parcial apresentada como integral, mera documentação de recursos não implementados, omissão de componentes pertinentes ou declaração de sucesso sem validação.

**PRIORIDADE ABSOLUTA:** centralizar no projeto construtor de `AGENTS.md` as normas e ferramentas efetivamente compartilháveis, eliminando duplicações com `auto-local` e reduzindo agressivamente o custo de compreensão e execução. O agente DEVE reconhecer autonomamente seu papel e carregar somente as normas e os recursos correspondentes. Preservar integralmente especializações, funcionalidades, contratos e garantias.

**A otimização deve reduzir redundâncias, contexto, tokens e custos, JAMAIS as capacidades, responsabilidades ou exigências dos agentes.**