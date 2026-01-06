// import { createContext, useState } from "react";
// import { login as loginApi } from "../api/auth.api";

// export const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);

//   const login = async (data) => {
//     const res = await loginApi(data);

//     localStorage.setItem("token", res.data.token);
//     localStorage.setItem("user", JSON.stringify(res.data.user));

//     setUser(res.data.user);
//     return res.data.user;
//   };

//   const logout = () => {
//     localStorage.clear();
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }


import { createContext, useState } from "react";
import { login as loginApi } from "../api/auth.api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = async (credentials) => {
    const res = await loginApi(credentials);

    console.log("LOGIN RESPONSE:", res.data);

    const token = res.data.token;
    const backendUser = res.data.data;

    if (!token || !backendUser) {
      throw new Error("Invalid login response from backend");
    }

    // 🔑 Normalize role (VERY IMPORTANT)
    const roleName = backendUser.roleId?.name; // "Admin"

    if (!roleName) {
      throw new Error("Role not found in login response");
    }

    const userData = {
      id: backendUser._id,
      name: backendUser.name,
      email: backendUser.email,
      role: roleName.toLowerCase(), // "admin"
      permissions: backendUser.roleId.permissions,
    };

    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    setUser(userData);
    return userData; // ✅ ALWAYS returned
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
