import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';
import { Link } from 'react-router-dom'
import useFetch from './useFetch';

function ChannelHistory() {

  const { data: channels, setData: setChannels } = useFetch('/channels');  

  return (
    <div className='chats vh-100 px-3 border-x' >

      <div className='headersection'>
        <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
          <h3 className=''>Channel</h3>
          <div className='mx-2 d-flex flex-row justify-content align-items-center'>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle fs-4 mx-3'  data-bs-toggle="dropdown" style={{cursor:'pointer'}}></i>
            <ul className='dropdown-menu' style={{cursor:'pointer'}}>
              <li className='dropdown-item'><i className='bi bi-person-plus me-2'></i>New channel</li>
              <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select channel</li>
              <li className='dropdown-item'><i className='bi bi-chat-left-text me-2'></i>Mark all as read</li>
              <li className='dropdown-item'><i className='bi bi-box-arrow-right me-2'></i>Leave channel</li>         
            </ul>
            <i className='bi-plus-circle fs-4 mx-3'></i>
          </div>
        </div>
        <div className='mx-auto' >
          <input className='searchbar form-control mb-3 p-2 border-0 rounded-5' type="text" placeholder='  Search or start a new chat' style={{ backgroundColor: '#e8eaed' }} />
        </div>
      </div>

      <div className="contactmemberlist ">
        {channels.map((channel)=>(
                  <Link to={`/channels/${channel.id}`} key={channel.id} className='link'>
                    <div className='contactmember d-flex flex-row align-items-center '>
                      <div >
                        <img className=' rounded-5' src={channel.avatar} alt="" style={{ width: '50px' }}></img>
                      </div>
                      <div className='lh-1  pt-2 ms-3'>
                        <h5 className='lh-1'>{channel.name}</h5>
                        <p className='lh-1 whatsapp-text-secondary'>{channel.lastMessage}</p>
                      </div>
                      <div className='whatsapp-text-secondary d-flex flex-row justify-centent-end align-items-center ms-auto pe-2'>
                        <p>{channel.time}</p>
                      </div>
                    </div>
                  </Link>
                ))} 
      </div>
    </div>
  )
}

export default ChannelHistory