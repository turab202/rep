import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[#352b38] p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-[#f4f3f8] rounded-2xl p-8 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-[#352b38]">Dashboard</h1>
              <p className="text-[#352b38]/70 mt-2">Welcome back, {user?.name}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-[#352b38] text-white px-6 py-2 rounded-lg hover:bg-[#7e808c] transition-colors duration-200"
            >
              Logout
            </button>
          </div>
        </div>

        {/* User Info Card */}
        <div className="bg-[#f4f3f8] rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#352b38] mb-6">Profile Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-[#352b38] mb-4">Personal Details</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-[#352b38]/70">Name:</span>
                  <span className="text-[#352b38] font-medium ml-2">{user?.name}</span>
                </div>
                <div>
                  <span className="text-[#352b38]/70">Email:</span>
                  <span className="text-[#352b38] font-medium ml-2">{user?.email}</span>
                </div>
                <div>
                  <span className="text-[#352b38]/70">Role:</span>
                  <span className="text-[#352b38] font-medium ml-2">{user?.role}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#352b38] mb-4">Professional Details</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-[#352b38]/70">Field:</span>
                  <span className="text-[#352b38] font-medium ml-2">{user?.field}</span>
                </div>
                <div>
                  <span className="text-[#352b38]/70">Interests:</span>
                  <span className="text-[#352b38] font-medium ml-2">
                    {user?.interests?.join(', ') || 'None selected'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}