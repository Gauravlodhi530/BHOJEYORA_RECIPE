import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-khaki py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-cafe-noir mb-6">
            About BHOJEYORA
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Your trusted companion in the kitchen, bringing you delicious recipes 
            from around the world with a focus on quality, simplicity, and flavor.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-12">
          {/* Mission */}
          <section>
            <h2 className="text-3xl font-bold text-cafe-noir mb-4">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              At BHOJEYORA, we believe that cooking should be accessible, enjoyable, and 
              inspiring for everyone. Our mission is to provide a curated collection of 
              high-quality recipes that are easy to follow, beautifully presented, and 
              designed to help you create memorable meals in your own kitchen.
            </p>
          </section>

          {/* What We Offer */}
          <section>
            <h2 className="text-3xl font-bold text-cafe-noir mb-6">What We Offer</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-khaki rounded-xl p-6">
                <div className="mb-3 text-3xl font-bold text-hunter-green" aria-hidden="true">01</div>
                <h3 className="text-xl font-semibold text-cafe-noir mb-2">Diverse Recipes</h3>
                <p className="text-gray-700">
                  From quick weekday meals to elaborate weekend feasts, we have recipes 
                  for every occasion and skill level.
                </p>
              </div>
              <div className="bg-khaki rounded-xl p-6">
                <div className="mb-3 text-3xl font-bold text-hunter-green" aria-hidden="true">02</div>
                <h3 className="text-xl font-semibold text-cafe-noir mb-2">Easy Navigation</h3>
                <p className="text-gray-700">
                  Our intuitive interface makes it simple to find exactly what you're 
                  looking for, whether by category, ingredient, or cuisine.
                </p>
              </div>
              <div className="bg-khaki rounded-xl p-6">
                <div className="mb-3 text-3xl font-bold text-hunter-green" aria-hidden="true">03</div>
                <h3 className="text-xl font-semibold text-cafe-noir mb-2">Time-Saving</h3>
                <p className="text-gray-700">
                  Filter recipes by preparation time to find quick meals for busy days 
                  or elaborate dishes for special occasions.
                </p>
              </div>
              <div className="bg-khaki rounded-xl p-6">
                <div className="mb-3 text-3xl font-bold text-hunter-green" aria-hidden="true">04</div>
                <h3 className="text-xl font-semibold text-cafe-noir mb-2">Dietary Options</h3>
                <p className="text-gray-700">
                  Find vegetarian, vegan, and other dietary-specific recipes to suit 
                  your lifestyle and preferences.
                </p>
              </div>
            </div>
          </section>

          {/* Values */}
          <section>
            <h2 className="text-3xl font-bold text-cafe-noir mb-6">Our Values</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-hunter-green rounded-full flex items-center justify-center text-white font-bold text-xl">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-cafe-noir mb-2">Quality First</h3>
                  <p className="text-gray-700">
                    Every recipe is carefully tested and curated to ensure it delivers 
                    exceptional results in your kitchen.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-hunter-green rounded-full flex items-center justify-center text-white font-bold text-xl">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-cafe-noir mb-2">Simplicity</h3>
                  <p className="text-gray-700">
                    We believe great food doesn't have to be complicated. Our recipes 
                    are designed to be approachable and achievable for home cooks.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-hunter-green rounded-full flex items-center justify-center text-white font-bold text-xl">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-cafe-noir mb-2">Community</h3>
                  <p className="text-gray-700">
                    Food brings people together. We're building a community of passionate 
                    home cooks who share a love for great food.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="bg-gradient-to-br from-hunter-green to-dark-green rounded-2xl p-8 text-khaki">
            <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
            <p className="text-lg mb-6 text-khaki/90">
              Have a recipe suggestion or feedback? We'd love to hear from you!
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>hello@recipehub.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>123 Recipe Street, Food City, FC 12345</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
