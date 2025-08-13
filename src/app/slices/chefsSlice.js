import { createSlice } from '@reduxjs/toolkit';

// Paste your static chefList here
const initialChefList = [
{
"name": "Chef Michael Anderson",
"position": "Executive Chef",
"restaurant": "The Wellington House",
"image": "https://randomuser.me/api/portraits/men/1.jpg"
},
{
"name": "Chef Sarah Thompson",
"position": "Head Chef",
"restaurant": "Le Petit Bistro",
"image": "https://randomuser.me/api/portraits/women/2.jpg"
},
{
"name": "Chef Daniel Roberts",
"position": "Sous Chef",
"restaurant": "Blue Orchid Grill",
"image": "https://randomuser.me/api/portraits/men/3.jpg"
},
{
"name": "Chef Olivia Martinez",
"position": "Pastry Chef",
"restaurant": "The Velvet Crust",
"image": "https://randomuser.me/api/portraits/women/4.jpg"
},
{
"name": "Chef James Carter",
"position": "Executive Chef",
"restaurant": "Truffle Terrace",
"image": "https://randomuser.me/api/portraits/men/5.jpg"
},
{
"name": "Chef Emily Clark",
"position": "Chef de Cuisine",
"restaurant": "Spice Route Kitchen",
"image": "https://randomuser.me/api/portraits/women/6.jpg"
},
{
"name": "Chef Benjamin Lewis",
"position": "Grill Master",
"restaurant": "Urban Smokehouse",
"image": "https://randomuser.me/api/portraits/men/7.jpg"
},
{
"name": "Chef Ava Patel",
"position": "Head Chef",
"restaurant": "Masala Moon",
"image": "https://randomuser.me/api/portraits/women/8.jpg"
},
{
"name": "Chef William Hughes",
"position": "Sous Chef",
"restaurant": "Seaside Savory",
"image": "https://randomuser.me/api/portraits/men/9.jpg"
},
{
"name": "Chef Isabella Turner",
"position": "Chef de Partie",
"restaurant": "The Garden Fork",
"image": "https://randomuser.me/api/portraits/women/10.jpg"
},
{
"name": "Chef Alexander Kim",
"position": "Executive Chef",
"restaurant": "Eastern Ember",
"image": "https://randomuser.me/api/portraits/men/11.jpg"
},
{
"name": "Chef Mia Wilson",
"position": "Pastry Chef",
"restaurant": "Sugar & Sage",
"image": "https://randomuser.me/api/portraits/women/12.jpg"
},
{
"name": "Chef David Singh",
"position": "Chef de Cuisine",
"restaurant": "Golden Tandoor",
"image": "https://randomuser.me/api/portraits/men/13.jpg"
},
{
"name": "Chef Sophia Brown",
"position": "Sous Chef",
"restaurant": "Harvest Bowl",
"image": "https://randomuser.me/api/portraits/women/14.jpg"
},
{
"name": "Chef Ethan Baker",
"position": "Grill Chef",
"restaurant": "Prime Flame",
"image": "https://randomuser.me/api/portraits/men/15.jpg"
},
{
"name": "Chef Chloe Reed",
"position": "Head Chef",
"restaurant": "Citrus Grove",
"image": "https://randomuser.me/api/portraits/women/16.jpg"
},
{
"name": "Chef Nathan Wood",
"position": "Line Cook",
"restaurant": "Street Bites",
"image": "https://randomuser.me/api/portraits/men/17.jpg"
},
{
"name": "Chef Grace Morgan",
"position": "Executive Chef",
"restaurant": "Aurora Table",
"image": "https://randomuser.me/api/portraits/women/18.jpg"
},
{
"name": "Chef Ryan Scott",
"position": "Head Chef",
"restaurant": "Wild Thyme",
"image": "https://randomuser.me/api/portraits/men/19.jpg"
},
{
"name": "Chef Lily Bennett",
"position": "Pastry Chef",
"restaurant": "Dreamy Layers",
"image": "https://randomuser.me/api/portraits/women/20.jpg"
},
{
"name": "Chef Jack Hall",
"position": "Executive Chef",
"restaurant": "Crimson Flame",
"image": "https://randomuser.me/api/portraits/men/21.jpg"
},
{
"name": "Chef Zoey Adams",
"position": "Head Chef",
"restaurant": "The Secret Saffron",
"image": "https://randomuser.me/api/portraits/women/22.jpg"
},
{
"name": "Chef Lucas Phillips",
"position": "Sous Chef",
"restaurant": "Rustic Barrel",
"image": "https://randomuser.me/api/portraits/men/23.jpg"
},
{
"name": "Chef Aria Foster",
"position": "Pastry Chef",
"restaurant": "Berry Crumbs",
"image": "https://randomuser.me/api/portraits/women/24.jpg"
},
{
"name": "Chef Henry Morris",
"position": "Line Cook",
"restaurant": "Farmhouse Fare",
"image": "https://randomuser.me/api/portraits/men/25.jpg"
},
{
"name": "Chef Harper Young",
"position": "Executive Chef",
"restaurant": "Echo Grill",
"image": "https://randomuser.me/api/portraits/women/26.jpg"
},
{
"name": "Chef Isaac Perry",
"position": "Head Chef",
"restaurant": "Red Basil",
"image": "https://randomuser.me/api/portraits/men/27.jpg"
},
{
"name": "Chef Layla Coleman",
"position": "Sous Chef",
"restaurant": "Lemon & Thyme",
"image": "https://randomuser.me/api/portraits/women/28.jpg"
},
{
"name": "Chef Owen Bell",
"position": "Chef de Cuisine",
"restaurant": "The Peppercorn Table",
"image": "https://randomuser.me/api/portraits/men/29.jpg"
},
{
"name": "Chef Scarlett Ross",
"position": "Head Chef",
"restaurant": "Herbal Hearth",
"image": "https://randomuser.me/api/portraits/women/30.jpg"
}
];

const chefsSlice = createSlice({
  name: 'chefs',
  initialState: {
    list: initialChefList,
  },
  reducers: {
    // In case you want to add/update/remove chefs later, you can define actions here
  },
});

// Export selector to get the chef list from state
export const selectChefs = (state) => state.chefs.list;

export default chefsSlice.reducer;
