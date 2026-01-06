import { useEffect, useState } from "react";
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
} from "../api/role.api";

const Roles = () => {
  const [roles, setRoles] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [permissions, setPermissions] = useState({
    userManagement: false,
    projectManagement: false,
    sprintManagement: false,
    taskManagement: false,
  });
  

  // Edit state
  const [editingRole, setEditingRole] = useState(null);
  const [menuOpen, setMenuOpen] = useState(null);

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    const res = await getRoles();
    setRoles(res.data.data || []);
  };

  const togglePermission = (key) => {
    setPermissions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setIsActive(true);
    setPermissions({
      userManagement: false,
      projectManagement: false,
      sprintManagement: false,
      taskManagement: false,
    });
    setEditingRole(null);
  };

  const submitRole = async () => {
    const payload = {
      name,
      description,
      permissions,
      isActive,
    };

    try {
      if (editingRole) {
        await updateRole(editingRole._id, payload);
      } else {
        await createRole(payload);
      }

      await loadRoles();
      resetForm();
      
    } catch (err) {
      alert(err.response?.data?.message || "Action failed");
    }
  };

  const startEdit = (role) => {
    setEditingRole(role);
    setName(role.name);
    setDescription(role.description || "");
    setPermissions(role.permissions);
    setIsActive(role.isActive);
    setMenuOpen(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this role?")) return;

    try {
      await deleteRole(id);
      await loadRoles();
    } catch (err) {
      alert("Failed to delete role");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Role Management</h1>

        {/* Create / Edit Role */}
        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">
            {editingRole ? "Edit Role" : "Create Role"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              className="input"
              value={name}
              disabled={!!editingRole}
              onChange={(e) => setName(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="TeamLead">Team Lead</option>
              <option value="Employee">Employee</option>
            </select>

            <input
              className="input"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {Object.keys(permissions).map((key) => (
              <label key={key} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={permissions[key]}
                  onChange={() => togglePermission(key)}
                />
                {key.replace(/([A-Z])/g, " $1")}
              </label>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
            />
            <span>Active</span>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={submitRole}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              {editingRole ? "Update Role" : "Add Role"}
            </button>

            {editingRole && (
              <button
                onClick={resetForm}
                className="bg-gray-300 px-6 py-2 rounded-lg"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Role List */}
        <div className="bg-white p-6 rounded-xl shadow">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {roles.map((role) => (
                <tr key={role._id} className="border-t">
                  <td className="p-3">{role.name}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        role.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {role.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="p-3 text-right relative">
                    <button
                      onClick={() =>
                        setMenuOpen(menuOpen === role._id ? null : role._id)
                      }
                      className="px-2 text-xl"
                    >
                      ⋮
                    </button>

                    {menuOpen === role._id && (
                      <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow">
                        <button
                          onClick={() => startEdit(role)}
                          className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(role._id)}
                          className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {roles.length === 0 && (
                <tr>
                  <td colSpan="3" className="p-6 text-center text-gray-500">
                    No roles found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Roles;
