import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PasswordInput from '../../components/Input/PasswordInput';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter the password.");
      return;
    }

    setError("");

    // ✅ FIXED: Add try block here
    try {
      const response = await axiosInstance.post("/login", {
        email: email,
        password: password,
      });

      // Handle successful login
      if (response.data && response.data.accessToken) {
        localStorage.setItem("token", response.data.accessToken);
        console.log("Login success")
        navigate("/dashboard");
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setError(error.response.data.message);
      } else {
        setError("An unexpected error occurred. Please try again.");
        console.log(error)
      }
    }
  };

  return (
    <div className="h-screen bg-cyan-50 flex items-center justify-center relative overflow-hidden">
      {/* Decorative Background Blobs */}
      <div className="login-ui-box right-10 -top-40 bg-primary" />
      <div className="login-ui-box bg-cyan-200 -bottom-40 right-1/2" />

      <div className="w-[90%] h-[90vh] flex rounded-lg overflow-hidden shadow-xl relative z-10">
        {/* LEFT: Background image with overlay and text */}
        <div className="relative w-1/2">
          <div className="absolute inset-0 bg-login-bg-img bg-cover bg-center" />
          <div className="absolute inset-0 bg-black bg-opacity-30" />
          <div className="relative z-10 h-full flex flex-col justify-end p-10 ">
            <h2 className="text-5xl font-bold leading-[58px] drop-shadow-lg text-white">
              Capture Your <br /> Journeys
            </h2>
            <p className="mt-4 text-[15px] pr-6 leading-6 drop-shadow text-cyan-200">
              Record your travel experiences and memories in your personal travel journal.
            </p>
          </div>
        </div>

        {/* RIGHT: Login Form */}
        <div className="w-1/2 bg-white p-16 flex flex-col justify-center">
          <form onSubmit={handleLogin} className="w-full">
            <h4 className="text-3xl font-semibold mb-7 text-gray-800">Welcome Back</h4>

            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <PasswordInput
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 mt-6 bg-primary text-white font-semibold rounded-md hover:bg-cyan-600 transition duration-200"
            >
              LOGIN
            </button>

            <p className="text-sm text-slate-500 text-center my-6">Or</p>

            <button
              type="button"
              className="w-full py-3 border border-primary text-primary rounded-md font-semibold hover:bg-primary hover:text-white transition duration-200"
              onClick={() => navigate("/signup")}
            >
              CREATE ACCOUNT
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
