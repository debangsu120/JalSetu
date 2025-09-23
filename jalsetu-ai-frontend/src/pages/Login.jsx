// src/pages/Login.jsx
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { motion } from "framer-motion";

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/chat');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user starts typing
    setSuccess(''); // Clear success message
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(formData.email, formData.password);
    
    if (result.success) {
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => {
        navigate('/chat'); // Redirect to chat page after successful login
      }, 1000);
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  const handleDemoLogin = async () => {
    setFormData({
      email: 'demo@jalsetu.com',
      password: 'demo123'
    });
    setLoading(true);
    setError('');

    const result = await login('demo@jalsetu.com', 'demo123');
    
    if (result.success) {
      setSuccess('Demo login successful! Redirecting...');
      setTimeout(() => {
        navigate('/chat');
      }, 1000);
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]">
      <motion.form 
        onSubmit={handleSubmit} 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-blue-400/40 shadow-2xl">
        <div className="px-8 py-10 md:px-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center">Welcome Back!</h2>
          <p className="text-center text-gray-300 mt-3">We missed you, sign in to continue.</p>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-red-500/20 border border-red-500/40 rounded-lg text-red-200 text-sm"
            >
              {error}
            </motion.div>
          )}

          {success && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-green-500/20 border border-green-500/40 rounded-lg text-green-200 text-sm"
            >
              {success}
            </motion.div>
          )}

          <div className="mt-8">
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-200">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              placeholder="you@example.com" 
              value={formData.email}
              onChange={handleChange}
              required
              className="block w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400" 
            />
          </div>
          <div className="mt-6">
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-200">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              placeholder="••••••••" 
              value={formData.password}
              onChange={handleChange}
              required
              className="block w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400" 
            />
          </div>

          <div className="mt-8">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full px-4 py-3 tracking-wide text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : "Let's Go"}
            </button>
            
            <div className="mt-4 text-center">
              <span className="text-gray-400 text-sm">or</span>
            </div>
            
            <button 
              type="button"
              onClick={handleDemoLogin}
              disabled={loading}
              className="w-full mt-4 px-4 py-3 tracking-wide text-white bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg hover:from-gray-700 hover:to-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing in...' : 'Try Demo Account'}
            </button>
          </div>
        </div>

        <div className="px-8 py-4 bg-blue-500/10 border-t border-blue-400/20">
          <div className="text-sm text-blue-200 text-center">
            Don't have an account? <Link to="/signup" className="font-medium underline">Sign up</Link>
          </div>
        </div>
      </motion.form>
    </div>
  );
}
