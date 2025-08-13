import React from 'react'
import { Link } from 'react-router-dom'

export const PopularTags = () => {
const tags = [
  "Italian",
  "Vegetarian",
  "Asian",
  "Cookies",
  "Dessert",
  "Baking",
  "Salad",
  "Quinoa",
  "Caprese",
  "Biryani",
  "Main course",
  "Indian",
]

  return (
    <section className="bg-white py-8 border-b">
        <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-center gap-3">
                <span className="text-gray-700 font-medium">Popular Tags:</span>
                {tags.map((tag,index)=>(
                  
                 <Link
    key={index}
    to={`/recipes/tag/${tag}`}
    className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm hover:bg-gray-200 transition"
  >
    {tag}
  </Link>
                ))}
            </div>
        </div>
    </section>
  )
}
