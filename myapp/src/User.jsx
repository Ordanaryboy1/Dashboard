
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { FaEdit, FaTrash } from "react-icons/fa";

// // -------------------- API URLs --------------------
// const ROLE_API_URL = "http://localhost:7000/assignrole";
// const USER_API_URL = "http://localhost:7000/users";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [selectedRoles, setSelectedRoles] = useState([]); // multiple role selection
//   const [allRoles] = useState([1, 2, 3]); // Dummy role IDs
//   const roleLabels = { 1: "Admin", 2: "Editor", 3: "Viewer" }; // Map roleid → name

//   // -------------------- Fetch all users --------------------
//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get(USER_API_URL);
//       setUsers(res.data);
//     } catch (err) {
//       console.error("Error fetching users:", err);
//       setUsers([]);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // -------------------- User Modal --------------------
//   const openModal = (user = null) => {
//     setCurrentUser(
//       user || { username: "", useremail: "", password: "", dob: "", status: "" }
//     );
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setCurrentUser(null);
//     setIsModalOpen(false);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentUser((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async () => {
//     try {
//       if (!currentUser.username || !currentUser.useremail) {
//         Swal.fire("Warning!", "Username and email are required.", "warning");
//         return;
//       }

//       if (currentUser.userid) {
//         await axios.put(`${USER_API_URL}/${currentUser.userid}`, currentUser);
//       } else {
//         await axios.post(USER_API_URL, currentUser);
//       }

//       await fetchUsers();
//       closeModal();
//       Swal.fire("Success!", "User saved successfully.", "success");
//     } catch (err) {
//       console.error("Error saving user:", err);
//       Swal.fire("Error!", "Failed to save user.", "error");
//     }
//   };

//   const handleDelete = async (userid) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This user will be deleted permanently!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!",
//     });

//     if (result.isConfirmed) {
//       try {
//         await axios.delete(`${USER_API_URL}/${userid}`);
//         await fetchUsers();
//         Swal.fire("Deleted!", "User has been deleted.", "success");
//       } catch (err) {
//         console.error("Error deleting user:", err);
//         Swal.fire("Error!", "Failed to delete user.", "error");
//       }
//     }
//   };

//   // -------------------- Role Modal --------------------
//   const openRoleModal = async (user) => {
//     setCurrentUser(user);

//     try {
//       const res = await axios.get(`${ROLE_API_URL}/${user.userid}`);
//       setSelectedRoles(res.data); // backend se roleids aa rahe
//     } catch (err) {
//       console.error("Error fetching user roles:", err);
//       setSelectedRoles([]);
//     }

//     setIsRoleModalOpen(true);
//   };

//   const closeRoleModal = () => {
//     setCurrentUser(null);
//     setSelectedRoles([]);
//     setIsRoleModalOpen(false);
//   };

//   const handleAssignRole = async () => {
//     try {
//       console.log("Sending roles:", selectedRoles); // debug
//       const res = await axios.post(ROLE_API_URL, {
//         userid: currentUser.userid,
//         roles: selectedRoles,
//       });

//       setSelectedRoles(res.data.assignedRoles); // update state
//       await fetchUsers();
//       closeRoleModal();
//       Swal.fire("Success!", "Roles assigned successfully.", "success");
//     } catch (err) {
//       console.error("Error assigning role:", err.response?.data || err.message);
//       Swal.fire("Error!", "Failed to assign role.", "error");
//     }
//   };


//   // const updateStatus = async (userid, newStatus) => {
//   //   try {
//   //     await axios.put(`${USER_API_URL}/${userid}/status`, { status: newStatus });
//   //     fetchUsers(); // refresh table
//   //   } catch (err) {
//   //     console.error("Error updating status:", err);
//   //   }
//   // };


//   // Update status of a user
//   const updateStatus = async (userid, currentStatus) => {
//     // Determine new status
//     const newStatus =
//       currentStatus?.toLowerCase() === "active" ? "Inactive" : "Active";

//     try {
//       // Send request to backend
//       const res = await axios.put(`${USER_API_URL}/${userid}/status`, {
//         status: newStatus,
//       });

//       // Optionally: update local state directly for instant UI feedback
//       setUsers((prev) =>
//         prev.map((user) =>
//           user.userid === userid ? { ...user, status: newStatus } : user
//         )
//       );

//       // Or fetch fresh data from backend
//       // await fetchUsers();
//     } catch (err) {
//       console.error("Error updating status:", err);
//       Swal.fire("Error!", "Failed to update status.", "error");
//     }
//   };


