import Button from "../../common/Button/Button";
import Input from "../../common/Input/Input";
import Select from "../../common/Select/Select";
import Icon from "../../common/Icon/Icon";
import useFilterItemValue from "../../../hooks/useFilterItemValue";
import { useFilters } from "../../../contexts/FiltersContext";
import "./ToolBar.css";

function ToolBarRoot({ children }) {
  return <aside className="toolbar-container">{children}</aside>;
}

function SearchField() {
  const { currentValue, dispatch } = useFilterItemValue("search");

  return (
    <Input
      type="text"
      className="text-search"
      placeholder="Buscar por título ou descrição"
      onChange={(e) =>
        dispatch({
          type: "SEARCH",
          value: e.target.value,
        })
      }
      value={currentValue}
    >
      <Icon name="search" />
    </Input>
  );
}

/** @param {object} options */
function StatusSelect({ options }) {
  const { dispatch, currentValue } = useFilterItemValue("status");

  return (
    <Select
      className="status-select"
      onChange={(e) =>
        dispatch({
          type: "STATUS",
          value: e.target.value,
        })
      }
      value={currentValue}
    >
      {options.map((option, n) => (
        <option key={n} value={option.value}>
          {option.name}
        </option>
      ))}
    </Select>
  );
}

/** @param {object} options */
function PrioritySelect({ options }) {
  const { dispatch, currentValue } = useFilterItemValue("priority");

  return (
    <Select
      className="priority-select"
      onChange={(e) =>
        dispatch({
          type: "PRIORITY",
          value: e.target.value,
        })
      }
      value={currentValue}
    >
      {options.map((option, n) => (
        <option key={n} value={option.value}>
          {option.name}
        </option>
      ))}
    </Select>
  );
}

function ResetButton() {
  const { dispatch } = useFilters();

  return (
    <Button className="refresh-btn"
      variant="primary"
      type="button"
      onClick={() => dispatch({ type: "REFRESH" })}
    >
      <Icon name="refresh" />
    </Button>
  )
}

function ApplyButton() {
  const { filters } = useFilters();
  // SearchCOntext...

  return (
    <Button className="apply-filter-btn"
      variant="primary"
      type="button"
      onClick={() => console.log("filters applied:", filters)}
    >
      <span>Aplicar</span>
    </Button>
  )
}

export default {
  Root: ToolBarRoot,
  SearchField,
  StatusSelect,
  PrioritySelect,
  ResetButton,
  ApplyButton
};
