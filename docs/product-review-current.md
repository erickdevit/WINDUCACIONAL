# Revisão De Produto Do Código Atual

**Data da revisão:** 9 de dezembro de 2026  
**Escopo:** leitura do código, documentação do produto, arquitetura, segurança, testes e histórico recente. Esta revisão organiza decisões e prioridades de produto; não é uma auditoria completa de segurança nem uma validação em produção.

## Síntese

O WINDUCACIONAL já passou da fase de protótipo visual. O repositório contém autenticação e papéis, turmas, persistência PostgreSQL e de discos, e um conjunto amplo de atividades e ferramentas educacionais. A leitura estrutural encontrou 28 pastas de apps, aproximadamente 130 declarações de rotas no backend, 16 migrations SQL e 38 arquivos de teste.

O principal risco de produto agora é a distância entre a capacidade implementada e a proposta educacional ainda pouco definida. Há muitas áreas funcionais, mas a documentação não estabelece um público prioritário, a jornada central que deve ser excelente, nem indicadores que mostrem se as atividades ajudam alunos ou professores. A visão e o roadmap também descrevem como “futuras” partes que já existem no código.

**Recomendação:** consolidar a experiência central e validar resultados de aprendizagem antes de ampliar o catálogo. Tratar confiabilidade, segurança de dados de alunos e operação como condições para qualquer piloto com pessoas reais.

## Estado Do Produto Observado

- **Perfis:** professor e aluno, com classificação Kids/Normal derivada da turma; a interface e o backend têm áreas e permissões por papel.
- **Base de uso:** login, turmas, agenda, presença, usuários, discos virtuais e instalação em Docker/PostgreSQL.
- **Atividades:** avaliações, lições e grupos, digitação, frequência, apostilas, desenho em turma, jogos em salas, quiz, montagem de PC e outras ferramentas do desktop simulado.
- **Sincronização:** alguns fluxos usam SSE para atualização em tempo real.
- **Qualidade:** existem 38 arquivos de teste no repositório, mas a estratégia documentada ainda caracteriza a cobertura como inicial e não equivalente a testes reais de integração PostgreSQL e jornadas completas no navegador.
- **Documentação:** a arquitetura descreve muitas capacidades implementadas; em contraste, a visão e o roadmap mantêm autenticação, administração e persistência como escopo futuro.

## Pontos Fortes

1. **Boa base de gestão escolar:** papéis, turmas, classificação de alunos, agenda e frequência formam um núcleo útil para uma experiência de professor e aluno.
2. **Atividades com regras de domínio:** avaliação, progresso, desenho e jogos têm regras e autorização no servidor em vez de depender apenas da interface.
3. **Atenção a contextos diferentes:** existem caminhos específicos para alunos Kids e Normal, além de experiências que podem funcionar em celular ou em janela do simulador.
4. **Evolução rastreável do banco:** migrations versionadas criam um caminho mais seguro para atualizar instalações existentes.
5. **Documentação técnica detalhada:** `architecture.md`, `security.md` e `testing-strategy.md` já registram comportamentos e riscos que facilitam decisões de produto e engenharia.

## Lacunas De Produto E Riscos

### P0 — Definição do primeiro valor educacional

O produto reúne muitos apps, mas a visão não diz qual problema escolar vem primeiro, quem é o usuário prioritário, qual atividade demonstra valor em uma aula e como o professor percebe esse valor. Sem isso, novas funcionalidades podem aumentar manutenção sem melhorar a aprendizagem.

**Decisão necessária:** escolher um caso de uso de piloto, por exemplo uma turma usando uma atividade do início ao acompanhamento pelo professor, e explicitar objetivo, duração, resultado esperado e evidência de conclusão.

### P0 — Confiança, privacidade e prontidão para uso com alunos

O produto trata contas, presença, provas, trabalhos e arquivos de alunos. A própria documentação registra pontos a validar antes de uso real, como limite de tentativas no cadastro público, política de segurança HTTP, validação de dados locais, links externos e política de backup/restore. A revisão não testou cada controle nem avaliou obrigações legais.

**Critério de produto:** piloto com dados reais só após responsáveis técnicos confirmarem controles de acesso, recuperação de conta, retenção e restauração de dados, proteção da aplicação publicada e procedimento de resposta a incidentes.

