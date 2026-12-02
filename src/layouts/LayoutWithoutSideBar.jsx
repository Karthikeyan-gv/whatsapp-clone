import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from '../components/SideBar'

function LayoutWithoutSideBar() {
  return (
    <div className='d-flex vh-100 overflow-hidden'>
      <Outlet/>
    </div>
  )
}

export default LayoutWithoutSideBar