//   // -------------------- Render --------------------
//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Users</h1>
//       <button
//         onClick={() => openModal()}
//         className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
//       >
//         + Add User
//       </button>

//       <table className="min-w-full border border-gray-300 rounded">
//         <thead className="bg-gray-300">
//           <tr>
//             <th className="border px-4 py-2">ID</th>
//             <th className="border px-4 py-2">Username</th>
//             <th className="border px-4 py-2">Email</th>
//             <th className="border px-4 py-2">DOB</th>
//             <th className="border px-4 py-2">Status</th>
//             <th className="border px-4 py-2">Roles</th>
//             <th className="border px-4 py-2">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length > 0 ? (
//             users.map((user) => (
//               <tr
//                 key={user.userid}
//                 className="hover:bg-gray-300 transition-colors duration-200"
//               >
//                 <td className="border px-4 py-2">{user.userid}</td>
//                 <td className="border px-4 py-2">{user.username}</td>
//                 <td className="border px-4 py-2">{user.useremail}</td>
//                 <td className="border px-4 py-2">{user.dob}</td>

//                  <td className="border px-4 py-2">
//                   <label className="relative inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="sr-only peer"
//                       checked={user.status?.toLowerCase() === "active"}
//                       onChange={() => updateStatus(user.userid, user.status)}
//                     />
//                     {/* Toggle track */}
//                      <div
//                       className={`w-12 h-6 rounded-full transition-colors duration-300 
//         ${user.status?.toLowerCase() === "active" ? "bg-green-500" : "bg-red-500"}`}
//                     ></div>
//                     {/* Toggle thumb */}
//                      <span
//                       className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300
//         ${user.status?.toLowerCase() === "active" ? "translate-x-6" : "translate-x-0"}`}
//                     ></span>
//                   </label>
//                 </td>  





//                 <td className="border px-4 py-2">
//                   <button
//                     onClick={() => openRoleModal(user)}
//                     className="ml-2 bg-green-500 text-white px-2 py-1 rounded text-sm"
//                   >
//                     Assign Role
//                   </button>
//                 </td>
//                 <td className="border-4 px-4 py-2 flex gap-3">
//                   <button
//                     onClick={() => openModal(user)}
//                     className="text-blue-500 mr-2 flex items-center gap-1"
//                   >
//                     <FaEdit />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(user.userid)}
//                     className="text-red-500 flex items-center gap-1"
//                   >
//                     <FaTrash />
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td className="border px-4 py-2 text-center" colSpan="7">
//                 No users found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>

//       {/* Role Assign Modal */}
//       {isRoleModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded-xl shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               Assign Role to {currentUser.username}
//             </h2>

//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 handleAssignRole();
//               }}
//             >
//               <label className="block mb-2 font-medium">Select Roles</label>

//               Multiple roles with checkboxes
//               <div className="space-y-2 mb-4">
//                 {allRoles.map((roleid) => (
//                   <label key={roleid} className="flex items-center space-x-2">
//                     <input
//                       type="checkbox"
//                       value={roleid}
//                       checked={selectedRoles.includes(roleid)}
//                       onChange={(e) => {
//                         const value = Number(e.target.value);
//                         if (e.target.checked) {
//                           setSelectedRoles([...selectedRoles, value]);
//                         } else {
//                           setSelectedRoles(selectedRoles.filter((r) => r !== value));
//                         }
//                       }}
//                       className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                     />
//                     <span>{roleLabels[roleid]}</span>
//                   </label>
//                 ))}

//               </div>


//               <div className="flex justify-end space-x-2">
//                 <button
//                   type="button"
//                   onClick={closeRoleModal}
//                   className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
//                 >
//                   Save Roles
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* User Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               {currentUser.userid ? "Edit User" : "Add User"}
//             </h2>
//             <input
//               type="text"
//               name="username"
//               placeholder="Username"
//               value={currentUser.username}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="email"
//               name="useremail"
//               placeholder="Email"
//               value={currentUser.useremail}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={currentUser.password}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="date"
//               name="dob"
//               value={currentUser.dob}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />

//             <div className="flex justify-end space-x-2">
//               <button
//                 onClick={closeModal}
//                 className="bg-gray-300 px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 className="bg-blue-500 text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }





// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { FaEdit, FaTrash } from "react-icons/fa";

// const USER_API_URL = "http://localhost:7000/users";
// const ROLE_API_URL = "http://localhost:7000/assignrole";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [roleModalOpen, setRoleModalOpen] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [selectedRoles, setSelectedRoles] = useState([]);
//   const allRoles = [1, 2, 3]; // 1: Admin, 2: Editor, 3: Viewer
//   const roleLabels = { 1: "Admin", 2: "Editor", 3: "Viewer" };

