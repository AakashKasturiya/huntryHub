import React from 'react'

export const EmptyState = () => {
return (
<>
    <div className="text-center py-20">
        <div className="text-5xl mb-4 text-gray-400">
            <i className="ri-emotion-sad-line"></i>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">No recipes found</h3>
        <p className="text-gray-500">Try adjusting your filters or search again.</p>
    </div>
</>
)
}