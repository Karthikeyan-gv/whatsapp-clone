import './App.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Calls from './components/Calls'
import ChatWindow from './components/ChatWindow'
import Chats from './components/Chats'
import DefaultCard from './components/DefaultCard'
import CallsDefaultCard from './components/CallsDefaultCard'
import StatusDefaultCard from './components/StatusDefaultCard'
import Status from './components/Status'
import Channels from './components/Channels'
import Community from './components/Community'
import Profile from './components/Profile'
import CallHistory from './components/CallHistory'
import StatusHistory from './components/StatusHistory'
import CommunityHistory from './components/CommunityHistory'
import ChannelHistory from './components/ChannelHistory'
import ChannelDefaultCard from './components/ChannelDefaultCard'
import LayoutWithSideBar from './layouts/LayoutWithSideBar'
import LayoutWithoutSideBar from './layouts/LayoutWithoutSideBar'
import ErrorPage from './components/ErrorPage'

function App() {

  const routers = createBrowserRouter([
    {
      path: "/",
      element: <LayoutWithSideBar />,
      errorElement: <ErrorPage/>,
      children: [
        {index:true ,element:<Navigate to="/chats" replace/>},
        { path: "/chats", element: <><Chats /><DefaultCard /></> },
        { path: "/chats/:id", element: <><Chats /><ChatWindow /></> },
        { path: "/calls", element: <><CallHistory /><CallsDefaultCard /></> },
        { path: "/calls/:id", element: <><CallHistory /><Calls /></> },
        { path: "/status", element: <><StatusHistory /><StatusDefaultCard /></> },
        { path: "/community", element: <><CommunityHistory /><DefaultCard /></> },
        { path: "/community/:id", element: <><CommunityHistory /><Community /></> },
        { path: "/channels", element: <><ChannelHistory /><ChannelDefaultCard /></> },
        { path: "/channels/:id", element: <><ChannelHistory /><Channels /></> },
        { path: "/metaai", element: <Chats /> },
        { path: "/metaai/:id", element: <Chats /> },
        { path: "/profile", element: <><Profile /><DefaultCard /></> }
      ]
    },
    {
      path:"/",
      element:<LayoutWithoutSideBar/>,
      errorElement: <ErrorPage/>,
      children: [
        { path: "/status/:id", element: <Status /> }
      ]
    }

  ])

  return (
    <>
      <div >
        <RouterProvider router={routers} />
      </div>
    </>
  )
}

export default App