//   // -------------------- Fetch Users --------------------
//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get(USER_API_URL);
//       setUsers(res.data);
//     } catch (err) {
//       console.error(err);
//       setUsers([]);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // -------------------- User Modal --------------------
//   const openModal = (user = null) => {
//     setCurrentUser(
//       user || { username: "", useremail: "", password: "", dob: "", status: "" }
//     );
//     setIsModalOpen(true);
//   };
//   const closeModal = () => {
//     setCurrentUser(null);
//     setIsModalOpen(false);
//   };
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentUser((prev) => ({ ...prev, [name]: value }));
//   };
//   const handleSubmit = async () => {
//     try {
//       if (!currentUser.username || !currentUser.useremail) {
//         Swal.fire("Warning!", "Username and email are required.", "warning");
//         return;
//       }
//       if (currentUser.userid) {
//         await axios.put(`${USER_API_URL}/${currentUser.userid}`, currentUser);
//       } else {
//         await axios.post(USER_API_URL, currentUser);
//       }
//       await fetchUsers();
//       closeModal();
//       Swal.fire("Success!", "User saved successfully.", "success");
//     } catch (err) {
//       console.error(err);
//       Swal.fire("Error!", "Failed to save user.", "error");
//     }
//   };

//   const handleDelete = async (userid) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This user will be deleted permanently!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (result.isConfirmed) {
//       try {
//         await axios.delete(`${USER_API_URL}/${userid}`);
//         await fetchUsers();
//         Swal.fire("Deleted!", "User has been deleted.", "success");
//       } catch (err) {
//         console.error(err);
//         Swal.fire("Error!", "Failed to delete user.", "error");
//       }
//     }
//   };

//   // -------------------- Status Toggle --------------------
//   const updateStatus = async (userid, currentStatus) => {
//     const newStatus =
//       currentStatus?.toLowerCase() === "active" ? "Inactive" : "Active";
//     try {
//       await axios.put(`${USER_API_URL}/${userid}/status`, { status: newStatus });
//       setUsers((prev) =>
//         prev.map((user) =>
//           user.userid === userid ? { ...user, status: newStatus } : user
//         )
//       );
//     } catch (err) {
//       console.error(err);
//       Swal.fire("Error!", "Failed to update status.", "error");
//     }
//   };

//   // -------------------- Role Modal --------------------
//   const openRoleModal = async (user) => {
//     setCurrentUser(user);
//     try {
//       const res = await axios.get(`${ROLE_API_URL}/${user.userid}`);
//       setSelectedRoles(res.data);
//     } catch (err) {
//       console.error(err);
//       setSelectedRoles([]);
//     }
//     setRoleModalOpen(true);
//   };
//   const closeRoleModal = () => {
//     setCurrentUser(null);
//     setSelectedRoles([]);
//     setRoleModalOpen(false);
//   };
//   const handleAssignRole = async () => {
//     try {
//       const res = await axios.post(ROLE_API_URL, {
//         userid: currentUser.userid,
//         roles: selectedRoles,
//       });
//       setSelectedRoles(res.data.assignedRoles);
//       await fetchUsers();
//       closeRoleModal();
//       Swal.fire("Success!", "Roles assigned successfully.", "success");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       Swal.fire("Error!", "Failed to assign role.", "error");
//     }
//   };
//   const handleRoleCheckbox = (roleId, checked) => {
//     let updatedRoles = [...selectedRoles];
//     if (checked) {
//       if (roleId === 1) updatedRoles = [1]; // Admin selected → remove others
//       else {
//         updatedRoles = updatedRoles.filter((r) => r !== 1); // remove admin if exists
//         updatedRoles.push(roleId);
//       }
//     } else updatedRoles = updatedRoles.filter((r) => r !== roleId);
//     setSelectedRoles(updatedRoles);
//   };

//   // -------------------- Render --------------------
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Users</h1>
//       <button
//         onClick={() => openModal()}
//         className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
//       >
//         + Add User
//       </button>

//       {/* <table className="min-w-full border border-gray-300 rounded">
//         <thead className="bg-gray-300">
//           <tr>
//             <th className="border px-4 py-2">ID</th>
//             <th className="border px-4 py-2">Username</th>
//             <th className="border px-4 py-2">Email</th>
//             <th className="border px-4 py-2">DOB</th>
//             <th className="border px-4 py-2">Status</th>
//             <th className="border px-4 py-2">Roles</th>
//             <th className="border px-4 py-2">Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length > 0 ? (
//             users.map((user) => (
//               <tr
//                 key={user.userid}
//                 className="hover:bg-gray-100 transition-colors duration-200"
//               >
//                 <td className="border px-4 py-2">{user.userid}</td>
//                 <td className="border px-4 py-2">{user.username}</td>
//                 <td className="border px-4 py-2">{user.useremail}</td>
//                 <td className="border px-4 py-2">{user.dob}</td>

