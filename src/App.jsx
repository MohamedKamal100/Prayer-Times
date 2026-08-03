// import { useEffect, useState } from "react";
// import Prayer from "./Components/Prayer";

// function App() {
//   // ===========================
//   // States
//   // ===========================
//   const [prayerTimes, setPrayerTimes] = useState({});
//   const [prayerDate, setPrayerDate] = useState("");
//   const [city, setCity] = useState("Cairo");

//   // ===========================
//   // Cities List
//   // ===========================
// const cities = [
//   { name: "القاهرة", value: "Cairo" },
//   { name: "الجيزة", value: "Giza" },
//   { name: "الإسكندرية", value: "Alexandria" },
//   { name: "الدقهلية", value: "Mansoura" },
//   { name: "البحيرة", value: "Damanhur" },
//   { name: "كفر الشيخ", value: "Kafr El Sheikh" },
//   { name: "الغربية", value: "Tanta" },
//   { name: "المنوفية", value: "Shibin El Kom" },
//   { name: "الشرقية", value: "Zagazig" },
//   { name: "دمياط", value: "Damietta" },
//   { name: "بورسعيد", value: "Port Said" },
//   { name: "الإسماعيلية", value: "Ismailia" },
//   { name: "السويس", value: "Suez" },
//   { name: "شمال سيناء", value: "Arish" },
//   { name: "جنوب سيناء", value: "Sharm El Sheikh" },
//   { name: "الفيوم", value: "Faiyum" },
//   { name: "بني سويف", value: "Beni Suef" },
//   { name: "المنيا", value: "Minya" },
//   { name: "أسيوط", value: "Assiut" },
//   { name: "سوهاج", value: "Sohag" },
//   { name: "قنا", value: "Qena" },
//   { name: "الأقصر", value: "Luxor" },
//   { name: "أسوان", value: "Aswan" },
//   { name: "البحر الأحمر", value: "Hurghada" },
//   { name: "الوادي الجديد", value: "Kharga" },
//   { name: "مطروح", value: "Mersa Matruh" },
// ];

//   // ===========================
//   // Fetch Prayer Times
//   // Runs whenever the city changes
//   // ===========================
//   useEffect(() => {
//     const fetchPrayerTimes = async () => {
//       try {
//         // Request prayer times from Aladhan API
//         const response = await fetch(
//           `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`
//         );

//         // Convert response to JSON
//         const data_prayer = await response.json();

//         // Save prayer times in state
//         setPrayerTimes(data_prayer.data.timings);

//         // Save current date
//         setPrayerDate(data_prayer.data.date.gregorian.date);

//         console.log(data_prayer.data);
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     // Call the function
//     fetchPrayerTimes();
//   }, [city]);

//   // ===========================
//   // Convert 24-hour time to 12-hour format
//   // Example:
//   // 18:30 -> 6:30 PM
//   // ===========================
//   const formatTimes = (time) => {
//     if (!time) return "00:00";

//     let [hours, minutes] = time.split(":").map(Number);

//     const period = hours >= 12 ? "PM" : "AM";

//     hours = hours % 12 || 12;

//     return `${hours}:${minutes < 10 ? "0" + minutes : minutes} ${period}`;
//   };

//   return (
//     <>
//       <section>
//         <div className="container">

//           {/* ===========================
//               Top Section
//           =========================== */}
//           <div className="top-sec">

//             {/* City Selection */}
//             <div className="city">
//               <h3>المدينة</h3>

//               <select
//                 value={city}
//                 onChange={(e) => setCity(e.target.value)}
//               >
//                 {cities.map((city) => (
//                   <option key={city.value} value={city.value}>
//                     {city.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Current Date */}
//             <div className="date">
//               <h3>التاريخ</h3>
//               <h4>{prayerDate}</h4>
//             </div>
//           </div>

//           {/* ===========================
//               Prayer Cards
//           =========================== */}
//           <div className="bot-sec">
//             <Prayer
//               name="الفجر"
//               date={formatTimes(prayerTimes.Fajr)}
//             />

