import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { data, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom'

function useFetch(url) {

  const [data, setData] = useState([]);
  const navigate =useNavigate();
  const baseUrl = 'http://localhost:3000'

  useEffect(() => {
    axios.get(baseUrl + url)
      .then(response => {
        setData(response.data);
        // console.log("*** from useFetch file *** : ", response.data);
      })
      .catch(()=>navigate("/error"))
      .catch(error => {
        console.log("*** error while fetching *** : ", error);
      })
  }, [url])

  return { data , setData };
}

export default useFetch