# Schemas de recursos

## Tarefa

```json
{
  "type": "object",
  "properties": {
    "status": {
      "type": "string",
      "enum": ["pending", "completed"]
    },
    "priority": {
      "type": "string",
      "enum": ["hight", "medium", "low"]
    },
    "content": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string"
        },
        "description": {
          "type": "string"
        }
      },
      "required": ["title"]
    }
  },
  "required": ["status", "priority", "content"]
}
```