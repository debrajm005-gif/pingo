import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Chat from './pages/Chat'
import Groups from './pages/Groups'
import Calls from './pages/Calls'
import Settings from './pages/Settings'
import Search from './pages/Search'
import Notifications from './pages/Notifications'
import NewChat from './pages/NewChat'
import ContactDetails from './pages/ContactDetails'
import EditProfile from './pages/EditProfile'
import Privacy from './pages/Privacy'
import Help from './pages/Help'
import ResetPassword from './pages/ResetPassword'
import GroupSettings from './pages/GroupSettings'
import InviteMembers from './pages/InviteMembers'
import CallDetails from './pages/CallDetails'
import NewCall from './pages/NewCall'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/home' element={<Home />} />
      <Route path='/chat' element={<Chat />} />
      <Route path='/groups' element={<Groups />} />
      <Route path='/groups/:id' element={<GroupSettings />} />
      <Route path='/groups/create' element={<InviteMembers />} />
      <Route path='/calls' element={<Calls />} />
      <Route path='/calls/:id' element={<CallDetails />} />
      <Route path='/calls/new' element={<NewCall />} />
      <Route path='/login' element={<Login />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/profile' element={<Profile />} />
      <Route path='/settings' element={<Settings />} />
      <Route path='/search' element={<Search />} />
      <Route path='/notifications' element={<Notifications />} />
      <Route path='/new-chat' element={<NewChat />} />
      <Route path='/contact-details' element={<ContactDetails />} />
      <Route path='/edit-profile' element={<EditProfile />} />
      <Route path='/privacy' element={<Privacy />} />
      <Route path='/help' element={<Help />} />
      <Route path='/reset-password' element={<ResetPassword />} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  )
}
