import React from 'react'

export const MyCookBook = () => {
  return (
     <>
       <div className="mt-12 mb-8">
<div className="flex items-center justify-between mb-6">
<h2 className="text-2xl font-semibold text-gray-900">My Cookbook</h2>
<button className="text-primary flex items-center gap-2 font-medium !rounded-button px-4 py-2 hover:bg-primary/5">
<i className="ri-add-line text-lg"></i>
Add Collection
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
<div className="cookbook-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer">
<div className="h-40 relative overflow-hidden">
<img src="https://readdy.ai/api/search-image?query=Homemade%20collection%20of%20favorite%20recipes%20with%20fresh%20ingredients%20arranged%20beautifully%2C%20cookbook%20style%2C%20clean%20white%20marble%20background%2C%20soft%20natural%20lighting&width=400&height=300&seq=cookbook1&orientation=landscape"
alt="Favorites"class="w-full h-full object-cover object-top" />
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
<h3 className="text-white text-xl font-semibold">Favorites</h3>
</div>
</div>
<div className="p-4">
<div className="flex items-center justify-between">
<p className="text-sm text-gray-500">28 recipes</p>
<div className="flex items-center gap-1">
<i className="ri-heart-fill text-red-500"></i>
</div>
</div>
</div>
</div>
<div className="cookbook-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer">
<div className="h-40 relative overflow-hidden">
<img src="https://readdy.ai/api/search-image?query=Weekend%20brunch%20spread%20with%20pancakes%2C%20eggs%2C%20and%20fresh%20fruits%20arranged%20elegantly%20on%20white%20table%2C%20morning%20light%2C%20lifestyle%20photography&width=400&height=300&seq=cookbook2&orientation=landscape"
alt="Weekend Brunch"class="w-full h-full object-cover object-top" />
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
<h3 className="text-white text-xl font-semibold">Weekend Brunch</h3>
</div>
</div>
<div className="p-4">
<div className="flex items-center justify-between">
<p className="text-sm text-gray-500">15 recipes</p>
<div className="flex items-center gap-1">
<i className="ri-star-fill text-yellow-400"></i>
</div>
</div>
</div>
</div>
<div className="cookbook-card bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer">
<div className="h-40 relative overflow-hidden">
<img src="https://readdy.ai/api/search-image?query=Healthy%20meal%20prep%20containers%20with%20grilled%20chicken%2C%20quinoa%2C%20and%20roasted%20vegetables%2C%20organized%20neatly%20on%20white%20surface%2C%20clean%20eating%20concept&width=400&height=300&seq=cookbook3&orientation=landscape"
alt="Meal Prep"class="w-full h-full object-cover object-top" />
<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
<h3 className="text-white text-xl font-semibold">Meal Prep</h3>
</div>
</div>
<div className="p-4">
<div className="flex items-center justify-between">
<p className="text-sm text-gray-500">12 recipes</p>
<div className="flex items-center gap-1">
<i className="ri-time-fill text-green-500"></i>
</div>
</div>
</div>
</div>
</div>
</div>
     </>
  )
}
