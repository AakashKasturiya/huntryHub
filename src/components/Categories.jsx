import React from 'react';
import { Link } from 'react-router-dom';

export const Categories = () => {
const categoryList = {
  "Main course": "ri-restaurant-line",     // 🍽️ Main meals
  "Dessert": "ri-cake-line",          // 🍨 Better than 'cake' for general desserts
  "Chicken": "ri-bowl-line",          // 🍗 Specific for meat/chicken
  "Vegetarian": "ri-leaf-line",            // 🌿 Perfect fit
  "Pizza": "ri-pie-chart-2-line",          // 🍕 Closest match visually
  "Bruschetta": "ri-bread-line",           // 🍞 Best for breads/appetizers
};

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-semibold text-center text-gray-800 mb-10">Browse by Category</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {Object.entries(categoryList).map(([category, icon]) => (
            <Link
              key={category}
              to={`/category/${encodeURIComponent(category)}`}
              className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition group"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition">
                <i className={`${icon} text-2xl`}></i>
              </div>
              <h3 className="font-medium text-gray-800">{category}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
