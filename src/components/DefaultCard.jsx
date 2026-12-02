import React from 'react'

function DefaultCard() {
    return (
        <div className='default-card bg-white d-flex vh-100 d-flex flex-row justify-content-center align-items-center' >

            <div className=' d-flex flex-column justify-content-center align-items-center'>
                <div className="default-card border border-rounded rounded-5 p-3 d-flex flex-column justify-content-center align-items-center" style={{ width: '400px', height: '350px' }}>
                    <div className="default-card-info text-center d-flex flex-column justify-content-center align-items-center">
                        <img className=' w-50 ' src="public/icons/wa-laptop.png" alt="" ></img>
                        <h4>Voice and video calling is now available</h4>
                        <p>Now you can make and join calls on WhatsApp Web.</p>
                        <p className=' rounded-4 px-3 py-1 fw-bold' style={{ background: '#25d36592', color: '#075E54' }}>Go to Calls</p>
                    </div>

                </div>

                <div className="default-card-options d-flex flex-column justify-content-center align-items-center">
                    <div className='d-flex flex-row gap-5 align-items-center mt-3' style={{ fontSize: '1.5rem' }}>
                        <img className=' rounded-5 ' src="/icons/media.jpeg" alt="" style={{ width: '45px' }}></img>
                        <img className=' rounded-5 ' src="/icons/call.jpeg" alt="" style={{ width: '45px' }}></img>
                        <img className=' rounded-5 ' src="/icons/chats.jpeg" alt="" style={{ width: '45px' }}></img>
                        <img className=' rounded-5 ' src="/icons/channel.jpeg" alt="" style={{ width: '45px' }}></img>
                        <img className=' rounded-5 ' src="/icons/meta-ai.png" alt="" style={{ width: '38px' }}></img>
                    </div>

                    <div className="default-card-options-names">
                        <div className=' gap-4 m-3 d-flex flex-row justify-content-center align-items-center' style={{ fontSize: '0.8rem' }}>
                            <p className=''>Send Document</p>
                            <p className=''>Add Contact</p>
                            <p className=''>Invite a friend</p>
                            <p className=''>New call</p>
                            <p className=''>Ask Meta AI</p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default DefaultCard