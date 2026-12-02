import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import useFetch from './useFetch';

function StatusHistory() {

  const { data: status, setData: setStatus } = useFetch('/status');

  const updatesList =status.filter(s => s.isViewed == false);
  const viewedList =status.filter(s => s.isViewed == true);
  const hiddenList =status.filter(s => s.isHidden == true);

  return (
    <div className='chats vh-100 px-3 border-x' >

      <div className='headersection'>

        <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
          <h3 className=''>Status</h3>
          <div className='mx-2 d-flex flex-row justify-content align-items-center'>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle fs-4 mx-3' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
            <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
              <li className='dropdown-item'><i className='bi bi-lock me-2'></i>Status privacy</li>
            </ul>
            <i className='bi-plus-circle fs-4 mx-3'></i>
          </div>
        </div>

      </div>

      <div className="contactmemberlist ">
        <Link to={`/status/9`} key={9} className='link'>
          <div className='contactmember d-flex flex-row align-items-center '>
            <div >
              <img className=' rounded-5' src="public/karthik.png" alt="" style={{ width: '50px' }}></img>
            </div>
            <div className='lh-1  pt-2 ms-3'>
              <h5 className='lh-1'>My Status</h5>
              <p className='lh-1 text-secondary'>Click to add status update</p>
            </div>
          </div>
        </Link>

        <h6 className='status-category'>Updates</h6>

        {updatesList.map((s) => (
          <Link to={`/status/${s.id}`} key={s.id} className='link'>
            <div className='contactmember d-flex flex-row align-items-center '>
              <div >
                <img className=' rounded-5' src={s.avatar} alt="" style={{ width: '50px' }}></img>
              </div>
              <div className='lh-1  pt-2 ms-3'>
                <h5 className='lh-1'>{s.name}</h5>
                <p className='lh-1 text-secondary'>{s.time}</p>
              </div>
            </div>
          </Link>
        ))}


        <h6 className='status-category'>Viewed</h6>

        {viewedList.map((s) => (
          <Link to={`/status/${s.id}`} key={s.id} className='link'>
            <div className='contactmember d-flex flex-row align-items-center '>
              <div >
                <img className=' rounded-5' src={s.avatar} alt="" style={{ width: '50px' }}></img>
              </div>
              <div className='lh-1  pt-2 ms-3'>
                <h5 className='lh-1'>{s.name}</h5>
                <p className='lh-1 text-secondary'>{s.time}</p>
              </div>
            </div>
          </Link>
        ))}
        
        <h6 className='status-category'>Hidden</h6>

        {hiddenList.map((s) => (
          <Link to={`/status/${s.id}`} key={s.id} className='link'>
            <div className='contactmember opacity-75 d-flex flex-row align-items-center '>
              <div >
                <img className=' rounded-5' src={s.avatar} alt="" style={{ width: '50px' }}></img>
              </div>
              <div className='lh-1  pt-2 ms-3'>
                <h5 className='lh-1'>{s.name}</h5>
                <p className='lh-1 text-secondary'>{s.time}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default StatusHistory