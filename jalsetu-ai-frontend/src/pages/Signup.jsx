// src/pages/Signup.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Signup() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signup(formData.name, formData.email, formData.password);
    
    if (result.success) {
      navigate('/chat'); // Redirect to chat page after successful signup
    } else {
      setError(result.message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-blue-400/40 shadow-2xl">
        <div className="px-8 py-10 md:px-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-center">Create Account</h2>
          <p className="text-center text-gray-300 mt-3">Join JalSetu AI to get started.</p>

          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500/40 rounded-lg text-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="mt-8">
            <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-200">Full Name</label>
            <input 
              id="name" 
              name="name" 
              type="text" 
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              required
              className="block w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400" 
            />
          </div>
          <div className="mt-6">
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
              minLength={6}
              className="block w-full px-4 py-3 rounded-lg bg-black/30 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400" 
            />
            <p className="mt-1 text-xs text-gray-400">Password must be at least 6 characters long</p>
          </div>

          <div className="mt-8">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full px-4 py-3 tracking-wide text-white bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg hover:from-blue-700 hover:to-cyan-700 focus:outline-none focus:ring-4 focus:ring-blue-400 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </div>
        </div>

        <div className="px-8 py-4 bg-blue-500/10 border-t border-blue-400/20">
          <div className="text-sm text-blue-200 text-center">
            Already have an account? <Link to="/login" className="font-medium underline">Log in</Link>
          </div>
        </div>
      </form>
    </div>
  );
}