//                 {/* Status toggle */}
//                 {/* <td className="border px-4 py-2">
//                   <label className="relative inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="sr-only peer"
//                       checked={user.status?.toLowerCase() === "active"}
//                       onChange={() => updateStatus(user.userid, user.status)}
//                     />
//                     <div
//                       className={`w-12 h-6 rounded-full transition-colors duration-300 ${
//                         user.status?.toLowerCase() === "active"
//                           ? "bg-green-500"
//                           : "bg-red-500"
//                       }`}
//                     ></div>
//                     <span
//                       className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
//                         user.status?.toLowerCase() === "active"
//                           ? "translate-x-6"
//                           : "translate-x-0"
//                       }`}
//                     ></span>
//                   </label>
//                 </td>

//                 {/* Assign Role */}
//                 {/* <td className="border px-4 py-2">
//                   <button
//                     onClick={() => openRoleModal(user)}
//                     className="ml-2 bg-green-500 text-white px-2 py-1 rounded text-sm"
//                   >
//                     Assign Role
//                   </button>
//                 </td>

//                 {/* Actions */}
//                 {/* <td className="border px-4 py-2 flex gap-3">
//                   <button
//                     onClick={() => openModal(user)}
//                     className="text-blue-500 flex items-center gap-1"
//                   >
//                     <FaEdit />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(user.userid)}
//                     className="text-red-500 flex items-center gap-1"
//                   >
//                     <FaTrash />
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="7" className="border px-4 py-2 text-center">
//                 No users found.
//               </td>
//             </tr>
//           )} */} 
//         {/* </tbody>
//       </table>   */}



//       <table className="min-w-full border border-gray-200 rounded-xl shadow-md overflow-hidden">
//   <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//     <tr>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         ID
//       </th>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         Username
//       </th>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         Email
//       </th>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         DOB
//       </th>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         Status
//       </th>
//       <th className="px-8 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         Roles
//       </th>
//       <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//         Actions
//       </th>
//     </tr>
//   </thead>

//   <tbody className="bg-white divide-y divide-gray-200">
//     {users.length > 0 ? (
//       users.map((user, index) => (
//         <tr
//           key={user.userid}
//           className={`transition-all duration-300 hover:bg-indigo-50 ${
//             index % 2 === 0 ? "bg-gray-50" : "bg-white"
//           }`}
//         >
//           <td className="px-6 py-3 font-medium">{user.userid}</td>
//           <td className="px-6 py-3">{user.username}</td>
//           <td className="px-6 py-3">{user.useremail}</td>
//           <td className="px-6 py-3">{user.dob}</td>

//           {/* Status toggle */}
//           <td className="px-6 py-3">
//             <label className="relative inline-flex items-center cursor-pointer">
//               <input
//                 type="checkbox"
//                 className="sr-only peer"
//                 checked={user.status?.toLowerCase() === "active"}
//                 onChange={() => updateStatus(user.userid, user.status)}
//               />
//               <div
//                 className={`w-14 h-7 rounded-full transition-colors duration-300 ${
//                   user.status?.toLowerCase() === "active"
//                     ? "bg-green-500"
//                     : "bg-red-500"
//                 }`}
//               ></div>
//               <span
//                 className={`absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
//                   user.status?.toLowerCase() === "active"
//                     ? "translate-x-7"
//                     : "translate-x-0"
//                 }`}
//               ></span>
//             </label>
//           </td>

//           {/* Assign Role */}
//           <td className="px-6 py-3">
//             <button
//               onClick={() => openRoleModal(user)}
//               className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition border-2"
//             >
//                Roles
//             </button>
//           </td>

//           {/* Actions */}
//           <td className="px-6 py-3 flex gap-3">
//             <button
//               onClick={() => openModal(user)}
//               className="text-blue-500 hover:text-blue-600 transition flex items-center gap-1"
//             >
//               <FaEdit />
//             </button>
//             <button
//               onClick={() => handleDelete(user.userid)}
//               className="text-red-500 hover:text-red-600 transition flex items-center gap-1"
//             >
//               <FaTrash />
//             </button>
//           </td>
//         </tr>
//       ))
//     ) : (
//       <tr>
//         <td colSpan="7" className="px-6 py-4 text-center text-gray-500 italic">
//           No users found.
//         </td>
//       </tr>
//     )}
//   </tbody>
// </table>


