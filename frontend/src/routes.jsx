import { createBrowserRouter } from "react-router";

// Pages...

// Layouts...

// Contexts...

const router = createBrowserRouter(
  [
    {
      path: "/home",
      element: <h1>Frontend Template</h1>
    }
  ],
  {
    basename: "/app",
  },
);

export default router;