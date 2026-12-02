import axios from 'axios';
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react'
import { useParams } from 'react-router-dom'
import useFetch from './useFetch';

function ChatWindow() {

  const { id } = useParams();

  const { data: chats, setData: setChats } = useFetch('/chats/' + id);
  const { data: messages, setData: setMessages } = useFetch(`/messages?chatId=${id}`); //'messages?chatId=' + id

  const [text, setText] = useState("");
  const bottomScroll = useRef(null);

  useLayoutEffect(() => {
    const box = bottomScroll.current;
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }, [messages, id]);

  const sendMessage = async () => {

    console.log("entered in inputbox : " + event.target.value);

    if (!text.trim()) {
      return;
    }
    const newMsg = {
      id: Date.now(),
      chatId: Number(id),
      text: text.toLowerCase(),
      sender: true,
      time: new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase()
    }
    const response = await axios.post('http://localhost:3000/messages', newMsg);
    setMessages(prev => [...prev, response.data]);
    setText("");
  }

  return (
    <>
      <div className='chatwindow position-relative d-flex flex-column vh-100 overflow-hidden ' >

        <div className='chat-top-bar boxshadow headersection bg-white p-3 d-flex flex-row align-items-center  ' style={{ height: '4.5rem', width: '100%' }}>
          <div>
            <img className=' rounded-5' src={chats.avatar} alt="profile" style={{ width: '50px' }}></img>
          </div>
          <div className='lh-1  pt-2 ms-3'>
            <h5 className='lh-1'>{chats.name}{chats.name === "Meta AI" ? (<img className=' rounded-5' src="/icons/blue-tick.png" alt="" style={{ width: '25px' }}></img>) : ("")}</h5>
            <p className='lh-1 text-secondary'>{chats.online ? "online" : "offline"}</p>
          </div>
          <div className='d-flex flex-row gap-4 align-items-center ms-auto ' style={{ fontSize: '1.5rem' }}>
            <i className='bi bi-camera-video'></i>
            <i className='bi bi-telephone'></i>
            <i className='bi bi-search'></i>
            <i className='bi bi-three-dots-vertical no-arrow dropdown-toggle' data-bs-toggle="dropdown" style={{ cursor: 'pointer' }}></i>
            <ul className='dropdown-menu' style={{ cursor: 'pointer' }}>
              <li className='dropdown-item'><i className='bi bi-info-circle me-2'></i>Contact info</li>
              <li className='dropdown-item'><i className='bi bi-search me-2'></i>Search</li>
              <li className='dropdown-item'><i className='bi bi-check-square me-2'></i>Select messages</li>
              <li className='dropdown-item'><i className='bi bi-bell-slash me-2'></i>Mute notification</li>
              <li className='dropdown-item'><i className='bi bi-clock-history me-2'></i>Dissappering messages</li>
              <li className='dropdown-item'><i className='bi bi-palette me-2'></i>Chat theme</li>
              <li className='dropdown-item'><i className='bi bi-heart me-2'></i>Add to favourites</li>
              <li className='dropdown-item'><i className='bi bi-download me-2'></i>Export chat</li>
              <li className='dropdown-item'><i className='bi bi-x-circle me-2'></i>Close chat</li>
              <li className='dropdown-item'><i className='bi bi-flag me-2'></i>Report</li>
              <li className='dropdown-item'><i className='bi bi-ban me-2'></i>Block</li>
              <li className='dropdown-item'><i className='bi bi-dash-circle me-2'></i>Clear chat</li>
              <li className='dropdown-item'><i className='bi bi-trash me-2'></i>Delete chat</li>
            </ul>
          </div>
        </div>

        <div className='contactmemberlist /*border border-3 border-danger*/ flex-grow-1 overflow-y-aauto overflow-x-hidden' ref={bottomScroll} style={{ marginBottom: '7.5%', height: '40%', minHeight: 0 }}>
          <div>
            <div className='message-date my-2 d-flex justify-content-center '>
              <div className='bg-white text-secondary rounded-3 px-3 py-1 fw-bold shadow-sm'>
                <p className='mb-0'>Today</p>
              </div>
            </div>

            <div className='chat-bubble  px-5 mb-5 ' >
              {messages.map((msg) => (
                msg.sender ? (
                  <div key={msg.id} className='sent-messages  me-2 my-1 d-flex justify-content-end '>
                    <div className=' rounded-3 px-2 py-1 shadow-sm  tooltip-wrap position-relative d-inline-block' style={{ background: '#DCF8c6' }}>
                      <img className='tooltip-img position-absolute shadow' src="/icons/reactions.png" alt="" style={{ width: '300px', height: '40px', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8, display: 'none', zIndex: 10 }}></img>
                      <p className='mb-0 '>{msg.text}<sub><span className='text-muted ps-1' style={{ fontSize: '11px' }}>{msg.time}</span></sub></p>
                    </div>
                  </div>
                ) : (
                  <div key={msg.id} className='recived-messages ms-2 my-1 d-flex justify-content-start '>
                    <div className='bg-white rounded-3 px-2 py-1 shadow-sm  tooltip-wrap position-relative d-inline-block'>
                      <img className='tooltip-img position-absolute shadow' src="/icons/reactions.png" alt="" style={{ width: '300px', height: '40px', bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8, display: 'none', zIndex: 10 }}></img>
                      <p className='mb-0'>{msg.text}<sub><span className='text-muted ps-1' style={{ fontSize: '11px' }}>{msg.time}</span></sub></p>
                    </div>
                  </div>
                )
              ))}
            </div>
          </div>
        </div>

        <div className='message-input-bar boxshadow-up gap-4 rounded-5  mb-2 position-absolute bottom-0 start-0 end-0 bg-white p-3 bottom-0 d-flex flex-row align-items-center  ' style={{ height: '3.7rem', width: '100%', fontSize: '1.5rem' }}>
          <img className=' rounded-5 ms-2' src="/icons/pin.jpeg" alt="" style={{ width: '20px' }}></img>
          <img className=' rounded-5 ' src="/icons/sticker.jpeg" alt="" style={{ width: '26px' }}></img>
          <input className=' border-0 shadow-none no-focus-border' type="text" name="" id="" placeholder='Type a message' value={text} onChange={e => { setText(e.target.value); console.log("entered in inputbox : " + e.target.value); }} onKeyDown={e => e.key === "Enter" && sendMessage()} style={{ width: '100%', fontSize: '1.2rem' }} />
          {text.length >= 1
            ? (<img className=' rounded-5 me-2' src="/icons/send.jpeg" alt="" style={{ width: '50px' }} onClick={sendMessage}></img>)
            : (<img className=' rounded-5 me-2' src="/icons/mic.jpeg" alt="" style={{ width: '26px' }}></img>)
          }
        </div>

      </div>
    </>

  )
}

export default ChatWindow