import React, { useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setQuery, fetchSearchResults, setModalOpen } from '../app/slices/searchSlice';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';
import profile from "../assets/profile/profile.png"
import { removeRecipe } from '../app/slices/savedRecipesSlice';
import { NavLink, replace, useNavigate } from 'react-router-dom';

export const Header = () => {
  const [input, setInput] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  const dispatch = useDispatch();
  const savedRecipes = useSelector((state) => state.savedRecipes.items);
  const savedCount = savedRecipes.length;

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' && input.trim()) {
        dispatch(setQuery(input));
        dispatch(fetchSearchResults(input));
        dispatch(setModalOpen(true));
      }
    },
    [dispatch, input]
  );

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Meal Type', path: '/meal-type' },
    { label: 'Latest Recipes', path: '/latest-recipes' },
  ];

      const navigate = useNavigate();
  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <div className="flex items-center">
              <NavLink to="/" className="text-2xl font-['Pacifico'] text-primary">
                <i className="ri-restaurant-2-line"></i> HuntryHub
              </NavLink>
           
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `font-medium transition ${
                      isActive ? 'text-primary' : 'text-gray-800 hover:text-primary'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Desktop Search */}
            <div className="relative hidden md:block">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search recipes..."
                className="pl-10 pr-4 py-2 w-64 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white text-sm"
              />
              <div className="absolute left-3 top-1.5 text-gray-500">
                <i className="ri-search-line"></i>
              </div>
            </div>

            {/* Mobile Search Toggle */}
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-gray-700"
            >
              <i className="ri-search-line text-xl"></i>
            </button>

            {/* Saved Recipes */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-10 h-10 flex items-center justify-center text-gray-700 relative"
            >
              <i className="ri-bookmark-line text-xl"></i>
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Profile Avatar */}
            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
              <img
                src={profile}
                alt="User"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Search Input */}
      <div
        className={`md:hidden bg-white px-4 py-2 transition-all duration-300 ${
          showMobileSearch ? 'block' : 'hidden'
        }`}
        id="mobileSearch"
      >
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search recipes..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white text-sm"
          />
          <div className="absolute left-3 top-2.5 w-5 h-5 flex items-center justify-center text-gray-500">
            <i className="ri-search-line"></i>
          </div>
        </div>
      </div>

      {/* Saved Recipes Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-center items-center">
          <div className="bg-white max-w-md w-full rounded-lg p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              <i className="ri-close-line text-xl"></i>
            </button>
            <h2 className="text-lg font-semibold mb-4">Saved Recipes</h2>
            {savedCount === 0 ? (
              <p className="text-gray-600">No saved recipes.</p>
            ) : (
              <ul className="space-y-4">
                {savedRecipes.map((item) => (
                  <li key={item.id} className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <a
                        href={`/recipes/${item.id}`}
                        className="text-sm text-primary hover:underline block mb-1"
                        onClick={() => setIsModalOpen(false)}
                      >
                        View Recipe
                      </a>
                    </div>
                    <button
                      onClick={() => {
                        Swal.fire({
                          title: 'Are you sure?',
                          text: 'Do you want to remove this recipe from saved?',
                          icon: 'warning',
                          showCancelButton: true,
                          confirmButtonColor: '#d33',
                          cancelButtonColor: '#3085d6',
                          confirmButtonText: 'Yes, delete it!',
                          cancelButtonText: 'Cancel',
                        }).then((result) => {
                          if (result.isConfirmed) {
                            dispatch(removeRecipe(item.id));
                            Swal.fire({
                              icon: 'info',
                              title: 'Deleted!',
                              text: 'Recipe removed from saved list.',
                              toast: true,
                              position: 'top-end',
                              timer: 1500,
                              showConfirmButton: false,
                            });
                          }
                        });
                      }}
                      className="text-red-500 hover:text-red-700"
                      title="Delete"
                    >
                      <i className="ri-delete-bin-line text-lg"></i>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
};
