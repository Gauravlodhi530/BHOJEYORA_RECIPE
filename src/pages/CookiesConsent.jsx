import React from 'react';
import InfoPageLayout from '../components/InfoPageLayout';

const CookiesConsent = () => (
  <InfoPageLayout
    title="Cookies & Consent"
    intro="Learn about cookies, browser storage, and the choices available while using BHOJEYORA."
    updated="This page reflects the current website features. If BHOJEYORA adds analytics, advertising, embedded media, or a consent-management tool, this page should be updated to identify those technologies and explain how to manage preferences."
    sections={[
      {
        title: 'What cookies are',
        content: [
          'Cookies are small text files that websites may store in your browser. Similar technologies, such as local storage, can save information on your device.',
        ],
      },
      {
        title: 'How BHOJEYORA uses them',
        content: [
          'BHOJEYORA does not currently offer accounts, save recipe searches, or use an on-site cookie preference feature. The recipe search and category filters operate in the page while you use the site.',
          'Our hosting provider or browser may use technical storage or processing needed to deliver and protect the website. The exact technologies used for hosting depend on the provider and its configuration.',
        ],
      },
      {
        title: 'Third-party content',
        content: [
          'BHOJEYORA loads some photographs from Unsplash. Your browser makes a request to Unsplash to display those images. Unsplash may process technical information associated with the request and may use its own technologies according to its policies.',
        ],
      },
      {
        title: 'Managing your choices',
        content: [
          'You can manage or delete cookies and site data through your browser settings. You can also block third-party image requests, but images hosted by Unsplash may not display if you do.',
          'Because BHOJEYORA does not currently provide a consent-preference control, use your browser settings to manage site data. If we introduce optional cookies or similar technologies, we will update this page and provide applicable choices.',
        ],
      },
      {
        title: 'Questions',
        content: [
          'For questions about cookies, browser storage, or this page, contact hello@recipehub.com.',
        ],
      },
    ]}
  />
);

export default CookiesConsent;
