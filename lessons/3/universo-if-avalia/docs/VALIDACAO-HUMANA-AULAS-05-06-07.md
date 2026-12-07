# Validação humana e visual — Aulas 05, 06 e 07

Este roteiro separa evidência automática de observação humana. Não marque como concluído sem executar o teste descrito.

## Aula 05 — teste de usabilidade com outra pessoa

**Status:** pendente de participante real.

### Preparação
- Escolha uma pessoa voluntária que ainda não tenha recebido explicação sobre a interface.
- Explique apenas que ela pode interromper a qualquer momento; não peça dados pessoais ou acadêmicos.
- Use dados fictícios e não registre rosto, voz ou nome sem autorização específica.

### Tarefas sem ajuda
1. Localize a tela de Memórias e abra um cartão.
2. Volte e encontre um registro usando a busca.
3. Aplique um filtro de categoria e remova-o.
4. Abra a trilha EDA e localize um período.
5. Combine busca, categoria e período; limpe os filtros.
6. Encontre a tela de ações de apoio e tente registrar um título/resumo inválido e depois um válido.

### Registro obrigatório após a sessão
- Data e dispositivo:
- Perfil genérico do participante (sem nome):
- Tarefa em que hesitou:
- Texto/controle que não entendeu:
- Toques ou tentativas inesperadas:
- Barreira observada (descrever comportamento, sem julgar a pessoa):
- Sugestão de melhoria:
- A pessoa concluiu sem ajuda? (sim/não por tarefa):
- Autorização para registrar notas anônimas? (sim/não):

**Não preencher por suposição.** Se não houver participante, manter como PENDENTE.

## Aula 06 — roteiro de teste do aplicativo

**Evidência de oficina da equipe:** o PDF da atividade de 07/10/2026 registra pontuação formativa de 10,0/10,0 na simulação e as respostas da equipe. Isso comprova o resultado da simulação da oficina, mas não substitui teste do aplicativo Expo em aparelho/emulador nem é nota oficial. O PDF contém nomes completos e deve permanecer no canal privado de entrega; não o publique neste repositório.

**Status do teste nativo:** pendente de execução em aparelho/emulador.

1. Abrir a lista de ações em `/acoes`.
2. Abrir dois registros diferentes e confirmar título, resumo e ID.
3. Abrir um ID inexistente e confirmar mensagem de registro não encontrado.
4. Voltar ao histórico e confirmar retorno à lista.
5. Abrir o formulário em `/acoes/nova`.
6. Submeter campos vazios; confirmar mensagens e ausência de novo item.
7. Testar título com 2 e 3 caracteres; resumo com 9 e 10.
8. Testar espaços externos; confirmar que são removidos.
9. Registrar um item válido; confirmar detalhe e presença na lista.
10. Tocar duas vezes rapidamente em Registrar; confirmar apenas um item.
11. Testar Cancelar e retorno quando a tela foi aberta diretamente.

Registre: aparelho/emulador, sistema/versão, data, versão/commit do app, resultado por passo, falhas e evidências sem dados pessoais.

## Aula 07 — conferência visual

**Status:** implementação integrada e testes automatizados M1–M4 aprovados no CI. Revisão visual em navegador/aparelho ainda pendente.

- Memórias: alternar trilha, buscar, filtrar por categoria e abrir detalhes.
- EDA: filtrar situação e período; combinar os filtros.
- Confirmar que Limpar filtros restaura a coleção.
- Confirmar estados de carregamento, erro, base vazia e nenhum resultado.
- Conferir se resumo, contagens e barras mudam junto com o recorte.
- Abrir detalhes em ambas as trilhas e testar retorno.
- Conferir fonte ampliada, contraste, foco e leitor de tela.

### Evidência
- Ambiente (web/emulador/aparelho):
- Data:
- Commit:
- Resultado:
- Problemas encontrados:
- Capturas sem dados pessoais:

## Limites dos dados

O aplicativo usa registros fictícios e estado em memória. Não é integrado ao SUAP, a dados reais de estudantes ou ao lançamento oficial de notas.
