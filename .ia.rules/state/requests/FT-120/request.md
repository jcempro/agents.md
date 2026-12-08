# FT-120/FT-121 — Exigir monitor e distinguir retomada anterior de novo repasse na mensagem final do Supervisor

Origem: https://github.com/jcempro/agents.md/issues/16, 2026-12-08T01:21:57Z, JeanCarloEM. Baseline `87205b0`. Triagem DEC-001/002 sem equivalência. Autorização do desenvolvedor em 08/12/2026: verificar e implementar issues e TODOs com aderência ao RCF; “Publicar 0.1.17 e encerrar as issues”.

A integração gpt-localworker já fornece job_id, monitor_url e monitor_index_url no recibo RUNNING. Na v0.1.16 a seção Execução persistente e retomada de resources/execution-role/supervisor.md prevê aviso de links e checkpoint, mas não exige que a própria mensagem final separe o resultado da retomada anterior do novo despacho. Um caso observado informou RUNNING e mencionou pendências genéricas, sem link para o painel nem discriminação das etapas restantes.

Solicita-se que o módulo oficial exija, para todo despacho seguido de suspensão, a mensagem final com link funcional recebido da instalação, ID, ação anterior, resultado comprovado, estado e saldo, seguidos do objetivo global, objetivo imediato, ação delegada e todas as pendências até a conclusão. Na primeira delegação, explicitar ausência de retomada. O Supervisor deve conferir a cobertura semântica das pendências e usar o bloco emitido pelo provedor; ausência de dados ou de monitor impede aceitar o repasse. Preservar N7C, U6C, restrições de replay e a diferença entre despacho e entrega. A integração implementa o recibo e a verificação técnica. O teste de aceite deve incluir uma mensagem sem link, outra que omite a etapa anterior e uma completa, no turno e trabalho corretos.

https://github.com/jcempro/agents.md/issues/16#issuecomment-7501795462

Recomendação técnica: a proposta possui benefício reutilizável e compatibilidade plausível; requer decisão manual do mantenedor. Motivo: há benefício reutilizável e compatibilidade plausível.

<!-- agents-inbox:20908bf86527fabc -->
