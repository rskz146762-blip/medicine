import { createBrowserRouter } from "react-router";
import Home from "@/app/pages/Home";
import SymptomForm from "@/app/pages/SymptomForm";
import Result from "@/app/pages/Result";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/symptom",
    Component: SymptomForm,
  },
  {
    path: "/result",
    Component: Result,
  },
]);
