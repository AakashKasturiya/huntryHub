import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';

// Fallback UI component
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="p-8 text-center">
      <h2 className="text-2xl text-red-700 font-bold mb-4">Something went wrong.</h2>
      <pre className="text-sm text-gray-600">{error.message}</pre>
      <button
        onClick={resetErrorBoundary}
        className="mt-4 px-4 py-2 bg-primary text-white rounded"
      >
        Try again
      </button>
    </div>
  );
}

// Wrap your app or component with this
function AppWithErrorBoundary({ children }) {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset any state if needed when user clicks try again
        // For example, reset Redux or context state here.
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

export default AppWithErrorBoundary;
