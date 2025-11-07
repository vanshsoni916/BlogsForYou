import React,{useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {login as authLogin} from "../store/authSlice"
import {Button,Logo,Input} from "./index"
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import {useForm} from "react-hook-form"   // lecture at 18:40 react aur chai {hook form}
function Login() {
    const dispatch = useDispatch();
    const navigate= useNavigate();
    const {register,handleSubmit}=useForm();
    // to manage state of the inputs filled by user in the form automatically done by register 
    const [error,setError] = useState("");

    const login=async(data)=>{
        setError("")
        try {
            // get to know whether the user is logged in or not ?
            // by getting session : data=object contains information of user :
            const session = await authService.login(data);

            if(session){
                //if session is available :
                const userData =await authService.getCurrentUser()
                if(userData) dispatch(authLogin(userData));
                // redirected to home page as a logged in user:
                navigate("/")
            }

        } catch (error) {
            setError(error.message)
        }
    }
  return (
    <div className='flex items-center justify-center w-full'>
      <div className={`mx-auto w-full max-w-lg 
       bg-gray-100 rounded-xl p-10 border border-black/10`}>
        <div className='mb-2 flex justify-center'>
            <span className='inline-block width-full max-w-[100px]'>
                <Logo width='100%'/>
            </span>
        </div>
        <h2 className='text-center text-2xl font-bold leading-tight'>Sign In to your account</h2>
        <p className='mt-2 text-center text-base text-black/60'>
            Don&apos;t have any account?&nbsp;
            <Link 
            to="/signup"
            className='font-medium text-primary transition-all duration-200 hover:underline'
            >
             Sign Up
            </Link>
        </p>
        {error && <p className='text-red-600 mt-8 text-center'>{error}</p>}
       
        <form onSubmit={handleSubmit(login)}
        className='mt-8'
        >
            <div className='space-y-5'>
                <Input
                 label="Email: "
                 placeholder="Enter  your Email"
                 type="email"
                 {...register("email",{
                    required:true,
                    validate:{
                         matchPatern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                        "Email address must be a valid address",
                    }
                 })
                 }
                />
                <Input
                label="Password:"
                placeholder="Enter your Password"
                type="password"
                {...register("password",{
                    required:true,
                })}
                />
                <Button
                type="submit"
                className="w-full"
                >Sign in</Button>
            </div>
        </form>
       </div>
    </div>
  )
}

export default Login
