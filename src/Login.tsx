import  { useContext, useRef } from 'react'
import { AuthContext } from './App'
import { Navigate } from 'react-router-dom'
import { CiUser } from "react-icons/ci";
import { TbLockPassword } from "react-icons/tb";

const userName = "admin";
const pass = "12345";

const Login = () => {
  const ref1 = useRef<HTMLInputElement>(null);
  const ref2 = useRef<HTMLInputElement>(null);

  const { logedIn, setLogedIn } = useContext(AuthContext)
  if (logedIn) return <Navigate to='/dashboard' replace />

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#A3B3FF]">
      
      <div className="bg-white/10 backdrop-blur-md p-10 rounded-2xl shadow-xl border border-white/20 w-80 text-white">

        <h2 className="text-center text-3xl font-semibold mb-6">Sign In</h2>

        <div className="flex flex-col space-y-6">
          
          <div className="flex items-center border-b border-white/50 focus-within:border-white transition">
            <CiUser className="text-white mr-3 text-xl" />
            <input
              ref={ref1}
              type="text"
              placeholder="Username"
              className="bg-transparent outline-none w-full placeholder:text-white/60 text-white py-2"
            />
          </div>

          <div className="flex items-center border-b border-white/50 focus-within:border-white transition">
            <TbLockPassword className="text-white mr-3 text-xl" />
            <input
              ref={ref2}
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none w-full placeholder:text-white/60 text-white py-2"
            />
          </div>

        </div>

        <button
          onClick={() => {
            if (ref1.current?.value === userName && ref2.current?.value === pass)
              setLogedIn(true);
            else
              setLogedIn(false);
          }}
          className="mt-8 w-full py-2 rounded-lg bg-[#F6339A] hover:bg-[#F6669A] transition font-medium shadow-lg"
        >
          Login
        </button>

      </div>
    </div>
  )
}

export default Login
