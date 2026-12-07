# Revisão das atividades — Programação para Dispositivos Móveis

Portal da disciplina: https://thalesvalente.github.io/teaching-mobile/  
Projeto: `isiscoelho-cs/teaching-mobile`  
Branch de trabalho: `feat/universo-if-avalia-mobile`

Este relatório diferencia implementação no GitHub, validação automatizada, documento da oficina e testes que ainda dependem de aparelho ou participante. Não declara entrega ao professor nem avaliação docente.

## Percurso 04 — TypeScript e componentes

- [x] Projeto EDA com tipos e componente `CartaoIndicador`.
- [x] Projeto Memórias com tipos e componente `CartaoMemoria`.
- [x] Componentes recebem dados por props; o cartão de Memórias expõe seleção e estados acessíveis.
- [x] CI executou `npm ci` e `tsc --noEmit` nos dois projetos sem falhas (run 47905635649).

## Aula 05 — acessibilidade e interação

- [x] Melhorias de acessibilidade presentes nos cartões EDA/Memórias e no aplicativo integrado: rótulos, estados selecionados/expandidos, feedback pressionado e alvos de toque.
- [x] TypeScript dos dois projetos passou no CI (run 47905635649).
- [ ] Teste de usabilidade com uma pessoa que ainda não recebeu explicação da interface.
- [ ] Registrar hesitações, barreiras, tentativas inesperadas e sugestões reais no relatório, sem nome ou dados pessoais.

## Aula 06 — rotas, detalhes e formulários

- [x] Expo Router com lista `/acoes`, detalhe dinâmico `/acoes/[id]` e formulário `/acoes/nova`.
- [x] Coleção compartilhada entre telas, IDs estáveis e mensagem para ID inexistente.
- [x] Validação de título (mínimo 3) e resumo (mínimo 10), `trim()`, bloqueio de duplo envio e abertura do detalhe após salvar.
- [x] O PDF da oficina da equipe, datado de 07/10/2026, registra 10,0/10,0 na simulação da atividade de Aula 06 e respostas da equipe. Esse resultado é formativo e não é nota oficial.
- [x] CI executou typecheck, Expo Doctor e exportação Web com sucesso (run 47905635649).
- [ ] Testar a versão Expo em aparelho ou emulador e registrar ambiente, data e resultados.
- [ ] Gravar a demonstração no formato solicitado pelo professor, caso a orientação de entrega exija vídeo.

**Privacidade do PDF:** o documento contém nomes completos de integrantes da equipe. Por isso, ele não foi copiado para este repositório público. Mantenha o PDF no canal privado de entrega indicado pelo professor.

## Aula 07 — estado, filtros e resumo

- [x] M1 `classificarTela`: carregando, erro, base vazia, sem resultados e conteúdo.
- [x] M2 `filtrar`: busca normalizada combinada com categoria e período, sem alterar a coleção original.
- [x] M3 `prepararLista`: identidade estável por ID.
- [x] M4 `resumir`: total, segundo indicador e barras proporcionais/percentuais com unidade.
- [x] Integração em `/dados`: trilhas Memórias/EDA, busca, filtros combinados, detalhes, estados de carregamento/erro/vazio/sem resultado e resumo derivado do recorte.
- [x] CI executou typecheck e testes M1–M4 com sucesso (run 47905635649).
- [ ] Revisão visual em aparelho/emulador, incluindo orientação, ampliação de fonte, contraste, foco e leitor de tela.
- [ ] Registrar capturas sem dados pessoais e completar a ficha de evidências.

## Validação automatizada mais recente

GitHub Actions run **47905635649**: todos os cinco jobs concluídos com sucesso:
1. Estruturas de Dados F01–F08 — `npm ci`, typecheck e check.
2. Aula 07 M1–M4 — `npm ci`, typecheck e testes.
3. Aula 06 — typecheck, Expo Doctor e export Web.
4. Projeto EDA — TypeScript.
5. Projeto Memórias — TypeScript.

Isso comprova verificações automatizadas no CI, não execução nativa em telefone, teste com participante ou aprovação do professor.

## Entrega e limites

- O aplicativo usa dados fictícios e estado em memória.
- Não há autenticação, backend, sincronização, integração com SUAP nem lançamento de notas oficiais.
- O PR #1 permanece aberto como rascunho; não foi incorporado à branch `main`.
- O PDF da equipe não foi publicado no repositório público por conter nomes completos.
- Não foi afirmado que os arquivos foram enviados ao professor.

## Próximas ações indispensáveis

1. Executar o teste de usabilidade da Aula 05 com outra pessoa e preencher as observações verdadeiras.
2. Abrir o Expo em aparelho/emulador e testar os fluxos da Aula 06.
3. Fazer a inspeção visual/acessibilidade da Aula 07 no aparelho e guardar capturas.
4. Entregar o PDF da equipe e as evidências pelo canal privado/oficial indicado pelo professor.
