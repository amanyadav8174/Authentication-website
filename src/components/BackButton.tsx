import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors mb-6"
      aria-label="Go back"
    >
      <ArrowLeft size={24} />
    </button>
  );
}

export default BackButton;
