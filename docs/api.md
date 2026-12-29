# Contratao de API

## Formato de erros

## Rotas

### Tarefas

#### GET

##### Listar tarefas
- **URL**: `/api/tasks?`
- **Parâmetros de consulta**
  - `status`: Tarefa pendente ou finalizada
  - `priority`: Nível de prioridade da tarefa
- **Resposta - listagem bem sucedida com resultados**
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "tasks": [
        {
          "title": "abc",
          "description": "abc"
        }
      ]
    }
    ```
- **Resposta - listagem bem sucedida sem resultados**
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "tasks": []
    }
    ```
- **Observações**
  - query `status` tem somente como valores `pending` e `completed`
  - query `priority` tem somente como valores `high`, `medium`, `low`

---

##### Consultar uma terafa pelo identificador
- **URL**: `/api/tasks/:id`
- **Parâmetros de caminho**
  - `id`: Identificador da terefa
- **Resposta - tarefa encontrada**
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "task": {
        "title": "abc",
        "description": "abc"
      }
    }
    ```
- **Resposta - dados inválidos para criação**
  - **Status**: `400`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/400",
        "status": 400,
        "code": "TASK_ID_REQUIRED",
        "items": "abc"
      }
    }
    ```
- **Resposta - tarefa não encontrada**
  - **Status**: `404`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/404",
        "status": 404,
        "code": "TASK_NOT_FOUND",
        "items": "abc"
      }
    }
    ```

#### POST

##### Cadastrar uma tarefa
- **URL**: `/api/tasks`
- **Requesição**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    },
    "body": {
      "content": {
        "title": "abc",
        "description": "abc"
      },
      "priority": "abc"
    }
  }
  ```
- **Resposta - tarefa criada com sucesso**
  - **Status**: `201`
  - **Estrutura**:
    ```json
    {
      "taskId": 123
    }
    ```
- **Resposta - dados inválidos para criação**
  - **Status**: `400`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/400",
        "status": 400,
        "code": "TITLE_REQUERID",
        "items": "abc"
      }
    }
    ```
- **Observações**: 
  - `priority` pode ter somente os valores `high`, `medium` e `low` 

#### PUT

##### Editar uma tarefa
- **URL**: `/api/tasks/:id`
- **Requesição**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    },
    "body": {
      "content": {
        "title": "abc",
        "description": "abc"
      },
      "status": "abc",
      "priority": "abc"
    }
  }
  ```
- **Parâmetros de caminho**
  - `id`: Identificador da terefa
- **Resposta - edição bem sucedida**
  - **Status**: `200`
  - **Estrutura**:
    ```json
    {
      "taskId": 123
    }
    ```
- **Resposta - dados para criação inválidos**
  - **Status**: `400`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/400",
        "status": 400,
        "code": "TITLE_REQUERID",
        "items": "abc"
      }
    }
    ```
- **Resposta - tarefa não encontrada**
  - **Status**: `404`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/404",
        "status": 404,
        "code": "TASK_NOT_FOUND",
        "items": "abc"
      }
    }

#### DELETE

##### Excluir uma tarefa pelo identificador
- **URL**: `/api/tasks/:id`
- **Requesição - atualizar título da tarefa**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    }
  }
  ```
- **Parâmetros de caminho**
  - `id`: Identificador da terefa
- **Resposta - atualização bem sucedida**
  - **Status**: `204`
- **Resposta - tarefa não encontrada**
  - **Status**: `404`
  - **Estrutura**:
    ```json
    {
      "error": {
        "type": "https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/404",
        "status": 404,
        "code": "TASK_NOT_FOUND",
        "items": "abc"
      }
    }