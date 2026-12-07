# Universo IF Avalia — aplicativo móvel

Protótipo acadêmico em React Native, Expo e TypeScript para organizar avaliações, consultar critérios, validar cadastros, filtrar coleções e acompanhar indicadores.

## Executar
```bash
npm install
npx expo-doctor
npm run web
```
Para Android/iOS, use `npm start` e abra em dispositivo ou emulador. O projeto ainda não inclui `package-lock.json`; gere-o com `npm install` antes de usar `npm ci`.

## Implementado
- Lista e detalhe variável de avaliações com IDs estáveis.
- Formulário com validação de título (mínimo 3 caracteres) e descrição (mínimo 10).
- Cadastro válido entra na coleção; entradas inválidas não são adicionadas.
- Navegação Expo Router com lista, detalhe por ID e formulário fixo em `/acoes`, `/acoes/[id]` e `/acoes/nova`.
- Integração da Aula 07 em `/dados`, com trilhas Memórias/EDA, busca, filtros combinados, lista com IDs estáveis, estados vazios/erro e resumo com barras derivadas do recorte.
- Filtros combinados por texto, categoria e período.
- Estado sem resultados e limpeza de filtros.
- Painel com contagens e barras percentuais calculadas do recorte filtrado.
- Alvos de toque, feedback pressionado, rótulos e estados acessíveis.

## Validação manual pendente
- [ ] Abrir `/acoes`, acessar dois IDs diferentes, testar ID inexistente e retorno com/sem histórico.
- [ ] Testar título com 2/3 caracteres, resumo com 9/10, espaços externos e toque duplo no formulário.
- [ ] Em `/dados`, combinar busca, categoria e período; limpar filtros; alternar base vazia e erro.
- [ ] Abrir detalhes de Memórias e EDA e confirmar que o recorte da lista é preservado.
- [ ] Abrir dois detalhes diferentes e verificar os conteúdos.
- [ ] Testar voltar em detalhe, formulário e painel.
- [ ] Testar título e descrição inválidos; confirmar que não criam itens.
- [ ] Criar item válido e confirmar presença na lista e detalhe.
- [ ] Testar toque duplo e verificar ausência de duplicação.
- [ ] Combinar texto, categoria e período; testar estado vazio e limpar filtros.
- [ ] Conferir que contagens e barras mudam conforme o recorte.
- [ ] Testar leitor de tela, fonte ampliada, contraste e feedback de toque.
- [ ] Fazer teste com outra pessoa sem explicação prévia e registrar as barreiras.

## Limites
Dados inteiramente fictícios. O estado existe apenas em memória e é perdido ao reiniciar. Não há autenticação, backend, sincronização, integração com SUAP ou lançamento oficial de notas. A pilha de navegação local demonstra o fluxo das telas, mas não substitui um navegador nativo de produção. A lista acima é um roteiro; nenhum teste manual é declarado como concluído.


## Integração da Aula 07

O app importa os mesmos módulos de domínio da missão a partir de `src/aula07/`. Essa cópia fica dentro da raiz Expo para que o Metro resolva os módulos no bundle. O projeto independente `lessons/aula-07-estado-filtros/projeto/` permanece como ambiente de avaliação das missões M1–M4.
