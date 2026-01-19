import { useJsonFetch } from '../hooks/useJsonFetch';

export default function DataComponent() {
  const [data, loading, error] = useJsonFetch('http://localhost:7070/data');
  
  return (
    <div className="component">
      <h2>Data Component</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}