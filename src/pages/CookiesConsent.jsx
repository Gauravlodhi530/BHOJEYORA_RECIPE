import React from 'react';
import { Link } from 'react-router-dom';
import InfoPageLayout from '../components/InfoPageLayout';
import PageMeta from '../components/PageMeta';

const CookiesConsent = () => (
  <>
    <PageMeta
      title="Cookies & Consent"
      path="/cookies-and-consent"
      description="Learn how cookies and third-party technologies may be used on BHOJEYORA."
    />
    <InfoPageLayout
      title="Cookies & Consent"
      intro="Learn about cookies, browser storage, and the choices available while using BHOJEYORA."
      updated="This page reflects the current site code. Review it and the Privacy Policy before enabling advertising, analytics, or other optional technologies."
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
            'The current website does not offer accounts, save recipe searches, or include analytics or advertising code. Search and category filters operate in the page while you use the site.',
            'The hosting provider may process technical information needed to deliver and protect the website. The exact technologies and retention periods depend on the provider and its configuration.',
          ],
        },
        {
          title: 'Third-party content',
          content: [
            'BHOJEYORA loads some photographs from Unsplash. Your browser makes a request to Unsplash to display those images. Unsplash may process technical information associated with the request under its own policies.',
          ],
        },
        {
          title: 'Advertising and consent',
          content: [
            'Advertising is not currently enabled. If Google AdSense or another advertising service is added, that service and its partners may use cookies or similar technologies for ad delivery, measurement, and personalization. Before enabling ads, we will update the Privacy Policy and provide any legally required consent and preference controls for the regions served.',
          ],
        },
        {
          title: 'Managing your choices',
          content: [
            'You can manage or delete cookies and site data through your browser settings. You can also block third-party image requests, but images hosted by Unsplash may not display if you do.',
            <>
              We do not currently provide an on-site consent-preference tool. For privacy questions, see the{' '}
              <Link to="/privacy-policy" className="font-semibold text-hunter-green underline underline-offset-4">Privacy Policy</Link>{' '}
              and the <Link to="/contact" className="font-semibold text-hunter-green underline underline-offset-4">Contact page</Link>.
            </>,
          ],
        },
      ]}
    />
  </>
);

export default CookiesConsent;
