// import React from 'react'

// export default function Prayer({name,date}) {
//   return (
//     <>
//     <div className="prayer">
//         <p className="name-prayer">{name}</p>
//       <p className="date-prayer">{date}</p>
//     </div>
//     </>
//   )
// }








import "./Prayer.css";

function Prayer({ name, time, icon }) {
  return (
    <div className="prayer-card">

      {/* Left Side */}
      <div className="prayer-info">
        <span className="prayer-icon">
          {icon}
        </span>

        <div>
          <h2>{name}</h2>
          <p>موعد الصلاة</p>
        </div>
      </div>

      {/* Right Side */}
      <div className="prayer-time">
        {time}
      </div>

    </div>
  );
}

export default Prayer;