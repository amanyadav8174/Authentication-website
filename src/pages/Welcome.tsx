import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <Card>
        <div className="text-center space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Welcome to PopX
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </p>
          <div className="space-y-3 pt-4">
            <Button
              fullWidth
              onClick={() => navigate('/create-account')}
            >
              Create Account
            </Button>
            <Button
              fullWidth
              variant="secondary"
              onClick={() => navigate('/login')}
            >
              Already Registered? Login
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default Welcome;
