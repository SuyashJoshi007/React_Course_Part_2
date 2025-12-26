
import './App.css'
import Login from './components/Login'
import UserContextProvider from './context/UserContextProvider'
import Profile from './components/Profile'


function App() {
  return (
    <UserContextProvider>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}
// The context api and the useContext hook help to avoid prop drilling in react applications.
// The react - redux and the zustand
export default App
