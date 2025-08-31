// import React from 'react';
// import { Route, Routes } from 'react-router-dom';
// import Dashboard from './Dashboard';
// import Roles from './Roles';
// import User from './User'
// import { Link,  } from 'react-router-dom';
// import { FaUserCircle, FaTachometerAlt, FaUserShield, FaUsers} from "react-icons/fa";
// import { IoLogoAppleAr } from "react-icons/io5";
// import { useState } from 'react';
// ;


// export default function App() {
//    const [open, setOpen] = useState(false);
//   return (
//     <>
//       <div className=' flex justify-between h-10 bg-gray-300 '>

//    <IoLogoAppleAr className="text-4xl" />


//         <div className='text-2xl'>NavBar</div>



//        <div className="relative">
//         <FaUserCircle size={32} className="cursor-pointer mr-2 pt-1.5" onClick={() => setOpen(!open)} />

//         {open && (
//           <div className=" absolute right-0 mt-2 w-40 bg-white border rounded shadow">
//             <ul>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 View Profile
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Settings
//               </li>
//               <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                 Logout
//               </li>
//             </ul>
//           </div>
//         )}
//       </div> 
//     </div> 


// <div className="flex h-[600px] border-2 border-gray-300 shadow-lg  overflow-hidden">
//   <div className="min-h-screen w-[15%] bg-gray-300  text-white">
//     <ul className="space-y-4 p-4">


//       <li>
//   <Link
//     to="/dashboard"
//     className="flex items-center gap-3 text-xl text-black font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 transition-all duration-300 shadow-sm"
//   >
//     <FaTachometerAlt className="text-blue-600 text-lg" />
//     <span>Dashboard</span>
//   </Link>
// </li>
//       <li>
//   <Link
//     to="/roles"
//     className="flex items-center gap-3 text-xl text-black font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 transition-all duration-300 shadow-sm"
//   >
//     <FaUserShield className="text-green-600 text-lg" />
//     <span>Roles</span>
//   </Link>
// </li>
//       <li>
//   <Link
//     to="/user"
//     className="flex items-center gap-3 text-xl text-black font-semibold px-4 py-2 rounded-lg hover:bg-blue-200 transition-all duration-300 shadow-sm"
//   >
//     <FaUsers className="text-purple-600 text-lg" />
//     <span>Users</span>
//   </Link>
// </li>
//     </ul>
//   </div> 





















//         <div className="w-[85%] min-h-screen border-[1.5px]  bg-gray-100">


//            <Routes>
//           <Route path='/dashboard' element={<Dashboard/>}/>
//           <Route path='/roles' element={<Roles/>}/>
//             <Route path='/user' element={<User/>}/>
//         </Routes>
//         </div>

//       </div>
//     </>
//   );
// }





// import React, { useState } from "react";
// import { Route, Routes, Link } from "react-router-dom";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Search,
//   Home,
//   FileText,
//   Image,
//   Folder,
//   BarChart2,
//   Mail,
//   User,
//   Settings,
//   LogOut,
// } from "lucide-react";
// import {
//   FaUserCircle,
//   FaTachometerAlt,
//   FaUserShield,
//   FaUsers,
// } from "react-icons/fa";
// import { IoLogoAppleAr } from "react-icons/io5";

// // Pages
// import Dashboard from "./Dashboard";
// import Roles from "./Roles";
// import UserPage from "./User";

// export default function App() {
//   const [isOpen, setIsOpen] = useState(true);
//   const [openMenu, setOpenMenu] = useState(false);

//   return (
//     <>
//       {/* Navbar */}
//       <div className="flex justify-between items-center h-12 px-4 bg-gray-300 shadow-md">
//         <IoLogoAppleAr className="text-3xl" />
//         <div className="text-xl font-semibold">NavBar</div>
//         <div className="relative">
//           <FaUserCircle
//             size={28}
//             className="cursor-pointer"
//             onClick={() => setOpenMenu(!openMenu)}
//           />
//           {openMenu && (
//             <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
//               <ul>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   View Profile
//                 </li>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   Settings
//                 </li>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   Logout
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Layout */}
//       <div className="flex h-[calc(100vh-48px)]">
//         {/* Sidebar */}
//         <div
//           className={`${
//             isOpen ? "w-64" : "w-16"
//           } bg-blue-900 text-white h-full p-3 pt-6 relative duration-300`}
//         >
//           {/* Toggle Button */}
//           <button
//             className="absolute -right-3 top-6 bg-white text-blue-900 rounded-full p-1 shadow"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
//           </button>

