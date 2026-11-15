import React from 'react';

const categories = [
  'All',
  'Breakfast',
  'Lunch',
  'Dinner',
  'Dessert',
  'Vegetarian',
  'Vegan',
  'Quick & Easy',
];

const CategoryFilter = React.memo(({ activeCategory, onCategoryChange }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-wrap gap-3 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            aria-pressed={activeCategory === category}
            className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
              activeCategory === category
                ? 'bg-hunter-green text-white shadow-lg'
                : 'bg-white text-cafe-noir hover:bg-hunter-green hover:text-white shadow-md'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
});

export default CategoryFilter;