//       {/* Role Modal */}
//       {roleModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded-xl shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               Assign Roles to {currentUser.username}
//             </h2>

//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 handleAssignRole();
//               }}
//             >
//               <div className="space-y-2 mb-4">
//                 {allRoles.map((roleId) => (
//                   <label key={roleId} className="flex items-center space-x-2">
//                     <input
//                       type="checkbox"
//                       value={roleId}
//                       checked={selectedRoles.includes(roleId)}
//                       onChange={(e) =>
//                         handleRoleCheckbox(roleId, e.target.checked)
//                       }
//                       className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                     />
//                     <span>{roleLabels[roleId]}</span>
//                   </label>
//                 ))}
//               </div>

//               <div className="flex justify-end space-x-2">
//                 <button
//                   type="button"
//                   onClick={closeRoleModal}
//                   className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
//                 >
//                   Save Roles
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* User Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               {currentUser.userid ? "Edit User" : "Add User"}
//             </h2>
//             <input
//               type="text"
//               name="username"
//               placeholder="Username"
//               value={currentUser.username}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="email"
//               name="useremail"
//               placeholder="Email"
//               value={currentUser.useremail}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={currentUser.password}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="date"
//               name="dob"
//               value={currentUser.dob}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <div className="flex justify-end space-x-2">
//               <button
//                 onClick={closeModal}
//                 className="bg-gray-300 px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 className="bg-blue-500 text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Swal from "sweetalert2";
// import { FaEdit, FaTrash } from "react-icons/fa";

// const USER_API_URL = "http://localhost:7000/users";
// const ROLE_API_URL = "http://localhost:7000/assignrole";

// export default function Users() {
//   const [users, setUsers] = useState([]);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [roleModalOpen, setRoleModalOpen] = useState(false);
//   const [currentUser, setCurrentUser] = useState(null);
//   const [selectedRoles, setSelectedRoles] = useState([]);
//   const allRoles = [1, 2, 3];
//   const roleLabels = { 1: "Admin", 2: "Editor", 3: "Viewer" };

//   // -------------------- Fetch Users --------------------
//   const fetchUsers = async () => {
//     try {
//       const res = await axios.get(USER_API_URL);
//       setUsers(res.data);
//     } catch (err) {
//       console.error(err);
//       setUsers([]);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // -------------------- User Modal --------------------
//   const openModal = (user = null) => {
//     setCurrentUser(
//       user || { username: "", useremail: "", password: "", dob: "", status: "Inactive" }
//     );
//     setIsModalOpen(true);
//   };
//   const closeModal = () => {
//     setCurrentUser(null);
//     setIsModalOpen(false);
//   };
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setCurrentUser((prev) => ({ ...prev, [name]: value }));
//   };
//   const handleSubmit = async () => {
//     try {
//       if (!currentUser.username || !currentUser.useremail) {
//         Swal.fire("Warning!", "Username and email are required.", "warning");
//         return;
//       }
//       if (currentUser.userid) {
//         await axios.put(`${USER_API_URL}/${currentUser.userid}`, currentUser);
//       } else {
//         await axios.post(USER_API_URL, currentUser);
//       }
//       await fetchUsers();
//       closeModal();
//       Swal.fire("Success!", "User saved successfully.", "success");
//     } catch (err) {
//       console.error(err);
//       Swal.fire("Error!", "Failed to save user.", "error");
//     }
//   };

//   const handleDelete = async (userid) => {
//     const result = await Swal.fire({
//       title: "Are you sure?",
//       text: "This user will be deleted permanently!",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#d33",
//       cancelButtonColor: "#3085d6",
//       confirmButtonText: "Yes, delete it!",
//     });
//     if (result.isConfirmed) {
//       try {
//         await axios.delete(`${USER_API_URL}/${userid}`);
//         await fetchUsers();
//         Swal.fire("Deleted!", "User has been deleted.", "success");
//       } catch (err) {
//         console.error(err);
//         Swal.fire("Error!", "Failed to delete user.", "error");
//       }
//     }
//   };

