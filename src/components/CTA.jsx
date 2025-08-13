import React, { useState } from "react";
import Swal from "sweetalert2";

export const CTA = () => {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    setError("");
    setShowModal(false);
    setEmail("");

    Swal.fire({
      icon: "success",
      title: "Subscribed Successfully!",
      text: "Thank you for joining our community ❤️",
      confirmButtonColor: "#3085d6",
    });
  };

  return (
    <>
      {/* CTA Section */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Share Your Culinary Creations
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Join our community of food enthusiasts and share your favorite
              recipes with the world. Get feedback, save your favorites, and
              discover new culinary inspirations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => setShowModal(true)}
                className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition whitespace-nowrap !rounded-button"
              >
                Subscribe Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4 z-50">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setShowModal(false)}
            >
              ✕
            </button>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Subscribe to our Newsletter
            </h3>
            <form onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`w-full border ${
                  error ? "border-red-500" : "border-gray-300"
                } rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {error && (
                <p className="text-red-500 text-sm mt-1">{error}</p>
              )}

              <button
                type="submit"
                className="w-full bg-primary text-white py-2 mt-4 rounded-lg hover:bg-primary/90 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
