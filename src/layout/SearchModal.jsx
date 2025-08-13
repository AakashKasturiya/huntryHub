import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setModalOpen } from '../app/slices/searchSlice';
import { Link } from 'react-router-dom';

export const SearchModal = () => {
  const dispatch = useDispatch();
  const { results, status, isModalOpen, query } = useSelector((state) => state.search);

  if (!isModalOpen) return null;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating - fullStars >= 0.5;
    const totalStars = 5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="ri-star-fill text-sm"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="ri-star-half-line text-sm"></i>);
    }

    while (stars.length < totalStars) {
      stars.push(<i key={`empty-${stars.length}`} className="ri-star-line text-sm"></i>);
    }

    return stars;
  };

  const renderSkeletons = () => {
    return Array(6).fill(0).map((_, i) => (
      <div key={i} className="bg-gray-100 animate-pulse rounded-lg p-4">
        <div className="w-full h-32 bg-gray-300 rounded mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-full"></div>
      </div>
    ));
  };

  return (
    <>
    <div id="overlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-all duration-300 visible opacity-100"></div>
    
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white shadow-2xl rounded-t-2xl transition-all"
         style={{ height: '70vh' }}>
      <div className="p-4 border-b flex justify-between items-center">
        <h2 className="font-semibold">Search results for: "{query}"</h2>
        <button onClick={() => dispatch(setModalOpen(false))}>
          <i className="ri-close-line text-2xl text-gray-500 hover:text-gray-800"></i>
        </button>
      </div>

      {/* Scrollable content inside only */}
      <div className="p-4 overflow-y-auto h-[calc(70vh-64px)]">
        {status === 'loading' && (
          <div className="">
            {renderSkeletons()}
          </div>
        )}

        {status === 'failed' && <p className="text-red-500">Failed to load results.</p>}

        {status === 'succeeded' && results.length === 0 && (
          <p className="text-gray-500">No recipes found.</p>
        )}

        {status === 'succeeded' && results.length > 0 && (
          <div className="">
            {results.map((recipe) => (
              

                <div key={recipe.id} class="bg-white border border-gray-100 overflow-hidden">
                        <div class="flex h-40">
                            <div class="w-[20%]">
                                <img src={recipe.image} alt={recipe.name} class="w-full h-full object-cover object-top" />
                            </div>
                            <div class="w-[80%] p-4 flex flex-col justify-between">
                                <div>
                                  <div className='flex items-center justify-between mb-4'>
                                    <h3 class="font-semibold text-gray-900">{recipe.name}</h3>
                                                                                 <span className={`${
                                                  recipe.difficulty === 'Easy'
                                                    ? 'bg-green-100 text-green-800'
                                                    : recipe.difficulty === 'Medium'
                                                    ? 'bg-yellow-100 text-yellow-800'
                                                    : 'bg-red-100 text-red-800'
                                                } px-2 py-1 rounded-full text-xs`}>
                                                {recipe.difficulty}
                                              </span>
                                    </div>          
                                    <p class="text-sm text-gray-600 mb-3 line-clamp-2">{recipe.instructions?.slice(0, 20)}...</p>
                                </div>
                                <div class="flex items-center justify-between">
                                    <div class="flex items-center space-x-1">
                                          <div className="flex items-center">
                                               <div className="flex text-yellow-400">
                                                 {renderStars(recipe.rating)}
                                               </div>
                                               <span className="text-sm text-gray-500 ml-2">
                                                 {recipe.rating} ({recipe.reviewCount})
                                               </span>
                                             </div>
                                    
                                         </div>
                                  <Link to={`/recipes/${recipe.id}`}
                onClick={() => dispatch(setModalOpen(false))}
               class="px-3 py-1 bg-primary text-white text-xs rounded-button hover:bg-opacity-90 transition-colors whitespace-nowrap">View Recipe</Link>
                                </div>
                            </div>
                        </div>
                    </div>
        
            ))}
          </div>
        )}
      </div>
    </div>
    </>
  );
};
