# PoupaGrana — plano de desenvolvimento assistido

## Objetivo

Aprender Next.js, TypeScript, Node.js, Express e PostgreSQL construindo uma aplicação web de finanças pessoais. Felipe já tem experiência avançada em HTML, CSS, JavaScript e React; o estudo dará mais atenção a backend, integração e bancos de dados.

O planejamento inicial é suficiente. O desenvolvimento começa pela etapa 1. Decisões restantes serão resolvidas quando forem necessárias à entrega em andamento, sem uma nova rodada extensa de perguntas ou atividades de wireframe.

## Como trabalharemos

1. O tutor apresenta uma tarefa pequena: objetivo, conceitos necessários, resultado esperado e critérios de conclusão.
2. Felipe pesquisa, escreve o código e executa a aplicação.
3. Ao terminar, Felipe comunica qual etapa realizou e o que observou; se houver erro, informa o sintoma e onde ocorreu.
4. O tutor inspeciona os arquivos pertinentes e verifica o que conseguir executar ou observar. Explica o que funciona, o que precisa mudar, por que e como investigar.
5. Felipe faz as correções. Quando os critérios da atividade forem atendidos, seguimos para a próxima.

O tutor não escreve nem corrige código pelo aluno. Não fornece snippets, SQL pronto, configuração pronta ou comandos que façam a atividade por ele. Pode consultar documentação oficial, revisar arquivos e executar verificações existentes apropriadas, sem instalar dependências, executar migrações ou modificar fontes e dados.

Cada etapa abaixo pode ser dividida em várias atividades curtas. As etapas não correspondem a um número fixo de dias ou perguntas. A revisão considera o objetivo atual; assuntos avançados não impedem uma entrega básica de funcionar.

## Divisão de responsabilidades

- Next.js: páginas, interface React, navegação e recursos de renderização da aplicação web.
- TypeScript: tipagem e verificação durante o desenvolvimento do frontend e da API.
- Node.js: ambiente de execução do servidor.
- Express: organização da API, com validação, autorização e regras de negócio no backend.
- PostgreSQL: persistência, relacionamentos, restrições e operações consistentes sobre os dados.

O frontend acessará os dados pela API Express. O acesso ao PostgreSQL e a aplicação das regras de negócio ficarão no backend. Recursos de servidor do Next.js serão explicados conforme necessários, sem duplicar a API.

## Sequência de entregas

| Etapa | Entrega prática | Conceitos centrais | Evidência de conclusão |
|---|---|---|---|
| 1 | Frontend Next.js com TypeScript funcionando localmente | Estrutura inicial, App Router, página, layout e scripts do projeto | Página inicial personalizada abre no navegador; alterações aparecem e o projeto passa pela verificação de tipos disponível |
| 2 | API Express com TypeScript funcionando localmente | Node, servidor HTTP, rotas, requisição, resposta e execução de TypeScript | Uma rota de verificação responde com dados estruturados; Felipe sabe identificar o processo e a porta da API |
| 3 | Primeira comunicação entre frontend e API | HTTP, JSON, origens, configuração de endereços e estados assíncronos | A página exibe uma informação recebida da API e apresenta carregamento e falha de maneira compreensível |
| 4 | PostgreSQL e exercícios pequenos em ambiente de estudo | Tabela, linha, coluna, tipos, chave primária, chave estrangeira, restrições, consultas e transações | Felipe cria e consulta dados de exemplo, relaciona dois conjuntos e explica uma restrição que protege sua consistência |
| 5 | Cadastro, login e logout de usuários | Persistência de usuários, proteção de senhas, autenticação, sessão, autorização e validação em execução | Um usuário consegue entrar e sair; requisições sem autenticação são recusadas; dados de entrada são validados pela API |
| 6 | Contas financeiras e carteiras | Modelagem mínima do domínio, propriedade dos registros, migrações e integração completa | Usuário cadastra e consulta suas contas; o valor informado entra uma única vez como saldo inicial ou receita; outro usuário não acessa esses registros |
| 7 | Receitas, despesas e categorias | Datas, precisão monetária, filtros, relacionamentos e despesas previstas versus pagas | Registros persistem após reiniciar a aplicação; pagamentos afetam o saldo corretamente; edição e exclusão mantêm os resultados consistentes |
| 8 | Transferências entre contas próprias | Transações no banco, integridade e operações que envolvem mais de um registro | Os saldos de origem e destino mudam juntos; uma falha não deixa apenas metade da operação concluída; transferência não vira receita ou despesa |
| 9 | Metas de economia e acompanhamento de poupança | Relação entre conta e meta, reservas, contribuições e progresso calculado | Usuário acompanha objetivo e progresso; reservar dinheiro não aumenta o patrimônio nem gera uma despesa fictícia |
| 10 | Cartões, compras parceladas e faturas | Fechamento, vencimento, distribuição das parcelas, arredondamento, limite e pagamento | Parcelas pertencem às faturas corretas; o pagamento afeta a conta e o limite conforme a regra; os relatórios não duplicam o gasto |
| 11 | Dashboard mensal com dados reais | Agregações, intervalo de datas, resultado realizado e previsão | Receitas recebidas e despesas pagas compõem o resultado realizado; compromissos pendentes entram na previsão secundária; totais podem ser conferidos com registros conhecidos |
| 12 | Revisão integrada e preparação para publicação | Testes relevantes, builds, responsividade, acessibilidade, configuração dos ambientes e implantação | Fluxos principais funcionam de ponta a ponta, verificações passam e existe um procedimento compreendido para executar e publicar a aplicação |

