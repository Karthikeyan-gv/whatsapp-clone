import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from './useFetch';

function CallHistory() {

  const { data: calls, setData: setCalls } = useFetch('/calls');

  return (
    <div className='chats vh-100 px-3 border-x ' >

      <div className='headersection'>

        <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
          <h3 className=''>Calls</h3>
          <div className='mx-2 d-flex flex-row justify-content align-items-center'>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle fs-4 mx-3' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
            <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
              <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select chats</li>
              <li className='dropdown-item'><i className='bi bi-trash me-2'></i>Clear call log</li>
            </ul>
            <img className=' rounded-5' src="/icons/new-call.jpeg" alt="" style={{ width: '40px' }}></img>
          </div>
        </div>

        <div className='mx-auto' >
          <input className='searchbar form-control mb-3 p-2 border-0 rounded-5' type="text" placeholder='  Search name, number or @username' style={{ backgroundColor: '#e8eaed' }} />
        </div>

        <div className="">
          <h6 className=''>Recent</h6>
        </div>

      </div>

      <div className="contactmemberlist ">
        {calls.map((call) => (
          <Link to={`/calls/${call.id}`} key={call.id} className='link'>
            <div className='contactmember d-flex flex-row align-items-center '>
              <div >
                <img className=' rounded-5' src={call.avatar} alt="" style={{ width: '50px' }}></img>
              </div>
              <div className='lh-1  pt-2 ms-3'>
                <h5 className='lh-1'>{call.name}</h5>
                <p className='lh-1 text-secondary'>
                    <i className={`bi ${call.callType === "voice"
                        ? call.callStatus === "Outgoing"
                          ? "bi-telephone-outbound-fill"  // Voice + Outgoing
                          : "bi-telephone-inbound-fill"   // Voice + Incoming / Missed
                        : "bi-camera-video-fill"          // Video + Anything (Incoming / Outgoing / Missed all same icon)
                      } me-1 ${call.callStatus === "Missed" ? "text-danger" : ""}`}></i>
                  
                  {call.callStatus}</p>
              </div>
              <div className='text-secondary d-flex flex-row justify-centent-end align-items-center ms-auto pe-2'>
                <p>{call.date}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </div>
  )
}

export default CallHistory