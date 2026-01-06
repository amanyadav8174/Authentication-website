import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import BackButton from '../components/BackButton';
import { useAuth } from '../contexts/AuthContext';
import { Camera } from 'lucide-react';

function AccountSettings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) {
    return null;
  }

  const initials = user.fullName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <BackButton />
        <Card>
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>

            <div className="flex items-start gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                  {initials}
                </div>
                <button
                  className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-2 text-white hover:bg-purple-700 transition-colors"
                  aria-label="Edit profile picture"
                >
                  <Camera size={16} />
                </button>
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">{user.fullName}</h2>
                <p className="text-gray-600">{user.email}</p>
              </div>
            </div>

            <div className="border-t pt-4">
              <p className="text-gray-700 leading-relaxed">
                Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
                Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
              </p>
            </div>

            {user.companyName && (
              <div className="border-t pt-4">
                <p className="text-sm text-gray-500">Company</p>
                <p className="text-gray-900 font-medium">{user.companyName}</p>
              </div>
            )}

            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Phone</p>
              <p className="text-gray-900 font-medium">{user.phone}</p>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-gray-500">Account Type</p>
              <p className="text-gray-900 font-medium">
                {user.isAgency ? 'Agency' : 'Individual'}
              </p>
            </div>

            <button
              onClick={handleLogout}
              className="w-full mt-4 py-3 px-6 rounded-lg font-medium transition-all duration-200 bg-red-100 text-red-700 hover:bg-red-200"
            >
              Logout
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default AccountSettings;
