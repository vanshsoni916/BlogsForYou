//for protection of pages and routes:
import {useState,useEffect} from 'react'
import {useNavigate} from "react-router-dom"
import { useSelector } from 'react-redux'

export default function Protected({children,authentication=true}){
    const navigate= useNavigate();
    const [loader,setLoader]=useState(true)
    const authStatus = useSelector(state=>state.auth.status)

    useEffect(()=>{
        if(authentication && authStatus!==authentication){
            navigate("/login")
        }
        else if(!authentication && authStatus!==authentication){
            navigate("/")
        }
        setLoader(false)
    },[authStatus,navigate,authentication])
    return loader?<h2>Loading...</h2> :<>{children}</>
}
