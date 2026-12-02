import React from 'react'
import { Link } from 'react-router-dom'

function SideBar() {
  return (
    <>
      <div className="sidebar d-flex flex-column vh-100 p-3 align-items-center ">
        <div className='d-flex flex-column gap-4 align-items-center'>
          <Link to="/chats" className='link'><img className=' rounded-5 ' src="/icons/chats.jpeg" alt="" style={{ width: '50px' }}></img></Link>
          <Link to="/calls" className='link'><img className=' rounded-5 ' src="/icons/call.jpeg" alt="" style={{ width: '50px' }}></img></Link> 
          <Link to="/status" className='link'><img className=' rounded-5 ' src="/icons/status.jpeg" alt="" style={{ width: '50px' }}></img></Link>
          <Link to="/channels" className='link'><img className=' rounded-5 ' src="/icons/channel.jpeg" alt="" style={{ width: '50px' }}></img></Link>
          <Link to="/community" className='link'><img className=' rounded-5 ' src="/icons/community.jpeg" alt="" style={{ width: '50px' }}></img></Link>
          <Link to={`/chats/5`} key={5} className='link'><img className=' rounded-5' src="/icons/meta-ai.png" alt="" style={{ width: '35px' }}></img></Link>
        </div>
        <div className='d-flex flex-column gap-4 align-items-center mt-auto ' >
          <img className=' rounded-5 ' src="/icons/media.jpeg" alt="" style={{ width: '45px' }}></img>
          <Link to="/profile" className='link'><img className=' rounded-5 ' src="/karthik.png" alt="" style={{ width: '50px' }}></img></Link>
          
        </div>
      </div>
    </>
  )
} 

export default SideBar