A primeira entrega conjunta das etapas 1 a 3 será uma página no navegador exibindo uma resposta real da API. Ela não depende de banco ou autenticação.

Na etapa 4, os primeiros exercícios ocorrerão com dados de estudo. A modelagem real será construída gradualmente, começando pelo necessário às funcionalidades seguintes. Ferramentas de acesso a dados, autenticação, testes e publicação serão escolhidas com justificativa quando forem necessárias; não há exigência antecipada de ORM, Docker ou novas tecnologias.

Na etapa 5, trabalharemos inicialmente com o cadastro mínimo do usuário. A verificação de acesso aos dados de outra pessoa será ampliada assim que existirem contas financeiras na etapa 6.

Precisão monetária, datas, autorização e consistência serão verificadas durante as respectivas entregas, sem esperar a etapa final. Testes automatizados serão introduzidos para regras relevantes, como transferências e parcelamentos, sem transformar cada detalhe visual em um teste.

## Decisões já tomadas

- Produto web para navegador, com layout responsivo para computador e celular.
- Lançamentos manuais, sem integração bancária ou movimentação automática de dinheiro.
- Um usuário pode ter várias contas financeiras e carteiras; pode começar com apenas uma.
- Ao criar uma conta ou carteira, o usuário escolhe se o valor informado será saldo inicial ou receita. O mesmo valor não será contado duas vezes. A classificação e o período informado serão respeitados.
- Despesas podem ser registradas antes do pagamento, com vencimento e situação de pagamento. O pagamento efetivo altera o saldo da conta utilizada.
- Cartões e parcelamentos fazem parte da primeira versão. A compra mantém referência ao total, ao número de parcelas e ao início; cada parcela fica associada à respectiva fatura.
- Metas de economia e acompanhamento de contas poupança serão oferecidos. O vínculo entre metas e contas será definido ao implementar esse recurso.
- O dashboard prioriza receitas recebidas, despesas pagas e resultado realizado. A previsão de quanto sobrará aparece em um bloco menor.
- Registrar despesa é a ação principal da página inicial.
- Cada pessoa acessa e movimenta somente seus próprios dados financeiros. A API verifica essa permissão.
- O pagamento de uma fatura quita os compromissos existentes, sem duplicá-los nos totais de despesas.
- Regras como pagamento parcial, juros, estornos e despesas recorrentes serão discutidas somente se forem necessárias; não serão incluídas silenciosamente no escopo.

## Design inicial aplicado durante a implementação

O visual será desenvolvido junto às funcionalidades, começando por componentes básicos. A etapa 12 revisa a consistência; ela não marca o início do trabalho visual.

