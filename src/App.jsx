import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Dashboard from "./pages/dashboard/page";
import Accounts from "./pages/accounts/page";
import Foods from "./pages/foods/page";
import ProtectedRoute from "./routes/ProtectedRoutes";
import DashboardLayout from "./layouts/DashboardLayout";
import Page from "./pages/foods/create/page";
import DetailPage from "./pages/foods/[id]/page";
import CreateUser from "./pages/accounts/create/page";
import DetailPageUsers from "./pages/accounts/[id]/page";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />

        <Route
          path="/users"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <Accounts />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/users/create"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <CreateUser/>
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/users/detail-users/:id"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <DetailPageUsers />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/foods"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <Foods />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/foods/create"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <Page />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
        <Route
          path="/foods/detail-foods/:id"
          element={
            // <ProtectedRoute>
            <DashboardLayout>
              <DetailPage />
            </DashboardLayout>
            // </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
