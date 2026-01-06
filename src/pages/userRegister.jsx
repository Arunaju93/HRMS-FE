// import { useState } from "react";
// import api from "../api/axios";
// import { useNavigate } from "react-router-dom";

// const RegisterUser = () => {
//   const [name, setName] = useState("");
//   const [designation, setDesignation] = useState("");
//   const [age, setAge] = useState("");
//   const [education, setEducation] = useState("");
//   const [contactNumber, setContactNumber] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [status, setStatus] = useState("Active");
//   const navigate = useNavigate();
//   const register = async () => {
//     await api.post("/api/auth/register", {
//       name,
//       designation,
//       age,
//       education,
//       contactNumber,
//       email,
//       password,
//       status,
//     });

//     alert("User registered successfully");
//     navigate("/admin");
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
//       <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-8">
//         <h2 className="text-2xl font-bold mb-6 text-gray-800">
//           Register New User
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <input
//             className="input"
//             placeholder="Full Name"
//             onChange={(e) => setName(e.target.value)}
//           />

          

//           <input
//             className="input"
//             placeholder="Designation"
//             onChange={(e) => setDesignation(e.target.value)}
//           />

//           <input
//             className="input"
//             type="number"
//             placeholder="Age"
//             onChange={(e) => setAge(e.target.value)}
//           />

//           <input
//             className="input"
//             placeholder="Education"
//             onChange={(e) => setEducation(e.target.value)}
//           />

//           <input
//             className="input"
//             placeholder="Contact Number"
//             onChange={(e) => setContactNumber(e.target.value)}
//           />

//           <input
//             className="input md:col-span-2"
//             placeholder="Email"
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             className="input md:col-span-2"
//             type="password"
//             placeholder="Password"
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <select
//             className="input md:col-span-2"
//             onChange={(e) => setStatus(e.target.value)}
//           >
//             <option value="Active">Active</option>
//             <option value="Inactive">Inactive</option>
//           </select>
//         </div>

//         <button
//           onClick={register}
//           className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
//         >
//           Register User
//         </button>
//       </div>
//     </div>
//   );
// };

// export default RegisterUser;



import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const RegisterUser = () => {
  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);
  const [roleId, setRoleId] = useState("");

  const [name, setName] = useState("");
 
  const [designation, setDesignation] = useState("");
  const[employeeId,setEmployeeId]=useState("");
  const [age, setAge] = useState("");
  const [education, setEducation] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const [status, setStatus] = useState("Active");

  // 🔹 Load roles
  useEffect(() => {
    loadRoles();
  }, []);

 const loadRoles = async () => {
  try {
    const res = await api.get("/api/roles/getall");
    console.log("ROLES API RESPONSE 👉", res.data);

    const rolesArray =
      res.data.data?.roles ||
      res.data.roles ||
      res.data.data ||
      res.data;

    setRoles(Array.isArray(rolesArray) ? rolesArray : []);
  } catch (err) {
    console.error("Failed to load roles", err);
    setRoles([]);
  }
};



  const register = async (e) => {
    e.preventDefault();

    if (!roleId) {
      alert("Please select a role");
      return;
    }

    try {
      await api.post("/api/auth/register", {
        name,
        employeeId,
        designation,

        age,
        education,
        contactNumber,
        email,
        password,
        roleId,          // ✅ IMPORTANT
        status,
      });

      alert("User registered successfully");
      navigate("/admin");
    } catch (err) {
      console.error("Registration failed", err.response?.data || err.message);
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <form
        onSubmit={register}
        className="bg-white p-8 rounded-xl shadow w-full max-w-2xl"
      >
        <h2 className="text-2xl font-bold mb-6">Register User</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input className="input" placeholder="Name" onChange={e => setName(e.target.value)} />
          <input className="input" placeholder="Employee ID" onChange={e => setEmployeeId(e.target.value)} />
          <input className="input" placeholder="Designation" onChange={e => setDesignation(e.target.value)} />
          <input className="input" placeholder="Age" onChange={e => setAge(e.target.value)} />
          <input className="input" placeholder="Education" onChange={e => setEducation(e.target.value)} />
          <input className="input" placeholder="Contact Number" onChange={e => setContactNumber(e.target.value)} />
          <input className="input md:col-span-2" placeholder="Email" onChange={e => setEmail(e.target.value)} />
          <input className="input md:col-span-2" type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

          {/* 🔹 Role dropdown */}
          <select
            className="input md:col-span-2"
            value={roleId}
            onChange={(e) => setRoleId(e.target.value)}
          >
            <option value="">Select Role</option>
            {roles.map(role => (
              <option key={role._id} value={role._id}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          Register User
        </button>
      </form>
    </div>
  );
};

export default RegisterUser;
