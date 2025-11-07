import {useDispatch} from 'react-redux';
import {useState,useEffect} from 'react';
import authService from "./appwrite/auth"
import { login,logout } from './store/authSlice';
import {Header,Footer} from "./components"
import { Outlet } from 'react-router-dom'
import './App.css'

function App() {
  const [loading,setLoading]=useState(true);
  const dispatch = useDispatch();
  useEffect(()=>{
    //update user status and user data after login:
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(()=>setLoading(false))
  },[loading])
 return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between  bg-gray-500'>
      <div className='w-full block'>
        <Header />
        <main>
        TODO:  <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  ) : null
}
export default App
