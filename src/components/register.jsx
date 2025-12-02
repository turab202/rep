import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  User, Mail, Lock, Briefcase, Users, Sparkles, ArrowRight, 
  MessageSquare, Github, Linkedin, Globe, ChevronDown, Star, Target
} from 'lucide-react'

// Define fields and roles
const fields = ['Technology', 'Design', 'Marketing', 'Business', 'Science', 'Healthcare', 'Education', 'Finance']
const roles = ['Student', 'Professional', 'Entrepreneur', 'Researcher']

// API configuration
const API_URL = 'http://localhost:5000/api'; // Update this with your backend URL

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    field: '',
    role: '',
    interests: [],
    telegram: '',
    github: '',
    linkedin: '',
    website: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showInterestsDropdown, setShowInterestsDropdown] = useState(false)
  const [accountType, setAccountType] = useState('') // 'mentor' or 'mentee'
  
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSocialChange = (platform, value) => {
    setFormData(prev => ({
      ...prev,
      [platform]: value
    }))
  }

  const handleInterestSelect = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate required fields
    if (!formData.telegram.trim()) {
      setError('Telegram username is required')
      return
    }
    
    // Validate account type is selected
    if (!accountType) {
      setError('Please select an account type (Mentor or Mentee)')
      return
    }

    // Validate interests (at least 2 required based on backend)
    if (formData.interests.length < 2) {
      setError('Please select at least 2 interests')
      return
    }

    // Validate password strength (based on backend regex)
    const strongPasswordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!strongPasswordPattern.test(formData.password)) {
      setError('Password must include uppercase, lowercase, number, special character and be at least 8 characters long.')
      return
    }
    
    // Map accountType to mentorship_role for backend
    const mentorship_role = accountType === 'mentor' ? 'mentor' : 'mentee';

    // Prepare data for API matching your backend structure
    const submissionData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      password: formData.password,
      field: formData.field || null,
      role: formData.role || null,
      mentorship_role: mentorship_role,
      interests: formData.interests,
      telegram: formData.telegram.trim(),
      social_media: {
        github: formData.github || '',
        linkedin: formData.linkedin || '',
        website: formData.website || ''
      }
    };
    
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submissionData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed');
      }

      // Registration successful
      console.log('Registration successful:', data);
      
      // Store token if returned
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      // Navigate to dashboard or login page
      navigate('/dashboard');
      
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.message || 'An error occurred during registration. Please try again.');
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFEEDD] via-[#FFD4E3] to-[#E6D6FF] flex items-center justify-center p-4">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-[#FFD4E3] rounded-full filter blur-xl animate-blob opacity-70"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-[#E6D6FF] rounded-full filter blur-xl animate-blob animation-delay-2000 opacity-70"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-[#FFEEDD] rounded-full filter blur-xl animate-blob animation-delay-4000 opacity-70"></div>
      </div>

      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Main Card - Lighter background */}
        <div className="bg-gradient-to-br from-white to-[#FFF9F5] rounded-3xl shadow-2xl overflow-hidden border border-white/50 backdrop-blur-sm">
          <div className="grid grid-cols-1 xl:grid-cols-2 min-h-[900px]">
            {/* Left Side - Form */}
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-[#FFF9F5]">
              {/* Header */}
              <div className="text-center xl:text-left mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] rounded-2xl mb-6 shadow-lg">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] bg-clip-text text-transparent">
                  Join Our Community
                </h2>
                <p className="text-[#6B5B5A] mt-3 text-lg font-semibold">Start your journey with us today</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-100 border-2 border-red-300 text-[#B71C1C] px-4 py-3 rounded-xl mb-6 flex items-center">
                  <div className="w-3 h-3 bg-[#B71C1C] rounded-full mr-3"></div>
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-[#6B5B5A]" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                      placeholder="Full Name"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-[#6B5B5A]" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                      placeholder="Email Address"
                    />
                  </div>

                  {/* Password Field - REMOVED DUPLICATE "Required" */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-[#6B5B5A]" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                      placeholder="Password (Min 8 chars with uppercase, lowercase, number, special char)"
                    />
                    {/* REMOVED: <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-red-500 font-bold">Required</span> */}
                  </div>

                  {/* Field Selection */}
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Briefcase className="h-5 w-5 text-[#6B5B5A]" />
                    </div>
                    <select
                      id="field"
                      name="field"
                      required
                      value={formData.field}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white appearance-none text-[#3E2E2D] font-semibold shadow-sm"
                    >
                      <option value="" className="text-[#6B5B5A]">Select Field</option>
                      {fields.map(field => (
                        <option key={field} value={field} className="text-[#3E2E2D]">{field}</option>
                      ))}
                    </select>
                  </div>

                  {/* Social Media Section */}
                  <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-lg font-bold text-[#3E2E2D] mb-2">Social Media Accounts</h3>
                    
                    {/* Telegram (Required) */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MessageSquare className="h-5 w-5 text-[#6B5B5A]" />
                      </div>
                      <input
                        type="text"
                        required
                        value={formData.telegram}
                        onChange={(e) => handleSocialChange('telegram', e.target.value)}
                        className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                        placeholder="Telegram Username *"
                      />
                      <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-red-500 font-bold">Required</span>
                    </div>

                    {/* GitHub (Optional) */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Github className="h-5 w-5 text-[#6B5B5A]" />
                      </div>
                      <input
                        type="text"
                        value={formData.github}
                        onChange={(e) => handleSocialChange('github', e.target.value)}
                        className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                        placeholder="GitHub Username (Optional)"
                      />
                    </div>

                    {/* LinkedIn (Optional) */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Linkedin className="h-5 w-5 text-[#6B5B5A]" />
                      </div>
                      <input
                        type="text"
                        value={formData.linkedin}
                        onChange={(e) => handleSocialChange('linkedin', e.target.value)}
                        className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                        placeholder="LinkedIn Profile URL (Optional)"
                      />
                    </div>

                    {/* Website/Portfolio (Optional) */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Globe className="h-5 w-5 text-[#6B5B5A]" />
                      </div>
                      <input
                        type="text"
                        value={formData.website}
                        onChange={(e) => handleSocialChange('website', e.target.value)}
                        className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white placeholder:text-[#6B5B5A] text-[#3E2E2D] font-semibold shadow-sm"
                        placeholder="Website/Portfolio URL (Optional)"
                      />
                    </div>
                  </div>

                  {/* Role Selection */}
                  <div className="lg:col-span-2 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Users className="h-5 w-5 text-[#6B5B5A]" />
                    </div>
                    <select
                      id="role"
                      name="role"
                      required
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#9D7BFF] focus:border-[#9D7BFF] transition-all duration-200 bg-white appearance-none text-[#3E2E2D] font-semibold shadow-sm"
                    >
                      <option value="" className="text-[#6B5B5A]">Select Your Role</option>
                      {roles.map(role => (
                        <option key={role} value={role} className="text-[#3E2E2D]">{role}</option>
                      ))}
                    </select>
                  </div>

                  {/* Areas of Interest Dropdown */}
                  <div className="lg:col-span-2 relative">
                    <label className="block text-lg font-bold text-[#3E2E2D] mb-4">
                      Areas of Interest (Select at least 2)
                    </label>
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setShowInterestsDropdown(!showInterestsDropdown)}
                        className="w-full flex items-center justify-between px-4 py-4 border-2 border-gray-300 rounded-xl bg-white text-[#3E2E2D] font-semibold hover:border-[#9D7BFF] transition-all duration-200 shadow-sm"
                      >
                        <span>
                          {formData.interests.length > 0 
                            ? `${formData.interests.length} selected` 
                            : 'Select areas of interest'
                          }
                        </span>
                        <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${showInterestsDropdown ? 'transform rotate-180' : ''}`} />
                      </button>
                      
                      {showInterestsDropdown && (
                        <div className="absolute z-10 mt-2 w-full bg-white border-2 border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                          <div className="p-2 space-y-1">
                            {fields.map(field => (
                              <label 
                                key={field} 
                                className="flex items-center space-x-3 cursor-pointer p-3 hover:bg-gray-50 rounded-lg transition-all duration-200"
                              >
                                <input
                                  type="checkbox"
                                  checked={formData.interests.includes(field)}
                                  onChange={() => handleInterestSelect(field)}
                                  className="rounded border-2 border-gray-400 text-[#9D7BFF] focus:ring-[#9D7BFF] w-5 h-5 flex-shrink-0"
                                />
                                <span className="text-base font-semibold text-[#3E2E2D]">{field}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Selected Interests Display */}
                    {formData.interests.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {formData.interests.map(interest => (
                          <span 
                            key={interest}
                            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-[#F0E6FF] to-[#FFE6F1] text-[#3E2E2D] border border-[#9D7BFF] shadow-sm"
                          >
                            {interest}
                            <button
                              type="button"
                              onClick={() => handleInterestSelect(interest)}
                              className="ml-2 text-[#FF8A8A] hover:text-[#FF6B6B]"
                            >
                              ×
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    {formData.interests.length > 0 && formData.interests.length < 2 && (
                      <p className="mt-2 text-sm text-red-500">
                        Please select at least {2 - formData.interests.length} more interest(s)
                      </p>
                    )}
                  </div>
                </div>

                {/* Account Type Selection - Beautiful Buttons */}
                <div className="mt-8">
                  <label className="block text-lg font-bold text-[#3E2E2D] mb-6 text-center">
                    Choose Your Journey Path
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Create as Mentor Button */}
                    <button
                      type="button"
                      onClick={() => setAccountType('mentor')}
                      className={`w-full p-6 rounded-2xl border-3 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl shadow-lg ${
                        accountType === 'mentor'
                          ? 'border-[#9D7BFF] bg-gradient-to-br from-[#9D7BFF]/10 via-[#9D7BFF]/5 to-transparent shadow-[#9D7BFF]/20'
                          : 'border-gray-300/50 bg-gradient-to-br from-white to-gray-50 hover:border-[#9D7BFF]/50'
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                          accountType === 'mentor'
                            ? 'bg-gradient-to-br from-[#9D7BFF] to-[#7B5FFF] shadow-lg'
                            : 'bg-gradient-to-br from-gray-200 to-gray-300'
                        }`}>
                          <Star className={`w-8 h-8 ${
                            accountType === 'mentor' ? 'text-white' : 'text-gray-500'
                          }`} />
                        </div>
                        <h3 className={`text-2xl font-bold mb-2 ${
                          accountType === 'mentor'
                            ? 'bg-gradient-to-r from-[#9D7BFF] to-[#7B5FFF] bg-clip-text text-transparent'
                            : 'text-gray-600'
                        }`}>
                          Become a Mentor
                        </h3>
                        <p className="text-gray-600 text-center text-sm mb-4">
                          Share your expertise and guide others
                        </p>
                        <div className={`text-lg font-semibold px-4 py-2 rounded-full ${
                          accountType === 'mentor'
                            ? 'bg-gradient-to-r from-[#9D7BFF] to-[#7B5FFF] text-white shadow-md'
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {accountType === 'mentor' ? '✓ Selected' : 'Select'}
                        </div>
                      </div>
                    </button>

                    {/* Create as Mentee Button */}
                    <button
                      type="button"
                      onClick={() => setAccountType('mentee')}
                      className={`w-full p-6 rounded-2xl border-3 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl shadow-lg ${
                        accountType === 'mentee'
                          ? 'border-[#FF8A8A] bg-gradient-to-br from-[#FF8A8A]/10 via-[#FF8A8A]/5 to-transparent shadow-[#FF8A8A]/20'
                          : 'border-gray-300/50 bg-gradient-to-br from-white to-gray-50 hover:border-[#FF8A8A]/50'
                      }`}
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
                          accountType === 'mentee'
                            ? 'bg-gradient-to-br from-[#FF8A8A] to-[#FF6B6B] shadow-lg'
                            : 'bg-gradient-to-br from-gray-200 to-gray-300'
                        }`}>
                          <Target className={`w-8 h-8 ${
                            accountType === 'mentee' ? 'text-white' : 'text-gray-500'
                          }`} />
                        </div>
                        <h3 className={`text-2xl font-bold mb-2 ${
                          accountType === 'mentee'
                            ? 'bg-gradient-to-r from-[#FF8A8A] to-[#FF6B6B] bg-clip-text text-transparent'
                            : 'text-gray-600'
                        }`}>
                          Become a Mentee
                        </h3>
                        <p className="text-gray-600 text-center text-sm mb-4">
                          Learn and grow with expert guidance
                        </p>
                        <div className={`text-lg font-semibold px-4 py-2 rounded-full ${
                          accountType === 'mentee'
                            ? 'bg-gradient-to-r from-[#FF8A8A] to-[#FF6B6B] text-white shadow-md'
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {accountType === 'mentee' ? '✓ Selected' : 'Select'}
                        </div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || !accountType || formData.interests.length < 2}
                  className="w-full bg-gradient-to-r from-[#FF8A8A] via-[#CD8AFF] to-[#9D7BFF] text-white py-5 px-6 rounded-xl font-bold hover:from-[#FF6B6B] hover:via-[#B06BFF] hover:to-[#8A6BFF] transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl text-lg relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  {loading ? (
                    <div className="flex items-center justify-center relative z-10">
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                      {accountType === 'mentor' ? 'Creating Mentor Account...' : 'Creating Mentee Account...'}
                    </div>
                  ) : (
                    <div className="flex items-center justify-center relative z-10">
                      <span className="text-xl">
                        {accountType === 'mentor' ? '🚀 Launch as Mentor' : '🎯 Start as Mentee'}
                      </span>
                      <ArrowRight className="w-5 h-5 ml-3" />
                    </div>
                  )}
                </button>
              </form>

              {/* Login Link */}
              <div className="mt-8 pt-6 border-t-2 border-gray-300/50">
                <p className="text-center text-[#6B5B5A] text-lg font-semibold">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-[#FF8A8A] font-bold hover:text-[#FF6B6B] transition-colors duration-200"
                  >
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>

            {/* Right Side - Illustration/Info */}
            <div className="p-8 lg:p-12 xl:p-16 flex flex-col justify-center bg-gradient-to-br from-white to-[#FFF9F5]">
              <div className="text-center xl:text-left">
                <div className="w-32 h-32 bg-gradient-to-br from-[#FFEEDD] to-[#FFD4E3] rounded-3xl flex items-center justify-center mx-auto xl:mx-0 mb-8 shadow-lg">
                  <Users className="w-16 h-16 text-[#9D7BFF]" />
                </div>
                <h3 className="text-4xl font-bold mb-6 bg-gradient-to-r from-[#FF8A8A] to-[#9D7BFF] bg-clip-text text-transparent">
                  Join Thousands of Innovators
                </h3>
                <p className="text-[#6B5B5A] leading-relaxed mb-8 text-lg">
                  Connect with like-minded professionals, share knowledge, and grow together in your career journey. 
                  Access exclusive resources and build meaningful connections.
                </p>
                <div className="space-y-4 text-left">
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#9D7BFF] to-[#7B5FFF] rounded-lg flex items-center justify-center shadow-md">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Access Exclusive Resources</h4>
                      <p className="text-[#6B5B5A]">Premium content and learning materials</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#FF8A8A] to-[#FF6B6B] rounded-lg flex items-center justify-center shadow-md">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Connect with Experts</h4>
                      <p className="text-[#6B5B5A]">Learn from industry leaders</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-[#FFEEDD] to-[#FFD4E3] rounded-xl hover:shadow-lg transition-all duration-300 border border-white">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#9D7BFF] to-[#7B5FFF] rounded-lg flex items-center justify-center shadow-md">
                      <Briefcase className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-[#3E2E2D]">Join Specialized Communities</h4>
                      <p className="text-[#6B5B5A]">Network with professionals in your field</p>
                    </div>
                  </div>
                </div>

                {/* Account Type Info */}
                <div className="mt-8 space-y-4">
                  <div className="p-6 rounded-xl bg-gradient-to-r from-[#9D7BFF]/10 to-transparent border border-[#9D7BFF]/30">
                    <h4 className="font-bold text-lg text-[#7B5FFF] mb-2 flex items-center">
                      <Star className="w-5 h-5 mr-2" /> Mentor Benefits
                    </h4>
                    <ul className="text-[#6B5B5A] space-y-2">
                      <li className="flex items-start">
                        <span className="text-[#9D7BFF] mr-2">✓</span>
                        Build your professional reputation
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9D7BFF] mr-2">✓</span>
                        Access exclusive networking events
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#9D7BFF] mr-2">✓</span>
                        Earn recognition and rewards
                      </li>
                    </ul>
                  </div>
                  <div className="p-6 rounded-xl bg-gradient-to-r from-[#FF8A8A]/10 to-transparent border border-[#FF8A8A]/30">
                    <h4 className="font-bold text-lg text-[#FF6B6B] mb-2 flex items-center">
                      <Target className="w-5 h-5 mr-2" /> Mentee Benefits
                    </h4>
                    <ul className="text-[#6B5B5A] space-y-2">
                      <li className="flex items-start">
                        <span className="text-[#FF8A8A] mr-2">✓</span>
                        Personalized learning paths
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF8A8A] mr-2">✓</span>
                        Career guidance and support
                      </li>
                      <li className="flex items-start">
                        <span className="text-[#FF8A8A] mr-2">✓</span>
                        Job and internship opportunities
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom animations */}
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