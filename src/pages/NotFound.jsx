import React from 'react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-yellow-50 p-6">
      <i className="ri-emotion-unhappy-line text-primary text-9xl mb-4 animate-bounce"></i>
      <h1 className="text-9xl font-extrabold text-primary">404</h1>
      <p className="text-2xl mt-4 font-semibold text-gray-700">
        Oops! Recipe Not Found.
      </p>
      <p className="text-gray-600 mt-2 max-w-md text-center">
        Sorry, the delicious recipe you’re looking for does not exist.
      </p>
      <button
        onClick={() => window.history.back()}
        className="mt-6 px-6 py-2 bg-primary hover:bg-yellow-500 text-white rounded-lg shadow"
      >
        Go Back
      </button>
    </div>
  );
};

export default NotFound;
