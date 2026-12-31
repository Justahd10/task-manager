import ToolBar from "./ToolBar";
import Drawer from "../../common/Drawer/Drawer.";
import FiltersDrawerButton from "./FiltersDrawerButton";
import useWindowWidth from "../../../hooks/useWindowWidth";
import "./TaskListPage.css";

const statusOptions = [
  { name: "Todas", value: "all" },
  { name: "Completada", value: "completed" },
  { name: "Pendente", value: "pending" }
]

const priorityOptions = [
  { name: "Todas", value: "all" },
  { name: "Alta", value: "high" },
  { name: "Média", value: "medium" },
  { name: "Baixa", value: "low" }
]

export default function TaskListPage() {
  const { widthMatches } = useWindowWidth("1000px");

  return (
    <div className="task-list-page">
      {widthMatches ? (
        <>
          <FiltersDrawerButton />
          <Drawer.Root>
            <Drawer.Header />
            <Drawer.Content>
              <ToolBar.SearchField />
              <ToolBar.StatusSelect options={statusOptions} />
              <ToolBar.PrioritySelect options={priorityOptions} />
              <div className="toolbar-actions">
                <ToolBar.ResetButton />
                <ToolBar.ApplyButton />
              </div>
            </Drawer.Content>
          </Drawer.Root>
        </>
      ) : (
        <ToolBar.Root>
          <ToolBar.SearchField />
          <ToolBar.StatusSelect options={statusOptions} />
          <ToolBar.PrioritySelect options={priorityOptions} />
          <ToolBar.ResetButton />
          <ToolBar.ApplyButton />
        </ToolBar.Root>
      )}

      <main className="task-list-container">

      </main>
    </div>
  )
}