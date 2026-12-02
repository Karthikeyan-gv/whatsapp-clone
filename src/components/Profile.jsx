import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';
import { Link } from 'react-router-dom'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch';

function Profile() {

    const { data: settings, setData: setSettings } = useFetch('/settings');

    return (
        <div className='chats vh-100 px-3 border-x' >

            <div className='headersection'>
                <div className='mx-auto mt-5' >
                    <input className='searchbar form-control mb-3 p-2 border-0 rounded-5' type="text" placeholder='  Search' style={{ backgroundColor: '#e8eaed' }} />
                </div>
                <div className='profile-image d-flex flex-row justify-content-center ' >
                    <img className=' rounded-circle m-2 ' src="public/karthik.png" alt="" style={{ width: '130px' }}></img>
                </div>
            </div>

            <div className="settings-list ms-3 pb-5 ">
                {settings.map((s) => (
                    <div className='settings d-flex flex-row align-items-center '>
                        <div >
                            <i className={`settings-icon bi ${s.icon} `}></i>
                        </div>
                        <div className='lh-1  pt-2 ms-3'>
                            <h5 className='lh-1'>{s.title}</h5>
                            <p className='lh-1 text-secondary'>{s.subtitle}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Profile