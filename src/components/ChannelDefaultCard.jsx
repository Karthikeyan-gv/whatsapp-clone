import React from 'react'

function ChannelDefaultCard() {
    return (
        <div className='default-card  d-flex vh-100 d-flex flex-row justify-content-center align-items-center' >

            <div className=' d-flex flex-column justify-content-center align-items-center'>
                <div className="default-card border border-rounded rounded-5 p-4 d-flex flex-column justify-content-center align-items-center" style={{ width: '500px', height: '270px' }}>
                    <div className="default-card-info text-center d-flex flex-column justify-content-center align-items-center">
                        <img className=' w-50 m-0 p-0 ' src="public/icons/channel.jpeg" alt="" ></img>
                        <h4>Discover channels</h4>
                        <p>Entertainment, sports, news, lifestyle, people and more. Follow the channels that intrest you</p>
                    </div>
                </div>

                <div className="default-card-options d-flex flex-column justify-content-center align-items-center">
                    <div className='d-flex flex-row gap-4 align-items-center mt-3' style={{ fontSize: '1.5rem' }}>
                        <i className='bi bi-plus-lg border bg-secondary bg-opacity-25  rounded-5 px-3 py-1'></i>
                        <i className='bi bi-grid border bg-secondary bg-opacity-25  rounded-5 px-3 py-1'></i>
                    </div>

                    <div className="default-card-options-names">
                        <div className=' gap-4 m-3 d-flex flex-row justify-content-center align-items-center' style={{ fontSize: '0.8rem' }}>
                            <p className=''>Create channel</p>
                            <p className=''>Explore channels</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChannelDefaultCard