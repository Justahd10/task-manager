import Input from "../../common/Input/Input";
import Select from "../../common/Select/Select";
import Icon from "../../common/Icon/Icon";
import { useReducer } from "react";
import "./ToolBar.css";

export default function ToolBar() {
  const [filters, dispatch] = useReducer(filtersReducer, []);

  return (
    <aside className="toolbar-container">
      <Input
        type="text"
        className="text-search"
        onChange={(e) =>
          dispatch({
            type: "SEARCH",
            value: e.target.value,
          })
        }
      />
      <Select
        className="status-select"
        onChange={(e) =>
          dispatch({
            type: "STATUS",
            value: e.target.value,
          })
        }
      >
        <option value="pending">Pendente</option>
        <option value="completed">Completada</option>
      </Select>
      <Select
        className="priority-select"
        onChange={(e) =>
          dispatch({
            type: "PRIORITY",
            value: e.target.value,
          })
        }
      >
        <option value="high">Alta</option>
        <option value="medium">Média</option>
        <option value="low">Baixa</option>
      </Select>
    </aside>
  );
}

function filtersReducer(state, action) {
  const stateCopy = structuredClone(state);

  /** @param {"search" | "status" | "priority"} name */
  function removeParam(name) {
    stateCopy.filter((item) => item[0] !== name);
  }

  switch (action.type) {
    case "SEARCH":
      removeParam("search");
      stateCopy.push(["search", action.value]);

    case "STATUS":
      removeParam("status");
      stateCopy.push(["status", action.value]);

    case "PRIORITY":
      removeParam("priority");
      stateCopy.push(["priority", action.vaue]);
  }

  return stateCopy;
}
