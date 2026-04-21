import { TextField, Button, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = () => {
    if (!email || !password) return
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex">
      
      {/* LEFT SIDE */}
      <div className="w-1/2 relative bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white overflow-hidden">
        
        {/* Shape */}
        <div className="absolute w-[300px] h-[300px] bg-blue-400 rounded-full opacity-30 bottom-10 left-10"></div>
        <div className="absolute w-[200px] h-[200px] bg-blue-300 rounded-full opacity-30 top-20 right-20"></div>

        <div className="z-10 text-center px-10">
          <h1 className="text-4xl font-bold mb-4">WELCOME</h1>
          <p className="text-sm opacity-80">
            Your headline name here. Build your app with modern UI.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 flex items-center justify-center bg-gray-100">
        
        <div className="bg-white p-10 rounded-2xl shadow-xl w-[400px]">
        <div className='mb-2 flex justify-center'>
          <Typography variant="h4" className="font-bold">
            Sign in
          </Typography>
</div>
          <div className="space-y-4 flex flex-col gap-2">
            <TextField
              fullWidth
              size="small"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <TextField
              fullWidth
              size="small"
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex justify-between text-sm">
              <span className="cursor-pointer text-blue-600">Remember me</span>
              <span className="cursor-pointer text-blue-600">Forgot password?</span>
            </div>

            <Button
              fullWidth
              variant="contained"
              onClick={handleLogin}
              className="!bg-blue-600 hover:!bg-blue-700 !mt-2"
            >
              Sign in
            </Button>
          </div>

          <p className="text-center text-sm mt-6">
            Don’t have an account?{' '}
            <span className="text-blue-600 cursor-pointer">Sign up</span>
          </p>

        </div>
      </div>
    </div>
  )
}