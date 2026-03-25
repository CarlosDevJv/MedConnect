import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/clinic/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Patients } from "./pages/Patients";
import { Orders } from "./pages/Orders";
import { Schedule } from "./pages/Schedule";
import { Professionals } from "./pages/Professionals";
import { MedicalRecord } from "./pages/MedicalRecord";
import { Finance } from "./pages/Finance";
import { Reports } from "./pages/Reports";
import { MedicalReports } from "./pages/MedicalReports";
import { Communication } from "./pages/Communication";
import { Settings } from "./pages/Settings";
import { InternalChat } from "./pages/InternalChat";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "pacientes",
        element: <Orders />,
      },
      {
        path: "agenda",
        element: <Navigate to="/calendario/agendas" replace />,
      },
      {
        path: "calendario/agendas",
        element: <Schedule />,
      },
      {
        path: "calendario/agendamentos",
        element: <Schedule />,
      },
      {
        path: "calendario/novo-agendamento",
        element: <Schedule />,
      },
      {
        path: "cadastros/profissional",
        element: <Professionals />,
      },
      {
        path: "cadastros/pacientes",
        element: <Patients />,
      },
      {
        path: "prontuario",
        element: <MedicalRecord />,
      },
      {
        path: "financeiro",
        element: <Finance />,
      },
      {
        path: "relatorios",
        element: <Reports />,
      },
      {
        path: "laudos",
        element: <MedicalReports />,
      },
      {
        path: "comunicacao",
        element: <Communication />,
      },
      {
        path: "chat-interno",
        element: <InternalChat />,
      },
      {
        path: "configuracoes",
        element: <Settings />,
      },
    ],
  },
]);