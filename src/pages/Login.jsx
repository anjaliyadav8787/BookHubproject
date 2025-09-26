
import React, { useContext, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";

const Login = () => {
  const { handleloginUser } = useContext(UserContext);
  const navigate = useNavigate();

  const emailRef = useRef();
  const passwordRef = useRef();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    const result = handleloginUser(email, password);

    if (!result.success) {
      setError(result.message);
    } else {
      setError("");
      alert("Login successful!");
      emailRef.current.value = "";
      passwordRef.current.value = "";
      navigate("/");
    }
  };

  return (
    <div className="flex justify-center items-center px-4 py-10 min-h-screen bg-gray-100">
      <div className="w-full sm:w-[80%] md:w-[60%] lg:w-[40%] bg-white shadow-lg rounded-lg p-6">
        
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 text-center">
          Login
        </h1>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Email */}
          <label className="font-medium">
            Username or email address 
            <span className="text-red-700 ml-1">*</span>
          </label>
          <input 
            ref={emailRef} 
            type="text" 
            placeholder="Enter your email" 
            className="border border-gray-400 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base" 
            required 
          />

          {/* Password */}
          <label className="font-medium">
            Password 
            <span className="text-red-700 ml-1">*</span>
          </label>
          <input 
            ref={passwordRef} 
            type="password" 
            placeholder="Enter your password"
            className="border border-gray-400 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base" 
            required 
          />

          {/* Remember me */}
          <div className="flex items-center gap-2 text-sm sm:text-base">
            <input type="checkbox" id="remember" className="w-4 h-4" />
            <label htmlFor="remember">Remember me</label>
          </div>

          {/* Error Message */}
          {error && <p className="text-red-600 text-sm sm:text-base">{error}</p>}

          {/* Login Button */}
          <button 
            type="submit" 
            className="bg-black text-white py-2 sm:py-3 rounded hover:bg-red-600 transition text-sm sm:text-base font-semibold"
          >
            LOG IN
          </button>

          {/* Lost Password */}
          <p className="text-center text-sm sm:text-base text-blue-500 cursor-pointer hover:underline">
            <Link className="text-red-500 font-semibold">Lost your password?</Link>
          </p>

          {/* Register Redirect */}
          <p className="text-center text-sm sm:text-base font-semibold mt-2">
            Don’t have an account? 
            <Link to={'/form'} className="ml-1 text-red-500 font-bold hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