//   // -------------------- Status Toggle --------------------
//   // const updateStatus = async (userid, currentStatus) => {
//   //   const newStatus =
//   //     currentStatus?.toLowerCase() === "active" ? "Inactive" : "Active";
//   //   try {
//   //     await axios.put(`${USER_API_URL}/${userid}/status`, { status: newStatus });
//   //     setUsers((prev) =>
//   //       prev.map((user) =>
//   //         user.userid === userid ? { ...user, status: newStatus } : user
//   //       )
//   //     );
//   //   } catch (err) {
//   //     console.error(err);
//   //     Swal.fire("Error!", "Failed to update status.", "error");
//   //   }
//   // };


// const updateStatus = async (userid, currentStatus) => {
//   const newStatus =
//     currentStatus?.toLowerCase() === "active" ? "Inactive" : "Active";

//   try {
//     const res = await axios.put(`${USER_API_URL}/${userid}/status`, { status: newStatus });

//     // Backend se jo status aaya wahi use karo
//     const confirmedStatus = res.data.newStatus;

//     setUsers((prev) =>
//       prev.map((user) =>
//         user.userid === userid ? { ...user, status: confirmedStatus } : user
//       )
//     );

//   } catch (err) {
//     console.error(err);
//     Swal.fire("Error!", "Failed to update status.", "error");
//   }
// };


//   // -------------------- Role Modal --------------------
//   const openRoleModal = async (user) => {
//     setCurrentUser(user);
//     try {
//       const res = await axios.get(`${ROLE_API_URL}/${user.userid}`);
//       setSelectedRoles(res.data);
//     } catch (err) {
//       console.error(err);
//       setSelectedRoles([]);
//     }
//     setRoleModalOpen(true);
//   };
//   const closeRoleModal = () => {
//     setCurrentUser(null);
//     setSelectedRoles([]);
//     setRoleModalOpen(false);
//   };
//   const handleAssignRole = async () => {
//     try {
//       const res = await axios.post(ROLE_API_URL, {
//         userid: currentUser.userid,
//         roles: selectedRoles,
//       });
//       setSelectedRoles(res.data.assignedRoles);
//       await fetchUsers();
//       closeRoleModal();
//       Swal.fire("Success!", "Roles assigned successfully.", "success");
//     } catch (err) {
//       console.error(err.response?.data || err.message);
//       Swal.fire("Error!", "Failed to assign role.", "error");
//     }
//   };
//   const handleRoleCheckbox = (roleId, checked) => {
//     let updatedRoles = [...selectedRoles];
//     if (checked) {
//       if (roleId === 1) updatedRoles = [1];
//       else {
//         updatedRoles = updatedRoles.filter((r) => r !== 1);
//         updatedRoles.push(roleId);
//       }
//     } else updatedRoles = updatedRoles.filter((r) => r !== roleId);
//     setSelectedRoles(updatedRoles);
//   };

//   // -------------------- Render --------------------
//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Users</h1>
//       <button
//         onClick={() => openModal()}
//         className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
//       >
//         + Add User
//       </button>

//       <table className="min-w-full border border-gray-200 rounded-xl shadow-md overflow-hidden">
//         <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
//           <tr>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               ID
//             </th>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               Username
//             </th>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               Email
//             </th>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               DOB
//             </th>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               Status
//             </th>
//             <th className="px-8 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               Roles
//             </th>
//             <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
//               Actions
//             </th>
//           </tr>
//         </thead>

//         <tbody className="bg-white divide-y divide-gray-200">
//           {users.length > 0 ? (
//             users.map((user, index) => (
//               <tr
//                 key={user.userid}
//                 className={`transition-all duration-300 hover:bg-indigo-50 ${
//                   index % 2 === 0 ? "bg-gray-50" : "bg-white"
//                 }`}
//               >
//                 <td className="px-6 py-3 font-medium">{user.userid}</td>
//                 <td className="px-6 py-3">{user.username}</td>
//                 <td className="px-6 py-3">{user.useremail}</td>
//                 <td className="px-6 py-3">{user.dob}</td>

//                 {/* ✅ Status toggle (FIXED) */}
//                 <td className="px-6 py-3">
//                   <label className="relative inline-flex items-center cursor-pointer">
//                     <input
//                       type="checkbox"
//                       className="sr-only peer"
//                       checked={user.status?.toLowerCase() === "active"}
//                       onChange={() => updateStatus(user.userid, user.status)}
//                     />
//                     <div className="w-14 h-7 bg-red-500 peer-checked:bg-green-500 rounded-full transition-colors"></div>
//                     <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md transform peer-checked:translate-x-7 transition"></span>
//                   </label>
//                 </td>

//                 {/* Assign Role */}
//                 <td className="px-6 py-3">
//                   <button
//                     onClick={() => openRoleModal(user)}
//                     className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition border-2"
//                   >
//                     Roles
//                   </button>
//                 </td>

