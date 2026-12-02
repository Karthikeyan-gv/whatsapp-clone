import React from 'react'

function CommunityHistory() {
    return (
        <div className='chats vh-100 px-3 border-x' >

            <div className='headersection'>
                <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
                    <h3 className=''>Communities</h3>
                    <div className='mx-2 d-flex flex-row justify-content align-items-center'>
                        <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle fs-4 mx-3' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
                        <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
                            <li className='dropdown-item'><i className='bi bi-person-plus me-2'></i>New community</li>
                            <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select community</li>
                            <li className='dropdown-item'><i className='bi bi-box-arrow-right me-2'></i>Leave community</li>
                        </ul>
                        <i className='bi-plus-circle fs-4 mx-3'></i>
                    </div>
                </div>
            </div>

            <div className="contactmemberlist ">
                <div className=' d-flex flex-row align-items-center p-3'>
                    <div >
                        <i className='bi bi-people-fill settings-icon border bg-opacity-25 rounded-4 px-3 py-2' style={{ background: '#0aa555', color: '#ffffff' }}></i>
                    </div>
                    <h5 className=' ms-3 mb-0'>New community</h5>
                </div>
                <div className=' d-flex flex-row align-items-center p-3'>
                    <div >
                        <i className='bi bi-people-fill settings-icon border  rounded-4 px-3 py-2' style={{ background: '#73ff56c7', color: '#0aa555' }}></i>
                    </div>
                    <h5 className='mb-0 ms-3'>Tech Updates</h5>
                </div>
                <div className=' d-flex flex-row align-items-center p-3'>
                    <div >
                        <i className='bi bi-megaphone-fill settings-icon border  rounded-4 px-3 py-2' style={{ background: '#73ff56c7', color: '#0aa555' }}></i>
                    </div>
                    <div className='mb-0 ms-3 d-flex flex-column justify-content-center'>
                        <h5 className='lh-1'>Announcements</h5>
                        <p className='lh-1 text-secondary'>New announcement!</p>
                    </div>
                    <div className='text-secondary d-flex flex-row justify-centent-end align-items-center ms-auto pe-2'>
                        <p>Today</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CommunityHistory