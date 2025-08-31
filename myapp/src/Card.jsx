import React from 'react';

// const Card = ({icon, title, value}) => {
//   return (
//     <div className='bg-white text-dark p-4 rounded-lg shadow-md flex items-center space-x-6'>
//       <div className='text-3xl text-gray-500'>{icon}</div>
//     <div>
//     <h2 className='text-lg font-semibold'>{title}</h2>
//     <p className='text-xl'>{value}</p>
//       </div>
// </div>
    
//   );
// }

// export default Card


export default function Card({ icon, title, value }) {
  return (
    <div className="p-4 bg-white shadow rounded flex items-center gap-4">
      {icon}
      <div>
        <h3 className="text-lg font-bold">{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
}