//                 {/* Actions */}
//                 <td className="px-6 py-3 flex gap-3">
//                   <button
//                     onClick={() => openModal(user)}
//                     className="text-blue-500 hover:text-blue-600 transition flex items-center gap-1"
//                   >
//                     <FaEdit />
//                   </button>
//                   <button
//                     onClick={() => handleDelete(user.userid)}
//                     className="text-red-500 hover:text-red-600 transition flex items-center gap-1"
//                   >
//                     <FaTrash />
//                   </button>
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td
//                 colSpan="7"
//                 className="px-6 py-4 text-center text-gray-500 italic"
//               >
//                 No users found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>

//       {/* ✅ Role Modal */}
//       {roleModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded-xl shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               Assign Roles to {currentUser.username}
//             </h2>

//             <form
//               onSubmit={(e) => {
//                 e.preventDefault();
//                 handleAssignRole();
//               }}
//             >
//               <div className="space-y-2 mb-4">
//                 {allRoles.map((roleId) => (
//                   <label key={roleId} className="flex items-center space-x-2">
//                     <input
//                       type="checkbox"
//                       value={roleId}
//                       checked={selectedRoles.includes(roleId)}
//                       onChange={(e) =>
//                         handleRoleCheckbox(roleId, e.target.checked)
//                       }
//                       className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
//                     />
//                     <span>{roleLabels[roleId]}</span>
//                   </label>
//                 ))}
//               </div>

//               <div className="flex justify-end space-x-2">
//                 <button
//                   type="button"
//                   onClick={closeRoleModal}
//                   className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
//                 >
//                   Save Roles
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* ✅ User Add/Edit Modal */}
//       {isModalOpen && (
//         <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
//           <div className="bg-white p-6 rounded shadow-lg w-96">
//             <h2 className="text-xl font-bold mb-4">
//               {currentUser.userid ? "Edit User" : "Add User"}
//             </h2>
//             <input
//               type="text"
//               name="username"
//               placeholder="Username"
//               value={currentUser.username}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="email"
//               name="useremail"
//               placeholder="Email"
//               value={currentUser.useremail}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={currentUser.password}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <input
//               type="date"
//               name="dob"
//               value={currentUser.dob}
//               onChange={handleChange}
//               className="border p-2 w-full mb-2"
//             />
//             <div className="flex justify-end space-x-2">
//               <button
//                 onClick={closeModal}
//                 className="bg-gray-300 px-4 py-2 rounded"
//               >
//                 Cancel
//               </button>
//               <button
//                 onClick={handleSubmit}
//                 className="bg-blue-500 text-white px-4 py-2 rounded"
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }




import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaEdit, FaTrash } from "react-icons/fa";

