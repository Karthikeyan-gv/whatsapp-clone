import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch';

function Status() {

    const { id } = useParams();

    const { data: status, setData: setStatus } = useFetch('/status/'+id);

    return (
        <div className='vh-100 d-flex flex-column align-items-center position-relative w-100' style={{background:'#000000' }}>

            <img className='vh-100' src={status.statusImage} alt="demo-status" />

            <div style={{position:'absolute',top:0,left:0,width:'100%',height:160,background:'linear-gradient(to bottom,rgba(0, 0, 0, 0.85),rgba(0, 0, 0, 0.45) 55% ,transparent)', zIndex:0,pointerEvents: 'none'}}></div>
            <div style={{position:'absolute',bottom:0,left:0,width:'100%',height:180,background:'linear-gradient(to top,rgba(0, 0, 0, 0.85),rgba(0, 0, 0, 0.45) 55% ,transparent)', zIndex:0,pointerEvents: 'none'}}></div>

            <div className='status-top-bar-1 text-white bg-transparent px-4 d-flex flex-row justify-content-between align-items-center position-absolute top-0' style={{ height: '4rem', width: '100%', fontSize: '1.5rem' }}>
                <Link to="/status" className='link'><i className='bi bi-arrow-left'></i></Link>
                <Link to="/status" className='link'><i className='bi bi-x-lg'></i></Link>
                
            </div>

            <div className='status-top-bar-2 text-white  bg-transparent p-3 d-flex flex-row  align-items-center position-absolute my-4' style={{ height: '3rem', width: '40%' }}>
                <div >
                    <img className=' rounded-5' src={status.avatar} alt="" style={{ width: '45px' }}></img>
                </div>
                <div className='lh-1  pt-2 ms-3'>
                    <h5 className='lh-1 shadow-lg'>{status.name}</h5>
                    <p className='lh-1 fs-6 text-white shadow-lg'>{status.song}</p>
                </div>
                <div className='d-flex flex-row gap-4 align-items-center ms-auto ' style={{ fontSize: '1.5rem' }}>
                    <i className='bi bi-play'></i>
                    <i className='bi bi-volume-mute'></i>
                    <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
                    <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
                        <li className='dropdown-item'><i className='bi bi-info-circle me-2'></i>Contact info</li>
                        <li className='dropdown-item'><i className='bi bi-bell-slash me-2'></i>Mute </li>
                        <li className='dropdown-item'><i className='bi bi-x-circle me-2'></i>Close</li>
                        <li className='dropdown-item'><i className='bi bi-flag me-2'></i>Report</li>
                        <li className='dropdown-item'><i className='bi bi-ban me-2'></i>Hide</li>
                    </ul>
                </div>
            </div>

            <div className='message-input-bar bg-transparent text-white  gap-4 rounded-5  mb-3 position-absolute bottom-0  p-3 bottom-0 d-flex flex-row justify-content-center align-items-center ' style={{ height: '2.5rem', width: '50%', fontSize: '1.5rem' }}>
                <i className='bi bi-emoji-smile fs-3'></i>
                <img className=' rounded-5 ms-2' src="/icons/sticker.jpeg" alt="" style={{ width: '30px',filter:'invert(1)' }}></img>
                <input className='border-0 rounded-3 p-1 shadow-none text-white' type="text" name="" id="" placeholder='Type a reply...' style={{ width: '100%', fontSize: '1.2rem',background:'#000000a5' }} />
                <img className=' rounded-5 ms-2' src="/icons/send.jpeg" alt="" style={{ width: '40px' }}></img>
            </div>

        </div >
    )
}

export default Status