import { useState, useEffect } from 'react';

const mockResponses = {
  '/data': { status: 'ok', data: { message: 'Mock successful response' } },
  '/error': { status: 'error', message: 'Mock error response' },
  '/loading': new Promise(resolve => 
    setTimeout(() => resolve({ status: 'ok', data: { delayed: true } }), 3000)
  )
};

export const useJsonFetch = (url, opts) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const path = new URL(url).pathname;
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        if (import.meta.env.MODE === 'development') {
          const response = mockResponses[path];
          
          if (response instanceof Promise) {
            const data = await response;
            setData(data);
          } else if (path === '/error') {
            throw new Error('500 Internal Server Error (mocked)');
          } else {
            setData(response);
          }
        } else {
          const response = await fetch(url, opts);
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          setData(await response.json());
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, opts]);

  return [data, loading, error];
};