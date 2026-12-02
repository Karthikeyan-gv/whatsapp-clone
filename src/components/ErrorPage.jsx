import React from 'react'
import { Link } from 'react-router-dom'

function ErrorPage() {
    return (
        <div className='error-page'>
            <Link to="/chats" className='link-error'><img className='w-100' src="/error-page.jpg" alt="error" /></Link>            
        </div>
    )
}

export default ErrorPage