const USER_API_URL = "http://localhost:7000/users";
const ROLE_API_URL = "http://localhost:7000/assignrole";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState([]);

  const allRoles = [1, 2, 3];
  const roleLabels = { 1: "Admin", 2: "Editor", 3: "Viewer" };

  // -------------------- Fetch Users --------------------
  const fetchUsers = async () => {
    try {
      const res = await axios.get(USER_API_URL);
      setUsers(res.data);
    } catch {
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // -------------------- User Modal --------------------
  const openModal = (user = null) => {
    setCurrentUser(
      user || { username: "", useremail: "", password: "", dob: "", status: "Inactive" }
    );
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setCurrentUser(null);
    setIsModalOpen(false);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentUser((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async () => {
    try {
      if (!currentUser.username || !currentUser.useremail) {
        Swal.fire("Warning!", "Username and email are required.", "warning");
        return;
      }
      if (currentUser.userid) {
        await axios.put(`${USER_API_URL}/${currentUser.userid}`, currentUser);
      } else {
        await axios.post(USER_API_URL, currentUser);
      }
      await fetchUsers();
      closeModal();
      Swal.fire("Success!", "User saved successfully.", "success");
    } catch {
      Swal.fire("Error!", "Failed to save user.", "error");
    }
  };

  const handleDelete = async (userid) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This user will be deleted permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });
    if (result.isConfirmed) {
      try {
        await axios.delete(`${USER_API_URL}/${userid}`);
        await fetchUsers();
        Swal.fire("Deleted!", "User has been deleted.", "success");
      } catch {
        Swal.fire("Error!", "Failed to delete user.", "error");
      }
    }
  };

  // -------------------- Status Toggle --------------------
  const updateStatus = async (userid, currentStatus) => {
    const newStatus =
      currentStatus?.toLowerCase() === "active" ? "Inactive" : "Active";

    try {
      const res = await axios.put(`${USER_API_URL}/${userid}/status`, { status: newStatus });
      const confirmedStatus = res.data.newStatus;

      setUsers((prev) =>
        prev.map((user) =>
          user.userid === userid ? { ...user, status: confirmedStatus } : user
        )
      );
    } catch {
      Swal.fire("Error!", "Failed to update status.", "error");
    }
  };

  // -------------------- Role Modal --------------------
  const openRoleModal = async (user) => {
    setCurrentUser(user);
    try {
      const res = await axios.get(`${ROLE_API_URL}/${user.userid}`);
      setSelectedRoles(res.data);
    } catch {
      setSelectedRoles([]);
    }
    setRoleModalOpen(true);
  };
  const closeRoleModal = () => {
    setCurrentUser(null);
    setSelectedRoles([]);
    setRoleModalOpen(false);
  };
  const handleAssignRole = async () => {
    try {
      await axios.post(ROLE_API_URL, {
        userid: currentUser.userid,
        roles: selectedRoles,
      });
      await fetchUsers();
      closeRoleModal();
      Swal.fire("Success!", "Roles assigned successfully.", "success");
    } catch {
      Swal.fire("Error!", "Failed to assign role.", "error");
    }
  };
  const handleRoleCheckbox = (roleId, checked) => {
    let updatedRoles = [...selectedRoles];
    if (checked) {
      if (roleId === 1) updatedRoles = [1];
      else {
        updatedRoles = updatedRoles.filter((r) => r !== 1);
        updatedRoles.push(roleId);
      }
    } else updatedRoles = updatedRoles.filter((r) => r !== roleId);
    setSelectedRoles(updatedRoles);
  };

  // -------------------- Render --------------------
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <button
        onClick={() => openModal()}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        + Add User
      </button>

      <table className="min-w-full border border-gray-200 rounded-xl shadow-md overflow-hidden">
        <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              Username
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              Email
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              DOB
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              Status
            </th>
            <th className="px-8 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              Roles
            </th>
            <th className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="bg-white divide-y divide-gray-200">
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr
                key={user.userid}
                className={`transition-all duration-300 hover:bg-indigo-50 ${index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  }`}
              >
                <td className="px-6 py-3 font-medium">{user.userid}</td>
                <td className="px-6 py-3">{user.username}</td>
                <td className="px-6 py-3">{user.useremail}</td>
                <td className="px-6 py-3">{user.dob}</td>

                {/*  Status toggle */}
                <td className="px-6 py-3">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={user.status?.toLowerCase() === "active"}
                      onChange={() => updateStatus(user.userid, user.status)}
                    />
                    <div className="w-14 h-7 bg-red-500 peer-checked:bg-green-500 rounded-full transition-colors"></div>
                    <span className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full shadow-md transform peer-checked:translate-x-7 transition"></span>
                  </label>
                </td>

                {/* Assign Role */}
                <td className="px-6 py-3">
                  <button
                    onClick={() => openRoleModal(user)}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm transition border-2"
                  >
                    Roles
                  </button>
                </td>

                {/* Actions */}
                <td className="px-6 py-3 flex gap-3">
                  <button
                    onClick={() => openModal(user)}
                    className="text-blue-500 hover:text-blue-600 transition flex items-center gap-1"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(user.userid)}
                    className="text-red-500 hover:text-red-600 transition flex items-center gap-1"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="px-6 py-4 text-center text-gray-500 italic"
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/*  Role Modal */}
      {roleModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              Assign Roles to {currentUser.username}
            </h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAssignRole();
              }}
            >
              <div className="space-y-2 mb-4">
                {allRoles.map((roleId) => (
                  <label key={roleId} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      value={roleId}
                      checked={selectedRoles.includes(roleId)}
                      onChange={(e) =>
                        handleRoleCheckbox(roleId, e.target.checked)
                      }
                      className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <span>{roleLabels[roleId]}</span>
                  </label>
                ))}
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={closeRoleModal}
                  className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
                >
                  Save Roles
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/*  User Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-96">
            <h2 className="text-xl font-bold mb-4">
              {currentUser.userid ? "Edit User" : "Add User"}
            </h2>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={currentUser.username}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            />
            <input
              type="email"
              name="useremail"
              placeholder="Email"
              value={currentUser.useremail}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={currentUser.password}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            />
            <input
              type="date"
              name="dob"
              value={currentUser.dob}
              onChange={handleChange}
              className="border p-2 w-full mb-2"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={closeModal}
                className="bg-gray-300 px-4 py-2 rounded"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

