
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// export default function Roles() {
//   const [roles, setRoles] = useState([]);
//   const [roleId, setRoleId] = useState("");
//   const [roleName, setRoleName] = useState("");

//   // Fetch roles from backend
//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("http://localhost:7000/view");
//       setRoles(response.data);
//     } catch (error) {
//       console.error("Error fetching roles:", error);
//       setRoles([]);
//     }
//   };

  
//   useEffect(() => {
//     fetchRoles();
//   }, []);

  
//   const addRole = async (e) => {
//     e.preventDefault();

//     //  if (!roleId.trim() || !roleName.trim()) {
//     //    alert("Please enter both Role Id and Role Name");
//     //    return;
//     //  }

//     const newRole = { roleid: roleId,  rolename: roleName };

//     try {
      
//       await axios.post("http://localhost:7000/add", newRole);

      
//       fetchRoles();

  
//       setRoleId("");
//       setRoleName("");
//     } catch (error) {
//       console.error("Error adding role:", error);
//       alert("Failed to add role. Try again.");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-200">
//       <div className="container mx-auto px-2">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

//           {/* Add Role Form */}
//           <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto mb-40">
//             <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Add Role</h2>
//             <form className="space-y-5" onSubmit={addRole}>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Role Id</label>
//                 <input
//                   type="text"
//                   value={roleId}
//                   onChange={(e) => setRoleId(e.target.value)}
//                   placeholder="Enter your Role Id"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
//                 <input
//                   type="text"
//                   value={roleName}
//                   onChange={(e) => setRoleName(e.target.value)}
//                   placeholder="Enter your Role Name"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-xl shadow-md transition duration-200"
//               >
//                 Submit
//               </button>
//             </form>
//           </div>

//           {/* Roles Table */}
//           <div className="pr-20 overflow-x-auto">
//             <table className="table-auto w-full border-collapse rounded-xl shadow-lg overflow-hidden mb-40">
//               <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">Role Id</th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">Role Name</th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700 divide-y divide-gray-300">
//                 {roles.length > 0 ? (
//                   roles.map((role, index) => (
//                     <tr key={role.roleid} className={`transition duration-200 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-indigo-50`}>
//                       <td className="px-6 py-3 font-medium">{role.roleid}</td>
//                       <td className="px-6 py-3">{role.rolename}</td>
//                     </tr>
//                   ))
//                  ) : 
                
//                 (
//                     <tr>
//                       <td colSpan="2" className="text-center py-4 text-gray-500 italic border-b border-gray-300">
//                        No roles found
//                       </td>
//                    </tr>
//                   )}
//               </tbody>
//             </table>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Roles() {
//   const [roles, setRoles] = useState([]);
//   const [roleId, setRoleId] = useState("");
//   const [roleName, setRoleName] = useState("");

//   // Fetch roles from backend
//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("http://localhost:7000/view");
//       setRoles(response.data);
//     } catch (error) {
//       console.error("Error fetching roles:", error);
//       setRoles([]);
//     }
//   };

//   useEffect(() => {
//     fetchRoles();
//   }, []);

//   // Add new role
//   const addRole = async (e) => {
//     e.preventDefault();

//     const newRole = { roleid: roleId, rolename: roleName };

//     try {
//       await axios.post("http://localhost:7000/add", newRole);
//       fetchRoles();
//       setRoleId("");
//       setRoleName("");
//     } catch (error) {
//       console.error("Error adding role:", error);
//       alert("Failed to add role. Try again.");
//     }
//   };

//   // // Delete role API call
//   // const deleteRoleApi = async (id) => {
//   //   try {
//   //     const res = await fetch(`http://localhost:7000/role/${id}`, {
//   //       method: "DELETE",
//   //     });

//   //     const data = await res.json();

//   //     if (res.ok) {
//   //       console.log("✅", data.message);
//   //       // frontend state se bhi remove kar do
//   //       setRoles(roles.filter((role) => role.roleid !== id));
//   //     } else {
//   //       console.error("❌", data.message || "Something went wrong");
//   //     }
//   //   } catch (err) {
//   //     console.error("Error deleting role:", err);
//   //   }
//   // };



