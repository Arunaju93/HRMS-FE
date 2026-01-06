import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-600 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-blue-500">
          DASHBOARD
        </div>

        
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => navigate("/projects/list")}
            className="w-full text-left px-4 py-2 rounded hover:bg-blue-500"
          >
            Projects List
          </button>

        
        </nav>

        <div className="p-4 border-t border-blue-500">
          <p className="text-sm">Logged in as</p>
          <p className="font-semibold truncate">
            {user?.email || "User"}
          </p>

          <button
            onClick={handleLogout}
            className="mt-4 w-full bg-red-500 hover:bg-red-600 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6">
          User Dashboard
        </h1>

        
        
      </main>
    </div>
  );
};

export default Dashboard;
