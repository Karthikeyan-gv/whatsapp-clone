import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch';


function Channels() {

  const { id } = useParams();

  const { data: channels, setData: setChannels } = useFetch('/channels/'+id);  

  return (
    <>
      <div className='chatwindow position-relative d-flex flex-column vh-100 overflow-hidden ' >

        <div className='chat-top-bar boxshadow headersection bg-white p-3 d-flex flex-row align-items-center  ' style={{ height: '4.5rem', width: '100%' }}>
          <div >
            <img className=' rounded-5' src={channels.avatar} alt="" style={{ width: '50px' }}></img>
          </div>
          <div className='lh-1  pt-2 ms-3'>
            <h5 className='lh-1'>{channels.name}</h5>
            <p className='lh-1 text-secondary'>{channels.followers}</p>
          </div>
          <div className='d-flex flex-row gap-4 align-items-center ms-auto ' style={{ fontSize: '1.5rem' }}>
            <i className='bi bi-bell-slash'></i>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
            <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
              <li className='dropdown-item'><i className='bi bi-info-circle me-2'></i>Channel info</li>
              <li className='dropdown-item'><i className='bi bi-search me-2'></i>Search</li>
              <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select messages</li>
              <li className='dropdown-item'><i className='bi bi-bell-slash me-2'></i>Mute notification</li>
              <li className='dropdown-item'><i className='bi bi-clock-history me-2'></i>Dissappering messages</li>
              <li className='dropdown-item'><i className='bi bi-palette me-2'></i>Chat theme</li>
              <li className='dropdown-item'><i className='bi bi-heart me-2'></i>Add to favourites</li>
              <li className='dropdown-item'><i className='bi bi-download me-2'></i>Export chat</li>
              <li className='dropdown-item'><i className='bi bi-x-circle me-2'></i>Close chat</li>
              <li className='dropdown-item'><i className='bi bi-flag me-2'></i>Report</li>
              <li className='dropdown-item'><i className='bi bi-ban me-2'></i>Block</li>
              <li className='dropdown-item'><i className='bi bi-dash-circle me-2'></i>Clear chat</li>
              <li className='dropdown-item'><i className='bi bi-trash me-2'></i>Delete channel</li>
            </ul>
          </div>
        </div>


        <div className='contactmemberlist '>
          <div className='message-date my-2 d-flex justify-content-center '>
            <div className='bg-white text-secondary rounded-3 px-3 py-1 fw-bold shadow-sm'>
              <p className='mb-0'>Today</p>
            </div>
          </div>

          {channels?.messages?.map((message) => (
            <div key={message.id} className='recived-messages ms-2 my-3 d-flex justify-content-center '>
              <div className='bg-white rounded-3 px-3 pt-2 py-1 shadow-sm tooltip-wrap position-relative d-inline-block' style={{ width: '60%' }}>
                <img className='tooltip-img position-absolute shadow' src="/icons/reactions.png" alt="" style={{ width: '300px', height: '40px', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8, display: 'none', zIndex: 10 }}></img>
                <h6>{message.title}</h6>
                <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word", overflow: "break-word" }}>{message.text}</pre>
                <div className='d-flex justify-content-end '><p className='mb-0 '><sub><span className='text-muted ' style={{ fontSize: '13px' }}>{message.time}</span></sub></p></div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  )
}

export default Channels