// // Delete role API call using axios
// const deleteRoleApi = async (id) => {
//   try {
//     const res = await axios.delete(`http://localhost:7000/role/${id}`);

//     console.log(res);

//     // frontend state se bhi remove kar do
//     setRoles(roles.filter((role) => role.roleid !== id));
//   } catch (err) {
//     if (err.response) {
//       // Server ne error bheja hai (404, 500, etc.)
//       console.error("❌", err.response.data.message || "Something went wrong");
//     } else {
//       // Network ya request error
//       console.error("Error deleting role:", err.message);
//     }
//   }
// }


//   return (
//     <div className=" flex items-center justify-center bg-gradient-to-br ">
//       <div className="container mx-auto px-2">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
//           {/* Add Role Form */}
//           <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto mb-40">
//             <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//               Add Role
//             </h2>
//             <form className="space-y-5" onSubmit={addRole}>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role Id
//                 </label>
//                 <input
//                   type="text"
//                   value={roleId}
//                   onChange={(e) => setRoleId(e.target.value)}
//                   placeholder="Enter your Role Id"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role Name
//                 </label>
//                 <input
//                   type="text"
//                   value={roleName}
//                   onChange={(e) => setRoleName(e.target.value)}
//                   placeholder="Enter your Role Name"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-xl shadow-md transition duration-200"
//               >
//                 Submit
//               </button>
//             </form>
//           </div>

//           {/* Roles Table */}
//           <div className="pr-20 overflow-x-auto">
//             <table className="table-auto w-full border-collapse rounded-xl shadow-lg overflow-hidden mb-40">
//               <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Id
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Name
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700 divide-y divide-gray-300">
//                 {roles.length > 0 ? (
//                   roles.map((role, index) => (
//                     <tr
//                       key={role.roleid}
//                       className={`transition duration-200 ${
//                         index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                       } hover:bg-indigo-50`}
//                     >
//                       <td className="px-6 py-3 font-medium">{role.roleid}</td>
//                       <td className="px-6 py-3">{role.rolename}</td>
//                       <td className="px-6 py-3">
//                         <button
//                           onClick={() => deleteRoleApi(role.roleid)}
//                           className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="3"
//                       className="text-center py-4 text-gray-500 italic border-b border-gray-300"
//                     >
//                       No roles found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





// import React, { useEffect, useState } from "react";
// import axios from "axios";

// export default function Roles() {
//   const [roles, setRoles] = useState([]);
//   const [roleId, setRoleId] = useState("");
//   const [roleName, setRoleName] = useState("");

//   // Fetch roles from backend
//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("http://localhost:7000/view");
//       setRoles(response.data);
//     } catch (error) {
//       console.error("Error fetching roles:", error);
//       setRoles([]);
//     }
//   };

//   useEffect(() => {
//     fetchRoles();
//   }, []);

//   // Add new role
//   const addRole = async (e) => {
//     e.preventDefault();
//     const newRole = { roleid: roleId, rolename: roleName };

//     try {
//       await axios.post("http://localhost:7000/add", newRole);
//       fetchRoles();
//       setRoleId("");
//       setRoleName("");
//     } catch (error) {
//       console.error("Error adding role:", error);
//       alert("Failed to add role. Try again.");
//     }
//   };

//   // Delete role API call using axios
//   const deleteRoleApi = async (id) => {
//     try {
//       await axios.delete(`http://localhost:7000/role/${id}`);
//       setRoles(roles.filter((role) => role.roleid !== id));
//     } catch (err) {
//       console.error("Error deleting role:", err.response?.data?.message || err.message);
//     }
//   };

