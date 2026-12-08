# FT-118/FT-119 — v0.1.16 aponta para dois locais canônicos de TODO.ia.md

Origem: https://github.com/jcempro/agents.md/issues/15, 2026-12-07T16:05:58Z, JeanCarloEM. Baseline `87205b0`. Triagem DEC-001/002 sem equivalência. Autorização do desenvolvedor em 08/12/2026: verificar e implementar issues e TODOs com aderência ao RCF; “Publicar 0.1.17 e encerrar as issues”.

Na adoção da release v0.1.16 pelo consumidor gpt-localworker, o verificador da governança passou. A leitura das regras para a primeira retomada, porém, encontrou dois destinos canônicos para a mesma fila.

- `.ia.rules/agents.inc.md`, § de estado (linha 81 na distribuição), declara que a fila canônica reside em `.ia.rules/state/`.
- `.ia.rules/scenarios/governance/state-and-todo.md`, §3, declara que o TODO canônico permanece somente na raiz.
- `.ia.rules/core/runtime/scripts/todo-intake.ts` define `CANONICAL_TODO = "TODO.ia.md"`. A migração de estado grava o índice apontando para `../../TODO.ia.md` e preserva o homônimo legado como histórico.
- Um consumidor que herdou o cabeçalho de governança com a indicação antiga pode fixar essa indicação no hash do cabeçalho ao migrar. A norma também exige preservar o cabeçalho.

A versão e as evidências podem ser verificadas na [árvore publicada](https://github.com/jcempro/agents.md/tree/da36c22404a67037c17de922464a661a0265cdf1/dist/.ia.rules). Duas leituras válidas da mesma distribuição podem induzir gravações em arquivos distintos. Solicita-se alinhar as referências normativas e documentar a transição de cabeçalhos legados preservando o histórico, o Equalizer e os estados. O aceite deve verificar a concordância entre núcleo, cenário, parser e índice de um consumidor migrado.

https://github.com/jcempro/agents.md/issues/15#issuecomment-7488053459

Recomendação técnica: a proposta possui benefício reutilizável e compatibilidade plausível; requer decisão manual do mantenedor. Motivo: há benefício reutilizável e compatibilidade plausível.

<!-- agents-inbox:b35ac1b8aa4b6d5b -->
