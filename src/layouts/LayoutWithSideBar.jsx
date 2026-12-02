import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../components/SideBar'

function LayoutWithSideBar() {
  return (
    <div className='d-flex vh-100 overflow-hidden'>
      <SideBar/>
      <Outlet/>
    </div>
  )
}

export default LayoutWithSideBar