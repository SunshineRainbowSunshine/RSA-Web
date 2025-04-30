// /web/src/pages/portal.tsx
import React from 'react';

const PortalPage = () => {
  // Redirect to the test-scubits-ai environment
  const handleButtonClick = () => {
    window.location.href = 'http://localhost:3001';  // Update this URL as needed
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-50 shadow-lg rounded-lg mt-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome to the SCubits Web App</h1>

      {/* Go to SCubits Test Button with Green Color #669980 */}
      <button
        onClick={handleButtonClick}
        className="w-full bg-[#669980] text-white p-4 rounded-md hover:bg-[#557e67] focus:outline-none mb-4 transition duration-300 ease-in-out transform hover:scale-105"
      >
        Go to SCubits Test
      </button>
    </div>
  );
};

export default PortalPage;
