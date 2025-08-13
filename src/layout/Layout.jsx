import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Home } from "../pages/Home";
import { RecipeTypePage } from "../pages/RecipeTypePage";
import {RecipeTagPage} from "../pages/RecipeTagPage";
import { CategoryAliasTagPage } from '../pages/CategoryAliasTagPage.jsx';
import { RecipeDetail } from "../pages/RecipeDetail";
import { MealType } from "../pages/MealType.jsx";
import { SearchModal } from './SearchModal.jsx';
import {PrivacyPolicy} from "../pages/PrivacyPolicy.jsx";
import {TermOfService} from "../pages/TermOfService.jsx";
import {MealTypeDetail} from "../components/MealTypeDetail.jsx";
import { LatestRecipes } from "../pages/LatestRecipes.jsx";
import {Contact} from "../pages/Contact.jsx";
import NotFound from "../pages/NotFound.jsx";

export const Layout = () => {

  return (
    <Router>
      <Header />
  
       <SearchModal />
      <Routes>
           
        <Route path="/" element={<Home />} />
        <Route path="/recipes/:id" element={<RecipeDetail />} />

        {/* Dynamic meal type route (reusable for /dinner, /lunch, etc.) */}
        <Route path="/:type" element={<RecipeTypePage />} />

        <Route path="/recipes/tag/:tag" element={<RecipeTagPage />} />


       
        <Route path="/category/:tagName" element={<CategoryAliasTagPage />} />
        <Route path="/meal-type" element={<MealType />} />
        <Route path="/meal-type/:type" element={<MealTypeDetail />} />   
        <Route path="/latest-recipes" element={<LatestRecipes/>}></Route>
        <Route path="/contact" element={<Contact/>}></Route>
        {/* Optional: Fallback route */}
        <Route path="*" element={<NotFound/>} />
        <Route path="/privacy-policy" element={<PrivacyPolicy/>} />
        <Route path="/terms-of-service" element={<TermOfService/>}/>
      </Routes>

      <Footer />
    </Router>
  );
};
