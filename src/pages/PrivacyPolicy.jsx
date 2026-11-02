import React from 'react';
import InfoPageLayout from '../components/InfoPageLayout';

const PrivacyPolicy = () => (
  <InfoPageLayout
    title="Privacy Policy"
    intro="This policy explains what information may be processed when you visit and use BHOJEYORA."
    updated="This policy describes the current BHOJEYORA website. If the site adds accounts, newsletter subscriptions, analytics, or other data-collection features, this policy should be updated to reflect them."
    sections={[
      {
        title: 'Information you provide',
        content: [
          'BHOJEYORA does not currently require an account or provide a newsletter signup or comment form. The recipe search and category controls work in your browser to filter the recipes shown on the page.',
          'If you email us, we receive the information you choose to include in your message, such as your email address and the contents of your enquiry. We use it to respond and do not publish your message without permission.',
        ],
      },
      {
        title: 'Technical information and hosting',
        content: [
          'When a website is requested, its hosting provider may process technical information such as an IP address, browser and device details, requested pages, and request time to deliver and protect the service. The specific information and retention period depend on the hosting provider and its configuration.',
        ],
      },
      {
        title: 'Images and third-party services',
        content: [
          'Some recipe and category photographs are loaded from Unsplash. Your browser connects to Unsplash to retrieve those images, so Unsplash may receive technical request information. Please consult Unsplash’s privacy information for its handling of that data.',
        ],
      },
      {
        title: 'Cookies and local storage',
        content: [
          'The BHOJEYORA interface does not currently use an account or save your recipe searches as a profile. Your browser or hosting provider may still use essential technical storage or processing; check your browser settings and hosting configuration for details.',
        ],
      },
      {
        title: 'Your choices and contact',
        content: [
          'You can choose not to send us personal information and can block third-party image requests in your browser, though some images may then not appear. For privacy questions or requests, email hello@recipehub.com.',
          'Privacy rights depend on where you live. If you contact us about a request, please tell us your region so we can respond appropriately.',
        ],
      },
    ]}
  />
);

export default PrivacyPolicy;