//           {/* Logo */}
//           <div className="flex items-center gap-2 text-lg font-bold px-2">
//             <span className="bg-yellow-400 text-black rounded-full p-2">T</span>
//             {isOpen && <span>Tailwind</span>}
//           </div>

//           {/* Search */}
//           {isOpen && (
//             <div className="mt-4">
//               <div className="flex items-center bg-blue-800 rounded-md px-2 py-1">
//                 <Search size={18} className="text-gray-300" />
//                 <input
//                   type="text"
//                   placeholder="Search"
//                   className="bg-transparent text-sm text-white w-full px-2 focus:outline-none"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Menu Items */}
//           <ul className="mt-6 space-y-2 text-gray-300">
//             <li>
//               <Link
//                 to="/dashboard"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaTachometerAlt size={20} /> {isOpen && <span>Dashboard</span>}
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/roles"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaUserShield size={20} /> {isOpen && <span>Roles</span>}
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/user"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaUsers size={20} /> {isOpen && <span>Users</span>}
//               </Link>
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <FileText size={20} /> {isOpen && <span>Pages</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <Image size={20} /> {isOpen && <span>Media</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <Folder size={20} /> {isOpen && <span>Projects</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <BarChart2 size={20} /> {isOpen && <span>Analytics</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <Mail size={20} /> {isOpen && <span>Inbox</span>}
//             </li>
//           </ul>

//            Bottom Menu
//           <ul className="absolute bottom-6 w-full space-y-2 text-gray-300">
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <User size={20} /> {isOpen && <span>Profile</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <Settings size={20} /> {isOpen && <span>Settings</span>}
//             </li>
//             <li className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer">
//               <LogOut size={20} /> {isOpen && <span>Logout</span>}
//             </li>
//           </ul>
//         </div> 

//         {/* Main Content */}
//         <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
//           <Routes>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/roles" element={<Roles />} />
//             <Route path="/user" element={<UserPage />} />
//             <Route
//               path="*"
//               element={<h1 className="text-2xl font-bold">Welcome!</h1>}
//             />
//           </Routes>
//         </div>
//       </div>
//     </>
//   );
// }






// import React, { useState } from "react";
// import { Route, Routes, Link } from "react-router-dom";
// import {
//   ChevronLeft,
//   ChevronRight,
//   Search,
// } from "lucide-react";
// import {
//   FaUserCircle,
//   FaTachometerAlt,
//   FaUserShield,
//   FaUsers,
// } from "react-icons/fa";
// import { IoLogoAppleAr } from "react-icons/io5";

// // Pages
// import Dashboard from "./Dashboard";
// import Roles from "./Roles";
// import UserPage from "./User";

// export default function App() {
//   const [isOpen, setIsOpen] = useState(true);
//   const [openMenu, setOpenMenu] = useState(false);

//   return (
//     <>
//       {/* Navbar */}
//       <div className="flex justify-between items-center h-12 px-4 bg-gray-300 shadow-md">
//         <IoLogoAppleAr className="text-3xl" />
//         <div className="text-xl font-semibold">NavBar</div>
//         <div className="relative">
//           <FaUserCircle
//             size={28}
//             className="cursor-pointer"
//             onClick={() => setOpenMenu(!openMenu)}
//           />
//           {openMenu && (
//             <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
//               <ul>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   View Profile
//                 </li>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   Settings
//                 </li>
//                 <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
//                   Logout
//                 </li>
//               </ul>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Layout */}
//       <div className="flex h-[calc(100vh-48px)]">
//         {/* Sidebar */}
//         <div
//           className={`${
//             isOpen ? "w-64" : "w-16"
//           } bg-blue-900 text-white h-full p-3 pt-6 relative duration-300`}
//         >
//           {/* Toggle Button */}
//           <button
//             className="absolute -right-3 top-6 bg-white text-blue-900 rounded-full p-1 shadow"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
//           </button>

//           {/* Logo */}
//           <div className="flex items-center gap-2 text-lg font-bold px-2">
//             <span className="bg-yellow-400 text-black rounded-full p-2">T</span>
//             {isOpen && <span>Tailwind</span>}
//           </div>

//           {/* Search */}
//           {isOpen && (
//             <div className="mt-4">
//               <div className="flex items-center bg-blue-800 rounded-md px-2 py-1">
//                 <Search size={18} className="text-gray-300" />
//                 <input
//                   type="text"
//                   placeholder="Search"
//                   className="bg-transparent text-sm text-white w-full px-2 focus:outline-none"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Menu Items */}
//           <ul className="mt-6 space-y-2 text-gray-300">
//             <li>
//               <Link
//                 to="/dashboard"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaTachometerAlt size={20} /> {isOpen && <span>Dashboard</span>}
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/roles"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaUserShield size={20} /> {isOpen && <span>Roles</span>}
//               </Link>
//             </li>
//             <li>
//               <Link
//                 to="/user"
//                 className="flex items-center gap-3 p-2 hover:bg-blue-800 rounded-md cursor-pointer"
//               >
//                 <FaUsers size={20} /> {isOpen && <span>Users</span>}
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Main Content */}
//         <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
//           <Routes>
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/roles" element={<Roles />} />
//             <Route path="/user" element={<UserPage />} />
//             <Route
//               path="*"
//               element={<h1 className="text-2xl font-bold">Welcome!</h1>}
//             />
//           </Routes>
//         </div>
//       </div>
//     </>
//   );
// }





import React, { useState } from "react";
import { Route, Routes, Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { FaUserCircle, FaTachometerAlt, FaUserShield, FaUsers } from "react-icons/fa";
import { IoLogoAppleAr } from "react-icons/io5";

// Pages
import Dashboard from "./Dashboard";
import Roles from "./Roles";
import UserPage from "./User";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <>
      {/* Navbar */}
      <div className="flex justify-between items-center h-12 px-4 bg-cyan-300 shadow-md">
        <IoLogoAppleAr className="text-3xl" />
        <div className="text-xl font-semibold">NavBar</div>
        <div className="relative">
          <FaUserCircle
            size={28}
            className="cursor-pointer"
            onClick={() => setOpenMenu(!openMenu)}
          />
          {openMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
              <ul>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Profile
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Settings
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Logout
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>



      {/* Layout */}
      <div className="flex h-[calc(100vh-48px)]">
        {/* Sidebar */}
        <div
          className={`${isOpen ? "w-64" : "w-16"
            } bg-cyan-300 text-white h-full p-3 pt-6 relative duration-300`}
        >
          {/* Toggle Button */}
           <button
            className="absolute -right-3 top-6 bg-white text-blue-900 rounded-full p-1 shadow"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
          </button> 



          {/* Search */}
          {isOpen && (
            <div className="mb-3">
              <div className="flex items-center bg-black rounded-md px-2 py-1">
                <Search size={18} className="text-gray-300" />
                <input
                  type="text"
                  placeholder="Search"
                  className="bg-transparent text-sm text-white w-full px-2 focus:outline-none placeholder:relative placeholder:-translate-y-[2px]"
                />
              </div>
            </div>
          )}

          {/* Menu Items */}
          <ul className="mt-6 space-y-2 text-gray-300  ">

            <li>
              <Link
                to="/dashboard"
                className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded-md cursor-pointer "
              >
                <FaTachometerAlt size={20} className="text-black"/>{" "}
                {isOpen && <span className=" text-black text-lg font-medium ">Dashboard</span>}
              </Link>
            </li>

            <li>
              <Link
                to="/roles"
                className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded-md cursor-pointer"
              >
                <FaUserShield size={20} className="text-black" /> {isOpen && <span className="text-black text-lg  font-medium">Roles</span>}
              </Link>
            </li>
            <li>
              <Link
                to="/user"
                className="flex items-center gap-3 p-2 hover:bg-blue-100 rounded-md cursor-pointer"
              >
                <FaUsers size={20} className="text-black" /> {isOpen && <span className="text-black text-lg font-medium">Users</span>}
              </Link>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
          <Routes>
            <Route path="/"  element={<h1 className="text-2xl font-bold">Welcome!</h1>} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/roles" element={<Roles />} />
            <Route path="/user" element={<UserPage />} />
      
          </Routes>
        </div>
      </div>
    </>
  );
}
