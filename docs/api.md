# Contratao de API

## Formato de erros

## Rotas

### Tarefas

#### GET

##### Listar todas as tarefas
- **URL**: `/api/tasks`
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
  
---

##### Filtrar tarefas por status
- **URL**: `/api/tasks?`
- **Parâmetros de consulta**
  - `status`: Tarefa ativa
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
  - query `status` tem somente como valores as strings `pending` e `finish`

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
      "title": "abc",
      "description": "abc"
    }
  }
  ```
- **Resposta - criação bem sucedida**
  - **Status**: `201`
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
        "code": "abc",
        "items": "abc"
      }
    }
    ```
- **Observações**: 
  - Para status code `400` o valor de `error.code` será `TITLE_REQUERID` ou `DESCRIPTION_REQUERID`

#### PUT

##### Editar título e descrição
- **URL**: `/api/tasks/:id`
- **Requesição**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    },
    "body": {
      "title": "abc",
      "description": "abc"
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
        "code": "abc",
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
- **Observações**: 
  - Para status code `400` o valor de `error.code` será `TITLE_REQUERID` ou `DESCRIPTION_REQUERID`

#### PATCH

##### Editar título e descrição
- **URL**: `/api/tasks/:id`
- **Requesição - atualizar título da tarefa**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    },
    "body": {
      "title": "abc",
    }
  }
  ```
- **Requesição - atualizar descrição da tarefa**
  ```json
  {
    "headers": {
      "Content-Type": "application/json"
    },
    "body": {
      "description": "abc",
    }
  }
  ```
- **Parâmetros de caminho**
  - `id`: Identificador da terefa
- **Resposta - atualização bem sucedida**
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
        "code": "abc",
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
- **Observações**: 
  - Para status code `400` o valor de `error.code` será `TITLE_REQUERID` ou `DESCRIPTION_REQUERID`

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