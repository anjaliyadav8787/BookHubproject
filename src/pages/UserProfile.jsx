
import React, { useContext, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UserContext from "../context/UserContext";

const UserProfile = () => {
  const { registerUser, users } = useContext(UserContext);
  const navigate = useNavigate();

  const userNameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = {
      name: userNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    const existingUser = users.find((u) => u.email === newUser.email);
    if (existingUser) {
      setError("This email is already registered. Please log in.");
      alert("This email is already registered. Please log in.");
      return;
    }

    const result = registerUser(newUser);

    if (!result.success) {
      setError(result.message);
    } else {
      setError("");
      alert("Registration successful!");
      userNameRef.current.value = "";
      emailRef.current.value = "";
      passwordRef.current.value = "";
      navigate("/login");
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-100">
      
      {/* Header */}
      <div className="h-[120px] sm:h-[150px] w-full bg-[#e7e6e0] flex items-center justify-center">
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold">My Account</h1>
      </div>

      {/* Form Section */}
      <div className="px-4 sm:px-8 py-10">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold mb-6 text-center">Register</h1>

        <form 
          onSubmit={handleSubmit} 
          className="flex flex-col gap-4 border border-gray-300 rounded-lg shadow-md bg-white 
                     min-h-[450px] py-6 px-4 sm:px-8 w-full sm:w-[80%] md:w-[60%] lg:w-[50%] m-auto"
        >
          {/* Username */}
          <label className="font-medium text-sm sm:text-base">Username <span className="text-red-700">*</span></label>
          <input 
            ref={userNameRef} 
            type="text" 
            placeholder="Enter your username"
            className="border border-gray-400 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
            required
          />

          {/* Email */}
          <label className="font-medium text-sm sm:text-base">Email Address <span className="text-red-700">*</span></label>
          <input 
            ref={emailRef} 
            type="email" 
            placeholder="Enter your email"
            className="border border-gray-400 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
            required
          />

          {/* Password */}
          <label className="font-medium text-sm sm:text-base">Password <span className="text-red-700">*</span></label>
          <input 
            ref={passwordRef} 
            type="password" 
            placeholder="Enter your password"
            className="border border-gray-400 p-2 rounded focus:outline-none focus:ring-2 focus:ring-red-500 w-full text-sm sm:text-base"
            required
          />

          {/* Info Text */}
          <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-2">
            A link to set a new password will be sent to your email address. Your personal data will be used to support your experience throughout this website, to manage access to your account, and for other purposes described in our 
            <Link className="text-red-600 font-semibold ml-1">privacy policy</Link>.
          </p>

          {/* Error Message */}
          {error && <p className="text-red-600 text-sm sm:text-base">{error}</p>}

          {/* Register Button */}
          <button 
            type="submit"
            className="bg-black text-white py-2 sm:py-3 px-4 sm:px-6 rounded hover:bg-red-500 transition text-sm sm:text-base font-semibold mt-3"
          >
            REGISTER
          </button>

          {/* Already Have Account */}
          <p className="text-center text-sm sm:text-base md:text-lg font-semibold mt-4">
            I already have an account 
            <Link to={'/login'} className="ml-2 text-red-500 font-bold hover:underline">LOG IN</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default UserProfile;