- Direção: leve, acolhedora, navegação clara e poucas informações iniciais.
- Temas: claro e escuro, com cores definidas por função.
- Identidade menta: #73E7A5; tons claros de apoio da referência: #91EDBC, #AFF3D2, #CCF9E9 e #EAFFFF.
- Paleta funcional inicial: fundo #F7FBF9 / #111B17; superfície #FFFFFF / #1B2A23; texto principal #18372A / #EAF5EE; texto secundário #50675A / #A9BFB2, respectivamente nos temas claro e escuro.
- Ação principal: #73E7A5 com texto #123024. Erro: #B42318 / #FFB4AB. Atenção: #825400 / #F2CE7E.
- Tipografia: Nunito Sans, com referências de 32 px para o resultado principal, 24 px para título e outros valores, 20 px para seções, 16 px para texto comum e 14 px para apoio. Pesos principais: 400, 600 e 700.
- Espaçamentos de referência: 8 px entre ícone e texto ou rótulo e campo; 16 px entre campos; 24 px dentro de blocos; 32 px entre seções.
- Cantos inicialmente propostos: 8 px em controles e 12 px em blocos de conteúdo.
- Durante o envio: botão em carregamento e proteção contra cliques repetidos. Na API, a prevenção de duplicidades será estudada quando a operação exigir.
- Sucesso confirmado pela API: toast no topo à direita em telas maiores e centralizado no topo em telas menores.
- Erros de preenchimento: orientação junto ao campo. Falhas da operação: feedback compreensível e preservação do formulário. Registro técnico de erros será estudado no backend.

Essas referências serão ajustadas ao observar conteúdo real, diferentes larguras de navegador e estados dos componentes. Wireframes não fazem parte das atividades.

## Atividade atual — etapa 1

### Objetivo

Iniciar o frontend e entender o projeto gerado, usando a experiência prévia em React como ponto de partida.

### O que fazer

1. Verificar se existe uma versão LTS do Node compatível com os requisitos atuais do Next.js e identificar o gerenciador de pacotes que será utilizado.
2. Organizar o repositório para que frontend e API tenham espaços separados. Nesta atividade, trabalhar apenas no frontend.
3. Usando a documentação oficial, iniciar uma aplicação Next.js com TypeScript e App Router. Examinar as opções de ferramentas adicionais antes de escolhê-las; não há exigência de Tailwind ou biblioteca de componentes.
4. Localizar a página inicial, o layout principal e os scripts de desenvolvimento e verificação disponibilizados pelo projeto.
5. Personalizar a página inicial para exibir o nome PoupaGrana e uma descrição curta do propósito do produto.
6. Executar localmente, abrir no navegador e conferir que uma alteração na página aparece.
7. Executar a verificação de tipos disponibilizada pelo projeto e observar o resultado.

### O que pesquisar

- Diferença entre página e layout no App Router.
- Função do arquivo de dependências e scripts do projeto e do arquivo de lock do gerenciador.
- Como o TypeScript acrescenta verificação de tipos ao desenvolvimento em JavaScript.

Não é necessário concluir um curso de Next.js ou TypeScript antes dessa primeira entrega. Estudar o suficiente para explicar o que foi utilizado.

### Critérios de conclusão

- A página personalizada abre no navegador e reflete alterações.
- Não há erros de execução aparentes no terminal ou no console do navegador.
- A verificação de tipos passa.
- Felipe identifica onde a página e o layout estão e descreve a responsabilidade de cada um.

### Como solicitar a revisão

Informar que concluiu a etapa 1, onde o frontend foi criado e o que conseguiu executar. Se houver dificuldade, explicar o comportamento esperado e o observado. O tutor inspecionará os arquivos diretamente quando houver acesso, sem exigir cópia integral do código.

### Referências oficiais consultadas

- Next.js — instalação e requisitos: https://nextjs.org/docs/app/getting-started/installation
- Node.js — versões para instalação: https://nodejs.org/en/download
- TypeScript para quem já conhece JavaScript: https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html

Consultar novamente requisitos e ferramentas quando a atividade for iniciada; o plano não fixa versões de bibliotecas.
