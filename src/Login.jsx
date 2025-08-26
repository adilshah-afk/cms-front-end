import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  document.title = "Login";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:3000/login",
        { username, password },
        { withCredentials: true }
      );
      window.location.href = "/admin";
    } catch (err) {
      setLoginError("Invalid username or password.", err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-xs">
        <h1 className="text-xl font-medium text-center mb-4">Login</h1>

        {loginError && (
          <div className="mb-4 text-sm text-red-600 text-center bg-red-100 px-4 py-2 rounded">
            {loginError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
          />
          <input
            type="submit"
            value="Login"
            className="bg-black text-white py-2 rounded-md hover:bg-gray-800 text-sm cursor-pointer"
          />
        </form>
      </div>
    </div>
  );
}

export default Login;
