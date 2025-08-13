import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const tagData = [
  {
    label: 'Breakfast',
    icon: 'sun',
    bg: 'https://cdn.dummyjson.com/recipe-images/28.webp',
    title: 'Start Your Day Right',
    subtitle : 'Discover energizing breakfast ideas to fuel your mornings.'
  },
  {
    label: 'Lunch',
    icon: 'restaurant',
    bg: 'https://cdn.dummyjson.com/recipe-images/31.webp',
    title : 'Midday Meal Inspiration',
    subtitle : 'Find hearty and healthy lunch recipes to power your day.'
  },
  {
    label: 'Dinner',
    icon: 'moon',
    bg: 'https://cdn.dummyjson.com/recipe-images/15.webp',
    title : 'Delicious Dinner Plans',
    subtitle : 'Unwind with comforting and flavorful dinner creations.'
  },
  {
    label: 'Dessert',
    icon: 'cake',
    bg: 'https://cdn.dummyjson.com/recipe-images/35.webp',
    title :  'Satisfy Your Sweet Tooth',
    subtitle : 'Indulge in decadent dessert ideas for every occasion.'
  },
  {
    label: 'Snacks',
    icon: 'cup',
    bg: 'https://cdn.dummyjson.com/recipe-images/11.webp',
    title : 'Tasty Snacks Anytime',
    subtitle : 'Quick and easy snack recipes for any time of day.'
  },
];

export const Hero = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  // Navigate and update on click
  const handleTagClick = (index) => {
    setActiveIndex(index);
    navigate(`/${tagData[index].label.toLowerCase()}`);
  };

  // Auto-scroll every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % tagData.length);
    }, 5000);

    return () => clearInterval(interval); // Cleanup
  }, []);

  const activeTag = tagData[activeIndex];

  return (
    <section
      className="relative overflow-hidden transition-all duration-500"
      style={{
        backgroundImage: `url('${activeTag.bg}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 to-gray-900/30 transition-all duration-500"></div>
      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {activeTag.title}
          </h1>
          <p className="text-xl text-gray-100 mb-8">
            {activeTag.subtitle}
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {tagData.map((tag, index) => (
              <button
                key={tag.label}
                onClick={() => handleTagClick(index)}
                className={`px-4 py-2 rounded-full text-sm font-medium flex items-center transition whitespace-nowrap
                  ${index === activeIndex
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-800 hover:bg-gray-100'
                  }`}
              >
                <i className={`ri-${tag.icon}-line mr-2`}></i>
                {tag.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
