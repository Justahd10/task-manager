# Requesitos funcioanis

- **RF01** – Cadastrar tarefa: Permitir que o usuário crie uma nova tarefa informando pelo menos um título (e, opcionalmente, descrição, prioridade ou data).
- **RF02** – Visualizar tarefas: Exibir a lista de tarefas cadastradas na interface, mostrando informações principais como título, status e data de criação.
- **RF03** – Editar tarefa: Permitir que o usuário altere os dados de uma tarefa já existente (como título, descrição ou prazo).
- **RF04** – Alternar / marcar status de conclusão: Permitir que o usuário marque uma tarefa como concluída ou reabra uma tarefa concluída para pendente/em andamento.
- **RF05** – Excluir tarefa: Permitir que o usuário remova permanentemente uma tarefa da lista.
- **RF06** – Filtrar tarefas por status: Permitir que o usuário filtre a visualização das tarefas por estado (por exemplo: Todas, Pendentes / A fazer, Concluídas).

# Regras de negócio

- **RN01 (RF01, RF03)**: O título da tarefa é obrigatório e não pode ser vazio ou conter apenas espaços em branco (definir um limite máximo de caracteres, por exemplo, 100 ou 120, ajuda a evitar quebras de layout). Cada tarefa deve ter um título único, podendo a descrição ser repetida.
- **RN02 (RF01)**: Toda nova tarefa começa automaticamente com status inicial pendente (ou não concluída) e registra a data/hora de criação.
- **RN03 (RF04)**: Marcar uma tarefa como concluída deve atualizar seu estado (e, se houver campo de conclusão, registrar a data/hora em que foi concluída). Desmarcar deve devolvê-la ao estado pendente.
- **RN04 (RF05)**: A exclusão de uma tarefa deve exigir confirmação (ou exibir feedback claro) para evitar cliques acidentais, e remover o registro do banco de dados / estado persistido.
- **RN05 (RF06)**: O filtro padrão ao abrir ou atualizar a tela deve exibir todas as tarefas (ou o filtro selecionado deve se manter consistente ao editar/concluir itens). Se nenhum item corresponder ao filtro, exibir uma mensagem amigável em vez de uma tela vazia.
- **RN06 (RF02, RF03, RF04, RF05)**	Em um sistema full stack com persistência, todas as operações de criar, editar, alterar status e excluir devem refletir no backend/banco de dados e permanecer após recarregar a página.