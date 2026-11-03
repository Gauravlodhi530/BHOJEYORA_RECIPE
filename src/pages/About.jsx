import React from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

const About = () => (
  <>
    <PageMeta
      title="About"
      path="/about"
      description="Learn about BHOJEYORA's focus on vegetarian cooking and its editorial approach."
    />
    <div className="min-h-screen bg-khaki py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 text-center sm:mb-16">
          <h1 className="mb-5 text-4xl font-bold text-cafe-noir sm:text-5xl md:text-6xl">
            About BHOJEYORA
          </h1>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-700 sm:text-xl">
            BHOJEYORA is an independent publication focused on vegetarian cooking,
            with an interest in Indian food, global flavors, and eggless baking.
          </p>
        </header>

        <div className="space-y-10 rounded-2xl bg-white p-5 shadow-xl sm:space-y-12 sm:rounded-3xl sm:p-8 md:p-12">
          <section>
            <h2 className="mb-4 text-2xl font-bold text-cafe-noir sm:text-3xl">Our purpose</h2>
            <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
              We want to make vegetarian cooking easier to explore. Our goal is to
              publish clear recipe guidance and useful kitchen information, and to
              be transparent about what has and has not been tested or verified.
            </p>
          </section>

          <section>
            <h2 className="mb-5 text-2xl font-bold text-cafe-noir sm:text-3xl">What you will find here</h2>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <div className="rounded-xl bg-khaki/50 p-5">
                <h3 className="mb-2 text-lg font-semibold text-cafe-noir">Vegetarian focus</h3>
                <p className="text-gray-700">The site is organized around vegetarian food and cooking ideas.</p>
              </div>
              <div className="rounded-xl bg-khaki/50 p-5">
                <h3 className="mb-2 text-lg font-semibold text-cafe-noir">Different traditions</h3>
                <p className="text-gray-700">Our editorial scope includes Indian dishes and vegetarian food from around the world.</p>
              </div>
              <div className="rounded-xl bg-khaki/50 p-5">
                <h3 className="mb-2 text-lg font-semibold text-cafe-noir">Eggless baking</h3>
                <p className="text-gray-700">We highlight baking ideas made without eggs when the ingredients and method support that description.</p>
              </div>
              <div className="rounded-xl bg-khaki/50 p-5">
                <h3 className="mb-2 text-lg font-semibold text-cafe-noir">Editorial care</h3>
                <p className="text-gray-700">Recipe details and image permissions should be checked before material is presented as verified.</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-bold text-cafe-noir sm:text-3xl">Editorial standards</h2>
            <p className="leading-relaxed text-gray-700">
              We aim to use original writing, accurate recipe details, honest dietary
              labels, and images that we have permission to publish. See our{' '}
              <Link to="/editorial-policy" className="font-semibold text-hunter-green underline underline-offset-4">
                Editorial Policy
              </Link>{' '}
              for more about these standards.
            </p>
          </section>

          <section className="rounded-2xl bg-gradient-to-br from-hunter-green to-dark-green p-6 text-khaki sm:p-8">
            <h2 className="mb-3 text-2xl font-bold sm:text-3xl">Contact information</h2>
            <p className="leading-relaxed text-khaki/90">
              We do not currently publish a public email address or contact form.
              See the <Link to="/contact" className="font-semibold text-white underline underline-offset-4">Contact page</Link> for the current status.
            </p>
          </section>
        </div>
      </div>
    </div>
  </>
);

export default About;
