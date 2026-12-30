import { createBrowserRouter } from "react-router";

// Pages...

// Layouts...
import Header from "./components/layout/Header/Header";
import Content from "./components/layout/Content/Content";

// Contexts...

const router = createBrowserRouter(
  [
    {
      path: "/tarefas",
      element: (
        <>
          <Header label="TaskFlow" />
          <Content 
            title="Minhas tarefas"
            desc="Liste e gerencie suas tarefas"
          />
        </>
      )
    }
  ],
  {
    basename: "/app",
  },
);

export default router;