### P1 — Jornada professor–aluno fragmentada

Há várias áreas, cada uma com seu próprio fluxo. Falta na visão uma jornada que conecte preparação do professor, acesso do aluno, realização da atividade e leitura do resultado. Isso pode tornar o conjunto difícil de descobrir e operar, mesmo que cada app funcione isoladamente.

**Direção:** priorizar uma entrada por papel com próximos passos claros, e uma sequência curta de tarefa: professor prepara e atribui; aluno realiza; professor acompanha e retoma.

### P1 — Diferença entre documentação de produto e produto entregue

`product-vision.md` e `roadmap.md` falam de autenticação, administração e backend como trabalho futuro, embora a arquitetura e o código já descrevam essas capacidades. Isso enfraquece o planejamento, o onboarding e a comunicação de escopo.

**Ação:** revisar visão, escopo e roadmap para separar capacidades existentes, critérios ainda não validados e próximos investimentos.

### P1 — Sucesso sem métricas definidas

Os documentos descrevem muitos comportamentos, mas não há metas de adoção, conclusão, frequência de uso ou redução de esforço do professor. Sem métricas, não é possível decidir quais apps manter, melhorar ou descontinuar.

**Ação:** definir poucas métricas para o piloto, sem coletar dados desnecessários: turmas que iniciam, atividades concluídas, alunos que conseguem retomar e tempo do professor para acompanhar resultados.

### P2 — Amplitude funcional versus suporte

O catálogo amplo traz valor exploratório, mas aumenta o custo de suporte, acessibilidade, compatibilidade e evolução. O `AGENTS.md` também aponta componentes muito extensos em Digitação e Frequência e cobertura automatizada ainda em evolução.

**Direção:** manter uma fila de manutenção explícita e só iniciar novos apps quando o fluxo prioritário, suporte e qualidade estiverem dentro de critérios acordados.

## Backlog Recomendado

| Prioridade | Entrega | Critério de aceite de produto |
|---|---|---|
| P0 | Definir público e objetivo do piloto | Documento curto identifica pessoa usuária, problema, aula/cenário, resultado esperado e limites do piloto. |
| P0 | Alinhar a visão com o código atual | Visão e roadmap distinguem o que existe, o que está validado e o que continua planejado. |
| P0 | Aprovar critérios de prontidão com alunos | Responsáveis confirmam acesso por papel, privacidade, restauração, segurança de publicação e suporte operacional antes de incluir dados reais. |
| P1 | Descrever e simplificar a jornada principal | Professor consegue criar/atribuir uma atividade; aluno encontra e conclui; professor localiza o resultado sem depender de instruções externas. |
| P1 | Definir métricas do piloto | Cada métrica tem definição, fonte mínima de dados, período e decisão que ela orienta. |
| P1 | Fazer verificação acessível e móvel do fluxo piloto | Fluxo pode ser concluído por teclado e em tela pequena, com feedback de erro e estado de salvamento compreensíveis. |
| P2 | Classificar catálogo por objetivo de aprendizagem | Apps estão associados a objetivos e faixa/nível, permitindo escolher o app sem conhecer o nome técnico. |
| P2 | Revisar apps a partir de uso observado | Decisões de manter, melhorar ou pausar funcionalidades são baseadas em feedback e métricas do piloto. |

## Decisões A Resolver Pela Equipe

1. Qual é o primeiro público e cenário que o Conecta/WINDUCACIONAL deve atender: laboratório de informática, atividade complementar, reforço, ou outro?
2. Qual conjunto pequeno de atividades formará o piloto e qual objetivo de aprendizagem cada uma atende?
3. O piloto usará contas/dados reais de estudantes ou somente dados de teste até a revisão operacional e de privacidade?
4. Quais indicadores são úteis para professores sem transformar a plataforma em mecanismo de vigilância ou coleta excessiva?

## Limites Da Revisão

Esta é uma avaliação de produto baseada na documentação e na estrutura visível do repositório. Não executei a suíte de testes, build, avaliação de acessibilidade, testes de segurança, jornadas em navegador, nem inspeção do ambiente publicado. As contagens de rotas e apps são aproximações estruturais, não medidas de qualidade ou cobertura.
