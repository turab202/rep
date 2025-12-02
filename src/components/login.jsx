import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, LogIn, Eye, EyeOff, Users, Rocket, Shield, ArrowRight } from 'lucide-react'

// API configuration - Update this with your backend URL
const API_URL = 'http://localhost:5000/api'; // Direct URL, no process.env

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!email.trim()) {
      setError('Email is required')
      return
    }
    
    if (!password.trim()) {
      setError('Password is required')
      return
    }
    
    setLoading(true)
    setError('')

    try {
      console.log('Sending login request to:', `${API_URL}/login`);
      
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password
        })
      });

      console.log('Login response status:', response.status);
      
      const data = await response.json();
      console.log('Login response data:', data);

      if (!response.ok) {
        throw new Error(data.error || `Login failed with status: ${response.status}`);
      }

      // Login successful
      console.log('Login successful:', data);
      
      // Store token in localStorage
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
      }
      
      // Navigate to dashboard
      navigate('/dashboard');
      
    } catch (error) {
      console.error('Login error details:', error);
      
      // Provide user-friendly error messages
      if (error.message.includes('Failed to fetch')) {
        setError('Cannot connect to server. Please make sure the backend is running on port 5000.');
      } else if (error.message.includes('401')) {
        setError('Invalid email or password. Please try again.');
      } else {
        setError(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false)
    }
  }

  // Optional: Demo account fill (remove in production)
  const fillDemoCredentials = () => {
    setEmail('admin@example.com'); // Use a valid email that might work with your backend
    setPassword('Admin123!'); // Use a password that matches your backend requirements
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFEEDD] via-[#FFD4E3] to-[#E6D6FF] flex items-center justify-center p-4">
      {/* Background Decorations with reduced opacity */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-[#FFD4E3] rounded-full filter blur-xl animate-blob opacity-70"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-[#E6D6FF] rounded-full filter blur-xl animate-blob animation-delay-2000 opacity-70"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-[#FFEEDD] rounded-full filter blur-xl animate-blob animation-delay-4000 opacity-70"></div>
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Main Card - Lighter white background like register page */}
        <div className="bg-gradient-to-br from-white to-[#FFF9F5] rounded-3xl shadow-2xl overflow-hidden border border-white/50 backdrop-blur-sm">
          <div className="grid grid-cols-1 xl:grid-cols-2 min-h-[800px]">
            {/* Left Side - Info Section */}
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-[#FFF9F5]">
              <div className="text-center xl:text-left">
                <div className="w-32 h-32 bg-gradient-to-br from-[#FFEEDD] to-[#FFD4E3] rounded-3xl flex items-center justify-center mx-auto xl:mx-0 mb-8 shadow-lg">
                  <Rocket className="w-16 h-16 text-[#9D7BFF]" />
                </div>
                <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] bg-clip-text text-transparent">
                  Welcome Back!
                </h3>
                <p className="text-[#6B5B5A] leading-relaxed mb-8 text-lg">
                  We're thrilled to see you again. Continue your journey with thousands of innovators and professionals. 
                  Pick up right where you left off and explore new opportunities.
                </p>
                
                {/* Features List */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#9D7BFF] to-[#7B5FFF] rounded-lg flex items-center justify-center shadow-md">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Connect with Community</h4>
                      <p className="text-[#6B5B5A]">Access 10,000+ professionals worldwide</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#9D7BFF] to-[#7B5FFF] rounded-lg flex items-center justify-center shadow-md">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Secure & Private</h4>
                      <p className="text-[#6B5B5A]">Your data is always protected and encrypted</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#FF8A8A] to-[#FF6B6B] rounded-lg flex items-center justify-center shadow-md">
                      <Rocket className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Instant Access</h4>
                      <p className="text-[#6B5B5A]">Get back to your projects and connections instantly</p>
                    </div>
                  </div>
                </div>

                {/* Demo Credentials */}
                <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-[#9D7BFF]/10 to-transparent border border-[#9D7BFF]/30">
                  <p className="text-lg font-bold mb-3 flex items-center text-[#7B5FFF]">
                    <span className="mr-2">🚀</span> Quick Access - Demo Account
                  </p>
                  <div className="text-base space-y-2">
                    <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                      <span className="flex items-center text-[#6B5B5A]">
                        <Mail className="w-4 h-4 mr-2" />
                        Email:
                      </span>
                      <code className="font-mono bg-white px-3 py-1 rounded text-[#3E2E2D] shadow-sm">
                        admin@example.com
                      </code>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg">
                      <span className="flex items-center text-[#6B5B5A]">
                        <Lock className="w-4 h-4 mr-2" />
                        Password:
                      </span>
                      <code className="font-mono bg-white px-3 py-1 rounded text-[#3E2E2D] shadow-sm">
                        Admin123!
                      </code>
                    </div>
                    <button
                      onClick={fillDemoCredentials}
                      className="w-full mt-3 bg-gradient-to-r from-[#9D7BFF] to-[#7B5FFF] text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-200"
                    >
                      Fill Demo Credentials
                    </button>
                    <p className="text-xs text-[#6B5B5A] mt-2 text-center">
                      Note: You need to create a real account first or use valid credentials
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-[#FFF9F5]">
              {/* Header */}
              <div className="text-center xl:text-left mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] rounded-2xl mb-6 shadow-lg">
                  <LogIn className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] bg-clip-text text-transparent">
                  Sign In
                </h2>
                <p className="text-[#6B5B5A] mt-3 text-lg font-semibold">Access your account and continue your journey</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-100 border-2 border-red-300 text-[#B71C1C] px-4 py-3 rounded-xl mb-6 flex items-center shadow-sm">
                  <div className="w-3 h-3 bg-[#B71C1C] rounded-full mr-3"></div>
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-[#6B5B5A]" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-[#6B5B5A]" />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-12 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#6B5B5A] hover:text-[#3E2E2D] transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded border-2 border-gray-400 text-[#9D7BFF] focus:ring-[#9D7BFF] w-5 h-5"
                    />
                    <span className="text-lg text-[#6B5B5A] font-semibold">Remember me</span>
                  </label>
                  <Link
                    to="/forgot-password"
                    className="text-[#FF8A8A] font-semibold hover:text-[#FF6B6B] transition-colors duration-200"
                  >
                    Forgot password?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-[#FF8A8A] via-[#CD8AFF] to-[#9D7BFF] text-white py-5 px-6 rounded-xl font-bold hover:from-[#FF6B6B] hover:via-[#B06BFF] hover:to-[#8A6BFF] transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl text-lg relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  {loading ? (
                    <div className="flex items-center justify-center relative z-10">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      Signing In...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center relative z-10">
                      <span className="text-xl">Sign In to Your Account</span>
                      <ArrowRight className="w-5 h-5 ml-3" />
                    </div>
                  )}
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="mt-8 pt-6 border-t-2 border-gray-300/50">
                <p className="text-center text-[#6B5B5A] text-lg font-semibold">
                  New to our platform?{' '}
                  <Link
                    to="/register"
                    className="text-[#FF8A8A] font-bold hover:text-[#FF6B6B] transition-colors duration-200"
                  >
                    Create an account
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations to your CSS */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}