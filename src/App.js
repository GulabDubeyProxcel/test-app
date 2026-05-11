import React from 'react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
          Welcome to React
        </h1>
        <p className="text-gray-600 text-center mb-6">
          This is a basic React app with Tailwind CSS configured and ready to use.
        </p>
        <div className="space-y-4">
          <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded transition duration-200">
            Get Started
          </button>
          <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded transition duration-200">
            Learn More
          </button>
        </div>
        <hr className="my-6" />
        <p className="text-sm text-gray-500 text-center">
          Edit <code className="bg-gray-100 px-2 py-1 rounded">src/App.js</code> and save to reload.
        </p>
      </div>
    </div>
  );
}

export default App;
