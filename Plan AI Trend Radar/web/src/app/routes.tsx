import { createBrowserRouter } from "react-router";
import { AppShell } from "../components/AppShell/AppShell";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppShell,
    children: [
      {
        index: true,
        lazy: async () => {
          const { HomePage } = await import("../pages/HomePage");
          return { Component: HomePage };
        },
      },
      {
        path: "topic/:id",
        lazy: async () => {
          const { TopicPage } = await import("../pages/TopicPage");
          return { Component: TopicPage };
        },
      },
      {
        path: "saved",
        lazy: async () => {
          const { SavedPage } = await import("../pages/SavedPage");
          return { Component: SavedPage };
        },
      },
      {
        path: "*",
        lazy: async () => {
          const { NotFoundPage } = await import("../pages/NotFoundPage");
          return { Component: NotFoundPage };
        },
      },
    ],
  },
]);
