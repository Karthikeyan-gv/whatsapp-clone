import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function useFetch(url) {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  // const baseUrl = 'http://localhost:3000'; // ❌ Delete this line

  useEffect(() => {
    axios.get("/db.json") // ✅ Always fetch your public/db.json (chats.json renamed)
      .then(response => {
        const allData = response.data;
        // ✅ Same url you already use, now we filter here:
        // "/chats" → allData["chats"]
        // "/chats/1" → find one
        // "/messages?chatId=1" → filter
        if (url.includes("?")) {
          const [key, query] = url.split("?");
          const [k, v] = query.split("=");
          setData(allData[key.replace("/", "")].filter(item => String(item[k]) === v));
        } else {
          const parts = url.split("/").filter(Boolean);
          if (parts.length === 2) {
            setData(allData[parts[0]]?.find(item => String(item.id) === parts[1]) || null);
          } else {
            setData(allData[parts[0]] || []);
          }
        }
        // console.log("*** useFetch file ***", allData);
      })
      .catch(error => {
        navigate("/error");
        console.log("*** error while fetching *** :", error);
      });
  }, [url]);

  return { data, setData };
}

export default useFetch;

// for localhost
//
// import axios from 'axios';
// import { useEffect, useState } from 'react'
// import { useNavigate } from 'react-router-dom';

// function useFetch(url) {

//   const [data, setData] = useState([]);
//   const navigate =useNavigate();
//   const baseUrl = 'http://localhost:3000'

//   useEffect(() => {
//     axios.get(baseUrl + url)
//       .then(response => {
//         setData(response.data);
//         console.log("*** from useFetch file *** : ", response.data);
//       })
//       .catch(()=>navigate("/error"))
//       .catch(error => {
//         console.log("*** error while fetching *** : ", error);
//       })
//   }, [url])

//   return { data , setData };
// }

// export default useFetch