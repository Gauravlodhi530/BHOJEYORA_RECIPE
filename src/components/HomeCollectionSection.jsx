import React from 'react';
import ResponsiveImage from './ResponsiveImage';

const HomeCollectionSection = React.memo(({ eyebrow, title, description, items, className = '' }) => (
  <section className={`py-16 ${className}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10 text-center">
        <p className="font-semibold uppercase tracking-widest text-hunter-green">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-bold text-cafe-noir md:text-4xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-3xl leading-relaxed text-gray-600">{description}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article key={item.name} className="group overflow-hidden rounded-2xl bg-white shadow-md transition-shadow hover:shadow-lg">
            <ResponsiveImage
              src={item.image}
              alt={item.alt}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-hunter-green">
                {item.eyebrow || '100% vegetarian'}
              </p>
              <h3 className="mt-1 font-bold leading-snug text-cafe-noir">{item.name}</h3>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
));

export default HomeCollectionSection;
