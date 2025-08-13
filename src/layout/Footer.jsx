import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import { Link } from 'react-router-dom';

export const Footer = () => {
  // Footer form state
  const [emailFooter, setEmailFooter] = useState('');
  const [errorFooter, setErrorFooter] = useState('');

  // Modal form state
  const [emailModal, setEmailModal] = useState('');
  const [errorModal, setErrorModal] = useState('');

  // Modal visibility
  const [showModal, setShowModal] = useState(false);

  const validateEmail = (email) => /^[\w.-]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);

  const toastSuccess = (email) =>
    Swal.fire({
      icon: 'success',
      title: 'Subscribed!',
      html: `Thank you for subscribing with <strong>${email}</strong>!`,
      toast: true,
      position: 'top-end',
      timer: 2000,
      showConfirmButton: false,
    });

  // Close modal with ESC
  useEffect(() => {
    const onEsc = (e) => e.key === 'Escape' && setShowModal(false);
    if (showModal) document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [showModal]);

  // Footer submit
  const handleSubmitFooter = (e) => {
    e.preventDefault();
    if (!emailFooter) return setErrorFooter('Email is required');
    if (!validateEmail(emailFooter)) return setErrorFooter('Please enter a valid email');

    setErrorFooter('');
    toastSuccess(emailFooter);
    setEmailFooter('');
  };

  // Modal submit
  const handleSubmitModal = (e) => {
    e.preventDefault();
    if (!emailModal) return setErrorModal('Email is required');
    if (!validateEmail(emailModal)) return setErrorModal('Please enter a valid email');

    setErrorModal('');
    setShowModal(false);
    toastSuccess(emailModal);
    setEmailModal('');
  };

  return (
    <>
      <footer className="bg-gray-800 text-white pt-12 pb-6">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div>
              <a href="#" className="text-2xl font-['Pacifico'] text-white mb-4 inline-block">
                <i className="ri-restaurant-2-line"></i> HuntryHub
              </a>
              <p className="text-gray-400 mb-6">
                Discover, create, and share delicious recipes from around the world. Join our community of food enthusiasts today.
              </p>
              <div className="flex space-x-4">
             
                <a href="https://www.instagram.com/aakashkasturiya/" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                  <i className="ri-instagram-line"></i>
                </a>

                <a href="https://www.youtube.com/@aakashkasturiyavlogs" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                  <i className="ri-youtube-line"></i>
                </a>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Explore</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
                <li><Link to="/meal-type" className="text-gray-400 hover:text-white transition">Meal Type</Link></li>
                <li><Link to="/latest-recipes" className="text-gray-400 hover:text-white transition">Latest Recipes</Link></li>
              </ul>
            </div>

            {/* Community */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Community</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => {
                      setEmailModal('');
                      setErrorModal('');
                      setShowModal(true);
                    }}
                    className="text-gray-400 hover:text-white transition"
                  >
                    Subscribe
                  </button>
                </li>
                <li><Link to="/contact" className="text-gray-400 hover:text-white transition">Contact</Link></li>
              </ul>
            </div>

            {/* Footer inline subscribe */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
              <p className="text-gray-400 mb-4">Get weekly recipe inspiration and cooking tips delivered to your inbox.</p>
              <form className="mb-1" onSubmit={handleSubmitFooter} noValidate>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Your email address"
                    value={emailFooter}
                    onChange={(e) => setEmailFooter(e.target.value)}
                    className={`bg-gray-700 text-white px-4 py-2 rounded-l-lg w-full focus:outline-none focus:ring-2 focus:ring-primary text-sm ${
                      errorFooter ? 'border border-red-500' : ''
                    }`}
                  />
                  <button
                    type="submit"
                    className="bg-primary text-white px-4 py-2 rounded-r-lg font-medium hover:bg-primary/90 transition whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
                {errorFooter && <p className="text-red-500 text-sm mt-1">{errorFooter}</p>}
              </form>
              <p className="text-gray-500 text-sm">By subscribing, you agree to our Privacy Policy.</p>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-500 text-sm mb-4 md:mb-0">© 2025 aakashkasturiya. All rights reserved.</p>
              <div className="flex items-center space-x-6">
                <Link to="/privacy-policy" className="text-gray-500 hover:text-white text-sm transition">Privacy Policy</Link>
                <Link to="/terms-of-service" className="text-gray-500 hover:text-white text-sm transition">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center px-4 z-50"
          onClick={(e) => e.target === e.currentTarget && setShowModal(false)} // click outside to close
        >
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              ✕
            </button>
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">Subscribe to our Newsletter</h3>
            <form onSubmit={handleSubmitModal} noValidate>
              <input
                type="email"
                value={emailModal}
                onChange={(e) => setEmailModal(e.target.value)}
                placeholder="Enter your email"
                className={`w-full border ${errorModal ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary`}
              />
              {errorModal && <p className="text-red-500 text-sm mt-1">{errorModal}</p>}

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
