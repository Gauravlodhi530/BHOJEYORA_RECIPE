import React from 'react';

const InfoPageLayout = ({ title, intro, updated, sections }) => (
  <div className="min-h-screen bg-khaki py-12 md:py-16">
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <p className="font-semibold uppercase tracking-widest text-hunter-green">BHOJEYORA</p>
        <h1 className="mt-3 text-3xl font-bold text-cafe-noir sm:text-4xl md:text-5xl">{title}</h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-gray-700">{intro}</p>
        <p className="mt-4 text-sm text-gray-500">Last updated: November 3, 2026</p>
      </header>

      <div className="space-y-8 rounded-2xl bg-white p-5 shadow-xl sm:rounded-3xl sm:p-6 md:p-10">
        {updated && (
          <div className="border-l-4 border-hunter-green bg-khaki/30 p-5 text-gray-700">
            {updated}
          </div>
        )}
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold text-cafe-noir">{section.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-gray-700">
              {section.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              {section.list && (
                <ul className="list-disc space-y-2 pl-6">
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  </div>
);

export default InfoPageLayout;
