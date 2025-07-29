import React, { useEffect, useState } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { register, clearAuthError } from '../Features/Auth/AuthSlice';
import {useNavigate,Link} from 'react-router-dom'
import AppRegistrationIcon from '@mui/icons-material/AppRegistration'
import PersonIcon from '@mui/icons-material/Person'
import LockIcon from '@mui/icons-material/Lock'
import EmailIcon from '@mui/icons-material/Email'
import AlertMessage from '../Components/AlertMessage'

const RegisterPage = () => {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [localError, setLocalError] = useState('');
    const [showPassword, setshowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();
    
    const {isAuthenticated , isLoading , error} = useSelector((state)=>state.auth);

    useEffect(()=>{
        if(isAuthenticated){
        navigate('/dashboard');
        }
        return ()=>{
            dispatch(clearAuthError());
            setLocalError('');
        }
    },[isAuthenticated,navigate,dispatch])

    const handelSubmit = async(e) => {
       e.preventDefault();
       setLocalError('');
       dispatch(clearAuthError());

       if(password!== confirmPassword){
        setLocalError('Password Does Not Match');
        return;
       }

       try{
        await dispatch(register({userName,email,password})).unwrap();
        navigate('/login?registrationSuccess=true');
       }catch(err){
        setLocalError(err);
       }
    }

  return (
    
    <div className='flex items-center justify-center min-h-screen p-4 bg-gradient-to-br from-blue-50 to-indigo-100'>
    <div className='w-full max-w-md p-8 bg-white border border-white shadow-xl rounded-2xl backdrop-blur-sm bg-opacity-90 border-white/20'>
        <div className='mb-8 text-center'>
            <div className='inline-flex items-center justify-center p-4 mb-4 rounded-full shadow-lg bg-gradient-to-br from-blue-600 to-blue-500'>
                <AppRegistrationIcon fontSize={'large'} className='text-4xl text-white'/>
            </div>
            <h1 className='mb-2 text-3xl font-bold text-gray-800'>Create Account</h1>
            <p className='text-gray-600'>Join Us To Get Started</p>
        </div>
        {(localError|| error)&&<AlertMessage type="error" message={localError || error} className='mb-6' />}

        <form onSubmit={handelSubmit} className='space-y-6'>
            <div className='space-y-1'>
                <label htmlFor='userName' className='block text-sm font-medium text-gray-700'>userName</label>
                <div className='relative'>
                    <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
                        <PersonIcon className='text-gray-400'/>
                    </div>
                    <input id='userName' type='text' placeholder='Your UserName' value={userName} onChange={(e)=>setUserName(e.target.value) } required className='w-full py-3 pl-10 pr-3 text-gray-700 transition-all border border-gray-300 rounded-lg outline-none bg-gray-50 focus:ring-2 focus:ring-blue-500' />
                </div>
            </div>
            <div className='space-y-1'>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email</label>
                <div className='relative'>
                    <div className='absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none'>
                        <EmailIcon className='text-gray-400'/>
                    </div>
                    <input id='email' type='email' placeholder='Your@example.com' value={email} onChange={(e)=>setEmail(e.target.value) } required className='w-full py-3 pl-10 pr-3 text-gray-700 transition-all border border-gray-300 rounded-lg outline-none bg-gray-50 focus:ring-2 focus:ring-blue-500' />
                </div>
            </div>
            
            <div className="space-y-1">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <LockIcon className="text-gray-400" />
              </div>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full py-3 pl-10 pr-10 text-gray-700 transition-all border border-gray-300 rounded-lg outline-none bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 flex items-center pr-3"
                onClick={() => setshowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <LockIcon className="text-gray-400" />
              </div>
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full py-3 pl-10 pr-3 text-gray-700 transition-all border border-gray-300 rounded-lg outline-none bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-white flex items-center justify-center transition-all duration-300 ${
              isLoading
                ? 'bg-blue-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-md hover:shadow-lg'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="w-5 h-5 mr-3 -ml-1 text-white animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Registering...
              </>
            ) : (
              <>
                <AppRegistrationIcon className="mr-2" />
                Register
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-blue-600 transition-colors hover:text-blue-800 hover:underline">
              Sign in
            </Link>
          </p>
          <footer className="w-full mt-10 text-sm text-center text-gray-500">
        &copy; {new Date().getFullYear()} Excel AI Insights. All rights reserved.
      </footer>
        </div>
    </div>  
        
    </div>
  )
}

export default RegisterPage
