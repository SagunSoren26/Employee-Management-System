import React, { useState } from "react"

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const submitHandler = (e) => {
    e.preventDefault()
    setLoading(true)

    handleLogin(email, password)

    setTimeout(() => setLoading(false), 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="w-full max-w-md bg-[#121212] rounded-2xl shadow-2xl p-8 border border-gray-800">
        
       
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>
          <p className="text-gray-400 mt-2">
            Login to continue to your dashboard
          </p>
        </div>

        
        <form onSubmit={submitHandler} className="space-y-5">
        
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-[#1E1E1E] text-white outline-none border border-gray-700 focus:border-emerald-500 transition"
            />
          </div>

        
          <div>
            <label className="text-sm text-gray-400">Password</label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-3 rounded-lg bg-[#1E1E1E] text-white outline-none border border-gray-700 focus:border-emerald-500 transition"
            />
          </div>

          
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              loading
                ? "bg-emerald-400 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700"
            } text-white`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        
        <div className="mt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Task Management System
        </div>
      </div>
    </div>
  )
}

export default Login

