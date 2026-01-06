import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import AdminDashboard from "./pages/adminDashboard.jsx";
import Roles from "./pages/Roles.jsx";
import Projects from "./pages/Projects.jsx";
import RegisterUser from "./pages/userRegister.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/roles"
          element={
            <AdminRoute>
              <Roles />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/projects"
          element={
            <AdminRoute>
              <Projects />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/register-user"
          element={
            <AdminRoute>
              <RegisterUser />
            </AdminRoute>
          }
        />
        <Route path="/user" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