//   return (
//     <div className=" pt-20">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
//           {/* Add Role Form */}
//           <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto">
//             <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//               Add Role
//             </h2>
//             <form className="space-y-5" onSubmit={addRole}>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role Id
//                 </label>
//                 <input
//                   type="text"
//                   value={roleId}
//                   onChange={(e) => setRoleId(e.target.value)}
//                   placeholder="Enter your Role Id"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Role Name
//                 </label>
//                 <input
//                   type="text"
//                   value={roleName}
//                   onChange={(e) => setRoleName(e.target.value)}
//                   placeholder="Enter your Role Name"
//                   className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-xl shadow-md transition duration-200"
//               >
//                 Submit
//               </button>
//             </form>
//           </div>

//           {/* Roles Table */}
//           <div className="overflow-x-auto">
//             <table className="table-auto w-full border-collapse rounded-xl shadow-lg overflow-hidden">
//               <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Id
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Name
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700 divide-y divide-gray-300">
//                 {roles.length > 0 ? (
//                   roles.map((role, index) => (
//                     <tr
//                       key={role.roleid}
//                       className={`transition duration-200 ${
//                         index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                       } hover:bg-indigo-50`}
//                     >
//                       <td className="px-6 py-3 font-medium">{role.roleid}</td>
//                       <td className="px-6 py-3">{role.rolename}</td>
//                       <td className="px-6 py-3">
//                         <button
//                           onClick={() => deleteRoleApi(role.roleid)}
//                           className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="3"
//                       className="text-center py-4 text-gray-500 italic border-b border-gray-300"
//                     >
//                       No roles found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }






// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Formik, Form, Field, ErrorMessage } from "formik";
// import * as Yup from "yup";

// export default function Roles() {
//   const [roles, setRoles] = useState([]);

//   // Fetch roles from backend
//   const fetchRoles = async () => {
//     try {
//       const response = await axios.get("http://localhost:7000/view");
//       setRoles(response.data);
//     } catch (error) {
//       console.error("Error fetching roles:", error);
//       setRoles([]);
//     }
//   };

//   useEffect(() => {
//     fetchRoles();
//   }, []);

//   // Add new role
//   const addRole = async (values, { resetForm }) => {
//     const newRole = { roleid: values.roleId, rolename: values.roleName };

//     try {
//       await axios.post("http://localhost:7000/add", newRole);
//       fetchRoles();
//       resetForm(); // clear form after success
//     } catch (error) {
//       console.error("Error adding role:", error);
//       alert("Failed to add role. Try again.");
//     }
//   };

//   // Delete role API call using axios
//   const deleteRoleApi = async (id) => {
//     try {
//       await axios.delete(`http://localhost:7000/role/${id}`);
//       setRoles(roles.filter((role) => role.roleid !== id));
//     } catch (err) {
//       console.error("Error deleting role:", err.response?.data?.message || err.message);
//     }
//   };

//   return (
//     <div className="pt-20">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          
//           {/* Add Role Form using Formik */}
//           <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md mx-auto">
//             <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
//               Add Role
//             </h2>

//             <Formik
//               initialValues={{ roleId: "", roleName: "" }}
//               validationSchema={Yup.object({
//                 roleId: Yup.string().required("Role Id is required"),
//                 roleName: Yup.string().required("Role Name is required"),
//               })}
//               onSubmit={addRole}
//             >
//               {() => (
//                 <Form className="space-y-5">
//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Role Id
//                     </label>
//                     <Field
//                       type="text"
//                       name="roleId"
//                       placeholder="Enter your Role Id"
//                       className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                     />
//                     <ErrorMessage
//                       name="roleId"
//                       component="div"
//                       className="text-red-500 text-sm mt-1"
//                     />
//                   </div>

//                   <div>
//                     <label className="block text-sm font-medium text-gray-700 mb-1">
//                       Role Name
//                     </label>
//                     <Field
//                       type="text"
//                       name="roleName"
//                       placeholder="Enter your Role Name"
//                       className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
//                     />
//                     <ErrorMessage
//                       name="roleName"
//                       component="div"
//                       className="text-red-500 text-sm mt-1"
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-xl shadow-md transition duration-200"
//                   >
//                     Submit
//                   </button>
//                 </Form>
//               )}
//             </Formik>
//           </div>

