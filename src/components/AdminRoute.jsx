import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  let user = null;

  try {
    const stored = localStorage.getItem("user");
    if (stored) user = JSON.parse(stored);
  } catch {
    localStorage.removeItem("user");
  }

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "admin") return <Navigate to="/user" replace />;

  return children;
};

export default AdminRoute;
