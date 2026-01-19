import { useJsonFetch } from '../hooks/useJsonFetch';
import { useState, useEffect } from 'react';

export default function LoadingComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/loading');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let timer;

    if (loading) {
      timer = setInterval(() => {
        setProgress(prev => Math.min(prev + 10, 100));
      }, 500);
    } else {
      setProgress(0);
    }

    return () => {
      clearInterval(timer);
    };
  }, [loading]);

  return (
    <div className="component loading">
      <h2>Loading Component</h2>
      {loading && (
        <div className="loading-indicator">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span>Loading... {progress}%</span>
        </div>
      )}
      {error && <div className="error-message">Error: {error}</div>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}
