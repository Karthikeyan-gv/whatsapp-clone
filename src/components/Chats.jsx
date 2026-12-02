import { Link } from 'react-router-dom'
import useFetch from './useFetch';
     
function Chats() {

  const { data: chats, setData: setChats } = useFetch('/chats');

  return (
    <div className='chats vh-100 px-3 border-x' >

      <div className='headersection'>

        <div className=' py-3 d-flex flex-row justify-content-between align-items-center '>
          <h2 className='whatsapp-teal-dark'>WhatsApp</h2>
          <div className='mx-2 d-flex flex-row justify-content align-items-center'>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle fs-4 mx-3' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
            <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
              <li className='dropdown-item'><i className='bi bi-person-plus me-2'></i>New group</li>
              <li className='dropdown-item'><i className='bi bi-star me-2'></i>Starred messages</li>
              <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select chats</li>
              <li className='dropdown-item'><i className='bi bi-chat-left-text me-2'></i>Mark all as read</li>
              <li className='dropdown-item'><i className='bi bi-lock me-2'></i>App lock</li>
              <li className='dropdown-item'><i className='bi bi-box-arrow-right me-2'></i>Log out</li>
            </ul>
            <img className=' rounded-5' src="/icons/new-chat.jpeg" alt="" style={{ width: '40px' }}></img>
          </div>
        </div>

        <div className='mx-auto' >
          <input className='searchbar form-control mb-3 p-2 border-0 rounded-5' type="text" placeholder='  Search or start a new chat' style={{ backgroundColor: '#e8eaed' }} />
        </div>

        <div className="category d-flex flex-row justify-content-between align-items-center  ">
          <p className='whatsapp-border rounded-4 px-3 py-1'>All</p>
          <p className='whatsapp-border rounded-4 px-3 py-1'>Unread</p>
          <p className='whatsapp-border rounded-4 px-3 py-1'>Group</p>
          <p className='whatsapp-border rounded-4 px-3 py-1'>Favourites</p>
          <p className='whatsapp-border rounded-4 px-3 py-1'><i className='bi bi-chevron-down ' style={{ fontSize: '13px' }}></i></p>
        </div>

      </div>

      <div className="contactmemberlist ">
        {chats.map((chat) => (
          <Link to={`/chats/${chat.id}`} key={chat.id} className='link'>
            <div className='contactmember d-flex flex-row align-items-center '>
              <div >
                <img className=' rounded-5' src={chat.avatar} alt="" style={{ width: '50px' }}></img>
              </div>
              <div className='lh-1  pt-2 ms-3'>
                <h5 className='lh-1'>{chat.name}{chat.name === "Meta AI" ? (<img className=' rounded-5' src="/icons/blue-tick.png" alt="" style={{ width: '25px' }}></img>) : ("")}</h5>
                <p className='lh-1 whatsapp-text-secondary'>{chat.lastMessage}</p>
              </div>
              <div className='whatsapp-text-secondary d-flex flex-row justify-centent-end align-items-center ms-auto pe-2'>
                <p>{chat.time}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Chats