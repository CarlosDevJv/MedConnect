import { createBrowserRouter, Navigate, Outlet } from "react-router";
import { Layout } from "./components/clinic/Layout";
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
import { Login } from "./pages/Login";
import { RequireAuth } from "./auth/RequireAuth";
import { RequireUserType } from "./auth/RequireUserType";
import { HomeIndex } from "./pages/HomeIndex";
import { PatientComplementarySignup } from "./pages/PatientComplementarySignup";
import { RequirePatientOnboarded } from "./auth/RequirePatientOnboarded";
import { PatientAreaDashboard } from "./pages/patient/PatientAreaDashboard";
import { PatientAreaExams } from "./pages/patient/PatientAreaExams";
import { PatientAreaLaudos } from "./pages/patient/PatientAreaLaudos";
import { PatientAreaConsultas } from "./pages/patient/PatientAreaConsultas";
import { PatientAreaPerfil } from "./pages/patient/PatientAreaPerfil";

const staffTypes = ["MEDICO", "SECRETARIA", "GESTOR"] as const;

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/",
    element: (
      <RequireAuth>
        <Layout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <HomeIndex />,
      },
      {
        path: "cadastro-complementar",
        element: (
          <RequireUserType allow={["PACIENTE"]}>
            <PatientComplementarySignup />
          </RequireUserType>
        ),
      },
      {
        path: "paciente",
        element: (
          <RequireUserType allow={["PACIENTE"]}>
            <RequirePatientOnboarded>
              <Outlet />
            </RequirePatientOnboarded>
          </RequireUserType>
        ),
        children: [
          { index: true, element: <Navigate to="inicio" replace /> },
          { path: "inicio", element: <PatientAreaDashboard /> },
          { path: "exames", element: <PatientAreaExams /> },
          { path: "laudos", element: <PatientAreaLaudos /> },
          { path: "consultas", element: <PatientAreaConsultas /> },
          { path: "perfil", element: <PatientAreaPerfil /> },
        ],
      },
      {
        path: "pacientes",
        element: (
          <RequireUserType allow={[...staffTypes]}>
            <Orders />
          </RequireUserType>
        ),
      },
      {
        path: "agenda",
        element: (
          <RequireUserType allow={[...staffTypes]}>
            <Navigate to="/calendario/agendas" replace />
          </RequireUserType>
        ),
      },
      {
        path: "calendario/agendas",
        element: (
          <RequireUserType allow={[...staffTypes]}>
            <Schedule />
          </RequireUserType>
        ),
      },
      {
        path: "calendario/agendamentos",
        element: (
          <RequireUserType allow={[...staffTypes]}>
            <Schedule />
          </RequireUserType>
        ),
      },
      {
        path: "calendario/novo-agendamento",
        element: (
          <RequireUserType allow={[...staffTypes]}>
            <Schedule />
          </RequireUserType>
        ),
      },
      {
        path: "cadastros/profissional",
        element: (
          <RequireUserType allow={["GESTOR"]}>
            <Professionals />
          </RequireUserType>
        ),
      },
      {
        path: "cadastros/pacientes",
        element: (
          <RequireUserType allow={["MEDICO", "SECRETARIA", "GESTOR"]}>
            <Patients />
          </RequireUserType>
        ),
      },
      {
        path: "prontuario",
        element: (
          <RequireUserType allow={["MEDICO", "GESTOR"]}>
            <MedicalRecord />
          </RequireUserType>
        ),
      },
      {
        path: "financeiro",
        element: (
          <RequireUserType allow={["GESTOR"]}>
            <Finance />
          </RequireUserType>
        ),
      },
      {
        path: "relatorios",
        element: (
          <RequireUserType allow={["GESTOR"]}>
            <Reports />
          </RequireUserType>
        ),
      },
      {
        path: "laudos",
        element: (
          <RequireUserType allow={["MEDICO", "GESTOR"]}>
            <MedicalReports />
          </RequireUserType>
        ),
      },
      {
        path: "comunicacao",
        element: (
          <RequireUserType allow={["GESTOR"]}>
            <Communication />
          </RequireUserType>
        ),
      },
      {
        path: "chat-interno",
        element: (
          <RequireUserType allow={["MEDICO", "SECRETARIA", "GESTOR"]}>
            <InternalChat />
          </RequireUserType>
        ),
      },
      {
        path: "configuracoes",
        element: (
          <RequireUserType allow={["GESTOR"]}>
            <Settings />
          </RequireUserType>
        ),
      },
    ],
  },
]);
