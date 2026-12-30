import { createBrowserRouter } from "react-router";

// Pages...

// Layouts...
import Header from "./components/layout/Header/Header";

// Contexts...

const router = createBrowserRouter(
  [
    {
      path: "/home",
      element: <Header label="TaskFlow" />
    }
  ],
  {
    basename: "/app",
  },
);

export default router;