import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ApiTest = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHello = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.get('/api/hello');
      setData(response.data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 p-6 bg-neutral-800 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-white">API Connection Test</h2>
      
      <button
        onClick={fetchHello}
        disabled={loading}
        className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-gray-600 text-white font-semibold py-2 px-4 rounded transition duration-200"
      >
        {loading ? 'Loading...' : 'Call Backend API'}
      </button>

      {loading && (
        <div className="mt-4 text-center text-neutral-300">
          Fetching data from backend...
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-900 border border-red-600 text-red-200 rounded">
          <strong>Error:</strong> {error}
        </div>
      )}

      {data && (
        <div className="mt-4 p-3 bg-green-900 border border-green-600 text-green-200 rounded">
          <h3 className="font-semibold mb-2">Response from Backend:</h3>
          <pre className="text-sm whitespace-pre-wrap">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ApiTest;
