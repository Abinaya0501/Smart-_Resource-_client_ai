import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-white mb-4">404</h1>
        <p className="text-3xl font-bold text-white mb-4">Page Not Found</p>
        <p className="text-xl text-white mb-8">Sorry, the page you're looking for doesn't exist.</p>

        <button
          onClick={() => navigate('/dashboard')}
          className="bg-white text-green-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition text-lg"
        >
          🏠 Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default NotFoundPage;
