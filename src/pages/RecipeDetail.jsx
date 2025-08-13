import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';

import { saveRecipe } from '../app/slices/savedRecipesSlice';
import { selectChefs } from '../app/slices/chefsSlice';
import {
fetchRecipeById,
resetRecipeDetail,
fetchRecipes,
} from '../app/slices/recipesSlice';

export const RecipeDetail = () => {
const [isShareModalOpen, setIsShareModalOpen] = useState(false);
const [reaction, setReaction] = useState(null);
const [isModalOpen, setIsModalOpen] = useState(false);

const { id } = useParams();
const dispatch = useDispatch();

 const chefs = useSelector(selectChefs);

const recipeDetail = useSelector((state) => state.recipes.recipeDetail);
const status = useSelector((state) => state.recipes.detailStatus);
const error = useSelector((state) => state.recipes.detailError);
const { recipes } = useSelector((state) => state.recipes);

useEffect(() => {
dispatch(fetchRecipeById(id));
dispatch(fetchRecipes());
return () => {
dispatch(resetRecipeDetail());
};
}, [dispatch, id]);

const isSaved = useSelector((state) =>
state.savedRecipes.items.some((item) => item.id === recipeDetail?.id)
);

if (status === 'loading') return <p className="text-center py-8">Loading recipe...</p>;
if (status === 'failed') return <p className="text-center text-red-500">Error: {error}</p>;
if (!recipeDetail) return <p className="text-center text-gray-500">No recipe found</p>;

const getRandomRecipes = (list, count) => {
const shuffled = [...list].sort(() => 0.5 - Math.random());
return shuffled.slice(0, count);
};

const similarRecipes = recipes?.length ? getRandomRecipes(recipes, 3) : [];
const shareUrl = window.location.href;
const shareText = `Check out this recipe: ${recipeDetail.name}`;

const handleSaveRecipe = () => {
if (!isSaved) {
dispatch(saveRecipe(recipeDetail));
Swal.fire({
icon: 'success',
title: 'Saved!',
text: 'Your recipe has been saved.',
toast: true,
position: 'top-end',
timer: 2000,
showConfirmButton: false,
});
}
};

const handleReaction = (type) => {
setReaction((prev) => (prev === type ? null : type));
};

// Calculate 2–3 days before today
const formatDate = (date) =>
date.toLocaleDateString('en-US', {
year: 'numeric',
month: 'long',
day: 'numeric',
});
const daysBefore = Math.floor(Math.random() * 2) + 2;
const publishedDate = new Date();
publishedDate.setDate(publishedDate.getDate() - daysBefore);
const formattedDate = formatDate(publishedDate);




return (
//<!-- Recipe Header -->
<div className="max-w-4xl mx-auto my-4 px-4 sm:px-6">
  <nav className="flex flex-wrap items-center gap-1 text-sm text-gray-500 mb-4">
    <Link to="/" className="hover:text-primary">Home</Link>

    {recipeDetail?.tags?.[0] && (
    <>
      <i className="ri-arrow-right-s-line"></i>
      <Link to={`/category/${encodeURIComponent(recipeDetail.tags[0])}`} className="hover:text-primary">
      {recipeDetail.tags[0]}
      </Link>
    </>
    )}

    <i className="ri-arrow-right-s-line"></i>
    <span className="text-gray-800">{recipeDetail.name}</span>
  </nav>

  {/*
  <!-- Recipe Title Section --> */}
  <div className="mb-6">
    <div className="flex tems-center gap-3 mb-3">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
        {recipeDetail.name}
      </h1>
      <button onClick={handleSaveRecipe} className={`w-10 h-10 rounded-full flex items-center justify-center transition
        ${ isSaved ? 'bg-primary text-white' : 'bg-gray-100 hover:bg-gray-200' }`}>
        <i className="ri-bookmark-line "></i>
      </button>
    </div>
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-gray-600">
      <div className="flex items-center gap-3">
        <img src={chefs[id].image} alt={chefs[id].name} className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-medium text-gray-800">{chefs[id].name}</p>
          <p className="text-xs sm:text-sm">{` ${chefs[id].position} at ${chefs[id].restaurant} `}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span>{formattedDate}</span>
        <span className='hidden sm:inline'>•</span>
        <div className="flex items-center gap-1">
          <i className="ri-star-fill text-yellow-400"></i>
          <span>{recipeDetail.rating}</span>
          <span className="text-xs">({recipeDetail.reviewCount} reviews)</span>
        </div>
      </div>
    </div>
  </div>
  {/*
  <!-- Recipe Image & Quick Info --> */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
    <div className="relative rounded-xl overflow-hidden">
      <img src={recipeDetail.image} alt={recipeDetail.name} className="w-full h-full object-cover" />
      <button onClick={()=> setIsModalOpen(true)}
        className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-lg text-gray-700
        hover:text-primary transition"
        >
        <i className="ri-fullscreen-line text-xl"></i>
      </button>

      {/* Modal */}
      {isModalOpen && (
      <div className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center px-4">
        <div className="relative w-full max-w-4xl">
          <button onClick={()=> setIsModalOpen(false)}
            className="absolute top-4 right-4 text-primary text-2xl hover:text-gray-300 z-50"
            >
            <i className="ri-close-line"></i>
          </button>
          <img src={recipeDetail.image} alt={recipeDetail.name}
            className="w-full max-h-[90vh] object-contain rounded-lg" />
        </div>
      </div>
      )}
    </div>
    <div className="bg-gray-50 rounded-xl p-0 sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium text-gray-800 mb-4">Preparation Time</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-time-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Prep Time</p>
                <p className="font-medium">{recipeDetail.cookTimeMinutes} mins</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-fire-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Cook Time</p>
                <p className="font-medium">1 hr {recipeDetail.cookTimeMinutes} mins</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-timer-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Time</p>
                <p className="font-medium">2 hrs</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-medium text-gray-800 mb-4">Additional Info</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-user-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Servings</p>
                <p className="font-medium">{recipeDetail.servings} people</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-award-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Difficulty</p>
                <p className="font-medium">{recipeDetail.difficulty}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <i className="ri-heart-line"></i>
              </div>
              <div>
                <p className="text-xs text-gray-500">Calories</p>
                <p className="font-medium">{recipeDetail.caloriesPerServing} kcal</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 my-4">
        <button onClick={()=> setIsShareModalOpen(true)} className="bg-primary text-white px-6 py-2.5 rounded-lg
          font-medium hover:bg-primary/90 transition flex items-center gap-2 whitespace-nowrap"><i
            className="ri-share-line"></i>Share Recipe</button>
        <div className="flex items-center gap-4">
          {/* Like Button */}
          <button onClick={()=> handleReaction('like')}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
            reaction === 'like' ? 'bg-blue-500' : 'bg-gray-100 hover:bg-gray-200'
            }`}
            >
            <i className={`ri-thumb-up-line ${reaction==='like' ? 'text-white' : 'text-gray-700' }`}></i>
          </button>

          {/* Dislike Button */}
          <button onClick={()=> handleReaction('dislike')}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition ${
            reaction === 'dislike' ? 'bg-red-500' : 'bg-gray-100 hover:bg-gray-200'
            }`}
            >
            <i className={`ri-thumb-down-line ${reaction==='dislike' ? 'text-white' : 'text-gray-700' }`}></i>
          </button>
        </div>
      </div>
    </div>

  </div>
  {/*
  <!-- Recipe Description --> */}
  <div className="prose max-w-none mb-12">
    <p className="text-gray-600">
      {recipeDetail.instructions?.slice(0, 180)}...
    </p>
  </div>
  {/*
  <!-- Recipe Content Tabs --> */}
  <div className="mb-12">
    <div className="border-b border-gray-200"></div>
    <div className='grid grid-cols-2'>
      {/*
      <!-- Ingredients Section --> */}
      <div className="py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-primary">Ingredients</h2>
        </div>
        <div className="space-y-6">
          <div>
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              {recipeDetail.ingredients.map((ingredient,index)=>(
              <li key={index}>
                {ingredient}
              </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {/*
      <!-- instructions Section --> */}
      <div className="py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-primary">Instructions</h2>
        </div>
        <div className="space-y-6">
          <div>
            <ul className="space-y-2 list-decimal list-inside text-gray-700">
              {recipeDetail.instructions.map((instruction,index)=>(
              <li key={index}>
                {instruction}
              </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/*
  <!-- Similar Recipes --> */}
  <div>
    <h2 className="text-2xl font-semibold text-gray-800 mb-6">You Might Also Like</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {similarRecipes.map((item) => (
      <div key={item.id}
        className="border border-1 bg-white rounded-lg shadow-sm overflow-hidden transition duration-300">
        <img src={item.image} alt={item.name} className="h-40 w-full object-cover" />
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
            <i key={i} className={`ri-star-fill ${i < Math.round(item.rating) ? 'text-yellow-400' : 'text-gray-300'
              }`}></i>
            ))}
            <span className="text-xs text-gray-600 ml-1">({item.reviewCount || 100})</span>
          </div>
          <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{item.difficulty} • {item.cookTimeMinutes} min</p>
          <Link to={`/recipes/${item.id}`} className="text-primary font-medium text-sm flex items-center">
          View Recipe <i className="ri-arrow-right-line ml-1"></i>
          </Link>
        </div>
      </div>
      ))}
    </div>
  </div>

  {isShareModalOpen && (
  <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center px-4">
    <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Share this Recipe</h3>
        <button onClick={()=> setIsShareModalOpen(false)}>
          <i className="ri-close-line text-2xl text-gray-500 hover:text-gray-700"></i>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <a href={`https://wa.me/?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`} target="_blank"
          rel="noopener noreferrer" className="flex items-center gap-2 border p-2 rounded hover:bg-gray-50 transition">
          <i className="ri-whatsapp-line text-green-500 text-xl"></i>
          <span className="text-sm font-medium text-gray-700">WhatsApp</span>
        </a>

        <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
          target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-2 border p-2 rounded hover:bg-gray-50 transition">
          <i className="ri-twitter-line text-sky-500 text-xl"></i>
          <span className="text-sm font-medium text-gray-700">Twitter</span>
        </a>

        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank"
          rel="noopener noreferrer" className="flex items-center gap-2 border p-2 rounded hover:bg-gray-50 transition">
          <i className="ri-facebook-box-line text-blue-600 text-xl"></i>
          <span className="text-sm font-medium text-gray-700">Facebook</span>
        </a>

        <button onClick={()=> {
          navigator.clipboard.writeText(shareUrl);
          Swal.fire({
          toast: true,
          icon: 'success',
          title: 'Link copied to clipboard!',
          position: 'top-end',
          showConfirmButton: false,
          timer: 2000,
          timerProgressBar: true,
          });
          setIsShareModalOpen(false);
          }}
          className="flex items-center gap-2 border p-2 rounded hover:bg-gray-50 transition"
          >
          <i className="ri-file-copy-line text-purple-500 text-xl"></i>
          <span className="text-sm font-medium text-gray-700">Copy Link</span>
        </button>
      </div>
    </div>
  </div>
  )}

</div>
);
};