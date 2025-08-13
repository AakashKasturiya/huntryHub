import React from 'react'
import { Hero } from "../components/Hero";
import {PopularTags} from '../components/PopularTags';
import {Featured} from '../components/Featured';
import {Categories} from '../components/Categories';
import {CTA} from '../components/CTA';
import FeaturedRecipes from '../components/FeaturedRecipes';
import { Filter } from '../components/Filter';
import FeaturedRecipesPage from '../components/FeaturedRecipes';
import { useNavigate } from 'react-router-dom';

export const Home = () => {

return (
<>

   <Hero/>
    <PopularTags />
    {/*
    <!-- Main Content --> */}
    <main className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row gap-8">
            {/*<!-- Filters Sidebar --> */}

            <Filter />
            
            {/* <!-- Recipe Grid --> */}
            <FeaturedRecipesPage />
            
        </div>
    </main>
     <Featured />
    <Categories />
    <CTA /> 
</>
)
}