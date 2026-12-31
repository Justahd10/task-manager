import { createBrowserRouter } from "react-router";

// Pages...
import TaskListPage from "./components/pages/TaskListPage/TaskListPage";

import Header from "./components/layout/Header/Header";
import Content from "./components/layout/Content/Content";

import { FiltersProvider } from "./contexts/FiltersContext";
import { DrawerProvider } from "./contexts/DrawerContext";

const router = createBrowserRouter(
  [
    {
      path: "/tarefas",
      element: (
        <DrawerProvider>
          <FiltersProvider>
            <Header label="TaskFlow" />
            <Content
              title="Minhas tarefas"
              desc="Liste e gerencie suas tarefas"
            />
          </FiltersProvider>
        </DrawerProvider>
      ),
      children: [
        {
          index: true, element: <TaskListPage />
        }
      ]
    }
  ],
  {
    basename: "/app",
  },
);

export default router;