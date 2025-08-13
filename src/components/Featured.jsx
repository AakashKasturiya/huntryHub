import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { saveRecipe } from '../app/slices/savedRecipesSlice';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.min.css';


export const Featured = () => {
const [recipe, setRecipe] = useState(null);
const [loading, setLoading] = useState(true);

const recipeDetail = useSelector((state) => state.recipes.recipeDetail);

const isSaved = useSelector((state) =>
  recipe && state.savedRecipes.items.some((item) => item.id === recipe.id)
);

const dispatch = useDispatch();

useEffect(() => {
const randomId = Math.floor(Math.random() * 30) + 1;
fetch(`https://dummyjson.com/recipes/${randomId}`)
.then(res => res.json())
.then(data => {
setRecipe(data);
setLoading(false);
})
.catch(err => {
console.error("Failed to fetch featured recipe:", err);
setLoading(false);
});
}, []);

if (loading || !recipe) {
return <p className="text-center py-16">Loading Featured Recipe...</p>;
}



const handleSaveRecipe = () => {
if (!isSaved) {
dispatch(saveRecipe(recipe));
Swal.fire({
icon: 'success',
title: 'Saved!',
text: `Your recipe "${recipe.name}" has been saved.`,
toast: true,
position: 'top-end',
timer: 2000,
showConfirmButton: false,
});
}
};


return (
<section className="bg-gray-100 py-16">
    <div className="container mx-auto px-4">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-10">Featured Recipe of the Week</h2>

        <div className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col md:flex-row">
            {/* Image */}
            <div className="md:w-1/2 w-full">
                <img src={recipe.image} alt={recipe.name} className="w-full md:h-[430px] h-64 object-cover object-top" />
            </div>

            {/* Text content */}
            <div className="md:w-1/2 w-full p-6 md:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-1 mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className={`ri-star-fill ${i < Math.round(recipe.rating) ? 'text-yellow-400'
                        : 'text-gray-300' }`}></i>
                    ))}
                    <span className="text-sm text-gray-600 ml-1">({recipe.reviewCount || '100+'} reviews)</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-800 mb-3">{recipe.name}</h3>

                <p className="text-gray-600 mb-4">{recipe.instructions?.slice(0, 180)}...</p>

                {/* Info */}
                <div className="flex flex-wrap gap-4 mb-6">
                    <Info icon="ri-time-line" label="Prep Time" value={`${recipe.prepTimeMinutes} min`} />
                    <Info icon="ri-fire-line" label="Cook Time" value={`${recipe.cookTimeMinutes} min`} />
                    <Info icon="ri-user-line" label="Servings" value={`${recipe.servings} people`} />
                    <Info icon="ri-award-line" label="Difficulty" value={recipe.difficulty} />
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {recipe.tags?.slice(0, 3).map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tag}
                    </span>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                        <Link to={`/recipes/${recipe.id}`} 
                        className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition whitespace-nowrap w-fit">
                        View Recipe
                    </Link>
                    <button onClick={handleSaveRecipe}
                        className={`${ isSaved ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700' } border border-gray-300  px-4 py-2 rounded-lg font-medium  transition flex items-center gap-2 whitespace-nowrap w-fit`}>
                        <i className="ri-bookmark-line"></i>
                        Save
                    </button>
                </div>

            </div>
        </div>
    </div>
</section>
);
};

const Info = ({ icon, label, value }) => (
<div className="flex items-center gap-2 w-full sm:w-auto">
    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
        <i className={icon}></i>
    </div>
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium">{value}</p>
    </div>
</div>
);