import { RouterProvider } from "react-router";
import { PersonalisationProvider } from "../hooks/usePersonalisation";
import { router } from "./routes";

export default function App() {
  return (
    <PersonalisationProvider>
      <RouterProvider router={router} />
    </PersonalisationProvider>
  );
}
