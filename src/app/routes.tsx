import { createBrowserRouter } from "react-router";
import { MainLayout } from "./components/MainLayout";
import { HomePage } from "./pages/HomePage";
import { BookingPage } from "./pages/BookingPage";
import { ClientDashboard } from "./pages/ClientDashboard";
import { TrainerDashboard } from "./pages/TrainerDashboard";
import { AdminDashboard } from "./pages/AdminDashboard";
import { PaymentPage } from "./pages/PaymentPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "booking", Component: BookingPage },
      { path: "client", Component: ClientDashboard },
      { path: "trainer", Component: TrainerDashboard },
      { path: "admin", Component: AdminDashboard },
      { path: "payment", Component: PaymentPage },
    ],
  },
]);