//             <Prayer
//               name="الظهر"
//               date={formatTimes(prayerTimes.Dhuhr)}
//             />

//             <Prayer
//               name="العصر"
//               date={formatTimes(prayerTimes.Asr)}
//             />

//             <Prayer
//               name="المغرب"
//               date={formatTimes(prayerTimes.Maghrib)}
//             />

//             <Prayer
//               name="العشاء"
//               date={formatTimes(prayerTimes.Isha)}
//             />
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default App;




import { useEffect, useState } from "react";
import { FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import Prayer from "./Components/Prayer";
import "./App.css";

function App() {
  // ===========================
  // States
  // ===========================
  const [prayerTimes, setPrayerTimes] = useState({});
  const [prayerDate, setPrayerDate] = useState("");
  const [city, setCity] = useState("Cairo");

  // ===========================
  // Egyptian Cities
  // ===========================
  const cities = [
    { name: "القاهرة", value: "Cairo" },
    { name: "الجيزة", value: "Giza" },
    { name: "الإسكندرية", value: "Alexandria" },
    { name: "المنصورة", value: "Mansoura" },
    { name: "طنطا", value: "Tanta" },
    { name: "الزقازيق", value: "Zagazig" },
    { name: "الإسماعيلية", value: "Ismailia" },
    { name: "بورسعيد", value: "Port Said" },
    { name: "السويس", value: "Suez" },
    { name: "دمياط", value: "Damietta" },
    { name: "المنيا", value: "Minya" },
    { name: "أسيوط", value: "Assiut" },
    { name: "سوهاج", value: "Sohag" },
    { name: "قنا", value: "Qena" },
    { name: "الأقصر", value: "Luxor" },
    { name: "أسوان", value: "Aswan" },
    { name: "الغردقة", value: "Hurghada" },
    { name: "مرسى مطروح", value: "Mersa Matruh" },
  ];

  // ===========================
  // Fetch Prayer Times
  // ===========================
  useEffect(() => {
    const fetchPrayerTimes = async () => {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=Egypt`
        );

        const data = await response.json();

        setPrayerTimes(data.data.timings);
        setPrayerDate(data.data.date.gregorian.date);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPrayerTimes();
  }, [city]);

  // ===========================
  // Format Time
  // ===========================
  const formatTime = (time) => {
    if (!time) return "--:--";

    let [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";

    hours = hours % 12 || 12;

    return `${hours}:${minutes.toString().padStart(2, "0")} ${period}`;
  };

  return (
    <section>
      <div className="container">

        {/* Header */}
        <div className="header">
          <h1>🕌 مواقيت الصلاة</h1>
          <p>اعرف مواقيت الصلاة حسب مدينتك</p>
        </div>

        {/* Top Section */}
        <div className="top-sec">

          {/* City */}
          <div className="city-box">
            <h3>
              <FaMapMarkerAlt />
              المدينة
            </h3>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              {cities.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="date-box">
            <h3>
              <FaCalendarAlt />
              التاريخ
            </h3>

            <h2>{prayerDate}</h2>
          </div>
        </div>

        {/* Prayer Cards */}
        <div className="cards">

          <Prayer
            name="الفجر"
            icon="🌅"
            time={formatTime(prayerTimes.Fajr)}
          />

          <Prayer
            name="الشروق"
            icon="🌄"
            time={formatTime(prayerTimes.Sunrise)}
          />

          <Prayer
            name="الظهر"
            icon="☀️"
            time={formatTime(prayerTimes.Dhuhr)}
          />

          <Prayer
            name="العصر"
            icon="🌤️"
            time={formatTime(prayerTimes.Asr)}
          />

          <Prayer
            name="المغرب"
            icon="🌇"
            time={formatTime(prayerTimes.Maghrib)}
          />

          <Prayer
            name="العشاء"
            icon="🌙"
            time={formatTime(prayerTimes.Isha)}
          />

        </div>
      </div>
    </section>
  );
}

export default App;