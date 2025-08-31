// import React from 'react';
// // import Card from './Card';
// // import { FaUser, FaUserFriends, FaBook, FaCog } from 'react-icons/fa';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col'
// import Card from 'react-bootstrap/Card';
// import { Chart } from "react-google-charts";

// export default function Dashboard()  {

  
//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["virat", 4850],
//     ["Jadeja", 2445],
    
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,   legend: {
//       position: "bottom",
//       alignment: "center",
//       textStyle: {
//         color: "#233238",
//         fontSize: 14,
//       },
//     },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],

//   };
//   return (
//   //    <div className='grow p-8 '>
//   //  <h2 className='text-2xl mb-4 '>Dashboard</h2>
//   //      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6 '> 
//   //       <Card icon={<FaUser />} title="Users" value="100" />
//   //        <Card icon={<FaUserFriends /> } title="Employees" value="80" /> 
//   //       <Card icon={<FaBook />} title="Roles" value="20" />
//   //       <Card icon={<FaCog />} title="Settings" value="100" />
//   //     </div>
//   //   </div>

//     <Container>
//       <Row>
//         <Col xs={6} md={3}>
//             <Card border="primary" style={{ width: '14rem', height:'105px' }}>
//         <Card.Header style={{backgroundColor:"lightblue"}}>Products</Card.Header>
//         <Card.Body>
//           {/* <Card.Title>Primary Card Title</Card.Title> */}
//           <Card.Text>
//             Total:120
//           </Card.Text>
//         </Card.Body>
//       </Card>
//       <br />
//         </Col>
//         <Col xs={6} md={3}>
//           <Card border="warning" style={{ width: '14rem',height:'105px' }}>
//         <Card.Header style={{backgroundColor:"lightpink"}}>Header</Card.Header>
//         <Card.Body>
//           {/* <Card.Title>Warning Card Title</Card.Title> */}
//           <Card.Text>
//             Active:<br/>
//             Inactive:
//           </Card.Text>
//         </Card.Body>
//       </Card>
//       <br />
//         </Col>
//         <Col xs={6} md={3}>  <Card border="warning" style={{ width: '14rem', height:'105px'}}>
//         <Card.Header>Recent Orders</Card.Header>
//         <Card.Body>
//           {/* <Card.Title></Card.Title> */}
//           <Card.Text>
//             Success:<br/> Pending:
//           </Card.Text>
//         </Card.Body>
//       </Card>
//       <br /></Col>
//         <Col xs={6} md={3}>  <Card border="warning" style={{ width: '14rem', height:'105px',  }}>
//         <Card.Header  style={{backgroundColor:"yellow"}}>Revenue</Card.Header>
//         <Card.Body>
//           {/* <Card.Title>Warning Card Title</Card.Title> */}
//           <Card.Text>
//             Buy: <br/> Sell:
//           </Card.Text>
//         </Card.Body>
//       </Card>
//       <br /></Col>
//       </Row>
//       <Row>
//         <Col>
//          <Chart
//       chartType="PieChart"
//       data={data}
//       options={options}
//       width={"100%"}
//       height={"400px"}
//     />
//         </Col>
//         <Col>2 of 3</Col>
        
//       </Row>
//       </Container>
//   );
// }


// import React, { useState } from "react";
// import Container from "react-bootstrap/Container";
// import Row from "react-bootstrap/Row";
// import Col from "react-bootstrap/Col";
// import Card from "react-bootstrap/Card";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const [flipped, setFlipped] = useState([false, false, false, false]);

//   const toggleFlip = (index) => {
//     setFlipped((prev) => {
//       const newState = [...prev];
//       newState[index] = !newState[index];
//       return newState;
//     });
//   };

//   // Flip cards data
//   const cards = [
//     { header: "Products", body: "Total: 120", back: "More details about Products", color: "lightblue" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", back: "User Management Details", color: "lightpink" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", back: "Order Analytics", color: "lightgreen" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", back: "Revenue Insights", color: "yellow" },
//   ];

//   // Chart Data
//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: {
//       position: "bottom",
//       alignment: "center",
//       textStyle: {
//         color: "#233238",
//         fontSize: 14,
//       },
//     },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <Container>
//       {/* Row for Flip Cards */}
//       <Row>
//         {cards.map((card, idx) => (
//           <Col xs={6} md={3} key={idx}>
//             <div
//               className={`flip-card ${flipped[idx] ? "flipped" : ""}`}
//               onClick={() => toggleFlip(idx)}
//             >
//               <div className="flip-card-inner">
//                 {/* Front Side */}
//                 <div className="flip-card-front">
//                   <Card border="primary" style={{ width: "14rem", height: "105px" }}>
//                     <Card.Header style={{ backgroundColor: card.color }}>
//                       {card.header}
//                     </Card.Header>
//                     <Card.Body>
//                       <Card.Text>{card.body}</Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </div>

//                 {/* Back Side */}
//                 <div className="flip-card-back">
//                   <Card border="secondary" style={{ width: "14rem", height: "105px" }}>
//                     <Card.Header style={{ backgroundColor: "lightgray" }}>
//                       {card.header} Info
//                     </Card.Header>
//                     <Card.Body>
//                       <Card.Text>{card.back}</Card.Text>
//                     </Card.Body>
//                   </Card>
//                 </div>
//               </div>
//             </div>
//           </Col>
//         ))}
//       </Row>

//       {/* Row for Chart */}
//       <Row className="mt-4">
//         <Col>
//           <Chart
//             chartType="PieChart"
//             data={data}
//             options={options}
//             width={"100%"}
//             height={"400px"}
//           />
//         </Col>
//         <Col>2 of 3</Col>
//       </Row>
//     </Container>
//   );
// }


// import React, { useState } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const [flipped, setFlipped] = useState([false, false, false, false]);

//   const toggleFlip = (index) => {
//     setFlipped((prev) => {
//       const newState = [...prev];
//       newState[index] = !newState[index];
//       return newState;
//     });
//   };

//   const cards = [
//     { header: "Products", body: "Total: 120", back: "More details about Products", color: "bg-blue-300" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", back: "User Management Details", color: "bg-pink-300" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", back: "Order Analytics", color: "bg-green-300" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", back: "Revenue Insights", color: "bg-yellow-300" },
//   ];

//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: { position: "bottom", alignment: "center", textStyle: { color: "#233238", fontSize: 14 } },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Flip Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className="relative w-56 h-28 perspective"
//             onClick={() => toggleFlip(idx)}
//           >
//             <div className={`relative w-full h-full duration-500 transform ${flipped[idx] ? "rotate-y-180" : ""} transform-style-3d`}>
//               {/* Front */}
//               <div className={`absolute w-full h-full backface-hidden rounded shadow p-4 ${card.color} flex flex-col justify-center items-center`}>
//                 <h3 className="font-bold text-lg">{card.header}</h3>
//                 <p>{card.body}</p>
//               </div>
//               {/* Back */}
//               <div className="absolute w-full h-full backface-hidden rounded shadow p-4 bg-gray-200 flex flex-col justify-center items-center rotate-y-180 [transform:rotateY(180deg)]">
//                 <h3 className="font-bold text-lg">{card.header} Info</h3>
//                 <p>{card.back}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Chart */}
//       <div className="mt-6">
//         <Chart chartType="PieChart" data={data} options={options} width="100%" height="400px" />
//       </div>
//     </div>
//   );
// }











// import React, { useState } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const [flipped, setFlipped] = useState([false, false, false, false]);

//   const toggleFlip = (index) => {
//     setFlipped((prev) => {
//       const newState = [...prev];
//       newState[index] = !newState[index];
//       return newState;
//     });
//   };

//   const cards = [
//     { header: "Products", body: "Total: 120", back: "More details about Products", color: "bg-blue-300" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", back: "User Management Details", color: "bg-pink-300" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", back: "Order Analytics", color: "bg-green-300" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", back: "Revenue Insights", color: "bg-yellow-300" },
//   ];

//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: { position: "bottom", alignment: "center", textStyle: { color: "#233238", fontSize: 14 } },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Flip Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className="relative w-56 h-28 perspective"
//             onClick={() => toggleFlip(idx)}
//           >
//             <div
//               className={`relative w-full h-full duration-500 transform ${
//                 flipped[idx] ? "rotate-y-180" : ""
//               } transform-style-3d`}
//             >
//               {/* Front */}
//               <div
//                 className={`absolute w-full h-full backface-hidden rounded shadow p-4 ${card.color} flex flex-col justify-center items-center`}
//               >
//                 <h3 className="font-bold text-lg">{card.header}</h3>
//                 <p>{card.body}</p>
//               </div>
//               {/* Back */}
//               <div
//                 className="absolute w-full h-full backface-hidden rounded shadow p-4 bg-gray-200 flex flex-col justify-center items-center"
//                 style={{ transform: "rotateY(180deg)" }}
//               >
//                 <h3 className="font-bold text-lg">{card.header} Info</h3>
//                 <p>{card.back}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//        {/* Chart + Table Side by Side */}
//          <div className=" grid mt-6  grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-3">
//           <Chart
//             chartType="PieChart"
//             data={data}
//             options={options}
//             width="94%"
//             height="400px"
//           />
//         </div>

//         {/* Table */}
//         <div className="bg-white flex-4 rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.slice(1).map((row, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{row[0]}</td>
//                   <td className="border border-gray-300 px-4 py-2">{row[1]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>  
//     </div>
//   );
// }  




// import React, { useState } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const [flipped, setFlipped] = useState([false, false, false, false]);

//   const toggleFlip = (index) => {
//     setFlipped((prev) => {
//       const newState = [...prev];
//       newState[index] = !newState[index];
//       return newState;
//     });
//   };

//   const cards = [
//     { header: "Products", body: "Total: 120", back: "More details about Products", color: "bg-blue-300" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", back: "User Management Details", color: "bg-pink-300" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", back: "Order Analytics", color: "bg-green-300" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", back: "Revenue Insights", color: "bg-yellow-300" },
//   ];

//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: { position: "bottom", alignment: "center", textStyle: { color: "#233238", fontSize: 14 } },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Flip Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className="relative w-56 h-28 perspective"
//             onClick={() => toggleFlip(idx)}
//           >
//             <div
//               className={`relative w-full h-full duration-500 transform ${
//                 flipped[idx] ? "rotate-y-180" : ""
//               } transform-style-3d`}
//             >
//               {/* Front */}
//               <div
//                 className={`absolute w-full h-full backface-hidden rounded shadow p-4 ${card.color} flex flex-col justify-center items-center`}
//               >
//                 <h3 className="font-bold text-lg">{card.header}</h3>
//                 <p>{card.body}</p>
//               </div>
//               {/* Back */}
//               <div
//                 className="absolute w-full h-full backface-hidden rounded shadow p-4 bg-gray-200 flex flex-col justify-center items-center"
//                 style={{ transform: "rotateY(180deg)" }}
//               >
//                 <h3 className="font-bold text-lg">{card.header} Info</h3>
//                 <p>{card.back}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Chart + Table Side by Side */}
//       <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-4 w-full flex justify-center">
//           <div className="w-full max-w-[500px]">
//             <Chart
//               chartType="PieChart"
//               data={data}
//               options={options}
//               width="100%"
//               height="400px"
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.slice(1).map((row, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{row[0]}</td>
//                   <td className="border border-gray-300 px-4 py-2">{row[1]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const [flipped, setFlipped] = useState([false, false, false, false]);

//   const toggleFlip = (index) => {
//     setFlipped((prev) => {
//       const newState = [...prev];
//       newState[index] = !newState[index];
//       return newState;
//     });
//   };

//   const cards = [
//     { header: "Products", body: "Total: 120", back: "More details about Products", color: "bg-blue-300" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", back: "User Management Details", color: "bg-pink-300" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", back: "Order Analytics", color: "bg-green-300" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", back: "Revenue Insights", color: "bg-yellow-300" },
//   ];

//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: { position: "bottom", alignment: "center", textStyle: { color: "#233238", fontSize: 14 } },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Flip Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className="relative w-56 h-28 perspective"
//             onClick={() => toggleFlip(idx)}
//           >
//             <div
//               className={`relative w-full h-full duration-500 transform-style-preserve-3d ${
//                 flipped[idx] ? "rotate-y-180" : ""
//               }`}
//             >
//               {/* Front */}
//               <div
//                 className={`absolute w-full h-full rounded shadow p-4 ${card.color} flex flex-col justify-center items-center backface-hidden`}
//               >
//                 <h3 className="font-bold text-lg">{card.header}</h3>
//                 <p>{card.body}</p>
//               </div>
//               {/* Back */}
//               <div
//                 className="absolute w-full h-full rounded shadow p-4 bg-gray-200 flex flex-col justify-center items-center backface-hidden transform rotate-y-180"
//               >
//                 <h3 className="font-bold text-lg">{card.header} Info</h3>
//                 <p>{card.back}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Chart + Table Side by Side */}
//       <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-4 w-full flex justify-center">
//           <div className="w-full max-w-[500px]">
//             <Chart
//               chartType="PieChart"
//               data={data}
//               options={options}
//               width="100%"
//               height="400px"
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.slice(1).map((row, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{row[0]}</td>
//                   <td className="border border-gray-300 px-4 py-2">{row[1]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }





// import React, { useState } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   const cards = [
//     { header: "Products", body: "Total: 120", color: "bg-blue-300" },
//     { header: "Users", body: "Active: 80 | Inactive: 40", color: "bg-pink-300" },
//     { header: "Orders", body: "Success: 90 | Pending: 10", color: "bg-green-300" },
//     { header: "Revenue", body: "Buy: 50 | Sell: 70", color: "bg-yellow-300" },
//   ];

//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: {
//       position: "bottom",
//       alignment: "center",
//       textStyle: { color: "#233238", fontSize: 14 },
//     },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Grow Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className={`w-56 h-28 rounded shadow p-4 ${card.color} flex flex-col justify-center items-center 
//               transform transition-transform duration-300 hover:scale-110 cursor-pointer`}
//           >
//             <h3 className="font-bold text-lg">{card.header}</h3>
//             <p>{card.body}</p>
//           </div>
//         ))}
//       </div>

//       {/* Chart + Table Side by Side */}
//       <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-4 w-full flex justify-center">
//           <div className="w-full max-w-[500px]">
//             <Chart
//               chartType="PieChart"
//               data={data}
//               options={options}
//               width="100%"
//               height="400px"
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.slice(1).map((row, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{row[0]}</td>
//                   <td className="border border-gray-300 px-4 py-2">{row[1]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }




// import React, { useState, useEffect } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   // Card data ko state mei rakha
//   const [cards, setCards] = useState([
//     { header: "Products", count: 120, color: "bg-blue-300" },
//     { header: "Users", count: 80, color: "bg-pink-300" },
//     { header: "Orders", count: 90, color: "bg-green-300" },
//     { header: "Revenue", count: 50, color: "bg-yellow-300" },
//   ]);

//   // Example: auto-update cards (har 3 sec random +1)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCards((prevCards) =>
//         prevCards.map((card) => ({
//           ...card,
//           count: card.count + Math.floor(Math.random() * 3), // +0, +1, +2
//         }))
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Chart Data
//   const data = [
//     ["PlayerName", "Runs"],
//     ["Sachin", 5000],
//     ["Dhoni", 4500],
//     ["Virat", 4850],
//     ["Jadeja", 2445],
//   ];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: {
//       position: "bottom",
//       alignment: "center",
//       textStyle: { color: "#233238", fontSize: 14 },
//     },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//   };

//   return (
//     <div className="p-4">
//       {/* Grow Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className={`w-56 h-28 rounded shadow p-4 ${card.color} flex flex-col justify-center items-center 
//               transform transition-transform duration-300 hover:scale-110 cursor-pointer`}
//           >
//             <h3 className="font-bold text-lg">{card.header}</h3>
//             <p className="text-xl font-semibold">{card.count}</p>
//           </div>
//         ))}
//       </div>

//       {/* Chart + Table Side by Side */}
//       <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-4 w-full flex justify-center">
//           <div className="w-full max-w-[500px]">
//             <Chart
//               chartType="PieChart"
//               data={data}
//               options={options}
//               width="100%"
//               height="400px"
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {data.slice(1).map((row, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{row[0]}</td>
//                   <td className="border border-gray-300 px-4 py-2">{row[1]}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }



// import React, { useState, useEffect } from "react";
// import { Chart } from "react-google-charts";

// export default function Dashboard() {
//   // Cards State
//   const [cards, setCards] = useState([
//     { header: "Products", count: 120, color: "bg-blue-300" },
//     { header: "Users", count: 80, color: "bg-pink-300" },
//     { header: "Orders", count: 90, color: "bg-green-300" },
//     { header: "Revenue", count: 50, color: "bg-yellow-300" },
//   ]);

//   // Players Data State
//   const [players, setPlayers] = useState([
//     { name: "Sachin", runs: 5000 },
//     { name: "Dhoni", runs: 4500 },
//     { name: "Virat", runs: 4850 },
//     { name: "Jadeja", runs: 2445 },
//   ]);

//   // Auto Update Cards
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCards((prevCards) =>
//         prevCards.map((card) => ({
//           ...card,
//           count: card.count + Math.floor(Math.random() * 3), // random +0, +1, +2
//         }))
//       );
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   // Auto Update Players Runs
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setPlayers((prevPlayers) =>
//         prevPlayers.map((player) => ({
//           ...player,
//           runs: player.runs + Math.floor(Math.random() * 20), // random +0 to +19
//         }))
//       );
//     }, 4000);

//     return () => clearInterval(interval);
//   }, []);

//   // Chart Data convert from players state
//   const data = [["PlayerName", "Runs"], ...players.map((p) => [p.name, p.runs])];

//   const options = {
//     title: "Cricket Runs",
//     pieHole: 0.2,
//     is3D: true,
//     legend: {
//       position: "bottom",
//       alignment: "center",
//       textStyle: { color: "#233238", fontSize: 14 },
//     },
//     colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
//     pieSliceText: "percentage",
//   };

//   return (
//     <div className="p-4">
//       {/* Grow Cards */}
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//         {cards.map((card, idx) => (
//           <div
//             key={idx}
//             className={`w-56 h-28 rounded shadow p-4 ${card.color} flex flex-col justify-center items-center 
//               transform transition-transform duration-300 hover:scale-110 cursor-pointer`}
//           >
//             <h3 className="font-bold text-lg">{card.header}</h3>
//             <p className="text-xl font-semibold">{card.count}</p>
//           </div>
//         ))}
//       </div>

//       {/* Chart + Table Side by Side */}
//       <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
//         {/* Chart */}
//         <div className="bg-white rounded shadow p-4 w-full flex justify-center">
//           <div className="w-full max-w-[500px]">
//             <Chart
//               chartType="PieChart"
//               data={data}
//               options={options}
//               width="100%"
//               height="400px"
//             />
//           </div>
//         </div>

//         {/* Table */}
//         <div className="bg-white rounded shadow p-4 overflow-x-auto">
//           <h2 className="text-lg font-bold mb-4">Players Table</h2>
//           <table className="table-auto w-full border-collapse border border-gray-300">
//             <thead>
//               <tr className="bg-gray-200">
//                 <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
//                 <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
//               </tr>
//             </thead>
//             <tbody>
//               {players.map((player, i) => (
//                 <tr key={i} className="text-center">
//                   <td className="border border-gray-300 px-4 py-2">{player.name}</td>
//                   <td className="border border-gray-300 px-4 py-2">{player.runs}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Chart } from "react-google-charts";
import { motion } from "framer-motion";

export default function Dashboard() {
  // Cards State
  const [cards, setCards] = useState([
    { header: "Products", count: 120, color: "bg-blue-300" },
    { header: "Users", count: 80, color: "bg-pink-300" },
    { header: "Orders", count: 90, color: "bg-green-300" },
    { header: "Revenue", count: 50, color: "bg-yellow-300" },
  ]);

  // Flip states for cards
  const [flipped, setFlipped] = useState([false, false, false, false]);

  const toggleFlip = (index) => {
    setFlipped((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  // Players Data State
  const [players, setPlayers] = useState([
    { name: "Sachin", runs: 5000 },
    { name: "Dhoni", runs: 4500 },
    { name: "Virat", runs: 4850 },
    { name: "Jadeja", runs: 2445 },
  ]);

  // Auto Update Cards
  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prevCards) =>
        prevCards.map((card) => ({
          ...card,
          count: card.count + Math.floor(Math.random() * 3),
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Auto Update Players Runs
  useEffect(() => {
    const interval = setInterval(() => {
      setPlayers((prevPlayers) =>
        prevPlayers.map((player) => ({
          ...player,
          runs: player.runs + Math.floor(Math.random() * 20),
        }))
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Chart Data
  const data = [["PlayerName", "Runs"], ...players.map((p) => [p.name, p.runs])];

  const options = {
    title: "Cricket Runs",
    pieHole: 0.2,
    is3D: true,
    legend: {
      position: "bottom",
      alignment: "center",
      textStyle: { color: "#233238", fontSize: 14 },
    },
    colors: ["darkgray", "darkred", "darkmagenta", "darkblue"],
    pieSliceText: "percentage",
  };

  return (
    <div className="p-4">
      {/* Flip Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="w-56 h-28 cursor-pointer perspective"
            onClick={() => toggleFlip(idx)}
          >
            <motion.div
              className="relative w-full h-full"
              initial={false}
              animate={{ rotateY: flipped[idx] ? 180 : 0 }}
              transition={{ duration: 0.6 }}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Front */}
              <div
                className={`absolute inset-0 rounded shadow p-4 flex flex-col justify-center items-center ${card.color}`}
                style={{ backfaceVisibility: "hidden" }}
              >
                <h3 className="font-bold text-lg">{card.header}</h3>
                <p className="text-xl font-semibold">{card.count}</p>
              </div>

              {/* Back */}
              <div
                className="absolute inset-0 bg-white rounded shadow p-4 flex flex-col justify-center items-center"
                style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
              >
                <h3 className="font-bold text-lg">Details</h3>
                <p className="text-gray-600">More info here...</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Chart + Table */}
      <div className="grid mt-6 grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-white rounded shadow p-4 w-full flex justify-center">
          <div className="w-full max-w-[500px]">
            <Chart
              chartType="PieChart"
              data={data}
              options={options}
              width="100%"
              height="400px"
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded shadow p-4 overflow-x-auto">
          <h2 className="text-lg font-bold mb-4">Players Table</h2>
          <table className="table-auto w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-gray-300 px-4 py-2 text-center">Player</th>
                <th className="border border-gray-300 px-4 py-2 text-center">Runs</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player, i) => (
                <tr key={i} className="text-center">
                  <td className="border border-gray-300 px-4 py-2">{player.name}</td>
                  <td className="border border-gray-300 px-4 py-2">{player.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}



