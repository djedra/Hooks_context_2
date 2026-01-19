import { Suspense } from 'react';
import DataComponent from './components/DataComponent';
import ErrorComponent from './components/ErrorComponent';
import LoadingComponent from './components/LoadingComponent';

export default function App() {
  return (
    <div className="app">
      <Suspense fallback={<div>Loading components...</div>}>
        <DataComponent />
        <ErrorComponent />
        <LoadingComponent />
      </Suspense>
    </div>
  );
}