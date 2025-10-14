import React, { useState } from "react";

const Login = ({handleLogin}) => {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("")
  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password);
    setemail('');
    setpassword('');

  };

  return (
    <div className="flex w-screen h-screen items-center justify-center bg-gray-900">
      <div className="border-2 rounded-xl border-emerald-600 
                      p-6 sm:p-10 md:p-16 lg:p-20 
                      w-8/12 sm:w-96 md:w-[28rem]">
        <form
          onSubmit={submitHandler}
          className="flex flex-col items-center justify-center"
        >
          <input
            required
            className="w-full border-2 border-emerald-600 text-lg rounded-full py-3 px-5
                       placeholder:text-gray-400 text-white outline-none bg-transparent"
            type="email"
            placeholder="Enter your email"
            onChange={(e) => setemail(e.target.value)}
            value={email}
          />

          <input
            required
            className="w-full border-2 border-emerald-600 text-lg rounded-full py-3 px-5 
                       mt-4 placeholder:text-gray-400 text-white outline-none bg-transparent"
            type="password"
            placeholder="Enter password"
            onChange={(e)=>setpassword(e.target.value)}
            value={password}
          />

          <button
            className="w-full bg-emerald-600 text-lg rounded-full py-3 px-5 
                       mt-4 text-white hover:bg-emerald-700 transition"
          >
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
