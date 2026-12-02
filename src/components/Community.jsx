import React from 'react'

function Community() {
  return (
        <div className='default-card bg-white d-flex vh-100 d-flex flex-row justify-content-center align-items-center' >

            <div className=' d-flex flex-column justify-content-center align-items-center'>
                <div className="default-card border border-rounded rounded-5 p-4 d-flex flex-column justify-content-center align-items-center" style={{ width: '80%', height: '270px' }}>
                    <div className="default-card-info text-center d-flex flex-column justify-content-center align-items-center">
                        <i className='bi bi-people' style={{fontSize:'5rem'}}></i>
                        <h3>Create communities</h3>
                        <p>Bring members together in top beased groups and easily send them admin announcements.</p>
                    </div>

                </div>
            </div>


        </div>
    )
}

export default Community