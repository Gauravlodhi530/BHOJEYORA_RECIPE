import PageMeta from '../components/PageMeta';

const Contact = () => (
  <>
    <PageMeta
      title="Contact"
      path="/contact"
      description="Contact information for BHOJEYORA, a vegetarian recipe publication."
    />
    <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <p className="font-semibold uppercase tracking-widest text-hunter-green">BHOJEYORA</p>
      <h1 className="mt-3 text-4xl font-bold text-cafe-noir md:text-5xl">Contact</h1>
      <div className="mt-8 space-y-5 rounded-2xl bg-white p-6 leading-relaxed text-gray-700 shadow-sm md:p-10">
        <p>
          BHOJEYORA is an independent vegetarian recipe website. We do not currently publish a
          contact email address or operate a contact form.
        </p>
        <p>
          We will add a public contact channel here when one is available. Please do not send
          personal or sensitive information through a channel that is not listed on this page.
        </p>
      </div>
    </section>
  </>
);

export default Contact;
