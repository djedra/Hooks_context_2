import { useJsonFetch } from '../hooks/useJsonFetch';

export default function ErrorComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/error');
  
  return (
    <div className="component error">
      <h2>Error Component</h2>
      {loading && <div className="loading-indicator">Loading...</div>}
      {error && (
        <div className="error-message">
          <strong>Error:</strong> {error}
          {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
      )}
    </div>
  );
}