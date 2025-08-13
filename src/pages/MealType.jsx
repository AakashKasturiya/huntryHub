import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMealTypeCounts } from '../app/slices/mealTypeSlice';
import { Link } from 'react-router-dom';
import { SkeletonLoader } from '../components/SkeletonLoader';

import Snacks from "../assets/meal-type/snacks.jpg";
import Breakfast from "../assets/meal-type/breakfast.jpg";
import Lunch from "../assets/meal-type/lunch.jpg";
import Dinner from "../assets/meal-type/dinner.jpg";
import Dessert from "../assets/meal-type/dessert.jpg";
import Beverage from "../assets/meal-type/beverage.jpg";
import SideDish from "../assets/meal-type/sidedish.jpg";
import Appetizer from "../assets/meal-type/appetizer.jpg";

export const MealType = () => {
  const dispatch = useDispatch();
  const { counts, status } = useSelector((state) => state.mealType);

  useEffect(() => {
    dispatch(fetchMealTypeCounts());
  }, [dispatch]);

  const MealTypeList = [
    { image: Snacks, type: "Snacks" },
    { image: Breakfast, type: "Breakfast" },
    { image: Lunch, type: "Lunch" },
    { image: Dinner, type: "Dinner" },
    { image: Dessert, type: "Dessert" },
    { image: Beverage, type: "Beverage" },
    { image: SideDish, type: "Side Dish" },
    { image: Appetizer, type: "Appetizer" },
  ];

  return (
    <main className="w-full px-4 py-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {status === 'loading'
            ? // Show 8 skeletons while loading
              Array.from({ length: MealTypeList.length }).map((_, idx) => (
                <SkeletonLoader key={idx} />
              ))
            : // Show actual meal type cards
              MealTypeList.map((item, index) => (
                <Link key={index} to={`/meal-type/${encodeURIComponent(item.type)}`}>
                  <div className="category-card bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden cursor-pointer">
                    <div className="aspect-square relative overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.type}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{item.type}</h3>
                      <p className="text-sm text-gray-500">
                        {`${counts[item.type] || 0} recipes`}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
        </div>
      </div>
    </main>
  );
};
