import React from 'react'

function CallsDefaultCard() {
  return (
        <div className='default-card bg-white d-flex vh-100 d-flex flex-row justify-content-center align-items-center' >

            <div className=' d-flex flex-column justify-content-center align-items-center'>
                <div className="default-card border border-rounded rounded-5 p-4 d-flex flex-column justify-content-center align-items-center" style={{ width: '400px', height: '270px' }}>
                    <div className="default-card-info text-center d-flex flex-column justify-content-center align-items-center">
                        <img className=' w-50 ' src="public/icons/wa-laptop.png" alt="" ></img>
                        <h4>Voice and video calling </h4>
                        <p>Share your screen with emoji and more, with up to 32 people.</p>
                    </div>

                </div>

                <div className="default-card-options d-flex flex-column justify-content-center align-items-center">
                    <div className='d-flex flex-row gap-4 align-items-center mt-3' style={{ fontSize: '1.5rem' }}>
                        <i className='bi bi-camera-video border bg-secondary bg-opacity-25  rounded-5 px-3 py-1'></i>
                        <i className='bi bi-link-45deg border bg-secondary bg-opacity-25  rounded-5 px-3 py-1'></i>
                        <i className='bi bi-grid-3x3-gap-fill border bg-secondary bg-opacity-25  rounded-5 px-3 py-1'></i>
                    </div>

                    <div className="default-card-options-names">
                        <div className=' gap-4 m-3 d-flex flex-row justify-content-center align-items-center' style={{ fontSize: '0.8rem' }}>
                            <p className=''>Start call</p>
                            <p className=''>New call link</p>
                            <p className=''>Call a number</p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default CallsDefaultCard