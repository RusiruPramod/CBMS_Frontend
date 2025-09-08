import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api/authService';
// import { login } from '../services/api/authService'; // Named import for loginUser

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Added loading state

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    setIsLoading(true); // Set loading state

    try {
      const data = await login({ email: username, password });
      localStorage.setItem('token', data.token); // Store token
      navigate('/dashboard'); // Redirect to dashboard
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false); // Reset loading state
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        <h2 className="text-3xl font-bold mb-2 text-gray-800 text-center">Welcome Back</h2>
        <p className="text-center text-gray-600 mb-6">Sign in to your account</p>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
              disabled={isLoading} // Disable input during loading
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              required
              disabled={isLoading} // Disable input during loading
            />
          </div>

       {error && (
  <div
    className="bg-red-50 border border-red-300 text-red-700 px-4 py-2 rounded-lg text-sm text-center"
    role="alert"
  >
    Invalid username or password. Please try again.
  </div>
)}


          <button
            type="submit"
            className={`w-full py-3 rounded-xl bg-blue-500 text-white font-semibold shadow-md transition ${
              isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-600'
            }`}
            disabled={isLoading} // Disable button during loading
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </p>
        <p className="text-center text-xs text-gray-400 mt-1">
          Demo credentials: Any username and password
        </p>
      </div>
    </div>
  );
};

export default Login;