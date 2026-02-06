import React, { useState } from "react";

const Login = () => {
  const [loginmode, setLoginMode] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-400">

      <div className="w-[430px] bg-white p-8 rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-center">
          {loginmode ? "Login" : "Sign Up"}
        </h2>

        {/* Toggle */}
        <div className="relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden">
          <button
            onClick={() => setLoginMode(true)}
            className={`w-1/2 text-lg font-medium z-10 transition-colors ${
              loginmode ? "text-white" : "text-gray-700"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setLoginMode(false)}
            className={`w-1/2 text-lg font-medium z-10 transition-colors ${
              loginmode ? "text-gray-700" : "text-white"
            }`}
          >
            Sign Up
          </button>

          <div
            className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-300 ${
              loginmode ? "left-0" : "left-1/2"
            }`}
          />
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4">
          {!loginmode && (
            <input
              type="text"
              placeholder="Full Name"
              className="input"
            />
          )}

          <input
            type="email"
            placeholder="Email address"
            className="input"
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
          />

          {!loginmode && (
            <input
              type="password"
              placeholder="Confirm Password"
              className="input"
            />
          )}

          {loginmode && (
            <p className="text-sm text-blue-600 cursor-pointer text-right">
              Forgot password?
            </p>
          )}

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            {loginmode ? "Login" : "Create Account"}
          </button>

          <p className="text-center text-sm text-gray-600">
            {loginmode ? "Don't have an account? " : "Already have an account? "}
            <span
              onClick={() => setLoginMode(!loginmode)}
              className="text-blue-600 cursor-pointer font-medium"
            >
              {loginmode ? "Sign Up" : "Login"}
            </span>
          </p>
        </form>
      </div>

      {/* Tailwind reusable input style */}
      <style>
        {`
          .input {
            padding: 0.75rem;
            border: 1px solid #d1d5db;
            border-radius: 0.5rem;
            outline: none;
            transition: all 0.2s;
          }
          .input:focus {
            border-color: #2563eb;
            box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.3);
          }
        `}
      </style>
    </div>
  );
};

export default Login;
