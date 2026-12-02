import { useParams } from 'react-router-dom';
import useFetch from './useFetch';

function Calls() {

  const {id}=useParams();

  const { data: calls, setData: setCalls } = useFetch('/calls/'+id);
  
  return (
    <div className='calls mx-1 d-flex flex-column vh-100 w-100 '>

      <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
        <h3 className=''>Call info</h3>
        <div className='mx-2 d-flex flex-row justify-content align-items-center'>
          <i className='bi-x  mx-3' style={{ fontSize: '2.5rem' }}></i>
        </div>
      </div>

      <div className='mx-4 border-opacity-50 border border-2 border-secondary rounded-4' style={{ overflow: 'hidden' }}>        
        
        <div className=' border-2 border-opacity-50 border-secondary border-bottom call-card bg-white p-3 d-flex flex-row align-items-center' style={{ height: '4.5rem' }}>
          <div >
            <img className=' rounded-5' src={calls.avatar} alt="" style={{ width: '50px' }}></img>
          </div>
          <div className=' pt-2 ms-3'>
            <h5 >{calls.name}</h5>
          </div>
          <div className='d-flex flex-row gap-4 align-items-center ms-auto ' style={{ fontSize: '1.5rem' }}>
            <i className='bi bi-chat-left-text'></i>
            <i className='bi bi-camera-video'></i>
            <i className='bi bi-telephone' style={{ cursor: 'pointer' }}></i>
          </div>
        </div>

        <div className='class-info p-3 d-flex flex-column '>
          <p>{calls.date}</p>
          <div className=' d-flex flex-row justify-content-between '>
            <h6 className=''>{calls.callInfo}</h6>
            <h6 className=''>{calls.duration}</h6>
          </div>
          {/* <div className='d-flex flex-row justify-content-between'>
            <h6 className=''>Outgoing voice call at 11:47 am</h6>
            <h6 className=''>29 seconds</h6>
          </div> */}
        </div>
      </div>

    </div>
  )
}

export default Calls