//           {/* Roles Table */}
//           <div className="overflow-x-auto">
//             <table className="table-auto w-full border-collapse rounded-xl shadow-lg overflow-hidden">
//               <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Id
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Role Name
//                   </th>
//                   <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider border-b border-gray-300">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="text-gray-700 divide-y divide-gray-300">
//                 {roles.length > 0 ? (
//                   roles.map((role, index) => (
//                     <tr
//                       key={role.roleid}
//                       className={`transition duration-200 ${
//                         index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                       } hover:bg-indigo-50`}
//                     >
//                       <td className="px-6 py-3 font-medium">{role.roleid}</td>
//                       <td className="px-6 py-3">{role.rolename}</td>
//                       <td className="px-6 py-3">
//                         <button
//                           onClick={() => deleteRoleApi(role.roleid)}
//                           className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                         >
//                           Delete
//                         </button>
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td
//                       colSpan="3"
//                       className="text-center py-4 text-gray-500 italic border-b border-gray-300"
//                     >
//                       No roles found
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }






import React, { useEffect, useState } from "react";
import axios from "axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function Roles() {
  const [roles, setRoles] = useState([]);

  // Fetch roles from backend
  const fetchRoles = async () => {
    try {
      const response = await axios.get("http://localhost:7000/view");
      setRoles(response.data);
    } catch (error) {
      console.error("Error fetching roles:", error);
      setRoles([]);
    }
  };

  useEffect(() => {
    fetchRoles();
  }, []);

  // Add new role
  const addRole = async (values, { resetForm }) => {
    const newRole = { roleid: values.roleId, rolename: values.roleName };

    try {
      await axios.post("http://localhost:7000/add", newRole);
      fetchRoles();
      resetForm(); // clear form after success
    } catch (error) {
      console.error("Error adding role:", error);
      alert("Failed to add role. Try again.");
    }
  };

  // Delete role API call
  const deleteRoleApi = async (id) => {
    try {
      await axios.delete(`http://localhost:7000/role/${id}`);
      setRoles(roles.filter((role) => role.roleid !== id));
    } catch (err) {
      console.error("Error deleting role:", err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="pt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Add Role Form */}
          <div className="bg-white shadow-xl rounded-2xl p-8 w-full">
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
              Add Role
            </h2>

            <Formik
              initialValues={{ roleId: "", roleName: "" }}
              validationSchema={Yup.object({
                roleId: Yup.string().required("Role Id is required"),
                roleName: Yup.string().required("Role Name is required"),
              })}
              onSubmit={addRole}
            >
              {() => (
                <Form className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role Id
                    </label>
                    <Field
                      type="text"
                      name="roleId"
                      placeholder="Enter your Role Id"
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    />
                    <ErrorMessage
                      name="roleId"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Role Name
                    </label>
                    <Field
                      type="text"
                      name="roleName"
                      placeholder="Enter your Role Name"
                      className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    />
                    <ErrorMessage
                      name="roleName"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 rounded-xl shadow-md"
                  >
                    Submit
                  </button>
                </Form>
              )}
            </Formik>
          </div>

          {/* Roles Table */}
          <div className="overflow-x-auto">
            <table className="table-auto w-full border-collapse rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    Role Id
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    Role Name
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="text-gray-700 divide-y divide-gray-300">
                {roles.length > 0 ? (
                  roles.map((role, index) => (
                    <tr
                      key={role.roleid}
                      className={`${index % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-indigo-50`}
                    >
                      <td className="px-6 py-3 font-medium">{role.roleid}</td>
                      <td className="px-6 py-3">{role.rolename}</td>
                      <td className="px-6 py-3">
                        <button
                          onClick={() => deleteRoleApi(role.roleid)}
                          className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="3"
                      className="text-center py-4 text-gray-500 italic"
                    >
                      No roles found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
}
